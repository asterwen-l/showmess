(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();/*!
 * Vue.js v2.7.16
 * (c) 2014-2023 Evan You
 * Released under the MIT License.
 */var En=Object.freeze({}),qt=Array.isArray;function zt(i){return i==null}function et(i){return i!=null}function xe(i){return i===!0}function Wg(i){return i===!1}function wo(i){return typeof i=="string"||typeof i=="number"||typeof i=="symbol"||typeof i=="boolean"}function ve(i){return typeof i=="function"}function Je(i){return i!==null&&typeof i=="object"}var Xc=Object.prototype.toString;function Rn(i){return Xc.call(i)==="[object Object]"}function Vg(i){return Xc.call(i)==="[object RegExp]"}function jd(i){var t=parseFloat(String(i));return t>=0&&Math.floor(t)===t&&isFinite(i)}function ic(i){return et(i)&&typeof i.then=="function"&&typeof i.catch=="function"}function jg(i){return i==null?"":Array.isArray(i)||Rn(i)&&i.toString===Xc?JSON.stringify(i,$g,2):String(i)}function $g(i,t){return t&&t.__v_isRef?t.value:t}function oo(i){var t=parseFloat(i);return isNaN(t)?i:t}function ri(i,t){for(var e=Object.create(null),n=i.split(","),r=0;r<n.length;r++)e[n[r]]=!0;return t?function(s){return e[s.toLowerCase()]}:function(s){return e[s]}}ri("slot,component",!0);var Xg=ri("key,ref,slot,slot-scope,is");function or(i,t){var e=i.length;if(e){if(t===i[e-1]){i.length=e-1;return}var n=i.indexOf(t);if(n>-1)return i.splice(n,1)}}var qg=Object.prototype.hasOwnProperty;function sn(i,t){return qg.call(i,t)}function Br(i){var t=Object.create(null);return function(n){var r=t[n];return r||(t[n]=i(n))}}var Yg=/-(\w)/g,Dr=Br(function(i){return i.replace(Yg,function(t,e){return e?e.toUpperCase():""})}),Zg=Br(function(i){return i.charAt(0).toUpperCase()+i.slice(1)}),Kg=/\B([A-Z])/g,To=Br(function(i){return i.replace(Kg,"-$1").toLowerCase()});function Jg(i,t){function e(n){var r=arguments.length;return r?r>1?i.apply(t,arguments):i.call(t,n):i.call(t)}return e._length=i.length,e}function Qg(i,t){return i.bind(t)}var $d=Function.prototype.bind?Qg:Jg;function rc(i,t){t=t||0;for(var e=i.length-t,n=new Array(e);e--;)n[e]=i[e+t];return n}function fe(i,t){for(var e in t)i[e]=t[e];return i}function Xd(i){for(var t={},e=0;e<i.length;e++)i[e]&&fe(t,i[e]);return t}function Ue(i,t,e){}var Bo=function(i,t,e){return!1},qd=function(i){return i};function Rr(i,t){if(i===t)return!0;var e=Je(i),n=Je(t);if(e&&n)try{var r=Array.isArray(i),s=Array.isArray(t);if(r&&s)return i.length===t.length&&i.every(function(l,u){return Rr(l,t[u])});if(i instanceof Date&&t instanceof Date)return i.getTime()===t.getTime();if(!r&&!s){var o=Object.keys(i),a=Object.keys(t);return o.length===a.length&&o.every(function(l){return Rr(i[l],t[l])})}else return!1}catch{return!1}else return!e&&!n?String(i)===String(t):!1}function Yd(i,t){for(var e=0;e<i.length;e++)if(Rr(i[e],t))return e;return-1}function Ea(i){var t=!1;return function(){t||(t=!0,i.apply(this,arguments))}}function t_(i,t){return i===t?i===0&&1/i!==1/t:i===i||t===t}var vf="data-server-rendered",ja=["component","directive","filter"],Zd=["beforeCreate","created","beforeMount","mounted","beforeUpdate","updated","beforeDestroy","destroyed","activated","deactivated","errorCaptured","serverPrefetch","renderTracked","renderTriggered"],Xn={optionMergeStrategies:Object.create(null),silent:!1,productionTip:!1,devtools:!1,performance:!1,errorHandler:null,warnHandler:null,ignoredElements:[],keyCodes:Object.create(null),isReservedTag:Bo,isReservedAttr:Bo,isUnknownElement:Bo,getTagNamespace:Ue,parsePlatformTagName:qd,mustUseProp:Bo,async:!0,_lifecycleHooks:Zd},e_=/a-zA-Z\u00B7\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u037D\u037F-\u1FFF\u200C-\u200D\u203F-\u2040\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD/;function Kd(i){var t=(i+"").charCodeAt(0);return t===36||t===95}function qi(i,t,e,n){Object.defineProperty(i,t,{value:e,enumerable:!!n,writable:!0,configurable:!0})}var n_=new RegExp("[^".concat(e_.source,".$_\\d]"));function i_(i){if(!n_.test(i)){var t=i.split(".");return function(e){for(var n=0;n<t.length;n++){if(!e)return;e=e[t[n]]}return e}}}var r_="__proto__"in{},Nn=typeof window<"u",qn=Nn&&window.navigator.userAgent.toLowerCase(),Ls=qn&&/msie|trident/.test(qn),Ds=qn&&qn.indexOf("msie 9.0")>0,Jd=qn&&qn.indexOf("edge/")>0;qn&&qn.indexOf("android")>0;var s_=qn&&/iphone|ipad|ipod|ios/.test(qn),xf=qn&&qn.match(/firefox\/(\d+)/),sc={}.watch,Qd=!1;if(Nn)try{var yf={};Object.defineProperty(yf,"passive",{get:function(){Qd=!0}}),window.addEventListener("test-passive",null,yf)}catch{}var Go,Eo=function(){return Go===void 0&&(!Nn&&typeof global<"u"?Go=global.process&&global.process.env.VUE_ENV==="server":Go=!1),Go},Aa=Nn&&window.__VUE_DEVTOOLS_GLOBAL_HOOK__;function hs(i){return typeof i=="function"&&/native code/.test(i.toString())}var Ao=typeof Symbol<"u"&&hs(Symbol)&&typeof Reflect<"u"&&hs(Reflect.ownKeys),ao;typeof Set<"u"&&hs(Set)?ao=Set:ao=function(){function i(){this.set=Object.create(null)}return i.prototype.has=function(t){return this.set[t]===!0},i.prototype.add=function(t){this.set[t]=!0},i.prototype.clear=function(){this.set=Object.create(null)},i}();var ds=null;function Ji(i){i===void 0&&(i=null),i||ds&&ds._scope.off(),ds=i,i&&i._scope.on()}var In=function(){function i(t,e,n,r,s,o,a,l){this.tag=t,this.data=e,this.children=n,this.text=r,this.elm=s,this.ns=void 0,this.context=o,this.fnContext=void 0,this.fnOptions=void 0,this.fnScopeId=void 0,this.key=e&&e.key,this.componentOptions=a,this.componentInstance=void 0,this.parent=void 0,this.raw=!1,this.isStatic=!1,this.isRootInsert=!0,this.isComment=!1,this.isCloned=!1,this.isOnce=!1,this.asyncFactory=l,this.asyncMeta=void 0,this.isAsyncPlaceholder=!1}return Object.defineProperty(i.prototype,"child",{get:function(){return this.componentInstance},enumerable:!1,configurable:!0}),i}(),Mr=function(i){i===void 0&&(i="");var t=new In;return t.text=i,t.isComment=!0,t};function os(i){return new In(void 0,void 0,void 0,String(i))}function oc(i){var t=new In(i.tag,i.data,i.children&&i.children.slice(),i.text,i.elm,i.context,i.componentOptions,i.asyncFactory);return t.ns=i.ns,t.isStatic=i.isStatic,t.key=i.key,t.isComment=i.isComment,t.fnContext=i.fnContext,t.fnOptions=i.fnOptions,t.fnScopeId=i.fnScopeId,t.asyncMeta=i.asyncMeta,t.isCloned=!0,t}var o_=0,_a=[],a_=function(){for(var i=0;i<_a.length;i++){var t=_a[i];t.subs=t.subs.filter(function(e){return e}),t._pending=!1}_a.length=0},Qi=function(){function i(){this._pending=!1,this.id=o_++,this.subs=[]}return i.prototype.addSub=function(t){this.subs.push(t)},i.prototype.removeSub=function(t){this.subs[this.subs.indexOf(t)]=null,this._pending||(this._pending=!0,_a.push(this))},i.prototype.depend=function(t){i.target&&i.target.addDep(this)},i.prototype.notify=function(t){for(var e=this.subs.filter(function(o){return o}),n=0,r=e.length;n<r;n++){var s=e[n];s.update()}},i}();Qi.target=null;var va=[];function Rs(i){va.push(i),Qi.target=i}function Is(){va.pop(),Qi.target=va[va.length-1]}var tp=Array.prototype,Ca=Object.create(tp),l_=["push","pop","shift","unshift","splice","sort","reverse"];l_.forEach(function(i){var t=tp[i];qi(Ca,i,function(){for(var n=[],r=0;r<arguments.length;r++)n[r]=arguments[r];var s=t.apply(this,n),o=this.__ob__,a;switch(i){case"push":case"unshift":a=n;break;case"splice":a=n.slice(2);break}return a&&o.observeArray(a),o.dep.notify(),s})});var bf=Object.getOwnPropertyNames(Ca),ep={},qc=!0;function tr(i){qc=i}var c_={notify:Ue,depend:Ue,addSub:Ue,removeSub:Ue},Sf=function(){function i(t,e,n){if(e===void 0&&(e=!1),n===void 0&&(n=!1),this.value=t,this.shallow=e,this.mock=n,this.dep=n?c_:new Qi,this.vmCount=0,qi(t,"__ob__",this),qt(t)){if(!n)if(r_)t.__proto__=Ca;else for(var r=0,s=bf.length;r<s;r++){var o=bf[r];qi(t,o,Ca[o])}e||this.observeArray(t)}else for(var a=Object.keys(t),r=0;r<a.length;r++){var o=a[r];Ir(t,o,ep,void 0,e,n)}}return i.prototype.observeArray=function(t){for(var e=0,n=t.length;e<n;e++)Pi(t[e],!1,this.mock)},i}();function Pi(i,t,e){if(i&&sn(i,"__ob__")&&i.__ob__ instanceof Sf)return i.__ob__;if(qc&&(e||!Eo())&&(qt(i)||Rn(i))&&Object.isExtensible(i)&&!i.__v_skip&&!hi(i)&&!(i instanceof In))return new Sf(i,t,e)}function Ir(i,t,e,n,r,s,o){o===void 0&&(o=!1);var a=new Qi,l=Object.getOwnPropertyDescriptor(i,t);if(!(l&&l.configurable===!1)){var u=l&&l.get,f=l&&l.set;(!u||f)&&(e===ep||arguments.length===2)&&(e=i[t]);var d=r?e&&e.__ob__:Pi(e,!1,s);return Object.defineProperty(i,t,{enumerable:!0,configurable:!0,get:function(){var _=u?u.call(i):e;return Qi.target&&(a.depend(),d&&(d.dep.depend(),qt(_)&&ip(_))),hi(_)&&!r?_.value:_},set:function(_){var v=u?u.call(i):e;if(t_(v,_)){if(f)f.call(i,_);else{if(u)return;if(!r&&hi(v)&&!hi(_)){v.value=_;return}else e=_}d=r?_&&_.__ob__:Pi(_,!1,s),a.notify()}}}),a}}function Yc(i,t,e){if(!Zc(i)){var n=i.__ob__;return qt(i)&&jd(t)?(i.length=Math.max(i.length,t),i.splice(t,1,e),n&&!n.shallow&&n.mock&&Pi(e,!1,!0),e):t in i&&!(t in Object.prototype)?(i[t]=e,e):i._isVue||n&&n.vmCount?e:n?(Ir(n.value,t,e,void 0,n.shallow,n.mock),n.dep.notify(),e):(i[t]=e,e)}}function np(i,t){if(qt(i)&&jd(t)){i.splice(t,1);return}var e=i.__ob__;i._isVue||e&&e.vmCount||Zc(i)||sn(i,t)&&(delete i[t],e&&e.dep.notify())}function ip(i){for(var t=void 0,e=0,n=i.length;e<n;e++)t=i[e],t&&t.__ob__&&t.__ob__.dep.depend(),qt(t)&&ip(t)}function rp(i){return u_(i,!0),qi(i,"__v_isShallow",!0),i}function u_(i,t){Zc(i)||Pi(i,t,Eo())}function Zc(i){return!!(i&&i.__v_isReadonly)}function hi(i){return!!(i&&i.__v_isRef===!0)}function ac(i,t,e){Object.defineProperty(i,e,{enumerable:!0,configurable:!0,get:function(){var n=t[e];if(hi(n))return n.value;var r=n&&n.__ob__;return r&&r.dep.depend(),n},set:function(n){var r=t[e];hi(r)&&!hi(n)?r.value=n:t[e]=n}})}var fn,f_=function(){function i(t){t===void 0&&(t=!1),this.detached=t,this.active=!0,this.effects=[],this.cleanups=[],this.parent=fn,!t&&fn&&(this.index=(fn.scopes||(fn.scopes=[])).push(this)-1)}return i.prototype.run=function(t){if(this.active){var e=fn;try{return fn=this,t()}finally{fn=e}}},i.prototype.on=function(){fn=this},i.prototype.off=function(){fn=this.parent},i.prototype.stop=function(t){if(this.active){var e=void 0,n=void 0;for(e=0,n=this.effects.length;e<n;e++)this.effects[e].teardown();for(e=0,n=this.cleanups.length;e<n;e++)this.cleanups[e]();if(this.scopes)for(e=0,n=this.scopes.length;e<n;e++)this.scopes[e].stop(!0);if(!this.detached&&this.parent&&!t){var r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0,this.active=!1}},i}();function h_(i,t){t===void 0&&(t=fn),t&&t.active&&t.effects.push(i)}function d_(){return fn}function p_(i){var t=i._provided,e=i.$parent&&i.$parent._provided;return e===t?i._provided=Object.create(e):t}var Mf=Br(function(i){var t=i.charAt(0)==="&";i=t?i.slice(1):i;var e=i.charAt(0)==="~";i=e?i.slice(1):i;var n=i.charAt(0)==="!";return i=n?i.slice(1):i,{name:i,once:e,capture:n,passive:t}});function lc(i,t){function e(){var n=e.fns;if(qt(n))for(var r=n.slice(),s=0;s<r.length;s++)er(r[s],null,arguments,t,"v-on handler");else return er(n,null,arguments,t,"v-on handler")}return e.fns=i,e}function sp(i,t,e,n,r,s){var o,a,l,u;for(o in i)a=i[o],l=t[o],u=Mf(o),zt(a)||(zt(l)?(zt(a.fns)&&(a=i[o]=lc(a,s)),xe(u.once)&&(a=i[o]=r(u.name,a,u.capture)),e(u.name,a,u.capture,u.passive,u.params)):a!==l&&(l.fns=a,i[o]=l));for(o in t)zt(i[o])&&(u=Mf(o),n(u.name,t[o],u.capture))}function Hi(i,t,e){i instanceof In&&(i=i.data.hook||(i.data.hook={}));var n,r=i[t];function s(){e.apply(this,arguments),or(n.fns,s)}zt(r)?n=lc([s]):et(r.fns)&&xe(r.merged)?(n=r,n.fns.push(s)):n=lc([r,s]),n.merged=!0,i[t]=n}function m_(i,t,e){var n=t.options.props;if(!zt(n)){var r={},s=i.attrs,o=i.props;if(et(s)||et(o))for(var a in n){var l=To(a);wf(r,o,a,l,!0)||wf(r,s,a,l,!1)}return r}}function wf(i,t,e,n,r){if(et(t)){if(sn(t,e))return i[e]=t[e],r||delete t[e],!0;if(sn(t,n))return i[e]=t[n],r||delete t[n],!0}return!1}function g_(i){for(var t=0;t<i.length;t++)if(qt(i[t]))return Array.prototype.concat.apply([],i);return i}function Kc(i){return wo(i)?[os(i)]:qt(i)?op(i):void 0}function Bs(i){return et(i)&&et(i.text)&&Wg(i.isComment)}function op(i,t){var e=[],n,r,s,o;for(n=0;n<i.length;n++)r=i[n],!(zt(r)||typeof r=="boolean")&&(s=e.length-1,o=e[s],qt(r)?r.length>0&&(r=op(r,"".concat(t||"","_").concat(n)),Bs(r[0])&&Bs(o)&&(e[s]=os(o.text+r[0].text),r.shift()),e.push.apply(e,r)):wo(r)?Bs(o)?e[s]=os(o.text+r):r!==""&&e.push(os(r)):Bs(r)&&Bs(o)?e[s]=os(o.text+r.text):(xe(i._isVList)&&et(r.tag)&&zt(r.key)&&et(t)&&(r.key="__vlist".concat(t,"_").concat(n,"__")),e.push(r)));return e}function __(i,t){var e=null,n,r,s,o;if(qt(i)||typeof i=="string")for(e=new Array(i.length),n=0,r=i.length;n<r;n++)e[n]=t(i[n],n);else if(typeof i=="number")for(e=new Array(i),n=0;n<i;n++)e[n]=t(n+1,n);else if(Je(i))if(Ao&&i[Symbol.iterator]){e=[];for(var a=i[Symbol.iterator](),l=a.next();!l.done;)e.push(t(l.value,e.length)),l=a.next()}else for(s=Object.keys(i),e=new Array(s.length),n=0,r=s.length;n<r;n++)o=s[n],e[n]=t(i[o],o,n);return et(e)||(e=[]),e._isVList=!0,e}function v_(i,t,e,n){var r=this.$scopedSlots[i],s;r?(e=e||{},n&&(e=fe(fe({},n),e)),s=r(e)||(ve(t)?t():t)):s=this.$slots[i]||(ve(t)?t():t);var o=e&&e.slot;return o?this.$createElement("template",{slot:o},s):s}function x_(i){return Oa(this.$options,"filters",i)||qd}function Tf(i,t){return qt(i)?i.indexOf(t)===-1:i!==t}function y_(i,t,e,n,r){var s=Xn.keyCodes[t]||e;return r&&n&&!Xn.keyCodes[t]?Tf(r,n):s?Tf(s,i):n?To(n)!==t:i===void 0}function b_(i,t,e,n,r){if(e&&Je(e)){qt(e)&&(e=Xd(e));var s=void 0,o=function(l){if(l==="class"||l==="style"||Xg(l))s=i;else{var u=i.attrs&&i.attrs.type;s=n||Xn.mustUseProp(t,u,l)?i.domProps||(i.domProps={}):i.attrs||(i.attrs={})}var f=Dr(l),d=To(l);if(!(f in s)&&!(d in s)&&(s[l]=e[l],r)){var p=i.on||(i.on={});p["update:".concat(l)]=function(_){e[l]=_}}};for(var a in e)o(a)}return i}function S_(i,t){var e=this._staticTrees||(this._staticTrees=[]),n=e[i];return n&&!t||(n=e[i]=this.$options.staticRenderFns[i].call(this._renderProxy,this._c,this),ap(n,"__static__".concat(i),!1)),n}function M_(i,t,e){return ap(i,"__once__".concat(t).concat(e?"_".concat(e):""),!0),i}function ap(i,t,e){if(qt(i))for(var n=0;n<i.length;n++)i[n]&&typeof i[n]!="string"&&Ef(i[n],"".concat(t,"_").concat(n),e);else Ef(i,t,e)}function Ef(i,t,e){i.isStatic=!0,i.key=t,i.isOnce=e}function w_(i,t){if(t&&Rn(t)){var e=i.on=i.on?fe({},i.on):{};for(var n in t){var r=e[n],s=t[n];e[n]=r?[].concat(r,s):s}}return i}function lp(i,t,e,n){t=t||{$stable:!e};for(var r=0;r<i.length;r++){var s=i[r];qt(s)?lp(s,t,e):s&&(s.proxy&&(s.fn.proxy=!0),t[s.key]=s.fn)}return n&&(t.$key=n),t}function T_(i,t){for(var e=0;e<t.length;e+=2){var n=t[e];typeof n=="string"&&n&&(i[t[e]]=t[e+1])}return i}function E_(i,t){return typeof i=="string"?t+i:i}function cp(i){i._o=M_,i._n=oo,i._s=jg,i._l=__,i._t=v_,i._q=Rr,i._i=Yd,i._m=S_,i._f=x_,i._k=y_,i._b=b_,i._v=os,i._e=Mr,i._u=lp,i._g=w_,i._d=T_,i._p=E_}function Jc(i,t){if(!i||!i.length)return{};for(var e={},n=0,r=i.length;n<r;n++){var s=i[n],o=s.data;if(o&&o.attrs&&o.attrs.slot&&delete o.attrs.slot,(s.context===t||s.fnContext===t)&&o&&o.slot!=null){var a=o.slot,l=e[a]||(e[a]=[]);s.tag==="template"?l.push.apply(l,s.children||[]):l.push(s)}else(e.default||(e.default=[])).push(s)}for(var u in e)e[u].every(A_)&&delete e[u];return e}function A_(i){return i.isComment&&!i.asyncFactory||i.text===" "}function lo(i){return i.isComment&&i.asyncFactory}function no(i,t,e,n){var r,s=Object.keys(e).length>0,o=t?!!t.$stable:!s,a=t&&t.$key;if(!t)r={};else{if(t._normalized)return t._normalized;if(o&&n&&n!==En&&a===n.$key&&!s&&!n.$hasNormal)return n;r={};for(var l in t)t[l]&&l[0]!=="$"&&(r[l]=C_(i,e,l,t[l]))}for(var u in e)u in r||(r[u]=P_(e,u));return t&&Object.isExtensible(t)&&(t._normalized=r),qi(r,"$stable",o),qi(r,"$key",a),qi(r,"$hasNormal",s),r}function C_(i,t,e,n){var r=function(){var s=ds;Ji(i);var o=arguments.length?n.apply(null,arguments):n({});o=o&&typeof o=="object"&&!qt(o)?[o]:Kc(o);var a=o&&o[0];return Ji(s),o&&(!a||o.length===1&&a.isComment&&!lo(a))?void 0:o};return n.proxy&&Object.defineProperty(t,e,{get:r,enumerable:!0,configurable:!0}),r}function P_(i,t){return function(){return i[t]}}function L_(i){var t=i.$options,e=t.setup;if(e){var n=i._setupContext=D_(i);Ji(i),Rs();var r=er(e,null,[i._props||rp({}),n],i,"setup");if(Is(),Ji(),ve(r))t.render=r;else if(Je(r))if(i._setupState=r,r.__sfc){var o=i._setupProxy={};for(var s in r)s!=="__sfc"&&ac(o,r,s)}else for(var s in r)Kd(s)||ac(i,r,s)}}function D_(i){return{get attrs(){if(!i._attrsProxy){var t=i._attrsProxy={};qi(t,"_v_attr_proxy",!0),Pa(t,i.$attrs,En,i,"$attrs")}return i._attrsProxy},get listeners(){if(!i._listenersProxy){var t=i._listenersProxy={};Pa(t,i.$listeners,En,i,"$listeners")}return i._listenersProxy},get slots(){return I_(i)},emit:$d(i.$emit,i),expose:function(t){t&&Object.keys(t).forEach(function(e){return ac(i,t,e)})}}}function Pa(i,t,e,n,r){var s=!1;for(var o in t)o in i?t[o]!==e[o]&&(s=!0):(s=!0,R_(i,o,n,r));for(var o in i)o in t||(s=!0,delete i[o]);return s}function R_(i,t,e,n){Object.defineProperty(i,t,{enumerable:!0,configurable:!0,get:function(){return e[n][t]}})}function I_(i){return i._slotsProxy||up(i._slotsProxy={},i.$scopedSlots),i._slotsProxy}function up(i,t){for(var e in t)i[e]=t[e];for(var e in i)e in t||delete i[e]}function O_(i){i._vnode=null,i._staticTrees=null;var t=i.$options,e=i.$vnode=t._parentVnode,n=e&&e.context;i.$slots=Jc(t._renderChildren,n),i.$scopedSlots=e?no(i.$parent,e.data.scopedSlots,i.$slots):En,i._c=function(s,o,a,l){return La(i,s,o,a,l,!1)},i.$createElement=function(s,o,a,l){return La(i,s,o,a,l,!0)};var r=e&&e.data;Ir(i,"$attrs",r&&r.attrs||En,null,!0),Ir(i,"$listeners",t._parentListeners||En,null,!0)}var xa=null;function F_(i){cp(i.prototype),i.prototype.$nextTick=function(t){return Qc(t,this)},i.prototype._render=function(){var t=this,e=t.$options,n=e.render,r=e._parentVnode;r&&t._isMounted&&(t.$scopedSlots=no(t.$parent,r.data.scopedSlots,t.$slots,t.$scopedSlots),t._slotsProxy&&up(t._slotsProxy,t.$scopedSlots)),t.$vnode=r;var s=ds,o=xa,a;try{Ji(t),xa=t,a=n.call(t._renderProxy,t.$createElement)}catch(l){Or(l,t,"render"),a=t._vnode}finally{xa=o,Ji(s)}return qt(a)&&a.length===1&&(a=a[0]),a instanceof In||(a=Mr()),a.parent=r,a}}function cl(i,t){return(i.__esModule||Ao&&i[Symbol.toStringTag]==="Module")&&(i=i.default),Je(i)?t.extend(i):i}function N_(i,t,e,n,r){var s=Mr();return s.asyncFactory=i,s.asyncMeta={data:t,context:e,children:n,tag:r},s}function U_(i,t){if(xe(i.error)&&et(i.errorComp))return i.errorComp;if(et(i.resolved))return i.resolved;var e=xa;if(e&&et(i.owners)&&i.owners.indexOf(e)===-1&&i.owners.push(e),xe(i.loading)&&et(i.loadingComp))return i.loadingComp;if(e&&!et(i.owners)){var n=i.owners=[e],r=!0,s=null,o=null;e.$on("hook:destroyed",function(){return or(n,e)});var a=function(d){for(var p=0,_=n.length;p<_;p++)n[p].$forceUpdate();d&&(n.length=0,s!==null&&(clearTimeout(s),s=null),o!==null&&(clearTimeout(o),o=null))},l=Ea(function(d){i.resolved=cl(d,t),r?n.length=0:a(!0)}),u=Ea(function(d){et(i.errorComp)&&(i.error=!0,a(!0))}),f=i(l,u);return Je(f)&&(ic(f)?zt(i.resolved)&&f.then(l,u):ic(f.component)&&(f.component.then(l,u),et(f.error)&&(i.errorComp=cl(f.error,t)),et(f.loading)&&(i.loadingComp=cl(f.loading,t),f.delay===0?i.loading=!0:s=setTimeout(function(){s=null,zt(i.resolved)&&zt(i.error)&&(i.loading=!0,a(!1))},f.delay||200)),et(f.timeout)&&(o=setTimeout(function(){o=null,zt(i.resolved)&&u(null)},f.timeout)))),r=!1,i.loading?i.loadingComp:i.resolved}}function fp(i){if(qt(i))for(var t=0;t<i.length;t++){var e=i[t];if(et(e)&&(et(e.componentOptions)||lo(e)))return e}}var z_=1,hp=2;function La(i,t,e,n,r,s){return(qt(e)||wo(e))&&(r=n,n=e,e=void 0),xe(s)&&(r=hp),k_(i,t,e,n,r)}function k_(i,t,e,n,r){if(et(e)&&et(e.__ob__)||(et(e)&&et(e.is)&&(t=e.is),!t))return Mr();qt(n)&&ve(n[0])&&(e=e||{},e.scopedSlots={default:n[0]},n.length=0),r===hp?n=Kc(n):r===z_&&(n=g_(n));var s,o;if(typeof t=="string"){var a=void 0;o=i.$vnode&&i.$vnode.ns||Xn.getTagNamespace(t),Xn.isReservedTag(t)?s=new In(Xn.parsePlatformTagName(t),e,n,void 0,void 0,i):(!e||!e.pre)&&et(a=Oa(i.$options,"components",t))?s=Of(a,e,i,n,t):s=new In(t,e,n,void 0,void 0,i)}else s=Of(t,e,i,n);return qt(s)?s:et(s)?(et(o)&&dp(s,o),et(e)&&B_(e),s):Mr()}function dp(i,t,e){if(i.ns=t,i.tag==="foreignObject"&&(t=void 0,e=!0),et(i.children))for(var n=0,r=i.children.length;n<r;n++){var s=i.children[n];et(s.tag)&&(zt(s.ns)||xe(e)&&s.tag!=="svg")&&dp(s,t,e)}}function B_(i){Je(i.style)&&Da(i.style),Je(i.class)&&Da(i.class)}function Or(i,t,e){Rs();try{if(t)for(var n=t;n=n.$parent;){var r=n.$options.errorCaptured;if(r)for(var s=0;s<r.length;s++)try{var o=r[s].call(n,i,t,e)===!1;if(o)return}catch(a){Af(a,n,"errorCaptured hook")}}Af(i,t,e)}finally{Is()}}function er(i,t,e,n,r){var s;try{s=e?i.apply(t,e):i.call(t),s&&!s._isVue&&ic(s)&&!s._handled&&(s.catch(function(o){return Or(o,n,r+" (Promise/async)")}),s._handled=!0)}catch(o){Or(o,n,r)}return s}function Af(i,t,e){if(Xn.errorHandler)try{return Xn.errorHandler.call(null,i,t,e)}catch(n){n!==i&&Cf(n)}Cf(i)}function Cf(i,t,e){if(Nn&&typeof console<"u")console.error(i);else throw i}var cc=!1,uc=[],fc=!1;function Ho(){fc=!1;var i=uc.slice(0);uc.length=0;for(var t=0;t<i.length;t++)i[t]()}var Ks;if(typeof Promise<"u"&&hs(Promise)){var G_=Promise.resolve();Ks=function(){G_.then(Ho),s_&&setTimeout(Ue)},cc=!0}else if(!Ls&&typeof MutationObserver<"u"&&(hs(MutationObserver)||MutationObserver.toString()==="[object MutationObserverConstructor]")){var Wo=1,H_=new MutationObserver(Ho),Pf=document.createTextNode(String(Wo));H_.observe(Pf,{characterData:!0}),Ks=function(){Wo=(Wo+1)%2,Pf.data=String(Wo)},cc=!0}else typeof setImmediate<"u"&&hs(setImmediate)?Ks=function(){setImmediate(Ho)}:Ks=function(){setTimeout(Ho,0)};function Qc(i,t){var e;if(uc.push(function(){if(i)try{i.call(t)}catch(n){Or(n,t,"nextTick")}else e&&e(t)}),fc||(fc=!0,Ks()),!i&&typeof Promise<"u")return new Promise(function(n){e=n})}var W_="2.7.16",Lf=new ao;function Da(i){return ya(i,Lf),Lf.clear(),i}function ya(i,t){var e,n,r=qt(i);if(!(!r&&!Je(i)||i.__v_skip||Object.isFrozen(i)||i instanceof In)){if(i.__ob__){var s=i.__ob__.dep.id;if(t.has(s))return;t.add(s)}if(r)for(e=i.length;e--;)ya(i[e],t);else if(hi(i))ya(i.value,t);else for(n=Object.keys(i),e=n.length;e--;)ya(i[n[e]],t)}}var V_=0,tu=function(){function i(t,e,n,r,s){h_(this,fn&&!fn._vm?fn:t?t._scope:void 0),(this.vm=t)&&s&&(t._watcher=this),r?(this.deep=!!r.deep,this.user=!!r.user,this.lazy=!!r.lazy,this.sync=!!r.sync,this.before=r.before):this.deep=this.user=this.lazy=this.sync=!1,this.cb=n,this.id=++V_,this.active=!0,this.post=!1,this.dirty=this.lazy,this.deps=[],this.newDeps=[],this.depIds=new ao,this.newDepIds=new ao,this.expression="",ve(e)?this.getter=e:(this.getter=i_(e),this.getter||(this.getter=Ue)),this.value=this.lazy?void 0:this.get()}return i.prototype.get=function(){Rs(this);var t,e=this.vm;try{t=this.getter.call(e,e)}catch(n){if(this.user)Or(n,e,'getter for watcher "'.concat(this.expression,'"'));else throw n}finally{this.deep&&Da(t),Is(),this.cleanupDeps()}return t},i.prototype.addDep=function(t){var e=t.id;this.newDepIds.has(e)||(this.newDepIds.add(e),this.newDeps.push(t),this.depIds.has(e)||t.addSub(this))},i.prototype.cleanupDeps=function(){for(var t=this.deps.length;t--;){var e=this.deps[t];this.newDepIds.has(e.id)||e.removeSub(this)}var n=this.depIds;this.depIds=this.newDepIds,this.newDepIds=n,this.newDepIds.clear(),n=this.deps,this.deps=this.newDeps,this.newDeps=n,this.newDeps.length=0},i.prototype.update=function(){this.lazy?this.dirty=!0:this.sync?this.run():ov(this)},i.prototype.run=function(){if(this.active){var t=this.get();if(t!==this.value||Je(t)||this.deep){var e=this.value;if(this.value=t,this.user){var n='callback for watcher "'.concat(this.expression,'"');er(this.cb,this.vm,[t,e],this.vm,n)}else this.cb.call(this.vm,t,e)}}},i.prototype.evaluate=function(){this.value=this.get(),this.dirty=!1},i.prototype.depend=function(){for(var t=this.deps.length;t--;)this.deps[t].depend()},i.prototype.teardown=function(){if(this.vm&&!this.vm._isBeingDestroyed&&or(this.vm._scope.effects,this),this.active){for(var t=this.deps.length;t--;)this.deps[t].removeSub(this);this.active=!1,this.onStop&&this.onStop()}},i}();function j_(i){i._events=Object.create(null),i._hasHookEvent=!1;var t=i.$options._parentListeners;t&&pp(i,t)}var co;function $_(i,t){co.$on(i,t)}function X_(i,t){co.$off(i,t)}function q_(i,t){var e=co;return function n(){var r=t.apply(null,arguments);r!==null&&e.$off(i,n)}}function pp(i,t,e){co=i,sp(t,e||{},$_,X_,q_,i),co=void 0}function Y_(i){var t=/^hook:/;i.prototype.$on=function(e,n){var r=this;if(qt(e))for(var s=0,o=e.length;s<o;s++)r.$on(e[s],n);else(r._events[e]||(r._events[e]=[])).push(n),t.test(e)&&(r._hasHookEvent=!0);return r},i.prototype.$once=function(e,n){var r=this;function s(){r.$off(e,s),n.apply(r,arguments)}return s.fn=n,r.$on(e,s),r},i.prototype.$off=function(e,n){var r=this;if(!arguments.length)return r._events=Object.create(null),r;if(qt(e)){for(var s=0,o=e.length;s<o;s++)r.$off(e[s],n);return r}var a=r._events[e];if(!a)return r;if(!n)return r._events[e]=null,r;for(var l,u=a.length;u--;)if(l=a[u],l===n||l.fn===n){a.splice(u,1);break}return r},i.prototype.$emit=function(e){var n=this,r=n._events[e];if(r){r=r.length>1?rc(r):r;for(var s=rc(arguments,1),o='event handler for "'.concat(e,'"'),a=0,l=r.length;a<l;a++)er(r[a],n,s,n,o)}return n}}var wr=null;function mp(i){var t=wr;return wr=i,function(){wr=t}}function Z_(i){var t=i.$options,e=t.parent;if(e&&!t.abstract){for(;e.$options.abstract&&e.$parent;)e=e.$parent;e.$children.push(i)}i.$parent=e,i.$root=e?e.$root:i,i.$children=[],i.$refs={},i._provided=e?e._provided:Object.create(null),i._watcher=null,i._inactive=null,i._directInactive=!1,i._isMounted=!1,i._isDestroyed=!1,i._isBeingDestroyed=!1}function K_(i){i.prototype._update=function(t,e){var n=this,r=n.$el,s=n._vnode,o=mp(n);n._vnode=t,s?n.$el=n.__patch__(s,t):n.$el=n.__patch__(n.$el,t,e,!1),o(),r&&(r.__vue__=null),n.$el&&(n.$el.__vue__=n);for(var a=n;a&&a.$vnode&&a.$parent&&a.$vnode===a.$parent._vnode;)a.$parent.$el=a.$el,a=a.$parent},i.prototype.$forceUpdate=function(){var t=this;t._watcher&&t._watcher.update()},i.prototype.$destroy=function(){var t=this;if(!t._isBeingDestroyed){ii(t,"beforeDestroy"),t._isBeingDestroyed=!0;var e=t.$parent;e&&!e._isBeingDestroyed&&!t.$options.abstract&&or(e.$children,t),t._scope.stop(),t._data.__ob__&&t._data.__ob__.vmCount--,t._isDestroyed=!0,t.__patch__(t._vnode,null),ii(t,"destroyed"),t.$off(),t.$el&&(t.$el.__vue__=null),t.$vnode&&(t.$vnode.parent=null)}}}function J_(i,t,e){i.$el=t,i.$options.render||(i.$options.render=Mr),ii(i,"beforeMount");var n;n=function(){i._update(i._render(),e)};var r={before:function(){i._isMounted&&!i._isDestroyed&&ii(i,"beforeUpdate")}};new tu(i,n,Ue,r,!0),e=!1;var s=i._preWatchers;if(s)for(var o=0;o<s.length;o++)s[o].run();return i.$vnode==null&&(i._isMounted=!0,ii(i,"mounted")),i}function Q_(i,t,e,n,r){var s=n.data.scopedSlots,o=i.$scopedSlots,a=!!(s&&!s.$stable||o!==En&&!o.$stable||s&&i.$scopedSlots.$key!==s.$key||!s&&i.$scopedSlots.$key),l=!!(r||i.$options._renderChildren||a),u=i.$vnode;i.$options._parentVnode=n,i.$vnode=n,i._vnode&&(i._vnode.parent=n),i.$options._renderChildren=r;var f=n.data.attrs||En;i._attrsProxy&&Pa(i._attrsProxy,f,u.data&&u.data.attrs||En,i,"$attrs")&&(l=!0),i.$attrs=f,e=e||En;var d=i.$options._parentListeners;if(i._listenersProxy&&Pa(i._listenersProxy,e,d||En,i,"$listeners"),i.$listeners=i.$options._parentListeners=e,pp(i,e,d),t&&i.$options.props){tr(!1);for(var p=i._props,_=i.$options._propKeys||[],v=0;v<_.length;v++){var h=_[v],m=i.$options.props;p[h]=ou(h,m,t,i)}tr(!0),i.$options.propsData=t}l&&(i.$slots=Jc(r,n.context),i.$forceUpdate())}function gp(i){for(;i&&(i=i.$parent);)if(i._inactive)return!0;return!1}function eu(i,t){if(t){if(i._directInactive=!1,gp(i))return}else if(i._directInactive)return;if(i._inactive||i._inactive===null){i._inactive=!1;for(var e=0;e<i.$children.length;e++)eu(i.$children[e]);ii(i,"activated")}}function _p(i,t){if(!(t&&(i._directInactive=!0,gp(i)))&&!i._inactive){i._inactive=!0;for(var e=0;e<i.$children.length;e++)_p(i.$children[e]);ii(i,"deactivated")}}function ii(i,t,e,n){n===void 0&&(n=!0),Rs();var r=ds,s=d_();n&&Ji(i);var o=i.$options[t],a="".concat(t," hook");if(o)for(var l=0,u=o.length;l<u;l++)er(o[l],i,e||null,i,a);i._hasHookEvent&&i.$emit("hook:"+t),n&&(Ji(r),s&&s.on()),Is()}var Mi=[],nu=[],Ra={},hc=!1,iu=!1,as=0;function tv(){as=Mi.length=nu.length=0,Ra={},hc=iu=!1}var vp=0,dc=Date.now;if(Nn&&!Ls){var ul=window.performance;ul&&typeof ul.now=="function"&&dc()>document.createEvent("Event").timeStamp&&(dc=function(){return ul.now()})}var ev=function(i,t){if(i.post){if(!t.post)return 1}else if(t.post)return-1;return i.id-t.id};function nv(){vp=dc(),iu=!0;var i,t;for(Mi.sort(ev),as=0;as<Mi.length;as++)i=Mi[as],i.before&&i.before(),t=i.id,Ra[t]=null,i.run();var e=nu.slice(),n=Mi.slice();tv(),sv(e),iv(n),a_(),Aa&&Xn.devtools&&Aa.emit("flush")}function iv(i){for(var t=i.length;t--;){var e=i[t],n=e.vm;n&&n._watcher===e&&n._isMounted&&!n._isDestroyed&&ii(n,"updated")}}function rv(i){i._inactive=!1,nu.push(i)}function sv(i){for(var t=0;t<i.length;t++)i[t]._inactive=!0,eu(i[t],!0)}function ov(i){var t=i.id;if(Ra[t]==null&&!(i===Qi.target&&i.noRecurse)){if(Ra[t]=!0,!iu)Mi.push(i);else{for(var e=Mi.length-1;e>as&&Mi[e].id>i.id;)e--;Mi.splice(e+1,0,i)}hc||(hc=!0,Qc(nv))}}function av(i){var t=i.$options.provide;if(t){var e=ve(t)?t.call(i):t;if(!Je(e))return;for(var n=p_(i),r=Ao?Reflect.ownKeys(e):Object.keys(e),s=0;s<r.length;s++){var o=r[s];Object.defineProperty(n,o,Object.getOwnPropertyDescriptor(e,o))}}}function lv(i){var t=xp(i.$options.inject,i);t&&(tr(!1),Object.keys(t).forEach(function(e){Ir(i,e,t[e])}),tr(!0))}function xp(i,t){if(i){for(var e=Object.create(null),n=Ao?Reflect.ownKeys(i):Object.keys(i),r=0;r<n.length;r++){var s=n[r];if(s!=="__ob__"){var o=i[s].from;if(o in t._provided)e[s]=t._provided[o];else if("default"in i[s]){var a=i[s].default;e[s]=ve(a)?a.call(t):a}}}return e}}function ru(i,t,e,n,r){var s=this,o=r.options,a;sn(n,"_uid")?(a=Object.create(n),a._original=n):(a=n,n=n._original);var l=xe(o._compiled),u=!l;this.data=i,this.props=t,this.children=e,this.parent=n,this.listeners=i.on||En,this.injections=xp(o.inject,n),this.slots=function(){return s.$slots||no(n,i.scopedSlots,s.$slots=Jc(e,n)),s.$slots},Object.defineProperty(this,"scopedSlots",{enumerable:!0,get:function(){return no(n,i.scopedSlots,this.slots())}}),l&&(this.$options=o,this.$slots=this.slots(),this.$scopedSlots=no(n,i.scopedSlots,this.$slots)),o._scopeId?this._c=function(f,d,p,_){var v=La(a,f,d,p,_,u);return v&&!qt(v)&&(v.fnScopeId=o._scopeId,v.fnContext=n),v}:this._c=function(f,d,p,_){return La(a,f,d,p,_,u)}}cp(ru.prototype);function cv(i,t,e,n,r){var s=i.options,o={},a=s.props;if(et(a))for(var l in a)o[l]=ou(l,a,t||En);else et(e.attrs)&&Rf(o,e.attrs),et(e.props)&&Rf(o,e.props);var u=new ru(e,o,r,n,i),f=s.render.call(null,u._c,u);if(f instanceof In)return Df(f,e,u.parent,s);if(qt(f)){for(var d=Kc(f)||[],p=new Array(d.length),_=0;_<d.length;_++)p[_]=Df(d[_],e,u.parent,s);return p}}function Df(i,t,e,n,r){var s=oc(i);return s.fnContext=e,s.fnOptions=n,t.slot&&((s.data||(s.data={})).slot=t.slot),s}function Rf(i,t){for(var e in t)i[Dr(e)]=t[e]}function Ia(i){return i.name||i.__name||i._componentTag}var su={init:function(i,t){if(i.componentInstance&&!i.componentInstance._isDestroyed&&i.data.keepAlive){var e=i;su.prepatch(e,e)}else{var n=i.componentInstance=uv(i,wr);n.$mount(t?i.elm:void 0,t)}},prepatch:function(i,t){var e=t.componentOptions,n=t.componentInstance=i.componentInstance;Q_(n,e.propsData,e.listeners,t,e.children)},insert:function(i){var t=i.context,e=i.componentInstance;e._isMounted||(e._isMounted=!0,ii(e,"mounted")),i.data.keepAlive&&(t._isMounted?rv(e):eu(e,!0))},destroy:function(i){var t=i.componentInstance;t._isDestroyed||(i.data.keepAlive?_p(t,!0):t.$destroy())}},If=Object.keys(su);function Of(i,t,e,n,r){if(!zt(i)){var s=e.$options._base;if(Je(i)&&(i=s.extend(i)),typeof i=="function"){var o;if(zt(i.cid)&&(o=i,i=U_(o,s),i===void 0))return N_(o,t,e,n,r);t=t||{},lu(i),et(t.model)&&dv(i.options,t);var a=m_(t,i);if(xe(i.options.functional))return cv(i,a,t,e,n);var l=t.on;if(t.on=t.nativeOn,xe(i.options.abstract)){var u=t.slot;t={},u&&(t.slot=u)}fv(t);var f=Ia(i.options)||r,d=new In("vue-component-".concat(i.cid).concat(f?"-".concat(f):""),t,void 0,void 0,void 0,e,{Ctor:i,propsData:a,listeners:l,tag:r,children:n},o);return d}}}function uv(i,t){var e={_isComponent:!0,_parentVnode:i,parent:t},n=i.data.inlineTemplate;return et(n)&&(e.render=n.render,e.staticRenderFns=n.staticRenderFns),new i.componentOptions.Ctor(e)}function fv(i){for(var t=i.hook||(i.hook={}),e=0;e<If.length;e++){var n=If[e],r=t[n],s=su[n];r!==s&&!(r&&r._merged)&&(t[n]=r?hv(s,r):s)}}function hv(i,t){var e=function(n,r){i(n,r),t(n,r)};return e._merged=!0,e}function dv(i,t){var e=i.model&&i.model.prop||"value",n=i.model&&i.model.event||"input";(t.attrs||(t.attrs={}))[e]=t.model.value;var r=t.on||(t.on={}),s=r[n],o=t.model.callback;et(s)?(qt(s)?s.indexOf(o)===-1:s!==o)&&(r[n]=[o].concat(s)):r[n]=o}var pv=Ue,ui=Xn.optionMergeStrategies;function uo(i,t,e){if(e===void 0&&(e=!0),!t)return i;for(var n,r,s,o=Ao?Reflect.ownKeys(t):Object.keys(t),a=0;a<o.length;a++)n=o[a],n!=="__ob__"&&(r=i[n],s=t[n],!e||!sn(i,n)?Yc(i,n,s):r!==s&&Rn(r)&&Rn(s)&&uo(r,s));return i}function Ff(i,t,e){return e?function(){var r=ve(t)?t.call(e,e):t,s=ve(i)?i.call(e,e):i;return r?uo(r,s):s}:t?i?function(){return uo(ve(t)?t.call(this,this):t,ve(i)?i.call(this,this):i)}:t:i}ui.data=function(i,t,e){return e?Ff(i,t,e):t&&typeof t!="function"?i:Ff(i,t)};function mv(i,t){var e=t?i?i.concat(t):qt(t)?t:[t]:i;return e&&gv(e)}function gv(i){for(var t=[],e=0;e<i.length;e++)t.indexOf(i[e])===-1&&t.push(i[e]);return t}Zd.forEach(function(i){ui[i]=mv});function _v(i,t,e,n){var r=Object.create(i||null);return t?fe(r,t):r}ja.forEach(function(i){ui[i+"s"]=_v});ui.watch=function(i,t,e,n){if(i===sc&&(i=void 0),t===sc&&(t=void 0),!t)return Object.create(i||null);if(!i)return t;var r={};fe(r,i);for(var s in t){var o=r[s],a=t[s];o&&!qt(o)&&(o=[o]),r[s]=o?o.concat(a):qt(a)?a:[a]}return r};ui.props=ui.methods=ui.inject=ui.computed=function(i,t,e,n){if(!i)return t;var r=Object.create(null);return fe(r,i),t&&fe(r,t),r};ui.provide=function(i,t){return i?function(){var e=Object.create(null);return uo(e,ve(i)?i.call(this):i),t&&uo(e,ve(t)?t.call(this):t,!1),e}:t};var vv=function(i,t){return t===void 0?i:t};function xv(i,t){var e=i.props;if(e){var n={},r,s,o;if(qt(e))for(r=e.length;r--;)s=e[r],typeof s=="string"&&(o=Dr(s),n[o]={type:null});else if(Rn(e))for(var a in e)s=e[a],o=Dr(a),n[o]=Rn(s)?s:{type:s};i.props=n}}function yv(i,t){var e=i.inject;if(e){var n=i.inject={};if(qt(e))for(var r=0;r<e.length;r++)n[e[r]]={from:e[r]};else if(Rn(e))for(var s in e){var o=e[s];n[s]=Rn(o)?fe({from:s},o):{from:o}}}}function bv(i){var t=i.directives;if(t)for(var e in t){var n=t[e];ve(n)&&(t[e]={bind:n,update:n})}}function Fr(i,t,e){if(ve(t)&&(t=t.options),xv(t),yv(t),bv(t),!t._base&&(t.extends&&(i=Fr(i,t.extends,e)),t.mixins))for(var n=0,r=t.mixins.length;n<r;n++)i=Fr(i,t.mixins[n],e);var s={},o;for(o in i)a(o);for(o in t)sn(i,o)||a(o);function a(l){var u=ui[l]||vv;s[l]=u(i[l],t[l],e,l)}return s}function Oa(i,t,e,n){if(typeof e=="string"){var r=i[t];if(sn(r,e))return r[e];var s=Dr(e);if(sn(r,s))return r[s];var o=Zg(s);if(sn(r,o))return r[o];var a=r[e]||r[s]||r[o];return a}}function ou(i,t,e,n){var r=t[i],s=!sn(e,i),o=e[i],a=Uf(Boolean,r.type);if(a>-1){if(s&&!sn(r,"default"))o=!1;else if(o===""||o===To(i)){var l=Uf(String,r.type);(l<0||a<l)&&(o=!0)}}if(o===void 0){o=Sv(n,r,i);var u=qc;tr(!0),Pi(o),tr(u)}return o}function Sv(i,t,e){if(sn(t,"default")){var n=t.default;return i&&i.$options.propsData&&i.$options.propsData[e]===void 0&&i._props[e]!==void 0?i._props[e]:ve(n)&&pc(t.type)!=="Function"?n.call(i):n}}var Mv=/^\s*function (\w+)/;function pc(i){var t=i&&i.toString().match(Mv);return t?t[1]:""}function Nf(i,t){return pc(i)===pc(t)}function Uf(i,t){if(!qt(t))return Nf(t,i)?0:-1;for(var e=0,n=t.length;e<n;e++)if(Nf(t[e],i))return e;return-1}var Gi={enumerable:!0,configurable:!0,get:Ue,set:Ue};function au(i,t,e){Gi.get=function(){return this[t][e]},Gi.set=function(r){this[t][e]=r},Object.defineProperty(i,e,Gi)}function wv(i){var t=i.$options;if(t.props&&Tv(i,t.props),L_(i),t.methods&&Lv(i,t.methods),t.data)Ev(i);else{var e=Pi(i._data={});e&&e.vmCount++}t.computed&&Pv(i,t.computed),t.watch&&t.watch!==sc&&Dv(i,t.watch)}function Tv(i,t){var e=i.$options.propsData||{},n=i._props=rp({}),r=i.$options._propKeys=[],s=!i.$parent;s||tr(!1);var o=function(l){r.push(l);var u=ou(l,t,e,i);Ir(n,l,u,void 0,!0),l in i||au(i,"_props",l)};for(var a in t)o(a);tr(!0)}function Ev(i){var t=i.$options.data;t=i._data=ve(t)?Av(t,i):t||{},Rn(t)||(t={});var e=Object.keys(t),n=i.$options.props;i.$options.methods;for(var r=e.length;r--;){var s=e[r];n&&sn(n,s)||Kd(s)||au(i,"_data",s)}var o=Pi(t);o&&o.vmCount++}function Av(i,t){Rs();try{return i.call(t,t)}catch(e){return Or(e,t,"data()"),{}}finally{Is()}}var Cv={lazy:!0};function Pv(i,t){var e=i._computedWatchers=Object.create(null),n=Eo();for(var r in t){var s=t[r],o=ve(s)?s:s.get;n||(e[r]=new tu(i,o||Ue,Ue,Cv)),r in i||yp(i,r,s)}}function yp(i,t,e){var n=!Eo();ve(e)?(Gi.get=n?zf(t):kf(e),Gi.set=Ue):(Gi.get=e.get?n&&e.cache!==!1?zf(t):kf(e.get):Ue,Gi.set=e.set||Ue),Object.defineProperty(i,t,Gi)}function zf(i){return function(){var e=this._computedWatchers&&this._computedWatchers[i];if(e)return e.dirty&&e.evaluate(),Qi.target&&e.depend(),e.value}}function kf(i){return function(){return i.call(this,this)}}function Lv(i,t){i.$options.props;for(var e in t)i[e]=typeof t[e]!="function"?Ue:$d(t[e],i)}function Dv(i,t){for(var e in t){var n=t[e];if(qt(n))for(var r=0;r<n.length;r++)mc(i,e,n[r]);else mc(i,e,n)}}function mc(i,t,e,n){return Rn(e)&&(n=e,e=e.handler),typeof e=="string"&&(e=i[e]),i.$watch(t,e,n)}function Rv(i){var t={};t.get=function(){return this._data};var e={};e.get=function(){return this._props},Object.defineProperty(i.prototype,"$data",t),Object.defineProperty(i.prototype,"$props",e),i.prototype.$set=Yc,i.prototype.$delete=np,i.prototype.$watch=function(n,r,s){var o=this;if(Rn(r))return mc(o,n,r,s);s=s||{},s.user=!0;var a=new tu(o,n,r,s);if(s.immediate){var l='callback for immediate watcher "'.concat(a.expression,'"');Rs(),er(r,o,[a.value],o,l),Is()}return function(){a.teardown()}}}var Iv=0;function Ov(i){i.prototype._init=function(t){var e=this;e._uid=Iv++,e._isVue=!0,e.__v_skip=!0,e._scope=new f_(!0),e._scope.parent=void 0,e._scope._vm=!0,t&&t._isComponent?Fv(e,t):e.$options=Fr(lu(e.constructor),t||{},e),e._renderProxy=e,e._self=e,Z_(e),j_(e),O_(e),ii(e,"beforeCreate",void 0,!1),lv(e),wv(e),av(e),ii(e,"created"),e.$options.el&&e.$mount(e.$options.el)}}function Fv(i,t){var e=i.$options=Object.create(i.constructor.options),n=t._parentVnode;e.parent=t.parent,e._parentVnode=n;var r=n.componentOptions;e.propsData=r.propsData,e._parentListeners=r.listeners,e._renderChildren=r.children,e._componentTag=r.tag,t.render&&(e.render=t.render,e.staticRenderFns=t.staticRenderFns)}function lu(i){var t=i.options;if(i.super){var e=lu(i.super),n=i.superOptions;if(e!==n){i.superOptions=e;var r=Nv(i);r&&fe(i.extendOptions,r),t=i.options=Fr(e,i.extendOptions),t.name&&(t.components[t.name]=i)}}return t}function Nv(i){var t,e=i.options,n=i.sealedOptions;for(var r in e)e[r]!==n[r]&&(t||(t={}),t[r]=e[r]);return t}function Ce(i){this._init(i)}Ov(Ce);Rv(Ce);Y_(Ce);K_(Ce);F_(Ce);function Uv(i){i.use=function(t){var e=this._installedPlugins||(this._installedPlugins=[]);if(e.indexOf(t)>-1)return this;var n=rc(arguments,1);return n.unshift(this),ve(t.install)?t.install.apply(t,n):ve(t)&&t.apply(null,n),e.push(t),this}}function zv(i){i.mixin=function(t){return this.options=Fr(this.options,t),this}}function kv(i){i.cid=0;var t=1;i.extend=function(e){e=e||{};var n=this,r=n.cid,s=e._Ctor||(e._Ctor={});if(s[r])return s[r];var o=Ia(e)||Ia(n.options),a=function(u){this._init(u)};return a.prototype=Object.create(n.prototype),a.prototype.constructor=a,a.cid=t++,a.options=Fr(n.options,e),a.super=n,a.options.props&&Bv(a),a.options.computed&&Gv(a),a.extend=n.extend,a.mixin=n.mixin,a.use=n.use,ja.forEach(function(l){a[l]=n[l]}),o&&(a.options.components[o]=a),a.superOptions=n.options,a.extendOptions=e,a.sealedOptions=fe({},a.options),s[r]=a,a}}function Bv(i){var t=i.options.props;for(var e in t)au(i.prototype,"_props",e)}function Gv(i){var t=i.options.computed;for(var e in t)yp(i.prototype,e,t[e])}function Hv(i){ja.forEach(function(t){i[t]=function(e,n){return n?(t==="component"&&Rn(n)&&(n.name=n.name||e,n=this.options._base.extend(n)),t==="directive"&&ve(n)&&(n={bind:n,update:n}),this.options[t+"s"][e]=n,n):this.options[t+"s"][e]}})}function Bf(i){return i&&(Ia(i.Ctor.options)||i.tag)}function Vo(i,t){return qt(i)?i.indexOf(t)>-1:typeof i=="string"?i.split(",").indexOf(t)>-1:Vg(i)?i.test(t):!1}function Gf(i,t){var e=i.cache,n=i.keys,r=i._vnode,s=i.$vnode;for(var o in e){var a=e[o];if(a){var l=a.name;l&&!t(l)&&gc(e,o,n,r)}}s.componentOptions.children=void 0}function gc(i,t,e,n){var r=i[t];r&&(!n||r.tag!==n.tag)&&r.componentInstance.$destroy(),i[t]=null,or(e,t)}var Hf=[String,RegExp,Array],Wv={name:"keep-alive",abstract:!0,props:{include:Hf,exclude:Hf,max:[String,Number]},methods:{cacheVNode:function(){var i=this,t=i.cache,e=i.keys,n=i.vnodeToCache,r=i.keyToCache;if(n){var s=n.tag,o=n.componentInstance,a=n.componentOptions;t[r]={name:Bf(a),tag:s,componentInstance:o},e.push(r),this.max&&e.length>parseInt(this.max)&&gc(t,e[0],e,this._vnode),this.vnodeToCache=null}}},created:function(){this.cache=Object.create(null),this.keys=[]},destroyed:function(){for(var i in this.cache)gc(this.cache,i,this.keys)},mounted:function(){var i=this;this.cacheVNode(),this.$watch("include",function(t){Gf(i,function(e){return Vo(t,e)})}),this.$watch("exclude",function(t){Gf(i,function(e){return!Vo(t,e)})})},updated:function(){this.cacheVNode()},render:function(){var i=this.$slots.default,t=fp(i),e=t&&t.componentOptions;if(e){var n=Bf(e),r=this,s=r.include,o=r.exclude;if(s&&(!n||!Vo(s,n))||o&&n&&Vo(o,n))return t;var a=this,l=a.cache,u=a.keys,f=t.key==null?e.Ctor.cid+(e.tag?"::".concat(e.tag):""):t.key;l[f]?(t.componentInstance=l[f].componentInstance,or(u,f),u.push(f)):(this.vnodeToCache=t,this.keyToCache=f),t.data.keepAlive=!0}return t||i&&i[0]}},Vv={KeepAlive:Wv};function jv(i){var t={};t.get=function(){return Xn},Object.defineProperty(i,"config",t),i.util={warn:pv,extend:fe,mergeOptions:Fr,defineReactive:Ir},i.set=Yc,i.delete=np,i.nextTick=Qc,i.observable=function(e){return Pi(e),e},i.options=Object.create(null),ja.forEach(function(e){i.options[e+"s"]=Object.create(null)}),i.options._base=i,fe(i.options.components,Vv),Uv(i),zv(i),kv(i),Hv(i)}jv(Ce);Object.defineProperty(Ce.prototype,"$isServer",{get:Eo});Object.defineProperty(Ce.prototype,"$ssrContext",{get:function(){return this.$vnode&&this.$vnode.ssrContext}});Object.defineProperty(Ce,"FunctionalRenderContext",{value:ru});Ce.version=W_;var $v=ri("style,class"),Xv=ri("input,textarea,option,select,progress"),qv=function(i,t,e){return e==="value"&&Xv(i)&&t!=="button"||e==="selected"&&i==="option"||e==="checked"&&i==="input"||e==="muted"&&i==="video"},bp=ri("contenteditable,draggable,spellcheck"),Yv=ri("events,caret,typing,plaintext-only"),Zv=function(i,t){return Fa(t)||t==="false"?"false":i==="contenteditable"&&Yv(t)?t:"true"},Kv=ri("allowfullscreen,async,autofocus,autoplay,checked,compact,controls,declare,default,defaultchecked,defaultmuted,defaultselected,defer,disabled,enabled,formnovalidate,hidden,indeterminate,inert,ismap,itemscope,loop,multiple,muted,nohref,noresize,noshade,novalidate,nowrap,open,pauseonexit,readonly,required,reversed,scoped,seamless,selected,sortable,truespeed,typemustmatch,visible"),_c="http://www.w3.org/1999/xlink",cu=function(i){return i.charAt(5)===":"&&i.slice(0,5)==="xlink"},Sp=function(i){return cu(i)?i.slice(6,i.length):""},Fa=function(i){return i==null||i===!1};function Jv(i){for(var t=i.data,e=i,n=i;et(n.componentInstance);)n=n.componentInstance._vnode,n&&n.data&&(t=Wf(n.data,t));for(;et(e=e.parent);)e&&e.data&&(t=Wf(t,e.data));return Qv(t.staticClass,t.class)}function Wf(i,t){return{staticClass:uu(i.staticClass,t.staticClass),class:et(i.class)?[i.class,t.class]:t.class}}function Qv(i,t){return et(i)||et(t)?uu(i,fu(t)):""}function uu(i,t){return i?t?i+" "+t:i:t||""}function fu(i){return Array.isArray(i)?t0(i):Je(i)?e0(i):typeof i=="string"?i:""}function t0(i){for(var t="",e,n=0,r=i.length;n<r;n++)et(e=fu(i[n]))&&e!==""&&(t&&(t+=" "),t+=e);return t}function e0(i){var t="";for(var e in i)i[e]&&(t&&(t+=" "),t+=e);return t}var n0={svg:"http://www.w3.org/2000/svg",math:"http://www.w3.org/1998/Math/MathML"},i0=ri("html,body,base,head,link,meta,style,title,address,article,aside,footer,header,h1,h2,h3,h4,h5,h6,hgroup,nav,section,div,dd,dl,dt,figcaption,figure,picture,hr,img,li,main,ol,p,pre,ul,a,b,abbr,bdi,bdo,br,cite,code,data,dfn,em,i,kbd,mark,q,rp,rt,rtc,ruby,s,samp,small,span,strong,sub,sup,time,u,var,wbr,area,audio,map,track,video,embed,object,param,source,canvas,script,noscript,del,ins,caption,col,colgroup,table,thead,tbody,td,th,tr,button,datalist,fieldset,form,input,label,legend,meter,optgroup,option,output,progress,select,textarea,details,dialog,menu,menuitem,summary,content,element,shadow,template,blockquote,iframe,tfoot"),hu=ri("svg,animate,circle,clippath,cursor,defs,desc,ellipse,filter,font-face,foreignobject,g,glyph,image,line,marker,mask,missing-glyph,path,pattern,polygon,polyline,rect,switch,symbol,text,textpath,tspan,use,view",!0),Mp=function(i){return i0(i)||hu(i)};function r0(i){if(hu(i))return"svg";if(i==="math")return"math"}var jo=Object.create(null);function s0(i){if(!Nn)return!0;if(Mp(i))return!1;if(i=i.toLowerCase(),jo[i]!=null)return jo[i];var t=document.createElement(i);return i.indexOf("-")>-1?jo[i]=t.constructor===window.HTMLUnknownElement||t.constructor===window.HTMLElement:jo[i]=/HTMLUnknownElement/.test(t.toString())}var vc=ri("text,number,password,search,email,tel,url");function o0(i){if(typeof i=="string"){var t=document.querySelector(i);return t||document.createElement("div")}else return i}function a0(i,t){var e=document.createElement(i);return i!=="select"||t.data&&t.data.attrs&&t.data.attrs.multiple!==void 0&&e.setAttribute("multiple","multiple"),e}function l0(i,t){return document.createElementNS(n0[i],t)}function c0(i){return document.createTextNode(i)}function u0(i){return document.createComment(i)}function f0(i,t,e){i.insertBefore(t,e)}function h0(i,t){i.removeChild(t)}function d0(i,t){i.appendChild(t)}function p0(i){return i.parentNode}function m0(i){return i.nextSibling}function g0(i){return i.tagName}function _0(i,t){i.textContent=t}function v0(i,t){i.setAttribute(t,"")}var x0=Object.freeze({__proto__:null,createElement:a0,createElementNS:l0,createTextNode:c0,createComment:u0,insertBefore:f0,removeChild:h0,appendChild:d0,parentNode:p0,nextSibling:m0,tagName:g0,setTextContent:_0,setStyleScope:v0}),y0={create:function(i,t){ls(t)},update:function(i,t){i.data.ref!==t.data.ref&&(ls(i,!0),ls(t))},destroy:function(i){ls(i,!0)}};function ls(i,t){var e=i.data.ref;if(et(e)){var n=i.context,r=i.componentInstance||i.elm,s=t?null:r,o=t?void 0:r;if(ve(e)){er(e,n,[s],n,"template ref function");return}var a=i.data.refInFor,l=typeof e=="string"||typeof e=="number",u=hi(e),f=n.$refs;if(l||u){if(a){var d=l?f[e]:e.value;t?qt(d)&&or(d,r):qt(d)?d.includes(r)||d.push(r):l?(f[e]=[r],Vf(n,e,f[e])):e.value=[r]}else if(l){if(t&&f[e]!==r)return;f[e]=o,Vf(n,e,s)}else if(u){if(t&&e.value!==r)return;e.value=s}}}}function Vf(i,t,e){var n=i._setupState;n&&sn(n,t)&&(hi(n[t])?n[t].value=e:n[t]=e)}var Wi=new In("",{},[]),Gs=["create","activate","update","remove","destroy"];function ur(i,t){return i.key===t.key&&i.asyncFactory===t.asyncFactory&&(i.tag===t.tag&&i.isComment===t.isComment&&et(i.data)===et(t.data)&&b0(i,t)||xe(i.isAsyncPlaceholder)&&zt(t.asyncFactory.error))}function b0(i,t){if(i.tag!=="input")return!0;var e,n=et(e=i.data)&&et(e=e.attrs)&&e.type,r=et(e=t.data)&&et(e=e.attrs)&&e.type;return n===r||vc(n)&&vc(r)}function S0(i,t,e){var n,r,s={};for(n=t;n<=e;++n)r=i[n].key,et(r)&&(s[r]=n);return s}function M0(i){var t,e,n={},r=i.modules,s=i.nodeOps;for(t=0;t<Gs.length;++t)for(n[Gs[t]]=[],e=0;e<r.length;++e)et(r[e][Gs[t]])&&n[Gs[t]].push(r[e][Gs[t]]);function o(L){return new In(s.tagName(L).toLowerCase(),{},[],void 0,L)}function a(L,T){function R(){--R.listeners===0&&l(L)}return R.listeners=T,R}function l(L){var T=s.parentNode(L);et(T)&&s.removeChild(T,L)}function u(L,T,R,H,B,X,W){if(et(L.elm)&&et(X)&&(L=X[W]=oc(L)),L.isRootInsert=!B,!f(L,T,R,H)){var Z=L.data,J=L.children,ut=L.tag;et(ut)?(L.elm=L.ns?s.createElementNS(L.ns,ut):s.createElement(ut,L),y(L),v(L,J,T),et(Z)&&m(L,T),_(R,L.elm,H)):xe(L.isComment)?(L.elm=s.createComment(L.text),_(R,L.elm,H)):(L.elm=s.createTextNode(L.text),_(R,L.elm,H))}}function f(L,T,R,H){var B=L.data;if(et(B)){var X=et(L.componentInstance)&&B.keepAlive;if(et(B=B.hook)&&et(B=B.init)&&B(L,!1),et(L.componentInstance))return d(L,T),_(R,L.elm,H),xe(X)&&p(L,T,R,H),!0}}function d(L,T){et(L.data.pendingInsert)&&(T.push.apply(T,L.data.pendingInsert),L.data.pendingInsert=null),L.elm=L.componentInstance.$el,h(L)?(m(L,T),y(L)):(ls(L),T.push(L))}function p(L,T,R,H){for(var B,X=L;X.componentInstance;)if(X=X.componentInstance._vnode,et(B=X.data)&&et(B=B.transition)){for(B=0;B<n.activate.length;++B)n.activate[B](Wi,X);T.push(X);break}_(R,L.elm,H)}function _(L,T,R){et(L)&&(et(R)?s.parentNode(R)===L&&s.insertBefore(L,T,R):s.appendChild(L,T))}function v(L,T,R){if(qt(T))for(var H=0;H<T.length;++H)u(T[H],R,L.elm,null,!0,T,H);else wo(L.text)&&s.appendChild(L.elm,s.createTextNode(String(L.text)))}function h(L){for(;L.componentInstance;)L=L.componentInstance._vnode;return et(L.tag)}function m(L,T){for(var R=0;R<n.create.length;++R)n.create[R](Wi,L);t=L.data.hook,et(t)&&(et(t.create)&&t.create(Wi,L),et(t.insert)&&T.push(L))}function y(L){var T;if(et(T=L.fnScopeId))s.setStyleScope(L.elm,T);else for(var R=L;R;)et(T=R.context)&&et(T=T.$options._scopeId)&&s.setStyleScope(L.elm,T),R=R.parent;et(T=wr)&&T!==L.context&&T!==L.fnContext&&et(T=T.$options._scopeId)&&s.setStyleScope(L.elm,T)}function E(L,T,R,H,B,X){for(;H<=B;++H)u(R[H],X,L,T,!1,R,H)}function M(L){var T,R,H=L.data;if(et(H))for(et(T=H.hook)&&et(T=T.destroy)&&T(L),T=0;T<n.destroy.length;++T)n.destroy[T](L);if(et(T=L.children))for(R=0;R<L.children.length;++R)M(L.children[R])}function S(L,T,R){for(;T<=R;++T){var H=L[T];et(H)&&(et(H.tag)?(C(H),M(H)):l(H.elm))}}function C(L,T){if(et(T)||et(L.data)){var R,H=n.remove.length+1;for(et(T)?T.listeners+=H:T=a(L.elm,H),et(R=L.componentInstance)&&et(R=R._vnode)&&et(R.data)&&C(R,T),R=0;R<n.remove.length;++R)n.remove[R](L,T);et(R=L.data.hook)&&et(R=R.remove)?R(L,T):T()}else l(L.elm)}function z(L,T,R,H,B){for(var X=0,W=0,Z=T.length-1,J=T[0],ut=T[Z],j=R.length-1,rt=R[0],lt=R[j],q,vt,xt,bt,Mt=!B;X<=Z&&W<=j;)zt(J)?J=T[++X]:zt(ut)?ut=T[--Z]:ur(J,rt)?(w(J,rt,H,R,W),J=T[++X],rt=R[++W]):ur(ut,lt)?(w(ut,lt,H,R,j),ut=T[--Z],lt=R[--j]):ur(J,lt)?(w(J,lt,H,R,j),Mt&&s.insertBefore(L,J.elm,s.nextSibling(ut.elm)),J=T[++X],lt=R[--j]):ur(ut,rt)?(w(ut,rt,H,R,W),Mt&&s.insertBefore(L,ut.elm,J.elm),ut=T[--Z],rt=R[++W]):(zt(q)&&(q=S0(T,X,Z)),vt=et(rt.key)?q[rt.key]:G(rt,T,X,Z),zt(vt)?u(rt,H,L,J.elm,!1,R,W):(xt=T[vt],ur(xt,rt)?(w(xt,rt,H,R,W),T[vt]=void 0,Mt&&s.insertBefore(L,xt.elm,J.elm)):u(rt,H,L,J.elm,!1,R,W)),rt=R[++W]);X>Z?(bt=zt(R[j+1])?null:R[j+1].elm,E(L,bt,R,W,j,H)):W>j&&S(T,X,Z)}function G(L,T,R,H){for(var B=R;B<H;B++){var X=T[B];if(et(X)&&ur(L,X))return B}}function w(L,T,R,H,B,X){if(L!==T){et(T.elm)&&et(H)&&(T=H[B]=oc(T));var W=T.elm=L.elm;if(xe(L.isAsyncPlaceholder)){et(T.asyncFactory.resolved)?k(L.elm,T,R):T.isAsyncPlaceholder=!0;return}if(xe(T.isStatic)&&xe(L.isStatic)&&T.key===L.key&&(xe(T.isCloned)||xe(T.isOnce))){T.componentInstance=L.componentInstance;return}var Z,J=T.data;et(J)&&et(Z=J.hook)&&et(Z=Z.prepatch)&&Z(L,T);var ut=L.children,j=T.children;if(et(J)&&h(T)){for(Z=0;Z<n.update.length;++Z)n.update[Z](L,T);et(Z=J.hook)&&et(Z=Z.update)&&Z(L,T)}zt(T.text)?et(ut)&&et(j)?ut!==j&&z(W,ut,j,R,X):et(j)?(et(L.text)&&s.setTextContent(W,""),E(W,null,j,0,j.length-1,R)):et(ut)?S(ut,0,ut.length-1):et(L.text)&&s.setTextContent(W,""):L.text!==T.text&&s.setTextContent(W,T.text),et(J)&&et(Z=J.hook)&&et(Z=Z.postpatch)&&Z(L,T)}}function P(L,T,R){if(xe(R)&&et(L.parent))L.parent.data.pendingInsert=T;else for(var H=0;H<T.length;++H)T[H].data.hook.insert(T[H])}var A=ri("attrs,class,staticClass,staticStyle,key");function k(L,T,R,H){var B,X=T.tag,W=T.data,Z=T.children;if(H=H||W&&W.pre,T.elm=L,xe(T.isComment)&&et(T.asyncFactory))return T.isAsyncPlaceholder=!0,!0;if(et(W)&&(et(B=W.hook)&&et(B=B.init)&&B(T,!0),et(B=T.componentInstance)))return d(T,R),!0;if(et(X)){if(et(Z))if(!L.hasChildNodes())v(T,Z,R);else if(et(B=W)&&et(B=B.domProps)&&et(B=B.innerHTML)){if(B!==L.innerHTML)return!1}else{for(var J=!0,ut=L.firstChild,j=0;j<Z.length;j++){if(!ut||!k(ut,Z[j],R,H)){J=!1;break}ut=ut.nextSibling}if(!J||ut)return!1}if(et(W)){var rt=!1;for(var lt in W)if(!A(lt)){rt=!0,m(T,R);break}!rt&&W.class&&Da(W.class)}}else L.data!==T.text&&(L.data=T.text);return!0}return function(T,R,H,B){if(zt(R)){et(T)&&M(T);return}var X=!1,W=[];if(zt(T))X=!0,u(R,W);else{var Z=et(T.nodeType);if(!Z&&ur(T,R))w(T,R,W,null,null,B);else{if(Z){if(T.nodeType===1&&T.hasAttribute(vf)&&(T.removeAttribute(vf),H=!0),xe(H)&&k(T,R,W))return P(R,W,!0),T;T=o(T)}var J=T.elm,ut=s.parentNode(J);if(u(R,W,J._leaveCb?null:ut,s.nextSibling(J)),et(R.parent))for(var j=R.parent,rt=h(R);j;){for(var lt=0;lt<n.destroy.length;++lt)n.destroy[lt](j);if(j.elm=R.elm,rt){for(var q=0;q<n.create.length;++q)n.create[q](Wi,j);var vt=j.data.hook.insert;if(vt.merged)for(var xt=vt.fns.slice(1),bt=0;bt<xt.length;bt++)xt[bt]()}else ls(j);j=j.parent}et(ut)?S([T],0,0):et(T.tag)&&M(T)}}return P(R,W,X),R.elm}}var w0={create:fl,update:fl,destroy:function(t){fl(t,Wi)}};function fl(i,t){(i.data.directives||t.data.directives)&&T0(i,t)}function T0(i,t){var e=i===Wi,n=t===Wi,r=jf(i.data.directives,i.context),s=jf(t.data.directives,t.context),o=[],a=[],l,u,f;for(l in s)u=r[l],f=s[l],u?(f.oldValue=u.value,f.oldArg=u.arg,Hs(f,"update",t,i),f.def&&f.def.componentUpdated&&a.push(f)):(Hs(f,"bind",t,i),f.def&&f.def.inserted&&o.push(f));if(o.length){var d=function(){for(var p=0;p<o.length;p++)Hs(o[p],"inserted",t,i)};e?Hi(t,"insert",d):d()}if(a.length&&Hi(t,"postpatch",function(){for(var p=0;p<a.length;p++)Hs(a[p],"componentUpdated",t,i)}),!e)for(l in r)s[l]||Hs(r[l],"unbind",i,i,n)}var E0=Object.create(null);function jf(i,t){var e=Object.create(null);if(!i)return e;var n,r;for(n=0;n<i.length;n++){if(r=i[n],r.modifiers||(r.modifiers=E0),e[A0(r)]=r,t._setupState&&t._setupState.__sfc){var s=r.def||Oa(t,"_setupState","v-"+r.name);typeof s=="function"?r.def={bind:s,update:s}:r.def=s}r.def=r.def||Oa(t.$options,"directives",r.name)}return e}function A0(i){return i.rawName||"".concat(i.name,".").concat(Object.keys(i.modifiers||{}).join("."))}function Hs(i,t,e,n,r){var s=i.def&&i.def[t];if(s)try{s(e.elm,i,e,n,r)}catch(o){Or(o,e.context,"directive ".concat(i.name," ").concat(t," hook"))}}var C0=[y0,w0];function $f(i,t){var e=t.componentOptions;if(!(et(e)&&e.Ctor.options.inheritAttrs===!1)&&!(zt(i.data.attrs)&&zt(t.data.attrs))){var n,r,s,o=t.elm,a=i.data.attrs||{},l=t.data.attrs||{};(et(l.__ob__)||xe(l._v_attr_proxy))&&(l=t.data.attrs=fe({},l));for(n in l)r=l[n],s=a[n],s!==r&&Xf(o,n,r,t.data.pre);(Ls||Jd)&&l.value!==a.value&&Xf(o,"value",l.value);for(n in a)zt(l[n])&&(cu(n)?o.removeAttributeNS(_c,Sp(n)):bp(n)||o.removeAttribute(n))}}function Xf(i,t,e,n){n||i.tagName.indexOf("-")>-1?qf(i,t,e):Kv(t)?Fa(e)?i.removeAttribute(t):(e=t==="allowfullscreen"&&i.tagName==="EMBED"?"true":t,i.setAttribute(t,e)):bp(t)?i.setAttribute(t,Zv(t,e)):cu(t)?Fa(e)?i.removeAttributeNS(_c,Sp(t)):i.setAttributeNS(_c,t,e):qf(i,t,e)}function qf(i,t,e){if(Fa(e))i.removeAttribute(t);else{if(Ls&&!Ds&&i.tagName==="TEXTAREA"&&t==="placeholder"&&e!==""&&!i.__ieph){var n=function(r){r.stopImmediatePropagation(),i.removeEventListener("input",n)};i.addEventListener("input",n),i.__ieph=!0}i.setAttribute(t,e)}}var P0={create:$f,update:$f};function Yf(i,t){var e=t.elm,n=t.data,r=i.data;if(!(zt(n.staticClass)&&zt(n.class)&&(zt(r)||zt(r.staticClass)&&zt(r.class)))){var s=Jv(t),o=e._transitionClasses;et(o)&&(s=uu(s,fu(o))),s!==e._prevClass&&(e.setAttribute("class",s),e._prevClass=s)}}var L0={create:Yf,update:Yf},hl="__r",dl="__c";function D0(i){if(et(i[hl])){var t=Ls?"change":"input";i[t]=[].concat(i[hl],i[t]||[]),delete i[hl]}et(i[dl])&&(i.change=[].concat(i[dl],i.change||[]),delete i[dl])}var fo;function R0(i,t,e){var n=fo;return function r(){var s=t.apply(null,arguments);s!==null&&wp(i,r,e,n)}}var I0=cc&&!(xf&&Number(xf[1])<=53);function O0(i,t,e,n){if(I0){var r=vp,s=t;t=s._wrapper=function(o){if(o.target===o.currentTarget||o.timeStamp>=r||o.timeStamp<=0||o.target.ownerDocument!==document)return s.apply(this,arguments)}}fo.addEventListener(i,t,Qd?{capture:e,passive:n}:e)}function wp(i,t,e,n){(n||fo).removeEventListener(i,t._wrapper||t,e)}function pl(i,t){if(!(zt(i.data.on)&&zt(t.data.on))){var e=t.data.on||{},n=i.data.on||{};fo=t.elm||i.elm,D0(e),sp(e,n,O0,wp,R0,t.context),fo=void 0}}var F0={create:pl,update:pl,destroy:function(i){return pl(i,Wi)}},$o;function Zf(i,t){if(!(zt(i.data.domProps)&&zt(t.data.domProps))){var e,n,r=t.elm,s=i.data.domProps||{},o=t.data.domProps||{};(et(o.__ob__)||xe(o._v_attr_proxy))&&(o=t.data.domProps=fe({},o));for(e in s)e in o||(r[e]="");for(e in o){if(n=o[e],e==="textContent"||e==="innerHTML"){if(t.children&&(t.children.length=0),n===s[e])continue;r.childNodes.length===1&&r.removeChild(r.childNodes[0])}if(e==="value"&&r.tagName!=="PROGRESS"){r._value=n;var a=zt(n)?"":String(n);N0(r,a)&&(r.value=a)}else if(e==="innerHTML"&&hu(r.tagName)&&zt(r.innerHTML)){$o=$o||document.createElement("div"),$o.innerHTML="<svg>".concat(n,"</svg>");for(var l=$o.firstChild;r.firstChild;)r.removeChild(r.firstChild);for(;l.firstChild;)r.appendChild(l.firstChild)}else if(n!==s[e])try{r[e]=n}catch{}}}}function N0(i,t){return!i.composing&&(i.tagName==="OPTION"||U0(i,t)||z0(i,t))}function U0(i,t){var e=!0;try{e=document.activeElement!==i}catch{}return e&&i.value!==t}function z0(i,t){var e=i.value,n=i._vModifiers;if(et(n)){if(n.number)return oo(e)!==oo(t);if(n.trim)return e.trim()!==t.trim()}return e!==t}var k0={create:Zf,update:Zf},B0=Br(function(i){var t={},e=/;(?![^(]*\))/g,n=/:(.+)/;return i.split(e).forEach(function(r){if(r){var s=r.split(n);s.length>1&&(t[s[0].trim()]=s[1].trim())}}),t});function ml(i){var t=Tp(i.style);return i.staticStyle?fe(i.staticStyle,t):t}function Tp(i){return Array.isArray(i)?Xd(i):typeof i=="string"?B0(i):i}function G0(i,t){var e={},n;if(t)for(var r=i;r.componentInstance;)r=r.componentInstance._vnode,r&&r.data&&(n=ml(r.data))&&fe(e,n);(n=ml(i.data))&&fe(e,n);for(var s=i;s=s.parent;)s.data&&(n=ml(s.data))&&fe(e,n);return e}var H0=/^--/,Kf=/\s*!important$/,Jf=function(i,t,e){if(H0.test(t))i.style.setProperty(t,e);else if(Kf.test(e))i.style.setProperty(To(t),e.replace(Kf,""),"important");else{var n=W0(t);if(Array.isArray(e))for(var r=0,s=e.length;r<s;r++)i.style[n]=e[r];else i.style[n]=e}},Qf=["Webkit","Moz","ms"],Xo,W0=Br(function(i){if(Xo=Xo||document.createElement("div").style,i=Dr(i),i!=="filter"&&i in Xo)return i;for(var t=i.charAt(0).toUpperCase()+i.slice(1),e=0;e<Qf.length;e++){var n=Qf[e]+t;if(n in Xo)return n}});function th(i,t){var e=t.data,n=i.data;if(!(zt(e.staticStyle)&&zt(e.style)&&zt(n.staticStyle)&&zt(n.style))){var r,s,o=t.elm,a=n.staticStyle,l=n.normalizedStyle||n.style||{},u=a||l,f=Tp(t.data.style)||{};t.data.normalizedStyle=et(f.__ob__)?fe({},f):f;var d=G0(t,!0);for(s in u)zt(d[s])&&Jf(o,s,"");for(s in d)r=d[s],Jf(o,s,r??"")}}var V0={create:th,update:th},Ep=/\s+/;function Ap(i,t){if(!(!t||!(t=t.trim())))if(i.classList)t.indexOf(" ")>-1?t.split(Ep).forEach(function(n){return i.classList.add(n)}):i.classList.add(t);else{var e=" ".concat(i.getAttribute("class")||""," ");e.indexOf(" "+t+" ")<0&&i.setAttribute("class",(e+t).trim())}}function Cp(i,t){if(!(!t||!(t=t.trim())))if(i.classList)t.indexOf(" ")>-1?t.split(Ep).forEach(function(r){return i.classList.remove(r)}):i.classList.remove(t),i.classList.length||i.removeAttribute("class");else{for(var e=" ".concat(i.getAttribute("class")||""," "),n=" "+t+" ";e.indexOf(n)>=0;)e=e.replace(n," ");e=e.trim(),e?i.setAttribute("class",e):i.removeAttribute("class")}}function Pp(i){if(i){if(typeof i=="object"){var t={};return i.css!==!1&&fe(t,eh(i.name||"v")),fe(t,i),t}else if(typeof i=="string")return eh(i)}}var eh=Br(function(i){return{enterClass:"".concat(i,"-enter"),enterToClass:"".concat(i,"-enter-to"),enterActiveClass:"".concat(i,"-enter-active"),leaveClass:"".concat(i,"-leave"),leaveToClass:"".concat(i,"-leave-to"),leaveActiveClass:"".concat(i,"-leave-active")}}),Lp=Nn&&!Ds,rs="transition",gl="animation",ba="transition",Na="transitionend",xc="animation",Dp="animationend";Lp&&(window.ontransitionend===void 0&&window.onwebkittransitionend!==void 0&&(ba="WebkitTransition",Na="webkitTransitionEnd"),window.onanimationend===void 0&&window.onwebkitanimationend!==void 0&&(xc="WebkitAnimation",Dp="webkitAnimationEnd"));var nh=Nn?window.requestAnimationFrame?window.requestAnimationFrame.bind(window):setTimeout:function(i){return i()};function Rp(i){nh(function(){nh(i)})}function Tr(i,t){var e=i._transitionClasses||(i._transitionClasses=[]);e.indexOf(t)<0&&(e.push(t),Ap(i,t))}function wi(i,t){i._transitionClasses&&or(i._transitionClasses,t),Cp(i,t)}function Ip(i,t,e){var n=Op(i,t),r=n.type,s=n.timeout,o=n.propCount;if(!r)return e();var a=r===rs?Na:Dp,l=0,u=function(){i.removeEventListener(a,f),e()},f=function(d){d.target===i&&++l>=o&&u()};setTimeout(function(){l<o&&u()},s+1),i.addEventListener(a,f)}var j0=/\b(transform|all)(,|$)/;function Op(i,t){var e=window.getComputedStyle(i),n=(e[ba+"Delay"]||"").split(", "),r=(e[ba+"Duration"]||"").split(", "),s=ih(n,r),o=(e[xc+"Delay"]||"").split(", "),a=(e[xc+"Duration"]||"").split(", "),l=ih(o,a),u,f=0,d=0;t===rs?s>0&&(u=rs,f=s,d=r.length):t===gl?l>0&&(u=gl,f=l,d=a.length):(f=Math.max(s,l),u=f>0?s>l?rs:gl:null,d=u?u===rs?r.length:a.length:0);var p=u===rs&&j0.test(e[ba+"Property"]);return{type:u,timeout:f,propCount:d,hasTransform:p}}function ih(i,t){for(;i.length<t.length;)i=i.concat(i);return Math.max.apply(null,t.map(function(e,n){return rh(e)+rh(i[n])}))}function rh(i){return Number(i.slice(0,-1).replace(",","."))*1e3}function yc(i,t){var e=i.elm;et(e._leaveCb)&&(e._leaveCb.cancelled=!0,e._leaveCb());var n=Pp(i.data.transition);if(!zt(n)&&!(et(e._enterCb)||e.nodeType!==1)){for(var r=n.css,s=n.type,o=n.enterClass,a=n.enterToClass,l=n.enterActiveClass,u=n.appearClass,f=n.appearToClass,d=n.appearActiveClass,p=n.beforeEnter,_=n.enter,v=n.afterEnter,h=n.enterCancelled,m=n.beforeAppear,y=n.appear,E=n.afterAppear,M=n.appearCancelled,S=n.duration,C=wr,z=wr.$vnode;z&&z.parent;)C=z.context,z=z.parent;var G=!C._isMounted||!i.isRootInsert;if(!(G&&!y&&y!=="")){var w=G&&u?u:o,P=G&&d?d:l,A=G&&f?f:a,k=G&&m||p,L=G&&ve(y)?y:_,T=G&&E||v,R=G&&M||h,H=oo(Je(S)?S.enter:S),B=r!==!1&&!Ds,X=du(L),W=e._enterCb=Ea(function(){B&&(wi(e,A),wi(e,P)),W.cancelled?(B&&wi(e,w),R&&R(e)):T&&T(e),e._enterCb=null});i.data.show||Hi(i,"insert",function(){var Z=e.parentNode,J=Z&&Z._pending&&Z._pending[i.key];J&&J.tag===i.tag&&J.elm._leaveCb&&J.elm._leaveCb(),L&&L(e,W)}),k&&k(e),B&&(Tr(e,w),Tr(e,P),Rp(function(){wi(e,w),W.cancelled||(Tr(e,A),X||(Np(H)?setTimeout(W,H):Ip(e,s,W)))})),i.data.show&&(t&&t(),L&&L(e,W)),!B&&!X&&W()}}}function Fp(i,t){var e=i.elm;et(e._enterCb)&&(e._enterCb.cancelled=!0,e._enterCb());var n=Pp(i.data.transition);if(zt(n)||e.nodeType!==1)return t();if(et(e._leaveCb))return;var r=n.css,s=n.type,o=n.leaveClass,a=n.leaveToClass,l=n.leaveActiveClass,u=n.beforeLeave,f=n.leave,d=n.afterLeave,p=n.leaveCancelled,_=n.delayLeave,v=n.duration,h=r!==!1&&!Ds,m=du(f),y=oo(Je(v)?v.leave:v),E=e._leaveCb=Ea(function(){e.parentNode&&e.parentNode._pending&&(e.parentNode._pending[i.key]=null),h&&(wi(e,a),wi(e,l)),E.cancelled?(h&&wi(e,o),p&&p(e)):(t(),d&&d(e)),e._leaveCb=null});_?_(M):M();function M(){E.cancelled||(!i.data.show&&e.parentNode&&((e.parentNode._pending||(e.parentNode._pending={}))[i.key]=i),u&&u(e),h&&(Tr(e,o),Tr(e,l),Rp(function(){wi(e,o),E.cancelled||(Tr(e,a),m||(Np(y)?setTimeout(E,y):Ip(e,s,E)))})),f&&f(e,E),!h&&!m&&E())}}function Np(i){return typeof i=="number"&&!isNaN(i)}function du(i){if(zt(i))return!1;var t=i.fns;return et(t)?du(Array.isArray(t)?t[0]:t):(i._length||i.length)>1}function sh(i,t){t.data.show!==!0&&yc(t)}var $0=Nn?{create:sh,activate:sh,remove:function(i,t){i.data.show!==!0?Fp(i,t):t()}}:{},X0=[P0,L0,F0,k0,V0,$0],q0=X0.concat(C0),Y0=M0({nodeOps:x0,modules:q0});Ds&&document.addEventListener("selectionchange",function(){var i=document.activeElement;i&&i.vmodel&&pu(i,"input")});var Up={inserted:function(i,t,e,n){e.tag==="select"?(n.elm&&!n.elm._vOptions?Hi(e,"postpatch",function(){Up.componentUpdated(i,t,e)}):oh(i,t,e.context),i._vOptions=[].map.call(i.options,Ua)):(e.tag==="textarea"||vc(i.type))&&(i._vModifiers=t.modifiers,t.modifiers.lazy||(i.addEventListener("compositionstart",Z0),i.addEventListener("compositionend",ch),i.addEventListener("change",ch),Ds&&(i.vmodel=!0)))},componentUpdated:function(i,t,e){if(e.tag==="select"){oh(i,t,e.context);var n=i._vOptions,r=i._vOptions=[].map.call(i.options,Ua);if(r.some(function(o,a){return!Rr(o,n[a])})){var s=i.multiple?t.value.some(function(o){return lh(o,r)}):t.value!==t.oldValue&&lh(t.value,r);s&&pu(i,"change")}}}};function oh(i,t,e){ah(i,t),(Ls||Jd)&&setTimeout(function(){ah(i,t)},0)}function ah(i,t,e){var n=t.value,r=i.multiple;if(!(r&&!Array.isArray(n))){for(var s,o,a=0,l=i.options.length;a<l;a++)if(o=i.options[a],r)s=Yd(n,Ua(o))>-1,o.selected!==s&&(o.selected=s);else if(Rr(Ua(o),n)){i.selectedIndex!==a&&(i.selectedIndex=a);return}r||(i.selectedIndex=-1)}}function lh(i,t){return t.every(function(e){return!Rr(e,i)})}function Ua(i){return"_value"in i?i._value:i.value}function Z0(i){i.target.composing=!0}function ch(i){i.target.composing&&(i.target.composing=!1,pu(i.target,"input"))}function pu(i,t){var e=document.createEvent("HTMLEvents");e.initEvent(t,!0,!0),i.dispatchEvent(e)}function bc(i){return i.componentInstance&&(!i.data||!i.data.transition)?bc(i.componentInstance._vnode):i}var K0={bind:function(i,t,e){var n=t.value;e=bc(e);var r=e.data&&e.data.transition,s=i.__vOriginalDisplay=i.style.display==="none"?"":i.style.display;n&&r?(e.data.show=!0,yc(e,function(){i.style.display=s})):i.style.display=n?s:"none"},update:function(i,t,e){var n=t.value,r=t.oldValue;if(!n!=!r){e=bc(e);var s=e.data&&e.data.transition;s?(e.data.show=!0,n?yc(e,function(){i.style.display=i.__vOriginalDisplay}):Fp(e,function(){i.style.display="none"})):i.style.display=n?i.__vOriginalDisplay:"none"}},unbind:function(i,t,e,n,r){r||(i.style.display=i.__vOriginalDisplay)}},J0={model:Up,show:K0},zp={name:String,appear:Boolean,css:Boolean,mode:String,type:String,enterClass:String,leaveClass:String,enterToClass:String,leaveToClass:String,enterActiveClass:String,leaveActiveClass:String,appearClass:String,appearActiveClass:String,appearToClass:String,duration:[Number,String,Object]};function Sc(i){var t=i&&i.componentOptions;return t&&t.Ctor.options.abstract?Sc(fp(t.children)):i}function kp(i){var t={},e=i.$options;for(var n in e.propsData)t[n]=i[n];var r=e._parentListeners;for(var n in r)t[Dr(n)]=r[n];return t}function uh(i,t){if(/\d-keep-alive$/.test(t.tag))return i("keep-alive",{props:t.componentOptions.propsData})}function Q0(i){for(;i=i.parent;)if(i.data.transition)return!0}function tx(i,t){return t.key===i.key&&t.tag===i.tag}var ex=function(i){return i.tag||lo(i)},nx=function(i){return i.name==="show"},ix={name:"transition",props:zp,abstract:!0,render:function(i){var t=this,e=this.$slots.default;if(e&&(e=e.filter(ex),!!e.length)){var n=this.mode,r=e[0];if(Q0(this.$vnode))return r;var s=Sc(r);if(!s)return r;if(this._leaving)return uh(i,r);var o="__transition-".concat(this._uid,"-");s.key=s.key==null?s.isComment?o+"comment":o+s.tag:wo(s.key)?String(s.key).indexOf(o)===0?s.key:o+s.key:s.key;var a=(s.data||(s.data={})).transition=kp(this),l=this._vnode,u=Sc(l);if(s.data.directives&&s.data.directives.some(nx)&&(s.data.show=!0),u&&u.data&&!tx(s,u)&&!lo(u)&&!(u.componentInstance&&u.componentInstance._vnode.isComment)){var f=u.data.transition=fe({},a);if(n==="out-in")return this._leaving=!0,Hi(f,"afterLeave",function(){t._leaving=!1,t.$forceUpdate()}),uh(i,r);if(n==="in-out"){if(lo(s))return l;var d,p=function(){d()};Hi(a,"afterEnter",p),Hi(a,"enterCancelled",p),Hi(f,"delayLeave",function(_){d=_})}}return r}}},Bp=fe({tag:String,moveClass:String},zp);delete Bp.mode;var rx={props:Bp,beforeMount:function(){var i=this,t=this._update;this._update=function(e,n){var r=mp(i);i.__patch__(i._vnode,i.kept,!1,!0),i._vnode=i.kept,r(),t.call(i,e,n)}},render:function(i){for(var t=this.tag||this.$vnode.data.tag||"span",e=Object.create(null),n=this.prevChildren=this.children,r=this.$slots.default||[],s=this.children=[],o=kp(this),a=0;a<r.length;a++){var l=r[a];l.tag&&l.key!=null&&String(l.key).indexOf("__vlist")!==0&&(s.push(l),e[l.key]=l,(l.data||(l.data={})).transition=o)}if(n){for(var u=[],f=[],a=0;a<n.length;a++){var l=n[a];l.data.transition=o,l.data.pos=l.elm.getBoundingClientRect(),e[l.key]?u.push(l):f.push(l)}this.kept=i(t,null,u),this.removed=f}return i(t,null,s)},updated:function(){var i=this.prevChildren,t=this.moveClass||(this.name||"v")+"-move";!i.length||!this.hasMove(i[0].elm,t)||(i.forEach(sx),i.forEach(ox),i.forEach(ax),this._reflow=document.body.offsetHeight,i.forEach(function(e){if(e.data.moved){var n=e.elm,r=n.style;Tr(n,t),r.transform=r.WebkitTransform=r.transitionDuration="",n.addEventListener(Na,n._moveCb=function s(o){o&&o.target!==n||(!o||/transform$/.test(o.propertyName))&&(n.removeEventListener(Na,s),n._moveCb=null,wi(n,t))})}}))},methods:{hasMove:function(i,t){if(!Lp)return!1;if(this._hasMove)return this._hasMove;var e=i.cloneNode();i._transitionClasses&&i._transitionClasses.forEach(function(r){Cp(e,r)}),Ap(e,t),e.style.display="none",this.$el.appendChild(e);var n=Op(e);return this.$el.removeChild(e),this._hasMove=n.hasTransform}}};function sx(i){i.elm._moveCb&&i.elm._moveCb(),i.elm._enterCb&&i.elm._enterCb()}function ox(i){i.data.newPos=i.elm.getBoundingClientRect()}function ax(i){var t=i.data.pos,e=i.data.newPos,n=t.left-e.left,r=t.top-e.top;if(n||r){i.data.moved=!0;var s=i.elm.style;s.transform=s.WebkitTransform="translate(".concat(n,"px,").concat(r,"px)"),s.transitionDuration="0s"}}var lx={Transition:ix,TransitionGroup:rx};Ce.config.mustUseProp=qv;Ce.config.isReservedTag=Mp;Ce.config.isReservedAttr=$v;Ce.config.getTagNamespace=r0;Ce.config.isUnknownElement=s0;fe(Ce.options.directives,J0);fe(Ce.options.components,lx);Ce.prototype.__patch__=Nn?Y0:Ue;Ce.prototype.$mount=function(i,t){return i=i&&Nn?o0(i):void 0,J_(this,i,t)};Nn&&setTimeout(function(){Xn.devtools&&Aa&&Aa.emit("init",Ce)},0);/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mu="150",cx=0,fh=1,ux=2,Gp=1,fx=2,Js=3,nr=0,Ln=1,Ti=2,Yi=0,ps=1,Mc=2,hh=3,dh=4,hx=5,ss=100,dx=101,px=102,ph=103,mh=104,mx=200,gx=201,_x=202,vx=203,Hp=204,Wp=205,xx=206,yx=207,bx=208,Sx=209,Mx=210,wx=0,Tx=1,Ex=2,wc=3,Ax=4,Cx=5,Px=6,Lx=7,Vp=0,Dx=1,Rx=2,Ai=0,Ix=1,Ox=2,Fx=3,Nx=4,Ux=5,jp=300,ys=301,bs=302,Tc=303,Ec=304,$a=306,Ac=1e3,ti=1001,Cc=1002,en=1003,gh=1004,_l=1005,Wn=1006,zx=1007,ho=1008,Nr=1009,kx=1010,Bx=1011,$p=1012,Gx=1013,yr=1014,br=1015,po=1016,Hx=1017,Wx=1018,ms=1020,Vx=1021,ei=1023,jx=1024,$x=1025,Er=1026,Ss=1027,Xx=1028,qx=1029,Yx=1030,Zx=1031,Kx=1033,vl=33776,xl=33777,yl=33778,bl=33779,_h=35840,vh=35841,xh=35842,yh=35843,Jx=36196,bh=37492,Sh=37496,Mh=37808,wh=37809,Th=37810,Eh=37811,Ah=37812,Ch=37813,Ph=37814,Lh=37815,Dh=37816,Rh=37817,Ih=37818,Oh=37819,Fh=37820,Nh=37821,Sl=36492,Qx=36283,Uh=36284,zh=36285,kh=36286,Ur=3e3,me=3001,ty=3200,ey=3201,ny=0,iy=1,oi="srgb",mo="srgb-linear",Xp="display-p3",Ml=7680,ry=519,Bh=35044,Gh="300 es",Pc=1035;class Os{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const r=this._listeners[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wl=Math.PI/180,Hh=180/Math.PI;function Co(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]).toLowerCase()}function Tn(i,t,e){return Math.max(t,Math.min(e,i))}function sy(i,t){return(i%t+t)%t}function Tl(i,t,e){return(1-e)*i+e*t}function Wh(i){return(i&i-1)===0&&i!==0}function oy(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qo(i,t){switch(t.constructor){case Float32Array:return i;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bn(i,t){switch(t.constructor){case Float32Array:return i;case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class he{constructor(t=0,e=0){he.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class rn{constructor(){rn.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1]}set(t,e,n,r,s,o,a,l,u){const f=this.elements;return f[0]=t,f[1]=r,f[2]=a,f[3]=e,f[4]=s,f[5]=l,f[6]=n,f[7]=o,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],u=n[1],f=n[4],d=n[7],p=n[2],_=n[5],v=n[8],h=r[0],m=r[3],y=r[6],E=r[1],M=r[4],S=r[7],C=r[2],z=r[5],G=r[8];return s[0]=o*h+a*E+l*C,s[3]=o*m+a*M+l*z,s[6]=o*y+a*S+l*G,s[1]=u*h+f*E+d*C,s[4]=u*m+f*M+d*z,s[7]=u*y+f*S+d*G,s[2]=p*h+_*E+v*C,s[5]=p*m+_*M+v*z,s[8]=p*y+_*S+v*G,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],u=t[7],f=t[8];return e*o*f-e*a*u-n*s*f+n*a*l+r*s*u-r*o*l}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],u=t[7],f=t[8],d=f*o-a*u,p=a*l-f*s,_=u*s-o*l,v=e*d+n*p+r*_;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const h=1/v;return t[0]=d*h,t[1]=(r*u-f*n)*h,t[2]=(a*n-r*o)*h,t[3]=p*h,t[4]=(f*e-r*l)*h,t[5]=(r*s-a*e)*h,t[6]=_*h,t[7]=(n*l-u*e)*h,t[8]=(o*e-n*s)*h,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(n*l,n*u,-n*(l*o+u*a)+o+t,-r*u,r*l,-r*(-u*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(El.makeScale(t,e)),this}rotate(t){return this.premultiply(El.makeRotation(-t)),this}translate(t,e){return this.premultiply(El.makeTranslation(t,e)),this}makeTranslation(t,e){return this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const El=new rn;function qp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function go(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}class Po{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let l=n[r+0],u=n[r+1],f=n[r+2],d=n[r+3];const p=s[o+0],_=s[o+1],v=s[o+2],h=s[o+3];if(a===0){t[e+0]=l,t[e+1]=u,t[e+2]=f,t[e+3]=d;return}if(a===1){t[e+0]=p,t[e+1]=_,t[e+2]=v,t[e+3]=h;return}if(d!==h||l!==p||u!==_||f!==v){let m=1-a;const y=l*p+u*_+f*v+d*h,E=y>=0?1:-1,M=1-y*y;if(M>Number.EPSILON){const C=Math.sqrt(M),z=Math.atan2(C,y*E);m=Math.sin(m*z)/C,a=Math.sin(a*z)/C}const S=a*E;if(l=l*m+p*S,u=u*m+_*S,f=f*m+v*S,d=d*m+h*S,m===1-a){const C=1/Math.sqrt(l*l+u*u+f*f+d*d);l*=C,u*=C,f*=C,d*=C}}t[e]=l,t[e+1]=u,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],l=n[r+1],u=n[r+2],f=n[r+3],d=s[o],p=s[o+1],_=s[o+2],v=s[o+3];return t[e]=a*v+f*d+l*_-u*p,t[e+1]=l*v+f*p+u*d-a*_,t[e+2]=u*v+f*_+a*p-l*d,t[e+3]=f*v-a*d-l*p-u*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,u=a(n/2),f=a(r/2),d=a(s/2),p=l(n/2),_=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=p*f*d+u*_*v,this._y=u*_*d-p*f*v,this._z=u*f*v+p*_*d,this._w=u*f*d-p*_*v;break;case"YXZ":this._x=p*f*d+u*_*v,this._y=u*_*d-p*f*v,this._z=u*f*v-p*_*d,this._w=u*f*d+p*_*v;break;case"ZXY":this._x=p*f*d-u*_*v,this._y=u*_*d+p*f*v,this._z=u*f*v+p*_*d,this._w=u*f*d-p*_*v;break;case"ZYX":this._x=p*f*d-u*_*v,this._y=u*_*d+p*f*v,this._z=u*f*v-p*_*d,this._w=u*f*d+p*_*v;break;case"YZX":this._x=p*f*d+u*_*v,this._y=u*_*d+p*f*v,this._z=u*f*v-p*_*d,this._w=u*f*d-p*_*v;break;case"XZY":this._x=p*f*d-u*_*v,this._y=u*_*d-p*f*v,this._z=u*f*v+p*_*d,this._w=u*f*d+p*_*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e!==!1&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],u=e[2],f=e[6],d=e[10],p=n+a+d;if(p>0){const _=.5/Math.sqrt(p+1);this._w=.25/_,this._x=(f-l)*_,this._y=(s-u)*_,this._z=(o-r)*_}else if(n>a&&n>d){const _=2*Math.sqrt(1+n-a-d);this._w=(f-l)/_,this._x=.25*_,this._y=(r+o)/_,this._z=(s+u)/_}else if(a>d){const _=2*Math.sqrt(1+a-n-d);this._w=(s-u)/_,this._x=(r+o)/_,this._y=.25*_,this._z=(l+f)/_}else{const _=2*Math.sqrt(1+d-n-a);this._w=(o-r)/_,this._x=(s+u)/_,this._y=(l+f)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Tn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,u=e._z,f=e._w;return this._x=n*f+o*a+r*u-s*l,this._y=r*f+o*l+s*a-n*u,this._z=s*f+o*u+n*l-r*a,this._w=o*f-n*a-r*l-s*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const _=1-e;return this._w=_*o+e*this._w,this._x=_*n+e*this._x,this._y=_*r+e*this._y,this._z=_*s+e*this._z,this.normalize(),this._onChangeCallback(),this}const u=Math.sqrt(l),f=Math.atan2(u,a),d=Math.sin((1-e)*f)/u,p=Math.sin(e*f)/u;return this._w=o*d+this._w*p,this._x=n*d+this._x*p,this._y=r*d+this._y*p,this._z=s*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(e*Math.cos(r),n*Math.sin(s),n*Math.cos(s),e*Math.sin(r))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class nt{constructor(t=0,e=0,n=0){nt.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,u=l*e+o*r-a*n,f=l*n+a*e-s*r,d=l*r+s*n-o*e,p=-s*e-o*n-a*r;return this.x=u*l+p*-s+f*-a-d*-o,this.y=f*l+p*-o+d*-s-u*-a,this.z=d*l+p*-a+u*-o-f*-s,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Al.copy(this).projectOnVector(t),this.sub(Al)}reflect(t){return this.sub(Al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Tn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Al=new nt,Vh=new Po;function gs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const ay=new rn().fromArray([.8224621,.0331941,.0170827,.177538,.9668058,.0723974,-1e-7,1e-7,.9105199]),ly=new rn().fromArray([1.2249401,-.0420569,-.0196376,-.2249404,1.0420571,-.0786361,1e-7,0,1.0982735]),Vi=new nt;function cy(i){return i.convertSRGBToLinear(),Vi.set(i.r,i.g,i.b).applyMatrix3(ly),i.setRGB(Vi.x,Vi.y,Vi.z)}function uy(i){return Vi.set(i.r,i.g,i.b).applyMatrix3(ay),i.setRGB(Vi.x,Vi.y,Vi.z).convertLinearToSRGB()}const fy={[mo]:i=>i,[oi]:i=>i.convertSRGBToLinear(),[Xp]:cy},hy={[mo]:i=>i,[oi]:i=>i.convertLinearToSRGB(),[Xp]:uy},Qe={enabled:!1,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(i){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!i},get workingColorSpace(){return mo},set workingColorSpace(i){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=fy[t],r=hy[e];if(n===void 0||r===void 0)throw new Error(`Unsupported color space conversion, "${t}" to "${e}".`);return r(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)}};let Vr;class Yp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vr===void 0&&(Vr=go("canvas")),Vr.width=t.width,Vr.height=t.height;const n=Vr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Vr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=go("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=gs(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gs(e[n]/255)*255):e[n]=gs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}class Zp{constructor(t=null){this.isSource=!0,this.uuid=Co(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Pl(r[o].image)):s.push(Pl(r[o]))}else s=Pl(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function Pl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let dy=0;class hn extends Os{constructor(t=hn.DEFAULT_IMAGE,e=hn.DEFAULT_MAPPING,n=ti,r=ti,s=Wn,o=ho,a=ei,l=Nr,u=hn.DEFAULT_ANISOTROPY,f=Ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dy++}),this.uuid=Co(),this.name="",this.source=new Zp(t),this.mipmaps=[],this.mapping=e,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.encoding=t.encoding,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ac:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case Cc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ac:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case Cc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}}hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=jp;hn.DEFAULT_ANISOTROPY=1;class We{constructor(t=0,e=0,n=0,r=1){We.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const l=t.elements,u=l[0],f=l[4],d=l[8],p=l[1],_=l[5],v=l[9],h=l[2],m=l[6],y=l[10];if(Math.abs(f-p)<.01&&Math.abs(d-h)<.01&&Math.abs(v-m)<.01){if(Math.abs(f+p)<.1&&Math.abs(d+h)<.1&&Math.abs(v+m)<.1&&Math.abs(u+_+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(u+1)/2,S=(_+1)/2,C=(y+1)/2,z=(f+p)/4,G=(d+h)/4,w=(v+m)/4;return M>S&&M>C?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=z/n,s=G/n):S>C?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=z/r,s=w/r):C<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),n=G/s,r=w/s),this.set(n,r,s,e),this}let E=Math.sqrt((m-v)*(m-v)+(d-h)*(d-h)+(p-f)*(p-f));return Math.abs(E)<.001&&(E=1),this.x=(m-v)/E,this.y=(d-h)/E,this.z=(p-f)/E,this.w=Math.acos((u+_+y-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zr extends Os{constructor(t=1,e=1,n={}){super(),this.isWebGLRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e);const r={width:t,height:e,depth:1};this.texture=new hn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.internalFormat=n.internalFormat!==void 0?n.internalFormat:null,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Wn,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null,this.samples=n.samples!==void 0?n.samples:0}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Zp(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kp extends hn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class py extends hn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Lo{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){let e=1/0,n=1/0,r=1/0,s=-1/0,o=-1/0,a=-1/0;for(let l=0,u=t.length;l<u;l+=3){const f=t[l],d=t[l+1],p=t[l+2];f<e&&(e=f),d<n&&(n=d),p<r&&(r=p),f>s&&(s=f),d>o&&(o=d),p>a&&(a=p)}return this.min.set(e,n,r),this.max.set(s,o,a),this}setFromBufferAttribute(t){let e=1/0,n=1/0,r=1/0,s=-1/0,o=-1/0,a=-1/0;for(let l=0,u=t.count;l<u;l++){const f=t.getX(l),d=t.getY(l),p=t.getZ(l);f<e&&(e=f),d<n&&(n=d),p<r&&(r=p),f>s&&(s=f),d>o&&(o=d),p>a&&(a=p)}return this.min.set(e,n,r),this.max.set(s,o,a),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=fr.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0)if(e&&n.attributes!=null&&n.attributes.position!==void 0){const s=n.attributes.position;for(let o=0,a=s.count;o<a;o++)fr.fromBufferAttribute(s,o).applyMatrix4(t.matrixWorld),this.expandByPoint(fr)}else n.boundingBox===null&&n.computeBoundingBox(),Ll.copy(n.boundingBox),Ll.applyMatrix4(t.matrixWorld),this.union(Ll);const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,fr),fr.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ws),Yo.subVectors(this.max,Ws),jr.subVectors(t.a,Ws),$r.subVectors(t.b,Ws),Xr.subVectors(t.c,Ws),Ui.subVectors($r,jr),zi.subVectors(Xr,$r),hr.subVectors(jr,Xr);let e=[0,-Ui.z,Ui.y,0,-zi.z,zi.y,0,-hr.z,hr.y,Ui.z,0,-Ui.x,zi.z,0,-zi.x,hr.z,0,-hr.x,-Ui.y,Ui.x,0,-zi.y,zi.x,0,-hr.y,hr.x,0];return!Dl(e,jr,$r,Xr,Yo)||(e=[1,0,0,0,1,0,0,0,1],!Dl(e,jr,$r,Xr,Yo))?!1:(Zo.crossVectors(Ui,zi),e=[Zo.x,Zo.y,Zo.z],Dl(e,jr,$r,Xr,Yo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fr).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fr).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const mi=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],fr=new nt,Ll=new Lo,jr=new nt,$r=new nt,Xr=new nt,Ui=new nt,zi=new nt,hr=new nt,Ws=new nt,Yo=new nt,Zo=new nt,dr=new nt;function Dl(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){dr.fromArray(i,s);const a=r.x*Math.abs(dr.x)+r.y*Math.abs(dr.y)+r.z*Math.abs(dr.z),l=t.dot(dr),u=e.dot(dr),f=n.dot(dr);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>a)return!1}return!0}const my=new Lo,Vs=new nt,Rl=new nt;class Xa{constructor(t=new nt,e=-1){this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):my.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vs.subVectors(t,this.center);const e=Vs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Vs,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vs.copy(t.center).add(Rl)),this.expandByPoint(Vs.copy(t.center).sub(Rl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const gi=new nt,Il=new nt,Ko=new nt,ki=new nt,Ol=new nt,Jo=new nt,Fl=new nt;class gu{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Il.copy(t).add(e).multiplyScalar(.5),Ko.copy(e).sub(t).normalize(),ki.copy(this.origin).sub(Il);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Ko),a=ki.dot(this.direction),l=-ki.dot(Ko),u=ki.lengthSq(),f=Math.abs(1-o*o);let d,p,_,v;if(f>0)if(d=o*l-a,p=o*a-l,v=s*f,d>=0)if(p>=-v)if(p<=v){const h=1/f;d*=h,p*=h,_=d*(d+o*p+2*a)+p*(o*d+p+2*l)+u}else p=s,d=Math.max(0,-(o*p+a)),_=-d*d+p*(p+2*l)+u;else p=-s,d=Math.max(0,-(o*p+a)),_=-d*d+p*(p+2*l)+u;else p<=-v?(d=Math.max(0,-(-o*s+a)),p=d>0?-s:Math.min(Math.max(-s,-l),s),_=-d*d+p*(p+2*l)+u):p<=v?(d=0,p=Math.min(Math.max(-s,-l),s),_=p*(p+2*l)+u):(d=Math.max(0,-(o*s+a)),p=d>0?s:Math.min(Math.max(-s,-l),s),_=-d*d+p*(p+2*l)+u);else p=o>0?-s:s,d=Math.max(0,-(o*p+a)),_=-d*d+p*(p+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Il).addScaledVector(Ko,p),_}intersectSphere(t,e){gi.subVectors(t.center,this.origin);const n=gi.dot(this.direction),r=gi.dot(gi)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,l;const u=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,p=this.origin;return u>=0?(n=(t.min.x-p.x)*u,r=(t.max.x-p.x)*u):(n=(t.max.x-p.x)*u,r=(t.min.x-p.x)*u),f>=0?(s=(t.min.y-p.y)*f,o=(t.max.y-p.y)*f):(s=(t.max.y-p.y)*f,o=(t.min.y-p.y)*f),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,n,r,s){Ol.subVectors(e,t),Jo.subVectors(n,t),Fl.crossVectors(Ol,Jo);let o=this.direction.dot(Fl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ki.subVectors(this.origin,t);const l=a*this.direction.dot(Jo.crossVectors(ki,Jo));if(l<0)return null;const u=a*this.direction.dot(Ol.cross(ki));if(u<0||l+u>o)return null;const f=-a*ki.dot(Fl);return f<0?null:this.at(f/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ze{constructor(){ze.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}set(t,e,n,r,s,o,a,l,u,f,d,p,_,v,h,m){const y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=r,y[1]=s,y[5]=o,y[9]=a,y[13]=l,y[2]=u,y[6]=f,y[10]=d,y[14]=p,y[3]=_,y[7]=v,y[11]=h,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ze().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/qr.setFromMatrixColumn(t,0).length(),s=1/qr.setFromMatrixColumn(t,1).length(),o=1/qr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),u=Math.sin(r),f=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const p=o*f,_=o*d,v=a*f,h=a*d;e[0]=l*f,e[4]=-l*d,e[8]=u,e[1]=_+v*u,e[5]=p-h*u,e[9]=-a*l,e[2]=h-p*u,e[6]=v+_*u,e[10]=o*l}else if(t.order==="YXZ"){const p=l*f,_=l*d,v=u*f,h=u*d;e[0]=p+h*a,e[4]=v*a-_,e[8]=o*u,e[1]=o*d,e[5]=o*f,e[9]=-a,e[2]=_*a-v,e[6]=h+p*a,e[10]=o*l}else if(t.order==="ZXY"){const p=l*f,_=l*d,v=u*f,h=u*d;e[0]=p-h*a,e[4]=-o*d,e[8]=v+_*a,e[1]=_+v*a,e[5]=o*f,e[9]=h-p*a,e[2]=-o*u,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const p=o*f,_=o*d,v=a*f,h=a*d;e[0]=l*f,e[4]=v*u-_,e[8]=p*u+h,e[1]=l*d,e[5]=h*u+p,e[9]=_*u-v,e[2]=-u,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const p=o*l,_=o*u,v=a*l,h=a*u;e[0]=l*f,e[4]=h-p*d,e[8]=v*d+_,e[1]=d,e[5]=o*f,e[9]=-a*f,e[2]=-u*f,e[6]=_*d+v,e[10]=p-h*d}else if(t.order==="XZY"){const p=o*l,_=o*u,v=a*l,h=a*u;e[0]=l*f,e[4]=-d,e[8]=u*f,e[1]=p*d+h,e[5]=o*f,e[9]=_*d-v,e[2]=v*d-_,e[6]=a*f,e[10]=h*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gy,t,_y)}lookAt(t,e,n){const r=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Bi.crossVectors(n,Sn),Bi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Bi.crossVectors(n,Sn)),Bi.normalize(),Qo.crossVectors(Sn,Bi),r[0]=Bi.x,r[4]=Qo.x,r[8]=Sn.x,r[1]=Bi.y,r[5]=Qo.y,r[9]=Sn.y,r[2]=Bi.z,r[6]=Qo.z,r[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],u=n[12],f=n[1],d=n[5],p=n[9],_=n[13],v=n[2],h=n[6],m=n[10],y=n[14],E=n[3],M=n[7],S=n[11],C=n[15],z=r[0],G=r[4],w=r[8],P=r[12],A=r[1],k=r[5],L=r[9],T=r[13],R=r[2],H=r[6],B=r[10],X=r[14],W=r[3],Z=r[7],J=r[11],ut=r[15];return s[0]=o*z+a*A+l*R+u*W,s[4]=o*G+a*k+l*H+u*Z,s[8]=o*w+a*L+l*B+u*J,s[12]=o*P+a*T+l*X+u*ut,s[1]=f*z+d*A+p*R+_*W,s[5]=f*G+d*k+p*H+_*Z,s[9]=f*w+d*L+p*B+_*J,s[13]=f*P+d*T+p*X+_*ut,s[2]=v*z+h*A+m*R+y*W,s[6]=v*G+h*k+m*H+y*Z,s[10]=v*w+h*L+m*B+y*J,s[14]=v*P+h*T+m*X+y*ut,s[3]=E*z+M*A+S*R+C*W,s[7]=E*G+M*k+S*H+C*Z,s[11]=E*w+M*L+S*B+C*J,s[15]=E*P+M*T+S*X+C*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],u=t[13],f=t[2],d=t[6],p=t[10],_=t[14],v=t[3],h=t[7],m=t[11],y=t[15];return v*(+s*l*d-r*u*d-s*a*p+n*u*p+r*a*_-n*l*_)+h*(+e*l*_-e*u*p+s*o*p-r*o*_+r*u*f-s*l*f)+m*(+e*u*d-e*a*_-s*o*d+n*o*_+s*a*f-n*u*f)+y*(-r*a*f-e*l*d+e*a*p+r*o*d-n*o*p+n*l*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],u=t[7],f=t[8],d=t[9],p=t[10],_=t[11],v=t[12],h=t[13],m=t[14],y=t[15],E=d*m*u-h*p*u+h*l*_-a*m*_-d*l*y+a*p*y,M=v*p*u-f*m*u-v*l*_+o*m*_+f*l*y-o*p*y,S=f*h*u-v*d*u+v*a*_-o*h*_-f*a*y+o*d*y,C=v*d*l-f*h*l-v*a*p+o*h*p+f*a*m-o*d*m,z=e*E+n*M+r*S+s*C;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/z;return t[0]=E*G,t[1]=(h*p*s-d*m*s-h*r*_+n*m*_+d*r*y-n*p*y)*G,t[2]=(a*m*s-h*l*s+h*r*u-n*m*u-a*r*y+n*l*y)*G,t[3]=(d*l*s-a*p*s-d*r*u+n*p*u+a*r*_-n*l*_)*G,t[4]=M*G,t[5]=(f*m*s-v*p*s+v*r*_-e*m*_-f*r*y+e*p*y)*G,t[6]=(v*l*s-o*m*s-v*r*u+e*m*u+o*r*y-e*l*y)*G,t[7]=(o*p*s-f*l*s+f*r*u-e*p*u-o*r*_+e*l*_)*G,t[8]=S*G,t[9]=(v*d*s-f*h*s-v*n*_+e*h*_+f*n*y-e*d*y)*G,t[10]=(o*h*s-v*a*s+v*n*u-e*h*u-o*n*y+e*a*y)*G,t[11]=(f*a*s-o*d*s-f*n*u+e*d*u+o*n*_-e*a*_)*G,t[12]=C*G,t[13]=(f*h*r-v*d*r+v*n*p-e*h*p-f*n*m+e*d*m)*G,t[14]=(v*a*r-o*h*r-v*n*l+e*h*l+o*n*m-e*a*m)*G,t[15]=(o*d*r-f*a*r+f*n*l-e*d*l-o*n*p+e*a*p)*G,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,u=s*o,f=s*a;return this.set(u*o+n,u*a-r*l,u*l+r*a,0,u*a+r*l,f*a+n,f*l-r*o,0,u*l-r*a,f*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,u=s+s,f=o+o,d=a+a,p=s*u,_=s*f,v=s*d,h=o*f,m=o*d,y=a*d,E=l*u,M=l*f,S=l*d,C=n.x,z=n.y,G=n.z;return r[0]=(1-(h+y))*C,r[1]=(_+S)*C,r[2]=(v-M)*C,r[3]=0,r[4]=(_-S)*z,r[5]=(1-(p+y))*z,r[6]=(m+E)*z,r[7]=0,r[8]=(v+M)*G,r[9]=(m-E)*G,r[10]=(1-(p+h))*G,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=qr.set(r[0],r[1],r[2]).length();const o=qr.set(r[4],r[5],r[6]).length(),a=qr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Kn.copy(this);const u=1/s,f=1/o,d=1/a;return Kn.elements[0]*=u,Kn.elements[1]*=u,Kn.elements[2]*=u,Kn.elements[4]*=f,Kn.elements[5]*=f,Kn.elements[6]*=f,Kn.elements[8]*=d,Kn.elements[9]*=d,Kn.elements[10]*=d,e.setFromRotationMatrix(Kn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o){const a=this.elements,l=2*s/(e-t),u=2*s/(n-r),f=(e+t)/(e-t),d=(n+r)/(n-r),p=-(o+s)/(o-s),_=-2*o*s/(o-s);return a[0]=l,a[4]=0,a[8]=f,a[12]=0,a[1]=0,a[5]=u,a[9]=d,a[13]=0,a[2]=0,a[6]=0,a[10]=p,a[14]=_,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,n,r,s,o){const a=this.elements,l=1/(e-t),u=1/(n-r),f=1/(o-s),d=(e+t)*l,p=(n+r)*u,_=(o+s)*f;return a[0]=2*l,a[4]=0,a[8]=0,a[12]=-d,a[1]=0,a[5]=2*u,a[9]=0,a[13]=-p,a[2]=0,a[6]=0,a[10]=-2*f,a[14]=-_,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const qr=new nt,Kn=new ze,gy=new nt(0,0,0),_y=new nt(1,1,1),Bi=new nt,Qo=new nt,Sn=new nt,jh=new ze,$h=new Po;class qa{constructor(t=0,e=0,n=0,r=qa.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],f=r[9],d=r[2],p=r[6],_=r[10];switch(e){case"XYZ":this._y=Math.asin(Tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,_),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Tn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,_),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Tn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,_),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Tn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,_),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Tn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,_));break;case"XZY":this._z=Math.asin(-Tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $h.setFromEuler(this),this.setFromQuaternion($h,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qa.DEFAULT_ORDER="XYZ";class _u{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let vy=0;const Xh=new nt,Yr=new Po,_i=new ze,ta=new nt,js=new nt,xy=new nt,yy=new Po,qh=new nt(1,0,0),Yh=new nt(0,1,0),Zh=new nt(0,0,1),by={type:"added"},Kh={type:"removed"};class on extends Os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vy++}),this.uuid=Co(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=on.DEFAULT_UP.clone();const t=new nt,e=new qa,n=new Po,r=new nt(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ze},normalMatrix:{value:new rn}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=on.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new _u,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yr.setFromAxisAngle(t,e),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(t,e){return Yr.setFromAxisAngle(t,e),this.quaternion.premultiply(Yr),this}rotateX(t){return this.rotateOnAxis(qh,t)}rotateY(t){return this.rotateOnAxis(Yh,t)}rotateZ(t){return this.rotateOnAxis(Zh,t)}translateOnAxis(t,e){return Xh.copy(t).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qh,t)}translateY(t){return this.translateOnAxis(Yh,t)}translateZ(t){return this.translateOnAxis(Zh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ta.copy(t):ta.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(js,ta,this.up):_i.lookAt(ta,js,this.up),this.quaternion.setFromRotationMatrix(_i),r&&(_i.extractRotation(r.matrixWorld),Yr.setFromRotationMatrix(_i),this.quaternion.premultiply(Yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(by)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kh)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){for(let t=0;t<this.children.length;t++){const e=this.children[t];e.parent=null,e.dispatchEvent(Kh)}return this.children.length=0,this}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e){let n=[];this[t]===e&&n.push(this);for(let r=0,s=this.children.length;r<s;r++){const o=this.children[r].getObjectsByProperty(t,e);o.length>0&&(n=n.concat(o))}return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,xy),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,yy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++){const s=e[n];(s.matrixWorldAutoUpdate===!0||t===!0)&&s.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++){const a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){const d=l[u];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),u=o(t.textures),f=o(t.images),d=o(t.shapes),p=o(t.skeletons),_=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),_.length>0&&(n.animations=_),v.length>0&&(n.nodes=v)}return n.object=r,n;function o(a){const l=[];for(const u in a){const f=a[u];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}on.DEFAULT_UP=new nt(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jn=new nt,vi=new nt,Nl=new nt,xi=new nt,Zr=new nt,Kr=new nt,Jh=new nt,Ul=new nt,zl=new nt,kl=new nt;class Si{constructor(t=new nt,e=new nt,n=new nt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Jn.subVectors(t,e),r.cross(Jn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Jn.subVectors(r,e),vi.subVectors(n,e),Nl.subVectors(t,e);const o=Jn.dot(Jn),a=Jn.dot(vi),l=Jn.dot(Nl),u=vi.dot(vi),f=vi.dot(Nl),d=o*u-a*a;if(d===0)return s.set(-2,-1,-1);const p=1/d,_=(u*l-a*f)*p,v=(o*f-a*l)*p;return s.set(1-_-v,v,_)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,xi),xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getUV(t,e,n,r,s,o,a,l){return this.getBarycoord(t,e,n,r,xi),l.set(0,0),l.addScaledVector(s,xi.x),l.addScaledVector(o,xi.y),l.addScaledVector(a,xi.z),l}static isFrontFacing(t,e,n,r){return Jn.subVectors(n,e),vi.subVectors(t,e),Jn.cross(vi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Jn.cross(vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Si.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Si.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,r,s){return Si.getUV(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return Si.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Si.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;Zr.subVectors(r,n),Kr.subVectors(s,n),Ul.subVectors(t,n);const l=Zr.dot(Ul),u=Kr.dot(Ul);if(l<=0&&u<=0)return e.copy(n);zl.subVectors(t,r);const f=Zr.dot(zl),d=Kr.dot(zl);if(f>=0&&d<=f)return e.copy(r);const p=l*d-f*u;if(p<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(n).addScaledVector(Zr,o);kl.subVectors(t,s);const _=Zr.dot(kl),v=Kr.dot(kl);if(v>=0&&_<=v)return e.copy(s);const h=_*u-l*v;if(h<=0&&u>=0&&v<=0)return a=u/(u-v),e.copy(n).addScaledVector(Kr,a);const m=f*v-_*d;if(m<=0&&d-f>=0&&_-v>=0)return Jh.subVectors(s,r),a=(d-f)/(d-f+(_-v)),e.copy(r).addScaledVector(Jh,a);const y=1/(m+h+p);return o=h*y,a=p*y,e.copy(n).addScaledVector(Zr,o).addScaledVector(Kr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}let Sy=0;class Do extends Os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sy++}),this.uuid=Co(),this.name="",this.type="Material",this.blending=ps,this.side=nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=Hp,this.blendDst=Wp,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=wc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ry,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ml,this.stencilZFail=Ml,this.stencilZPass=Ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn("THREE.Material: '"+e+"' parameter is undefined.");continue}const r=this[e];if(r===void 0){console.warn("THREE."+this.type+": '"+e+"' is not a property of this material.");continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(n.blending=this.blending),this.side!==nr&&(n.side=this.side),this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=this.transparent),n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.stencilWrite=this.stencilWrite,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(n.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=this.premultipliedAlpha),this.forceSinglePass===!0&&(n.forceSinglePass=this.forceSinglePass),this.wireframe===!0&&(n.wireframe=this.wireframe),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=this.flatShading),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Jp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},ea={h:0,s:0,l:0};function Bl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class te{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,e===void 0&&n===void 0?this.set(t):this.setRGB(t,e,n)}set(t){return t&&t.isColor?this.copy(t):typeof t=="number"?this.setHex(t):typeof t=="string"&&this.setStyle(t),this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=oi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=Qe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qe.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=Qe.workingColorSpace){if(t=sy(t,1),e=Tn(e,0,1),n=Tn(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Bl(o,s,t+1/3),this.g=Bl(o,s,t),this.b=Bl(o,s,t-1/3)}return Qe.toWorkingColorSpace(this,r),this}setStyle(t,e=oi){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return this.r=Math.min(255,parseInt(s[1],10))/255,this.g=Math.min(255,parseInt(s[2],10))/255,this.b=Math.min(255,parseInt(s[3],10))/255,Qe.toWorkingColorSpace(this,e),n(s[4]),this;if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return this.r=Math.min(100,parseInt(s[1],10))/100,this.g=Math.min(100,parseInt(s[2],10))/100,this.b=Math.min(100,parseInt(s[3],10))/100,Qe.toWorkingColorSpace(this,e),n(s[4]),this;break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)){const l=parseFloat(s[1])/360,u=parseFloat(s[2])/100,f=parseFloat(s[3])/100;return n(s[4]),this.setHSL(l,u,f,e)}break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.r=parseInt(s.charAt(0)+s.charAt(0),16)/255,this.g=parseInt(s.charAt(1)+s.charAt(1),16)/255,this.b=parseInt(s.charAt(2)+s.charAt(2),16)/255,Qe.toWorkingColorSpace(this,e),this;if(o===6)return this.r=parseInt(s.charAt(0)+s.charAt(1),16)/255,this.g=parseInt(s.charAt(2)+s.charAt(3),16)/255,this.b=parseInt(s.charAt(4)+s.charAt(5),16)/255,Qe.toWorkingColorSpace(this,e),this;console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=oi){const n=Jp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}copyLinearToSRGB(t){return this.r=Cl(t.r),this.g=Cl(t.g),this.b=Cl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=oi){return Qe.fromWorkingColorSpace(Ye.copy(this),t),Tn(Ye.r*255,0,255)<<16^Tn(Ye.g*255,0,255)<<8^Tn(Ye.b*255,0,255)<<0}getHexString(t=oi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qe.workingColorSpace){Qe.fromWorkingColorSpace(Ye.copy(this),e);const n=Ye.r,r=Ye.g,s=Ye.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let l,u;const f=(a+o)/2;if(a===o)l=0,u=0;else{const d=o-a;switch(u=f<=.5?d/(o+a):d/(2-o-a),o){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return t.h=l,t.s=u,t.l=f,t}getRGB(t,e=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=oi){Qe.fromWorkingColorSpace(Ye.copy(this),t);const e=Ye.r,n=Ye.g,r=Ye.b;return t!==oi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${e*255|0},${n*255|0},${r*255|0})`}offsetHSL(t,e,n){return this.getHSL(Qn),Qn.h+=t,Qn.s+=e,Qn.l+=n,this.setHSL(Qn.h,Qn.s,Qn.l),this}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(ea);const n=Tl(Qn.h,ea.h,e),r=Tl(Qn.s,ea.s,e),s=Tl(Qn.l,ea.l,e);return this.setHSL(n,r,s),this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ye=new te;te.NAMES=Jp;class vu extends Do{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Vp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new nt,na=new he;class di{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bh,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)na.fromBufferAttribute(this,e),na.applyMatrix3(t),this.setXY(e,na.x,na.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qo(e,this.array)),e}setX(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qo(e,this.array)),e}setY(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qo(e,this.array)),e}setW(t,e){return this.normalized&&(e=bn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),n=bn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),n=bn(n,this.array),r=bn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=bn(e,this.array),n=bn(n,this.array),r=bn(r,this.array),s=bn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bh&&(t.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(t.updateRange=this.updateRange),t}copyColorsArray(){console.error("THREE.BufferAttribute: copyColorsArray() was removed in r144.")}copyVector2sArray(){console.error("THREE.BufferAttribute: copyVector2sArray() was removed in r144.")}copyVector3sArray(){console.error("THREE.BufferAttribute: copyVector3sArray() was removed in r144.")}copyVector4sArray(){console.error("THREE.BufferAttribute: copyVector4sArray() was removed in r144.")}}class Qp extends di{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class tm extends di{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ni extends di{constructor(t,e,n){super(new Float32Array(t),e,n)}}let My=0;const Gn=new ze,Gl=new on,Jr=new nt,Mn=new Lo,$s=new Lo,Ne=new nt;class Ri extends Os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:My++}),this.uuid=Co(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qp(t)?tm:Qp)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new rn().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return Gl.lookAt(t),Gl.updateMatrix(),this.applyMatrix4(Gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(t){const e=[];for(let n=0,r=t.length;n<r;n++){const s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ni(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Lo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];Mn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new nt,1/0);return}if(t){const n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];$s.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(Mn.min,$s.min),Mn.expandByPoint(Ne),Ne.addVectors(Mn.max,$s.max),Mn.expandByPoint(Ne)):(Mn.expandByPoint($s.min),Mn.expandByPoint($s.max))}Mn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Ne.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ne));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let u=0,f=a.count;u<f;u++)Ne.fromBufferAttribute(a,u),l&&(Jr.fromBufferAttribute(t,u),Ne.add(Jr)),r=Math.max(r,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.array,r=e.position.array,s=e.normal.array,o=e.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new di(new Float32Array(4*a),4));const l=this.getAttribute("tangent").array,u=[],f=[];for(let A=0;A<a;A++)u[A]=new nt,f[A]=new nt;const d=new nt,p=new nt,_=new nt,v=new he,h=new he,m=new he,y=new nt,E=new nt;function M(A,k,L){d.fromArray(r,A*3),p.fromArray(r,k*3),_.fromArray(r,L*3),v.fromArray(o,A*2),h.fromArray(o,k*2),m.fromArray(o,L*2),p.sub(d),_.sub(d),h.sub(v),m.sub(v);const T=1/(h.x*m.y-m.x*h.y);isFinite(T)&&(y.copy(p).multiplyScalar(m.y).addScaledVector(_,-h.y).multiplyScalar(T),E.copy(_).multiplyScalar(h.x).addScaledVector(p,-m.x).multiplyScalar(T),u[A].add(y),u[k].add(y),u[L].add(y),f[A].add(E),f[k].add(E),f[L].add(E))}let S=this.groups;S.length===0&&(S=[{start:0,count:n.length}]);for(let A=0,k=S.length;A<k;++A){const L=S[A],T=L.start,R=L.count;for(let H=T,B=T+R;H<B;H+=3)M(n[H+0],n[H+1],n[H+2])}const C=new nt,z=new nt,G=new nt,w=new nt;function P(A){G.fromArray(s,A*3),w.copy(G);const k=u[A];C.copy(k),C.sub(G.multiplyScalar(G.dot(k))).normalize(),z.crossVectors(w,k);const T=z.dot(f[A])<0?-1:1;l[A*4]=C.x,l[A*4+1]=C.y,l[A*4+2]=C.z,l[A*4+3]=T}for(let A=0,k=S.length;A<k;++A){const L=S[A],T=L.start,R=L.count;for(let H=T,B=T+R;H<B;H+=3)P(n[H+0]),P(n[H+1]),P(n[H+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new di(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,_=n.count;p<_;p++)n.setXYZ(p,0,0,0);const r=new nt,s=new nt,o=new nt,a=new nt,l=new nt,u=new nt,f=new nt,d=new nt;if(t)for(let p=0,_=t.count;p<_;p+=3){const v=t.getX(p+0),h=t.getX(p+1),m=t.getX(p+2);r.fromBufferAttribute(e,v),s.fromBufferAttribute(e,h),o.fromBufferAttribute(e,m),f.subVectors(o,s),d.subVectors(r,s),f.cross(d),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,h),u.fromBufferAttribute(n,m),a.add(f),l.add(f),u.add(f),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(h,l.x,l.y,l.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let p=0,_=e.count;p<_;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),f.subVectors(o,s),d.subVectors(r,s),f.cross(d),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(){return console.error("THREE.BufferGeometry.merge() has been removed. Use THREE.BufferGeometryUtils.mergeBufferGeometries() instead."),this}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,l){const u=a.array,f=a.itemSize,d=a.normalized,p=new u.constructor(l.length*f);let _=0,v=0;for(let h=0,m=l.length;h<m;h++){a.isInterleavedBufferAttribute?_=l[h]*a.data.stride+a.offset:_=l[h]*f;for(let y=0;y<f;y++)p[v++]=u[_++]}return new di(p,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ri,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=t(l,n);e.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let f=0,d=u.length;f<d;f++){const p=u[f],_=t(p,n);l.push(_)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){const t={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const u=n[l];t.data.attributes[l]=u.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],f=[];for(let d=0,p=u.length;d<p;d++){const _=u[d];f.push(_.toJSON(t.data))}f.length>0&&(r[l]=f,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const r=t.attributes;for(const u in r){const f=r[u];this.setAttribute(u,f.clone(e))}const s=t.morphAttributes;for(const u in s){const f=[],d=s[u];for(let p=0,_=d.length;p<_;p++)f.push(d[p].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let u=0,f=o.length;u<f;u++){const d=o[u];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qh=new ze,si=new gu,ia=new Xa,td=new nt,Xs=new nt,qs=new nt,Ys=new nt,Hl=new nt,ra=new nt,sa=new he,oa=new he,aa=new he,Wl=new nt,la=new nt;class Ei extends on{constructor(t=new Ri,e=new vu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){ra.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const f=a[l],d=s[l];f!==0&&(Hl.fromBufferAttribute(d,t),o?ra.addScaledVector(Hl,f):ra.addScaledVector(Hl.sub(e),f))}e.add(ra)}return this.isSkinnedMesh&&this.boneTransform(t,e),e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;if(r===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(s),si.copy(t.ray).recast(t.near),ia.containsPoint(si.origin)===!1&&(si.intersectSphere(ia,td)===null||si.origin.distanceToSquared(td)>(t.far-t.near)**2))||(Qh.copy(s).invert(),si.copy(t.ray).applyMatrix4(Qh),n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1))return;let o;const a=n.index,l=n.attributes.position,u=n.attributes.uv,f=n.attributes.uv2,d=n.groups,p=n.drawRange;if(a!==null)if(Array.isArray(r))for(let _=0,v=d.length;_<v;_++){const h=d[_],m=r[h.materialIndex],y=Math.max(h.start,p.start),E=Math.min(a.count,Math.min(h.start+h.count,p.start+p.count));for(let M=y,S=E;M<S;M+=3){const C=a.getX(M),z=a.getX(M+1),G=a.getX(M+2);o=ca(this,m,t,si,u,f,C,z,G),o&&(o.faceIndex=Math.floor(M/3),o.face.materialIndex=h.materialIndex,e.push(o))}}else{const _=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let h=_,m=v;h<m;h+=3){const y=a.getX(h),E=a.getX(h+1),M=a.getX(h+2);o=ca(this,r,t,si,u,f,y,E,M),o&&(o.faceIndex=Math.floor(h/3),e.push(o))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,v=d.length;_<v;_++){const h=d[_],m=r[h.materialIndex],y=Math.max(h.start,p.start),E=Math.min(l.count,Math.min(h.start+h.count,p.start+p.count));for(let M=y,S=E;M<S;M+=3){const C=M,z=M+1,G=M+2;o=ca(this,m,t,si,u,f,C,z,G),o&&(o.faceIndex=Math.floor(M/3),o.face.materialIndex=h.materialIndex,e.push(o))}}else{const _=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let h=_,m=v;h<m;h+=3){const y=h,E=h+1,M=h+2;o=ca(this,r,t,si,u,f,y,E,M),o&&(o.faceIndex=Math.floor(h/3),e.push(o))}}}}function wy(i,t,e,n,r,s,o,a){let l;if(t.side===Ln?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,t.side===nr,a),l===null)return null;la.copy(a),la.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(la);return u<e.near||u>e.far?null:{distance:u,point:la.clone(),object:i}}function ca(i,t,e,n,r,s,o,a,l){i.getVertexPosition(o,Xs),i.getVertexPosition(a,qs),i.getVertexPosition(l,Ys);const u=wy(i,t,e,n,Xs,qs,Ys,Wl);if(u){r&&(sa.fromBufferAttribute(r,o),oa.fromBufferAttribute(r,a),aa.fromBufferAttribute(r,l),u.uv=Si.getUV(Wl,Xs,qs,Ys,sa,oa,aa,new he)),s&&(sa.fromBufferAttribute(s,o),oa.fromBufferAttribute(s,a),aa.fromBufferAttribute(s,l),u.uv2=Si.getUV(Wl,Xs,qs,Ys,sa,oa,aa,new he));const f={a:o,b:a,c:l,normal:new nt,materialIndex:0};Si.getNormal(Xs,qs,Ys,f.normal),u.face=f}return u}class Ro extends Ri{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],f=[],d=[];let p=0,_=0;v("z","y","x",-1,-1,n,e,t,o,s,0),v("z","y","x",1,-1,n,e,-t,o,s,1),v("x","z","y",1,1,t,n,e,r,o,2),v("x","z","y",1,-1,t,n,-e,r,o,3),v("x","y","z",1,-1,t,e,n,r,s,4),v("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ni(u,3)),this.setAttribute("normal",new ni(f,3)),this.setAttribute("uv",new ni(d,2));function v(h,m,y,E,M,S,C,z,G,w,P){const A=S/G,k=C/w,L=S/2,T=C/2,R=z/2,H=G+1,B=w+1;let X=0,W=0;const Z=new nt;for(let J=0;J<B;J++){const ut=J*k-T;for(let j=0;j<H;j++){const rt=j*A-L;Z[h]=rt*E,Z[m]=ut*M,Z[y]=R,u.push(Z.x,Z.y,Z.z),Z[h]=0,Z[m]=0,Z[y]=z>0?1:-1,f.push(Z.x,Z.y,Z.z),d.push(j/G),d.push(1-J/w),X+=1}}for(let J=0;J<w;J++)for(let ut=0;ut<G;ut++){const j=p+ut+H*J,rt=p+ut+H*(J+1),lt=p+(ut+1)+H*(J+1),q=p+(ut+1)+H*J;l.push(j,rt,q),l.push(rt,lt,q),W+=6}a.addGroup(_,W,P),_+=W,p+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ro(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ms(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function tn(i){const t={};for(let e=0;e<i.length;e++){const n=Ms(i[e]);for(const r in n)t[r]=n[r]}return t}function Ty(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function em(i){return i.getRenderTarget()===null&&i.outputEncoding===me?oi:mo}const Ey={clone:Ms,merge:tn};var Ay=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kr extends Do{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ay,this.fragmentShader=Cy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=Ty(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class nm extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(-e[8],-e[9],-e[10]).normalize()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class Vn extends nm{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Hh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(wl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hh*2*Math.atan(Math.tan(wl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(wl*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*n/u,r*=o.width/l,n*=o.height/u}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Qr=-90,ts=1;class Py extends on{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n;const r=new Vn(Qr,ts,t,e);r.layers=this.layers,r.up.set(0,1,0),r.lookAt(1,0,0),this.add(r);const s=new Vn(Qr,ts,t,e);s.layers=this.layers,s.up.set(0,1,0),s.lookAt(-1,0,0),this.add(s);const o=new Vn(Qr,ts,t,e);o.layers=this.layers,o.up.set(0,0,-1),o.lookAt(0,1,0),this.add(o);const a=new Vn(Qr,ts,t,e);a.layers=this.layers,a.up.set(0,0,1),a.lookAt(0,-1,0),this.add(a);const l=new Vn(Qr,ts,t,e);l.layers=this.layers,l.up.set(0,1,0),l.lookAt(0,0,1),this.add(l);const u=new Vn(Qr,ts,t,e);u.layers=this.layers,u.up.set(0,1,0),u.lookAt(0,0,-1),this.add(u)}update(t,e){this.parent===null&&this.updateMatrixWorld();const n=this.renderTarget,[r,s,o,a,l,u]=this.children,f=t.getRenderTarget(),d=t.toneMapping,p=t.xr.enabled;t.toneMapping=Ai,t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0),t.render(e,r),t.setRenderTarget(n,1),t.render(e,s),t.setRenderTarget(n,2),t.render(e,o),t.setRenderTarget(n,3),t.render(e,a),t.setRenderTarget(n,4),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5),t.render(e,u),t.setRenderTarget(f),t.toneMapping=d,t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class im extends hn{constructor(t,e,n,r,s,o,a,l,u,f){t=t!==void 0?t:[],e=e!==void 0?e:ys,super(t,e,n,r,s,o,a,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ly extends zr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new im(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.encoding),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Wn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.encoding=e.encoding,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ro(5,5,5),s=new kr({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:Yi});s.uniforms.tEquirect.value=e;const o=new Ei(r,s),a=e.minFilter;return e.minFilter===ho&&(e.minFilter=Wn),new Py(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,r){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}const Vl=new nt,Dy=new nt,Ry=new rn;class gr{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=Vl.subVectors(n,e).cross(Dy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Vl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ry.getNormalMatrix(t),r=this.coplanarPoint(Vl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const es=new Xa,ua=new nt;class rm{constructor(t=new gr,e=new gr,n=new gr,r=new gr,s=new gr,o=new gr){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t){const e=this.planes,n=t.elements,r=n[0],s=n[1],o=n[2],a=n[3],l=n[4],u=n[5],f=n[6],d=n[7],p=n[8],_=n[9],v=n[10],h=n[11],m=n[12],y=n[13],E=n[14],M=n[15];return e[0].setComponents(a-r,d-l,h-p,M-m).normalize(),e[1].setComponents(a+r,d+l,h+p,M+m).normalize(),e[2].setComponents(a+s,d+u,h+_,M+y).normalize(),e[3].setComponents(a-s,d-u,h-_,M-y).normalize(),e[4].setComponents(a-o,d-f,h-v,M-E).normalize(),e[5].setComponents(a+o,d+f,h+v,M+E).normalize(),this}intersectsObject(t){const e=t.geometry;return e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSprite(t){return es.center.set(0,0,0),es.radius=.7071067811865476,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(ua.x=r.normal.x>0?t.max.x:t.min.x,ua.y=r.normal.y>0?t.max.y:t.min.y,ua.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(ua)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function sm(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Iy(i,t){const e=t.isWebGL2,n=new WeakMap;function r(u,f){const d=u.array,p=u.usage,_=i.createBuffer();i.bindBuffer(f,_),i.bufferData(f,d,p),u.onUploadCallback();let v;if(d instanceof Float32Array)v=5126;else if(d instanceof Uint16Array)if(u.isFloat16BufferAttribute)if(e)v=5131;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=5123;else if(d instanceof Int16Array)v=5122;else if(d instanceof Uint32Array)v=5125;else if(d instanceof Int32Array)v=5124;else if(d instanceof Int8Array)v=5120;else if(d instanceof Uint8Array)v=5121;else if(d instanceof Uint8ClampedArray)v=5121;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:u.version}}function s(u,f,d){const p=f.array,_=f.updateRange;i.bindBuffer(d,u),_.count===-1?i.bufferSubData(d,0,p):(e?i.bufferSubData(d,_.offset*p.BYTES_PER_ELEMENT,p,_.offset,_.count):i.bufferSubData(d,_.offset*p.BYTES_PER_ELEMENT,p.subarray(_.offset,_.offset+_.count)),_.count=-1),f.onUploadCallback()}function o(u){return u.isInterleavedBufferAttribute&&(u=u.data),n.get(u)}function a(u){u.isInterleavedBufferAttribute&&(u=u.data);const f=n.get(u);f&&(i.deleteBuffer(f.buffer),n.delete(u))}function l(u,f){if(u.isGLBufferAttribute){const p=n.get(u);(!p||p.version<u.version)&&n.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}u.isInterleavedBufferAttribute&&(u=u.data);const d=n.get(u);d===void 0?n.set(u,r(u,f)):d.version<u.version&&(s(d.buffer,u,f),d.version=u.version)}return{get:o,remove:a,update:l}}class Ya extends Ri{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(r),u=a+1,f=l+1,d=t/a,p=e/l,_=[],v=[],h=[],m=[];for(let y=0;y<f;y++){const E=y*p-o;for(let M=0;M<u;M++){const S=M*d-s;v.push(S,-E,0),h.push(0,0,1),m.push(M/a),m.push(1-y/l)}}for(let y=0;y<l;y++)for(let E=0;E<a;E++){const M=E+u*y,S=E+u*(y+1),C=E+1+u*(y+1),z=E+1+u*y;_.push(M,S,z),_.push(S,C,z)}this.setIndex(_),this.setAttribute("position",new ni(v,3)),this.setAttribute("normal",new ni(h,3)),this.setAttribute("uv",new ni(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ya(t.width,t.height,t.widthSegments,t.heightSegments)}}var Oy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,Fy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ny=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Uy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zy=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ky=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,By="vec3 transformed = vec3( position );",Gy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hy=`vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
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
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 f0, const in float f90, const in float roughness ) {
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
#ifdef USE_IRIDESCENCE
	vec3 BRDF_GGX_Iridescence( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 f0, const in float f90, const in float iridescence, const in vec3 iridescenceFresnel, const in float roughness ) {
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = mix( F_Schlick( f0, f90, dotVH ), iridescenceFresnel, iridescence );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
float G_BlinnPhong_Implicit( ) {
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
#endif`,Wy=`#ifdef USE_IRIDESCENCE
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
		float R21 = R12;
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
#endif`,Vy=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vUv );
		vec2 dSTdy = dFdy( vUv );
		float Hll = bumpScale * texture2D( bumpMap, vUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = dFdx( surf_pos.xyz );
		vec3 vSigmaY = dFdy( surf_pos.xyz );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,jy=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,$y=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ky=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Jy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Qy=`#define PI 3.141592653589793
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
struct GeometricContext {
	vec3 position;
	vec3 normal;
	vec3 viewDir;
#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal;
#endif
};
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}`,tb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
	#define cubeUV_v0 0.339
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_v1 0.276
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_v4 0.046
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_v5 0.016
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_v6 0.0038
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
#endif`,eb=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,nb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ib=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,rb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ob="gl_FragColor = linearToOutputTexel( gl_FragColor );",ab=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lb=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,cb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ub=`#ifdef USE_ENVMAP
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
#endif`,fb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hb=`#ifdef USE_ENVMAP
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
#endif`,db=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_b=`#ifdef USE_GRADIENTMAP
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
}`,vb=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vUv2 );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,xb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bb=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sb=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
uniform vec3 lightProbe[ 9 ];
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight light ) {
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
	void getPointLightInfo( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometry.position;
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
	void getSpotLightInfo( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometry.position;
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
#endif`,Mb=`#if defined( USE_ENVMAP )
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#if defined( ENVMAP_TYPE_CUBE_UV )
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#if defined( ENVMAP_TYPE_CUBE_UV )
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
#endif`,wb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ab=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULARINTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vUv ).a;
		#endif
		#ifdef USE_SPECULARCOLORMAP
			specularColorFactor *= texture2D( specularColorMap, vUv ).rgb;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEENCOLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEENROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vUv ).a;
	#endif
#endif`,Pb=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
};
vec3 clearcoatSpecular = vec3( 0.0 );
vec3 sheenSpecular = vec3( 0.0 );
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometry.normal;
		vec3 viewDir = geometry.viewDir;
		vec3 position = geometry.position;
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecular += ccIrradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.clearcoatNormal, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * BRDF_Sheen( directLight.direction, geometry.viewDir, geometry.normal, material.sheenColor, material.sheenRoughness );
	#endif
	#ifdef USE_IRIDESCENCE
		reflectedLight.directSpecular += irradiance * BRDF_GGX_Iridescence( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness );
	#else
		reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularF90, material.roughness );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecular += clearcoatRadiance * EnvironmentBRDF( geometry.clearcoatNormal, geometry.viewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * material.sheenColor * IBLSheenBRDF( geometry.normal, geometry.viewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Lb=`
GeometricContext geometry;
geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
#ifdef USE_CLEARCOAT
	geometry.clearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometry.viewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		getPointLightInfo( pointLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getSpotLightInfo( spotLight, geometry, directLight );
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getDirectionalLightInfo( directionalLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Db=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vUv2 );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometry.normal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	radiance += getIBLRadiance( geometry.viewDir, geometry.normal, material.roughness );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Rb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,Ib=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ob=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fb=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Nb=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Ub=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Bb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wb=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,jb=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,$b=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Xb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	#ifdef USE_TANGENT
		vec3 tangent = normalize( vTangent );
		vec3 bitangent = normalize( vBitangent );
		#ifdef DOUBLE_SIDED
			tangent = tangent * faceDirection;
			bitangent = bitangent * faceDirection;
		#endif
		#if defined( TANGENTSPACE_NORMALMAP ) || defined( USE_CLEARCOAT_NORMALMAP )
			mat3 vTBN = mat3( tangent, bitangent, normal );
		#endif
	#endif
#endif
vec3 geometryNormal = normal;`,qb=`#ifdef OBJECTSPACE_NORMALMAP
	normal = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( TANGENTSPACE_NORMALMAP )
	vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	#ifdef USE_TANGENT
		normal = normalize( vTBN * mapN );
	#else
		normal = perturbNormal2Arb( - vViewPosition, normal, mapN, faceDirection );
	#endif
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Yb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef OBJECTSPACE_NORMALMAP
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( TANGENTSPACE_NORMALMAP ) || defined ( USE_CLEARCOAT_NORMALMAP ) )
	vec3 perturbNormal2Arb( vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( vUv.st );
		vec2 st1 = dFdy( vUv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );
		return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );
	}
#endif`,Qb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,tS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,eS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,nS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha + 0.1;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rS=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float linearClipZ, const in float near, const in float far ) {
	return linearClipZ * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float invClipZ, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * invClipZ - far );
}`,sS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,oS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,aS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fS=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,hS=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,dS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pS=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,mS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gS=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	uniform int boneTextureSize;
	mat4 getBoneMatrix( const in float i ) {
		float j = i * 4.0;
		float x = mod( j, float( boneTextureSize ) );
		float y = floor( j / float( boneTextureSize ) );
		float dx = 1.0 / float( boneTextureSize );
		float dy = 1.0 / float( boneTextureSize );
		y = dy * ( y + 0.5 );
		vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
		vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
		vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
		vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
		mat4 bone = mat4( v1, v2, v3, v4 );
		return bone;
	}
#endif`,_S=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vS=`#ifdef USE_SKINNING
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
#endif`,xS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,SS=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return toneMappingExposure * color;
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,MS=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmission = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmission.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmission.rgb, material.transmission );
#endif`,wS=`#ifdef USE_TRANSMISSION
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
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, vec2 fullSize, float lod ) {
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
		
		vec2 lodFudge = pow( 1.95, lod ) / fullSize;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec2 fullSize = vec2( textureSize( sampler, 0 ) );
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), fullSize, floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), fullSize, ceil( lod ) );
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
	vec3 applyVolumeAttenuation( const in vec3 radiance, const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return radiance;
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance * radiance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 attenuatedColor = applyVolumeAttenuation( transmittedLight.rgb, length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		return vec4( ( 1.0 - F ) * attenuatedColor * diffuseColor, transmittedLight.a );
	}
#endif`,TS=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,ES=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,AS=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,CS=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,PS=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,LS=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,DS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const RS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,IS=`uniform sampler2D t2D;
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
	#include <encodings_fragment>
}`,OS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FS=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,NS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,US=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,zS=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,kS=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,BS=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,GS=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,HS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,WS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,VS=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jS=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$S=`#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,XS=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vUv2 );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qS=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,YS=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ZS=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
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
	#include <morphcolor_vertex>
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
}`,KS=`#define MATCAP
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
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,JS=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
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
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	vViewPosition = - mvPosition.xyz;
#endif
}`,QS=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,tM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,eM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,iM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULARINTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
	#ifdef USE_SPECULARCOLORMAP
		uniform sampler2D specularColorMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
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
	#ifdef USE_SHEENCOLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEENROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <bsdfs>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecular;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + clearcoatSpecular * material.clearcoat;
	#endif
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,sM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,oM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <color_vertex>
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
}`,aM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lM=`#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <beginnormal_vertex>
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
}`,cM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <encodings_fragment>
	#include <fog_fragment>
}`,uM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,fM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,Wt={alphamap_fragment:Oy,alphamap_pars_fragment:Fy,alphatest_fragment:Ny,alphatest_pars_fragment:Uy,aomap_fragment:zy,aomap_pars_fragment:ky,begin_vertex:By,beginnormal_vertex:Gy,bsdfs:Hy,iridescence_fragment:Wy,bumpmap_pars_fragment:Vy,clipping_planes_fragment:jy,clipping_planes_pars_fragment:$y,clipping_planes_pars_vertex:Xy,clipping_planes_vertex:qy,color_fragment:Yy,color_pars_fragment:Zy,color_pars_vertex:Ky,color_vertex:Jy,common:Qy,cube_uv_reflection_fragment:tb,defaultnormal_vertex:eb,displacementmap_pars_vertex:nb,displacementmap_vertex:ib,emissivemap_fragment:rb,emissivemap_pars_fragment:sb,encodings_fragment:ob,encodings_pars_fragment:ab,envmap_fragment:lb,envmap_common_pars_fragment:cb,envmap_pars_fragment:ub,envmap_pars_vertex:fb,envmap_physical_pars_fragment:Mb,envmap_vertex:hb,fog_vertex:db,fog_pars_vertex:pb,fog_fragment:mb,fog_pars_fragment:gb,gradientmap_pars_fragment:_b,lightmap_fragment:vb,lightmap_pars_fragment:xb,lights_lambert_fragment:yb,lights_lambert_pars_fragment:bb,lights_pars_begin:Sb,lights_toon_fragment:wb,lights_toon_pars_fragment:Tb,lights_phong_fragment:Eb,lights_phong_pars_fragment:Ab,lights_physical_fragment:Cb,lights_physical_pars_fragment:Pb,lights_fragment_begin:Lb,lights_fragment_maps:Db,lights_fragment_end:Rb,logdepthbuf_fragment:Ib,logdepthbuf_pars_fragment:Ob,logdepthbuf_pars_vertex:Fb,logdepthbuf_vertex:Nb,map_fragment:Ub,map_pars_fragment:zb,map_particle_fragment:kb,map_particle_pars_fragment:Bb,metalnessmap_fragment:Gb,metalnessmap_pars_fragment:Hb,morphcolor_vertex:Wb,morphnormal_vertex:Vb,morphtarget_pars_vertex:jb,morphtarget_vertex:$b,normal_fragment_begin:Xb,normal_fragment_maps:qb,normal_pars_fragment:Yb,normal_pars_vertex:Zb,normal_vertex:Kb,normalmap_pars_fragment:Jb,clearcoat_normal_fragment_begin:Qb,clearcoat_normal_fragment_maps:tS,clearcoat_pars_fragment:eS,iridescence_pars_fragment:nS,output_fragment:iS,packing:rS,premultiplied_alpha_fragment:sS,project_vertex:oS,dithering_fragment:aS,dithering_pars_fragment:lS,roughnessmap_fragment:cS,roughnessmap_pars_fragment:uS,shadowmap_pars_fragment:fS,shadowmap_pars_vertex:hS,shadowmap_vertex:dS,shadowmask_pars_fragment:pS,skinbase_vertex:mS,skinning_pars_vertex:gS,skinning_vertex:_S,skinnormal_vertex:vS,specularmap_fragment:xS,specularmap_pars_fragment:yS,tonemapping_fragment:bS,tonemapping_pars_fragment:SS,transmission_fragment:MS,transmission_pars_fragment:wS,uv_pars_fragment:TS,uv_pars_vertex:ES,uv_vertex:AS,uv2_pars_fragment:CS,uv2_pars_vertex:PS,uv2_vertex:LS,worldpos_vertex:DS,background_vert:RS,background_frag:IS,backgroundCube_vert:OS,backgroundCube_frag:FS,cube_vert:NS,cube_frag:US,depth_vert:zS,depth_frag:kS,distanceRGBA_vert:BS,distanceRGBA_frag:GS,equirect_vert:HS,equirect_frag:WS,linedashed_vert:VS,linedashed_frag:jS,meshbasic_vert:$S,meshbasic_frag:XS,meshlambert_vert:qS,meshlambert_frag:YS,meshmatcap_vert:ZS,meshmatcap_frag:KS,meshnormal_vert:JS,meshnormal_frag:QS,meshphong_vert:tM,meshphong_frag:eM,meshphysical_vert:nM,meshphysical_frag:iM,meshtoon_vert:rM,meshtoon_frag:sM,points_vert:oM,points_frag:aM,shadow_vert:lM,shadow_frag:cM,sprite_vert:uM,sprite_frag:fM},mt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},uvTransform:{value:new rn},uv2Transform:{value:new rn},alphaMap:{value:null},alphaTest:{value:0}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new rn}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new rn}}},li={basic:{uniforms:tn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:tn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new te(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:tn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:tn([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:tn([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new te(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:tn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:tn([mt.points,mt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:tn([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:tn([mt.common,mt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:tn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:tn([mt.sprite,mt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new rn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:tn([mt.common,mt.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:tn([mt.lights,mt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};li.physical={uniforms:tn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new he(1,1)},clearcoatNormalMap:{value:null},iridescence:{value:0},iridescenceMap:{value:null},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},transmission:{value:0},transmissionMap:{value:null},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularIntensity:{value:1},specularIntensityMap:{value:null},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};const fa={r:0,b:0,g:0};function hM(i,t,e,n,r,s,o){const a=new te(0);let l=s===!0?0:1,u,f,d=null,p=0,_=null;function v(m,y){let E=!1,M=y.isScene===!0?y.background:null;M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M));const S=i.xr,C=S.getSession&&S.getSession();C&&C.environmentBlendMode==="additive"&&(M=null),M===null?h(a,l):M&&M.isColor&&(h(M,1),E=!0),(i.autoClear||E)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),M&&(M.isCubeTexture||M.mapping===$a)?(f===void 0&&(f=new Ei(new Ro(1,1,1),new kr({name:"BackgroundCubeMaterial",uniforms:Ms(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(z,G,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),f.material.uniforms.envMap.value=M,f.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.toneMapped=M.encoding!==me,(d!==M||p!==M.version||_!==i.toneMapping)&&(f.material.needsUpdate=!0,d=M,p=M.version,_=i.toneMapping),f.layers.enableAll(),m.unshift(f,f.geometry,f.material,0,0,null)):M&&M.isTexture&&(u===void 0&&(u=new Ei(new Ya(2,2),new kr({name:"BackgroundMaterial",uniforms:Ms(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:nr,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=M,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=M.encoding!==me,M.matrixAutoUpdate===!0&&M.updateMatrix(),u.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||p!==M.version||_!==i.toneMapping)&&(u.material.needsUpdate=!0,d=M,p=M.version,_=i.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null))}function h(m,y){m.getRGB(fa,em(i)),n.buffers.color.setClear(fa.r,fa.g,fa.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(m,y=1){a.set(m),l=y,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,h(a,l)},render:v}}function dM(i,t,e,n){const r=i.getParameter(34921),s=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||s!==null,a={},l=m(null);let u=l,f=!1;function d(R,H,B,X,W){let Z=!1;if(o){const J=h(X,B,H);u!==J&&(u=J,_(u.object)),Z=y(R,X,B,W),Z&&E(R,X,B,W)}else{const J=H.wireframe===!0;(u.geometry!==X.id||u.program!==B.id||u.wireframe!==J)&&(u.geometry=X.id,u.program=B.id,u.wireframe=J,Z=!0)}W!==null&&e.update(W,34963),(Z||f)&&(f=!1,w(R,H,B,X),W!==null&&i.bindBuffer(34963,e.get(W).buffer))}function p(){return n.isWebGL2?i.createVertexArray():s.createVertexArrayOES()}function _(R){return n.isWebGL2?i.bindVertexArray(R):s.bindVertexArrayOES(R)}function v(R){return n.isWebGL2?i.deleteVertexArray(R):s.deleteVertexArrayOES(R)}function h(R,H,B){const X=B.wireframe===!0;let W=a[R.id];W===void 0&&(W={},a[R.id]=W);let Z=W[H.id];Z===void 0&&(Z={},W[H.id]=Z);let J=Z[X];return J===void 0&&(J=m(p()),Z[X]=J),J}function m(R){const H=[],B=[],X=[];for(let W=0;W<r;W++)H[W]=0,B[W]=0,X[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:B,attributeDivisors:X,object:R,attributes:{},index:null}}function y(R,H,B,X){const W=u.attributes,Z=H.attributes;let J=0;const ut=B.getAttributes();for(const j in ut)if(ut[j].location>=0){const lt=W[j];let q=Z[j];if(q===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(q=R.instanceColor)),lt===void 0||lt.attribute!==q||q&&lt.data!==q.data)return!0;J++}return u.attributesNum!==J||u.index!==X}function E(R,H,B,X){const W={},Z=H.attributes;let J=0;const ut=B.getAttributes();for(const j in ut)if(ut[j].location>=0){let lt=Z[j];lt===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(lt=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(lt=R.instanceColor));const q={};q.attribute=lt,lt&&lt.data&&(q.data=lt.data),W[j]=q,J++}u.attributes=W,u.attributesNum=J,u.index=X}function M(){const R=u.newAttributes;for(let H=0,B=R.length;H<B;H++)R[H]=0}function S(R){C(R,0)}function C(R,H){const B=u.newAttributes,X=u.enabledAttributes,W=u.attributeDivisors;B[R]=1,X[R]===0&&(i.enableVertexAttribArray(R),X[R]=1),W[R]!==H&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,H),W[R]=H)}function z(){const R=u.newAttributes,H=u.enabledAttributes;for(let B=0,X=H.length;B<X;B++)H[B]!==R[B]&&(i.disableVertexAttribArray(B),H[B]=0)}function G(R,H,B,X,W,Z){n.isWebGL2===!0&&(B===5124||B===5125)?i.vertexAttribIPointer(R,H,B,W,Z):i.vertexAttribPointer(R,H,B,X,W,Z)}function w(R,H,B,X){if(n.isWebGL2===!1&&(R.isInstancedMesh||X.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;M();const W=X.attributes,Z=B.getAttributes(),J=H.defaultAttributeValues;for(const ut in Z){const j=Z[ut];if(j.location>=0){let rt=W[ut];if(rt===void 0&&(ut==="instanceMatrix"&&R.instanceMatrix&&(rt=R.instanceMatrix),ut==="instanceColor"&&R.instanceColor&&(rt=R.instanceColor)),rt!==void 0){const lt=rt.normalized,q=rt.itemSize,vt=e.get(rt);if(vt===void 0)continue;const xt=vt.buffer,bt=vt.type,Mt=vt.bytesPerElement;if(rt.isInterleavedBufferAttribute){const Rt=rt.data,kt=Rt.stride,Vt=rt.offset;if(Rt.isInstancedInterleavedBuffer){for(let It=0;It<j.locationSize;It++)C(j.location+It,Rt.meshPerAttribute);R.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let It=0;It<j.locationSize;It++)S(j.location+It);i.bindBuffer(34962,xt);for(let It=0;It<j.locationSize;It++)G(j.location+It,q/j.locationSize,bt,lt,kt*Mt,(Vt+q/j.locationSize*It)*Mt)}else{if(rt.isInstancedBufferAttribute){for(let Rt=0;Rt<j.locationSize;Rt++)C(j.location+Rt,rt.meshPerAttribute);R.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Rt=0;Rt<j.locationSize;Rt++)S(j.location+Rt);i.bindBuffer(34962,xt);for(let Rt=0;Rt<j.locationSize;Rt++)G(j.location+Rt,q/j.locationSize,bt,lt,q*Mt,q/j.locationSize*Rt*Mt)}}else if(J!==void 0){const lt=J[ut];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(j.location,lt);break;case 3:i.vertexAttrib3fv(j.location,lt);break;case 4:i.vertexAttrib4fv(j.location,lt);break;default:i.vertexAttrib1fv(j.location,lt)}}}}z()}function P(){L();for(const R in a){const H=a[R];for(const B in H){const X=H[B];for(const W in X)v(X[W].object),delete X[W];delete H[B]}delete a[R]}}function A(R){if(a[R.id]===void 0)return;const H=a[R.id];for(const B in H){const X=H[B];for(const W in X)v(X[W].object),delete X[W];delete H[B]}delete a[R.id]}function k(R){for(const H in a){const B=a[H];if(B[R.id]===void 0)continue;const X=B[R.id];for(const W in X)v(X[W].object),delete X[W];delete B[R.id]}}function L(){T(),f=!0,u!==l&&(u=l,_(u.object))}function T(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:L,resetDefaultState:T,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:k,initAttributes:M,enableAttribute:S,disableUnusedAttributes:z}}function pM(i,t,e,n){const r=n.isWebGL2;let s;function o(u){s=u}function a(u,f){i.drawArrays(s,u,f),e.update(f,s,1)}function l(u,f,d){if(d===0)return;let p,_;if(r)p=i,_="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[_](s,u,f,d),e.update(f,s,d)}this.setMode=o,this.render=a,this.renderInstances=l}function mM(i,t,e){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const G=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(G.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(G){if(G==="highp"){if(i.getShaderPrecisionFormat(35633,36338).precision>0&&i.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";G="mediump"}return G==="mediump"&&i.getShaderPrecisionFormat(35633,36337).precision>0&&i.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&i instanceof WebGL2RenderingContext;let a=e.precision!==void 0?e.precision:"highp";const l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const u=o||t.has("WEBGL_draw_buffers"),f=e.logarithmicDepthBuffer===!0,d=i.getParameter(34930),p=i.getParameter(35660),_=i.getParameter(3379),v=i.getParameter(34076),h=i.getParameter(34921),m=i.getParameter(36347),y=i.getParameter(36348),E=i.getParameter(36349),M=p>0,S=o||t.has("OES_texture_float"),C=M&&S,z=o?i.getParameter(36183):0;return{isWebGL2:o,drawBuffers:u,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:v,maxAttributes:h,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:E,vertexTextures:M,floatFragmentTextures:S,floatVertexTextures:C,maxSamples:z}}function gM(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new gr,a=new rn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const _=d.length!==0||p||n!==0||r;return r=p,n=d.length,_},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,p){e=f(d,p,0)},this.setState=function(d,p,_){const v=d.clippingPlanes,h=d.clipIntersection,m=d.clipShadows,y=i.get(d);if(!r||v===null||v.length===0||s&&!m)s?f(null):u();else{const E=s?0:n,M=E*4;let S=y.clippingState||null;l.value=S,S=f(v,p,M,_);for(let C=0;C!==M;++C)S[C]=e[C];y.clippingState=S,this.numIntersection=h?this.numPlanes:0,this.numPlanes+=E}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,p,_,v){const h=d!==null?d.length:0;let m=null;if(h!==0){if(m=l.value,v!==!0||m===null){const y=_+h*4,E=p.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<y)&&(m=new Float32Array(y));for(let M=0,S=_;M!==h;++M,S+=4)o.copy(d[M]).applyMatrix4(E,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=h,t.numIntersection=0,m}}function _M(i){let t=new WeakMap;function e(o,a){return a===Tc?o.mapping=ys:a===Ec&&(o.mapping=bs),o}function n(o){if(o&&o.isTexture&&o.isRenderTargetTexture===!1){const a=o.mapping;if(a===Tc||a===Ec)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const u=new Ly(l.height/2);return u.fromEquirectangularTexture(i,o),t.set(o,u),o.addEventListener("dispose",r),e(u.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class vM extends nm{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const cs=4,ed=[.125,.215,.35,.446,.526,.582],xr=20,jl=new vM,nd=new te;let $l=null;const _r=(1+Math.sqrt(5))/2,ns=1/_r,id=[new nt(1,1,1),new nt(-1,1,1),new nt(1,1,-1),new nt(-1,1,-1),new nt(0,_r,ns),new nt(0,_r,-ns),new nt(ns,0,_r),new nt(-ns,0,_r),new nt(_r,ns,0),new nt(-_r,ns,0)];class rd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100){$l=this._renderer.getRenderTarget(),this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($l),t.scissorTest=!1,ha(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ys||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$l=this._renderer.getRenderTarget();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Wn,minFilter:Wn,generateMipmaps:!1,type:po,format:ei,encoding:Ur,depthBuffer:!1},r=sd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sd(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xM(s)),this._blurMaterial=yM(s,t,e)}return r}_compileMaterial(t){const e=new Ei(this._lodPlanes[0],t);this._renderer.compile(e,jl)}_sceneToCubeUV(t,e,n,r){const a=new Vn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(nd),f.toneMapping=Ai,f.autoClear=!1;const _=new vu({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1}),v=new Ei(new Ro,_);let h=!1;const m=t.background;m?m.isColor&&(_.color.copy(m),t.background=null,h=!0):(_.color.copy(nd),h=!0);for(let y=0;y<6;y++){const E=y%3;E===0?(a.up.set(0,l[y],0),a.lookAt(u[y],0,0)):E===1?(a.up.set(0,0,l[y]),a.lookAt(0,u[y],0)):(a.up.set(0,l[y],0),a.lookAt(0,0,u[y]));const M=this._cubeSize;ha(r,E*M,y>2?M:0,M,M),f.setRenderTarget(r),h&&f.render(v,a),f.render(t,a)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=p,f.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===ys||t.mapping===bs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ad()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=od());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ei(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;ha(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,jl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=id[(r-1)%id.length];this._blur(t,r-1,r,s,o)}e.autoClear=n}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const l=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,d=new Ei(this._lodPlanes[r],u),p=u.uniforms,_=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*_):2*Math.PI/(2*xr-1),h=s/v,m=isFinite(s)?1+Math.floor(f*h):xr;m>xr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xr}`);const y=[];let E=0;for(let G=0;G<xr;++G){const w=G/h,P=Math.exp(-w*w/2);y.push(P),G===0?E+=P:G<m&&(E+=2*P)}for(let G=0;G<y.length;G++)y[G]=y[G]/E;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=y,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:M}=this;p.dTheta.value=v,p.mipInt.value=M-n;const S=this._sizeLods[r],C=3*S*(r>M-cs?r-M+cs:0),z=4*(this._cubeSize-S);ha(e,C,z,3*S,2*S),l.setRenderTarget(e),l.render(d,jl)}}function xM(i){const t=[],e=[],n=[];let r=i;const s=i-cs+1+ed.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let l=1/a;o>i-cs?l=ed[o-i+cs-1]:o===0&&(l=0),n.push(l);const u=1/(a-2),f=-u,d=1+u,p=[f,f,d,f,d,d,f,f,d,d,f,d],_=6,v=6,h=3,m=2,y=1,E=new Float32Array(h*v*_),M=new Float32Array(m*v*_),S=new Float32Array(y*v*_);for(let z=0;z<_;z++){const G=z%3*2/3-1,w=z>2?0:-1,P=[G,w,0,G+2/3,w,0,G+2/3,w+1,0,G,w,0,G+2/3,w+1,0,G,w+1,0];E.set(P,h*v*z),M.set(p,m*v*z);const A=[z,z,z,z,z,z];S.set(A,y*v*z)}const C=new Ri;C.setAttribute("position",new di(E,h)),C.setAttribute("uv",new di(M,m)),C.setAttribute("faceIndex",new di(S,y)),t.push(C),r>cs&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function sd(i,t,e){const n=new zr(i,t,e);return n.texture.mapping=$a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ha(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function yM(i,t,e){const n=new Float32Array(xr),r=new nt(0,1,0);return new kr({name:"SphericalGaussianBlur",defines:{n:xr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:xu(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function od(){return new kr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xu(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function ad(){return new kr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function xu(){return`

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
	`}function bM(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,u=l===Tc||l===Ec,f=l===ys||l===bs;if(u||f)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=t.get(a);return e===null&&(e=new rd(i)),d=u?e.fromEquirectangular(a,d):e.fromCubemap(a,d),t.set(a,d),d.texture}else{if(t.has(a))return t.get(a).texture;{const d=a.image;if(u&&d&&d.height>0||f&&d&&r(d)){e===null&&(e=new rd(i));const p=u?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,p),a.addEventListener("dispose",s),p.texture}else return null}}}return a}function r(a){let l=0;const u=6;for(let f=0;f<u;f++)a[f]!==void 0&&l++;return l===u}function s(a){const l=a.target;l.removeEventListener("dispose",s);const u=t.get(l);u!==void 0&&(t.delete(l),u.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function SM(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?e("EXT_color_buffer_float"):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const r=e(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function MM(i,t,e,n){const r={},s=new WeakMap;function o(d){const p=d.target;p.index!==null&&t.remove(p.index);for(const v in p.attributes)t.remove(p.attributes[v]);p.removeEventListener("dispose",o),delete r[p.id];const _=s.get(p);_&&(t.remove(_),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(d,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,e.memory.geometries++),p}function l(d){const p=d.attributes;for(const v in p)t.update(p[v],34962);const _=d.morphAttributes;for(const v in _){const h=_[v];for(let m=0,y=h.length;m<y;m++)t.update(h[m],34962)}}function u(d){const p=[],_=d.index,v=d.attributes.position;let h=0;if(_!==null){const E=_.array;h=_.version;for(let M=0,S=E.length;M<S;M+=3){const C=E[M+0],z=E[M+1],G=E[M+2];p.push(C,z,z,G,G,C)}}else{const E=v.array;h=v.version;for(let M=0,S=E.length/3-1;M<S;M+=3){const C=M+0,z=M+1,G=M+2;p.push(C,z,z,G,G,C)}}const m=new(qp(p)?tm:Qp)(p,1);m.version=h;const y=s.get(d);y&&t.remove(y),s.set(d,m)}function f(d){const p=s.get(d);if(p){const _=d.index;_!==null&&p.version<_.version&&u(d)}else u(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:f}}function wM(i,t,e,n){const r=n.isWebGL2;let s;function o(p){s=p}let a,l;function u(p){a=p.type,l=p.bytesPerElement}function f(p,_){i.drawElements(s,_,a,p*l),e.update(_,s,1)}function d(p,_,v){if(v===0)return;let h,m;if(r)h=i,m="drawElementsInstanced";else if(h=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",h===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}h[m](s,_,a,p*l,v),e.update(_,s,v)}this.setMode=o,this.setIndex=u,this.render=f,this.renderInstances=d}function TM(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case 4:e.triangles+=a*(s/3);break;case 1:e.lines+=a*(s/2);break;case 3:e.lines+=a*(s-1);break;case 2:e.lines+=a*s;break;case 0:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.frame++,e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function EM(i,t){return i[0]-t[0]}function AM(i,t){return Math.abs(t[1])-Math.abs(i[1])}function CM(i,t,e){const n={},r=new Float32Array(8),s=new WeakMap,o=new We,a=[];for(let u=0;u<8;u++)a[u]=[u,0];function l(u,f,d){const p=u.morphTargetInfluences;if(t.isWebGL2===!0){const v=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,h=v!==void 0?v.length:0;let m=s.get(f);if(m===void 0||m.count!==h){let H=function(){T.dispose(),s.delete(f),f.removeEventListener("dispose",H)};var _=H;m!==void 0&&m.texture.dispose();const M=f.morphAttributes.position!==void 0,S=f.morphAttributes.normal!==void 0,C=f.morphAttributes.color!==void 0,z=f.morphAttributes.position||[],G=f.morphAttributes.normal||[],w=f.morphAttributes.color||[];let P=0;M===!0&&(P=1),S===!0&&(P=2),C===!0&&(P=3);let A=f.attributes.position.count*P,k=1;A>t.maxTextureSize&&(k=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const L=new Float32Array(A*k*4*h),T=new Kp(L,A,k,h);T.type=br,T.needsUpdate=!0;const R=P*4;for(let B=0;B<h;B++){const X=z[B],W=G[B],Z=w[B],J=A*k*4*B;for(let ut=0;ut<X.count;ut++){const j=ut*R;M===!0&&(o.fromBufferAttribute(X,ut),L[J+j+0]=o.x,L[J+j+1]=o.y,L[J+j+2]=o.z,L[J+j+3]=0),S===!0&&(o.fromBufferAttribute(W,ut),L[J+j+4]=o.x,L[J+j+5]=o.y,L[J+j+6]=o.z,L[J+j+7]=0),C===!0&&(o.fromBufferAttribute(Z,ut),L[J+j+8]=o.x,L[J+j+9]=o.y,L[J+j+10]=o.z,L[J+j+11]=Z.itemSize===4?o.w:1)}}m={count:h,texture:T,size:new he(A,k)},s.set(f,m),f.addEventListener("dispose",H)}let y=0;for(let M=0;M<p.length;M++)y+=p[M];const E=f.morphTargetsRelative?1:1-y;d.getUniforms().setValue(i,"morphTargetBaseInfluence",E),d.getUniforms().setValue(i,"morphTargetInfluences",p),d.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),d.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}else{const v=p===void 0?0:p.length;let h=n[f.id];if(h===void 0||h.length!==v){h=[];for(let S=0;S<v;S++)h[S]=[S,0];n[f.id]=h}for(let S=0;S<v;S++){const C=h[S];C[0]=S,C[1]=p[S]}h.sort(AM);for(let S=0;S<8;S++)S<v&&h[S][1]?(a[S][0]=h[S][0],a[S][1]=h[S][1]):(a[S][0]=Number.MAX_SAFE_INTEGER,a[S][1]=0);a.sort(EM);const m=f.morphAttributes.position,y=f.morphAttributes.normal;let E=0;for(let S=0;S<8;S++){const C=a[S],z=C[0],G=C[1];z!==Number.MAX_SAFE_INTEGER&&G?(m&&f.getAttribute("morphTarget"+S)!==m[z]&&f.setAttribute("morphTarget"+S,m[z]),y&&f.getAttribute("morphNormal"+S)!==y[z]&&f.setAttribute("morphNormal"+S,y[z]),r[S]=G,E+=G):(m&&f.hasAttribute("morphTarget"+S)===!0&&f.deleteAttribute("morphTarget"+S),y&&f.hasAttribute("morphNormal"+S)===!0&&f.deleteAttribute("morphNormal"+S),r[S]=0)}const M=f.morphTargetsRelative?1:1-E;d.getUniforms().setValue(i,"morphTargetBaseInfluence",M),d.getUniforms().setValue(i,"morphTargetInfluences",r)}}return{update:l}}function PM(i,t,e,n){let r=new WeakMap;function s(l){const u=n.render.frame,f=l.geometry,d=t.get(l,f);return r.get(d)!==u&&(t.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),e.update(l.instanceMatrix,34962),l.instanceColor!==null&&e.update(l.instanceColor,34962)),d}function o(){r=new WeakMap}function a(l){const u=l.target;u.removeEventListener("dispose",a),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:s,dispose:o}}const om=new hn,am=new Kp,lm=new py,cm=new im,ld=[],cd=[],ud=new Float32Array(16),fd=new Float32Array(9),hd=new Float32Array(4);function Fs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=ld[r];if(s===void 0&&(s=new Float32Array(r),ld[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Za(i,t){let e=cd[t];e===void 0&&(e=new Int32Array(t),cd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function LM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function DM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function RM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function IM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function OM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Re(e,n))return;hd.set(n),i.uniformMatrix2fv(this.addr,!1,hd),Ie(e,n)}}function FM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Re(e,n))return;fd.set(n),i.uniformMatrix3fv(this.addr,!1,fd),Ie(e,n)}}function NM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Re(e,n))return;ud.set(n),i.uniformMatrix4fv(this.addr,!1,ud),Ie(e,n)}}function UM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function zM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function kM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function BM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function GM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function HM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function WM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function VM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function jM(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2D(t||om,r)}function $M(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||lm,r)}function XM(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||cm,r)}function qM(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||am,r)}function YM(i){switch(i){case 5126:return LM;case 35664:return DM;case 35665:return RM;case 35666:return IM;case 35674:return OM;case 35675:return FM;case 35676:return NM;case 5124:case 35670:return UM;case 35667:case 35671:return zM;case 35668:case 35672:return kM;case 35669:case 35673:return BM;case 5125:return GM;case 36294:return HM;case 36295:return WM;case 36296:return VM;case 35678:case 36198:case 36298:case 36306:case 35682:return jM;case 35679:case 36299:case 36307:return $M;case 35680:case 36300:case 36308:case 36293:return XM;case 36289:case 36303:case 36311:case 36292:return qM}}function ZM(i,t){i.uniform1fv(this.addr,t)}function KM(i,t){const e=Fs(t,this.size,2);i.uniform2fv(this.addr,e)}function JM(i,t){const e=Fs(t,this.size,3);i.uniform3fv(this.addr,e)}function QM(i,t){const e=Fs(t,this.size,4);i.uniform4fv(this.addr,e)}function tw(i,t){const e=Fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ew(i,t){const e=Fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function nw(i,t){const e=Fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function iw(i,t){i.uniform1iv(this.addr,t)}function rw(i,t){i.uniform2iv(this.addr,t)}function sw(i,t){i.uniform3iv(this.addr,t)}function ow(i,t){i.uniform4iv(this.addr,t)}function aw(i,t){i.uniform1uiv(this.addr,t)}function lw(i,t){i.uniform2uiv(this.addr,t)}function cw(i,t){i.uniform3uiv(this.addr,t)}function uw(i,t){i.uniform4uiv(this.addr,t)}function fw(i,t,e){const n=this.cache,r=t.length,s=Za(e,r);Re(n,s)||(i.uniform1iv(this.addr,s),Ie(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||om,s[o])}function hw(i,t,e){const n=this.cache,r=t.length,s=Za(e,r);Re(n,s)||(i.uniform1iv(this.addr,s),Ie(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||lm,s[o])}function dw(i,t,e){const n=this.cache,r=t.length,s=Za(e,r);Re(n,s)||(i.uniform1iv(this.addr,s),Ie(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||cm,s[o])}function pw(i,t,e){const n=this.cache,r=t.length,s=Za(e,r);Re(n,s)||(i.uniform1iv(this.addr,s),Ie(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||am,s[o])}function mw(i){switch(i){case 5126:return ZM;case 35664:return KM;case 35665:return JM;case 35666:return QM;case 35674:return tw;case 35675:return ew;case 35676:return nw;case 5124:case 35670:return iw;case 35667:case 35671:return rw;case 35668:case 35672:return sw;case 35669:case 35673:return ow;case 5125:return aw;case 36294:return lw;case 36295:return cw;case 36296:return uw;case 35678:case 36198:case 36298:case 36306:case 35682:return fw;case 35679:case 36299:case 36307:return hw;case 35680:case 36300:case 36308:case 36293:return dw;case 36289:case 36303:case 36311:case 36292:return pw}}class gw{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.setValue=YM(e.type)}}class _w{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.size=e.size,this.setValue=mw(e.type)}}class vw{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const Xl=/(\w+)(\])?(\[|\.)?/g;function dd(i,t){i.seq.push(t),i.map[t.id]=t}function xw(i,t,e){const n=i.name,r=n.length;for(Xl.lastIndex=0;;){const s=Xl.exec(n),o=Xl.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){dd(e,u===void 0?new gw(a,i,t):new _w(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new vw(a),dd(e,d)),e=d}}}class Sa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,35718);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);xw(s,o,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function pd(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}let yw=0;function bw(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Sw(i){switch(i){case Ur:return["Linear","( value )"];case me:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",i),["Linear","( value )"]}}function md(i,t,e){const n=i.getShaderParameter(t,35713),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+bw(i.getShaderSource(t),o)}else return r}function Mw(i,t){const e=Sw(t);return"vec4 "+i+"( vec4 value ) { return LinearTo"+e[0]+e[1]+"; }"}function ww(i,t){let e;switch(t){case Ix:e="Linear";break;case Ox:e="Reinhard";break;case Fx:e="OptimizedCineon";break;case Nx:e="ACESFilmic";break;case Ux:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Tw(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.tangentSpaceNormalMap||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Qs).join(`
`)}function Ew(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Aw(i,t){const e={},n=i.getProgramParameter(t,35721);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===35674&&(a=2),s.type===35675&&(a=3),s.type===35676&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Qs(i){return i!==""}function gd(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _d(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Cw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(i){return i.replace(Cw,Pw)}function Pw(i,t){const e=Wt[t];if(e===void 0)throw new Error("Can not resolve #include <"+t+">");return Lc(e)}const Lw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vd(i){return i.replace(Lw,Dw)}function Dw(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function xd(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Rw(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gp?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===fx?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Js&&(t="SHADOWMAP_TYPE_VSM"),t}function Iw(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ys:case bs:t="ENVMAP_TYPE_CUBE";break;case $a:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ow(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case bs:t="ENVMAP_MODE_REFRACTION";break}return t}function Fw(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vp:t="ENVMAP_BLENDING_MULTIPLY";break;case Dx:t="ENVMAP_BLENDING_MIX";break;case Rx:t="ENVMAP_BLENDING_ADD";break}return t}function Nw(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Uw(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Rw(e),u=Iw(e),f=Ow(e),d=Fw(e),p=Nw(e),_=e.isWebGL2?"":Tw(e),v=Ew(s),h=r.createProgram();let m,y,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=[v].filter(Qs).join(`
`),m.length>0&&(m+=`
`),y=[_,v].filter(Qs).join(`
`),y.length>0&&(y+=`
`)):(m=[xd(e),"#define SHADER_NAME "+e.shaderName,v,e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.supportsVertexTextures?"#define VERTEX_TEXTURES":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMap&&e.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",e.normalMap&&e.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.displacementMap&&e.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",e.specularColorMap?"#define USE_SPECULARCOLORMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEENCOLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",e.vertexTangents?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUvs?"#define USE_UV":"",e.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),y=[_,xd(e),"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMap&&e.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",e.normalMap&&e.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",e.specularColorMap?"#define USE_SPECULARCOLORMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEENCOLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.vertexTangents?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUvs?"#define USE_UV":"",e.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Ai?ww("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.encodings_pars_fragment,Mw("linearToOutputTexel",e.outputEncoding),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qs).join(`
`)),o=Lc(o),o=gd(o,e),o=_d(o,e),a=Lc(a),a=gd(a,e),a=_d(a,e),o=vd(o),a=vd(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["#define varying in",e.glslVersion===Gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const M=E+m+o,S=E+y+a,C=pd(r,35633,M),z=pd(r,35632,S);if(r.attachShader(h,C),r.attachShader(h,z),e.index0AttributeName!==void 0?r.bindAttribLocation(h,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(h,0,"position"),r.linkProgram(h),i.debug.checkShaderErrors){const P=r.getProgramInfoLog(h).trim(),A=r.getShaderInfoLog(C).trim(),k=r.getShaderInfoLog(z).trim();let L=!0,T=!0;if(r.getProgramParameter(h,35714)===!1){L=!1;const R=md(r,C,"vertex"),H=md(r,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(h,35715)+`

Program Info Log: `+P+`
`+R+`
`+H)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(A===""||k==="")&&(T=!1);T&&(this.diagnostics={runnable:L,programLog:P,vertexShader:{log:A,prefix:m},fragmentShader:{log:k,prefix:y}})}r.deleteShader(C),r.deleteShader(z);let G;this.getUniforms=function(){return G===void 0&&(G=new Sa(r,h)),G};let w;return this.getAttributes=function(){return w===void 0&&(w=Aw(r,h)),w},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(h),this.program=void 0},this.name=e.shaderName,this.id=yw++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=C,this.fragmentShader=z,this}let zw=0;class kw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Bw(t),e.set(t,n)),n}}class Bw{constructor(t){this.id=zw++,this.code=t,this.usedTimes=0}}function Gw(i,t,e,n,r,s,o){const a=new _u,l=new kw,u=[],f=r.isWebGL2,d=r.logarithmicDepthBuffer,p=r.vertexTextures;let _=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(w,P,A,k,L){const T=k.fog,R=L.geometry,H=w.isMeshStandardMaterial?k.environment:null,B=(w.isMeshStandardMaterial?e:t).get(w.envMap||H),X=B&&B.mapping===$a?B.image.height:null,W=v[w.type];w.precision!==null&&(_=r.getMaxPrecision(w.precision),_!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",_,"instead."));const Z=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,J=Z!==void 0?Z.length:0;let ut=0;R.morphAttributes.position!==void 0&&(ut=1),R.morphAttributes.normal!==void 0&&(ut=2),R.morphAttributes.color!==void 0&&(ut=3);let j,rt,lt,q;if(W){const kt=li[W];j=kt.vertexShader,rt=kt.fragmentShader}else j=w.vertexShader,rt=w.fragmentShader,l.update(w),lt=l.getVertexShaderID(w),q=l.getFragmentShaderID(w);const vt=i.getRenderTarget(),xt=w.alphaTest>0,bt=w.clearcoat>0,Mt=w.iridescence>0;return{isWebGL2:f,shaderID:W,shaderName:w.type,vertexShader:j,fragmentShader:rt,defines:w.defines,customVertexShaderID:lt,customFragmentShaderID:q,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:_,instancing:L.isInstancedMesh===!0,instancingColor:L.isInstancedMesh===!0&&L.instanceColor!==null,supportsVertexTextures:p,outputEncoding:vt===null?i.outputEncoding:vt.isXRRenderTarget===!0?vt.texture.encoding:Ur,map:!!w.map,matcap:!!w.matcap,envMap:!!B,envMapMode:B&&B.mapping,envMapCubeUVHeight:X,lightMap:!!w.lightMap,aoMap:!!w.aoMap,emissiveMap:!!w.emissiveMap,bumpMap:!!w.bumpMap,normalMap:!!w.normalMap,objectSpaceNormalMap:w.normalMapType===iy,tangentSpaceNormalMap:w.normalMapType===ny,decodeVideoTexture:!!w.map&&w.map.isVideoTexture===!0&&w.map.encoding===me,clearcoat:bt,clearcoatMap:bt&&!!w.clearcoatMap,clearcoatRoughnessMap:bt&&!!w.clearcoatRoughnessMap,clearcoatNormalMap:bt&&!!w.clearcoatNormalMap,iridescence:Mt,iridescenceMap:Mt&&!!w.iridescenceMap,iridescenceThicknessMap:Mt&&!!w.iridescenceThicknessMap,displacementMap:!!w.displacementMap,roughnessMap:!!w.roughnessMap,metalnessMap:!!w.metalnessMap,specularMap:!!w.specularMap,specularIntensityMap:!!w.specularIntensityMap,specularColorMap:!!w.specularColorMap,opaque:w.transparent===!1&&w.blending===ps,alphaMap:!!w.alphaMap,alphaTest:xt,gradientMap:!!w.gradientMap,sheen:w.sheen>0,sheenColorMap:!!w.sheenColorMap,sheenRoughnessMap:!!w.sheenRoughnessMap,transmission:w.transmission>0,transmissionMap:!!w.transmissionMap,thicknessMap:!!w.thicknessMap,combine:w.combine,vertexTangents:!!w.normalMap&&!!R.attributes.tangent,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,vertexUvs:!!w.map||!!w.bumpMap||!!w.normalMap||!!w.specularMap||!!w.alphaMap||!!w.emissiveMap||!!w.roughnessMap||!!w.metalnessMap||!!w.clearcoatMap||!!w.clearcoatRoughnessMap||!!w.clearcoatNormalMap||!!w.iridescenceMap||!!w.iridescenceThicknessMap||!!w.displacementMap||!!w.transmissionMap||!!w.thicknessMap||!!w.specularIntensityMap||!!w.specularColorMap||!!w.sheenColorMap||!!w.sheenRoughnessMap,uvsVertexOnly:!(w.map||w.bumpMap||w.normalMap||w.specularMap||w.alphaMap||w.emissiveMap||w.roughnessMap||w.metalnessMap||w.clearcoatNormalMap||w.iridescenceMap||w.iridescenceThicknessMap||w.transmission>0||w.transmissionMap||w.thicknessMap||w.specularIntensityMap||w.specularColorMap||w.sheen>0||w.sheenColorMap||w.sheenRoughnessMap)&&!!w.displacementMap,fog:!!T,useFog:w.fog===!0,fogExp2:T&&T.isFogExp2,flatShading:!!w.flatShading,sizeAttenuation:w.sizeAttenuation,logarithmicDepthBuffer:d,skinning:L.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ut,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:w.toneMapped?i.toneMapping:Ai,useLegacyLights:i.useLegacyLights,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ti,flipSided:w.side===Ln,useDepthPacking:!!w.depthPacking,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:w.extensions&&w.extensions.derivatives,extensionFragDepth:w.extensions&&w.extensions.fragDepth,extensionDrawBuffers:w.extensions&&w.extensions.drawBuffers,extensionShaderTextureLOD:w.extensions&&w.extensions.shaderTextureLOD,rendererExtensionFragDepth:f||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||n.has("EXT_shader_texture_lod"),customProgramCacheKey:w.customProgramCacheKey()}}function m(w){const P=[];if(w.shaderID?P.push(w.shaderID):(P.push(w.customVertexShaderID),P.push(w.customFragmentShaderID)),w.defines!==void 0)for(const A in w.defines)P.push(A),P.push(w.defines[A]);return w.isRawShaderMaterial===!1&&(y(P,w),E(P,w),P.push(i.outputEncoding)),P.push(w.customProgramCacheKey),P.join()}function y(w,P){w.push(P.precision),w.push(P.outputEncoding),w.push(P.envMapMode),w.push(P.envMapCubeUVHeight),w.push(P.combine),w.push(P.vertexUvs),w.push(P.fogExp2),w.push(P.sizeAttenuation),w.push(P.morphTargetsCount),w.push(P.morphAttributeCount),w.push(P.numDirLights),w.push(P.numPointLights),w.push(P.numSpotLights),w.push(P.numSpotLightMaps),w.push(P.numHemiLights),w.push(P.numRectAreaLights),w.push(P.numDirLightShadows),w.push(P.numPointLightShadows),w.push(P.numSpotLightShadows),w.push(P.numSpotLightShadowsWithMaps),w.push(P.shadowMapType),w.push(P.toneMapping),w.push(P.numClippingPlanes),w.push(P.numClipIntersection),w.push(P.depthPacking)}function E(w,P){a.disableAll(),P.isWebGL2&&a.enable(0),P.supportsVertexTextures&&a.enable(1),P.instancing&&a.enable(2),P.instancingColor&&a.enable(3),P.map&&a.enable(4),P.matcap&&a.enable(5),P.envMap&&a.enable(6),P.lightMap&&a.enable(7),P.aoMap&&a.enable(8),P.emissiveMap&&a.enable(9),P.bumpMap&&a.enable(10),P.normalMap&&a.enable(11),P.objectSpaceNormalMap&&a.enable(12),P.tangentSpaceNormalMap&&a.enable(13),P.clearcoat&&a.enable(14),P.clearcoatMap&&a.enable(15),P.clearcoatRoughnessMap&&a.enable(16),P.clearcoatNormalMap&&a.enable(17),P.iridescence&&a.enable(18),P.iridescenceMap&&a.enable(19),P.iridescenceThicknessMap&&a.enable(20),P.displacementMap&&a.enable(21),P.specularMap&&a.enable(22),P.roughnessMap&&a.enable(23),P.metalnessMap&&a.enable(24),P.gradientMap&&a.enable(25),P.alphaMap&&a.enable(26),P.alphaTest&&a.enable(27),P.vertexColors&&a.enable(28),P.vertexAlphas&&a.enable(29),P.vertexUvs&&a.enable(30),P.vertexTangents&&a.enable(31),P.uvsVertexOnly&&a.enable(32),w.push(a.mask),a.disableAll(),P.fog&&a.enable(0),P.useFog&&a.enable(1),P.flatShading&&a.enable(2),P.logarithmicDepthBuffer&&a.enable(3),P.skinning&&a.enable(4),P.morphTargets&&a.enable(5),P.morphNormals&&a.enable(6),P.morphColors&&a.enable(7),P.premultipliedAlpha&&a.enable(8),P.shadowMapEnabled&&a.enable(9),P.useLegacyLights&&a.enable(10),P.doubleSided&&a.enable(11),P.flipSided&&a.enable(12),P.useDepthPacking&&a.enable(13),P.dithering&&a.enable(14),P.specularIntensityMap&&a.enable(15),P.specularColorMap&&a.enable(16),P.transmission&&a.enable(17),P.transmissionMap&&a.enable(18),P.thicknessMap&&a.enable(19),P.sheen&&a.enable(20),P.sheenColorMap&&a.enable(21),P.sheenRoughnessMap&&a.enable(22),P.decodeVideoTexture&&a.enable(23),P.opaque&&a.enable(24),w.push(a.mask)}function M(w){const P=v[w.type];let A;if(P){const k=li[P];A=Ey.clone(k.uniforms)}else A=w.uniforms;return A}function S(w,P){let A;for(let k=0,L=u.length;k<L;k++){const T=u[k];if(T.cacheKey===P){A=T,++A.usedTimes;break}}return A===void 0&&(A=new Uw(i,P,w,s),u.push(A)),A}function C(w){if(--w.usedTimes===0){const P=u.indexOf(w);u[P]=u[u.length-1],u.pop(),w.destroy()}}function z(w){l.remove(w)}function G(){l.dispose()}return{getParameters:h,getProgramCacheKey:m,getUniforms:M,acquireProgram:S,releaseProgram:C,releaseShaderCache:z,programs:u,dispose:G}}function Hw(){let i=new WeakMap;function t(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function e(s){i.delete(s)}function n(s,o,a){i.get(s)[o]=a}function r(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:r}}function Ww(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function yd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function bd(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(d,p,_,v,h,m){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:p,material:_,groupOrder:v,renderOrder:d.renderOrder,z:h,group:m},i[t]=y):(y.id=d.id,y.object=d,y.geometry=p,y.material=_,y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=h,y.group=m),t++,y}function a(d,p,_,v,h,m){const y=o(d,p,_,v,h,m);_.transmission>0?n.push(y):_.transparent===!0?r.push(y):e.push(y)}function l(d,p,_,v,h,m){const y=o(d,p,_,v,h,m);_.transmission>0?n.unshift(y):_.transparent===!0?r.unshift(y):e.unshift(y)}function u(d,p){e.length>1&&e.sort(d||Ww),n.length>1&&n.sort(p||yd),r.length>1&&r.sort(p||yd)}function f(){for(let d=t,p=i.length;d<p;d++){const _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:f,sort:u}}function Vw(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new bd,i.set(n,[o])):r>=s.length?(o=new bd,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function jw(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new nt,color:new te};break;case"SpotLight":e={position:new nt,direction:new nt,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return i[t.id]=e,e}}}function $w(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Xw=0;function qw(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Yw(i,t){const e=new jw,n=$w(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let f=0;f<9;f++)r.probe.push(new nt);const s=new nt,o=new ze,a=new ze;function l(f,d){let p=0,_=0,v=0;for(let k=0;k<9;k++)r.probe[k].set(0,0,0);let h=0,m=0,y=0,E=0,M=0,S=0,C=0,z=0,G=0,w=0;f.sort(qw);const P=d===!0?Math.PI:1;for(let k=0,L=f.length;k<L;k++){const T=f[k],R=T.color,H=T.intensity,B=T.distance,X=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)p+=R.r*H*P,_+=R.g*H*P,v+=R.b*H*P;else if(T.isLightProbe)for(let W=0;W<9;W++)r.probe[W].addScaledVector(T.sh.coefficients[W],H);else if(T.isDirectionalLight){const W=e.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity*P),T.castShadow){const Z=T.shadow,J=n.get(T);J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize=Z.mapSize,r.directionalShadow[h]=J,r.directionalShadowMap[h]=X,r.directionalShadowMatrix[h]=T.shadow.matrix,S++}r.directional[h]=W,h++}else if(T.isSpotLight){const W=e.get(T);W.position.setFromMatrixPosition(T.matrixWorld),W.color.copy(R).multiplyScalar(H*P),W.distance=B,W.coneCos=Math.cos(T.angle),W.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),W.decay=T.decay,r.spot[y]=W;const Z=T.shadow;if(T.map&&(r.spotLightMap[G]=T.map,G++,Z.updateMatrices(T),T.castShadow&&w++),r.spotLightMatrix[y]=Z.matrix,T.castShadow){const J=n.get(T);J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize=Z.mapSize,r.spotShadow[y]=J,r.spotShadowMap[y]=X,z++}y++}else if(T.isRectAreaLight){const W=e.get(T);W.color.copy(R).multiplyScalar(H),W.halfWidth.set(T.width*.5,0,0),W.halfHeight.set(0,T.height*.5,0),r.rectArea[E]=W,E++}else if(T.isPointLight){const W=e.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity*P),W.distance=T.distance,W.decay=T.decay,T.castShadow){const Z=T.shadow,J=n.get(T);J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize=Z.mapSize,J.shadowCameraNear=Z.camera.near,J.shadowCameraFar=Z.camera.far,r.pointShadow[m]=J,r.pointShadowMap[m]=X,r.pointShadowMatrix[m]=T.shadow.matrix,C++}r.point[m]=W,m++}else if(T.isHemisphereLight){const W=e.get(T);W.skyColor.copy(T.color).multiplyScalar(H*P),W.groundColor.copy(T.groundColor).multiplyScalar(H*P),r.hemi[M]=W,M++}}E>0&&(t.isWebGL2||i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=mt.LTC_FLOAT_1,r.rectAreaLTC2=mt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=mt.LTC_HALF_1,r.rectAreaLTC2=mt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=p,r.ambient[1]=_,r.ambient[2]=v;const A=r.hash;(A.directionalLength!==h||A.pointLength!==m||A.spotLength!==y||A.rectAreaLength!==E||A.hemiLength!==M||A.numDirectionalShadows!==S||A.numPointShadows!==C||A.numSpotShadows!==z||A.numSpotMaps!==G)&&(r.directional.length=h,r.spot.length=y,r.rectArea.length=E,r.point.length=m,r.hemi.length=M,r.directionalShadow.length=S,r.directionalShadowMap.length=S,r.pointShadow.length=C,r.pointShadowMap.length=C,r.spotShadow.length=z,r.spotShadowMap.length=z,r.directionalShadowMatrix.length=S,r.pointShadowMatrix.length=C,r.spotLightMatrix.length=z+G-w,r.spotLightMap.length=G,r.numSpotLightShadowsWithMaps=w,A.directionalLength=h,A.pointLength=m,A.spotLength=y,A.rectAreaLength=E,A.hemiLength=M,A.numDirectionalShadows=S,A.numPointShadows=C,A.numSpotShadows=z,A.numSpotMaps=G,r.version=Xw++)}function u(f,d){let p=0,_=0,v=0,h=0,m=0;const y=d.matrixWorldInverse;for(let E=0,M=f.length;E<M;E++){const S=f[E];if(S.isDirectionalLight){const C=r.directional[p];C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(y),p++}else if(S.isSpotLight){const C=r.spot[v];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(y),C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(y),v++}else if(S.isRectAreaLight){const C=r.rectArea[h];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(y),a.identity(),o.copy(S.matrixWorld),o.premultiply(y),a.extractRotation(o),C.halfWidth.set(S.width*.5,0,0),C.halfHeight.set(0,S.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),h++}else if(S.isPointLight){const C=r.point[_];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(y),_++}else if(S.isHemisphereLight){const C=r.hemi[m];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(y),m++}}}return{setup:l,setupView:u,state:r}}function Sd(i,t){const e=new Yw(i,t),n=[],r=[];function s(){n.length=0,r.length=0}function o(d){n.push(d)}function a(d){r.push(d)}function l(d){e.setup(n,d)}function u(d){e.setupView(n,d)}return{init:s,state:{lightsArray:n,shadowsArray:r,lights:e},setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function Zw(i,t){let e=new WeakMap;function n(s,o=0){const a=e.get(s);let l;return a===void 0?(l=new Sd(i,t),e.set(s,[l])):o>=a.length?(l=new Sd(i,t),a.push(l)):l=a[o],l}function r(){e=new WeakMap}return{get:n,dispose:r}}class Kw extends Do{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ty,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Jw extends Do{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.referencePosition=new nt,this.nearDistance=1,this.farDistance=1e3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.referencePosition.copy(t.referencePosition),this.nearDistance=t.nearDistance,this.farDistance=t.farDistance,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Qw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function e1(i,t,e){let n=new rm;const r=new he,s=new he,o=new We,a=new Kw({depthPacking:ey}),l=new Jw,u={},f=e.maxTextureSize,d={[nr]:Ln,[Ln]:nr,[Ti]:Ti},p=new kr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:Qw,fragmentShader:t1}),_=p.clone();_.defines.HORIZONTAL_PASS=1;const v=new Ri;v.setAttribute("position",new di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const h=new Ei(v,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gp,this.render=function(S,C,z){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const G=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),A=i.state;A.setBlending(Yi),A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);for(let k=0,L=S.length;k<L;k++){const T=S[k],R=T.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",T,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;r.copy(R.mapSize);const H=R.getFrameExtents();if(r.multiply(H),s.copy(R.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/H.x),r.x=s.x*H.x,R.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/H.y),r.y=s.y*H.y,R.mapSize.y=s.y)),R.map===null){const X=this.type!==Js?{minFilter:en,magFilter:en}:{};R.map=new zr(r.x,r.y,X),R.map.texture.name=T.name+".shadowMap",R.camera.updateProjectionMatrix()}i.setRenderTarget(R.map),i.clear();const B=R.getViewportCount();for(let X=0;X<B;X++){const W=R.getViewport(X);o.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),A.viewport(o),R.updateMatrices(T,X),n=R.getFrustum(),M(C,z,R.camera,T,this.type)}R.isPointLightShadow!==!0&&this.type===Js&&y(R,z),R.needsUpdate=!1}m.needsUpdate=!1,i.setRenderTarget(G,w,P)};function y(S,C){const z=t.update(h);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,_.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new zr(r.x,r.y)),p.uniforms.shadow_pass.value=S.map.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(C,null,z,p,h,null),_.uniforms.shadow_pass.value=S.mapPass.texture,_.uniforms.resolution.value=S.mapSize,_.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(C,null,z,_,h,null)}function E(S,C,z,G,w,P){let A=null;const k=z.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(k!==void 0)A=k;else if(A=z.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const L=A.uuid,T=C.uuid;let R=u[L];R===void 0&&(R={},u[L]=R);let H=R[T];H===void 0&&(H=A.clone(),R[T]=H),A=H}return A.visible=C.visible,A.wireframe=C.wireframe,P===Js?A.side=C.shadowSide!==null?C.shadowSide:C.side:A.side=C.shadowSide!==null?C.shadowSide:d[C.side],A.alphaMap=C.alphaMap,A.alphaTest=C.alphaTest,A.map=C.map,A.clipShadows=C.clipShadows,A.clippingPlanes=C.clippingPlanes,A.clipIntersection=C.clipIntersection,A.displacementMap=C.displacementMap,A.displacementScale=C.displacementScale,A.displacementBias=C.displacementBias,A.wireframeLinewidth=C.wireframeLinewidth,A.linewidth=C.linewidth,z.isPointLight===!0&&A.isMeshDistanceMaterial===!0&&(A.referencePosition.setFromMatrixPosition(z.matrixWorld),A.nearDistance=G,A.farDistance=w),A}function M(S,C,z,G,w){if(S.visible===!1)return;if(S.layers.test(C.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===Js)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,S.matrixWorld);const k=t.update(S),L=S.material;if(Array.isArray(L)){const T=k.groups;for(let R=0,H=T.length;R<H;R++){const B=T[R],X=L[B.materialIndex];if(X&&X.visible){const W=E(S,X,G,z.near,z.far,w);i.renderBufferDirect(z,null,k,W,S,B)}}}else if(L.visible){const T=E(S,L,G,z.near,z.far,w);i.renderBufferDirect(z,null,k,T,S,null)}}const A=S.children;for(let k=0,L=A.length;k<L;k++)M(A[k],C,z,G,w)}}function n1(i,t,e){const n=e.isWebGL2;function r(){let $=!1;const it=new We;let ft=null;const yt=new We(0,0,0,0);return{setMask:function(wt){ft!==wt&&!$&&(i.colorMask(wt,wt,wt,wt),ft=wt)},setLocked:function(wt){$=wt},setClear:function(wt,ee,oe,De,xn){xn===!0&&(wt*=De,ee*=De,oe*=De),it.set(wt,ee,oe,De),yt.equals(it)===!1&&(i.clearColor(wt,ee,oe,De),yt.copy(it))},reset:function(){$=!1,ft=null,yt.set(-1,0,0,0)}}}function s(){let $=!1,it=null,ft=null,yt=null;return{setTest:function(wt){wt?xt(2929):bt(2929)},setMask:function(wt){it!==wt&&!$&&(i.depthMask(wt),it=wt)},setFunc:function(wt){if(ft!==wt){switch(wt){case wx:i.depthFunc(512);break;case Tx:i.depthFunc(519);break;case Ex:i.depthFunc(513);break;case wc:i.depthFunc(515);break;case Ax:i.depthFunc(514);break;case Cx:i.depthFunc(518);break;case Px:i.depthFunc(516);break;case Lx:i.depthFunc(517);break;default:i.depthFunc(515)}ft=wt}},setLocked:function(wt){$=wt},setClear:function(wt){yt!==wt&&(i.clearDepth(wt),yt=wt)},reset:function(){$=!1,it=null,ft=null,yt=null}}}function o(){let $=!1,it=null,ft=null,yt=null,wt=null,ee=null,oe=null,De=null,xn=null;return{setTest:function(ae){$||(ae?xt(2960):bt(2960))},setMask:function(ae){it!==ae&&!$&&(i.stencilMask(ae),it=ae)},setFunc:function(ae,Be,Un){(ft!==ae||yt!==Be||wt!==Un)&&(i.stencilFunc(ae,Be,Un),ft=ae,yt=Be,wt=Un)},setOp:function(ae,Be,Un){(ee!==ae||oe!==Be||De!==Un)&&(i.stencilOp(ae,Be,Un),ee=ae,oe=Be,De=Un)},setLocked:function(ae){$=ae},setClear:function(ae){xn!==ae&&(i.clearStencil(ae),xn=ae)},reset:function(){$=!1,it=null,ft=null,yt=null,wt=null,ee=null,oe=null,De=null,xn=null}}}const a=new r,l=new s,u=new o,f=new WeakMap,d=new WeakMap;let p={},_={},v=new WeakMap,h=[],m=null,y=!1,E=null,M=null,S=null,C=null,z=null,G=null,w=null,P=!1,A=null,k=null,L=null,T=null,R=null;const H=i.getParameter(35661);let B=!1,X=0;const W=i.getParameter(7938);W.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=X>=1):W.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=X>=2);let Z=null,J={};const ut=i.getParameter(3088),j=i.getParameter(2978),rt=new We().fromArray(ut),lt=new We().fromArray(j);function q($,it,ft){const yt=new Uint8Array(4),wt=i.createTexture();i.bindTexture($,wt),i.texParameteri($,10241,9728),i.texParameteri($,10240,9728);for(let ee=0;ee<ft;ee++)i.texImage2D(it+ee,0,6408,1,1,0,6408,5121,yt);return wt}const vt={};vt[3553]=q(3553,3553,1),vt[34067]=q(34067,34069,6),a.setClear(0,0,0,1),l.setClear(1),u.setClear(0),xt(2929),l.setFunc(wc),je(!1),Oe(fh),xt(2884),Qt(Yi);function xt($){p[$]!==!0&&(i.enable($),p[$]=!0)}function bt($){p[$]!==!1&&(i.disable($),p[$]=!1)}function Mt($,it){return _[$]!==it?(i.bindFramebuffer($,it),_[$]=it,n&&($===36009&&(_[36160]=it),$===36160&&(_[36009]=it)),!0):!1}function Rt($,it){let ft=h,yt=!1;if($)if(ft=v.get(it),ft===void 0&&(ft=[],v.set(it,ft)),$.isWebGLMultipleRenderTargets){const wt=$.texture;if(ft.length!==wt.length||ft[0]!==36064){for(let ee=0,oe=wt.length;ee<oe;ee++)ft[ee]=36064+ee;ft.length=wt.length,yt=!0}}else ft[0]!==36064&&(ft[0]=36064,yt=!0);else ft[0]!==1029&&(ft[0]=1029,yt=!0);yt&&(e.isWebGL2?i.drawBuffers(ft):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(ft))}function kt($){return m!==$?(i.useProgram($),m=$,!0):!1}const Vt={[ss]:32774,[dx]:32778,[px]:32779};if(n)Vt[ph]=32775,Vt[mh]=32776;else{const $=t.get("EXT_blend_minmax");$!==null&&(Vt[ph]=$.MIN_EXT,Vt[mh]=$.MAX_EXT)}const It={[mx]:0,[gx]:1,[_x]:768,[Hp]:770,[Mx]:776,[bx]:774,[xx]:772,[vx]:769,[Wp]:771,[Sx]:775,[yx]:773};function Qt($,it,ft,yt,wt,ee,oe,De){if($===Yi){y===!0&&(bt(3042),y=!1);return}if(y===!1&&(xt(3042),y=!0),$!==hx){if($!==E||De!==P){if((M!==ss||z!==ss)&&(i.blendEquation(32774),M=ss,z=ss),De)switch($){case ps:i.blendFuncSeparate(1,771,1,771);break;case Mc:i.blendFunc(1,1);break;case hh:i.blendFuncSeparate(0,769,0,1);break;case dh:i.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case ps:i.blendFuncSeparate(770,771,1,771);break;case Mc:i.blendFunc(770,1);break;case hh:i.blendFuncSeparate(0,769,0,1);break;case dh:i.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}S=null,C=null,G=null,w=null,E=$,P=De}return}wt=wt||it,ee=ee||ft,oe=oe||yt,(it!==M||wt!==z)&&(i.blendEquationSeparate(Vt[it],Vt[wt]),M=it,z=wt),(ft!==S||yt!==C||ee!==G||oe!==w)&&(i.blendFuncSeparate(It[ft],It[yt],It[ee],It[oe]),S=ft,C=yt,G=ee,w=oe),E=$,P=!1}function an($,it){$.side===Ti?bt(2884):xt(2884);let ft=$.side===Ln;it&&(ft=!ft),je(ft),$.blending===ps&&$.transparent===!1?Qt(Yi):Qt($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.premultipliedAlpha),l.setFunc($.depthFunc),l.setTest($.depthTest),l.setMask($.depthWrite),a.setMask($.colorWrite);const yt=$.stencilWrite;u.setTest(yt),yt&&(u.setMask($.stencilWriteMask),u.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),u.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),re($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?xt(32926):bt(32926)}function je($){A!==$&&($?i.frontFace(2304):i.frontFace(2305),A=$)}function Oe($){$!==cx?(xt(2884),$!==k&&($===fh?i.cullFace(1029):$===ux?i.cullFace(1028):i.cullFace(1032))):bt(2884),k=$}function de($){$!==L&&(B&&i.lineWidth($),L=$)}function re($,it,ft){$?(xt(32823),(T!==it||R!==ft)&&(i.polygonOffset(it,ft),T=it,R=ft)):bt(32823)}function vn($){$?xt(3089):bt(3089)}function ln($){$===void 0&&($=33984+H-1),Z!==$&&(i.activeTexture($),Z=$)}function N($,it,ft){ft===void 0&&(Z===null?ft=33984+H-1:ft=Z);let yt=J[ft];yt===void 0&&(yt={type:void 0,texture:void 0},J[ft]=yt),(yt.type!==$||yt.texture!==it)&&(Z!==ft&&(i.activeTexture(ft),Z=ft),i.bindTexture($,it||vt[$]),yt.type=$,yt.texture=it)}function D(){const $=J[Z];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function st(){try{i.compressedTexImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ht(){try{i.texSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function _t(){try{i.texSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ct(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function St(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function at(){try{i.texStorage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ot(){try{i.texStorage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Tt(){try{i.texImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Dt(){try{i.texImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Pt($){rt.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),rt.copy($))}function At($){lt.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),lt.copy($))}function Kt($,it){let ft=d.get(it);ft===void 0&&(ft=new WeakMap,d.set(it,ft));let yt=ft.get($);yt===void 0&&(yt=i.getUniformBlockIndex(it,$.name),ft.set($,yt))}function se($,it){const yt=d.get(it).get($);f.get(it)!==yt&&(i.uniformBlockBinding(it,yt,$.__bindingPointIndex),f.set(it,yt))}function Me(){i.disable(3042),i.disable(2884),i.disable(2929),i.disable(32823),i.disable(3089),i.disable(2960),i.disable(32926),i.blendEquation(32774),i.blendFunc(1,0),i.blendFuncSeparate(1,0,1,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(513),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(519,0,4294967295),i.stencilOp(7680,7680,7680),i.clearStencil(0),i.cullFace(1029),i.frontFace(2305),i.polygonOffset(0,0),i.activeTexture(33984),i.bindFramebuffer(36160,null),n===!0&&(i.bindFramebuffer(36009,null),i.bindFramebuffer(36008,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},Z=null,J={},_={},v=new WeakMap,h=[],m=null,y=!1,E=null,M=null,S=null,C=null,z=null,G=null,w=null,P=!1,A=null,k=null,L=null,T=null,R=null,rt.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),u.reset()}return{buffers:{color:a,depth:l,stencil:u},enable:xt,disable:bt,bindFramebuffer:Mt,drawBuffers:Rt,useProgram:kt,setBlending:Qt,setMaterial:an,setFlipSided:je,setCullFace:Oe,setLineWidth:de,setPolygonOffset:re,setScissorTest:vn,activeTexture:ln,bindTexture:N,unbindTexture:D,compressedTexImage2D:st,compressedTexImage3D:dt,texImage2D:Tt,texImage3D:Dt,updateUBOMapping:Kt,uniformBlockBinding:se,texStorage2D:at,texStorage3D:Ot,texSubImage2D:ht,texSubImage3D:_t,compressedTexSubImage2D:Ct,compressedTexSubImage3D:St,scissor:Pt,viewport:At,reset:Me}}function i1(i,t,e,n,r,s,o){const a=r.isWebGL2,l=r.maxTextures,u=r.maxCubemapSize,f=r.maxTextureSize,d=r.maxSamples,p=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,_=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),v=new WeakMap;let h;const m=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(N,D){return y?new OffscreenCanvas(N,D):go("canvas")}function M(N,D,st,dt){let ht=1;if((N.width>dt||N.height>dt)&&(ht=dt/Math.max(N.width,N.height)),ht<1||D===!0)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap){const _t=D?oy:Math.floor,Ct=_t(ht*N.width),St=_t(ht*N.height);h===void 0&&(h=E(Ct,St));const at=st?E(Ct,St):h;return at.width=Ct,at.height=St,at.getContext("2d").drawImage(N,0,0,Ct,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+N.width+"x"+N.height+") to ("+Ct+"x"+St+")."),at}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+N.width+"x"+N.height+")."),N;return N}function S(N){return Wh(N.width)&&Wh(N.height)}function C(N){return a?!1:N.wrapS!==ti||N.wrapT!==ti||N.minFilter!==en&&N.minFilter!==Wn}function z(N,D){return N.generateMipmaps&&D&&N.minFilter!==en&&N.minFilter!==Wn}function G(N){i.generateMipmap(N)}function w(N,D,st,dt,ht=!1){if(a===!1)return D;if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let _t=D;return D===6403&&(st===5126&&(_t=33326),st===5131&&(_t=33325),st===5121&&(_t=33321)),D===33319&&(st===5126&&(_t=33328),st===5131&&(_t=33327),st===5121&&(_t=33323)),D===6408&&(st===5126&&(_t=34836),st===5131&&(_t=34842),st===5121&&(_t=dt===me&&ht===!1?35907:32856),st===32819&&(_t=32854),st===32820&&(_t=32855)),(_t===33325||_t===33326||_t===33327||_t===33328||_t===34842||_t===34836)&&t.get("EXT_color_buffer_float"),_t}function P(N,D,st){return z(N,st)===!0||N.isFramebufferTexture&&N.minFilter!==en&&N.minFilter!==Wn?Math.log2(Math.max(D.width,D.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?D.mipmaps.length:1}function A(N){return N===en||N===gh||N===_l?9728:9729}function k(N){const D=N.target;D.removeEventListener("dispose",k),T(D),D.isVideoTexture&&v.delete(D)}function L(N){const D=N.target;D.removeEventListener("dispose",L),H(D)}function T(N){const D=n.get(N);if(D.__webglInit===void 0)return;const st=N.source,dt=m.get(st);if(dt){const ht=dt[D.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&R(N),Object.keys(dt).length===0&&m.delete(st)}n.remove(N)}function R(N){const D=n.get(N);i.deleteTexture(D.__webglTexture);const st=N.source,dt=m.get(st);delete dt[D.__cacheKey],o.memory.textures--}function H(N){const D=N.texture,st=n.get(N),dt=n.get(D);if(dt.__webglTexture!==void 0&&(i.deleteTexture(dt.__webglTexture),o.memory.textures--),N.depthTexture&&N.depthTexture.dispose(),N.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++)i.deleteFramebuffer(st.__webglFramebuffer[ht]),st.__webglDepthbuffer&&i.deleteRenderbuffer(st.__webglDepthbuffer[ht]);else{if(i.deleteFramebuffer(st.__webglFramebuffer),st.__webglDepthbuffer&&i.deleteRenderbuffer(st.__webglDepthbuffer),st.__webglMultisampledFramebuffer&&i.deleteFramebuffer(st.__webglMultisampledFramebuffer),st.__webglColorRenderbuffer)for(let ht=0;ht<st.__webglColorRenderbuffer.length;ht++)st.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(st.__webglColorRenderbuffer[ht]);st.__webglDepthRenderbuffer&&i.deleteRenderbuffer(st.__webglDepthRenderbuffer)}if(N.isWebGLMultipleRenderTargets)for(let ht=0,_t=D.length;ht<_t;ht++){const Ct=n.get(D[ht]);Ct.__webglTexture&&(i.deleteTexture(Ct.__webglTexture),o.memory.textures--),n.remove(D[ht])}n.remove(D),n.remove(N)}let B=0;function X(){B=0}function W(){const N=B;return N>=l&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+l),B+=1,N}function Z(N){const D=[];return D.push(N.wrapS),D.push(N.wrapT),D.push(N.wrapR||0),D.push(N.magFilter),D.push(N.minFilter),D.push(N.anisotropy),D.push(N.internalFormat),D.push(N.format),D.push(N.type),D.push(N.generateMipmaps),D.push(N.premultiplyAlpha),D.push(N.flipY),D.push(N.unpackAlignment),D.push(N.encoding),D.join()}function J(N,D){const st=n.get(N);if(N.isVideoTexture&&vn(N),N.isRenderTargetTexture===!1&&N.version>0&&st.__version!==N.version){const dt=N.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{bt(st,N,D);return}}e.bindTexture(3553,st.__webglTexture,33984+D)}function ut(N,D){const st=n.get(N);if(N.version>0&&st.__version!==N.version){bt(st,N,D);return}e.bindTexture(35866,st.__webglTexture,33984+D)}function j(N,D){const st=n.get(N);if(N.version>0&&st.__version!==N.version){bt(st,N,D);return}e.bindTexture(32879,st.__webglTexture,33984+D)}function rt(N,D){const st=n.get(N);if(N.version>0&&st.__version!==N.version){Mt(st,N,D);return}e.bindTexture(34067,st.__webglTexture,33984+D)}const lt={[Ac]:10497,[ti]:33071,[Cc]:33648},q={[en]:9728,[gh]:9984,[_l]:9986,[Wn]:9729,[zx]:9985,[ho]:9987};function vt(N,D,st){if(st?(i.texParameteri(N,10242,lt[D.wrapS]),i.texParameteri(N,10243,lt[D.wrapT]),(N===32879||N===35866)&&i.texParameteri(N,32882,lt[D.wrapR]),i.texParameteri(N,10240,q[D.magFilter]),i.texParameteri(N,10241,q[D.minFilter])):(i.texParameteri(N,10242,33071),i.texParameteri(N,10243,33071),(N===32879||N===35866)&&i.texParameteri(N,32882,33071),(D.wrapS!==ti||D.wrapT!==ti)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(N,10240,A(D.magFilter)),i.texParameteri(N,10241,A(D.minFilter)),D.minFilter!==en&&D.minFilter!==Wn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),t.has("EXT_texture_filter_anisotropic")===!0){const dt=t.get("EXT_texture_filter_anisotropic");if(D.magFilter===en||D.minFilter!==_l&&D.minFilter!==ho||D.type===br&&t.has("OES_texture_float_linear")===!1||a===!1&&D.type===po&&t.has("OES_texture_half_float_linear")===!1)return;(D.anisotropy>1||n.get(D).__currentAnisotropy)&&(i.texParameterf(N,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,r.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy)}}function xt(N,D){let st=!1;N.__webglInit===void 0&&(N.__webglInit=!0,D.addEventListener("dispose",k));const dt=D.source;let ht=m.get(dt);ht===void 0&&(ht={},m.set(dt,ht));const _t=Z(D);if(_t!==N.__cacheKey){ht[_t]===void 0&&(ht[_t]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,st=!0),ht[_t].usedTimes++;const Ct=ht[N.__cacheKey];Ct!==void 0&&(ht[N.__cacheKey].usedTimes--,Ct.usedTimes===0&&R(D)),N.__cacheKey=_t,N.__webglTexture=ht[_t].texture}return st}function bt(N,D,st){let dt=3553;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(dt=35866),D.isData3DTexture&&(dt=32879);const ht=xt(N,D),_t=D.source;e.bindTexture(dt,N.__webglTexture,33984+st);const Ct=n.get(_t);if(_t.version!==Ct.__version||ht===!0){e.activeTexture(33984+st),i.pixelStorei(37440,D.flipY),i.pixelStorei(37441,D.premultiplyAlpha),i.pixelStorei(3317,D.unpackAlignment),i.pixelStorei(37443,0);const St=C(D)&&S(D.image)===!1;let at=M(D.image,St,!1,f);at=ln(D,at);const Ot=S(at)||a,Tt=s.convert(D.format,D.encoding);let Dt=s.convert(D.type),Pt=w(D.internalFormat,Tt,Dt,D.encoding,D.isVideoTexture);vt(dt,D,Ot);let At;const Kt=D.mipmaps,se=a&&D.isVideoTexture!==!0,Me=Ct.__version===void 0||ht===!0,$=P(D,at,Ot);if(D.isDepthTexture)Pt=6402,a?D.type===br?Pt=36012:D.type===yr?Pt=33190:D.type===ms?Pt=35056:Pt=33189:D.type===br&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),D.format===Er&&Pt===6402&&D.type!==$p&&D.type!==yr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),D.type=yr,Dt=s.convert(D.type)),D.format===Ss&&Pt===6402&&(Pt=34041,D.type!==ms&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),D.type=ms,Dt=s.convert(D.type))),Me&&(se?e.texStorage2D(3553,1,Pt,at.width,at.height):e.texImage2D(3553,0,Pt,at.width,at.height,0,Tt,Dt,null));else if(D.isDataTexture)if(Kt.length>0&&Ot){se&&Me&&e.texStorage2D(3553,$,Pt,Kt[0].width,Kt[0].height);for(let it=0,ft=Kt.length;it<ft;it++)At=Kt[it],se?e.texSubImage2D(3553,it,0,0,At.width,At.height,Tt,Dt,At.data):e.texImage2D(3553,it,Pt,At.width,At.height,0,Tt,Dt,At.data);D.generateMipmaps=!1}else se?(Me&&e.texStorage2D(3553,$,Pt,at.width,at.height),e.texSubImage2D(3553,0,0,0,at.width,at.height,Tt,Dt,at.data)):e.texImage2D(3553,0,Pt,at.width,at.height,0,Tt,Dt,at.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){se&&Me&&e.texStorage3D(35866,$,Pt,Kt[0].width,Kt[0].height,at.depth);for(let it=0,ft=Kt.length;it<ft;it++)At=Kt[it],D.format!==ei?Tt!==null?se?e.compressedTexSubImage3D(35866,it,0,0,0,At.width,At.height,at.depth,Tt,At.data,0,0):e.compressedTexImage3D(35866,it,Pt,At.width,At.height,at.depth,0,At.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?e.texSubImage3D(35866,it,0,0,0,At.width,At.height,at.depth,Tt,Dt,At.data):e.texImage3D(35866,it,Pt,At.width,At.height,at.depth,0,Tt,Dt,At.data)}else{se&&Me&&e.texStorage2D(3553,$,Pt,Kt[0].width,Kt[0].height);for(let it=0,ft=Kt.length;it<ft;it++)At=Kt[it],D.format!==ei?Tt!==null?se?e.compressedTexSubImage2D(3553,it,0,0,At.width,At.height,Tt,At.data):e.compressedTexImage2D(3553,it,Pt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?e.texSubImage2D(3553,it,0,0,At.width,At.height,Tt,Dt,At.data):e.texImage2D(3553,it,Pt,At.width,At.height,0,Tt,Dt,At.data)}else if(D.isDataArrayTexture)se?(Me&&e.texStorage3D(35866,$,Pt,at.width,at.height,at.depth),e.texSubImage3D(35866,0,0,0,0,at.width,at.height,at.depth,Tt,Dt,at.data)):e.texImage3D(35866,0,Pt,at.width,at.height,at.depth,0,Tt,Dt,at.data);else if(D.isData3DTexture)se?(Me&&e.texStorage3D(32879,$,Pt,at.width,at.height,at.depth),e.texSubImage3D(32879,0,0,0,0,at.width,at.height,at.depth,Tt,Dt,at.data)):e.texImage3D(32879,0,Pt,at.width,at.height,at.depth,0,Tt,Dt,at.data);else if(D.isFramebufferTexture){if(Me)if(se)e.texStorage2D(3553,$,Pt,at.width,at.height);else{let it=at.width,ft=at.height;for(let yt=0;yt<$;yt++)e.texImage2D(3553,yt,Pt,it,ft,0,Tt,Dt,null),it>>=1,ft>>=1}}else if(Kt.length>0&&Ot){se&&Me&&e.texStorage2D(3553,$,Pt,Kt[0].width,Kt[0].height);for(let it=0,ft=Kt.length;it<ft;it++)At=Kt[it],se?e.texSubImage2D(3553,it,0,0,Tt,Dt,At):e.texImage2D(3553,it,Pt,Tt,Dt,At);D.generateMipmaps=!1}else se?(Me&&e.texStorage2D(3553,$,Pt,at.width,at.height),e.texSubImage2D(3553,0,0,0,Tt,Dt,at)):e.texImage2D(3553,0,Pt,Tt,Dt,at);z(D,Ot)&&G(dt),Ct.__version=_t.version,D.onUpdate&&D.onUpdate(D)}N.__version=D.version}function Mt(N,D,st){if(D.image.length!==6)return;const dt=xt(N,D),ht=D.source;e.bindTexture(34067,N.__webglTexture,33984+st);const _t=n.get(ht);if(ht.version!==_t.__version||dt===!0){e.activeTexture(33984+st),i.pixelStorei(37440,D.flipY),i.pixelStorei(37441,D.premultiplyAlpha),i.pixelStorei(3317,D.unpackAlignment),i.pixelStorei(37443,0);const Ct=D.isCompressedTexture||D.image[0].isCompressedTexture,St=D.image[0]&&D.image[0].isDataTexture,at=[];for(let it=0;it<6;it++)!Ct&&!St?at[it]=M(D.image[it],!1,!0,u):at[it]=St?D.image[it].image:D.image[it],at[it]=ln(D,at[it]);const Ot=at[0],Tt=S(Ot)||a,Dt=s.convert(D.format,D.encoding),Pt=s.convert(D.type),At=w(D.internalFormat,Dt,Pt,D.encoding),Kt=a&&D.isVideoTexture!==!0,se=_t.__version===void 0||dt===!0;let Me=P(D,Ot,Tt);vt(34067,D,Tt);let $;if(Ct){Kt&&se&&e.texStorage2D(34067,Me,At,Ot.width,Ot.height);for(let it=0;it<6;it++){$=at[it].mipmaps;for(let ft=0;ft<$.length;ft++){const yt=$[ft];D.format!==ei?Dt!==null?Kt?e.compressedTexSubImage2D(34069+it,ft,0,0,yt.width,yt.height,Dt,yt.data):e.compressedTexImage2D(34069+it,ft,At,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?e.texSubImage2D(34069+it,ft,0,0,yt.width,yt.height,Dt,Pt,yt.data):e.texImage2D(34069+it,ft,At,yt.width,yt.height,0,Dt,Pt,yt.data)}}}else{$=D.mipmaps,Kt&&se&&($.length>0&&Me++,e.texStorage2D(34067,Me,At,at[0].width,at[0].height));for(let it=0;it<6;it++)if(St){Kt?e.texSubImage2D(34069+it,0,0,0,at[it].width,at[it].height,Dt,Pt,at[it].data):e.texImage2D(34069+it,0,At,at[it].width,at[it].height,0,Dt,Pt,at[it].data);for(let ft=0;ft<$.length;ft++){const wt=$[ft].image[it].image;Kt?e.texSubImage2D(34069+it,ft+1,0,0,wt.width,wt.height,Dt,Pt,wt.data):e.texImage2D(34069+it,ft+1,At,wt.width,wt.height,0,Dt,Pt,wt.data)}}else{Kt?e.texSubImage2D(34069+it,0,0,0,Dt,Pt,at[it]):e.texImage2D(34069+it,0,At,Dt,Pt,at[it]);for(let ft=0;ft<$.length;ft++){const yt=$[ft];Kt?e.texSubImage2D(34069+it,ft+1,0,0,Dt,Pt,yt.image[it]):e.texImage2D(34069+it,ft+1,At,Dt,Pt,yt.image[it])}}}z(D,Tt)&&G(34067),_t.__version=ht.version,D.onUpdate&&D.onUpdate(D)}N.__version=D.version}function Rt(N,D,st,dt,ht){const _t=s.convert(st.format,st.encoding),Ct=s.convert(st.type),St=w(st.internalFormat,_t,Ct,st.encoding);n.get(D).__hasExternalTextures||(ht===32879||ht===35866?e.texImage3D(ht,0,St,D.width,D.height,D.depth,0,_t,Ct,null):e.texImage2D(ht,0,St,D.width,D.height,0,_t,Ct,null)),e.bindFramebuffer(36160,N),re(D)?p.framebufferTexture2DMultisampleEXT(36160,dt,ht,n.get(st).__webglTexture,0,de(D)):(ht===3553||ht>=34069&&ht<=34074)&&i.framebufferTexture2D(36160,dt,ht,n.get(st).__webglTexture,0),e.bindFramebuffer(36160,null)}function kt(N,D,st){if(i.bindRenderbuffer(36161,N),D.depthBuffer&&!D.stencilBuffer){let dt=33189;if(st||re(D)){const ht=D.depthTexture;ht&&ht.isDepthTexture&&(ht.type===br?dt=36012:ht.type===yr&&(dt=33190));const _t=de(D);re(D)?p.renderbufferStorageMultisampleEXT(36161,_t,dt,D.width,D.height):i.renderbufferStorageMultisample(36161,_t,dt,D.width,D.height)}else i.renderbufferStorage(36161,dt,D.width,D.height);i.framebufferRenderbuffer(36160,36096,36161,N)}else if(D.depthBuffer&&D.stencilBuffer){const dt=de(D);st&&re(D)===!1?i.renderbufferStorageMultisample(36161,dt,35056,D.width,D.height):re(D)?p.renderbufferStorageMultisampleEXT(36161,dt,35056,D.width,D.height):i.renderbufferStorage(36161,34041,D.width,D.height),i.framebufferRenderbuffer(36160,33306,36161,N)}else{const dt=D.isWebGLMultipleRenderTargets===!0?D.texture:[D.texture];for(let ht=0;ht<dt.length;ht++){const _t=dt[ht],Ct=s.convert(_t.format,_t.encoding),St=s.convert(_t.type),at=w(_t.internalFormat,Ct,St,_t.encoding),Ot=de(D);st&&re(D)===!1?i.renderbufferStorageMultisample(36161,Ot,at,D.width,D.height):re(D)?p.renderbufferStorageMultisampleEXT(36161,Ot,at,D.width,D.height):i.renderbufferStorage(36161,at,D.width,D.height)}}i.bindRenderbuffer(36161,null)}function Vt(N,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(36160,N),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(D.depthTexture).__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),J(D.depthTexture,0);const dt=n.get(D.depthTexture).__webglTexture,ht=de(D);if(D.depthTexture.format===Er)re(D)?p.framebufferTexture2DMultisampleEXT(36160,36096,3553,dt,0,ht):i.framebufferTexture2D(36160,36096,3553,dt,0);else if(D.depthTexture.format===Ss)re(D)?p.framebufferTexture2DMultisampleEXT(36160,33306,3553,dt,0,ht):i.framebufferTexture2D(36160,33306,3553,dt,0);else throw new Error("Unknown depthTexture format")}function It(N){const D=n.get(N),st=N.isWebGLCubeRenderTarget===!0;if(N.depthTexture&&!D.__autoAllocateDepthBuffer){if(st)throw new Error("target.depthTexture not supported in Cube render targets");Vt(D.__webglFramebuffer,N)}else if(st){D.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)e.bindFramebuffer(36160,D.__webglFramebuffer[dt]),D.__webglDepthbuffer[dt]=i.createRenderbuffer(),kt(D.__webglDepthbuffer[dt],N,!1)}else e.bindFramebuffer(36160,D.__webglFramebuffer),D.__webglDepthbuffer=i.createRenderbuffer(),kt(D.__webglDepthbuffer,N,!1);e.bindFramebuffer(36160,null)}function Qt(N,D,st){const dt=n.get(N);D!==void 0&&Rt(dt.__webglFramebuffer,N,N.texture,36064,3553),st!==void 0&&It(N)}function an(N){const D=N.texture,st=n.get(N),dt=n.get(D);N.addEventListener("dispose",L),N.isWebGLMultipleRenderTargets!==!0&&(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=D.version,o.memory.textures++);const ht=N.isWebGLCubeRenderTarget===!0,_t=N.isWebGLMultipleRenderTargets===!0,Ct=S(N)||a;if(ht){st.__webglFramebuffer=[];for(let St=0;St<6;St++)st.__webglFramebuffer[St]=i.createFramebuffer()}else{if(st.__webglFramebuffer=i.createFramebuffer(),_t)if(r.drawBuffers){const St=N.texture;for(let at=0,Ot=St.length;at<Ot;at++){const Tt=n.get(St[at]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&N.samples>0&&re(N)===!1){const St=_t?D:[D];st.__webglMultisampledFramebuffer=i.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(36160,st.__webglMultisampledFramebuffer);for(let at=0;at<St.length;at++){const Ot=St[at];st.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(36161,st.__webglColorRenderbuffer[at]);const Tt=s.convert(Ot.format,Ot.encoding),Dt=s.convert(Ot.type),Pt=w(Ot.internalFormat,Tt,Dt,Ot.encoding,N.isXRRenderTarget===!0),At=de(N);i.renderbufferStorageMultisample(36161,At,Pt,N.width,N.height),i.framebufferRenderbuffer(36160,36064+at,36161,st.__webglColorRenderbuffer[at])}i.bindRenderbuffer(36161,null),N.depthBuffer&&(st.__webglDepthRenderbuffer=i.createRenderbuffer(),kt(st.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(36160,null)}}if(ht){e.bindTexture(34067,dt.__webglTexture),vt(34067,D,Ct);for(let St=0;St<6;St++)Rt(st.__webglFramebuffer[St],N,D,36064,34069+St);z(D,Ct)&&G(34067),e.unbindTexture()}else if(_t){const St=N.texture;for(let at=0,Ot=St.length;at<Ot;at++){const Tt=St[at],Dt=n.get(Tt);e.bindTexture(3553,Dt.__webglTexture),vt(3553,Tt,Ct),Rt(st.__webglFramebuffer,N,Tt,36064+at,3553),z(Tt,Ct)&&G(3553)}e.unbindTexture()}else{let St=3553;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(a?St=N.isWebGL3DRenderTarget?32879:35866:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(St,dt.__webglTexture),vt(St,D,Ct),Rt(st.__webglFramebuffer,N,D,36064,St),z(D,Ct)&&G(St),e.unbindTexture()}N.depthBuffer&&It(N)}function je(N){const D=S(N)||a,st=N.isWebGLMultipleRenderTargets===!0?N.texture:[N.texture];for(let dt=0,ht=st.length;dt<ht;dt++){const _t=st[dt];if(z(_t,D)){const Ct=N.isWebGLCubeRenderTarget?34067:3553,St=n.get(_t).__webglTexture;e.bindTexture(Ct,St),G(Ct),e.unbindTexture()}}}function Oe(N){if(a&&N.samples>0&&re(N)===!1){const D=N.isWebGLMultipleRenderTargets?N.texture:[N.texture],st=N.width,dt=N.height;let ht=16384;const _t=[],Ct=N.stencilBuffer?33306:36096,St=n.get(N),at=N.isWebGLMultipleRenderTargets===!0;if(at)for(let Ot=0;Ot<D.length;Ot++)e.bindFramebuffer(36160,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(36160,36064+Ot,36161,null),e.bindFramebuffer(36160,St.__webglFramebuffer),i.framebufferTexture2D(36009,36064+Ot,3553,null,0);e.bindFramebuffer(36008,St.__webglMultisampledFramebuffer),e.bindFramebuffer(36009,St.__webglFramebuffer);for(let Ot=0;Ot<D.length;Ot++){_t.push(36064+Ot),N.depthBuffer&&_t.push(Ct);const Tt=St.__ignoreDepthValues!==void 0?St.__ignoreDepthValues:!1;if(Tt===!1&&(N.depthBuffer&&(ht|=256),N.stencilBuffer&&(ht|=1024)),at&&i.framebufferRenderbuffer(36008,36064,36161,St.__webglColorRenderbuffer[Ot]),Tt===!0&&(i.invalidateFramebuffer(36008,[Ct]),i.invalidateFramebuffer(36009,[Ct])),at){const Dt=n.get(D[Ot]).__webglTexture;i.framebufferTexture2D(36009,36064,3553,Dt,0)}i.blitFramebuffer(0,0,st,dt,0,0,st,dt,ht,9728),_&&i.invalidateFramebuffer(36008,_t)}if(e.bindFramebuffer(36008,null),e.bindFramebuffer(36009,null),at)for(let Ot=0;Ot<D.length;Ot++){e.bindFramebuffer(36160,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(36160,36064+Ot,36161,St.__webglColorRenderbuffer[Ot]);const Tt=n.get(D[Ot]).__webglTexture;e.bindFramebuffer(36160,St.__webglFramebuffer),i.framebufferTexture2D(36009,36064+Ot,3553,Tt,0)}e.bindFramebuffer(36009,St.__webglMultisampledFramebuffer)}}function de(N){return Math.min(d,N.samples)}function re(N){const D=n.get(N);return a&&N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function vn(N){const D=o.render.frame;v.get(N)!==D&&(v.set(N,D),N.update())}function ln(N,D){const st=N.encoding,dt=N.format,ht=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||N.format===Pc||st!==Ur&&(st===me?a===!1?t.has("EXT_sRGB")===!0&&dt===ei?(N.format=Pc,N.minFilter=Wn,N.generateMipmaps=!1):D=Yp.sRGBToLinear(D):(dt!==ei||ht!==Nr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture encoding:",st)),D}this.allocateTextureUnit=W,this.resetTextureUnits=X,this.setTexture2D=J,this.setTexture2DArray=ut,this.setTexture3D=j,this.setTextureCube=rt,this.rebindTextures=Qt,this.setupRenderTarget=an,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=re}function r1(i,t,e){const n=e.isWebGL2;function r(s,o=null){let a;if(s===Nr)return 5121;if(s===Hx)return 32819;if(s===Wx)return 32820;if(s===kx)return 5120;if(s===Bx)return 5122;if(s===$p)return 5123;if(s===Gx)return 5124;if(s===yr)return 5125;if(s===br)return 5126;if(s===po)return n?5131:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===Vx)return 6406;if(s===ei)return 6408;if(s===jx)return 6409;if(s===$x)return 6410;if(s===Er)return 6402;if(s===Ss)return 34041;if(s===Pc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===Xx)return 6403;if(s===qx)return 36244;if(s===Yx)return 33319;if(s===Zx)return 33320;if(s===Kx)return 36249;if(s===vl||s===xl||s===yl||s===bl)if(o===me)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===vl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===xl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===yl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===bl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===vl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===xl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===yl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===bl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===_h||s===vh||s===xh||s===yh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===_h)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===vh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===xh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===yh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Jx)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===bh||s===Sh)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(s===bh)return o===me?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===Sh)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Mh||s===wh||s===Th||s===Eh||s===Ah||s===Ch||s===Ph||s===Lh||s===Dh||s===Rh||s===Ih||s===Oh||s===Fh||s===Nh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(s===Mh)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===wh)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Th)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Eh)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Ah)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Ch)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Ph)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Lh)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Dh)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Rh)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Ih)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Oh)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Fh)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Nh)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Sl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(s===Sl)return o===me?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT}else return null;if(s===Qx||s===Uh||s===zh||s===kh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(s===Sl)return a.COMPRESSED_RED_RGTC1_EXT;if(s===Uh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===zh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===kh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ms?n?34042:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[s]!==void 0?i[s]:null}return{convert:r}}class s1 extends Vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class da extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}}const o1={type:"move"};class ql{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new da,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new da,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new da,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(const h of t.hand.values()){const m=e.getJointPose(h,n),y=this._getHandJoint(u,h);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.jointRadius=m.radius),y.visible=m!==null}const f=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],p=f.position.distanceTo(d.position),_=.02,v=.005;u.inputState.pinching&&p>_+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&p<=_-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(o1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new da;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class a1 extends hn{constructor(t,e,n,r,s,o,a,l,u,f){if(f=f!==void 0?f:Er,f!==Er&&f!==Ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Er&&(n=yr),n===void 0&&f===Ss&&(n=ms),super(null,r,s,o,a,l,f,n,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:en,this.minFilter=l!==void 0?l:en,this.flipY=!1,this.generateMipmaps=!1}}class l1 extends Os{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,f=null,d=null,p=null,_=null,v=null;const h=e.getContextAttributes();let m=null,y=null;const E=[],M=[],S=new Set,C=new Map,z=new Vn;z.layers.enable(1),z.viewport=new We;const G=new Vn;G.layers.enable(2),G.viewport=new We;const w=[z,G],P=new s1;P.layers.enable(1),P.layers.enable(2);let A=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let rt=E[j];return rt===void 0&&(rt=new ql,E[j]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(j){let rt=E[j];return rt===void 0&&(rt=new ql,E[j]=rt),rt.getGripSpace()},this.getHand=function(j){let rt=E[j];return rt===void 0&&(rt=new ql,E[j]=rt),rt.getHandSpace()};function L(j){const rt=M.indexOf(j.inputSource);if(rt===-1)return;const lt=E[rt];lt!==void 0&&lt.dispatchEvent({type:j.type,data:j.inputSource})}function T(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",T),r.removeEventListener("inputsourceschange",R);for(let j=0;j<E.length;j++){const rt=M[j];rt!==null&&(M[j]=null,E[j].disconnect(rt))}A=null,k=null,t.setRenderTarget(m),_=null,p=null,d=null,r=null,y=null,ut.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(j){u=j},this.getBaseLayer=function(){return p!==null?p:_},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(m=t.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",T),r.addEventListener("inputsourceschange",R),h.xrCompatible!==!0&&await e.makeXRCompatible(),r.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const rt={antialias:r.renderState.layers===void 0?h.antialias:!0,alpha:h.alpha,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:s};_=new XRWebGLLayer(r,e,rt),r.updateRenderState({baseLayer:_}),y=new zr(_.framebufferWidth,_.framebufferHeight,{format:ei,type:Nr,encoding:t.outputEncoding,stencilBuffer:h.stencil})}else{let rt=null,lt=null,q=null;h.depth&&(q=h.stencil?35056:33190,rt=h.stencil?Ss:Er,lt=h.stencil?ms:yr);const vt={colorFormat:32856,depthFormat:q,scaleFactor:s};d=new XRWebGLBinding(r,e),p=d.createProjectionLayer(vt),r.updateRenderState({layers:[p]}),y=new zr(p.textureWidth,p.textureHeight,{format:ei,type:Nr,depthTexture:new a1(p.textureWidth,p.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:h.stencil,encoding:t.outputEncoding,samples:h.antialias?4:0});const xt=t.properties.get(y);xt.__ignoreDepthValues=p.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),ut.setContext(r),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function R(j){for(let rt=0;rt<j.removed.length;rt++){const lt=j.removed[rt],q=M.indexOf(lt);q>=0&&(M[q]=null,E[q].disconnect(lt))}for(let rt=0;rt<j.added.length;rt++){const lt=j.added[rt];let q=M.indexOf(lt);if(q===-1){for(let xt=0;xt<E.length;xt++)if(xt>=M.length){M.push(lt),q=xt;break}else if(M[xt]===null){M[xt]=lt,q=xt;break}if(q===-1)break}const vt=E[q];vt&&vt.connect(lt)}}const H=new nt,B=new nt;function X(j,rt,lt){H.setFromMatrixPosition(rt.matrixWorld),B.setFromMatrixPosition(lt.matrixWorld);const q=H.distanceTo(B),vt=rt.projectionMatrix.elements,xt=lt.projectionMatrix.elements,bt=vt[14]/(vt[10]-1),Mt=vt[14]/(vt[10]+1),Rt=(vt[9]+1)/vt[5],kt=(vt[9]-1)/vt[5],Vt=(vt[8]-1)/vt[0],It=(xt[8]+1)/xt[0],Qt=bt*Vt,an=bt*It,je=q/(-Vt+It),Oe=je*-Vt;rt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Oe),j.translateZ(je),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert();const de=bt+je,re=Mt+je,vn=Qt-Oe,ln=an+(q-Oe),N=Rt*Mt/re*de,D=kt*Mt/re*de;j.projectionMatrix.makePerspective(vn,ln,N,D,de,re)}function W(j,rt){rt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(rt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;P.near=G.near=z.near=j.near,P.far=G.far=z.far=j.far,(A!==P.near||k!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),A=P.near,k=P.far);const rt=j.parent,lt=P.cameras;W(P,rt);for(let vt=0;vt<lt.length;vt++)W(lt[vt],rt);P.matrixWorld.decompose(P.position,P.quaternion,P.scale),j.matrix.copy(P.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale);const q=j.children;for(let vt=0,xt=q.length;vt<xt;vt++)q[vt].updateMatrixWorld(!0);lt.length===2?X(P,z,G):P.projectionMatrix.copy(z.projectionMatrix)},this.getCamera=function(){return P},this.getFoveation=function(){if(!(p===null&&_===null))return l},this.setFoveation=function(j){l=j,p!==null&&(p.fixedFoveation=j),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=j)},this.getPlanes=function(){return S};let Z=null;function J(j,rt){if(f=rt.getViewerPose(u||o),v=rt,f!==null){const lt=f.views;_!==null&&(t.setRenderTargetFramebuffer(y,_.framebuffer),t.setRenderTarget(y));let q=!1;lt.length!==P.cameras.length&&(P.cameras.length=0,q=!0);for(let vt=0;vt<lt.length;vt++){const xt=lt[vt];let bt=null;if(_!==null)bt=_.getViewport(xt);else{const Rt=d.getViewSubImage(p,xt);bt=Rt.viewport,vt===0&&(t.setRenderTargetTextures(y,Rt.colorTexture,p.ignoreDepthValues?void 0:Rt.depthStencilTexture),t.setRenderTarget(y))}let Mt=w[vt];Mt===void 0&&(Mt=new Vn,Mt.layers.enable(vt),Mt.viewport=new We,w[vt]=Mt),Mt.matrix.fromArray(xt.transform.matrix),Mt.projectionMatrix.fromArray(xt.projectionMatrix),Mt.viewport.set(bt.x,bt.y,bt.width,bt.height),vt===0&&P.matrix.copy(Mt.matrix),q===!0&&P.cameras.push(Mt)}}for(let lt=0;lt<E.length;lt++){const q=M[lt],vt=E[lt];q!==null&&vt!==void 0&&vt.update(q,rt,u||o)}if(Z&&Z(j,rt),rt.detectedPlanes){n.dispatchEvent({type:"planesdetected",data:rt.detectedPlanes});let lt=null;for(const q of S)rt.detectedPlanes.has(q)||(lt===null&&(lt=[]),lt.push(q));if(lt!==null)for(const q of lt)S.delete(q),C.delete(q),n.dispatchEvent({type:"planeremoved",data:q});for(const q of rt.detectedPlanes)if(!S.has(q))S.add(q),C.set(q,rt.lastChangedTime),n.dispatchEvent({type:"planeadded",data:q});else{const vt=C.get(q);q.lastChangedTime>vt&&(C.set(q,q.lastChangedTime),n.dispatchEvent({type:"planechanged",data:q}))}}v=null}const ut=new sm;ut.setAnimationLoop(J),this.setAnimationLoop=function(j){Z=j},this.dispose=function(){}}}function c1(i,t){function e(h,m){m.color.getRGB(h.fogColor.value,em(i)),m.isFog?(h.fogNear.value=m.near,h.fogFar.value=m.far):m.isFogExp2&&(h.fogDensity.value=m.density)}function n(h,m,y,E,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(h,m):m.isMeshToonMaterial?(r(h,m),f(h,m)):m.isMeshPhongMaterial?(r(h,m),u(h,m)):m.isMeshStandardMaterial?(r(h,m),d(h,m),m.isMeshPhysicalMaterial&&p(h,m,M)):m.isMeshMatcapMaterial?(r(h,m),_(h,m)):m.isMeshDepthMaterial?r(h,m):m.isMeshDistanceMaterial?(r(h,m),v(h,m)):m.isMeshNormalMaterial?r(h,m):m.isLineBasicMaterial?(s(h,m),m.isLineDashedMaterial&&o(h,m)):m.isPointsMaterial?a(h,m,y,E):m.isSpriteMaterial?l(h,m):m.isShadowMaterial?(h.color.value.copy(m.color),h.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(h,m){h.opacity.value=m.opacity,m.color&&h.diffuse.value.copy(m.color),m.emissive&&h.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(h.map.value=m.map),m.alphaMap&&(h.alphaMap.value=m.alphaMap),m.bumpMap&&(h.bumpMap.value=m.bumpMap,h.bumpScale.value=m.bumpScale,m.side===Ln&&(h.bumpScale.value*=-1)),m.displacementMap&&(h.displacementMap.value=m.displacementMap,h.displacementScale.value=m.displacementScale,h.displacementBias.value=m.displacementBias),m.emissiveMap&&(h.emissiveMap.value=m.emissiveMap),m.normalMap&&(h.normalMap.value=m.normalMap,h.normalScale.value.copy(m.normalScale),m.side===Ln&&h.normalScale.value.negate()),m.specularMap&&(h.specularMap.value=m.specularMap),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest);const y=t.get(m).envMap;if(y&&(h.envMap.value=y,h.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=m.reflectivity,h.ior.value=m.ior,h.refractionRatio.value=m.refractionRatio),m.lightMap){h.lightMap.value=m.lightMap;const S=i.useLegacyLights===!0?Math.PI:1;h.lightMapIntensity.value=m.lightMapIntensity*S}m.aoMap&&(h.aoMap.value=m.aoMap,h.aoMapIntensity.value=m.aoMapIntensity);let E;m.map?E=m.map:m.specularMap?E=m.specularMap:m.displacementMap?E=m.displacementMap:m.normalMap?E=m.normalMap:m.bumpMap?E=m.bumpMap:m.roughnessMap?E=m.roughnessMap:m.metalnessMap?E=m.metalnessMap:m.alphaMap?E=m.alphaMap:m.emissiveMap?E=m.emissiveMap:m.clearcoatMap?E=m.clearcoatMap:m.clearcoatNormalMap?E=m.clearcoatNormalMap:m.clearcoatRoughnessMap?E=m.clearcoatRoughnessMap:m.iridescenceMap?E=m.iridescenceMap:m.iridescenceThicknessMap?E=m.iridescenceThicknessMap:m.specularIntensityMap?E=m.specularIntensityMap:m.specularColorMap?E=m.specularColorMap:m.transmissionMap?E=m.transmissionMap:m.thicknessMap?E=m.thicknessMap:m.sheenColorMap?E=m.sheenColorMap:m.sheenRoughnessMap&&(E=m.sheenRoughnessMap),E!==void 0&&(E.isWebGLRenderTarget&&(E=E.texture),E.matrixAutoUpdate===!0&&E.updateMatrix(),h.uvTransform.value.copy(E.matrix));let M;m.aoMap?M=m.aoMap:m.lightMap&&(M=m.lightMap),M!==void 0&&(M.isWebGLRenderTarget&&(M=M.texture),M.matrixAutoUpdate===!0&&M.updateMatrix(),h.uv2Transform.value.copy(M.matrix))}function s(h,m){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity}function o(h,m){h.dashSize.value=m.dashSize,h.totalSize.value=m.dashSize+m.gapSize,h.scale.value=m.scale}function a(h,m,y,E){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,h.size.value=m.size*y,h.scale.value=E*.5,m.map&&(h.map.value=m.map),m.alphaMap&&(h.alphaMap.value=m.alphaMap),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest);let M;m.map?M=m.map:m.alphaMap&&(M=m.alphaMap),M!==void 0&&(M.matrixAutoUpdate===!0&&M.updateMatrix(),h.uvTransform.value.copy(M.matrix))}function l(h,m){h.diffuse.value.copy(m.color),h.opacity.value=m.opacity,h.rotation.value=m.rotation,m.map&&(h.map.value=m.map),m.alphaMap&&(h.alphaMap.value=m.alphaMap),m.alphaTest>0&&(h.alphaTest.value=m.alphaTest);let y;m.map?y=m.map:m.alphaMap&&(y=m.alphaMap),y!==void 0&&(y.matrixAutoUpdate===!0&&y.updateMatrix(),h.uvTransform.value.copy(y.matrix))}function u(h,m){h.specular.value.copy(m.specular),h.shininess.value=Math.max(m.shininess,1e-4)}function f(h,m){m.gradientMap&&(h.gradientMap.value=m.gradientMap)}function d(h,m){h.roughness.value=m.roughness,h.metalness.value=m.metalness,m.roughnessMap&&(h.roughnessMap.value=m.roughnessMap),m.metalnessMap&&(h.metalnessMap.value=m.metalnessMap),t.get(m).envMap&&(h.envMapIntensity.value=m.envMapIntensity)}function p(h,m,y){h.ior.value=m.ior,m.sheen>0&&(h.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),h.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(h.sheenColorMap.value=m.sheenColorMap),m.sheenRoughnessMap&&(h.sheenRoughnessMap.value=m.sheenRoughnessMap)),m.clearcoat>0&&(h.clearcoat.value=m.clearcoat,h.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(h.clearcoatMap.value=m.clearcoatMap),m.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap),m.clearcoatNormalMap&&(h.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),h.clearcoatNormalMap.value=m.clearcoatNormalMap,m.side===Ln&&h.clearcoatNormalScale.value.negate())),m.iridescence>0&&(h.iridescence.value=m.iridescence,h.iridescenceIOR.value=m.iridescenceIOR,h.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(h.iridescenceMap.value=m.iridescenceMap),m.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=m.iridescenceThicknessMap)),m.transmission>0&&(h.transmission.value=m.transmission,h.transmissionSamplerMap.value=y.texture,h.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(h.transmissionMap.value=m.transmissionMap),h.thickness.value=m.thickness,m.thicknessMap&&(h.thicknessMap.value=m.thicknessMap),h.attenuationDistance.value=m.attenuationDistance,h.attenuationColor.value.copy(m.attenuationColor)),h.specularIntensity.value=m.specularIntensity,h.specularColor.value.copy(m.specularColor),m.specularIntensityMap&&(h.specularIntensityMap.value=m.specularIntensityMap),m.specularColorMap&&(h.specularColorMap.value=m.specularColorMap)}function _(h,m){m.matcap&&(h.matcap.value=m.matcap)}function v(h,m){h.referencePosition.value.copy(m.referencePosition),h.nearDistance.value=m.nearDistance,h.farDistance.value=m.farDistance}return{refreshFogUniforms:e,refreshMaterialUniforms:n}}function u1(i,t,e,n){let r={},s={},o=[];const a=e.isWebGL2?i.getParameter(35375):0;function l(E,M){const S=M.program;n.uniformBlockBinding(E,S)}function u(E,M){let S=r[E.id];S===void 0&&(v(E),S=f(E),r[E.id]=S,E.addEventListener("dispose",m));const C=M.program;n.updateUBOMapping(E,C);const z=t.render.frame;s[E.id]!==z&&(p(E),s[E.id]=z)}function f(E){const M=d();E.__bindingPointIndex=M;const S=i.createBuffer(),C=E.__size,z=E.usage;return i.bindBuffer(35345,S),i.bufferData(35345,C,z),i.bindBuffer(35345,null),i.bindBufferBase(35345,M,S),S}function d(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(E){const M=r[E.id],S=E.uniforms,C=E.__cache;i.bindBuffer(35345,M);for(let z=0,G=S.length;z<G;z++){const w=S[z];if(_(w,z,C)===!0){const P=w.__offset,A=Array.isArray(w.value)?w.value:[w.value];let k=0;for(let L=0;L<A.length;L++){const T=A[L],R=h(T);typeof T=="number"?(w.__data[0]=T,i.bufferSubData(35345,P+k,w.__data)):T.isMatrix3?(w.__data[0]=T.elements[0],w.__data[1]=T.elements[1],w.__data[2]=T.elements[2],w.__data[3]=T.elements[0],w.__data[4]=T.elements[3],w.__data[5]=T.elements[4],w.__data[6]=T.elements[5],w.__data[7]=T.elements[0],w.__data[8]=T.elements[6],w.__data[9]=T.elements[7],w.__data[10]=T.elements[8],w.__data[11]=T.elements[0]):(T.toArray(w.__data,k),k+=R.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(35345,P,w.__data)}}i.bindBuffer(35345,null)}function _(E,M,S){const C=E.value;if(S[M]===void 0){if(typeof C=="number")S[M]=C;else{const z=Array.isArray(C)?C:[C],G=[];for(let w=0;w<z.length;w++)G.push(z[w].clone());S[M]=G}return!0}else if(typeof C=="number"){if(S[M]!==C)return S[M]=C,!0}else{const z=Array.isArray(S[M])?S[M]:[S[M]],G=Array.isArray(C)?C:[C];for(let w=0;w<z.length;w++){const P=z[w];if(P.equals(G[w])===!1)return P.copy(G[w]),!0}}return!1}function v(E){const M=E.uniforms;let S=0;const C=16;let z=0;for(let G=0,w=M.length;G<w;G++){const P=M[G],A={boundary:0,storage:0},k=Array.isArray(P.value)?P.value:[P.value];for(let L=0,T=k.length;L<T;L++){const R=k[L],H=h(R);A.boundary+=H.boundary,A.storage+=H.storage}if(P.__data=new Float32Array(A.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=S,G>0){z=S%C;const L=C-z;z!==0&&L-A.boundary<0&&(S+=C-z,P.__offset=S)}S+=A.storage}return z=S%C,z>0&&(S+=C-z),E.__size=S,E.__cache={},this}function h(E){const M={boundary:0,storage:0};return typeof E=="number"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=48,M.storage=48):E.isMatrix4?(M.boundary=64,M.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),M}function m(E){const M=E.target;M.removeEventListener("dispose",m);const S=o.indexOf(M.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function y(){for(const E in r)i.deleteBuffer(r[E]);o=[],r={},s={}}return{bind:l,update:u,dispose:y}}function f1(){const i=go("canvas");return i.style.display="block",i}function yu(i={}){this.isWebGLRenderer=!0;const t=i.canvas!==void 0?i.canvas:f1(),e=i.context!==void 0?i.context:null,n=i.depth!==void 0?i.depth:!0,r=i.stencil!==void 0?i.stencil:!0,s=i.antialias!==void 0?i.antialias:!1,o=i.premultipliedAlpha!==void 0?i.premultipliedAlpha:!0,a=i.preserveDrawingBuffer!==void 0?i.preserveDrawingBuffer:!1,l=i.powerPreference!==void 0?i.powerPreference:"default",u=i.failIfMajorPerformanceCaveat!==void 0?i.failIfMajorPerformanceCaveat:!1;let f;e!==null?f=e.getContextAttributes().alpha:f=i.alpha!==void 0?i.alpha:!1;let d=null,p=null;const _=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputEncoding=Ur,this.useLegacyLights=!0,this.toneMapping=Ai,this.toneMappingExposure=1;const h=this;let m=!1,y=0,E=0,M=null,S=-1,C=null;const z=new We,G=new We;let w=null,P=t.width,A=t.height,k=1,L=null,T=null;const R=new We(0,0,P,A),H=new We(0,0,P,A);let B=!1;const X=new rm;let W=!1,Z=!1,J=null;const ut=new ze,j=new nt,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function lt(){return M===null?k:1}let q=e;function vt(I,K){for(let tt=0;tt<I.length;tt++){const Y=I[tt],ot=t.getContext(Y,K);if(ot!==null)return ot}return null}try{const I={alpha:!0,depth:n,stencil:r,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:a,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${mu}`),t.addEventListener("webglcontextlost",Dt,!1),t.addEventListener("webglcontextrestored",Pt,!1),t.addEventListener("webglcontextcreationerror",At,!1),q===null){const K=["webgl2","webgl","experimental-webgl"];if(h.isWebGL1Renderer===!0&&K.shift(),q=vt(K,I),q===null)throw vt(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}q.getShaderPrecisionFormat===void 0&&(q.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let xt,bt,Mt,Rt,kt,Vt,It,Qt,an,je,Oe,de,re,vn,ln,N,D,st,dt,ht,_t,Ct,St,at;function Ot(){xt=new SM(q),bt=new mM(q,xt,i),xt.init(bt),Ct=new r1(q,xt,bt),Mt=new n1(q,xt,bt),Rt=new TM,kt=new Hw,Vt=new i1(q,xt,Mt,kt,bt,Ct,Rt),It=new _M(h),Qt=new bM(h),an=new Iy(q,bt),St=new dM(q,xt,an,bt),je=new MM(q,an,Rt,St),Oe=new PM(q,je,an,Rt),dt=new CM(q,bt,Vt),N=new gM(kt),de=new Gw(h,It,Qt,xt,bt,St,N),re=new c1(h,kt),vn=new Vw,ln=new Zw(xt,bt),st=new hM(h,It,Qt,Mt,Oe,f,o),D=new e1(h,Oe,bt),at=new u1(q,Rt,bt,Mt),ht=new pM(q,xt,Rt,bt),_t=new wM(q,xt,Rt,bt),Rt.programs=de.programs,h.capabilities=bt,h.extensions=xt,h.properties=kt,h.renderLists=vn,h.shadowMap=D,h.state=Mt,h.info=Rt}Ot();const Tt=new l1(h,q);this.xr=Tt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const I=xt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=xt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(I){I!==void 0&&(k=I,this.setSize(P,A,!1))},this.getSize=function(I){return I.set(P,A)},this.setSize=function(I,K,tt=!0){if(Tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=I,A=K,t.width=Math.floor(I*k),t.height=Math.floor(K*k),tt===!0&&(t.style.width=I+"px",t.style.height=K+"px"),this.setViewport(0,0,I,K)},this.getDrawingBufferSize=function(I){return I.set(P*k,A*k).floor()},this.setDrawingBufferSize=function(I,K,tt){P=I,A=K,k=tt,t.width=Math.floor(I*tt),t.height=Math.floor(K*tt),this.setViewport(0,0,I,K)},this.getCurrentViewport=function(I){return I.copy(z)},this.getViewport=function(I){return I.copy(R)},this.setViewport=function(I,K,tt,Y){I.isVector4?R.set(I.x,I.y,I.z,I.w):R.set(I,K,tt,Y),Mt.viewport(z.copy(R).multiplyScalar(k).floor())},this.getScissor=function(I){return I.copy(H)},this.setScissor=function(I,K,tt,Y){I.isVector4?H.set(I.x,I.y,I.z,I.w):H.set(I,K,tt,Y),Mt.scissor(G.copy(H).multiplyScalar(k).floor())},this.getScissorTest=function(){return B},this.setScissorTest=function(I){Mt.setScissorTest(B=I)},this.setOpaqueSort=function(I){L=I},this.setTransparentSort=function(I){T=I},this.getClearColor=function(I){return I.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor.apply(st,arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha.apply(st,arguments)},this.clear=function(I=!0,K=!0,tt=!0){let Y=0;I&&(Y|=16384),K&&(Y|=256),tt&&(Y|=1024),q.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Dt,!1),t.removeEventListener("webglcontextrestored",Pt,!1),t.removeEventListener("webglcontextcreationerror",At,!1),vn.dispose(),ln.dispose(),kt.dispose(),It.dispose(),Qt.dispose(),Oe.dispose(),St.dispose(),at.dispose(),de.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",ft),Tt.removeEventListener("sessionend",yt),J&&(J.dispose(),J=null),wt.stop()};function Dt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),m=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),m=!1;const I=Rt.autoReset,K=D.enabled,tt=D.autoUpdate,Y=D.needsUpdate,ot=D.type;Ot(),Rt.autoReset=I,D.enabled=K,D.autoUpdate=tt,D.needsUpdate=Y,D.type=ot}function At(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Kt(I){const K=I.target;K.removeEventListener("dispose",Kt),se(K)}function se(I){Me(I),kt.remove(I)}function Me(I){const K=kt.get(I).programs;K!==void 0&&(K.forEach(function(tt){de.releaseProgram(tt)}),I.isShaderMaterial&&de.releaseShaderCache(I))}this.renderBufferDirect=function(I,K,tt,Y,ot,Lt){K===null&&(K=rt);const Ft=ot.isMesh&&ot.matrixWorld.determinant()<0,Bt=Ii(I,K,tt,Y,ot);Mt.setMaterial(Y,Ft);let Gt=tt.index,jt=1;Y.wireframe===!0&&(Gt=je.getWireframeAttribute(tt),jt=2);const Yt=tt.drawRange,$t=tt.attributes.position;let ge=Yt.start*jt,$e=(Yt.start+Yt.count)*jt;Lt!==null&&(ge=Math.max(ge,Lt.start*jt),$e=Math.min($e,(Lt.start+Lt.count)*jt)),Gt!==null?(ge=Math.max(ge,0),$e=Math.min($e,Gt.count)):$t!=null&&(ge=Math.max(ge,0),$e=Math.min($e,$t.count));const Te=$e-ge;if(Te<0||Te===1/0)return;St.setup(ot,Y,Bt,tt,Gt);let Fe,le=ht;if(Gt!==null&&(Fe=an.get(Gt),le=_t,le.setIndex(Fe)),ot.isMesh)Y.wireframe===!0?(Mt.setLineWidth(Y.wireframeLinewidth*lt()),le.setMode(1)):le.setMode(4);else if(ot.isLine){let Xt=Y.linewidth;Xt===void 0&&(Xt=1),Mt.setLineWidth(Xt*lt()),ot.isLineSegments?le.setMode(1):ot.isLineLoop?le.setMode(2):le.setMode(3)}else ot.isPoints?le.setMode(0):ot.isSprite&&le.setMode(4);if(ot.isInstancedMesh)le.renderInstances(ge,Te,ot.count);else if(tt.isInstancedBufferGeometry){const Xt=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,lr=Math.min(tt.instanceCount,Xt);le.renderInstances(ge,Te,lr)}else le.render(ge,Te)},this.compile=function(I,K){function tt(Y,ot,Lt){Y.transparent===!0&&Y.side===Ti&&Y.forceSinglePass===!1?(Y.side=Ln,Y.needsUpdate=!0,Be(Y,ot,Lt),Y.side=nr,Y.needsUpdate=!0,Be(Y,ot,Lt),Y.side=Ti):Be(Y,ot,Lt)}p=ln.get(I),p.init(),v.push(p),I.traverseVisible(function(Y){Y.isLight&&Y.layers.test(K.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights(h.useLegacyLights),I.traverse(function(Y){const ot=Y.material;if(ot)if(Array.isArray(ot))for(let Lt=0;Lt<ot.length;Lt++){const Ft=ot[Lt];tt(Ft,I,Y)}else tt(ot,I,Y)}),v.pop(),p=null};let $=null;function it(I){$&&$(I)}function ft(){wt.stop()}function yt(){wt.start()}const wt=new sm;wt.setAnimationLoop(it),typeof self<"u"&&wt.setContext(self),this.setAnimationLoop=function(I){$=I,Tt.setAnimationLoop(I),I===null?wt.stop():wt.start()},Tt.addEventListener("sessionstart",ft),Tt.addEventListener("sessionend",yt),this.render=function(I,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(m===!0)return;I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(K),K=Tt.getCamera()),I.isScene===!0&&I.onBeforeRender(h,I,K,M),p=ln.get(I,v.length),p.init(),v.push(p),ut.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),X.setFromProjectionMatrix(ut),Z=this.localClippingEnabled,W=N.init(this.clippingPlanes,Z),d=vn.get(I,_.length),d.init(),_.push(d),ee(I,K,0,h.sortObjects),d.finish(),h.sortObjects===!0&&d.sort(L,T),W===!0&&N.beginShadows();const tt=p.state.shadowsArray;if(D.render(tt,I,K),W===!0&&N.endShadows(),this.info.autoReset===!0&&this.info.reset(),st.render(d,I),p.setupLights(h.useLegacyLights),K.isArrayCamera){const Y=K.cameras;for(let ot=0,Lt=Y.length;ot<Lt;ot++){const Ft=Y[ot];oe(d,I,Ft,Ft.viewport)}}else oe(d,I,K);M!==null&&(Vt.updateMultisampleRenderTarget(M),Vt.updateRenderTargetMipmap(M)),I.isScene===!0&&I.onAfterRender(h,I,K),St.resetDefaultState(),S=-1,C=null,v.pop(),v.length>0?p=v[v.length-1]:p=null,_.pop(),_.length>0?d=_[_.length-1]:d=null};function ee(I,K,tt,Y){if(I.visible===!1)return;if(I.layers.test(K.layers)){if(I.isGroup)tt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(K);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||X.intersectsSprite(I)){Y&&j.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ut);const Ft=Oe.update(I),Bt=I.material;Bt.visible&&d.push(I,Ft,Bt,tt,j.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(I.isSkinnedMesh&&I.skeleton.frame!==Rt.render.frame&&(I.skeleton.update(),I.skeleton.frame=Rt.render.frame),!I.frustumCulled||X.intersectsObject(I))){Y&&j.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ut);const Ft=Oe.update(I),Bt=I.material;if(Array.isArray(Bt)){const Gt=Ft.groups;for(let jt=0,Yt=Gt.length;jt<Yt;jt++){const $t=Gt[jt],ge=Bt[$t.materialIndex];ge&&ge.visible&&d.push(I,Ft,ge,tt,j.z,$t)}}else Bt.visible&&d.push(I,Ft,Bt,tt,j.z,null)}}const Lt=I.children;for(let Ft=0,Bt=Lt.length;Ft<Bt;Ft++)ee(Lt[Ft],K,tt,Y)}function oe(I,K,tt,Y){const ot=I.opaque,Lt=I.transmissive,Ft=I.transparent;p.setupLightsView(tt),W===!0&&N.setGlobalState(h.clippingPlanes,tt),Lt.length>0&&De(ot,K,tt),Y&&Mt.viewport(z.copy(Y)),ot.length>0&&xn(ot,K,tt),Lt.length>0&&xn(Lt,K,tt),Ft.length>0&&xn(Ft,K,tt),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function De(I,K,tt){const Y=bt.isWebGL2;J===null&&(J=new zr(1024,1024,{generateMipmaps:!0,type:xt.has("EXT_color_buffer_half_float")?po:Nr,minFilter:ho,samples:Y&&s===!0?4:0}));const ot=h.getRenderTarget();h.setRenderTarget(J),h.clear();const Lt=h.toneMapping;h.toneMapping=Ai,xn(I,K,tt),h.toneMapping=Lt,Vt.updateMultisampleRenderTarget(J),Vt.updateRenderTargetMipmap(J),h.setRenderTarget(ot)}function xn(I,K,tt){const Y=K.isScene===!0?K.overrideMaterial:null;for(let ot=0,Lt=I.length;ot<Lt;ot++){const Ft=I[ot],Bt=Ft.object,Gt=Ft.geometry,jt=Y===null?Ft.material:Y,Yt=Ft.group;Bt.layers.test(tt.layers)&&ae(Bt,K,tt,Gt,jt,Yt)}}function ae(I,K,tt,Y,ot,Lt){I.onBeforeRender(h,K,tt,Y,ot,Lt),I.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ot.onBeforeRender(h,K,tt,Y,I,Lt),ot.transparent===!0&&ot.side===Ti&&ot.forceSinglePass===!1?(ot.side=Ln,ot.needsUpdate=!0,h.renderBufferDirect(tt,K,Y,ot,I,Lt),ot.side=nr,ot.needsUpdate=!0,h.renderBufferDirect(tt,K,Y,ot,I,Lt),ot.side=Ti):h.renderBufferDirect(tt,K,Y,ot,I,Lt),I.onAfterRender(h,K,tt,Y,ot,Lt)}function Be(I,K,tt){K.isScene!==!0&&(K=rt);const Y=kt.get(I),ot=p.state.lights,Lt=p.state.shadowsArray,Ft=ot.state.version,Bt=de.getParameters(I,ot.state,Lt,K,tt),Gt=de.getProgramCacheKey(Bt);let jt=Y.programs;Y.environment=I.isMeshStandardMaterial?K.environment:null,Y.fog=K.fog,Y.envMap=(I.isMeshStandardMaterial?Qt:It).get(I.envMap||Y.environment),jt===void 0&&(I.addEventListener("dispose",Kt),jt=new Map,Y.programs=jt);let Yt=jt.get(Gt);if(Yt!==void 0){if(Y.currentProgram===Yt&&Y.lightsStateVersion===Ft)return Un(I,Bt),Yt}else Bt.uniforms=de.getUniforms(I),I.onBuild(tt,Bt,h),I.onBeforeCompile(Bt,h),Yt=de.acquireProgram(Bt,Gt),jt.set(Gt,Yt),Y.uniforms=Bt.uniforms;const $t=Y.uniforms;(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&($t.clippingPlanes=N.uniform),Un(I,Bt),Y.needsLights=Yn(I),Y.lightsStateVersion=Ft,Y.needsLights&&($t.ambientLightColor.value=ot.state.ambient,$t.lightProbe.value=ot.state.probe,$t.directionalLights.value=ot.state.directional,$t.directionalLightShadows.value=ot.state.directionalShadow,$t.spotLights.value=ot.state.spot,$t.spotLightShadows.value=ot.state.spotShadow,$t.rectAreaLights.value=ot.state.rectArea,$t.ltc_1.value=ot.state.rectAreaLTC1,$t.ltc_2.value=ot.state.rectAreaLTC2,$t.pointLights.value=ot.state.point,$t.pointLightShadows.value=ot.state.pointShadow,$t.hemisphereLights.value=ot.state.hemi,$t.directionalShadowMap.value=ot.state.directionalShadowMap,$t.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,$t.spotShadowMap.value=ot.state.spotShadowMap,$t.spotLightMatrix.value=ot.state.spotLightMatrix,$t.spotLightMap.value=ot.state.spotLightMap,$t.pointShadowMap.value=ot.state.pointShadowMap,$t.pointShadowMatrix.value=ot.state.pointShadowMatrix);const ge=Yt.getUniforms(),$e=Sa.seqWithValue(ge.seq,$t);return Y.currentProgram=Yt,Y.uniformsList=$e,Yt}function Un(I,K){const tt=kt.get(I);tt.outputEncoding=K.outputEncoding,tt.instancing=K.instancing,tt.skinning=K.skinning,tt.morphTargets=K.morphTargets,tt.morphNormals=K.morphNormals,tt.morphColors=K.morphColors,tt.morphTargetsCount=K.morphTargetsCount,tt.numClippingPlanes=K.numClippingPlanes,tt.numIntersection=K.numClipIntersection,tt.vertexAlphas=K.vertexAlphas,tt.vertexTangents=K.vertexTangents,tt.toneMapping=K.toneMapping}function Ii(I,K,tt,Y,ot){K.isScene!==!0&&(K=rt),Vt.resetTextureUnits();const Lt=K.fog,Ft=Y.isMeshStandardMaterial?K.environment:null,Bt=M===null?h.outputEncoding:M.isXRRenderTarget===!0?M.texture.encoding:Ur,Gt=(Y.isMeshStandardMaterial?Qt:It).get(Y.envMap||Ft),jt=Y.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Yt=!!Y.normalMap&&!!tt.attributes.tangent,$t=!!tt.morphAttributes.position,ge=!!tt.morphAttributes.normal,$e=!!tt.morphAttributes.color,Te=Y.toneMapped?h.toneMapping:Ai,Fe=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,le=Fe!==void 0?Fe.length:0,Xt=kt.get(Y),lr=p.state.lights;if(W===!0&&(Z===!0||I!==C)){const Xe=I===C&&Y.id===S;N.setState(Y,I,Xe)}let Ee=!1;Y.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==lr.state.version||Xt.outputEncoding!==Bt||ot.isInstancedMesh&&Xt.instancing===!1||!ot.isInstancedMesh&&Xt.instancing===!0||ot.isSkinnedMesh&&Xt.skinning===!1||!ot.isSkinnedMesh&&Xt.skinning===!0||Xt.envMap!==Gt||Y.fog===!0&&Xt.fog!==Lt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==N.numPlanes||Xt.numIntersection!==N.numIntersection)||Xt.vertexAlphas!==jt||Xt.vertexTangents!==Yt||Xt.morphTargets!==$t||Xt.morphNormals!==ge||Xt.morphColors!==$e||Xt.toneMapping!==Te||bt.isWebGL2===!0&&Xt.morphTargetsCount!==le)&&(Ee=!0):(Ee=!0,Xt.__version=Y.version);let zn=Xt.currentProgram;Ee===!0&&(zn=Be(Y,K,ot));let yn=!1,Oi=!1,Fi=!1;const ce=zn.getUniforms(),kn=Xt.uniforms;if(Mt.useProgram(zn.program)&&(yn=!0,Oi=!0,Fi=!0),Y.id!==S&&(S=Y.id,Oi=!0),yn||C!==I){if(ce.setValue(q,"projectionMatrix",I.projectionMatrix),bt.logarithmicDepthBuffer&&ce.setValue(q,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),C!==I&&(C=I,Oi=!0,Fi=!0),Y.isShaderMaterial||Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshStandardMaterial||Y.envMap){const Xe=ce.map.cameraPosition;Xe!==void 0&&Xe.setValue(q,j.setFromMatrixPosition(I.matrixWorld))}(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ce.setValue(q,"isOrthographic",I.isOrthographicCamera===!0),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial||Y.isShadowMaterial||ot.isSkinnedMesh)&&ce.setValue(q,"viewMatrix",I.matrixWorldInverse)}if(ot.isSkinnedMesh){ce.setOptional(q,ot,"bindMatrix"),ce.setOptional(q,ot,"bindMatrixInverse");const Xe=ot.skeleton;Xe&&(bt.floatVertexTextures?(Xe.boneTexture===null&&Xe.computeBoneTexture(),ce.setValue(q,"boneTexture",Xe.boneTexture,Vt),ce.setValue(q,"boneTextureSize",Xe.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const Ns=tt.morphAttributes;if((Ns.position!==void 0||Ns.normal!==void 0||Ns.color!==void 0&&bt.isWebGL2===!0)&&dt.update(ot,tt,zn),(Oi||Xt.receiveShadow!==ot.receiveShadow)&&(Xt.receiveShadow=ot.receiveShadow,ce.setValue(q,"receiveShadow",ot.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(kn.envMap.value=Gt,kn.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),Oi&&(ce.setValue(q,"toneMappingExposure",h.toneMappingExposure),Xt.needsLights&&tl(kn,Fi),Lt&&Y.fog===!0&&re.refreshFogUniforms(kn,Lt),re.refreshMaterialUniforms(kn,Y,k,A,J),Sa.upload(q,Xt.uniformsList,kn,Vt)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Sa.upload(q,Xt.uniformsList,kn,Vt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ce.setValue(q,"center",ot.center),ce.setValue(q,"modelViewMatrix",ot.modelViewMatrix),ce.setValue(q,"normalMatrix",ot.normalMatrix),ce.setValue(q,"modelMatrix",ot.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Xe=Y.uniformsGroups;for(let cr=0,el=Xe.length;cr<el;cr++)if(bt.isWebGL2){const Oo=Xe[cr];at.update(Oo,zn),at.bind(Oo,zn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return zn}function tl(I,K){I.ambientLightColor.needsUpdate=K,I.lightProbe.needsUpdate=K,I.directionalLights.needsUpdate=K,I.directionalLightShadows.needsUpdate=K,I.pointLights.needsUpdate=K,I.pointLightShadows.needsUpdate=K,I.spotLights.needsUpdate=K,I.spotLightShadows.needsUpdate=K,I.rectAreaLights.needsUpdate=K,I.hemisphereLights.needsUpdate=K}function Yn(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(I,K,tt){kt.get(I.texture).__webglTexture=K,kt.get(I.depthTexture).__webglTexture=tt;const Y=kt.get(I);Y.__hasExternalTextures=!0,Y.__hasExternalTextures&&(Y.__autoAllocateDepthBuffer=tt===void 0,Y.__autoAllocateDepthBuffer||xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(I,K){const tt=kt.get(I);tt.__webglFramebuffer=K,tt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(I,K=0,tt=0){M=I,y=K,E=tt;let Y=!0,ot=null,Lt=!1,Ft=!1;if(I){const Gt=kt.get(I);Gt.__useDefaultFramebuffer!==void 0?(Mt.bindFramebuffer(36160,null),Y=!1):Gt.__webglFramebuffer===void 0?Vt.setupRenderTarget(I):Gt.__hasExternalTextures&&Vt.rebindTextures(I,kt.get(I.texture).__webglTexture,kt.get(I.depthTexture).__webglTexture);const jt=I.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Ft=!0);const Yt=kt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(ot=Yt[K],Lt=!0):bt.isWebGL2&&I.samples>0&&Vt.useMultisampledRTT(I)===!1?ot=kt.get(I).__webglMultisampledFramebuffer:ot=Yt,z.copy(I.viewport),G.copy(I.scissor),w=I.scissorTest}else z.copy(R).multiplyScalar(k).floor(),G.copy(H).multiplyScalar(k).floor(),w=B;if(Mt.bindFramebuffer(36160,ot)&&bt.drawBuffers&&Y&&Mt.drawBuffers(I,ot),Mt.viewport(z),Mt.scissor(G),Mt.setScissorTest(w),Lt){const Gt=kt.get(I.texture);q.framebufferTexture2D(36160,36064,34069+K,Gt.__webglTexture,tt)}else if(Ft){const Gt=kt.get(I.texture),jt=K||0;q.framebufferTextureLayer(36160,36064,Gt.__webglTexture,tt||0,jt)}S=-1},this.readRenderTargetPixels=function(I,K,tt,Y,ot,Lt,Ft){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=kt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ft!==void 0&&(Bt=Bt[Ft]),Bt){Mt.bindFramebuffer(36160,Bt);try{const Gt=I.texture,jt=Gt.format,Yt=Gt.type;if(jt!==ei&&Ct.convert(jt)!==q.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const $t=Yt===po&&(xt.has("EXT_color_buffer_half_float")||bt.isWebGL2&&xt.has("EXT_color_buffer_float"));if(Yt!==Nr&&Ct.convert(Yt)!==q.getParameter(35738)&&!(Yt===br&&(bt.isWebGL2||xt.has("OES_texture_float")||xt.has("WEBGL_color_buffer_float")))&&!$t){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=I.width-Y&&tt>=0&&tt<=I.height-ot&&q.readPixels(K,tt,Y,ot,Ct.convert(jt),Ct.convert(Yt),Lt)}finally{const Gt=M!==null?kt.get(M).__webglFramebuffer:null;Mt.bindFramebuffer(36160,Gt)}}},this.copyFramebufferToTexture=function(I,K,tt=0){const Y=Math.pow(2,-tt),ot=Math.floor(K.image.width*Y),Lt=Math.floor(K.image.height*Y);Vt.setTexture2D(K,0),q.copyTexSubImage2D(3553,tt,0,0,I.x,I.y,ot,Lt),Mt.unbindTexture()},this.copyTextureToTexture=function(I,K,tt,Y=0){const ot=K.image.width,Lt=K.image.height,Ft=Ct.convert(tt.format),Bt=Ct.convert(tt.type);Vt.setTexture2D(tt,0),q.pixelStorei(37440,tt.flipY),q.pixelStorei(37441,tt.premultiplyAlpha),q.pixelStorei(3317,tt.unpackAlignment),K.isDataTexture?q.texSubImage2D(3553,Y,I.x,I.y,ot,Lt,Ft,Bt,K.image.data):K.isCompressedTexture?q.compressedTexSubImage2D(3553,Y,I.x,I.y,K.mipmaps[0].width,K.mipmaps[0].height,Ft,K.mipmaps[0].data):q.texSubImage2D(3553,Y,I.x,I.y,Ft,Bt,K.image),Y===0&&tt.generateMipmaps&&q.generateMipmap(3553),Mt.unbindTexture()},this.copyTextureToTexture3D=function(I,K,tt,Y,ot=0){if(h.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Lt=I.max.x-I.min.x+1,Ft=I.max.y-I.min.y+1,Bt=I.max.z-I.min.z+1,Gt=Ct.convert(Y.format),jt=Ct.convert(Y.type);let Yt;if(Y.isData3DTexture)Vt.setTexture3D(Y,0),Yt=32879;else if(Y.isDataArrayTexture)Vt.setTexture2DArray(Y,0),Yt=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}q.pixelStorei(37440,Y.flipY),q.pixelStorei(37441,Y.premultiplyAlpha),q.pixelStorei(3317,Y.unpackAlignment);const $t=q.getParameter(3314),ge=q.getParameter(32878),$e=q.getParameter(3316),Te=q.getParameter(3315),Fe=q.getParameter(32877),le=tt.isCompressedTexture?tt.mipmaps[0]:tt.image;q.pixelStorei(3314,le.width),q.pixelStorei(32878,le.height),q.pixelStorei(3316,I.min.x),q.pixelStorei(3315,I.min.y),q.pixelStorei(32877,I.min.z),tt.isDataTexture||tt.isData3DTexture?q.texSubImage3D(Yt,ot,K.x,K.y,K.z,Lt,Ft,Bt,Gt,jt,le.data):tt.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),q.compressedTexSubImage3D(Yt,ot,K.x,K.y,K.z,Lt,Ft,Bt,Gt,le.data)):q.texSubImage3D(Yt,ot,K.x,K.y,K.z,Lt,Ft,Bt,Gt,jt,le),q.pixelStorei(3314,$t),q.pixelStorei(32878,ge),q.pixelStorei(3316,$e),q.pixelStorei(3315,Te),q.pixelStorei(32877,Fe),ot===0&&Y.generateMipmaps&&q.generateMipmap(Yt),Mt.unbindTexture()},this.initTexture=function(I){I.isCubeTexture?Vt.setTextureCube(I,0):I.isData3DTexture?Vt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Vt.setTexture2DArray(I,0):Vt.setTexture2D(I,0),Mt.unbindTexture()},this.resetState=function(){y=0,E=0,M=null,Mt.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}Object.defineProperties(yu.prototype,{physicallyCorrectLights:{get:function(){return console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights},set:function(i){console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!i}}});class h1 extends yu{}h1.prototype.isWebGL1Renderer=!0;class bu{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new te(t),this.density=e}clone(){return new bu(this.color,this.density)}toJSON(){return{type:"FogExp2",color:this.color.getHex(),density:this.density}}}class d1 extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}get autoUpdate(){return console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate}set autoUpdate(t){console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate=t}}class um extends Do{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Md=new ze,Dc=new gu,pa=new Xa,ma=new nt;class p1 extends on{constructor(t=new Ri,e=new um){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),pa.radius+=s,t.ray.intersectsSphere(pa)===!1)return;Md.copy(r).invert(),Dc.copy(t.ray).applyMatrix4(Md);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=n.index,d=n.attributes.position;if(u!==null){const p=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let v=p,h=_;v<h;v++){const m=u.getX(v);ma.fromBufferAttribute(d,m),wd(ma,m,l,r,t,e,this)}}else{const p=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let v=p,h=_;v<h;v++)ma.fromBufferAttribute(d,v),wd(ma,v,l,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function wd(i,t,e,n,r,s,o){const a=Dc.distanceSqToPoint(i);if(a<e){const l=new nt;Dc.closestPointToPoint(i,l),l.applyMatrix4(n);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}const Td={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class m1{constructor(t,e,n){const r=this;let s=!1,o=0,a=0,l;const u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){a++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,a),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return u.push(f,d),this},this.removeHandler=function(f){const d=u.indexOf(f);return d!==-1&&u.splice(d,2),this},this.getHandler=function(f){for(let d=0,p=u.length;d<p;d+=2){const _=u[d],v=u[d+1];if(_.global&&(_.lastIndex=0),_.test(f))return v}return null}}}const g1=new m1;class fm{constructor(t){this.manager=t!==void 0?t:g1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}class _1 extends fm{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Td.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;const a=go("img");function l(){f(),Td.add(t,this),e&&e(this),s.manager.itemEnd(t)}function u(d){f(),r&&r(d),s.manager.itemError(t),s.manager.itemEnd(t)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",u,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class v1 extends fm{constructor(t){super(t)}load(t,e,n,r){const s=new hn,o=new _1(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}}class x1 extends on{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class y1 extends x1{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class b1{constructor(t,e,n=0,r=1/0){this.ray=new gu(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new _u,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Rc(t,this,n,e),n.sort(Ed),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)Rc(t[r],this,n,e);return n.sort(Ed),n}}function Ed(i,t){return i.distance-t.distance}function Rc(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){const r=i.children;for(let s=0,o=r.length;s<o;s++)Rc(r[s],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mu);function yi(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function hm(i,t){i.prototype=Object.create(t.prototype),i.prototype.constructor=i,i.__proto__=t}/*!
 * GSAP 3.14.1
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Dn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},ws={duration:.5,overwrite:!1,delay:0},Su,Ve,_e,jn=1e8,ie=1/jn,Ic=Math.PI*2,S1=Ic/4,M1=0,dm=Math.sqrt,w1=Math.cos,T1=Math.sin,ke=function(t){return typeof t=="string"},we=function(t){return typeof t=="function"},Li=function(t){return typeof t=="number"},Mu=function(t){return typeof t>"u"},pi=function(t){return typeof t=="object"},dn=function(t){return t!==!1},wu=function(){return typeof window<"u"},ga=function(t){return we(t)||ke(t)},pm=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Ke=Array.isArray,E1=/random\([^)]+\)/g,A1=/,\s*/g,Ad=/(?:-?\.?\d|\.)+/gi,mm=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,us=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Yl=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,gm=/[+-]=-?[.\d]+/,C1=/[^,'"\[\]\s]+/gi,P1=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,be,ai,Oc,Tu,On={},za={},_m,vm=function(t){return(za=Ts(t,On))&&_n},Eu=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},_o=function(t,e){return!e&&console.warn(t)},xm=function(t,e){return t&&(On[t]=e)&&za&&(za[t]=e)||On},vo=function(){return 0},L1={suppressEvents:!0,isStart:!0,kill:!1},Ma={suppressEvents:!0,kill:!1},D1={suppressEvents:!0},Au={},Zi=[],Fc={},ym,wn={},Zl={},Cd=30,wa=[],Cu="",Pu=function(t){var e=t[0],n,r;if(pi(e)||we(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(r=wa.length;r--&&!wa[r].targetTest(e););n=wa[r]}for(r=t.length;r--;)t[r]&&(t[r]._gsap||(t[r]._gsap=new Vm(t[r],n)))||t.splice(r,1);return t},Ar=function(t){return t._gsap||Pu($n(t))[0]._gsap},bm=function(t,e,n){return(n=t[e])&&we(n)?t[e]():Mu(n)&&t.getAttribute&&t.getAttribute(e)||n},pn=function(t,e){return(t=t.split(",")).forEach(e)||t},Ae=function(t){return Math.round(t*1e5)/1e5||0},ye=function(t){return Math.round(t*1e7)/1e7||0},_s=function(t,e){var n=e.charAt(0),r=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+r:n==="-"?t-r:n==="*"?t*r:t/r},R1=function(t,e){for(var n=e.length,r=0;t.indexOf(e[r])<0&&++r<n;);return r<n},ka=function(){var t=Zi.length,e=Zi.slice(0),n,r;for(Fc={},Zi.length=0,n=0;n<t;n++)r=e[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Lu=function(t){return!!(t._initted||t._startAt||t.add)},Sm=function(t,e,n,r){Zi.length&&!Ve&&ka(),t.render(e,n,r||!!(Ve&&e<0&&Lu(t))),Zi.length&&!Ve&&ka()},Mm=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(C1).length<2?e:ke(t)?t.trim():t},wm=function(t){return t},Fn=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},I1=function(t){return function(e,n){for(var r in n)r in e||r==="duration"&&t||r==="ease"||(e[r]=n[r])}},Ts=function(t,e){for(var n in e)t[n]=e[n];return t},Pd=function i(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=pi(e[n])?i(t[n]||(t[n]={}),e[n]):e[n]);return t},Ba=function(t,e){var n={},r;for(r in t)r in e||(n[r]=t[r]);return n},io=function(t){var e=t.parent||be,n=t.keyframes?I1(Ke(t.keyframes)):Fn;if(dn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},O1=function(t,e){for(var n=t.length,r=n===e.length;r&&n--&&t[n]===e[n];);return n<0},Tm=function(t,e,n,r,s){n===void 0&&(n="_first"),r===void 0&&(r="_last");var o=t[r],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[r]=e,e._prev=o,e.parent=e._dp=t,e},Ka=function(t,e,n,r){n===void 0&&(n="_first"),r===void 0&&(r="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[r]===e&&(t[r]=s),e._next=e._prev=e.parent=null},ir=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Cr=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},F1=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Nc=function(t,e,n,r){return t._startAt&&(Ve?t._startAt.revert(Ma):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,r))},N1=function i(t){return!t||t._ts&&i(t.parent)},Ld=function(t){return t._repeat?Es(t._tTime,t=t.duration()+t._rDelay)*t:0},Es=function(t,e){var n=Math.floor(t=ye(t/e));return t&&n===t?n-1:n},Ga=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Ja=function(t){return t._end=ye(t._start+(t._tDur/Math.abs(t._ts||t._rts||ie)||0))},Qa=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=ye(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Ja(t),n._dirty||Cr(n,t)),t},Em=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Ga(t.rawTime(),e),(!e._dur||Io(0,e.totalDuration(),n)-e._tTime>ie)&&e.render(n,!0)),Cr(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-ie}},ci=function(t,e,n,r){return e.parent&&ir(e),e._start=ye((Li(n)?n:n||t!==be?Hn(t,n,e):t._time)+e._delay),e._end=ye(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Tm(t,e,"_first","_last",t._sort?"_start":0),Uc(e)||(t._recent=e),r||Em(t,e),t._ts<0&&Qa(t,t._tTime),t},Am=function(t,e){return(On.ScrollTrigger||Eu("scrollTrigger",e))&&On.ScrollTrigger.create(e,t)},Cm=function(t,e,n,r,s){if(Ru(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!Ve&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&ym!==An.frame)return Zi.push(t),t._lazy=[s,r],1},U1=function i(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||i(e))},Uc=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},z1=function(t,e,n,r){var s=t.ratio,o=e<0||!e&&(!t._start&&U1(t)&&!(!t._initted&&Uc(t))||(t._ts<0||t._dp._ts<0)&&!Uc(t))?0:1,a=t._rDelay,l=0,u,f,d;if(a&&t._repeat&&(l=Io(0,t._tDur,e),f=Es(l,a),t._yoyo&&f&1&&(o=1-o),f!==Es(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||Ve||r||t._zTime===ie||!e&&t._zTime){if(!t._initted&&Cm(t,e,r,n,l))return;for(d=t._zTime,t._zTime=e||(n?ie:0),n||(n=e&&!d),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,u=t._pt;u;)u.r(o,u.d),u=u._next;e<0&&Nc(t,e,n,!0),t._onUpdate&&!n&&Cn(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&Cn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&ir(t,1),!n&&!Ve&&(Cn(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},k1=function(t,e,n){var r;if(n>e)for(r=t._first;r&&r._start<=n;){if(r.data==="isPause"&&r._start>e)return r;r=r._next}else for(r=t._last;r&&r._start>=n;){if(r.data==="isPause"&&r._start<e)return r;r=r._prev}},As=function(t,e,n,r){var s=t._repeat,o=ye(e)||0,a=t._tTime/t._tDur;return a&&!r&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:ye(o*(s+1)+t._rDelay*s):o,a>0&&!r&&Qa(t,t._tTime=t._tDur*a),t.parent&&Ja(t),n||Cr(t.parent,t),t},Dd=function(t){return t instanceof nn?Cr(t):As(t,t._dur)},B1={_start:0,endTime:vo,totalDuration:vo},Hn=function i(t,e,n){var r=t.labels,s=t._recent||B1,o=t.duration()>=jn?s.endTime(!1):t._dur,a,l,u;return ke(e)&&(isNaN(e)||e in r)?(l=e.charAt(0),u=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(u?(a<0?s:n).totalDuration()/100:1)):a<0?(e in r||(r[e]=o),r[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),u&&n&&(l=l/100*(Ke(n)?n[0]:n).totalDuration()),a>1?i(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},ro=function(t,e,n){var r=Li(e[1]),s=(r?2:1)+(t<2?0:1),o=e[s],a,l;if(r&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=dn(l.vars.inherit)&&l.parent;o.immediateRender=dn(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new Le(e[0],o,e[s+1])},ar=function(t,e){return t||t===0?e(t):e},Io=function(t,e,n){return n<t?t:n>e?e:n},Ze=function(t,e){return!ke(t)||!(e=P1.exec(t))?"":e[1]},G1=function(t,e,n){return ar(n,function(r){return Io(t,e,r)})},zc=[].slice,Pm=function(t,e){return t&&pi(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&pi(t[0]))&&!t.nodeType&&t!==ai},H1=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(r){var s;return ke(r)&&!e||Pm(r,1)?(s=n).push.apply(s,$n(r)):n.push(r)})||n},$n=function(t,e,n){return _e&&!e&&_e.selector?_e.selector(t):ke(t)&&!n&&(Oc||!Cs())?zc.call((e||Tu).querySelectorAll(t),0):Ke(t)?H1(t,n):Pm(t)?zc.call(t,0):t?[t]:[]},kc=function(t){return t=$n(t)[0]||_o("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return $n(e,n.querySelectorAll?n:n===t?_o("Invalid scope")||Tu.createElement("div"):t)}},Lm=function(t){return t.sort(function(){return .5-Math.random()})},Dm=function(t){if(we(t))return t;var e=pi(t)?t:{each:t},n=Pr(e.ease),r=e.from||0,s=parseFloat(e.base)||0,o={},a=r>0&&r<1,l=isNaN(r)||a,u=e.axis,f=r,d=r;return ke(r)?f=d={center:.5,edges:.5,end:1}[r]||0:!a&&l&&(f=r[0],d=r[1]),function(p,_,v){var h=(v||e).length,m=o[h],y,E,M,S,C,z,G,w,P;if(!m){if(P=e.grid==="auto"?0:(e.grid||[1,jn])[1],!P){for(G=-jn;G<(G=v[P++].getBoundingClientRect().left)&&P<h;);P<h&&P--}for(m=o[h]=[],y=l?Math.min(P,h)*f-.5:r%P,E=P===jn?0:l?h*d/P-.5:r/P|0,G=0,w=jn,z=0;z<h;z++)M=z%P-y,S=E-(z/P|0),m[z]=C=u?Math.abs(u==="y"?S:M):dm(M*M+S*S),C>G&&(G=C),C<w&&(w=C);r==="random"&&Lm(m),m.max=G-w,m.min=w,m.v=h=(parseFloat(e.amount)||parseFloat(e.each)*(P>h?h-1:u?u==="y"?h/P:P:Math.max(P,h/P))||0)*(r==="edges"?-1:1),m.b=h<0?s-h:s,m.u=Ze(e.amount||e.each)||0,n=n&&h<0?Gm(n):n}return h=(m[p]-m.min)/m.max||0,ye(m.b+(n?n(h):h)*m.v)+m.u}},Bc=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var r=ye(Math.round(parseFloat(n)/t)*t*e);return(r-r%1)/e+(Li(n)?0:Ze(n))}},Rm=function(t,e){var n=Ke(t),r,s;return!n&&pi(t)&&(r=n=t.radius||jn,t.values?(t=$n(t.values),(s=!Li(t[0]))&&(r*=r)):t=Bc(t.increment)),ar(e,n?we(t)?function(o){return s=t(o),Math.abs(s-o)<=r?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),u=jn,f=0,d=t.length,p,_;d--;)s?(p=t[d].x-a,_=t[d].y-l,p=p*p+_*_):p=Math.abs(t[d]-a),p<u&&(u=p,f=d);return f=!r||u<=r?t[f]:o,s||f===o||Li(o)?f:f+Ze(o)}:Bc(t))},Im=function(t,e,n,r){return ar(Ke(t)?!e:n===!0?!!(n=0):!r,function(){return Ke(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(r=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*r)/r})},W1=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(r){return e.reduce(function(s,o){return o(s)},r)}},V1=function(t,e){return function(n){return t(parseFloat(n))+(e||Ze(n))}},j1=function(t,e,n){return Fm(t,e,0,1,n)},Om=function(t,e,n){return ar(n,function(r){return t[~~e(r)]})},$1=function i(t,e,n){var r=e-t;return Ke(t)?Om(t,i(0,t.length),e):ar(n,function(s){return(r+(s-t)%r)%r+t})},X1=function i(t,e,n){var r=e-t,s=r*2;return Ke(t)?Om(t,i(0,t.length-1),e):ar(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>r?s-o:o)})},xo=function(t){return t.replace(E1,function(e){var n=e.indexOf("[")+1,r=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(A1);return Im(n?r:+r[0],n?0:+r[1],+r[2]||1e-5)})},Fm=function(t,e,n,r,s){var o=e-t,a=r-n;return ar(s,function(l){return n+((l-t)/o*a||0)})},q1=function i(t,e,n,r){var s=isNaN(t+e)?0:function(_){return(1-_)*t+_*e};if(!s){var o=ke(t),a={},l,u,f,d,p;if(n===!0&&(r=1)&&(n=null),o)t={p:t},e={p:e};else if(Ke(t)&&!Ke(e)){for(f=[],d=t.length,p=d-2,u=1;u<d;u++)f.push(i(t[u-1],t[u]));d--,s=function(v){v*=d;var h=Math.min(p,~~v);return f[h](v-h)},n=e}else r||(t=Ts(Ke(t)?[]:{},t));if(!f){for(l in e)Du.call(a,t,l,"get",e[l]);s=function(v){return Fu(v,a)||(o?t.p:t)}}}return ar(n,s)},Rd=function(t,e,n){var r=t.labels,s=jn,o,a,l;for(o in r)a=r[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},Cn=function(t,e,n){var r=t.vars,s=r[e],o=_e,a=t._ctx,l,u,f;if(s)return l=r[e+"Params"],u=r.callbackScope||t,n&&Zi.length&&ka(),a&&(_e=a),f=l?s.apply(u,l):s.call(u),_e=o,f},to=function(t){return ir(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Ve),t.progress()<1&&Cn(t,"onInterrupt"),t},fs,Nm=[],Um=function(t){if(t)if(t=!t.name&&t.default||t,wu()||t.headless){var e=t.name,n=we(t),r=e&&!n&&t.init?function(){this._props=[]}:t,s={init:vo,render:Fu,add:Du,kill:uT,modifier:cT,rawVars:0},o={targetTest:0,get:0,getSetter:Ou,aliases:{},register:0};if(Cs(),t!==r){if(wn[e])return;Fn(r,Fn(Ba(t,s),o)),Ts(r.prototype,Ts(s,Ba(t,o))),wn[r.prop=e]=r,t.targetTest&&(wa.push(r),Au[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}xm(e,r),t.register&&t.register(_n,r,mn)}else Nm.push(t)},ne=255,eo={aqua:[0,ne,ne],lime:[0,ne,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,ne],navy:[0,0,128],white:[ne,ne,ne],olive:[128,128,0],yellow:[ne,ne,0],orange:[ne,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[ne,0,0],pink:[ne,192,203],cyan:[0,ne,ne],transparent:[ne,ne,ne,0]},Kl=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*ne+.5|0},zm=function(t,e,n){var r=t?Li(t)?[t>>16,t>>8&ne,t&ne]:0:eo.black,s,o,a,l,u,f,d,p,_,v;if(!r){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),eo[t])r=eo[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return r=parseInt(t.substr(1,6),16),[r>>16,r>>8&ne,r&ne,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),r=[t>>16,t>>8&ne,t&ne]}else if(t.substr(0,3)==="hsl"){if(r=v=t.match(Ad),!e)l=+r[0]%360/360,u=+r[1]/100,f=+r[2]/100,o=f<=.5?f*(u+1):f+u-f*u,s=f*2-o,r.length>3&&(r[3]*=1),r[0]=Kl(l+1/3,s,o),r[1]=Kl(l,s,o),r[2]=Kl(l-1/3,s,o);else if(~t.indexOf("="))return r=t.match(mm),n&&r.length<4&&(r[3]=1),r}else r=t.match(Ad)||eo.transparent;r=r.map(Number)}return e&&!v&&(s=r[0]/ne,o=r[1]/ne,a=r[2]/ne,d=Math.max(s,o,a),p=Math.min(s,o,a),f=(d+p)/2,d===p?l=u=0:(_=d-p,u=f>.5?_/(2-d-p):_/(d+p),l=d===s?(o-a)/_+(o<a?6:0):d===o?(a-s)/_+2:(s-o)/_+4,l*=60),r[0]=~~(l+.5),r[1]=~~(u*100+.5),r[2]=~~(f*100+.5)),n&&r.length<4&&(r[3]=1),r},km=function(t){var e=[],n=[],r=-1;return t.split(Ki).forEach(function(s){var o=s.match(us)||[];e.push.apply(e,o),n.push(r+=o.length+1)}),e.c=n,e},Id=function(t,e,n){var r="",s=(t+r).match(Ki),o=e?"hsla(":"rgba(",a=0,l,u,f,d;if(!s)return t;if(s=s.map(function(p){return(p=zm(p,e,1))&&o+(e?p[0]+","+p[1]+"%,"+p[2]+"%,"+p[3]:p.join(","))+")"}),n&&(f=km(t),l=n.c,l.join(r)!==f.c.join(r)))for(u=t.replace(Ki,"1").split(us),d=u.length-1;a<d;a++)r+=u[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(f.length?f:s.length?s:n).shift());if(!u)for(u=t.split(Ki),d=u.length-1;a<d;a++)r+=u[a]+s[a];return r+u[d]},Ki=function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in eo)i+="|"+t+"\\b";return new RegExp(i+")","gi")}(),Y1=/hsl[a]?\(/,Bm=function(t){var e=t.join(" "),n;if(Ki.lastIndex=0,Ki.test(e))return n=Y1.test(e),t[1]=Id(t[1],n),t[0]=Id(t[0],n,km(t[1])),!0},yo,An=function(){var i=Date.now,t=500,e=33,n=i(),r=n,s=1e3/240,o=s,a=[],l,u,f,d,p,_,v=function h(m){var y=i()-r,E=m===!0,M,S,C,z;if((y>t||y<0)&&(n+=y-e),r+=y,C=r-n,M=C-o,(M>0||E)&&(z=++d.frame,p=C-d.time*1e3,d.time=C=C/1e3,o+=M+(M>=s?4:s-M),S=1),E||(l=u(h)),S)for(_=0;_<a.length;_++)a[_](C,p,z,m)};return d={time:0,frame:0,tick:function(){v(!0)},deltaRatio:function(m){return p/(1e3/(m||60))},wake:function(){_m&&(!Oc&&wu()&&(ai=Oc=window,Tu=ai.document||{},On.gsap=_n,(ai.gsapVersions||(ai.gsapVersions=[])).push(_n.version),vm(za||ai.GreenSockGlobals||!ai.gsap&&ai||{}),Nm.forEach(Um)),f=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),u=f||function(m){return setTimeout(m,o-d.time*1e3+1|0)},yo=1,v(2))},sleep:function(){(f?cancelAnimationFrame:clearTimeout)(l),yo=0,u=vo},lagSmoothing:function(m,y){t=m||1/0,e=Math.min(y||33,t)},fps:function(m){s=1e3/(m||240),o=d.time*1e3+s},add:function(m,y,E){var M=y?function(S,C,z,G){m(S,C,z,G),d.remove(M)}:m;return d.remove(m),a[E?"unshift":"push"](M),Cs(),M},remove:function(m,y){~(y=a.indexOf(m))&&a.splice(y,1)&&_>=y&&_--},_listeners:a},d}(),Cs=function(){return!yo&&An.wake()},Zt={},Z1=/^[\d.\-M][\d.\-,\s]/,K1=/["']/g,J1=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),r=n[0],s=1,o=n.length,a,l,u;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,u=l.substr(0,a),e[r]=isNaN(u)?u.replace(K1,"").trim():+u,r=l.substr(a+1).trim();return e},Q1=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),r=t.indexOf("(",e);return t.substring(e,~r&&r<n?t.indexOf(")",n+1):n)},tT=function(t){var e=(t+"").split("("),n=Zt[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[J1(e[1])]:Q1(t).split(",").map(Mm)):Zt._CE&&Z1.test(t)?Zt._CE("",t):n},Gm=function(t){return function(e){return 1-t(1-e)}},Hm=function i(t,e){for(var n=t._first,r;n;)n instanceof nn?i(n,e):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==e&&(n.timeline?i(n.timeline,e):(r=n._ease,n._ease=n._yEase,n._yEase=r,n._yoyo=e)),n=n._next},Pr=function(t,e){return t&&(we(t)?t:Zt[t]||tT(t))||e},Gr=function(t,e,n,r){n===void 0&&(n=function(l){return 1-e(1-l)}),r===void 0&&(r=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:r},o;return pn(t,function(a){Zt[a]=On[a]=s,Zt[o=a.toLowerCase()]=n;for(var l in s)Zt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Zt[a+"."+l]=s[l]}),s},Wm=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Jl=function i(t,e,n){var r=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/Ic*(Math.asin(1/r)||0),a=function(f){return f===1?1:r*Math.pow(2,-10*f)*T1((f-o)*s)+1},l=t==="out"?a:t==="in"?function(u){return 1-a(1-u)}:Wm(a);return s=Ic/s,l.config=function(u,f){return i(t,u,f)},l},Ql=function i(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},r=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:Wm(n);return r.config=function(s){return i(t,s)},r};pn("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,t){var e=t<5?t+1:t;Gr(i+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});Zt.Linear.easeNone=Zt.none=Zt.Linear.easeIn;Gr("Elastic",Jl("in"),Jl("out"),Jl());(function(i,t){var e=1/t,n=2*e,r=2.5*e,s=function(a){return a<e?i*a*a:a<n?i*Math.pow(a-1.5/t,2)+.75:a<r?i*(a-=2.25/t)*a+.9375:i*Math.pow(a-2.625/t,2)+.984375};Gr("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Gr("Expo",function(i){return Math.pow(2,10*(i-1))*i+i*i*i*i*i*i*(1-i)});Gr("Circ",function(i){return-(dm(1-i*i)-1)});Gr("Sine",function(i){return i===1?1:-w1(i*S1)+1});Gr("Back",Ql("in"),Ql("out"),Ql());Zt.SteppedEase=Zt.steps=On.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,r=t+(e?0:1),s=e?1:0,o=1-ie;return function(a){return((r*Io(0,o,a)|0)+s)*n}}};ws.ease=Zt["quad.out"];pn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return Cu+=i+","+i+"Params,"});var Vm=function(t,e){this.id=M1++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:bm,this.set=e?e.getSetter:Ou},bo=function(){function i(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,As(this,+e.duration,1,1),this.data=e.data,_e&&(this._ctx=_e,_e.data.push(this)),yo||An.wake()}var t=i.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,As(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,r){if(Cs(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Qa(this,n),!s._dp||s.parent||Em(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&ci(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===ie||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Sm(this,n,r)),this},t.time=function(n,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Ld(this))%(this._dur+this._rDelay)||(n?this._dur:0),r):this._time},t.totalProgress=function(n,r){return arguments.length?this.totalTime(this.totalDuration()*n,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Ld(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,r):this._repeat?Es(this._tTime,s)+1:1},t.timeScale=function(n,r){if(!arguments.length)return this._rts===-ie?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Ga(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-ie?0:this._rts,this.totalTime(Io(-Math.abs(this._delay),this.totalDuration(),s),r!==!1),Ja(this),F1(this)},t.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Cs(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==ie&&(this._tTime-=ie)))),this):this._ps},t.startTime=function(n){if(arguments.length){this._start=ye(n);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&ci(r,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(dn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var r=this.parent||this._dp;return r?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Ga(r.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=D1);var r=Ve;return Ve=n,Lu(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Ve=r,this},t.globalTime=function(n){for(var r=this,s=arguments.length?n:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Dd(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var r=this._time;return this._rDelay=n,Dd(this),r?this.time(r):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,r){return this.totalTime(Hn(this,n),dn(r))},t.restart=function(n,r){return this.play().totalTime(n?-this._delay:0,dn(r)),this._dur||(this._zTime=-ie),this},t.play=function(n,r){return n!=null&&this.seek(n,r),this.reversed(!1).paused(!1)},t.reverse=function(n,r){return n!=null&&this.seek(n||this.totalDuration(),r),this.reversed(!0).paused(!1)},t.pause=function(n,r){return n!=null&&this.seek(n,r),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-ie:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-ie,this},t.isActive=function(){var n=this.parent||this._dp,r=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=r&&s<this.endTime(!0)-ie)},t.eventCallback=function(n,r,s){var o=this.vars;return arguments.length>1?(r?(o[n]=r,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=r)):delete o[n],this):o[n]},t.then=function(n){var r=this,s=r._prom;return new Promise(function(o){var a=we(n)?n:wm,l=function(){var f=r.then;r.then=null,s&&s(),we(a)&&(a=a(r))&&(a.then||a===r)&&(r.then=f),o(a),r.then=f};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},t.kill=function(){to(this)},i}();Fn(bo.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-ie,_prom:0,_ps:!1,_rts:1});var nn=function(i){hm(t,i);function t(n,r){var s;return n===void 0&&(n={}),s=i.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=dn(n.sortChildren),be&&ci(n.parent||be,yi(s),r),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Am(yi(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(r,s,o){return ro(0,arguments,this),this},e.from=function(r,s,o){return ro(1,arguments,this),this},e.fromTo=function(r,s,o,a){return ro(2,arguments,this),this},e.set=function(r,s,o){return s.duration=0,s.parent=this,io(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Le(r,s,Hn(this,o),1),this},e.call=function(r,s,o){return ci(this,Le.delayedCall(0,r,s),o)},e.staggerTo=function(r,s,o,a,l,u,f){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=u,o.onCompleteParams=f,o.parent=this,new Le(r,o,Hn(this,l)),this},e.staggerFrom=function(r,s,o,a,l,u,f){return o.runBackwards=1,io(o).immediateRender=dn(o.immediateRender),this.staggerTo(r,s,o,a,l,u,f)},e.staggerFromTo=function(r,s,o,a,l,u,f,d){return a.startAt=o,io(a).immediateRender=dn(a.immediateRender),this.staggerTo(r,s,a,l,u,f,d)},e.render=function(r,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,u=this._dur,f=r<=0?0:ye(r),d=this._zTime<0!=r<0&&(this._initted||!u),p,_,v,h,m,y,E,M,S,C,z,G;if(this!==be&&f>l&&r>=0&&(f=l),f!==this._tTime||o||d){if(a!==this._time&&u&&(f+=this._time-a,r+=this._time-a),p=f,S=this._start,M=this._ts,y=!M,d&&(u||(a=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(z=this._yoyo,m=u+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(m*100+r,s,o);if(p=ye(f%m),f===l?(h=this._repeat,p=u):(C=ye(f/m),h=~~C,h&&h===C&&(p=u,h--),p>u&&(p=u)),C=Es(this._tTime,m),!a&&this._tTime&&C!==h&&this._tTime-C*m-this._dur<=0&&(C=h),z&&h&1&&(p=u-p,G=1),h!==C&&!this._lock){var w=z&&C&1,P=w===(z&&h&1);if(h<C&&(w=!w),a=w?0:f%u?u:f,this._lock=1,this.render(a||(G?0:ye(h*m)),s,!u)._lock=0,this._tTime=f,!s&&this.parent&&Cn(this,"onRepeat"),this.vars.repeatRefresh&&!G&&(this.invalidate()._lock=1,C=h),a&&a!==this._time||y!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(u=this._dur,l=this._tDur,P&&(this._lock=2,a=w?u:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!G&&this.invalidate()),this._lock=0,!this._ts&&!y)return this;Hm(this,G)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(E=k1(this,ye(a),ye(p)),E&&(f-=p-(p=E._start))),this._tTime=f,this._time=p,this._act=!M,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,a=0),!a&&f&&u&&!s&&!C&&(Cn(this,"onStart"),this._tTime!==f))return this;if(p>=a&&r>=0)for(_=this._first;_;){if(v=_._next,(_._act||p>=_._start)&&_._ts&&E!==_){if(_.parent!==this)return this.render(r,s,o);if(_.render(_._ts>0?(p-_._start)*_._ts:(_._dirty?_.totalDuration():_._tDur)+(p-_._start)*_._ts,s,o),p!==this._time||!this._ts&&!y){E=0,v&&(f+=this._zTime=-ie);break}}_=v}else{_=this._last;for(var A=r<0?r:p;_;){if(v=_._prev,(_._act||A<=_._end)&&_._ts&&E!==_){if(_.parent!==this)return this.render(r,s,o);if(_.render(_._ts>0?(A-_._start)*_._ts:(_._dirty?_.totalDuration():_._tDur)+(A-_._start)*_._ts,s,o||Ve&&Lu(_)),p!==this._time||!this._ts&&!y){E=0,v&&(f+=this._zTime=A?-ie:ie);break}}_=v}}if(E&&!s&&(this.pause(),E.render(p>=a?0:-ie)._zTime=p>=a?1:-1,this._ts))return this._start=S,Ja(this),this.render(r,s,o);this._onUpdate&&!s&&Cn(this,"onUpdate",!0),(f===l&&this._tTime>=this.totalDuration()||!f&&a)&&(S===this._start||Math.abs(M)!==Math.abs(this._ts))&&(this._lock||((r||!u)&&(f===l&&this._ts>0||!f&&this._ts<0)&&ir(this,1),!s&&!(r<0&&!a)&&(f||a||!l)&&(Cn(this,f===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(r,s){var o=this;if(Li(s)||(s=Hn(this,s,r)),!(r instanceof bo)){if(Ke(r))return r.forEach(function(a){return o.add(a,s)}),this;if(ke(r))return this.addLabel(r,s);if(we(r))r=Le.delayedCall(0,r);else return this}return this!==r?ci(this,r,s):this},e.getChildren=function(r,s,o,a){r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-jn);for(var l=[],u=this._first;u;)u._start>=a&&(u instanceof Le?s&&l.push(u):(o&&l.push(u),r&&l.push.apply(l,u.getChildren(!0,s,o)))),u=u._next;return l},e.getById=function(r){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===r)return s[o]},e.remove=function(r){return ke(r)?this.removeLabel(r):we(r)?this.killTweensOf(r):(r.parent===this&&Ka(this,r),r===this._recent&&(this._recent=this._last),Cr(this))},e.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=ye(An.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),i.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},e.addLabel=function(r,s){return this.labels[r]=Hn(this,s),this},e.removeLabel=function(r){return delete this.labels[r],this},e.addPause=function(r,s,o){var a=Le.delayedCall(0,s||vo,o);return a.data="isPause",this._hasPause=1,ci(this,a,Hn(this,r))},e.removePause=function(r){var s=this._first;for(r=Hn(this,r);s;)s._start===r&&s.data==="isPause"&&ir(s),s=s._next},e.killTweensOf=function(r,s,o){for(var a=this.getTweensOf(r,o),l=a.length;l--;)ji!==a[l]&&a[l].kill(r,s);return this},e.getTweensOf=function(r,s){for(var o=[],a=$n(r),l=this._first,u=Li(s),f;l;)l instanceof Le?R1(l._targets,a)&&(u?(!ji||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(f=l.getTweensOf(a,s)).length&&o.push.apply(o,f),l=l._next;return o},e.tweenTo=function(r,s){s=s||{};var o=this,a=Hn(o,r),l=s,u=l.startAt,f=l.onStart,d=l.onStartParams,p=l.immediateRender,_,v=Le.to(o,Fn({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(u&&"time"in u?u.time:o._time))/o.timeScale())||ie,onStart:function(){if(o.pause(),!_){var m=s.duration||Math.abs((a-(u&&"time"in u?u.time:o._time))/o.timeScale());v._dur!==m&&As(v,m,0,1).render(v._time,!0,!0),_=1}f&&f.apply(v,d||[])}},s));return p?v.render(0):v},e.tweenFromTo=function(r,s,o){return this.tweenTo(s,Fn({startAt:{time:Hn(this,r)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(r){return r===void 0&&(r=this._time),Rd(this,Hn(this,r))},e.previousLabel=function(r){return r===void 0&&(r=this._time),Rd(this,Hn(this,r),1)},e.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+ie)},e.shiftChildren=function(r,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,u;for(r=ye(r);a;)a._start>=o&&(a._start+=r,a._end+=r),a=a._next;if(s)for(u in l)l[u]>=o&&(l[u]+=r);return Cr(this)},e.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return i.prototype.invalidate.call(this,r)},e.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),Cr(this)},e.totalDuration=function(r){var s=0,o=this,a=o._last,l=jn,u,f,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-r:r));if(o._dirty){for(d=o.parent;a;)u=a._prev,a._dirty&&a.totalDuration(),f=a._start,f>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,ci(o,a,f-a._delay,1)._lock=0):l=f,f<0&&a._ts&&(s-=f,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=ye(f/o._ts),o._time-=f,o._tTime-=f),o.shiftChildren(-f,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=u;As(o,o===be&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(r){if(be._ts&&(Sm(be,Ga(r,be)),ym=An.frame),An.frame>=Cd){Cd+=Dn.autoSleep||120;var s=be._first;if((!s||!s._ts)&&Dn.autoSleep&&An._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||An.sleep()}}},t}(bo);Fn(nn.prototype,{_lock:0,_hasPause:0,_forcing:0});var eT=function(t,e,n,r,s,o,a){var l=new mn(this._pt,t,e,0,1,Zm,null,s),u=0,f=0,d,p,_,v,h,m,y,E;for(l.b=n,l.e=r,n+="",r+="",(y=~r.indexOf("random("))&&(r=xo(r)),o&&(E=[n,r],o(E,t,e),n=E[0],r=E[1]),p=n.match(Yl)||[];d=Yl.exec(r);)v=d[0],h=r.substring(u,d.index),_?_=(_+1)%5:h.substr(-5)==="rgba("&&(_=1),v!==p[f++]&&(m=parseFloat(p[f-1])||0,l._pt={_next:l._pt,p:h||f===1?h:",",s:m,c:v.charAt(1)==="="?_s(m,v)-m:parseFloat(v)-m,m:_&&_<4?Math.round:0},u=Yl.lastIndex);return l.c=u<r.length?r.substring(u,r.length):"",l.fp=a,(gm.test(r)||y)&&(l.e=0),this._pt=l,l},Du=function(t,e,n,r,s,o,a,l,u,f){we(r)&&(r=r(s||0,t,o));var d=t[e],p=n!=="get"?n:we(d)?u?t[e.indexOf("set")||!we(t["get"+e.substr(3)])?e:"get"+e.substr(3)](u):t[e]():d,_=we(d)?u?oT:qm:Iu,v;if(ke(r)&&(~r.indexOf("random(")&&(r=xo(r)),r.charAt(1)==="="&&(v=_s(p,r)+(Ze(p)||0),(v||v===0)&&(r=v))),!f||p!==r||Gc)return!isNaN(p*r)&&r!==""?(v=new mn(this._pt,t,e,+p||0,r-(p||0),typeof d=="boolean"?lT:Ym,0,_),u&&(v.fp=u),a&&v.modifier(a,this,t),this._pt=v):(!d&&!(e in t)&&Eu(e,r),eT.call(this,t,e,p,r,_,l||Dn.stringFilter,u))},nT=function(t,e,n,r,s){if(we(t)&&(t=so(t,s,e,n,r)),!pi(t)||t.style&&t.nodeType||Ke(t)||pm(t))return ke(t)?so(t,s,e,n,r):t;var o={},a;for(a in t)o[a]=so(t[a],s,e,n,r);return o},jm=function(t,e,n,r,s,o){var a,l,u,f;if(wn[t]&&(a=new wn[t]).init(s,a.rawVars?e[t]:nT(e[t],r,s,o,n),n,r,o)!==!1&&(n._pt=l=new mn(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==fs))for(u=n._ptLookup[n._targets.indexOf(s)],f=a._props.length;f--;)u[a._props[f]]=l;return a},ji,Gc,Ru=function i(t,e,n){var r=t.vars,s=r.ease,o=r.startAt,a=r.immediateRender,l=r.lazy,u=r.onUpdate,f=r.runBackwards,d=r.yoyoEase,p=r.keyframes,_=r.autoRevert,v=t._dur,h=t._startAt,m=t._targets,y=t.parent,E=y&&y.data==="nested"?y.vars.targets:m,M=t._overwrite==="auto"&&!Su,S=t.timeline,C,z,G,w,P,A,k,L,T,R,H,B,X;if(S&&(!p||!s)&&(s="none"),t._ease=Pr(s,ws.ease),t._yEase=d?Gm(Pr(d===!0?s:d,ws.ease)):0,d&&t._yoyo&&!t._repeat&&(d=t._yEase,t._yEase=t._ease,t._ease=d),t._from=!S&&!!r.runBackwards,!S||p&&!r.stagger){if(L=m[0]?Ar(m[0]).harness:0,B=L&&r[L.prop],C=Ba(r,Au),h&&(h._zTime<0&&h.progress(1),e<0&&f&&a&&!_?h.render(-1,!0):h.revert(f&&v?Ma:L1),h._lazy=0),o){if(ir(t._startAt=Le.set(m,Fn({data:"isStart",overwrite:!1,parent:y,immediateRender:!0,lazy:!h&&dn(l),startAt:null,delay:0,onUpdate:u&&function(){return Cn(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Ve||!a&&!_)&&t._startAt.revert(Ma),a&&v&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(f&&v&&!h){if(e&&(a=!1),G=Fn({overwrite:!1,data:"isFromStart",lazy:a&&!h&&dn(l),immediateRender:a,stagger:0,parent:y},C),B&&(G[L.prop]=B),ir(t._startAt=Le.set(m,G)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Ve?t._startAt.revert(Ma):t._startAt.render(-1,!0)),t._zTime=e,!a)i(t._startAt,ie,ie);else if(!e)return}for(t._pt=t._ptCache=0,l=v&&dn(l)||l&&!v,z=0;z<m.length;z++){if(P=m[z],k=P._gsap||Pu(m)[z]._gsap,t._ptLookup[z]=R={},Fc[k.id]&&Zi.length&&ka(),H=E===m?z:E.indexOf(P),L&&(T=new L).init(P,B||C,t,H,E)!==!1&&(t._pt=w=new mn(t._pt,P,T.name,0,1,T.render,T,0,T.priority),T._props.forEach(function(W){R[W]=w}),T.priority&&(A=1)),!L||B)for(G in C)wn[G]&&(T=jm(G,C,t,H,P,E))?T.priority&&(A=1):R[G]=w=Du.call(t,P,G,"get",C[G],H,E,0,r.stringFilter);t._op&&t._op[z]&&t.kill(P,t._op[z]),M&&t._pt&&(ji=t,be.killTweensOf(P,R,t.globalTime(e)),X=!t.parent,ji=0),t._pt&&l&&(Fc[k.id]=1)}A&&Km(t),t._onInit&&t._onInit(t)}t._onUpdate=u,t._initted=(!t._op||t._pt)&&!X,p&&e<=0&&S.render(jn,!0,!0)},iT=function(t,e,n,r,s,o,a,l){var u=(t._pt&&t._ptCache||(t._ptCache={}))[e],f,d,p,_;if(!u)for(u=t._ptCache[e]=[],p=t._ptLookup,_=t._targets.length;_--;){if(f=p[_][e],f&&f.d&&f.d._pt)for(f=f.d._pt;f&&f.p!==e&&f.fp!==e;)f=f._next;if(!f)return Gc=1,t.vars[e]="+=0",Ru(t,a),Gc=0,l?_o(e+" not eligible for reset"):1;u.push(f)}for(_=u.length;_--;)d=u[_],f=d._pt||d,f.s=(r||r===0)&&!s?r:f.s+(r||0)+o*f.c,f.c=n-f.s,d.e&&(d.e=Ae(n)+Ze(d.e)),d.b&&(d.b=f.s+Ze(d.b))},rT=function(t,e){var n=t[0]?Ar(t[0]).harness:0,r=n&&n.aliases,s,o,a,l;if(!r)return e;s=Ts({},e);for(o in r)if(o in s)for(l=r[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},sT=function(t,e,n,r){var s=e.ease||r||"power1.inOut",o,a;if(Ke(e))a=n[t]||(n[t]=[]),e.forEach(function(l,u){return a.push({t:u/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},so=function(t,e,n,r,s){return we(t)?t.call(e,n,r,s):ke(t)&&~t.indexOf("random(")?xo(t):t},$m=Cu+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Xm={};pn($m+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return Xm[i]=1});var Le=function(i){hm(t,i);function t(n,r,s,o){var a;typeof r=="number"&&(s.duration=r,r=s,s=null),a=i.call(this,o?r:io(r))||this;var l=a.vars,u=l.duration,f=l.delay,d=l.immediateRender,p=l.stagger,_=l.overwrite,v=l.keyframes,h=l.defaults,m=l.scrollTrigger,y=l.yoyoEase,E=r.parent||be,M=(Ke(n)||pm(n)?Li(n[0]):"length"in r)?[n]:$n(n),S,C,z,G,w,P,A,k;if(a._targets=M.length?Pu(M):_o("GSAP target "+n+" not found. https://gsap.com",!Dn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=_,v||p||ga(u)||ga(f)){if(r=a.vars,S=a.timeline=new nn({data:"nested",defaults:h||{},targets:E&&E.data==="nested"?E.vars.targets:M}),S.kill(),S.parent=S._dp=yi(a),S._start=0,p||ga(u)||ga(f)){if(G=M.length,A=p&&Dm(p),pi(p))for(w in p)~$m.indexOf(w)&&(k||(k={}),k[w]=p[w]);for(C=0;C<G;C++)z=Ba(r,Xm),z.stagger=0,y&&(z.yoyoEase=y),k&&Ts(z,k),P=M[C],z.duration=+so(u,yi(a),C,P,M),z.delay=(+so(f,yi(a),C,P,M)||0)-a._delay,!p&&G===1&&z.delay&&(a._delay=f=z.delay,a._start+=f,z.delay=0),S.to(P,z,A?A(C,P,M):0),S._ease=Zt.none;S.duration()?u=f=0:a.timeline=0}else if(v){io(Fn(S.vars.defaults,{ease:"none"})),S._ease=Pr(v.ease||r.ease||"none");var L=0,T,R,H;if(Ke(v))v.forEach(function(B){return S.to(M,B,">")}),S.duration();else{z={};for(w in v)w==="ease"||w==="easeEach"||sT(w,v[w],z,v.easeEach);for(w in z)for(T=z[w].sort(function(B,X){return B.t-X.t}),L=0,C=0;C<T.length;C++)R=T[C],H={ease:R.e,duration:(R.t-(C?T[C-1].t:0))/100*u},H[w]=R.v,S.to(M,H,L),L+=H.duration;S.duration()<u&&S.to({},{duration:u-S.duration()})}}u||a.duration(u=S.duration())}else a.timeline=0;return _===!0&&!Su&&(ji=yi(a),be.killTweensOf(M),ji=0),ci(E,yi(a),s),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(d||!u&&!v&&a._start===ye(E._time)&&dn(d)&&N1(yi(a))&&E.data!=="nested")&&(a._tTime=-ie,a.render(Math.max(0,-f)||0)),m&&Am(yi(a),m),a}var e=t.prototype;return e.render=function(r,s,o){var a=this._time,l=this._tDur,u=this._dur,f=r<0,d=r>l-ie&&!f?l:r<ie?0:r,p,_,v,h,m,y,E,M,S;if(!u)z1(this,r,s,o);else if(d!==this._tTime||!r||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==f||this._lazy){if(p=d,M=this.timeline,this._repeat){if(h=u+this._rDelay,this._repeat<-1&&f)return this.totalTime(h*100+r,s,o);if(p=ye(d%h),d===l?(v=this._repeat,p=u):(m=ye(d/h),v=~~m,v&&v===m?(p=u,v--):p>u&&(p=u)),y=this._yoyo&&v&1,y&&(S=this._yEase,p=u-p),m=Es(this._tTime,h),p===a&&!o&&this._initted&&v===m)return this._tTime=d,this;v!==m&&(M&&this._yEase&&Hm(M,y),this.vars.repeatRefresh&&!y&&!this._lock&&p!==h&&this._initted&&(this._lock=o=1,this.render(ye(h*v),!0).invalidate()._lock=0))}if(!this._initted){if(Cm(this,f?r:p,o,s,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&v!==m))return this;if(u!==this._dur)return this.render(r,s,o)}if(this._tTime=d,this._time=p,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=E=(S||this._ease)(p/u),this._from&&(this.ratio=E=1-E),!a&&d&&!s&&!m&&(Cn(this,"onStart"),this._tTime!==d))return this;for(_=this._pt;_;)_.r(E,_.d),_=_._next;M&&M.render(r<0?r:M._dur*M._ease(p/this._dur),s,o)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(f&&Nc(this,r,s,o),Cn(this,"onUpdate")),this._repeat&&v!==m&&this.vars.onRepeat&&!s&&this.parent&&Cn(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(f&&!this._onUpdate&&Nc(this,r,!0,!0),(r||!u)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&ir(this,1),!s&&!(f&&!a)&&(d||a||y)&&(Cn(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),i.prototype.invalidate.call(this,r)},e.resetTo=function(r,s,o,a,l){yo||An.wake(),this._ts||this.play();var u=Math.min(this._dur,(this._dp._time-this._start)*this._ts),f;return this._initted||Ru(this,u),f=this._ease(u/this._dur),iT(this,r,s,o,a,f,u,l)?this.resetTo(r,s,o,a,1):(Qa(this,0),this.parent||Tm(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?to(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Ve),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,ji&&ji.vars.overwrite!==!0)._first||to(this),this.parent&&o!==this.timeline.totalDuration()&&As(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=r?$n(r):a,u=this._ptLookup,f=this._pt,d,p,_,v,h,m,y;if((!s||s==="all")&&O1(a,l))return s==="all"&&(this._pt=0),to(this);for(d=this._op=this._op||[],s!=="all"&&(ke(s)&&(h={},pn(s,function(E){return h[E]=1}),s=h),s=rT(a,s)),y=a.length;y--;)if(~l.indexOf(a[y])){p=u[y],s==="all"?(d[y]=s,v=p,_={}):(_=d[y]=d[y]||{},v=s);for(h in v)m=p&&p[h],m&&((!("kill"in m.d)||m.d.kill(h)===!0)&&Ka(this,m,"_pt"),delete p[h]),_!=="all"&&(_[h]=1)}return this._initted&&!this._pt&&f&&to(this),this},t.to=function(r,s){return new t(r,s,arguments[2])},t.from=function(r,s){return ro(1,arguments)},t.delayedCall=function(r,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(r,s,o){return ro(2,arguments)},t.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(r,s)},t.killTweensOf=function(r,s,o){return be.killTweensOf(r,s,o)},t}(bo);Fn(Le.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});pn("staggerTo,staggerFrom,staggerFromTo",function(i){Le[i]=function(){var t=new nn,e=zc.call(arguments,0);return e.splice(i==="staggerFromTo"?5:4,0,0),t[i].apply(t,e)}});var Iu=function(t,e,n){return t[e]=n},qm=function(t,e,n){return t[e](n)},oT=function(t,e,n,r){return t[e](r.fp,n)},aT=function(t,e,n){return t.setAttribute(e,n)},Ou=function(t,e){return we(t[e])?qm:Mu(t[e])&&t.setAttribute?aT:Iu},Ym=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},lT=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Zm=function(t,e){var n=e._pt,r="";if(!t&&e.b)r=e.b;else if(t===1&&e.e)r=e.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+r,n=n._next;r+=e.c}e.set(e.t,e.p,r,e)},Fu=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},cT=function(t,e,n,r){for(var s=this._pt,o;s;)o=s._next,s.p===r&&s.modifier(t,e,n),s=o},uT=function(t){for(var e=this._pt,n,r;e;)r=e._next,e.p===t&&!e.op||e.op===t?Ka(this,e,"_pt"):e.dep||(n=1),e=r;return!n},fT=function(t,e,n,r){r.mSet(t,e,r.m.call(r.tween,n,r.mt),r)},Km=function(t){for(var e=t._pt,n,r,s,o;e;){for(n=e._next,r=s;r&&r.pr>e.pr;)r=r._next;(e._prev=r?r._prev:o)?e._prev._next=e:s=e,(e._next=r)?r._prev=e:o=e,e=n}t._pt=s},mn=function(){function i(e,n,r,s,o,a,l,u,f){this.t=n,this.s=s,this.c=o,this.p=r,this.r=a||Ym,this.d=l||this,this.set=u||Iu,this.pr=f||0,this._next=e,e&&(e._prev=this)}var t=i.prototype;return t.modifier=function(n,r,s){this.mSet=this.mSet||this.set,this.set=fT,this.m=n,this.mt=s,this.tween=r},i}();pn(Cu+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(i){return Au[i]=1});On.TweenMax=On.TweenLite=Le;On.TimelineLite=On.TimelineMax=nn;be=new nn({sortChildren:!1,defaults:ws,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Dn.stringFilter=Bm;var Lr=[],Ta={},hT=[],Od=0,dT=0,tc=function(t){return(Ta[t]||hT).map(function(e){return e()})},Hc=function(){var t=Date.now(),e=[];t-Od>2&&(tc("matchMediaInit"),Lr.forEach(function(n){var r=n.queries,s=n.conditions,o,a,l,u;for(a in r)o=ai.matchMedia(r[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,u=1);u&&(n.revert(),l&&e.push(n))}),tc("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(r){return n.add(null,r)})}),Od=t,tc("matchMedia"))},Jm=function(){function i(e,n){this.selector=n&&kc(n),this.data=[],this._r=[],this.isReverted=!1,this.id=dT++,e&&this.add(e)}var t=i.prototype;return t.add=function(n,r,s){we(n)&&(s=r,r=n,n=we);var o=this,a=function(){var u=_e,f=o.selector,d;return u&&u!==o&&u.data.push(o),s&&(o.selector=kc(s)),_e=o,d=r.apply(o,arguments),we(d)&&o._r.push(d),_e=u,o.selector=f,o.isReverted=!1,d};return o.last=a,n===we?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var r=_e;_e=null,n(this),_e=r},t.getTweens=function(){var n=[];return this.data.forEach(function(r){return r instanceof i?n.push.apply(n,r.getTweens()):r instanceof Le&&!(r.parent&&r.parent.data==="nested")&&n.push(r)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,r){var s=this;if(n?function(){for(var a=s.getTweens(),l=s.data.length,u;l--;)u=s.data[l],u.data==="isFlip"&&(u.revert(),u.getChildren(!0,!0,!1).forEach(function(f){return a.splice(a.indexOf(f),1)}));for(a.map(function(f){return{g:f._dur||f._delay||f._sat&&!f._sat.vars.immediateRender?f.globalTime(0):-1/0,t:f}}).sort(function(f,d){return d.g-f.g||-1/0}).forEach(function(f){return f.t.revert(n)}),l=s.data.length;l--;)u=s.data[l],u instanceof nn?u.data!=="nested"&&(u.scrollTrigger&&u.scrollTrigger.revert(),u.kill()):!(u instanceof Le)&&u.revert&&u.revert(n);s._r.forEach(function(f){return f(n,s)}),s.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),r)for(var o=Lr.length;o--;)Lr[o].id===this.id&&Lr.splice(o,1)},t.revert=function(n){this.kill(n||{})},i}(),pT=function(){function i(e){this.contexts=[],this.scope=e,_e&&_e.data.push(this)}var t=i.prototype;return t.add=function(n,r,s){pi(n)||(n={matches:n});var o=new Jm(0,s||this.scope),a=o.conditions={},l,u,f;_e&&!o.selector&&(o.selector=_e.selector),this.contexts.push(o),r=o.add("onMatch",r),o.queries=n;for(u in n)u==="all"?f=1:(l=ai.matchMedia(n[u]),l&&(Lr.indexOf(o)<0&&Lr.push(o),(a[u]=l.matches)&&(f=1),l.addListener?l.addListener(Hc):l.addEventListener("change",Hc)));return f&&r(o,function(d){return o.add(null,d)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(r){return r.kill(n,!0)})},i}(),Ha={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(r){return Um(r)})},timeline:function(t){return new nn(t)},getTweensOf:function(t,e){return be.getTweensOf(t,e)},getProperty:function(t,e,n,r){ke(t)&&(t=$n(t)[0]);var s=Ar(t||{}).get,o=n?wm:Mm;return n==="native"&&(n=""),t&&(e?o((wn[e]&&wn[e].get||s)(t,e,n,r)):function(a,l,u){return o((wn[a]&&wn[a].get||s)(t,a,l,u))})},quickSetter:function(t,e,n){if(t=$n(t),t.length>1){var r=t.map(function(f){return _n.quickSetter(f,e,n)}),s=r.length;return function(f){for(var d=s;d--;)r[d](f)}}t=t[0]||{};var o=wn[e],a=Ar(t),l=a.harness&&(a.harness.aliases||{})[e]||e,u=o?function(f){var d=new o;fs._pt=0,d.init(t,n?f+n:f,fs,0,[t]),d.render(1,d),fs._pt&&Fu(1,fs)}:a.set(t,l);return o?u:function(f){return u(t,l,n?f+n:f,a,1)}},quickTo:function(t,e,n){var r,s=_n.to(t,Fn((r={},r[e]="+=0.1",r.paused=!0,r.stagger=0,r),n||{})),o=function(l,u,f){return s.resetTo(e,l,u,f)};return o.tween=s,o},isTweening:function(t){return be.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Pr(t.ease,ws.ease)),Pd(ws,t||{})},config:function(t){return Pd(Dn,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,r=t.plugins,s=t.defaults,o=t.extendTimeline;(r||"").split(",").forEach(function(a){return a&&!wn[a]&&!On[a]&&_o(e+" effect requires "+a+" plugin.")}),Zl[e]=function(a,l,u){return n($n(a),Fn(l||{},s),u)},o&&(nn.prototype[e]=function(a,l,u){return this.add(Zl[e](a,pi(l)?l:(u=l)&&{},this),u)})},registerEase:function(t,e){Zt[t]=Pr(e)},parseEase:function(t,e){return arguments.length?Pr(t,e):Zt},getById:function(t){return be.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new nn(t),r,s;for(n.smoothChildTiming=dn(t.smoothChildTiming),be.remove(n),n._dp=0,n._time=n._tTime=be._time,r=be._first;r;)s=r._next,(e||!(!r._dur&&r instanceof Le&&r.vars.onComplete===r._targets[0]))&&ci(n,r,r._start-r._delay),r=s;return ci(be,n,0),n},context:function(t,e){return t?new Jm(t,e):_e},matchMedia:function(t){return new pT(t)},matchMediaRefresh:function(){return Lr.forEach(function(t){var e=t.conditions,n,r;for(r in e)e[r]&&(e[r]=!1,n=1);n&&t.revert()})||Hc()},addEventListener:function(t,e){var n=Ta[t]||(Ta[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Ta[t],r=n&&n.indexOf(e);r>=0&&n.splice(r,1)},utils:{wrap:$1,wrapYoyo:X1,distribute:Dm,random:Im,snap:Rm,normalize:j1,getUnit:Ze,clamp:G1,splitColor:zm,toArray:$n,selector:kc,mapRange:Fm,pipe:W1,unitize:V1,interpolate:q1,shuffle:Lm},install:vm,effects:Zl,ticker:An,updateRoot:nn.updateRoot,plugins:wn,globalTimeline:be,core:{PropTween:mn,globals:xm,Tween:Le,Timeline:nn,Animation:bo,getCache:Ar,_removeLinkedListItem:Ka,reverting:function(){return Ve},context:function(t){return t&&_e&&(_e.data.push(t),t._ctx=_e),_e},suppressOverwrites:function(t){return Su=t}}};pn("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return Ha[i]=Le[i]});An.add(nn.updateRoot);fs=Ha.to({},{duration:0});var mT=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},gT=function(t,e){var n=t._targets,r,s,o;for(r in e)for(s=n.length;s--;)o=t._ptLookup[s][r],o&&(o=o.d)&&(o._pt&&(o=mT(o,r)),o&&o.modifier&&o.modifier(e[r],t,n[s],r))},ec=function(t,e){return{name:t,headless:1,rawVars:1,init:function(r,s,o){o._onInit=function(a){var l,u;if(ke(s)&&(l={},pn(s,function(f){return l[f]=1}),s=l),e){l={};for(u in s)l[u]=e(s[u]);s=l}gT(a,s)}}}},_n=Ha.registerPlugin({name:"attr",init:function(t,e,n,r,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],r,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)Ve?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},ec("roundProps",Bc),ec("modifiers"),ec("snap",Rm))||Ha;Le.version=nn.version=_n.version="3.14.1";_m=1;wu()&&Cs();Zt.Power0;Zt.Power1;Zt.Power2;Zt.Power3;Zt.Power4;Zt.Linear;Zt.Quad;Zt.Cubic;Zt.Quart;Zt.Quint;Zt.Strong;Zt.Elastic;Zt.Back;Zt.SteppedEase;Zt.Bounce;Zt.Sine;Zt.Expo;Zt.Circ;/*!
 * CSSPlugin 3.14.1
 * https://gsap.com
 *
 * Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Fd,$i,vs,Nu,Sr,Nd,Uu,_T=function(){return typeof window<"u"},Di={},vr=180/Math.PI,xs=Math.PI/180,is=Math.atan2,Ud=1e8,zu=/([A-Z])/g,vT=/(left|right|width|margin|padding|x)/i,xT=/[\s,\(]\S/,fi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Wc=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},yT=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},bT=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},ST=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},MT=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},Qm=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},tg=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},wT=function(t,e,n){return t.style[e]=n},TT=function(t,e,n){return t.style.setProperty(e,n)},ET=function(t,e,n){return t._gsap[e]=n},AT=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},CT=function(t,e,n,r,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},PT=function(t,e,n,r,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},Se="transform",gn=Se+"Origin",LT=function i(t,e){var n=this,r=this.target,s=r.style,o=r._gsap;if(t in Di&&s){if(this.tfm=this.tfm||{},t!=="transform")t=fi[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=bi(r,a)}):this.tfm[t]=o.x?o[t]:bi(r,t),t===gn&&(this.tfm.zOrigin=o.zOrigin);else return fi.transform.split(",").forEach(function(a){return i.call(n,a,e)});if(this.props.indexOf(Se)>=0)return;o.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(gn,e,"")),t=Se}(s||e)&&this.props.push(t,e,s[t])},eg=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},DT=function(){var t=this.props,e=this.target,n=e.style,r=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(zu,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)r[o]=this.tfm[o];r.svg&&(r.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=Uu(),(!s||!s.isStart)&&!n[Se]&&(eg(n),r.zOrigin&&n[gn]&&(n[gn]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},ng=function(t,e){var n={target:t,props:[],revert:DT,save:LT};return t._gsap||_n.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(r){return n.save(r)}),n},ig,Vc=function(t,e){var n=$i.createElementNS?$i.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):$i.createElement(t);return n&&n.style?n:$i.createElement(t)},Pn=function i(t,e,n){var r=getComputedStyle(t);return r[e]||r.getPropertyValue(e.replace(zu,"-$1").toLowerCase())||r.getPropertyValue(e)||!n&&i(t,Ps(e)||e,1)||""},zd="O,Moz,ms,Ms,Webkit".split(","),Ps=function(t,e,n){var r=e||Sr,s=r.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(zd[o]+t in s););return o<0?null:(o===3?"ms":o>=0?zd[o]:"")+t},jc=function(){_T()&&window.document&&(Fd=window,$i=Fd.document,vs=$i.documentElement,Sr=Vc("div")||{style:{}},Vc("div"),Se=Ps(Se),gn=Se+"Origin",Sr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",ig=!!Ps("perspective"),Uu=_n.core.reverting,Nu=1)},kd=function(t){var e=t.ownerSVGElement,n=Vc("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=t.cloneNode(!0),s;r.style.display="block",n.appendChild(r),vs.appendChild(n);try{s=r.getBBox()}catch{}return n.removeChild(r),vs.removeChild(n),s},Bd=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},rg=function(t){var e,n;try{e=t.getBBox()}catch{e=kd(t),n=1}return e&&(e.width||e.height)||n||(e=kd(t)),e&&!e.width&&!e.x&&!e.y?{x:+Bd(t,["x","cx","x1"])||0,y:+Bd(t,["y","cy","y1"])||0,width:0,height:0}:e},sg=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&rg(t))},rr=function(t,e){if(e){var n=t.style,r;e in Di&&e!==gn&&(e=Se),n.removeProperty?(r=e.substr(0,2),(r==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(r==="--"?e:e.replace(zu,"-$1").toLowerCase())):n.removeAttribute(e)}},Xi=function(t,e,n,r,s,o){var a=new mn(t._pt,e,n,0,1,o?tg:Qm);return t._pt=a,a.b=r,a.e=s,t._props.push(n),a},Gd={deg:1,rad:1,turn:1},RT={grid:1,flex:1},sr=function i(t,e,n,r){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Sr.style,l=vT.test(e),u=t.tagName.toLowerCase()==="svg",f=(u?"client":"offset")+(l?"Width":"Height"),d=100,p=r==="px",_=r==="%",v,h,m,y;if(r===o||!s||Gd[r]||Gd[o])return s;if(o!=="px"&&!p&&(s=i(t,e,n,"px")),y=t.getCTM&&sg(t),(_||o==="%")&&(Di[e]||~e.indexOf("adius")))return v=y?t.getBBox()[l?"width":"height"]:t[f],Ae(_?s/v*d:s/100*v);if(a[l?"width":"height"]=d+(p?o:r),h=r!=="rem"&&~e.indexOf("adius")||r==="em"&&t.appendChild&&!u?t:t.parentNode,y&&(h=(t.ownerSVGElement||{}).parentNode),(!h||h===$i||!h.appendChild)&&(h=$i.body),m=h._gsap,m&&_&&m.width&&l&&m.time===An.time&&!m.uncache)return Ae(s/m.width*d);if(_&&(e==="height"||e==="width")){var E=t.style[e];t.style[e]=d+r,v=t[f],E?t.style[e]=E:rr(t,e)}else(_||o==="%")&&!RT[Pn(h,"display")]&&(a.position=Pn(t,"position")),h===t&&(a.position="static"),h.appendChild(Sr),v=Sr[f],h.removeChild(Sr),a.position="absolute";return l&&_&&(m=Ar(h),m.time=An.time,m.width=h[f]),Ae(p?v*s/d:v&&s?d/v*s:0)},bi=function(t,e,n,r){var s;return Nu||jc(),e in fi&&e!=="transform"&&(e=fi[e],~e.indexOf(",")&&(e=e.split(",")[0])),Di[e]&&e!=="transform"?(s=Mo(t,r),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:Va(Pn(t,gn))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=Wa[e]&&Wa[e](t,e,n)||Pn(t,e)||bm(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?sr(t,e,s,n)+n:s},IT=function(t,e,n,r){if(!n||n==="none"){var s=Ps(e,t,1),o=s&&Pn(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=Pn(t,"borderTopColor"))}var a=new mn(this._pt,t.style,e,0,1,Zm),l=0,u=0,f,d,p,_,v,h,m,y,E,M,S,C;if(a.b=n,a.e=r,n+="",r+="",r.substring(0,6)==="var(--"&&(r=Pn(t,r.substring(4,r.indexOf(")")))),r==="auto"&&(h=t.style[e],t.style[e]=r,r=Pn(t,e)||r,h?t.style[e]=h:rr(t,e)),f=[n,r],Bm(f),n=f[0],r=f[1],p=n.match(us)||[],C=r.match(us)||[],C.length){for(;d=us.exec(r);)m=d[0],E=r.substring(l,d.index),v?v=(v+1)%5:(E.substr(-5)==="rgba("||E.substr(-5)==="hsla(")&&(v=1),m!==(h=p[u++]||"")&&(_=parseFloat(h)||0,S=h.substr((_+"").length),m.charAt(1)==="="&&(m=_s(_,m)+S),y=parseFloat(m),M=m.substr((y+"").length),l=us.lastIndex-M.length,M||(M=M||Dn.units[e]||S,l===r.length&&(r+=M,a.e+=M)),S!==M&&(_=sr(t,e,h,M)||0),a._pt={_next:a._pt,p:E||u===1?E:",",s:_,c:y-_,m:v&&v<4||e==="zIndex"?Math.round:0});a.c=l<r.length?r.substring(l,r.length):""}else a.r=e==="display"&&r==="none"?tg:Qm;return gm.test(r)&&(a.e=0),this._pt=a,a},Hd={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},OT=function(t){var e=t.split(" "),n=e[0],r=e[1]||"50%";return(n==="top"||n==="bottom"||r==="left"||r==="right")&&(t=n,n=r,r=t),e[0]=Hd[n]||n,e[1]=Hd[r]||r,e.join(" ")},FT=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,r=n.style,s=e.u,o=n._gsap,a,l,u;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),u=s.length;--u>-1;)a=s[u],Di[a]&&(l=1,a=a==="transformOrigin"?gn:Se),rr(n,a);l&&(rr(n,Se),o&&(o.svg&&n.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",Mo(n,1),o.uncache=1,eg(r)))}},Wa={clearProps:function(t,e,n,r,s){if(s.data!=="isFromStart"){var o=t._pt=new mn(t._pt,e,n,0,0,FT);return o.u=r,o.pr=-10,o.tween=s,t._props.push(n),1}}},So=[1,0,0,1,0,0],og={},ag=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Wd=function(t){var e=Pn(t,Se);return ag(e)?So:e.substr(7).match(mm).map(Ae)},ku=function(t,e){var n=t._gsap||Ar(t),r=t.style,s=Wd(t),o,a,l,u;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?So:s):(s===So&&!t.offsetParent&&t!==vs&&!n.svg&&(l=r.display,r.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(u=1,a=t.nextElementSibling,vs.appendChild(t)),s=Wd(t),l?r.display=l:rr(t,"display"),u&&(a?o.insertBefore(t,a):o?o.appendChild(t):vs.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},$c=function(t,e,n,r,s,o){var a=t._gsap,l=s||ku(t,!0),u=a.xOrigin||0,f=a.yOrigin||0,d=a.xOffset||0,p=a.yOffset||0,_=l[0],v=l[1],h=l[2],m=l[3],y=l[4],E=l[5],M=e.split(" "),S=parseFloat(M[0])||0,C=parseFloat(M[1])||0,z,G,w,P;n?l!==So&&(G=_*m-v*h)&&(w=S*(m/G)+C*(-h/G)+(h*E-m*y)/G,P=S*(-v/G)+C*(_/G)-(_*E-v*y)/G,S=w,C=P):(z=rg(t),S=z.x+(~M[0].indexOf("%")?S/100*z.width:S),C=z.y+(~(M[1]||M[0]).indexOf("%")?C/100*z.height:C)),r||r!==!1&&a.smooth?(y=S-u,E=C-f,a.xOffset=d+(y*_+E*h)-y,a.yOffset=p+(y*v+E*m)-E):a.xOffset=a.yOffset=0,a.xOrigin=S,a.yOrigin=C,a.smooth=!!r,a.origin=e,a.originIsAbsolute=!!n,t.style[gn]="0px 0px",o&&(Xi(o,a,"xOrigin",u,S),Xi(o,a,"yOrigin",f,C),Xi(o,a,"xOffset",d,a.xOffset),Xi(o,a,"yOffset",p,a.yOffset)),t.setAttribute("data-svg-origin",S+" "+C)},Mo=function(t,e){var n=t._gsap||new Vm(t);if("x"in n&&!e&&!n.uncache)return n;var r=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),u=Pn(t,gn)||"0",f,d,p,_,v,h,m,y,E,M,S,C,z,G,w,P,A,k,L,T,R,H,B,X,W,Z,J,ut,j,rt,lt,q;return f=d=p=h=m=y=E=M=S=0,_=v=1,n.svg=!!(t.getCTM&&sg(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[Se]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Se]!=="none"?l[Se]:"")),r.scale=r.rotate=r.translate="none"),G=ku(t,n.svg),n.svg&&(n.uncache?(W=t.getBBox(),u=n.xOrigin-W.x+"px "+(n.yOrigin-W.y)+"px",X=""):X=!e&&t.getAttribute("data-svg-origin"),$c(t,X||u,!!X||n.originIsAbsolute,n.smooth!==!1,G)),C=n.xOrigin||0,z=n.yOrigin||0,G!==So&&(k=G[0],L=G[1],T=G[2],R=G[3],f=H=G[4],d=B=G[5],G.length===6?(_=Math.sqrt(k*k+L*L),v=Math.sqrt(R*R+T*T),h=k||L?is(L,k)*vr:0,E=T||R?is(T,R)*vr+h:0,E&&(v*=Math.abs(Math.cos(E*xs))),n.svg&&(f-=C-(C*k+z*T),d-=z-(C*L+z*R))):(q=G[6],rt=G[7],J=G[8],ut=G[9],j=G[10],lt=G[11],f=G[12],d=G[13],p=G[14],w=is(q,j),m=w*vr,w&&(P=Math.cos(-w),A=Math.sin(-w),X=H*P+J*A,W=B*P+ut*A,Z=q*P+j*A,J=H*-A+J*P,ut=B*-A+ut*P,j=q*-A+j*P,lt=rt*-A+lt*P,H=X,B=W,q=Z),w=is(-T,j),y=w*vr,w&&(P=Math.cos(-w),A=Math.sin(-w),X=k*P-J*A,W=L*P-ut*A,Z=T*P-j*A,lt=R*A+lt*P,k=X,L=W,T=Z),w=is(L,k),h=w*vr,w&&(P=Math.cos(w),A=Math.sin(w),X=k*P+L*A,W=H*P+B*A,L=L*P-k*A,B=B*P-H*A,k=X,H=W),m&&Math.abs(m)+Math.abs(h)>359.9&&(m=h=0,y=180-y),_=Ae(Math.sqrt(k*k+L*L+T*T)),v=Ae(Math.sqrt(B*B+q*q)),w=is(H,B),E=Math.abs(w)>2e-4?w*vr:0,S=lt?1/(lt<0?-lt:lt):0),n.svg&&(X=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!ag(Pn(t,Se)),X&&t.setAttribute("transform",X))),Math.abs(E)>90&&Math.abs(E)<270&&(s?(_*=-1,E+=h<=0?180:-180,h+=h<=0?180:-180):(v*=-1,E+=E<=0?180:-180)),e=e||n.uncache,n.x=f-((n.xPercent=f&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-f)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=d-((n.yPercent=d&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-d)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=p+o,n.scaleX=Ae(_),n.scaleY=Ae(v),n.rotation=Ae(h)+a,n.rotationX=Ae(m)+a,n.rotationY=Ae(y)+a,n.skewX=E+a,n.skewY=M+a,n.transformPerspective=S+o,(n.zOrigin=parseFloat(u.split(" ")[2])||!e&&n.zOrigin||0)&&(r[gn]=Va(u)),n.xOffset=n.yOffset=0,n.force3D=Dn.force3D,n.renderTransform=n.svg?UT:ig?lg:NT,n.uncache=0,n},Va=function(t){return(t=t.split(" "))[0]+" "+t[1]},nc=function(t,e,n){var r=Ze(e);return Ae(parseFloat(e)+parseFloat(sr(t,"x",n+"px",r)))+r},NT=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,lg(t,e)},pr="0deg",Zs="0px",mr=") ",lg=function(t,e){var n=e||this,r=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,u=n.rotation,f=n.rotationY,d=n.rotationX,p=n.skewX,_=n.skewY,v=n.scaleX,h=n.scaleY,m=n.transformPerspective,y=n.force3D,E=n.target,M=n.zOrigin,S="",C=y==="auto"&&t&&t!==1||y===!0;if(M&&(d!==pr||f!==pr)){var z=parseFloat(f)*xs,G=Math.sin(z),w=Math.cos(z),P;z=parseFloat(d)*xs,P=Math.cos(z),o=nc(E,o,G*P*-M),a=nc(E,a,-Math.sin(z)*-M),l=nc(E,l,w*P*-M+M)}m!==Zs&&(S+="perspective("+m+mr),(r||s)&&(S+="translate("+r+"%, "+s+"%) "),(C||o!==Zs||a!==Zs||l!==Zs)&&(S+=l!==Zs||C?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+mr),u!==pr&&(S+="rotate("+u+mr),f!==pr&&(S+="rotateY("+f+mr),d!==pr&&(S+="rotateX("+d+mr),(p!==pr||_!==pr)&&(S+="skew("+p+", "+_+mr),(v!==1||h!==1)&&(S+="scale("+v+", "+h+mr),E.style[Se]=S||"translate(0, 0)"},UT=function(t,e){var n=e||this,r=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,u=n.skewX,f=n.skewY,d=n.scaleX,p=n.scaleY,_=n.target,v=n.xOrigin,h=n.yOrigin,m=n.xOffset,y=n.yOffset,E=n.forceCSS,M=parseFloat(o),S=parseFloat(a),C,z,G,w,P;l=parseFloat(l),u=parseFloat(u),f=parseFloat(f),f&&(f=parseFloat(f),u+=f,l+=f),l||u?(l*=xs,u*=xs,C=Math.cos(l)*d,z=Math.sin(l)*d,G=Math.sin(l-u)*-p,w=Math.cos(l-u)*p,u&&(f*=xs,P=Math.tan(u-f),P=Math.sqrt(1+P*P),G*=P,w*=P,f&&(P=Math.tan(f),P=Math.sqrt(1+P*P),C*=P,z*=P)),C=Ae(C),z=Ae(z),G=Ae(G),w=Ae(w)):(C=d,w=p,z=G=0),(M&&!~(o+"").indexOf("px")||S&&!~(a+"").indexOf("px"))&&(M=sr(_,"x",o,"px"),S=sr(_,"y",a,"px")),(v||h||m||y)&&(M=Ae(M+v-(v*C+h*G)+m),S=Ae(S+h-(v*z+h*w)+y)),(r||s)&&(P=_.getBBox(),M=Ae(M+r/100*P.width),S=Ae(S+s/100*P.height)),P="matrix("+C+","+z+","+G+","+w+","+M+","+S+")",_.setAttribute("transform",P),E&&(_.style[Se]=P)},zT=function(t,e,n,r,s){var o=360,a=ke(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?vr:1),u=l-r,f=r+u+"deg",d,p;return a&&(d=s.split("_")[1],d==="short"&&(u%=o,u!==u%(o/2)&&(u+=u<0?o:-o)),d==="cw"&&u<0?u=(u+o*Ud)%o-~~(u/o)*o:d==="ccw"&&u>0&&(u=(u-o*Ud)%o-~~(u/o)*o)),t._pt=p=new mn(t._pt,e,n,r,u,yT),p.e=f,p.u="deg",t._props.push(n),p},Vd=function(t,e){for(var n in e)t[n]=e[n];return t},kT=function(t,e,n){var r=Vd({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,u,f,d,p,_,v;r.svg?(u=n.getAttribute("transform"),n.setAttribute("transform",""),o[Se]=e,a=Mo(n,1),rr(n,Se),n.setAttribute("transform",u)):(u=getComputedStyle(n)[Se],o[Se]=e,a=Mo(n,1),o[Se]=u);for(l in Di)u=r[l],f=a[l],u!==f&&s.indexOf(l)<0&&(_=Ze(u),v=Ze(f),d=_!==v?sr(n,l,u,v):parseFloat(u),p=parseFloat(f),t._pt=new mn(t._pt,a,l,d,p-d,Wc),t._pt.u=v||0,t._props.push(l));Vd(a,r)};pn("padding,margin,Width,Radius",function(i,t){var e="Top",n="Right",r="Bottom",s="Left",o=(t<3?[e,n,r,s]:[e+s,e+n,r+n,r+s]).map(function(a){return t<2?i+a:"border"+a+i});Wa[t>1?"border"+i:i]=function(a,l,u,f,d){var p,_;if(arguments.length<4)return p=o.map(function(v){return bi(a,v,u)}),_=p.join(" "),_.split(p[0]).length===5?p[0]:_;p=(f+"").split(" "),_={},o.forEach(function(v,h){return _[v]=p[h]=p[h]||p[(h-1)/2|0]}),a.init(l,_,d)}});var cg={name:"css",register:jc,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,r,s){var o=this._props,a=t.style,l=n.vars.startAt,u,f,d,p,_,v,h,m,y,E,M,S,C,z,G,w,P;Nu||jc(),this.styles=this.styles||ng(t),w=this.styles.props,this.tween=n;for(h in e)if(h!=="autoRound"&&(f=e[h],!(wn[h]&&jm(h,e,n,r,t,s)))){if(_=typeof f,v=Wa[h],_==="function"&&(f=f.call(n,r,t,s),_=typeof f),_==="string"&&~f.indexOf("random(")&&(f=xo(f)),v)v(this,t,h,f,n)&&(G=1);else if(h.substr(0,2)==="--")u=(getComputedStyle(t).getPropertyValue(h)+"").trim(),f+="",Ki.lastIndex=0,Ki.test(u)||(m=Ze(u),y=Ze(f),y?m!==y&&(u=sr(t,h,u,y)+y):m&&(f+=m)),this.add(a,"setProperty",u,f,r,s,0,0,h),o.push(h),w.push(h,0,a[h]);else if(_!=="undefined"){if(l&&h in l?(u=typeof l[h]=="function"?l[h].call(n,r,t,s):l[h],ke(u)&&~u.indexOf("random(")&&(u=xo(u)),Ze(u+"")||u==="auto"||(u+=Dn.units[h]||Ze(bi(t,h))||""),(u+"").charAt(1)==="="&&(u=bi(t,h))):u=bi(t,h),p=parseFloat(u),E=_==="string"&&f.charAt(1)==="="&&f.substr(0,2),E&&(f=f.substr(2)),d=parseFloat(f),h in fi&&(h==="autoAlpha"&&(p===1&&bi(t,"visibility")==="hidden"&&d&&(p=0),w.push("visibility",0,a.visibility),Xi(this,a,"visibility",p?"inherit":"hidden",d?"inherit":"hidden",!d)),h!=="scale"&&h!=="transform"&&(h=fi[h],~h.indexOf(",")&&(h=h.split(",")[0]))),M=h in Di,M){if(this.styles.save(h),P=f,_==="string"&&f.substring(0,6)==="var(--"){if(f=Pn(t,f.substring(4,f.indexOf(")"))),f.substring(0,5)==="calc("){var A=t.style.perspective;t.style.perspective=f,f=Pn(t,"perspective"),A?t.style.perspective=A:rr(t,"perspective")}d=parseFloat(f)}if(S||(C=t._gsap,C.renderTransform&&!e.parseTransform||Mo(t,e.parseTransform),z=e.smoothOrigin!==!1&&C.smooth,S=this._pt=new mn(this._pt,a,Se,0,1,C.renderTransform,C,0,-1),S.dep=1),h==="scale")this._pt=new mn(this._pt,C,"scaleY",C.scaleY,(E?_s(C.scaleY,E+d):d)-C.scaleY||0,Wc),this._pt.u=0,o.push("scaleY",h),h+="X";else if(h==="transformOrigin"){w.push(gn,0,a[gn]),f=OT(f),C.svg?$c(t,f,0,z,0,this):(y=parseFloat(f.split(" ")[2])||0,y!==C.zOrigin&&Xi(this,C,"zOrigin",C.zOrigin,y),Xi(this,a,h,Va(u),Va(f)));continue}else if(h==="svgOrigin"){$c(t,f,1,z,0,this);continue}else if(h in og){zT(this,C,h,p,E?_s(p,E+f):f);continue}else if(h==="smoothOrigin"){Xi(this,C,"smooth",C.smooth,f);continue}else if(h==="force3D"){C[h]=f;continue}else if(h==="transform"){kT(this,f,t);continue}}else h in a||(h=Ps(h)||h);if(M||(d||d===0)&&(p||p===0)&&!xT.test(f)&&h in a)m=(u+"").substr((p+"").length),d||(d=0),y=Ze(f)||(h in Dn.units?Dn.units[h]:m),m!==y&&(p=sr(t,h,u,y)),this._pt=new mn(this._pt,M?C:a,h,p,(E?_s(p,E+d):d)-p,!M&&(y==="px"||h==="zIndex")&&e.autoRound!==!1?MT:Wc),this._pt.u=y||0,M&&P!==f?(this._pt.b=u,this._pt.e=P,this._pt.r=ST):m!==y&&y!=="%"&&(this._pt.b=u,this._pt.r=bT);else if(h in a)IT.call(this,t,h,u,E?E+f:f);else if(h in t)this.add(t,h,u||t[h],E?E+f:f,r,s);else if(h!=="parseTransform"){Eu(h,f);continue}M||(h in a?w.push(h,0,a[h]):typeof t[h]=="function"?w.push(h,2,t[h]()):w.push(h,1,u||t[h])),o.push(h)}}G&&Km(this)},render:function(t,e){if(e.tween._time||!Uu())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:bi,aliases:fi,getSetter:function(t,e,n){var r=fi[e];return r&&r.indexOf(",")<0&&(e=r),e in Di&&e!==gn&&(t._gsap.x||bi(t,"x"))?n&&Nd===n?e==="scale"?AT:ET:(Nd=n||{})&&(e==="scale"?CT:PT):t.style&&!Mu(t.style[e])?wT:~e.indexOf("-")?TT:Ou(t,e)},core:{_removeProperty:rr,_getMatrix:ku}};_n.utils.checkPrefix=Ps;_n.core.getStyleSaver=ng;(function(i,t,e,n){var r=pn(i+","+t+","+e,function(s){Di[s]=1});pn(t,function(s){Dn.units[s]="deg",og[s]=1}),fi[r[13]]=i+","+t,pn(n,function(s){var o=s.split(":");fi[o[1]]=r[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");pn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){Dn.units[i]="px"});_n.registerPlugin(cg);var ug=_n.registerPlugin(cg)||_n;ug.core.Tween;function Bu(i,t,e,n,r,s,o,a){var l=typeof i=="function"?i.options:i;t&&(l.render=t,l.staticRenderFns=e,l._compiled=!0),n&&(l.functional=!0),s&&(l._scopeId="data-v-"+s);var u;if(o?(u=function(p){p=p||this.$vnode&&this.$vnode.ssrContext||this.parent&&this.parent.$vnode&&this.parent.$vnode.ssrContext,!p&&typeof __VUE_SSR_CONTEXT__<"u"&&(p=__VUE_SSR_CONTEXT__),r&&r.call(this,p),p&&p._registeredComponents&&p._registeredComponents.add(o)},l._ssrRegister=u):r&&(u=a?function(){r.call(this,(l.functional?this.parent:this).$root.$options.shadowRoot)}:r),u)if(l.functional){l._injectStyles=u;var f=l.render;l.render=function(_,v){return u.call(v),f(_,v)}}else{var d=l.beforeCreate;l.beforeCreate=d?[].concat(d,u):[u]}return{exports:i,options:l}}const BT={name:"ChristmasTree",props:{handState:{type:String,default:"tree"},handPosition:{type:Object,default:()=>({x:.5,y:.5})},isPinching:{type:Boolean,default:!1},pinchPosition:{type:Object,default:()=>({x:0,y:0})}},data(){return{scene:null,camera:null,renderer:null,particles:null,photoParticles:[],animationId:null,mouse:new he,raycaster:new b1,particleCount:5e3,photoCount:50,currentShapeValue:0,targetShapeValue:0,selectedPhoto:null,overlayPosition:{x:0,y:0}}},watch:{handState(i){this.targetShapeValue=i==="sphere"?1:0,ug.to(this,{currentShapeValue:this.targetShapeValue,duration:1.5,ease:"power2.inOut",onUpdate:()=>{}})},isPinching(i){i||(this.selectedPhoto=null)}},mounted(){this.initThree(),this.createParticles(),this.animate(),window.addEventListener("resize",this.onResize)},beforeDestroy(){window.removeEventListener("resize",this.onResize),this.animationId&&cancelAnimationFrame(this.animationId)},methods:{initThree(){const i=this.$refs.container;this.scene=new d1,this.scene.fog=new bu(0,.002),this.camera=new Vn(75,window.innerWidth/window.innerHeight,.1,1e3),this.camera.position.z=30,this.camera.position.y=10,this.camera.lookAt(0,5,0),this.renderer=new yu({antialias:!0,alpha:!0}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(window.devicePixelRatio),i.appendChild(this.renderer.domElement);const t=new y1(16777215,.8);this.scene.add(t)},createParticles(){const i=new Ri,t=[],e=[],n=[],r=[],s=new te(65280),o=new te(16711680),a=new te(16776960),l=new te(16777215);for(let p=0;p<this.particleCount;p++){const _=Math.random(),v=8*(1-_),h=Math.random()*Math.PI*2*5+_*20,m=Math.random()*v,y=m*Math.cos(h),E=_*20-5,M=m*Math.sin(h);n.push(y,E,M);const S=10,C=Math.acos(2*Math.random()-1),z=Math.random()*Math.PI*2,G=S*Math.sin(C)*Math.cos(z),w=S*Math.sin(C)*Math.sin(z)+5,P=S*Math.cos(C);r.push(G,w,P),t.push(y,E,M);const A=Math.random()>.8?Math.random()>.5?o:a:s;Math.random()>.95?e.push(l.r,l.g,l.b):e.push(A.r,A.g,A.b)}i.setAttribute("position",new ni(t,3)),i.setAttribute("color",new ni(e,3)),i.setAttribute("targetTree",new ni(n,3)),i.setAttribute("targetSphere",new ni(r,3));const u=new um({size:.2,vertexColors:!0,blending:Mc,transparent:!0,opacity:.8});this.particles=new p1(i,u),this.scene.add(this.particles);const d=new v1().load("https://placehold.co/100x100/orange/white?text=Memory");for(let p=0;p<this.photoCount;p++){const _=Math.random(),v=8*(1-_),h=Math.random()*Math.PI*2,m=v*(.8+.2*Math.random()),y=m*Math.cos(h),E=_*20-5,M=m*Math.sin(h),S=10,C=Math.acos(2*Math.random()-1),z=Math.random()*Math.PI*2,G=S*Math.sin(C)*Math.cos(z),w=S*Math.sin(C)*Math.sin(z)+5,P=S*Math.cos(C),A=new Ya(.8,.8),k=new vu({map:d,side:Ti,transparent:!0}),L=new Ei(A,k);L.position.set(y,E,M),L.lookAt(0,E,0),this.scene.add(L),this.photoParticles.push({mesh:L,treePos:new nt(y,E,M),spherePos:new nt(G,w,P),imageUrl:`https://placehold.co/300x300/${Math.floor(Math.random()*16777215).toString(16)}/white?text=Memory+${p}`})}},animate(){this.animationId=requestAnimationFrame(this.animate);const i=Date.now()*.001,t=(this.handPosition.x-.5)*2,e=(this.handPosition.y-.5)*2;this.scene.rotation.y+=.005+t*.05,this.scene.rotation.x+=(e*.5-this.scene.rotation.x)*.05;const n=this.particles.geometry.attributes.position.array,r=this.particles.geometry.attributes.targetTree.array,s=this.particles.geometry.attributes.targetSphere.array;for(let o=0;o<this.particleCount;o++){const a=o*3;n[a]=r[a]*(1-this.currentShapeValue)+s[a]*this.currentShapeValue,n[a+1]=r[a+1]*(1-this.currentShapeValue)+s[a+1]*this.currentShapeValue,n[a+2]=r[a+2]*(1-this.currentShapeValue)+s[a+2]*this.currentShapeValue,this.currentShapeValue>.5&&(n[a]+=Math.sin(i+o)*.02,n[a+1]+=Math.cos(i+o*.5)*.02)}this.particles.geometry.attributes.position.needsUpdate=!0,this.photoParticles.forEach(o=>{o.mesh.position.lerpVectors(o.treePos,o.spherePos,this.currentShapeValue),o.mesh.lookAt(this.camera.position),this.currentShapeValue>.5&&(o.mesh.position.y+=Math.sin(i+o.mesh.id)*.01)}),this.renderer.render(this.scene,this.camera),this.isPinching&&this.checkIntersection()},checkIntersection(){this.mouse.x=this.pinchPosition.x*2-1,this.mouse.y=-(this.pinchPosition.y*2)+1,this.raycaster.setFromCamera(this.mouse,this.camera);const i=this.photoParticles.map(e=>e.mesh),t=this.raycaster.intersectObjects(i);if(t.length>0){const e=t[0].object,n=this.photoParticles.find(r=>r.mesh===e);if(n){this.selectedPhoto=n.imageUrl;const r=e.position.clone();r.project(this.camera);const s=(r.x*.5+.5)*window.innerWidth,o=(-(r.y*.5)+.5)*window.innerHeight;this.overlayPosition={x:s,y:o}}}},onResize(){!this.camera||!this.renderer||(this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight))}}};var GT=function(){var t=this,e=t._self._c;return e("div",{ref:"container",staticClass:"scene-container"},[t.selectedPhoto?e("div",{staticClass:"photo-overlay",style:{top:t.overlayPosition.y+"px",left:t.overlayPosition.x+"px"}},[e("img",{attrs:{src:t.selectedPhoto,alt:"Memory"}})]):t._e()])},HT=[],WT=Bu(BT,GT,HT,!1,null,"af6b4f1f",null,null);const VT=WT.exports;var Ci=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},jT={};(function(){var i;function t(c){var g=0;return function(){return g<c.length?{done:!1,value:c[g++]}:{done:!0}}}var e=typeof Object.defineProperties=="function"?Object.defineProperty:function(c,g,x){return c==Array.prototype||c==Object.prototype||(c[g]=x.value),c};function n(c){c=[typeof globalThis=="object"&&globalThis,c,typeof window=="object"&&window,typeof self=="object"&&self,typeof Ci=="object"&&Ci];for(var g=0;g<c.length;++g){var x=c[g];if(x&&x.Math==Math)return x}throw Error("Cannot find global object")}var r=n(this);function s(c,g){if(g)t:{var x=r;c=c.split(".");for(var b=0;b<c.length-1;b++){var O=c[b];if(!(O in x))break t;x=x[O]}c=c[c.length-1],b=x[c],g=g(b),g!=b&&g!=null&&e(x,c,{configurable:!0,writable:!0,value:g})}}s("Symbol",function(c){function g(U){if(this instanceof g)throw new TypeError("Symbol is not a constructor");return new x(b+(U||"")+"_"+O++,U)}function x(U,F){this.h=U,e(this,"description",{configurable:!0,writable:!0,value:F})}if(c)return c;x.prototype.toString=function(){return this.h};var b="jscomp_symbol_"+(1e9*Math.random()>>>0)+"_",O=0;return g}),s("Symbol.iterator",function(c){if(c)return c;c=Symbol("Symbol.iterator");for(var g="Array Int8Array Uint8Array Uint8ClampedArray Int16Array Uint16Array Int32Array Uint32Array Float32Array Float64Array".split(" "),x=0;x<g.length;x++){var b=r[g[x]];typeof b=="function"&&typeof b.prototype[c]!="function"&&e(b.prototype,c,{configurable:!0,writable:!0,value:function(){return o(t(this))}})}return c});function o(c){return c={next:c},c[Symbol.iterator]=function(){return this},c}function a(c){var g=typeof Symbol<"u"&&Symbol.iterator&&c[Symbol.iterator];return g?g.call(c):{next:t(c)}}function l(c){if(!(c instanceof Array)){c=a(c);for(var g,x=[];!(g=c.next()).done;)x.push(g.value);c=x}return c}var u=typeof Object.assign=="function"?Object.assign:function(c,g){for(var x=1;x<arguments.length;x++){var b=arguments[x];if(b)for(var O in b)Object.prototype.hasOwnProperty.call(b,O)&&(c[O]=b[O])}return c};s("Object.assign",function(c){return c||u});var f=typeof Object.create=="function"?Object.create:function(c){function g(){}return g.prototype=c,new g},d;if(typeof Object.setPrototypeOf=="function")d=Object.setPrototypeOf;else{var p;t:{var _={a:!0},v={};try{v.__proto__=_,p=v.a;break t}catch{}p=!1}d=p?function(c,g){if(c.__proto__=g,c.__proto__!==g)throw new TypeError(c+" is not extensible");return c}:null}var h=d;function m(c,g){if(c.prototype=f(g.prototype),c.prototype.constructor=c,h)h(c,g);else for(var x in g)if(x!="prototype")if(Object.defineProperties){var b=Object.getOwnPropertyDescriptor(g,x);b&&Object.defineProperty(c,x,b)}else c[x]=g[x];c.ya=g.prototype}function y(){this.m=!1,this.j=null,this.i=void 0,this.h=1,this.v=this.s=0,this.l=null}function E(c){if(c.m)throw new TypeError("Generator is already running");c.m=!0}y.prototype.u=function(c){this.i=c};function M(c,g){c.l={ma:g,na:!0},c.h=c.s||c.v}y.prototype.return=function(c){this.l={return:c},this.h=this.v};function S(c,g,x){return c.h=x,{value:g}}function C(c){this.h=new y,this.i=c}function z(c,g){E(c.h);var x=c.h.j;return x?G(c,"return"in x?x.return:function(b){return{value:b,done:!0}},g,c.h.return):(c.h.return(g),w(c))}function G(c,g,x,b){try{var O=g.call(c.h.j,x);if(!(O instanceof Object))throw new TypeError("Iterator result "+O+" is not an object");if(!O.done)return c.h.m=!1,O;var U=O.value}catch(F){return c.h.j=null,M(c.h,F),w(c)}return c.h.j=null,b.call(c.h,U),w(c)}function w(c){for(;c.h.h;)try{var g=c.i(c.h);if(g)return c.h.m=!1,{value:g.value,done:!1}}catch(x){c.h.i=void 0,M(c.h,x)}if(c.h.m=!1,c.h.l){if(g=c.h.l,c.h.l=null,g.na)throw g.ma;return{value:g.return,done:!0}}return{value:void 0,done:!0}}function P(c){this.next=function(g){return E(c.h),c.h.j?g=G(c,c.h.j.next,g,c.h.u):(c.h.u(g),g=w(c)),g},this.throw=function(g){return E(c.h),c.h.j?g=G(c,c.h.j.throw,g,c.h.u):(M(c.h,g),g=w(c)),g},this.return=function(g){return z(c,g)},this[Symbol.iterator]=function(){return this}}function A(c){function g(b){return c.next(b)}function x(b){return c.throw(b)}return new Promise(function(b,O){function U(F){F.done?b(F.value):Promise.resolve(F.value).then(g,x).then(U,O)}U(c.next())})}function k(c){return A(new P(new C(c)))}s("Promise",function(c){function g(F){this.i=0,this.j=void 0,this.h=[],this.u=!1;var V=this.l();try{F(V.resolve,V.reject)}catch(Q){V.reject(Q)}}function x(){this.h=null}function b(F){return F instanceof g?F:new g(function(V){V(F)})}if(c)return c;x.prototype.i=function(F){if(this.h==null){this.h=[];var V=this;this.j(function(){V.m()})}this.h.push(F)};var O=r.setTimeout;x.prototype.j=function(F){O(F,0)},x.prototype.m=function(){for(;this.h&&this.h.length;){var F=this.h;this.h=[];for(var V=0;V<F.length;++V){var Q=F[V];F[V]=null;try{Q()}catch(ct){this.l(ct)}}}this.h=null},x.prototype.l=function(F){this.j(function(){throw F})},g.prototype.l=function(){function F(ct){return function(pt){Q||(Q=!0,ct.call(V,pt))}}var V=this,Q=!1;return{resolve:F(this.I),reject:F(this.m)}},g.prototype.I=function(F){if(F===this)this.m(new TypeError("A Promise cannot resolve to itself"));else if(F instanceof g)this.L(F);else{t:switch(typeof F){case"object":var V=F!=null;break t;case"function":V=!0;break t;default:V=!1}V?this.F(F):this.s(F)}},g.prototype.F=function(F){var V=void 0;try{V=F.then}catch(Q){this.m(Q);return}typeof V=="function"?this.M(V,F):this.s(F)},g.prototype.m=function(F){this.v(2,F)},g.prototype.s=function(F){this.v(1,F)},g.prototype.v=function(F,V){if(this.i!=0)throw Error("Cannot settle("+F+", "+V+"): Promise already settled in state"+this.i);this.i=F,this.j=V,this.i===2&&this.K(),this.H()},g.prototype.K=function(){var F=this;O(function(){if(F.D()){var V=r.console;typeof V<"u"&&V.error(F.j)}},1)},g.prototype.D=function(){if(this.u)return!1;var F=r.CustomEvent,V=r.Event,Q=r.dispatchEvent;return typeof Q>"u"?!0:(typeof F=="function"?F=new F("unhandledrejection",{cancelable:!0}):typeof V=="function"?F=new V("unhandledrejection",{cancelable:!0}):(F=r.document.createEvent("CustomEvent"),F.initCustomEvent("unhandledrejection",!1,!0,F)),F.promise=this,F.reason=this.j,Q(F))},g.prototype.H=function(){if(this.h!=null){for(var F=0;F<this.h.length;++F)U.i(this.h[F]);this.h=null}};var U=new x;return g.prototype.L=function(F){var V=this.l();F.T(V.resolve,V.reject)},g.prototype.M=function(F,V){var Q=this.l();try{F.call(V,Q.resolve,Q.reject)}catch(ct){Q.reject(ct)}},g.prototype.then=function(F,V){function Q(Et,gt){return typeof Et=="function"?function(Ut){try{ct(Et(Ut))}catch(Ht){pt(Ht)}}:gt}var ct,pt,Nt=new g(function(Et,gt){ct=Et,pt=gt});return this.T(Q(F,ct),Q(V,pt)),Nt},g.prototype.catch=function(F){return this.then(void 0,F)},g.prototype.T=function(F,V){function Q(){switch(ct.i){case 1:F(ct.j);break;case 2:V(ct.j);break;default:throw Error("Unexpected state: "+ct.i)}}var ct=this;this.h==null?U.i(Q):this.h.push(Q),this.u=!0},g.resolve=b,g.reject=function(F){return new g(function(V,Q){Q(F)})},g.race=function(F){return new g(function(V,Q){for(var ct=a(F),pt=ct.next();!pt.done;pt=ct.next())b(pt.value).T(V,Q)})},g.all=function(F){var V=a(F),Q=V.next();return Q.done?b([]):new g(function(ct,pt){function Nt(Ut){return function(Ht){Et[Ut]=Ht,gt--,gt==0&&ct(Et)}}var Et=[],gt=0;do Et.push(void 0),gt++,b(Q.value).T(Nt(Et.length-1),pt),Q=V.next();while(!Q.done)})},g});function L(c,g){c instanceof String&&(c+="");var x=0,b=!1,O={next:function(){if(!b&&x<c.length){var U=x++;return{value:g(U,c[U]),done:!1}}return b=!0,{done:!0,value:void 0}}};return O[Symbol.iterator]=function(){return O},O}s("Array.prototype.keys",function(c){return c||function(){return L(this,function(g){return g})}}),s("Array.prototype.fill",function(c){return c||function(g,x,b){var O=this.length||0;for(0>x&&(x=Math.max(0,O+x)),(b==null||b>O)&&(b=O),b=Number(b),0>b&&(b=Math.max(0,O+b)),x=Number(x||0);x<b;x++)this[x]=g;return this}});function T(c){return c||Array.prototype.fill}s("Int8Array.prototype.fill",T),s("Uint8Array.prototype.fill",T),s("Uint8ClampedArray.prototype.fill",T),s("Int16Array.prototype.fill",T),s("Uint16Array.prototype.fill",T),s("Int32Array.prototype.fill",T),s("Uint32Array.prototype.fill",T),s("Float32Array.prototype.fill",T),s("Float64Array.prototype.fill",T),s("Object.is",function(c){return c||function(g,x){return g===x?g!==0||1/g===1/x:g!==g&&x!==x}}),s("Array.prototype.includes",function(c){return c||function(g,x){var b=this;b instanceof String&&(b=String(b));var O=b.length;for(x=x||0,0>x&&(x=Math.max(x+O,0));x<O;x++){var U=b[x];if(U===g||Object.is(U,g))return!0}return!1}}),s("String.prototype.includes",function(c){return c||function(g,x){if(this==null)throw new TypeError("The 'this' value for String.prototype.includes must not be null or undefined");if(g instanceof RegExp)throw new TypeError("First argument to String.prototype.includes must not be a regular expression");return this.indexOf(g,x||0)!==-1}});var R=this||self;function H(c,g){c=c.split(".");var x=R;c[0]in x||typeof x.execScript>"u"||x.execScript("var "+c[0]);for(var b;c.length&&(b=c.shift());)c.length||g===void 0?x[b]&&x[b]!==Object.prototype[b]?x=x[b]:x=x[b]={}:x[b]=g}function B(c){var g;t:{if((g=R.navigator)&&(g=g.userAgent))break t;g=""}return g.indexOf(c)!=-1}var X=Array.prototype.map?function(c,g){return Array.prototype.map.call(c,g,void 0)}:function(c,g){for(var x=c.length,b=Array(x),O=typeof c=="string"?c.split(""):c,U=0;U<x;U++)U in O&&(b[U]=g.call(void 0,O[U],U,c));return b},W={},Z=null;function J(c){var g=c.length,x=3*g/4;x%3?x=Math.floor(x):"=.".indexOf(c[g-1])!=-1&&(x="=.".indexOf(c[g-2])!=-1?x-2:x-1);var b=new Uint8Array(x),O=0;return ut(c,function(U){b[O++]=U}),O!==x?b.subarray(0,O):b}function ut(c,g){function x(Q){for(;b<c.length;){var ct=c.charAt(b++),pt=Z[ct];if(pt!=null)return pt;if(!/^[\s\xa0]*$/.test(ct))throw Error("Unknown base64 encoding at char: "+ct)}return Q}j();for(var b=0;;){var O=x(-1),U=x(0),F=x(64),V=x(64);if(V===64&&O===-1)break;g(O<<2|U>>4),F!=64&&(g(U<<4&240|F>>2),V!=64&&g(F<<6&192|V))}}function j(){if(!Z){Z={};for(var c="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),g=["+/=","+/","-_=","-_.","-_"],x=0;5>x;x++){var b=c.concat(g[x].split(""));W[x]=b;for(var O=0;O<b.length;O++){var U=b[O];Z[U]===void 0&&(Z[U]=O)}}}}var rt=typeof Uint8Array<"u",lt=!(B("Trident")||B("MSIE"))&&typeof R.btoa=="function";function q(c){if(!lt){var g;g===void 0&&(g=0),j(),g=W[g];for(var x=Array(Math.floor(c.length/3)),b=g[64]||"",O=0,U=0;O<c.length-2;O+=3){var F=c[O],V=c[O+1],Q=c[O+2],ct=g[F>>2];F=g[(F&3)<<4|V>>4],V=g[(V&15)<<2|Q>>6],Q=g[Q&63],x[U++]=ct+F+V+Q}switch(ct=0,Q=b,c.length-O){case 2:ct=c[O+1],Q=g[(ct&15)<<2]||b;case 1:c=c[O],x[U]=g[c>>2]+g[(c&3)<<4|ct>>4]+Q+b}return x.join("")}for(g="";10240<c.length;)g+=String.fromCharCode.apply(null,c.subarray(0,10240)),c=c.subarray(10240);return g+=String.fromCharCode.apply(null,c),btoa(g)}var vt=RegExp("[-_.]","g");function xt(c){switch(c){case"-":return"+";case"_":return"/";case".":return"=";default:return""}}function bt(c){if(!lt)return J(c);vt.test(c)&&(c=c.replace(vt,xt)),c=atob(c);for(var g=new Uint8Array(c.length),x=0;x<c.length;x++)g[x]=c.charCodeAt(x);return g}var Mt;function Rt(){return Mt||(Mt=new Uint8Array(0))}var kt={},Vt=typeof Uint8Array.prototype.slice=="function",It=0,Qt=0;function an(c){var g=0>c;c=Math.abs(c);var x=c>>>0;c=Math.floor((c-x)/4294967296),g&&(x=a(Oe(x,c)),g=x.next().value,c=x.next().value,x=g),It=x>>>0,Qt=c>>>0}var je=typeof BigInt=="function";function Oe(c,g){return g=~g,c?c=~c+1:g+=1,[c,g]}function de(c,g){this.i=c>>>0,this.h=g>>>0}function re(c){if(!c)return vn||(vn=new de(0,0));if(!/^-?\d+$/.test(c))return null;if(16>c.length)an(Number(c));else if(je)c=BigInt(c),It=Number(c&BigInt(4294967295))>>>0,Qt=Number(c>>BigInt(32)&BigInt(4294967295));else{var g=+(c[0]==="-");Qt=It=0;for(var x=c.length,b=g,O=(x-g)%6+g;O<=x;b=O,O+=6)b=Number(c.slice(b,O)),Qt*=1e6,It=1e6*It+b,4294967296<=It&&(Qt+=It/4294967296|0,It%=4294967296);g&&(g=a(Oe(It,Qt)),c=g.next().value,g=g.next().value,It=c,Qt=g)}return new de(It,Qt)}var vn;function ln(c,g){return Error("Invalid wire type: "+c+" (at position "+g+")")}function N(){return Error("Failed to read varint, encoding is invalid.")}function D(c,g){return Error("Tried to read past the end of the data "+g+" > "+c)}function st(){throw Error("Invalid UTF8")}function dt(c,g){return g=String.fromCharCode.apply(null,g),c==null?g:c+g}var ht=void 0,_t,Ct=typeof TextDecoder<"u",St,at=typeof TextEncoder<"u",Ot;function Tt(c){if(c!==kt)throw Error("illegal external caller")}function Dt(c,g){if(Tt(g),this.V=c,c!=null&&c.length===0)throw Error("ByteString should be constructed with non-empty values")}function Pt(){return Ot||(Ot=new Dt(null,kt))}function At(c){Tt(kt);var g=c.V;return g=g==null||rt&&g!=null&&g instanceof Uint8Array?g:typeof g=="string"?bt(g):null,g==null?g:c.V=g}function Kt(c){if(typeof c=="string")return{buffer:bt(c),C:!1};if(Array.isArray(c))return{buffer:new Uint8Array(c),C:!1};if(c.constructor===Uint8Array)return{buffer:c,C:!1};if(c.constructor===ArrayBuffer)return{buffer:new Uint8Array(c),C:!1};if(c.constructor===Dt)return{buffer:At(c)||Rt(),C:!0};if(c instanceof Uint8Array)return{buffer:new Uint8Array(c.buffer,c.byteOffset,c.byteLength),C:!1};throw Error("Type not convertible to a Uint8Array, expected a Uint8Array, an ArrayBuffer, a base64 encoded string, a ByteString or an Array of numbers")}function se(c,g){this.i=null,this.m=!1,this.h=this.j=this.l=0,Me(this,c,g)}function Me(c,g,x){x=x===void 0?{}:x,c.S=x.S===void 0?!1:x.S,g&&(g=Kt(g),c.i=g.buffer,c.m=g.C,c.l=0,c.j=c.i.length,c.h=c.l)}se.prototype.reset=function(){this.h=this.l};function $(c,g){if(c.h=g,g>c.j)throw D(c.j,g)}function it(c){var g=c.i,x=c.h,b=g[x++],O=b&127;if(b&128&&(b=g[x++],O|=(b&127)<<7,b&128&&(b=g[x++],O|=(b&127)<<14,b&128&&(b=g[x++],O|=(b&127)<<21,b&128&&(b=g[x++],O|=b<<28,b&128&&g[x++]&128&&g[x++]&128&&g[x++]&128&&g[x++]&128&&g[x++]&128)))))throw N();return $(c,x),O}function ft(c,g){if(0>g)throw Error("Tried to read a negative byte length: "+g);var x=c.h,b=x+g;if(b>c.j)throw D(g,c.j-x);return c.h=b,x}var yt=[];function wt(){this.h=[]}wt.prototype.length=function(){return this.h.length},wt.prototype.end=function(){var c=this.h;return this.h=[],c};function ee(c,g,x){for(;0<x||127<g;)c.h.push(g&127|128),g=(g>>>7|x<<25)>>>0,x>>>=7;c.h.push(g)}function oe(c,g){for(;127<g;)c.h.push(g&127|128),g>>>=7;c.h.push(g)}function De(c,g){if(yt.length){var x=yt.pop();Me(x,c,g),c=x}else c=new se(c,g);this.h=c,this.j=this.h.h,this.i=this.l=-1,this.setOptions(g)}De.prototype.setOptions=function(c){c=c===void 0?{}:c,this.ca=c.ca===void 0?!1:c.ca},De.prototype.reset=function(){this.h.reset(),this.j=this.h.h,this.i=this.l=-1};function xn(c){var g=c.h;if(g.h==g.j)return!1;c.j=c.h.h;var x=it(c.h)>>>0;if(g=x>>>3,x&=7,!(0<=x&&5>=x))throw ln(x,c.j);if(1>g)throw Error("Invalid field number: "+g+" (at position "+c.j+")");return c.l=g,c.i=x,!0}function ae(c){switch(c.i){case 0:if(c.i!=0)ae(c);else t:{c=c.h;for(var g=c.h,x=g+10,b=c.i;g<x;)if(!(b[g++]&128)){$(c,g);break t}throw N()}break;case 1:c=c.h,$(c,c.h+8);break;case 2:c.i!=2?ae(c):(g=it(c.h)>>>0,c=c.h,$(c,c.h+g));break;case 5:c=c.h,$(c,c.h+4);break;case 3:g=c.l;do{if(!xn(c))throw Error("Unmatched start-group tag: stream EOF");if(c.i==4){if(c.l!=g)throw Error("Unmatched end-group tag");break}ae(c)}while(1);break;default:throw ln(c.i,c.j)}}var Be=[];function Un(){this.j=[],this.i=0,this.h=new wt}function Ii(c,g){g.length!==0&&(c.j.push(g),c.i+=g.length)}function tl(c,g){if(g=g.R){Ii(c,c.h.end());for(var x=0;x<g.length;x++)Ii(c,At(g[x])||Rt())}}var Yn=typeof Symbol=="function"&&typeof Symbol()=="symbol"?Symbol():void 0;function I(c,g){return Yn?c[Yn]|=g:c.A!==void 0?c.A|=g:(Object.defineProperties(c,{A:{value:g,configurable:!0,writable:!0,enumerable:!1}}),g)}function K(c,g){Yn?c[Yn]&&(c[Yn]&=~g):c.A!==void 0&&(c.A&=~g)}function tt(c){var g;return Yn?g=c[Yn]:g=c.A,g??0}function Y(c,g){Yn?c[Yn]=g:c.A!==void 0?c.A=g:Object.defineProperties(c,{A:{value:g,configurable:!0,writable:!0,enumerable:!1}})}function ot(c){return I(c,1),c}function Lt(c,g){Y(g,(c|0)&-51)}function Ft(c,g){Y(g,(c|18)&-41)}var Bt={};function Gt(c){return c!==null&&typeof c=="object"&&!Array.isArray(c)&&c.constructor===Object}var jt,Yt=[];Y(Yt,23),jt=Object.freeze(Yt);function $t(c){if(tt(c.o)&2)throw Error("Cannot mutate an immutable Message")}function ge(c){var g=c.length;(g=g?c[g-1]:void 0)&&Gt(g)?g.g=1:(g={},c.push((g.g=1,g)))}function $e(c){var g=c.i+c.G;return c.B||(c.B=c.o[g]={})}function Te(c,g){return g===-1?null:g>=c.i?c.B?c.B[g]:void 0:c.o[g+c.G]}function Fe(c,g,x,b){$t(c),le(c,g,x,b)}function le(c,g,x,b){c.j&&(c.j=void 0),g>=c.i||b?$e(c)[g]=x:(c.o[g+c.G]=x,(c=c.B)&&g in c&&delete c[g])}function Xt(c,g,x,b){var O=Te(c,g);Array.isArray(O)||(O=jt);var U=tt(O);if(U&1||ot(O),b)U&2||I(O,2),x&1||Object.freeze(O);else{b=!(x&2);var F=U&2;x&1||!F?b&&U&16&&!F&&K(O,16):(O=ot(Array.prototype.slice.call(O)),le(c,g,O))}return O}function lr(c,g){var x=Te(c,g),b=x==null?x:typeof x=="number"||x==="NaN"||x==="Infinity"||x==="-Infinity"?Number(x):void 0;return b!=null&&b!==x&&le(c,g,b),b}function Ee(c,g,x,b,O){c.h||(c.h={});var U=c.h[x],F=Xt(c,x,3,O);if(!U){var V=F;U=[];var Q=!!(tt(c.o)&16);F=!!(tt(V)&2);var ct=V;!O&&F&&(V=Array.prototype.slice.call(V));for(var pt=F,Nt=0;Nt<V.length;Nt++){var Et=V[Nt],gt=g,Ut=!1;if(Ut=Ut===void 0?!1:Ut,Et=Array.isArray(Et)?new gt(Et):Ut?new gt:void 0,Et!==void 0){gt=Et.o;var Ht=Ut=tt(gt);F&&(Ht|=2),Q&&(Ht|=16),Ht!=Ut&&Y(gt,Ht),gt=Ht,pt=pt||!!(2&gt),U.push(Et)}}return c.h[x]=U,Q=tt(V),g=Q|33,g=pt?g&-9:g|8,Q!=g&&(pt=V,Object.isFrozen(pt)&&(pt=Array.prototype.slice.call(pt)),Y(pt,g),V=pt),ct!==V&&le(c,x,V),(O||b&&F)&&I(U,2),b&&Object.freeze(U),U}return O||(O=Object.isFrozen(U),b&&!O?Object.freeze(U):!b&&O&&(U=Array.prototype.slice.call(U),c.h[x]=U)),U}function zn(c,g,x){var b=!!(tt(c.o)&2);if(g=Ee(c,g,x,b,b),c=Xt(c,x,3,b),!(b||tt(c)&8)){for(b=0;b<g.length;b++){if(x=g[b],tt(x.o)&2){var O=Vu(x,!1);O.j=x}else O=x;x!==O&&(g[b]=O,c[b]=O.o)}I(c,8)}return g}function yn(c,g,x){if(x!=null&&typeof x!="number")throw Error("Value of float/double field must be a number|null|undefined, found "+typeof x+": "+x);Fe(c,g,x)}function Oi(c,g,x,b,O){$t(c);var U=Ee(c,x,g,!1,!1);return x=b??new x,c=Xt(c,g,2,!1),O!=null?(U.splice(O,0,x),c.splice(O,0,x.o)):(U.push(x),c.push(x.o)),x.C()&&K(c,8),x}function Fi(c,g){return c??g}function ce(c,g,x){return x=x===void 0?0:x,Fi(lr(c,g),x)}var kn;function Ns(c){switch(typeof c){case"number":return isFinite(c)?c:String(c);case"object":if(c)if(Array.isArray(c)){if(tt(c)&128)return c=Array.prototype.slice.call(c),ge(c),c}else{if(rt&&c!=null&&c instanceof Uint8Array)return q(c);if(c instanceof Dt){var g=c.V;return g==null?"":typeof g=="string"?g:c.V=q(g)}}}return c}function Xe(c,g,x,b){if(c!=null){if(Array.isArray(c))c=cr(c,g,x,b!==void 0);else if(Gt(c)){var O={},U;for(U in c)O[U]=Xe(c[U],g,x,b);c=O}else c=g(c,b);return c}}function cr(c,g,x,b){var O=tt(c);b=b?!!(O&16):void 0,c=Array.prototype.slice.call(c);for(var U=0;U<c.length;U++)c[U]=Xe(c[U],g,x,b);return x(O,c),c}function el(c){return c.ja===Bt?c.toJSON():Ns(c)}function Oo(c,g){c&128&&ge(g)}function Gu(c,g,x){if(x=x===void 0?Ft:x,c!=null){if(rt&&c instanceof Uint8Array)return c.length?new Dt(new Uint8Array(c),kt):Pt();if(Array.isArray(c)){var b=tt(c);return b&2?c:g&&!(b&32)&&(b&16||b===0)?(Y(c,b|2),c):(c=cr(c,Gu,b&4?Ft:x,!0),g=tt(c),g&4&&g&2&&Object.freeze(c),c)}return c.ja===Bt?Wu(c):c}}function Hu(c,g,x,b,O,U,F){if(c=c.h&&c.h[x]){if(b=tt(c),b&2?b=c:(U=X(c,Wu),Ft(b,U),Object.freeze(U),b=U),$t(g),F=b==null?jt:ot([]),b!=null){for(U=!!b.length,c=0;c<b.length;c++){var V=b[c];U=U&&!(tt(V.o)&2),F[c]=V.o}U=(U?8:0)|1,c=tt(F),(c&U)!==U&&(Object.isFrozen(F)&&(F=Array.prototype.slice.call(F)),Y(F,c|U)),g.h||(g.h={}),g.h[x]=b}else g.h&&(g.h[x]=void 0);le(g,x,F,O)}else Fe(g,x,Gu(b,U,F),O)}function Wu(c){return tt(c.o)&2||(c=Vu(c,!0),I(c.o,2)),c}function Vu(c,g){var x=c.o,b=[];I(b,16);var O=c.constructor.h;if(O&&b.push(O),O=c.B,O){b.length=x.length,b.fill(void 0,b.length,x.length);var U={};b[b.length-1]=U}tt(x)&128&&ge(b),g=g||c.C()?Ft:Lt,U=c.constructor,kn=b,b=new U(b),kn=void 0,c.R&&(b.R=c.R.slice()),U=!!(tt(x)&16);for(var F=O?x.length-1:x.length,V=0;V<F;V++)Hu(c,b,V-c.G,x[V],!1,U,g);if(O)for(var Q in O)Hu(c,b,+Q,O[Q],!0,U,g);return b}function cn(c,g,x){c==null&&(c=kn),kn=void 0;var b=this.constructor.i||0,O=0<b,U=this.constructor.h,F=!1;if(c==null){c=U?[U]:[];var V=48,Q=!0;O&&(b=0,V|=128),Y(c,V)}else{if(!Array.isArray(c)||U&&U!==c[0])throw Error();var ct=V=I(c,0);if((Q=(16&ct)!==0)&&((F=(32&ct)!==0)||(ct|=32)),O){if(128&ct)b=0;else if(0<c.length){var pt=c[c.length-1];if(Gt(pt)&&"g"in pt){b=0,ct|=128,delete pt.g;var Nt=!0,Et;for(Et in pt){Nt=!1;break}Nt&&c.pop()}}}else if(128&ct)throw Error();V!==ct&&Y(c,ct)}this.G=(U?0:-1)-b,this.h=void 0,this.o=c;t:{if(U=this.o.length,b=U-1,U&&(U=this.o[b],Gt(U))){this.B=U,this.i=b-this.G;break t}g!==void 0&&-1<g?(this.i=Math.max(g,b+1-this.G),this.B=void 0):this.i=Number.MAX_VALUE}if(!O&&this.B&&"g"in this.B)throw Error('Unexpected "g" flag in sparse object of message that is not a group type.');if(x){g=Q&&!F&&!0,O=this.i;var gt;for(Q=0;Q<x.length;Q++)F=x[Q],F<O?(F+=this.G,(b=c[F])?ju(b,g):c[F]=jt):(gt||(gt=$e(this)),(b=gt[F])?ju(b,g):gt[F]=jt)}}cn.prototype.toJSON=function(){return cr(this.o,el,Oo)},cn.prototype.C=function(){return!!(tt(this.o)&2)};function ju(c,g){if(Array.isArray(c)){var x=tt(c),b=1;!g||x&2||(b|=16),(x&b)!==b&&Y(c,x|b)}}cn.prototype.ja=Bt,cn.prototype.toString=function(){return this.o.toString()};function $u(c,g,x){if(x){var b={},O;for(O in x){var U=x[O],F=U.qa;F||(b.J=U.wa||U.oa.W,U.ia?(b.aa=Ku(U.ia),F=function(V){return function(Q,ct,pt){return V.J(Q,ct,pt,V.aa)}}(b)):U.ka?(b.Z=Ju(U.da.P,U.ka),F=function(V){return function(Q,ct,pt){return V.J(Q,ct,pt,V.Z)}}(b)):F=b.J,U.qa=F),F(g,c,U.da),b={J:b.J,aa:b.aa,Z:b.Z}}}tl(g,c)}var Fo=Symbol();function Xu(c,g,x){return c[Fo]||(c[Fo]=function(b,O){return g(b,O,x)})}function qu(c){var g=c[Fo];if(!g){var x=il(c);g=function(b,O){return Qu(b,O,x)},c[Fo]=g}return g}function fg(c){var g=c.ia;if(g)return qu(g);if(g=c.va)return Xu(c.da.P,g,c.ka)}function hg(c){var g=fg(c),x=c.da,b=c.oa.U;return g?function(O,U){return b(O,U,x,g)}:function(O,U){return b(O,U,x)}}function Yu(c,g){var x=c[g];return typeof x=="function"&&x.length===0&&(x=x(),c[g]=x),Array.isArray(x)&&(zs in x||Us in x||0<x.length&&typeof x[0]=="function")?x:void 0}function Zu(c,g,x,b,O,U){g.P=c[0];var F=1;if(c.length>F&&typeof c[F]!="number"){var V=c[F++];x(g,V)}for(;F<c.length;){x=c[F++];for(var Q=F+1;Q<c.length&&typeof c[Q]!="number";)Q++;switch(V=c[F++],Q-=F,Q){case 0:b(g,x,V);break;case 1:(Q=Yu(c,F))?(F++,O(g,x,V,Q)):b(g,x,V,c[F++]);break;case 2:Q=F++,Q=Yu(c,Q),O(g,x,V,Q,c[F++]);break;case 3:U(g,x,V,c[F++],c[F++],c[F++]);break;case 4:U(g,x,V,c[F++],c[F++],c[F++],c[F++]);break;default:throw Error("unexpected number of binary field arguments: "+Q)}}return g}var No=Symbol();function Ku(c){var g=c[No];if(!g){var x=nl(c);g=function(b,O){return tf(b,O,x)},c[No]=g}return g}function Ju(c,g){var x=c[No];return x||(x=function(b,O){return $u(b,O,g)},c[No]=x),x}var Us=Symbol();function dg(c,g){c.push(g)}function pg(c,g,x){c.push(g,x.W)}function mg(c,g,x,b){var O=Ku(b),U=nl(b).P,F=x.W;c.push(g,function(V,Q,ct){return F(V,Q,ct,U,O)})}function gg(c,g,x,b,O,U){var F=Ju(b,U),V=x.W;c.push(g,function(Q,ct,pt){return V(Q,ct,pt,b,F)})}function nl(c){var g=c[Us];return g||(g=Zu(c,c[Us]=[],dg,pg,mg,gg),zs in c&&Us in c&&(c.length=0),g)}var zs=Symbol();function _g(c,g){c[0]=g}function vg(c,g,x,b){var O=x.U;c[g]=b?function(U,F,V){return O(U,F,V,b)}:O}function xg(c,g,x,b,O){var U=x.U,F=qu(b),V=il(b).P;c[g]=function(Q,ct,pt){return U(Q,ct,pt,V,F,O)}}function yg(c,g,x,b,O,U,F){var V=x.U,Q=Xu(b,O,U);c[g]=function(ct,pt,Nt){return V(ct,pt,Nt,b,Q,F)}}function il(c){var g=c[zs];return g||(g=Zu(c,c[zs]={},_g,vg,xg,yg),zs in c&&Us in c&&(c.length=0),g)}function Qu(c,g,x){for(;xn(g)&&g.i!=4;){var b=g.l,O=x[b];if(!O){var U=x[0];U&&(U=U[b])&&(O=x[b]=hg(U))}if(!O||!O(g,c,b)){O=g,b=c,U=O.j,ae(O);var F=O;if(!F.ca){if(O=F.h.h-U,F.h.h=U,F=F.h,O==0)O=Pt();else{if(U=ft(F,O),F.S&&F.m)O=F.i.subarray(U,U+O);else{F=F.i;var V=U;O=U+O,O=V===O?Rt():Vt?F.slice(V,O):new Uint8Array(F.subarray(V,O))}O=O.length==0?Pt():new Dt(O,kt)}(U=b.R)?U.push(O):b.R=[O]}}}return c}function tf(c,g,x){for(var b=x.length,O=b%2==1,U=O?1:0;U<b;U+=2)(0,x[U+1])(g,c,x[U]);$u(c,g,O?x[0]:void 0)}function ks(c,g){return{U:c,W:g}}var Zn=ks(function(c,g,x){if(c.i!==5)return!1;c=c.h;var b=c.i,O=c.h,U=b[O],F=b[O+1],V=b[O+2];return b=b[O+3],$(c,c.h+4),F=(U<<0|F<<8|V<<16|b<<24)>>>0,c=2*(F>>31)+1,U=F>>>23&255,F&=8388607,Fe(g,x,U==255?F?NaN:1/0*c:U==0?c*Math.pow(2,-149)*F:c*Math.pow(2,U-150)*(F+Math.pow(2,23))),!0},function(c,g,x){if(g=lr(g,x),g!=null){oe(c.h,8*x+5),c=c.h;var b=+g;b===0?0<1/b?It=Qt=0:(Qt=0,It=2147483648):isNaN(b)?(Qt=0,It=2147483647):(b=(x=0>b?-2147483648:0)?-b:b,34028234663852886e22<b?(Qt=0,It=(x|2139095040)>>>0):11754943508222875e-54>b?(b=Math.round(b/Math.pow(2,-149)),Qt=0,It=(x|b)>>>0):(g=Math.floor(Math.log(b)/Math.LN2),b*=Math.pow(2,-g),b=Math.round(8388608*b),16777216<=b&&++g,Qt=0,It=(x|g+127<<23|b&8388607)>>>0)),x=It,c.h.push(x>>>0&255),c.h.push(x>>>8&255),c.h.push(x>>>16&255),c.h.push(x>>>24&255)}}),bg=ks(function(c,g,x){if(c.i!==0)return!1;var b=c.h,O=0,U=c=0,F=b.i,V=b.h;do{var Q=F[V++];O|=(Q&127)<<U,U+=7}while(32>U&&Q&128);for(32<U&&(c|=(Q&127)>>4),U=3;32>U&&Q&128;U+=7)Q=F[V++],c|=(Q&127)<<U;if($(b,V),128>Q)b=O>>>0,Q=c>>>0,(c=Q&2147483648)&&(b=~b+1>>>0,Q=~Q>>>0,b==0&&(Q=Q+1>>>0)),b=4294967296*Q+(b>>>0);else throw N();return Fe(g,x,c?-b:b),!0},function(c,g,x){g=Te(g,x),g!=null&&(typeof g=="string"&&re(g),g!=null&&(oe(c.h,8*x),typeof g=="number"?(c=c.h,an(g),ee(c,It,Qt)):(x=re(g),ee(c.h,x.i,x.h))))}),Sg=ks(function(c,g,x){return c.i!==0?!1:(Fe(g,x,it(c.h)),!0)},function(c,g,x){if(g=Te(g,x),g!=null&&g!=null)if(oe(c.h,8*x),c=c.h,x=g,0<=x)oe(c,x);else{for(g=0;9>g;g++)c.h.push(x&127|128),x>>=7;c.h.push(1)}}),ef=ks(function(c,g,x){if(c.i!==2)return!1;var b=it(c.h)>>>0;c=c.h;var O=ft(c,b);if(c=c.i,Ct){var U=c,F;(F=_t)||(F=_t=new TextDecoder("utf-8",{fatal:!0})),c=O+b,U=O===0&&c===U.length?U:U.subarray(O,c);try{var V=F.decode(U)}catch(Nt){if(ht===void 0){try{F.decode(new Uint8Array([128]))}catch{}try{F.decode(new Uint8Array([97])),ht=!0}catch{ht=!1}}throw!ht&&(_t=void 0),Nt}}else{V=O,b=V+b,O=[];for(var Q=null,ct,pt;V<b;)ct=c[V++],128>ct?O.push(ct):224>ct?V>=b?st():(pt=c[V++],194>ct||(pt&192)!==128?(V--,st()):O.push((ct&31)<<6|pt&63)):240>ct?V>=b-1?st():(pt=c[V++],(pt&192)!==128||ct===224&&160>pt||ct===237&&160<=pt||((U=c[V++])&192)!==128?(V--,st()):O.push((ct&15)<<12|(pt&63)<<6|U&63)):244>=ct?V>=b-2?st():(pt=c[V++],(pt&192)!==128||(ct<<28)+(pt-144)>>30||((U=c[V++])&192)!==128||((F=c[V++])&192)!==128?(V--,st()):(ct=(ct&7)<<18|(pt&63)<<12|(U&63)<<6|F&63,ct-=65536,O.push((ct>>10&1023)+55296,(ct&1023)+56320))):st(),8192<=O.length&&(Q=dt(Q,O),O.length=0);V=dt(Q,O)}return Fe(g,x,V),!0},function(c,g,x){if(g=Te(g,x),g!=null){var b=!1;if(b=b===void 0?!1:b,at){if(b&&/(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])/.test(g))throw Error("Found an unpaired surrogate");g=(St||(St=new TextEncoder)).encode(g)}else{for(var O=0,U=new Uint8Array(3*g.length),F=0;F<g.length;F++){var V=g.charCodeAt(F);if(128>V)U[O++]=V;else{if(2048>V)U[O++]=V>>6|192;else{if(55296<=V&&57343>=V){if(56319>=V&&F<g.length){var Q=g.charCodeAt(++F);if(56320<=Q&&57343>=Q){V=1024*(V-55296)+Q-56320+65536,U[O++]=V>>18|240,U[O++]=V>>12&63|128,U[O++]=V>>6&63|128,U[O++]=V&63|128;continue}else F--}if(b)throw Error("Found an unpaired surrogate");V=65533}U[O++]=V>>12|224,U[O++]=V>>6&63|128}U[O++]=V&63|128}}g=O===U.length?U:U.subarray(0,O)}oe(c.h,8*x+2),oe(c.h,g.length),Ii(c,c.h.end()),Ii(c,g)}}),nf=ks(function(c,g,x,b,O){if(c.i!==2)return!1;g=Oi(g,x,b),x=c.h.j,b=it(c.h)>>>0;var U=c.h.h+b,F=U-x;if(0>=F&&(c.h.j=U,O(g,c,void 0,void 0,void 0),F=U-c.h.h),F)throw Error("Message parsing ended unexpectedly. Expected to read "+(b+" bytes, instead read "+(b-F)+" bytes, either the data ended unexpectedly or the message misreported its own length"));return c.h.h=U,c.h.j=x,!0},function(c,g,x,b,O){if(g=zn(g,b,x),g!=null)for(b=0;b<g.length;b++){var U=c;oe(U.h,8*x+2);var F=U.h.end();Ii(U,F),F.push(U.i),U=F,O(g[b],c),F=c;var V=U.pop();for(V=F.i+F.h.length()-V;127<V;)U.push(V&127|128),V>>>=7,F.i++;U.push(V),F.i++}});function rl(c){return function(g,x){t:{if(Be.length){var b=Be.pop();b.setOptions(x),Me(b.h,g,x),g=b}else g=new De(g,x);try{var O=il(c),U=Qu(new O.P,g,O);break t}finally{O=g.h,O.i=null,O.m=!1,O.l=0,O.j=0,O.h=0,O.S=!1,g.l=-1,g.i=-1,100>Be.length&&Be.push(g)}U=void 0}return U}}function sl(c){return function(){var g=new Un;tf(this,g,nl(c)),Ii(g,g.h.end());for(var x=new Uint8Array(g.i),b=g.j,O=b.length,U=0,F=0;F<O;F++){var V=b[F];x.set(V,U),U+=V.length}return g.j=[x],x}}function Hr(c){cn.call(this,c)}m(Hr,cn);var rf=[Hr,1,Sg,2,Zn,3,ef,4,ef];Hr.prototype.l=sl(rf);function ol(c){cn.call(this,c,-1,Mg)}m(ol,cn),ol.prototype.addClassification=function(c,g){return Oi(this,1,Hr,c,g),this};var Mg=[1],sf=rl([ol,1,nf,rf]);function Wr(c){cn.call(this,c)}m(Wr,cn);var of=[Wr,1,Zn,2,Zn,3,Zn,4,Zn,5,Zn];Wr.prototype.l=sl(of);function af(c){cn.call(this,c,-1,wg)}m(af,cn);var wg=[1],lf=rl([af,1,nf,of]);function Uo(c){cn.call(this,c)}m(Uo,cn);var cf=[Uo,1,Zn,2,Zn,3,Zn,4,Zn,5,Zn,6,bg],Tg=rl(cf);Uo.prototype.l=sl(cf);function uf(c,g,x){if(x=c.createShader(x===0?c.VERTEX_SHADER:c.FRAGMENT_SHADER),c.shaderSource(x,g),c.compileShader(x),!c.getShaderParameter(x,c.COMPILE_STATUS))throw Error(`Could not compile WebGL shader.

`+c.getShaderInfoLog(x));return x}function ff(c){return zn(c,Hr,1).map(function(g){var x=Te(g,1);return{index:x??0,score:ce(g,2),label:Te(g,3)!=null?Fi(Te(g,3),""):void 0,displayName:Te(g,4)!=null?Fi(Te(g,4),""):void 0}})}function hf(c){return{x:ce(c,1),y:ce(c,2),z:ce(c,3),visibility:lr(c,4)!=null?ce(c,4):void 0}}function df(c){return c.map(function(g){return zn(lf(g),Wr,1).map(hf)})}function al(c,g){this.i=c,this.h=g,this.m=0}function pf(c,g,x){return Eg(c,g),typeof c.h.canvas.transferToImageBitmap=="function"?Promise.resolve(c.h.canvas.transferToImageBitmap()):x?Promise.resolve(c.h.canvas):typeof createImageBitmap=="function"?createImageBitmap(c.h.canvas):(c.j===void 0&&(c.j=document.createElement("canvas")),new Promise(function(b){c.j.height=c.h.canvas.height,c.j.width=c.h.canvas.width,c.j.getContext("2d",{}).drawImage(c.h.canvas,0,0,c.h.canvas.width,c.h.canvas.height),b(c.j)}))}function Eg(c,g){var x=c.h;if(c.s===void 0){var b=uf(x,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,0),O=uf(x,`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D sampler0;
  void main(){
    gl_FragColor = texture2D(sampler0, vTex);
  }`,1),U=x.createProgram();if(x.attachShader(U,b),x.attachShader(U,O),x.linkProgram(U),!x.getProgramParameter(U,x.LINK_STATUS))throw Error(`Could not compile WebGL program.

`+x.getProgramInfoLog(U));b=c.s=U,x.useProgram(b),O=x.getUniformLocation(b,"sampler0"),c.l={O:x.getAttribLocation(b,"aVertex"),N:x.getAttribLocation(b,"aTex"),xa:O},c.v=x.createBuffer(),x.bindBuffer(x.ARRAY_BUFFER,c.v),x.enableVertexAttribArray(c.l.O),x.vertexAttribPointer(c.l.O,2,x.FLOAT,!1,0,0),x.bufferData(x.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),x.STATIC_DRAW),x.bindBuffer(x.ARRAY_BUFFER,null),c.u=x.createBuffer(),x.bindBuffer(x.ARRAY_BUFFER,c.u),x.enableVertexAttribArray(c.l.N),x.vertexAttribPointer(c.l.N,2,x.FLOAT,!1,0,0),x.bufferData(x.ARRAY_BUFFER,new Float32Array([0,1,0,0,1,0,1,1]),x.STATIC_DRAW),x.bindBuffer(x.ARRAY_BUFFER,null),x.uniform1i(O,0)}b=c.l,x.useProgram(c.s),x.canvas.width=g.width,x.canvas.height=g.height,x.viewport(0,0,g.width,g.height),x.activeTexture(x.TEXTURE0),c.i.bindTexture2d(g.glName),x.enableVertexAttribArray(b.O),x.bindBuffer(x.ARRAY_BUFFER,c.v),x.vertexAttribPointer(b.O,2,x.FLOAT,!1,0,0),x.enableVertexAttribArray(b.N),x.bindBuffer(x.ARRAY_BUFFER,c.u),x.vertexAttribPointer(b.N,2,x.FLOAT,!1,0,0),x.bindFramebuffer(x.DRAW_FRAMEBUFFER?x.DRAW_FRAMEBUFFER:x.FRAMEBUFFER,null),x.clearColor(0,0,0,0),x.clear(x.COLOR_BUFFER_BIT),x.colorMask(!0,!0,!0,!0),x.drawArrays(x.TRIANGLE_FAN,0,4),x.disableVertexAttribArray(b.O),x.disableVertexAttribArray(b.N),x.bindBuffer(x.ARRAY_BUFFER,null),c.i.bindTexture2d(0)}function Ag(c){this.h=c}var Cg=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,9,1,7,0,65,0,253,15,26,11]);function Pg(c,g){return g+c}function mf(c,g){window[c]=g}function Lg(c){var g=document.createElement("script");return g.setAttribute("src",c),g.setAttribute("crossorigin","anonymous"),new Promise(function(x){g.addEventListener("load",function(){x()},!1),g.addEventListener("error",function(){x()},!1),document.body.appendChild(g)})}function Dg(){return k(function(c){switch(c.h){case 1:return c.s=2,S(c,WebAssembly.instantiate(Cg),4);case 4:c.h=3,c.s=0;break;case 2:return c.s=0,c.l=null,c.return(!1);case 3:return c.return(!0)}})}function ll(c){if(this.h=c,this.listeners={},this.l={},this.L={},this.s={},this.v={},this.M=this.u=this.ga=!0,this.I=Promise.resolve(),this.fa="",this.D={},this.locateFile=c&&c.locateFile||Pg,typeof window=="object")var g=window.location.pathname.toString().substring(0,window.location.pathname.toString().lastIndexOf("/"))+"/";else if(typeof location<"u")g=location.pathname.toString().substring(0,location.pathname.toString().lastIndexOf("/"))+"/";else throw Error("solutions can only be loaded on a web page or in a web worker");if(this.ha=g,c.options){g=a(Object.keys(c.options));for(var x=g.next();!x.done;x=g.next()){x=x.value;var b=c.options[x].default;b!==void 0&&(this.l[x]=typeof b=="function"?b():b)}}}i=ll.prototype,i.close=function(){return this.j&&this.j.delete(),Promise.resolve()};function Rg(c){var g,x,b,O,U,F,V,Q,ct,pt,Nt;return k(function(Et){switch(Et.h){case 1:return c.ga?(g=c.h.files===void 0?[]:typeof c.h.files=="function"?c.h.files(c.l):c.h.files,S(Et,Dg(),2)):Et.return();case 2:if(x=Et.i,typeof window=="object")return mf("createMediapipeSolutionsWasm",{locateFile:c.locateFile}),mf("createMediapipeSolutionsPackedAssets",{locateFile:c.locateFile}),F=g.filter(function(gt){return gt.data!==void 0}),V=g.filter(function(gt){return gt.data===void 0}),Q=Promise.all(F.map(function(gt){var Ut=zo(c,gt.url);if(gt.path!==void 0){var Ht=gt.path;Ut=Ut.then(function(pe){return c.overrideFile(Ht,pe),Promise.resolve(pe)})}return Ut})),ct=Promise.all(V.map(function(gt){return gt.simd===void 0||gt.simd&&x||!gt.simd&&!x?Lg(c.locateFile(gt.url,c.ha)):Promise.resolve()})).then(function(){var gt,Ut,Ht;return k(function(pe){if(pe.h==1)return gt=window.createMediapipeSolutionsWasm,Ut=window.createMediapipeSolutionsPackedAssets,Ht=c,S(pe,gt(Ut),2);Ht.i=pe.i,pe.h=0})}),pt=function(){return k(function(gt){return c.h.graph&&c.h.graph.url?gt=S(gt,zo(c,c.h.graph.url),0):(gt.h=0,gt=void 0),gt})}(),S(Et,Promise.all([ct,Q,pt]),7);if(typeof importScripts!="function")throw Error("solutions can only be loaded on a web page or in a web worker");return b=g.filter(function(gt){return gt.simd===void 0||gt.simd&&x||!gt.simd&&!x}).map(function(gt){return c.locateFile(gt.url,c.ha)}),importScripts.apply(null,l(b)),O=c,S(Et,createMediapipeSolutionsWasm(Module),6);case 6:O.i=Et.i,c.m=new OffscreenCanvas(1,1),c.i.canvas=c.m,U=c.i.GL.createContext(c.m,{antialias:!1,alpha:!1,ua:typeof WebGL2RenderingContext<"u"?2:1}),c.i.GL.makeContextCurrent(U),Et.h=4;break;case 7:if(c.m=document.createElement("canvas"),Nt=c.m.getContext("webgl2",{}),!Nt&&(Nt=c.m.getContext("webgl",{}),!Nt))return alert("Failed to create WebGL canvas context when passing video frame."),Et.return();c.K=Nt,c.i.canvas=c.m,c.i.createContext(c.m,!0,!0,{});case 4:c.j=new c.i.SolutionWasm,c.ga=!1,Et.h=0}})}function Ig(c){var g,x,b,O,U,F,V,Q;return k(function(ct){if(ct.h==1){if(c.h.graph&&c.h.graph.url&&c.fa===c.h.graph.url)return ct.return();if(c.u=!0,!c.h.graph||!c.h.graph.url){ct.h=2;return}return c.fa=c.h.graph.url,S(ct,zo(c,c.h.graph.url),3)}for(ct.h!=2&&(g=ct.i,c.j.loadGraph(g)),x=a(Object.keys(c.D)),b=x.next();!b.done;b=x.next())O=b.value,c.j.overrideFile(O,c.D[O]);if(c.D={},c.h.listeners)for(U=a(c.h.listeners),F=U.next();!F.done;F=U.next())V=F.value,Ug(c,V);Q=c.l,c.l={},c.setOptions(Q),ct.h=0})}i.reset=function(){var c=this;return k(function(g){c.j&&(c.j.reset(),c.s={},c.v={}),g.h=0})},i.setOptions=function(c,g){var x=this;if(g=g||this.h.options){for(var b=[],O=[],U={},F=a(Object.keys(c)),V=F.next();!V.done;U={X:U.X,Y:U.Y},V=F.next())if(V=V.value,!(V in this.l&&this.l[V]===c[V])){this.l[V]=c[V];var Q=g[V];Q!==void 0&&(Q.onChange&&(U.X=Q.onChange,U.Y=c[V],b.push(function(ct){return function(){var pt;return k(function(Nt){if(Nt.h==1)return S(Nt,ct.X(ct.Y),2);pt=Nt.i,pt===!0&&(x.u=!0),Nt.h=0})}}(U))),Q.graphOptionXref&&(V=Object.assign({},{calculatorName:"",calculatorIndex:0},Q.graphOptionXref,{valueNumber:Q.type===1?c[V]:0,valueBoolean:Q.type===0?c[V]:!1,valueString:Q.type===2?c[V]:""}),O.push(V)))}(b.length!==0||O.length!==0)&&(this.u=!0,this.H=(this.H===void 0?[]:this.H).concat(O),this.F=(this.F===void 0?[]:this.F).concat(b))}};function Og(c){var g,x,b,O,U,F,V;return k(function(Q){switch(Q.h){case 1:if(!c.u)return Q.return();if(!c.F){Q.h=2;break}g=a(c.F),x=g.next();case 3:if(x.done){Q.h=5;break}return b=x.value,S(Q,b(),4);case 4:x=g.next(),Q.h=3;break;case 5:c.F=void 0;case 2:if(c.H){for(O=new c.i.GraphOptionChangeRequestList,U=a(c.H),F=U.next();!F.done;F=U.next())V=F.value,O.push_back(V);c.j.changeOptions(O),O.delete(),c.H=void 0}c.u=!1,Q.h=0}})}i.initialize=function(){var c=this;return k(function(g){return g.h==1?S(g,Rg(c),2):g.h!=3?S(g,Ig(c),3):S(g,Og(c),0)})};function zo(c,g){var x,b;return k(function(O){return g in c.L?O.return(c.L[g]):(x=c.locateFile(g,""),b=fetch(x).then(function(U){return U.arrayBuffer()}),c.L[g]=b,O.return(b))})}i.overrideFile=function(c,g){this.j?this.j.overrideFile(c,g):this.D[c]=g},i.clearOverriddenFiles=function(){this.D={},this.j&&this.j.clearOverriddenFiles()},i.send=function(c,g){var x=this,b,O,U,F,V,Q,ct,pt,Nt;return k(function(Et){switch(Et.h){case 1:return x.h.inputs?(b=1e3*(g??performance.now()),S(Et,x.I,2)):Et.return();case 2:return S(Et,x.initialize(),3);case 3:for(O=new x.i.PacketDataList,U=a(Object.keys(c)),F=U.next();!F.done;F=U.next())if(V=F.value,Q=x.h.inputs[V]){t:{var gt=c[V];switch(Q.type){case"video":var Ut=x.s[Q.stream];if(Ut||(Ut=new al(x.i,x.K),x.s[Q.stream]=Ut),Ut.m===0&&(Ut.m=Ut.i.createTexture()),typeof HTMLVideoElement<"u"&&gt instanceof HTMLVideoElement)var Ht=gt.videoWidth,pe=gt.videoHeight;else typeof HTMLImageElement<"u"&&gt instanceof HTMLImageElement?(Ht=gt.naturalWidth,pe=gt.naturalHeight):(Ht=gt.width,pe=gt.height);pe={glName:Ut.m,width:Ht,height:pe},Ht=Ut.h,Ht.canvas.width=pe.width,Ht.canvas.height=pe.height,Ht.activeTexture(Ht.TEXTURE0),Ut.i.bindTexture2d(Ut.m),Ht.texImage2D(Ht.TEXTURE_2D,0,Ht.RGBA,Ht.RGBA,Ht.UNSIGNED_BYTE,gt),Ut.i.bindTexture2d(0),Ut=pe;break t;case"detections":for(Ut=x.s[Q.stream],Ut||(Ut=new Ag(x.i),x.s[Q.stream]=Ut),Ut.data||(Ut.data=new Ut.h.DetectionListData),Ut.data.reset(gt.length),pe=0;pe<gt.length;++pe){Ht=gt[pe];var ue=Ut.data,Ge=ue.setBoundingBox,Bn=pe,un=Ht.la,Jt=new Uo;if(yn(Jt,1,un.ra),yn(Jt,2,un.sa),yn(Jt,3,un.height),yn(Jt,4,un.width),yn(Jt,5,un.rotation),Fe(Jt,6,un.pa),un=Jt.l(),Ge.call(ue,Bn,un),Ht.ea)for(ue=0;ue<Ht.ea.length;++ue){Jt=Ht.ea[ue],Ge=Ut.data,Bn=Ge.addNormalizedLandmark,un=pe,Jt=Object.assign({},Jt,{visibility:Jt.visibility?Jt.visibility:0});var He=new Wr;yn(He,1,Jt.x),yn(He,2,Jt.y),yn(He,3,Jt.z),Jt.visibility&&yn(He,4,Jt.visibility),Jt=He.l(),Bn.call(Ge,un,Jt)}if(Ht.ba)for(ue=0;ue<Ht.ba.length;++ue)Ge=Ut.data,Bn=Ge.addClassification,un=pe,Jt=Ht.ba[ue],He=new Hr,yn(He,2,Jt.score),Jt.index&&Fe(He,1,Jt.index),Jt.label&&Fe(He,3,Jt.label),Jt.displayName&&Fe(He,4,Jt.displayName),Jt=He.l(),Bn.call(Ge,un,Jt)}Ut=Ut.data;break t;default:Ut={}}}switch(ct=Ut,pt=Q.stream,Q.type){case"video":O.pushTexture2d(Object.assign({},ct,{stream:pt,timestamp:b}));break;case"detections":Nt=ct,Nt.stream=pt,Nt.timestamp=b,O.pushDetectionList(Nt);break;default:throw Error("Unknown input config type: '"+Q.type+"'")}}return x.j.send(O),S(Et,x.I,4);case 4:O.delete(),Et.h=0}})};function Fg(c,g,x){var b,O,U,F,V,Q,ct,pt,Nt,Et,gt,Ut,Ht,pe;return k(function(ue){switch(ue.h){case 1:if(!x)return ue.return(g);for(b={},O=0,U=a(Object.keys(x)),F=U.next();!F.done;F=U.next())V=F.value,Q=x[V],typeof Q!="string"&&Q.type==="texture"&&g[Q.stream]!==void 0&&++O;1<O&&(c.M=!1),ct=a(Object.keys(x)),F=ct.next();case 2:if(F.done){ue.h=4;break}if(pt=F.value,Nt=x[pt],typeof Nt=="string")return Ht=b,pe=pt,S(ue,Ng(c,pt,g[Nt]),14);if(Et=g[Nt.stream],Nt.type==="detection_list"){if(Et){for(var Ge=Et.getRectList(),Bn=Et.getLandmarksList(),un=Et.getClassificationsList(),Jt=[],He=0;He<Ge.size();++He){var Ni=Tg(Ge.get(He)),zg=ce(Ni,1),kg=ce(Ni,2),Bg=ce(Ni,3),Gg=ce(Ni,4),Hg=ce(Ni,5,0),ko=void 0;ko=ko===void 0?0:ko,Ni={la:{ra:zg,sa:kg,height:Bg,width:Gg,rotation:Hg,pa:Fi(Te(Ni,6),ko)},ea:zn(lf(Bn.get(He)),Wr,1).map(hf),ba:ff(sf(un.get(He)))},Jt.push(Ni)}Ge=Jt}else Ge=[];b[pt]=Ge,ue.h=7;break}if(Nt.type==="proto_list"){if(Et){for(Ge=Array(Et.size()),Bn=0;Bn<Et.size();Bn++)Ge[Bn]=Et.get(Bn);Et.delete()}else Ge=[];b[pt]=Ge,ue.h=7;break}if(Et===void 0){ue.h=3;break}if(Nt.type==="float_list"){b[pt]=Et,ue.h=7;break}if(Nt.type==="proto"){b[pt]=Et,ue.h=7;break}if(Nt.type!=="texture")throw Error("Unknown output config type: '"+Nt.type+"'");return gt=c.v[pt],gt||(gt=new al(c.i,c.K),c.v[pt]=gt),S(ue,pf(gt,Et,c.M),13);case 13:Ut=ue.i,b[pt]=Ut;case 7:Nt.transform&&b[pt]&&(b[pt]=Nt.transform(b[pt])),ue.h=3;break;case 14:Ht[pe]=ue.i;case 3:F=ct.next(),ue.h=2;break;case 4:return ue.return(b)}})}function Ng(c,g,x){var b;return k(function(O){return typeof x=="number"||x instanceof Uint8Array||x instanceof c.i.Uint8BlobList?O.return(x):x instanceof c.i.Texture2dDataOut?(b=c.v[g],b||(b=new al(c.i,c.K),c.v[g]=b),O.return(pf(b,x,c.M))):O.return(void 0)})}function Ug(c,g){for(var x=g.name||"$",b=[].concat(l(g.wants)),O=new c.i.StringList,U=a(g.wants),F=U.next();!F.done;F=U.next())O.push_back(F.value);U=c.i.PacketListener.implement({onResults:function(V){for(var Q={},ct=0;ct<g.wants.length;++ct)Q[b[ct]]=V.get(ct);var pt=c.listeners[x];pt&&(c.I=Fg(c,Q,g.outs).then(function(Nt){Nt=pt(Nt);for(var Et=0;Et<g.wants.length;++Et){var gt=Q[b[Et]];typeof gt=="object"&&gt.hasOwnProperty&&gt.hasOwnProperty("delete")&&gt.delete()}Nt&&(c.I=Nt)}))}}),c.j.attachMultiListener(O,U),O.delete()}i.onResults=function(c,g){this.listeners[g||"$"]=c},H("Solution",ll),H("OptionType",{BOOL:0,NUMBER:1,ta:2,0:"BOOL",1:"NUMBER",2:"STRING"});function gf(c){return c===void 0&&(c=0),c===1?"hand_landmark_full.tflite":"hand_landmark_lite.tflite"}function _f(c){var g=this;c=c||{},this.h=new ll({locateFile:c.locateFile,files:function(x){return[{url:"hands_solution_packed_assets_loader.js"},{simd:!1,url:"hands_solution_wasm_bin.js"},{simd:!0,url:"hands_solution_simd_wasm_bin.js"},{data:!0,url:gf(x.modelComplexity)}]},graph:{url:"hands.binarypb"},inputs:{image:{type:"video",stream:"input_frames_gpu"}},listeners:[{wants:["multi_hand_landmarks","multi_hand_world_landmarks","image_transformed","multi_handedness"],outs:{image:"image_transformed",multiHandLandmarks:{type:"proto_list",stream:"multi_hand_landmarks",transform:df},multiHandWorldLandmarks:{type:"proto_list",stream:"multi_hand_world_landmarks",transform:df},multiHandedness:{type:"proto_list",stream:"multi_handedness",transform:function(x){return x.map(function(b){return ff(sf(b))[0]})}}}}],options:{useCpuInference:{type:0,graphOptionXref:{calculatorType:"InferenceCalculator",fieldName:"use_cpu_inference"},default:typeof window!="object"||window.navigator===void 0?!1:"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"ontouchend"in document},selfieMode:{type:0,graphOptionXref:{calculatorType:"GlScalerCalculator",calculatorIndex:1,fieldName:"flip_horizontal"}},maxNumHands:{type:1,graphOptionXref:{calculatorType:"ConstantSidePacketCalculator",calculatorName:"ConstantSidePacketCalculator",fieldName:"int_value"}},modelComplexity:{type:1,graphOptionXref:{calculatorType:"ConstantSidePacketCalculator",calculatorName:"ConstantSidePacketCalculatorModelComplexity",fieldName:"int_value"},onChange:function(x){var b,O,U;return k(function(F){return F.h==1?(b=gf(x),O="third_party/mediapipe/modules/hand_landmark/"+b,S(F,zo(g.h,b),2)):(U=F.i,g.h.overrideFile(O,U),F.return(!0))})}},minDetectionConfidence:{type:1,graphOptionXref:{calculatorType:"TensorsToDetectionsCalculator",calculatorName:"handlandmarktrackinggpu__palmdetectiongpu__TensorsToDetectionsCalculator",fieldName:"min_score_thresh"}},minTrackingConfidence:{type:1,graphOptionXref:{calculatorType:"ThresholdingCalculator",calculatorName:"handlandmarktrackinggpu__handlandmarkgpu__ThresholdingCalculator",fieldName:"threshold"}}}})}i=_f.prototype,i.close=function(){return this.h.close(),Promise.resolve()},i.onResults=function(c){this.h.onResults(c)},i.initialize=function(){var c=this;return k(function(g){return S(g,c.h.initialize(),0)})},i.reset=function(){this.h.reset()},i.send=function(c){var g=this;return k(function(x){return S(x,g.h.send(c),0)})},i.setOptions=function(c){this.h.setOptions(c)},H("Hands",_f),H("HAND_CONNECTIONS",[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]]),H("VERSION","0.4.1675469240")}).call(Ci);var $T={};(function(){function i(A){var k=0;return function(){return k<A.length?{done:!1,value:A[k++]}:{done:!0}}}var t=typeof Object.defineProperties=="function"?Object.defineProperty:function(A,k,L){return A==Array.prototype||A==Object.prototype||(A[k]=L.value),A};function e(A){A=[typeof globalThis=="object"&&globalThis,A,typeof window=="object"&&window,typeof self=="object"&&self,typeof Ci=="object"&&Ci];for(var k=0;k<A.length;++k){var L=A[k];if(L&&L.Math==Math)return L}throw Error("Cannot find global object")}var n=e(this);function r(A,k){if(k)t:{var L=n;A=A.split(".");for(var T=0;T<A.length-1;T++){var R=A[T];if(!(R in L))break t;L=L[R]}A=A[A.length-1],T=L[A],k=k(T),k!=T&&k!=null&&t(L,A,{configurable:!0,writable:!0,value:k})}}r("Symbol",function(A){function k(H){if(this instanceof k)throw new TypeError("Symbol is not a constructor");return new L(T+(H||"")+"_"+R++,H)}function L(H,B){this.g=H,t(this,"description",{configurable:!0,writable:!0,value:B})}if(A)return A;L.prototype.toString=function(){return this.g};var T="jscomp_symbol_"+(1e9*Math.random()>>>0)+"_",R=0;return k}),r("Symbol.iterator",function(A){if(A)return A;A=Symbol("Symbol.iterator");for(var k="Array Int8Array Uint8Array Uint8ClampedArray Int16Array Uint16Array Int32Array Uint32Array Float32Array Float64Array".split(" "),L=0;L<k.length;L++){var T=n[k[L]];typeof T=="function"&&typeof T.prototype[A]!="function"&&t(T.prototype,A,{configurable:!0,writable:!0,value:function(){return s(i(this))}})}return A});function s(A){return A={next:A},A[Symbol.iterator]=function(){return this},A}function o(A){var k=typeof Symbol<"u"&&Symbol.iterator&&A[Symbol.iterator];return k?k.call(A):{next:i(A)}}function a(){this.i=!1,this.g=null,this.o=void 0,this.j=1,this.m=0,this.h=null}function l(A){if(A.i)throw new TypeError("Generator is already running");A.i=!0}a.prototype.l=function(A){this.o=A};function u(A,k){A.h={F:k,G:!0},A.j=A.m}a.prototype.return=function(A){this.h={return:A},this.j=this.m};function f(A){this.g=new a,this.h=A}function d(A,k){l(A.g);var L=A.g.g;return L?p(A,"return"in L?L.return:function(T){return{value:T,done:!0}},k,A.g.return):(A.g.return(k),_(A))}function p(A,k,L,T){try{var R=k.call(A.g.g,L);if(!(R instanceof Object))throw new TypeError("Iterator result "+R+" is not an object");if(!R.done)return A.g.i=!1,R;var H=R.value}catch(B){return A.g.g=null,u(A.g,B),_(A)}return A.g.g=null,T.call(A.g,H),_(A)}function _(A){for(;A.g.j;)try{var k=A.h(A.g);if(k)return A.g.i=!1,{value:k.value,done:!1}}catch(L){A.g.o=void 0,u(A.g,L)}if(A.g.i=!1,A.g.h){if(k=A.g.h,A.g.h=null,k.G)throw k.F;return{value:k.return,done:!0}}return{value:void 0,done:!0}}function v(A){this.next=function(k){return l(A.g),A.g.g?k=p(A,A.g.g.next,k,A.g.l):(A.g.l(k),k=_(A)),k},this.throw=function(k){return l(A.g),A.g.g?k=p(A,A.g.g.throw,k,A.g.l):(u(A.g,k),k=_(A)),k},this.return=function(k){return d(A,k)},this[Symbol.iterator]=function(){return this}}function h(A){function k(T){return A.next(T)}function L(T){return A.throw(T)}return new Promise(function(T,R){function H(B){B.done?T(B.value):Promise.resolve(B.value).then(k,L).then(H,R)}H(A.next())})}r("Promise",function(A){function k(B){this.h=0,this.i=void 0,this.g=[],this.o=!1;var X=this.j();try{B(X.resolve,X.reject)}catch(W){X.reject(W)}}function L(){this.g=null}function T(B){return B instanceof k?B:new k(function(X){X(B)})}if(A)return A;L.prototype.h=function(B){if(this.g==null){this.g=[];var X=this;this.i(function(){X.l()})}this.g.push(B)};var R=n.setTimeout;L.prototype.i=function(B){R(B,0)},L.prototype.l=function(){for(;this.g&&this.g.length;){var B=this.g;this.g=[];for(var X=0;X<B.length;++X){var W=B[X];B[X]=null;try{W()}catch(Z){this.j(Z)}}}this.g=null},L.prototype.j=function(B){this.i(function(){throw B})},k.prototype.j=function(){function B(Z){return function(J){W||(W=!0,Z.call(X,J))}}var X=this,W=!1;return{resolve:B(this.A),reject:B(this.l)}},k.prototype.A=function(B){if(B===this)this.l(new TypeError("A Promise cannot resolve to itself"));else if(B instanceof k)this.C(B);else{t:switch(typeof B){case"object":var X=B!=null;break t;case"function":X=!0;break t;default:X=!1}X?this.v(B):this.m(B)}},k.prototype.v=function(B){var X=void 0;try{X=B.then}catch(W){this.l(W);return}typeof X=="function"?this.D(X,B):this.m(B)},k.prototype.l=function(B){this.u(2,B)},k.prototype.m=function(B){this.u(1,B)},k.prototype.u=function(B,X){if(this.h!=0)throw Error("Cannot settle("+B+", "+X+"): Promise already settled in state"+this.h);this.h=B,this.i=X,this.h===2&&this.B(),this.H()},k.prototype.B=function(){var B=this;R(function(){if(B.I()){var X=n.console;typeof X<"u"&&X.error(B.i)}},1)},k.prototype.I=function(){if(this.o)return!1;var B=n.CustomEvent,X=n.Event,W=n.dispatchEvent;return typeof W>"u"?!0:(typeof B=="function"?B=new B("unhandledrejection",{cancelable:!0}):typeof X=="function"?B=new X("unhandledrejection",{cancelable:!0}):(B=n.document.createEvent("CustomEvent"),B.initCustomEvent("unhandledrejection",!1,!0,B)),B.promise=this,B.reason=this.i,W(B))},k.prototype.H=function(){if(this.g!=null){for(var B=0;B<this.g.length;++B)H.h(this.g[B]);this.g=null}};var H=new L;return k.prototype.C=function(B){var X=this.j();B.s(X.resolve,X.reject)},k.prototype.D=function(B,X){var W=this.j();try{B.call(X,W.resolve,W.reject)}catch(Z){W.reject(Z)}},k.prototype.then=function(B,X){function W(j,rt){return typeof j=="function"?function(lt){try{Z(j(lt))}catch(q){J(q)}}:rt}var Z,J,ut=new k(function(j,rt){Z=j,J=rt});return this.s(W(B,Z),W(X,J)),ut},k.prototype.catch=function(B){return this.then(void 0,B)},k.prototype.s=function(B,X){function W(){switch(Z.h){case 1:B(Z.i);break;case 2:X(Z.i);break;default:throw Error("Unexpected state: "+Z.h)}}var Z=this;this.g==null?H.h(W):this.g.push(W),this.o=!0},k.resolve=T,k.reject=function(B){return new k(function(X,W){W(B)})},k.race=function(B){return new k(function(X,W){for(var Z=o(B),J=Z.next();!J.done;J=Z.next())T(J.value).s(X,W)})},k.all=function(B){var X=o(B),W=X.next();return W.done?T([]):new k(function(Z,J){function ut(lt){return function(q){j[lt]=q,rt--,rt==0&&Z(j)}}var j=[],rt=0;do j.push(void 0),rt++,T(W.value).s(ut(j.length-1),J),W=X.next();while(!W.done)})},k});var m=typeof Object.assign=="function"?Object.assign:function(A,k){for(var L=1;L<arguments.length;L++){var T=arguments[L];if(T)for(var R in T)Object.prototype.hasOwnProperty.call(T,R)&&(A[R]=T[R])}return A};r("Object.assign",function(A){return A||m});var y=this||self,E={facingMode:"user",width:640,height:480};function M(A,k){this.video=A,this.i=0,this.h=Object.assign(Object.assign({},E),k)}M.prototype.stop=function(){var A=this,k,L,T,R;return h(new v(new f(function(H){if(A.g){for(k=A.g.getTracks(),L=o(k),T=L.next();!T.done;T=L.next())R=T.value,R.stop();A.g=void 0}H.j=0})))},M.prototype.start=function(){var A=this,k;return h(new v(new f(function(L){return navigator.mediaDevices&&navigator.mediaDevices.getUserMedia||alert("No navigator.mediaDevices.getUserMedia exists."),k=A.h,L.return(navigator.mediaDevices.getUserMedia({video:{facingMode:k.facingMode,width:k.width,height:k.height}}).then(function(T){C(A,T)}).catch(function(T){var R="Failed to acquire camera feed: "+T;throw console.error(R),alert(R),T}))})))};function S(A){window.requestAnimationFrame(function(){z(A)})}function C(A,k){A.g=k,A.video.srcObject=k,A.video.onloadedmetadata=function(){A.video.play(),S(A)}}function z(A){var k=null;A.video.paused||A.video.currentTime===A.i||(A.i=A.video.currentTime,k=A.h.onFrame()),k?k.then(function(){S(A)}):S(A)}var G=["Camera"],w=y;G[0]in w||typeof w.execScript>"u"||w.execScript("var "+G[0]);for(var P;G.length&&(P=G.shift());)G.length||M===void 0?w[P]&&w[P]!==Object.prototype[P]?w=w[P]:w=w[P]={}:w[P]=M}).call(Ci);(function(){function i(v){var h=0;return function(){return h<v.length?{done:!1,value:v[h++]}:{done:!0}}}var t=typeof Object.defineProperties=="function"?Object.defineProperty:function(v,h,m){return v==Array.prototype||v==Object.prototype||(v[h]=m.value),v};function e(v){v=[typeof globalThis=="object"&&globalThis,v,typeof window=="object"&&window,typeof self=="object"&&self,typeof Ci=="object"&&Ci];for(var h=0;h<v.length;++h){var m=v[h];if(m&&m.Math==Math)return m}throw Error("Cannot find global object")}var n=e(this);function r(v,h){if(h)t:{var m=n;v=v.split(".");for(var y=0;y<v.length-1;y++){var E=v[y];if(!(E in m))break t;m=m[E]}v=v[v.length-1],y=m[v],h=h(y),h!=y&&h!=null&&t(m,v,{configurable:!0,writable:!0,value:h})}}function s(v){var h=typeof Symbol<"u"&&Symbol.iterator&&v[Symbol.iterator];return h?h.call(v):{next:i(v)}}var o=typeof Object.assign=="function"?Object.assign:function(v,h){for(var m=1;m<arguments.length;m++){var y=arguments[m];if(y)for(var E in y)Object.prototype.hasOwnProperty.call(y,E)&&(v[E]=y[E])}return v};r("Object.assign",function(v){return v||o}),r("Array.prototype.fill",function(v){return v||function(h,m,y){var E=this.length||0;for(0>m&&(m=Math.max(0,E+m)),(y==null||y>E)&&(y=E),y=Number(y),0>y&&(y=Math.max(0,E+y)),m=Number(m||0);m<y;m++)this[m]=h;return this}});function a(v){return v||Array.prototype.fill}r("Int8Array.prototype.fill",a),r("Uint8Array.prototype.fill",a),r("Uint8ClampedArray.prototype.fill",a),r("Int16Array.prototype.fill",a),r("Uint16Array.prototype.fill",a),r("Int32Array.prototype.fill",a),r("Uint32Array.prototype.fill",a),r("Float32Array.prototype.fill",a),r("Float64Array.prototype.fill",a);var l=this||self;function u(v,h){v=v.split(".");var m=l;v[0]in m||typeof m.execScript>"u"||m.execScript("var "+v[0]);for(var y;v.length&&(y=v.shift());)v.length||h===void 0?m[y]&&m[y]!==Object.prototype[y]?m=m[y]:m=m[y]={}:m[y]=h}var f={color:"white",lineWidth:4,radius:6,visibilityMin:.5};function d(v){return v=v||{},Object.assign({},f,{fillColor:v.color},v)}function p(v,h){return v instanceof Function?v(h):v}function _(v,h,m){return Math.max(Math.min(h,m),Math.min(Math.max(h,m),v))}u("clamp",_),u("drawLandmarks",function(v,h,m){if(h){m=d(m),v.save();var y=v.canvas,E=0;h=s(h);for(var M=h.next();!M.done;M=h.next())if(M=M.value,M!==void 0&&(M.visibility===void 0||M.visibility>m.visibilityMin)){v.fillStyle=p(m.fillColor,{index:E,from:M}),v.strokeStyle=p(m.color,{index:E,from:M}),v.lineWidth=p(m.lineWidth,{index:E,from:M});var S=new Path2D;S.arc(M.x*y.width,M.y*y.height,p(m.radius,{index:E,from:M}),0,2*Math.PI),v.fill(S),v.stroke(S),++E}v.restore()}}),u("drawConnectors",function(v,h,m,y){if(h&&m){y=d(y),v.save();var E=v.canvas,M=0;m=s(m);for(var S=m.next();!S.done;S=m.next()){var C=S.value;v.beginPath(),S=h[C[0]],C=h[C[1]],S&&C&&(S.visibility===void 0||S.visibility>y.visibilityMin)&&(C.visibility===void 0||C.visibility>y.visibilityMin)&&(v.strokeStyle=p(y.color,{index:M,from:S,to:C}),v.lineWidth=p(y.lineWidth,{index:M,from:S,to:C}),v.moveTo(S.x*E.width,S.y*E.height),v.lineTo(C.x*E.width,C.y*E.height)),++M,v.stroke()}v.restore()}}),u("drawRectangle",function(v,h,m){m=d(m),v.save();var y=v.canvas;v.beginPath(),v.lineWidth=p(m.lineWidth,{}),v.strokeStyle=p(m.color,{}),v.fillStyle=p(m.fillColor,{}),v.translate(h.xCenter*y.width,h.yCenter*y.height),v.rotate(h.rotation*Math.PI/180),v.rect(-h.width/2*y.width,-h.height/2*y.height,h.width*y.width,h.height*y.height),v.translate(-h.xCenter*y.width,-h.yCenter*y.height),v.stroke(),v.fill(),v.restore()}),u("lerp",function(v,h,m,y,E){return _(y*(1-(v-h)/(m-h))+E*(1-(m-v)/(m-h)),y,E)})}).call(Ci);const XT={name:"HandTracker",data(){return{camera:null,hands:null}},mounted(){this.initMediaPipe()},beforeDestroy(){this.camera&&this.camera.stop(),this.hands&&this.hands.close()},methods:{initMediaPipe(){const i=this.$refs.video;this.hands=new jT.Hands({locateFile:t=>`https://cdn.jsdelivr.net/npm/@mediapipe/hands/${t}`}),this.hands.setOptions({maxNumHands:1,modelComplexity:1,minDetectionConfidence:.5,minTrackingConfidence:.5}),this.hands.onResults(this.onResults),this.camera=new $T.Camera(i,{onFrame:async()=>{this.hands&&await this.hands.send({image:i})},width:640,height:480}),this.camera.start()},onResults(i){if(!i||!i.multiHandLandmarks||i.multiHandLandmarks.length===0)return;const t=i.multiHandLandmarks[0];this.drawDebug(i);const e=t[0],n=t[9],r=(e.x+n.x)/2,s=(e.y+n.y)/2;this.$emit("position-change",{x:1-r,y:s});const a=this.checkHandOpen(t)?"sphere":"tree";this.$emit("state-change",a);const l=t[4],u=t[8],d=this.calculateDistance(l,u)<.05,p=(l.x+u.x)/2,_=(l.y+u.y)/2;this.$emit("pinch-change",{isPinching:d,position:{x:1-p,y:_}})},checkHandOpen(i){let t=0;return i[8].y<i[6].y&&t++,i[12].y<i[10].y&&t++,i[16].y<i[14].y&&t++,i[20].y<i[18].y&&t++,t>=3},calculateDistance(i,t){return Math.sqrt(Math.pow(i.x-t.x,2)+Math.pow(i.y-t.y,2)+Math.pow(i.z-t.z,2))},drawDebug(i){const t=this.$refs.canvas.getContext("2d"),e=this.$refs.canvas;if(t.save(),t.clearRect(0,0,e.width,e.height),t.drawImage(i.image,0,0,e.width,e.height),i.multiHandLandmarks)for(let n=0;n<i.multiHandLandmarks.length;n++){const r=i.multiHandLandmarks[n];for(let s=0;s<r.length;s++){const o=r[s].x*e.width,a=r[s].y*e.height;t.beginPath(),t.arc(o,a,2,0,2*Math.PI),t.fillStyle="#FF0000",t.fill()}}t.restore()}}};var qT=function(){var t=this,e=t._self._c;return e("div",{staticClass:"hand-tracker"},[e("video",{ref:"video",staticClass:"input_video",attrs:{playsinline:""}}),e("canvas",{ref:"canvas",staticClass:"output_canvas",attrs:{width:"320",height:"240"}})])},YT=[],ZT=Bu(XT,qT,YT,!1,null,"cec4257e",null,null);const KT=ZT.exports;const JT={name:"App",components:{ChristmasTree:VT,HandTracker:KT},data(){return{handState:"tree",handPosition:{x:.5,y:.5},isPinching:!1,pinchPosition:{x:0,y:0}}},methods:{onHandStateChange(i){this.handState=i},onHandPositionChange(i){this.handPosition=i},onPinchChange(i){this.isPinching=i.isPinching,i.position&&(this.pinchPosition=i.position)}}};var QT=function(){var t=this,e=t._self._c;return e("div",{attrs:{id:"app"}},[e("ChristmasTree",{ref:"tree",attrs:{"hand-state":t.handState,"hand-position":t.handPosition,"is-pinching":t.isPinching,"pinch-position":t.pinchPosition}}),e("HandTracker",{on:{"state-change":t.onHandStateChange,"position-change":t.onHandPositionChange,"pinch-change":t.onPinchChange}}),t._m(0)],1)},tE=[function(){var i=this,t=i._self._c;return t("div",{staticClass:"instructions"},[t("p",[i._v("🎄 粒子圣诞树互动指南 🎄")]),t("p",[i._v("🖐️ "),t("b",[i._v("张开手掌")]),i._v("：变成球体并旋转")]),t("p",[i._v("✊ "),t("b",[i._v("握拳")]),i._v("：变回圣诞树")]),t("p",[i._v("👌 "),t("b",[i._v("捏合手指")]),i._v("：选中并查看照片")])])}],eE=Bu(JT,QT,tE,!1,null,null,null,null);const nE=eE.exports;new Ce({render:i=>i(nE)}).$mount("#app");
