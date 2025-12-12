(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();/*!
 * Vue.js v2.7.16
 * (c) 2014-2023 Evan You
 * Released under the MIT License.
 */var An=Object.freeze({}),qt=Array.isArray;function Ut(i){return i==null}function nt(i){return i!=null}function ye(i){return i===!0}function n_(i){return i===!1}function Po(i){return typeof i=="string"||typeof i=="number"||typeof i=="symbol"||typeof i=="boolean"}function xe(i){return typeof i=="function"}function Qe(i){return i!==null&&typeof i=="object"}var qc=Object.prototype.toString;function On(i){return qc.call(i)==="[object Object]"}function i_(i){return qc.call(i)==="[object RegExp]"}function np(i){var t=parseFloat(String(i));return t>=0&&Math.floor(t)===t&&isFinite(i)}function oc(i){return nt(i)&&typeof i.then=="function"&&typeof i.catch=="function"}function r_(i){return i==null?"":Array.isArray(i)||On(i)&&i.toString===qc?JSON.stringify(i,s_,2):String(i)}function s_(i,t){return t&&t.__v_isRef?t.value:t}function uo(i){var t=parseFloat(i);return isNaN(t)?i:t}function oi(i,t){for(var e=Object.create(null),n=i.split(","),r=0;r<n.length;r++)e[n[r]]=!0;return t?function(s){return e[s.toLowerCase()]}:function(s){return e[s]}}oi("slot,component",!0);var o_=oi("key,ref,slot,slot-scope,is");function sr(i,t){var e=i.length;if(e){if(t===i[e-1]){i.length=e-1;return}var n=i.indexOf(t);if(n>-1)return i.splice(n,1)}}var a_=Object.prototype.hasOwnProperty;function on(i,t){return a_.call(i,t)}function kr(i){var t=Object.create(null);return function(n){var r=t[n];return r||(t[n]=i(n))}}var l_=/-(\w)/g,Lr=kr(function(i){return i.replace(l_,function(t,e){return e?e.toUpperCase():""})}),c_=kr(function(i){return i.charAt(0).toUpperCase()+i.slice(1)}),u_=/\B([A-Z])/g,Lo=kr(function(i){return i.replace(u_,"-$1").toLowerCase()});function f_(i,t){function e(n){var r=arguments.length;return r?r>1?i.apply(t,arguments):i.call(t,n):i.call(t)}return e._length=i.length,e}function h_(i,t){return i.bind(t)}var ip=Function.prototype.bind?h_:f_;function ac(i,t){t=t||0;for(var e=i.length-t,n=new Array(e);e--;)n[e]=i[e+t];return n}function he(i,t){for(var e in t)i[e]=t[e];return i}function rp(i){for(var t={},e=0;e<i.length;e++)i[e]&&he(t,i[e]);return t}function ke(i,t,e){}var Vo=function(i,t,e){return!1},sp=function(i){return i};function Dr(i,t){if(i===t)return!0;var e=Qe(i),n=Qe(t);if(e&&n)try{var r=Array.isArray(i),s=Array.isArray(t);if(r&&s)return i.length===t.length&&i.every(function(l,u){return Dr(l,t[u])});if(i instanceof Date&&t instanceof Date)return i.getTime()===t.getTime();if(!r&&!s){var o=Object.keys(i),a=Object.keys(t);return o.length===a.length&&o.every(function(l){return Dr(i[l],t[l])})}else return!1}catch{return!1}else return!e&&!n?String(i)===String(t):!1}function op(i,t){for(var e=0;e<i.length;e++)if(Dr(i[e],t))return e;return-1}function Pa(i){var t=!1;return function(){t||(t=!0,i.apply(this,arguments))}}function d_(i,t){return i===t?i===0&&1/i!==1/t:i===i||t===t}var wf="data-server-rendered",qa=["component","directive","filter"],ap=["beforeCreate","created","beforeMount","mounted","beforeUpdate","updated","beforeDestroy","destroyed","activated","deactivated","errorCaptured","serverPrefetch","renderTracked","renderTriggered"],qn={optionMergeStrategies:Object.create(null),silent:!1,productionTip:!1,devtools:!1,performance:!1,errorHandler:null,warnHandler:null,ignoredElements:[],keyCodes:Object.create(null),isReservedTag:Vo,isReservedAttr:Vo,isUnknownElement:Vo,getTagNamespace:ke,parsePlatformTagName:sp,mustUseProp:Vo,async:!0,_lifecycleHooks:ap},p_=/a-zA-Z\u00B7\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u037D\u037F-\u1FFF\u200C-\u200D\u203F-\u2040\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD/;function lp(i){var t=(i+"").charCodeAt(0);return t===36||t===95}function Xi(i,t,e,n){Object.defineProperty(i,t,{value:e,enumerable:!!n,writable:!0,configurable:!0})}var m_=new RegExp("[^".concat(p_.source,".$_\\d]"));function g_(i){if(!m_.test(i)){var t=i.split(".");return function(e){for(var n=0;n<t.length;n++){if(!e)return;e=e[t[n]]}return e}}}var __="__proto__"in{},Un=typeof window<"u",Yn=Un&&window.navigator.userAgent.toLowerCase(),Ls=Yn&&/msie|trident/.test(Yn),Ds=Yn&&Yn.indexOf("msie 9.0")>0,cp=Yn&&Yn.indexOf("edge/")>0;Yn&&Yn.indexOf("android")>0;var v_=Yn&&/iphone|ipad|ipod|ios/.test(Yn),Tf=Yn&&Yn.match(/firefox\/(\d+)/),lc={}.watch,up=!1;if(Un)try{var Ef={};Object.defineProperty(Ef,"passive",{get:function(){up=!0}}),window.addEventListener("test-passive",null,Ef)}catch{}var jo,Do=function(){return jo===void 0&&(!Un&&typeof global<"u"?jo=global.process&&global.process.env.VUE_ENV==="server":jo=!1),jo},La=Un&&window.__VUE_DEVTOOLS_GLOBAL_HOOK__;function fs(i){return typeof i=="function"&&/native code/.test(i.toString())}var Ro=typeof Symbol<"u"&&fs(Symbol)&&typeof Reflect<"u"&&fs(Reflect.ownKeys),fo;typeof Set<"u"&&fs(Set)?fo=Set:fo=function(){function i(){this.set=Object.create(null)}return i.prototype.has=function(t){return this.set[t]===!0},i.prototype.add=function(t){this.set[t]=!0},i.prototype.clear=function(){this.set=Object.create(null)},i}();var hs=null;function Ki(i){i===void 0&&(i=null),i||hs&&hs._scope.off(),hs=i,i&&i._scope.on()}var Fn=function(){function i(t,e,n,r,s,o,a,l){this.tag=t,this.data=e,this.children=n,this.text=r,this.elm=s,this.ns=void 0,this.context=o,this.fnContext=void 0,this.fnOptions=void 0,this.fnScopeId=void 0,this.key=e&&e.key,this.componentOptions=a,this.componentInstance=void 0,this.parent=void 0,this.raw=!1,this.isStatic=!1,this.isRootInsert=!0,this.isComment=!1,this.isCloned=!1,this.isOnce=!1,this.asyncFactory=l,this.asyncMeta=void 0,this.isAsyncPlaceholder=!1}return Object.defineProperty(i.prototype,"child",{get:function(){return this.componentInstance},enumerable:!1,configurable:!0}),i}(),br=function(i){i===void 0&&(i="");var t=new Fn;return t.text=i,t.isComment=!0,t};function ss(i){return new Fn(void 0,void 0,void 0,String(i))}function cc(i){var t=new Fn(i.tag,i.data,i.children&&i.children.slice(),i.text,i.elm,i.context,i.componentOptions,i.asyncFactory);return t.ns=i.ns,t.isStatic=i.isStatic,t.key=i.key,t.isComment=i.isComment,t.fnContext=i.fnContext,t.fnOptions=i.fnOptions,t.fnScopeId=i.fnScopeId,t.asyncMeta=i.asyncMeta,t.isCloned=!0,t}var x_=0,ya=[],y_=function(){for(var i=0;i<ya.length;i++){var t=ya[i];t.subs=t.subs.filter(function(e){return e}),t._pending=!1}ya.length=0},Ji=function(){function i(){this._pending=!1,this.id=x_++,this.subs=[]}return i.prototype.addSub=function(t){this.subs.push(t)},i.prototype.removeSub=function(t){this.subs[this.subs.indexOf(t)]=null,this._pending||(this._pending=!0,ya.push(this))},i.prototype.depend=function(t){i.target&&i.target.addDep(this)},i.prototype.notify=function(t){for(var e=this.subs.filter(function(o){return o}),n=0,r=e.length;n<r;n++){var s=e[n];s.update()}},i}();Ji.target=null;var Ma=[];function Rs(i){Ma.push(i),Ji.target=i}function Is(){Ma.pop(),Ji.target=Ma[Ma.length-1]}var fp=Array.prototype,Da=Object.create(fp),M_=["push","pop","shift","unshift","splice","sort","reverse"];M_.forEach(function(i){var t=fp[i];Xi(Da,i,function(){for(var n=[],r=0;r<arguments.length;r++)n[r]=arguments[r];var s=t.apply(this,n),o=this.__ob__,a;switch(i){case"push":case"unshift":a=n;break;case"splice":a=n.slice(2);break}return a&&o.observeArray(a),o.dep.notify(),s})});var Af=Object.getOwnPropertyNames(Da),hp={},Yc=!0;function Qi(i){Yc=i}var b_={notify:ke,depend:ke,addSub:ke,removeSub:ke},Cf=function(){function i(t,e,n){if(e===void 0&&(e=!1),n===void 0&&(n=!1),this.value=t,this.shallow=e,this.mock=n,this.dep=n?b_:new Ji,this.vmCount=0,Xi(t,"__ob__",this),qt(t)){if(!n)if(__)t.__proto__=Da;else for(var r=0,s=Af.length;r<s;r++){var o=Af[r];Xi(t,o,Da[o])}e||this.observeArray(t)}else for(var a=Object.keys(t),r=0;r<a.length;r++){var o=a[r];Rr(t,o,hp,void 0,e,n)}}return i.prototype.observeArray=function(t){for(var e=0,n=t.length;e<n;e++)Ci(t[e],!1,this.mock)},i}();function Ci(i,t,e){if(i&&on(i,"__ob__")&&i.__ob__ instanceof Cf)return i.__ob__;if(Yc&&(e||!Do())&&(qt(i)||On(i))&&Object.isExtensible(i)&&!i.__v_skip&&!pi(i)&&!(i instanceof Fn))return new Cf(i,t,e)}function Rr(i,t,e,n,r,s,o){o===void 0&&(o=!1);var a=new Ji,l=Object.getOwnPropertyDescriptor(i,t);if(!(l&&l.configurable===!1)){var u=l&&l.get,f=l&&l.set;(!u||f)&&(e===hp||arguments.length===2)&&(e=i[t]);var h=r?e&&e.__ob__:Ci(e,!1,s);return Object.defineProperty(i,t,{enumerable:!0,configurable:!0,get:function(){var _=u?u.call(i):e;return Ji.target&&(a.depend(),h&&(h.dep.depend(),qt(_)&&pp(_))),pi(_)&&!r?_.value:_},set:function(_){var x=u?u.call(i):e;if(d_(x,_)){if(f)f.call(i,_);else{if(u)return;if(!r&&pi(x)&&!pi(_)){x.value=_;return}else e=_}h=r?_&&_.__ob__:Ci(_,!1,s),a.notify()}}}),a}}function Zc(i,t,e){if(!Kc(i)){var n=i.__ob__;return qt(i)&&np(t)?(i.length=Math.max(i.length,t),i.splice(t,1,e),n&&!n.shallow&&n.mock&&Ci(e,!1,!0),e):t in i&&!(t in Object.prototype)?(i[t]=e,e):i._isVue||n&&n.vmCount?e:n?(Rr(n.value,t,e,void 0,n.shallow,n.mock),n.dep.notify(),e):(i[t]=e,e)}}function dp(i,t){if(qt(i)&&np(t)){i.splice(t,1);return}var e=i.__ob__;i._isVue||e&&e.vmCount||Kc(i)||on(i,t)&&(delete i[t],e&&e.dep.notify())}function pp(i){for(var t=void 0,e=0,n=i.length;e<n;e++)t=i[e],t&&t.__ob__&&t.__ob__.dep.depend(),qt(t)&&pp(t)}function mp(i){return S_(i,!0),Xi(i,"__v_isShallow",!0),i}function S_(i,t){Kc(i)||Ci(i,t,Do())}function Kc(i){return!!(i&&i.__v_isReadonly)}function pi(i){return!!(i&&i.__v_isRef===!0)}function uc(i,t,e){Object.defineProperty(i,e,{enumerable:!0,configurable:!0,get:function(){var n=t[e];if(pi(n))return n.value;var r=n&&n.__ob__;return r&&r.dep.depend(),n},set:function(n){var r=t[e];pi(r)&&!pi(n)?r.value=n:t[e]=n}})}var hn,w_=function(){function i(t){t===void 0&&(t=!1),this.detached=t,this.active=!0,this.effects=[],this.cleanups=[],this.parent=hn,!t&&hn&&(this.index=(hn.scopes||(hn.scopes=[])).push(this)-1)}return i.prototype.run=function(t){if(this.active){var e=hn;try{return hn=this,t()}finally{hn=e}}},i.prototype.on=function(){hn=this},i.prototype.off=function(){hn=this.parent},i.prototype.stop=function(t){if(this.active){var e=void 0,n=void 0;for(e=0,n=this.effects.length;e<n;e++)this.effects[e].teardown();for(e=0,n=this.cleanups.length;e<n;e++)this.cleanups[e]();if(this.scopes)for(e=0,n=this.scopes.length;e<n;e++)this.scopes[e].stop(!0);if(!this.detached&&this.parent&&!t){var r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0,this.active=!1}},i}();function T_(i,t){t===void 0&&(t=hn),t&&t.active&&t.effects.push(i)}function E_(){return hn}function A_(i){var t=i._provided,e=i.$parent&&i.$parent._provided;return e===t?i._provided=Object.create(e):t}var Pf=kr(function(i){var t=i.charAt(0)==="&";i=t?i.slice(1):i;var e=i.charAt(0)==="~";i=e?i.slice(1):i;var n=i.charAt(0)==="!";return i=n?i.slice(1):i,{name:i,once:e,capture:n,passive:t}});function fc(i,t){function e(){var n=e.fns;if(qt(n))for(var r=n.slice(),s=0;s<r.length;s++)tr(r[s],null,arguments,t,"v-on handler");else return tr(n,null,arguments,t,"v-on handler")}return e.fns=i,e}function gp(i,t,e,n,r,s){var o,a,l,u;for(o in i)a=i[o],l=t[o],u=Pf(o),Ut(a)||(Ut(l)?(Ut(a.fns)&&(a=i[o]=fc(a,s)),ye(u.once)&&(a=i[o]=r(u.name,a,u.capture)),e(u.name,a,u.capture,u.passive,u.params)):a!==l&&(l.fns=a,i[o]=l));for(o in t)Ut(i[o])&&(u=Pf(o),n(u.name,t[o],u.capture))}function Gi(i,t,e){i instanceof Fn&&(i=i.data.hook||(i.data.hook={}));var n,r=i[t];function s(){e.apply(this,arguments),sr(n.fns,s)}Ut(r)?n=fc([s]):nt(r.fns)&&ye(r.merged)?(n=r,n.fns.push(s)):n=fc([r,s]),n.merged=!0,i[t]=n}function C_(i,t,e){var n=t.options.props;if(!Ut(n)){var r={},s=i.attrs,o=i.props;if(nt(s)||nt(o))for(var a in n){var l=Lo(a);Lf(r,o,a,l,!0)||Lf(r,s,a,l,!1)}return r}}function Lf(i,t,e,n,r){if(nt(t)){if(on(t,e))return i[e]=t[e],r||delete t[e],!0;if(on(t,n))return i[e]=t[n],r||delete t[n],!0}return!1}function P_(i){for(var t=0;t<i.length;t++)if(qt(i[t]))return Array.prototype.concat.apply([],i);return i}function Jc(i){return Po(i)?[ss(i)]:qt(i)?_p(i):void 0}function Gs(i){return nt(i)&&nt(i.text)&&n_(i.isComment)}function _p(i,t){var e=[],n,r,s,o;for(n=0;n<i.length;n++)r=i[n],!(Ut(r)||typeof r=="boolean")&&(s=e.length-1,o=e[s],qt(r)?r.length>0&&(r=_p(r,"".concat(t||"","_").concat(n)),Gs(r[0])&&Gs(o)&&(e[s]=ss(o.text+r[0].text),r.shift()),e.push.apply(e,r)):Po(r)?Gs(o)?e[s]=ss(o.text+r):r!==""&&e.push(ss(r)):Gs(r)&&Gs(o)?e[s]=ss(o.text+r.text):(ye(i._isVList)&&nt(r.tag)&&Ut(r.key)&&nt(t)&&(r.key="__vlist".concat(t,"_").concat(n,"__")),e.push(r)));return e}function L_(i,t){var e=null,n,r,s,o;if(qt(i)||typeof i=="string")for(e=new Array(i.length),n=0,r=i.length;n<r;n++)e[n]=t(i[n],n);else if(typeof i=="number")for(e=new Array(i),n=0;n<i;n++)e[n]=t(n+1,n);else if(Qe(i))if(Ro&&i[Symbol.iterator]){e=[];for(var a=i[Symbol.iterator](),l=a.next();!l.done;)e.push(t(l.value,e.length)),l=a.next()}else for(s=Object.keys(i),e=new Array(s.length),n=0,r=s.length;n<r;n++)o=s[n],e[n]=t(i[o],o,n);return nt(e)||(e=[]),e._isVList=!0,e}function D_(i,t,e,n){var r=this.$scopedSlots[i],s;r?(e=e||{},n&&(e=he(he({},n),e)),s=r(e)||(xe(t)?t():t)):s=this.$slots[i]||(xe(t)?t():t);var o=e&&e.slot;return o?this.$createElement("template",{slot:o},s):s}function R_(i){return za(this.$options,"filters",i)||sp}function Df(i,t){return qt(i)?i.indexOf(t)===-1:i!==t}function I_(i,t,e,n,r){var s=qn.keyCodes[t]||e;return r&&n&&!qn.keyCodes[t]?Df(r,n):s?Df(s,i):n?Lo(n)!==t:i===void 0}function O_(i,t,e,n,r){if(e&&Qe(e)){qt(e)&&(e=rp(e));var s=void 0,o=function(l){if(l==="class"||l==="style"||o_(l))s=i;else{var u=i.attrs&&i.attrs.type;s=n||qn.mustUseProp(t,u,l)?i.domProps||(i.domProps={}):i.attrs||(i.attrs={})}var f=Lr(l),h=Lo(l);if(!(f in s)&&!(h in s)&&(s[l]=e[l],r)){var d=i.on||(i.on={});d["update:".concat(l)]=function(_){e[l]=_}}};for(var a in e)o(a)}return i}function F_(i,t){var e=this._staticTrees||(this._staticTrees=[]),n=e[i];return n&&!t||(n=e[i]=this.$options.staticRenderFns[i].call(this._renderProxy,this._c,this),vp(n,"__static__".concat(i),!1)),n}function N_(i,t,e){return vp(i,"__once__".concat(t).concat(e?"_".concat(e):""),!0),i}function vp(i,t,e){if(qt(i))for(var n=0;n<i.length;n++)i[n]&&typeof i[n]!="string"&&Rf(i[n],"".concat(t,"_").concat(n),e);else Rf(i,t,e)}function Rf(i,t,e){i.isStatic=!0,i.key=t,i.isOnce=e}function z_(i,t){if(t&&On(t)){var e=i.on=i.on?he({},i.on):{};for(var n in t){var r=e[n],s=t[n];e[n]=r?[].concat(r,s):s}}return i}function xp(i,t,e,n){t=t||{$stable:!e};for(var r=0;r<i.length;r++){var s=i[r];qt(s)?xp(s,t,e):s&&(s.proxy&&(s.fn.proxy=!0),t[s.key]=s.fn)}return n&&(t.$key=n),t}function U_(i,t){for(var e=0;e<t.length;e+=2){var n=t[e];typeof n=="string"&&n&&(i[t[e]]=t[e+1])}return i}function k_(i,t){return typeof i=="string"?t+i:i}function yp(i){i._o=N_,i._n=uo,i._s=r_,i._l=L_,i._t=D_,i._q=Dr,i._i=op,i._m=F_,i._f=R_,i._k=I_,i._b=O_,i._v=ss,i._e=br,i._u=xp,i._g=z_,i._d=U_,i._p=k_}function Qc(i,t){if(!i||!i.length)return{};for(var e={},n=0,r=i.length;n<r;n++){var s=i[n],o=s.data;if(o&&o.attrs&&o.attrs.slot&&delete o.attrs.slot,(s.context===t||s.fnContext===t)&&o&&o.slot!=null){var a=o.slot,l=e[a]||(e[a]=[]);s.tag==="template"?l.push.apply(l,s.children||[]):l.push(s)}else(e.default||(e.default=[])).push(s)}for(var u in e)e[u].every(B_)&&delete e[u];return e}function B_(i){return i.isComment&&!i.asyncFactory||i.text===" "}function ho(i){return i.isComment&&i.asyncFactory}function oo(i,t,e,n){var r,s=Object.keys(e).length>0,o=t?!!t.$stable:!s,a=t&&t.$key;if(!t)r={};else{if(t._normalized)return t._normalized;if(o&&n&&n!==An&&a===n.$key&&!s&&!n.$hasNormal)return n;r={};for(var l in t)t[l]&&l[0]!=="$"&&(r[l]=G_(i,e,l,t[l]))}for(var u in e)u in r||(r[u]=H_(e,u));return t&&Object.isExtensible(t)&&(t._normalized=r),Xi(r,"$stable",o),Xi(r,"$key",a),Xi(r,"$hasNormal",s),r}function G_(i,t,e,n){var r=function(){var s=hs;Ki(i);var o=arguments.length?n.apply(null,arguments):n({});o=o&&typeof o=="object"&&!qt(o)?[o]:Jc(o);var a=o&&o[0];return Ki(s),o&&(!a||o.length===1&&a.isComment&&!ho(a))?void 0:o};return n.proxy&&Object.defineProperty(t,e,{get:r,enumerable:!0,configurable:!0}),r}function H_(i,t){return function(){return i[t]}}function W_(i){var t=i.$options,e=t.setup;if(e){var n=i._setupContext=V_(i);Ki(i),Rs();var r=tr(e,null,[i._props||mp({}),n],i,"setup");if(Is(),Ki(),xe(r))t.render=r;else if(Qe(r))if(i._setupState=r,r.__sfc){var o=i._setupProxy={};for(var s in r)s!=="__sfc"&&uc(o,r,s)}else for(var s in r)lp(s)||uc(i,r,s)}}function V_(i){return{get attrs(){if(!i._attrsProxy){var t=i._attrsProxy={};Xi(t,"_v_attr_proxy",!0),Ra(t,i.$attrs,An,i,"$attrs")}return i._attrsProxy},get listeners(){if(!i._listenersProxy){var t=i._listenersProxy={};Ra(t,i.$listeners,An,i,"$listeners")}return i._listenersProxy},get slots(){return $_(i)},emit:ip(i.$emit,i),expose:function(t){t&&Object.keys(t).forEach(function(e){return uc(i,t,e)})}}}function Ra(i,t,e,n,r){var s=!1;for(var o in t)o in i?t[o]!==e[o]&&(s=!0):(s=!0,j_(i,o,n,r));for(var o in i)o in t||(s=!0,delete i[o]);return s}function j_(i,t,e,n){Object.defineProperty(i,t,{enumerable:!0,configurable:!0,get:function(){return e[n][t]}})}function $_(i){return i._slotsProxy||Mp(i._slotsProxy={},i.$scopedSlots),i._slotsProxy}function Mp(i,t){for(var e in t)i[e]=t[e];for(var e in i)e in t||delete i[e]}function X_(i){i._vnode=null,i._staticTrees=null;var t=i.$options,e=i.$vnode=t._parentVnode,n=e&&e.context;i.$slots=Qc(t._renderChildren,n),i.$scopedSlots=e?oo(i.$parent,e.data.scopedSlots,i.$slots):An,i._c=function(s,o,a,l){return Ia(i,s,o,a,l,!1)},i.$createElement=function(s,o,a,l){return Ia(i,s,o,a,l,!0)};var r=e&&e.data;Rr(i,"$attrs",r&&r.attrs||An,null,!0),Rr(i,"$listeners",t._parentListeners||An,null,!0)}var ba=null;function q_(i){yp(i.prototype),i.prototype.$nextTick=function(t){return tu(t,this)},i.prototype._render=function(){var t=this,e=t.$options,n=e.render,r=e._parentVnode;r&&t._isMounted&&(t.$scopedSlots=oo(t.$parent,r.data.scopedSlots,t.$slots,t.$scopedSlots),t._slotsProxy&&Mp(t._slotsProxy,t.$scopedSlots)),t.$vnode=r;var s=hs,o=ba,a;try{Ki(t),ba=t,a=n.call(t._renderProxy,t.$createElement)}catch(l){Ir(l,t,"render"),a=t._vnode}finally{ba=o,Ki(s)}return qt(a)&&a.length===1&&(a=a[0]),a instanceof Fn||(a=br()),a.parent=r,a}}function ul(i,t){return(i.__esModule||Ro&&i[Symbol.toStringTag]==="Module")&&(i=i.default),Qe(i)?t.extend(i):i}function Y_(i,t,e,n,r){var s=br();return s.asyncFactory=i,s.asyncMeta={data:t,context:e,children:n,tag:r},s}function Z_(i,t){if(ye(i.error)&&nt(i.errorComp))return i.errorComp;if(nt(i.resolved))return i.resolved;var e=ba;if(e&&nt(i.owners)&&i.owners.indexOf(e)===-1&&i.owners.push(e),ye(i.loading)&&nt(i.loadingComp))return i.loadingComp;if(e&&!nt(i.owners)){var n=i.owners=[e],r=!0,s=null,o=null;e.$on("hook:destroyed",function(){return sr(n,e)});var a=function(h){for(var d=0,_=n.length;d<_;d++)n[d].$forceUpdate();h&&(n.length=0,s!==null&&(clearTimeout(s),s=null),o!==null&&(clearTimeout(o),o=null))},l=Pa(function(h){i.resolved=ul(h,t),r?n.length=0:a(!0)}),u=Pa(function(h){nt(i.errorComp)&&(i.error=!0,a(!0))}),f=i(l,u);return Qe(f)&&(oc(f)?Ut(i.resolved)&&f.then(l,u):oc(f.component)&&(f.component.then(l,u),nt(f.error)&&(i.errorComp=ul(f.error,t)),nt(f.loading)&&(i.loadingComp=ul(f.loading,t),f.delay===0?i.loading=!0:s=setTimeout(function(){s=null,Ut(i.resolved)&&Ut(i.error)&&(i.loading=!0,a(!1))},f.delay||200)),nt(f.timeout)&&(o=setTimeout(function(){o=null,Ut(i.resolved)&&u(null)},f.timeout)))),r=!1,i.loading?i.loadingComp:i.resolved}}function bp(i){if(qt(i))for(var t=0;t<i.length;t++){var e=i[t];if(nt(e)&&(nt(e.componentOptions)||ho(e)))return e}}var K_=1,Sp=2;function Ia(i,t,e,n,r,s){return(qt(e)||Po(e))&&(r=n,n=e,e=void 0),ye(s)&&(r=Sp),J_(i,t,e,n,r)}function J_(i,t,e,n,r){if(nt(e)&&nt(e.__ob__)||(nt(e)&&nt(e.is)&&(t=e.is),!t))return br();qt(n)&&xe(n[0])&&(e=e||{},e.scopedSlots={default:n[0]},n.length=0),r===Sp?n=Jc(n):r===K_&&(n=P_(n));var s,o;if(typeof t=="string"){var a=void 0;o=i.$vnode&&i.$vnode.ns||qn.getTagNamespace(t),qn.isReservedTag(t)?s=new Fn(qn.parsePlatformTagName(t),e,n,void 0,void 0,i):(!e||!e.pre)&&nt(a=za(i.$options,"components",t))?s=Bf(a,e,i,n,t):s=new Fn(t,e,n,void 0,void 0,i)}else s=Bf(t,e,i,n);return qt(s)?s:nt(s)?(nt(o)&&wp(s,o),nt(e)&&Q_(e),s):br()}function wp(i,t,e){if(i.ns=t,i.tag==="foreignObject"&&(t=void 0,e=!0),nt(i.children))for(var n=0,r=i.children.length;n<r;n++){var s=i.children[n];nt(s.tag)&&(Ut(s.ns)||ye(e)&&s.tag!=="svg")&&wp(s,t,e)}}function Q_(i){Qe(i.style)&&Oa(i.style),Qe(i.class)&&Oa(i.class)}function Ir(i,t,e){Rs();try{if(t)for(var n=t;n=n.$parent;){var r=n.$options.errorCaptured;if(r)for(var s=0;s<r.length;s++)try{var o=r[s].call(n,i,t,e)===!1;if(o)return}catch(a){If(a,n,"errorCaptured hook")}}If(i,t,e)}finally{Is()}}function tr(i,t,e,n,r){var s;try{s=e?i.apply(t,e):i.call(t),s&&!s._isVue&&oc(s)&&!s._handled&&(s.catch(function(o){return Ir(o,n,r+" (Promise/async)")}),s._handled=!0)}catch(o){Ir(o,n,r)}return s}function If(i,t,e){if(qn.errorHandler)try{return qn.errorHandler.call(null,i,t,e)}catch(n){n!==i&&Of(n)}Of(i)}function Of(i,t,e){if(Un&&typeof console<"u")console.error(i);else throw i}var hc=!1,dc=[],pc=!1;function $o(){pc=!1;var i=dc.slice(0);dc.length=0;for(var t=0;t<i.length;t++)i[t]()}var to;if(typeof Promise<"u"&&fs(Promise)){var t0=Promise.resolve();to=function(){t0.then($o),v_&&setTimeout(ke)},hc=!0}else if(!Ls&&typeof MutationObserver<"u"&&(fs(MutationObserver)||MutationObserver.toString()==="[object MutationObserverConstructor]")){var Xo=1,e0=new MutationObserver($o),Ff=document.createTextNode(String(Xo));e0.observe(Ff,{characterData:!0}),to=function(){Xo=(Xo+1)%2,Ff.data=String(Xo)},hc=!0}else typeof setImmediate<"u"&&fs(setImmediate)?to=function(){setImmediate($o)}:to=function(){setTimeout($o,0)};function tu(i,t){var e;if(dc.push(function(){if(i)try{i.call(t)}catch(n){Ir(n,t,"nextTick")}else e&&e(t)}),pc||(pc=!0,to()),!i&&typeof Promise<"u")return new Promise(function(n){e=n})}var n0="2.7.16",Nf=new fo;function Oa(i){return Sa(i,Nf),Nf.clear(),i}function Sa(i,t){var e,n,r=qt(i);if(!(!r&&!Qe(i)||i.__v_skip||Object.isFrozen(i)||i instanceof Fn)){if(i.__ob__){var s=i.__ob__.dep.id;if(t.has(s))return;t.add(s)}if(r)for(e=i.length;e--;)Sa(i[e],t);else if(pi(i))Sa(i.value,t);else for(n=Object.keys(i),e=n.length;e--;)Sa(i[n[e]],t)}}var i0=0,eu=function(){function i(t,e,n,r,s){T_(this,hn&&!hn._vm?hn:t?t._scope:void 0),(this.vm=t)&&s&&(t._watcher=this),r?(this.deep=!!r.deep,this.user=!!r.user,this.lazy=!!r.lazy,this.sync=!!r.sync,this.before=r.before):this.deep=this.user=this.lazy=this.sync=!1,this.cb=n,this.id=++i0,this.active=!0,this.post=!1,this.dirty=this.lazy,this.deps=[],this.newDeps=[],this.depIds=new fo,this.newDepIds=new fo,this.expression="",xe(e)?this.getter=e:(this.getter=g_(e),this.getter||(this.getter=ke)),this.value=this.lazy?void 0:this.get()}return i.prototype.get=function(){Rs(this);var t,e=this.vm;try{t=this.getter.call(e,e)}catch(n){if(this.user)Ir(n,e,'getter for watcher "'.concat(this.expression,'"'));else throw n}finally{this.deep&&Oa(t),Is(),this.cleanupDeps()}return t},i.prototype.addDep=function(t){var e=t.id;this.newDepIds.has(e)||(this.newDepIds.add(e),this.newDeps.push(t),this.depIds.has(e)||t.addSub(this))},i.prototype.cleanupDeps=function(){for(var t=this.deps.length;t--;){var e=this.deps[t];this.newDepIds.has(e.id)||e.removeSub(this)}var n=this.depIds;this.depIds=this.newDepIds,this.newDepIds=n,this.newDepIds.clear(),n=this.deps,this.deps=this.newDeps,this.newDeps=n,this.newDeps.length=0},i.prototype.update=function(){this.lazy?this.dirty=!0:this.sync?this.run():x0(this)},i.prototype.run=function(){if(this.active){var t=this.get();if(t!==this.value||Qe(t)||this.deep){var e=this.value;if(this.value=t,this.user){var n='callback for watcher "'.concat(this.expression,'"');tr(this.cb,this.vm,[t,e],this.vm,n)}else this.cb.call(this.vm,t,e)}}},i.prototype.evaluate=function(){this.value=this.get(),this.dirty=!1},i.prototype.depend=function(){for(var t=this.deps.length;t--;)this.deps[t].depend()},i.prototype.teardown=function(){if(this.vm&&!this.vm._isBeingDestroyed&&sr(this.vm._scope.effects,this),this.active){for(var t=this.deps.length;t--;)this.deps[t].removeSub(this);this.active=!1,this.onStop&&this.onStop()}},i}();function r0(i){i._events=Object.create(null),i._hasHookEvent=!1;var t=i.$options._parentListeners;t&&Tp(i,t)}var po;function s0(i,t){po.$on(i,t)}function o0(i,t){po.$off(i,t)}function a0(i,t){var e=po;return function n(){var r=t.apply(null,arguments);r!==null&&e.$off(i,n)}}function Tp(i,t,e){po=i,gp(t,e||{},s0,o0,a0,i),po=void 0}function l0(i){var t=/^hook:/;i.prototype.$on=function(e,n){var r=this;if(qt(e))for(var s=0,o=e.length;s<o;s++)r.$on(e[s],n);else(r._events[e]||(r._events[e]=[])).push(n),t.test(e)&&(r._hasHookEvent=!0);return r},i.prototype.$once=function(e,n){var r=this;function s(){r.$off(e,s),n.apply(r,arguments)}return s.fn=n,r.$on(e,s),r},i.prototype.$off=function(e,n){var r=this;if(!arguments.length)return r._events=Object.create(null),r;if(qt(e)){for(var s=0,o=e.length;s<o;s++)r.$off(e[s],n);return r}var a=r._events[e];if(!a)return r;if(!n)return r._events[e]=null,r;for(var l,u=a.length;u--;)if(l=a[u],l===n||l.fn===n){a.splice(u,1);break}return r},i.prototype.$emit=function(e){var n=this,r=n._events[e];if(r){r=r.length>1?ac(r):r;for(var s=ac(arguments,1),o='event handler for "'.concat(e,'"'),a=0,l=r.length;a<l;a++)tr(r[a],n,s,n,o)}return n}}var Sr=null;function Ep(i){var t=Sr;return Sr=i,function(){Sr=t}}function c0(i){var t=i.$options,e=t.parent;if(e&&!t.abstract){for(;e.$options.abstract&&e.$parent;)e=e.$parent;e.$children.push(i)}i.$parent=e,i.$root=e?e.$root:i,i.$children=[],i.$refs={},i._provided=e?e._provided:Object.create(null),i._watcher=null,i._inactive=null,i._directInactive=!1,i._isMounted=!1,i._isDestroyed=!1,i._isBeingDestroyed=!1}function u0(i){i.prototype._update=function(t,e){var n=this,r=n.$el,s=n._vnode,o=Ep(n);n._vnode=t,s?n.$el=n.__patch__(s,t):n.$el=n.__patch__(n.$el,t,e,!1),o(),r&&(r.__vue__=null),n.$el&&(n.$el.__vue__=n);for(var a=n;a&&a.$vnode&&a.$parent&&a.$vnode===a.$parent._vnode;)a.$parent.$el=a.$el,a=a.$parent},i.prototype.$forceUpdate=function(){var t=this;t._watcher&&t._watcher.update()},i.prototype.$destroy=function(){var t=this;if(!t._isBeingDestroyed){ri(t,"beforeDestroy"),t._isBeingDestroyed=!0;var e=t.$parent;e&&!e._isBeingDestroyed&&!t.$options.abstract&&sr(e.$children,t),t._scope.stop(),t._data.__ob__&&t._data.__ob__.vmCount--,t._isDestroyed=!0,t.__patch__(t._vnode,null),ri(t,"destroyed"),t.$off(),t.$el&&(t.$el.__vue__=null),t.$vnode&&(t.$vnode.parent=null)}}}function f0(i,t,e){i.$el=t,i.$options.render||(i.$options.render=br),ri(i,"beforeMount");var n;n=function(){i._update(i._render(),e)};var r={before:function(){i._isMounted&&!i._isDestroyed&&ri(i,"beforeUpdate")}};new eu(i,n,ke,r,!0),e=!1;var s=i._preWatchers;if(s)for(var o=0;o<s.length;o++)s[o].run();return i.$vnode==null&&(i._isMounted=!0,ri(i,"mounted")),i}function h0(i,t,e,n,r){var s=n.data.scopedSlots,o=i.$scopedSlots,a=!!(s&&!s.$stable||o!==An&&!o.$stable||s&&i.$scopedSlots.$key!==s.$key||!s&&i.$scopedSlots.$key),l=!!(r||i.$options._renderChildren||a),u=i.$vnode;i.$options._parentVnode=n,i.$vnode=n,i._vnode&&(i._vnode.parent=n),i.$options._renderChildren=r;var f=n.data.attrs||An;i._attrsProxy&&Ra(i._attrsProxy,f,u.data&&u.data.attrs||An,i,"$attrs")&&(l=!0),i.$attrs=f,e=e||An;var h=i.$options._parentListeners;if(i._listenersProxy&&Ra(i._listenersProxy,e,h||An,i,"$listeners"),i.$listeners=i.$options._parentListeners=e,Tp(i,e,h),t&&i.$options.props){Qi(!1);for(var d=i._props,_=i.$options._propKeys||[],x=0;x<_.length;x++){var p=_[x],g=i.$options.props;d[p]=au(p,g,t,i)}Qi(!0),i.$options.propsData=t}l&&(i.$slots=Qc(r,n.context),i.$forceUpdate())}function Ap(i){for(;i&&(i=i.$parent);)if(i._inactive)return!0;return!1}function nu(i,t){if(t){if(i._directInactive=!1,Ap(i))return}else if(i._directInactive)return;if(i._inactive||i._inactive===null){i._inactive=!1;for(var e=0;e<i.$children.length;e++)nu(i.$children[e]);ri(i,"activated")}}function Cp(i,t){if(!(t&&(i._directInactive=!0,Ap(i)))&&!i._inactive){i._inactive=!0;for(var e=0;e<i.$children.length;e++)Cp(i.$children[e]);ri(i,"deactivated")}}function ri(i,t,e,n){n===void 0&&(n=!0),Rs();var r=hs,s=E_();n&&Ki(i);var o=i.$options[t],a="".concat(t," hook");if(o)for(var l=0,u=o.length;l<u;l++)tr(o[l],i,e||null,i,a);i._hasHookEvent&&i.$emit("hook:"+t),n&&(Ki(r),s&&s.on()),Is()}var wi=[],iu=[],Fa={},mc=!1,ru=!1,os=0;function d0(){os=wi.length=iu.length=0,Fa={},mc=ru=!1}var Pp=0,gc=Date.now;if(Un&&!Ls){var fl=window.performance;fl&&typeof fl.now=="function"&&gc()>document.createEvent("Event").timeStamp&&(gc=function(){return fl.now()})}var p0=function(i,t){if(i.post){if(!t.post)return 1}else if(t.post)return-1;return i.id-t.id};function m0(){Pp=gc(),ru=!0;var i,t;for(wi.sort(p0),os=0;os<wi.length;os++)i=wi[os],i.before&&i.before(),t=i.id,Fa[t]=null,i.run();var e=iu.slice(),n=wi.slice();d0(),v0(e),g0(n),y_(),La&&qn.devtools&&La.emit("flush")}function g0(i){for(var t=i.length;t--;){var e=i[t],n=e.vm;n&&n._watcher===e&&n._isMounted&&!n._isDestroyed&&ri(n,"updated")}}function _0(i){i._inactive=!1,iu.push(i)}function v0(i){for(var t=0;t<i.length;t++)i[t]._inactive=!0,nu(i[t],!0)}function x0(i){var t=i.id;if(Fa[t]==null&&!(i===Ji.target&&i.noRecurse)){if(Fa[t]=!0,!ru)wi.push(i);else{for(var e=wi.length-1;e>os&&wi[e].id>i.id;)e--;wi.splice(e+1,0,i)}mc||(mc=!0,tu(m0))}}function y0(i){var t=i.$options.provide;if(t){var e=xe(t)?t.call(i):t;if(!Qe(e))return;for(var n=A_(i),r=Ro?Reflect.ownKeys(e):Object.keys(e),s=0;s<r.length;s++){var o=r[s];Object.defineProperty(n,o,Object.getOwnPropertyDescriptor(e,o))}}}function M0(i){var t=Lp(i.$options.inject,i);t&&(Qi(!1),Object.keys(t).forEach(function(e){Rr(i,e,t[e])}),Qi(!0))}function Lp(i,t){if(i){for(var e=Object.create(null),n=Ro?Reflect.ownKeys(i):Object.keys(i),r=0;r<n.length;r++){var s=n[r];if(s!=="__ob__"){var o=i[s].from;if(o in t._provided)e[s]=t._provided[o];else if("default"in i[s]){var a=i[s].default;e[s]=xe(a)?a.call(t):a}}}return e}}function su(i,t,e,n,r){var s=this,o=r.options,a;on(n,"_uid")?(a=Object.create(n),a._original=n):(a=n,n=n._original);var l=ye(o._compiled),u=!l;this.data=i,this.props=t,this.children=e,this.parent=n,this.listeners=i.on||An,this.injections=Lp(o.inject,n),this.slots=function(){return s.$slots||oo(n,i.scopedSlots,s.$slots=Qc(e,n)),s.$slots},Object.defineProperty(this,"scopedSlots",{enumerable:!0,get:function(){return oo(n,i.scopedSlots,this.slots())}}),l&&(this.$options=o,this.$slots=this.slots(),this.$scopedSlots=oo(n,i.scopedSlots,this.$slots)),o._scopeId?this._c=function(f,h,d,_){var x=Ia(a,f,h,d,_,u);return x&&!qt(x)&&(x.fnScopeId=o._scopeId,x.fnContext=n),x}:this._c=function(f,h,d,_){return Ia(a,f,h,d,_,u)}}yp(su.prototype);function b0(i,t,e,n,r){var s=i.options,o={},a=s.props;if(nt(a))for(var l in a)o[l]=au(l,a,t||An);else nt(e.attrs)&&Uf(o,e.attrs),nt(e.props)&&Uf(o,e.props);var u=new su(e,o,r,n,i),f=s.render.call(null,u._c,u);if(f instanceof Fn)return zf(f,e,u.parent,s);if(qt(f)){for(var h=Jc(f)||[],d=new Array(h.length),_=0;_<h.length;_++)d[_]=zf(h[_],e,u.parent,s);return d}}function zf(i,t,e,n,r){var s=cc(i);return s.fnContext=e,s.fnOptions=n,t.slot&&((s.data||(s.data={})).slot=t.slot),s}function Uf(i,t){for(var e in t)i[Lr(e)]=t[e]}function Na(i){return i.name||i.__name||i._componentTag}var ou={init:function(i,t){if(i.componentInstance&&!i.componentInstance._isDestroyed&&i.data.keepAlive){var e=i;ou.prepatch(e,e)}else{var n=i.componentInstance=S0(i,Sr);n.$mount(t?i.elm:void 0,t)}},prepatch:function(i,t){var e=t.componentOptions,n=t.componentInstance=i.componentInstance;h0(n,e.propsData,e.listeners,t,e.children)},insert:function(i){var t=i.context,e=i.componentInstance;e._isMounted||(e._isMounted=!0,ri(e,"mounted")),i.data.keepAlive&&(t._isMounted?_0(e):nu(e,!0))},destroy:function(i){var t=i.componentInstance;t._isDestroyed||(i.data.keepAlive?Cp(t,!0):t.$destroy())}},kf=Object.keys(ou);function Bf(i,t,e,n,r){if(!Ut(i)){var s=e.$options._base;if(Qe(i)&&(i=s.extend(i)),typeof i=="function"){var o;if(Ut(i.cid)&&(o=i,i=Z_(o,s),i===void 0))return Y_(o,t,e,n,r);t=t||{},cu(i),nt(t.model)&&E0(i.options,t);var a=C_(t,i);if(ye(i.options.functional))return b0(i,a,t,e,n);var l=t.on;if(t.on=t.nativeOn,ye(i.options.abstract)){var u=t.slot;t={},u&&(t.slot=u)}w0(t);var f=Na(i.options)||r,h=new Fn("vue-component-".concat(i.cid).concat(f?"-".concat(f):""),t,void 0,void 0,void 0,e,{Ctor:i,propsData:a,listeners:l,tag:r,children:n},o);return h}}}function S0(i,t){var e={_isComponent:!0,_parentVnode:i,parent:t},n=i.data.inlineTemplate;return nt(n)&&(e.render=n.render,e.staticRenderFns=n.staticRenderFns),new i.componentOptions.Ctor(e)}function w0(i){for(var t=i.hook||(i.hook={}),e=0;e<kf.length;e++){var n=kf[e],r=t[n],s=ou[n];r!==s&&!(r&&r._merged)&&(t[n]=r?T0(s,r):s)}}function T0(i,t){var e=function(n,r){i(n,r),t(n,r)};return e._merged=!0,e}function E0(i,t){var e=i.model&&i.model.prop||"value",n=i.model&&i.model.event||"input";(t.attrs||(t.attrs={}))[e]=t.model.value;var r=t.on||(t.on={}),s=r[n],o=t.model.callback;nt(s)?(qt(s)?s.indexOf(o)===-1:s!==o)&&(r[n]=[o].concat(s)):r[n]=o}var A0=ke,hi=qn.optionMergeStrategies;function mo(i,t,e){if(e===void 0&&(e=!0),!t)return i;for(var n,r,s,o=Ro?Reflect.ownKeys(t):Object.keys(t),a=0;a<o.length;a++)n=o[a],n!=="__ob__"&&(r=i[n],s=t[n],!e||!on(i,n)?Zc(i,n,s):r!==s&&On(r)&&On(s)&&mo(r,s));return i}function Gf(i,t,e){return e?function(){var r=xe(t)?t.call(e,e):t,s=xe(i)?i.call(e,e):i;return r?mo(r,s):s}:t?i?function(){return mo(xe(t)?t.call(this,this):t,xe(i)?i.call(this,this):i)}:t:i}hi.data=function(i,t,e){return e?Gf(i,t,e):t&&typeof t!="function"?i:Gf(i,t)};function C0(i,t){var e=t?i?i.concat(t):qt(t)?t:[t]:i;return e&&P0(e)}function P0(i){for(var t=[],e=0;e<i.length;e++)t.indexOf(i[e])===-1&&t.push(i[e]);return t}ap.forEach(function(i){hi[i]=C0});function L0(i,t,e,n){var r=Object.create(i||null);return t?he(r,t):r}qa.forEach(function(i){hi[i+"s"]=L0});hi.watch=function(i,t,e,n){if(i===lc&&(i=void 0),t===lc&&(t=void 0),!t)return Object.create(i||null);if(!i)return t;var r={};he(r,i);for(var s in t){var o=r[s],a=t[s];o&&!qt(o)&&(o=[o]),r[s]=o?o.concat(a):qt(a)?a:[a]}return r};hi.props=hi.methods=hi.inject=hi.computed=function(i,t,e,n){if(!i)return t;var r=Object.create(null);return he(r,i),t&&he(r,t),r};hi.provide=function(i,t){return i?function(){var e=Object.create(null);return mo(e,xe(i)?i.call(this):i),t&&mo(e,xe(t)?t.call(this):t,!1),e}:t};var D0=function(i,t){return t===void 0?i:t};function R0(i,t){var e=i.props;if(e){var n={},r,s,o;if(qt(e))for(r=e.length;r--;)s=e[r],typeof s=="string"&&(o=Lr(s),n[o]={type:null});else if(On(e))for(var a in e)s=e[a],o=Lr(a),n[o]=On(s)?s:{type:s};i.props=n}}function I0(i,t){var e=i.inject;if(e){var n=i.inject={};if(qt(e))for(var r=0;r<e.length;r++)n[e[r]]={from:e[r]};else if(On(e))for(var s in e){var o=e[s];n[s]=On(o)?he({from:s},o):{from:o}}}}function O0(i){var t=i.directives;if(t)for(var e in t){var n=t[e];xe(n)&&(t[e]={bind:n,update:n})}}function Or(i,t,e){if(xe(t)&&(t=t.options),R0(t),I0(t),O0(t),!t._base&&(t.extends&&(i=Or(i,t.extends,e)),t.mixins))for(var n=0,r=t.mixins.length;n<r;n++)i=Or(i,t.mixins[n],e);var s={},o;for(o in i)a(o);for(o in t)on(i,o)||a(o);function a(l){var u=hi[l]||D0;s[l]=u(i[l],t[l],e,l)}return s}function za(i,t,e,n){if(typeof e=="string"){var r=i[t];if(on(r,e))return r[e];var s=Lr(e);if(on(r,s))return r[s];var o=c_(s);if(on(r,o))return r[o];var a=r[e]||r[s]||r[o];return a}}function au(i,t,e,n){var r=t[i],s=!on(e,i),o=e[i],a=Wf(Boolean,r.type);if(a>-1){if(s&&!on(r,"default"))o=!1;else if(o===""||o===Lo(i)){var l=Wf(String,r.type);(l<0||a<l)&&(o=!0)}}if(o===void 0){o=F0(n,r,i);var u=Yc;Qi(!0),Ci(o),Qi(u)}return o}function F0(i,t,e){if(on(t,"default")){var n=t.default;return i&&i.$options.propsData&&i.$options.propsData[e]===void 0&&i._props[e]!==void 0?i._props[e]:xe(n)&&_c(t.type)!=="Function"?n.call(i):n}}var N0=/^\s*function (\w+)/;function _c(i){var t=i&&i.toString().match(N0);return t?t[1]:""}function Hf(i,t){return _c(i)===_c(t)}function Wf(i,t){if(!qt(t))return Hf(t,i)?0:-1;for(var e=0,n=t.length;e<n;e++)if(Hf(t[e],i))return e;return-1}var Bi={enumerable:!0,configurable:!0,get:ke,set:ke};function lu(i,t,e){Bi.get=function(){return this[t][e]},Bi.set=function(r){this[t][e]=r},Object.defineProperty(i,e,Bi)}function z0(i){var t=i.$options;if(t.props&&U0(i,t.props),W_(i),t.methods&&W0(i,t.methods),t.data)k0(i);else{var e=Ci(i._data={});e&&e.vmCount++}t.computed&&H0(i,t.computed),t.watch&&t.watch!==lc&&V0(i,t.watch)}function U0(i,t){var e=i.$options.propsData||{},n=i._props=mp({}),r=i.$options._propKeys=[],s=!i.$parent;s||Qi(!1);var o=function(l){r.push(l);var u=au(l,t,e,i);Rr(n,l,u,void 0,!0),l in i||lu(i,"_props",l)};for(var a in t)o(a);Qi(!0)}function k0(i){var t=i.$options.data;t=i._data=xe(t)?B0(t,i):t||{},On(t)||(t={});var e=Object.keys(t),n=i.$options.props;i.$options.methods;for(var r=e.length;r--;){var s=e[r];n&&on(n,s)||lp(s)||lu(i,"_data",s)}var o=Ci(t);o&&o.vmCount++}function B0(i,t){Rs();try{return i.call(t,t)}catch(e){return Ir(e,t,"data()"),{}}finally{Is()}}var G0={lazy:!0};function H0(i,t){var e=i._computedWatchers=Object.create(null),n=Do();for(var r in t){var s=t[r],o=xe(s)?s:s.get;n||(e[r]=new eu(i,o||ke,ke,G0)),r in i||Dp(i,r,s)}}function Dp(i,t,e){var n=!Do();xe(e)?(Bi.get=n?Vf(t):jf(e),Bi.set=ke):(Bi.get=e.get?n&&e.cache!==!1?Vf(t):jf(e.get):ke,Bi.set=e.set||ke),Object.defineProperty(i,t,Bi)}function Vf(i){return function(){var e=this._computedWatchers&&this._computedWatchers[i];if(e)return e.dirty&&e.evaluate(),Ji.target&&e.depend(),e.value}}function jf(i){return function(){return i.call(this,this)}}function W0(i,t){i.$options.props;for(var e in t)i[e]=typeof t[e]!="function"?ke:ip(t[e],i)}function V0(i,t){for(var e in t){var n=t[e];if(qt(n))for(var r=0;r<n.length;r++)vc(i,e,n[r]);else vc(i,e,n)}}function vc(i,t,e,n){return On(e)&&(n=e,e=e.handler),typeof e=="string"&&(e=i[e]),i.$watch(t,e,n)}function j0(i){var t={};t.get=function(){return this._data};var e={};e.get=function(){return this._props},Object.defineProperty(i.prototype,"$data",t),Object.defineProperty(i.prototype,"$props",e),i.prototype.$set=Zc,i.prototype.$delete=dp,i.prototype.$watch=function(n,r,s){var o=this;if(On(r))return vc(o,n,r,s);s=s||{},s.user=!0;var a=new eu(o,n,r,s);if(s.immediate){var l='callback for immediate watcher "'.concat(a.expression,'"');Rs(),tr(r,o,[a.value],o,l),Is()}return function(){a.teardown()}}}var $0=0;function X0(i){i.prototype._init=function(t){var e=this;e._uid=$0++,e._isVue=!0,e.__v_skip=!0,e._scope=new w_(!0),e._scope.parent=void 0,e._scope._vm=!0,t&&t._isComponent?q0(e,t):e.$options=Or(cu(e.constructor),t||{},e),e._renderProxy=e,e._self=e,c0(e),r0(e),X_(e),ri(e,"beforeCreate",void 0,!1),M0(e),z0(e),y0(e),ri(e,"created"),e.$options.el&&e.$mount(e.$options.el)}}function q0(i,t){var e=i.$options=Object.create(i.constructor.options),n=t._parentVnode;e.parent=t.parent,e._parentVnode=n;var r=n.componentOptions;e.propsData=r.propsData,e._parentListeners=r.listeners,e._renderChildren=r.children,e._componentTag=r.tag,t.render&&(e.render=t.render,e.staticRenderFns=t.staticRenderFns)}function cu(i){var t=i.options;if(i.super){var e=cu(i.super),n=i.superOptions;if(e!==n){i.superOptions=e;var r=Y0(i);r&&he(i.extendOptions,r),t=i.options=Or(e,i.extendOptions),t.name&&(t.components[t.name]=i)}}return t}function Y0(i){var t,e=i.options,n=i.sealedOptions;for(var r in e)e[r]!==n[r]&&(t||(t={}),t[r]=e[r]);return t}function Le(i){this._init(i)}X0(Le);j0(Le);l0(Le);u0(Le);q_(Le);function Z0(i){i.use=function(t){var e=this._installedPlugins||(this._installedPlugins=[]);if(e.indexOf(t)>-1)return this;var n=ac(arguments,1);return n.unshift(this),xe(t.install)?t.install.apply(t,n):xe(t)&&t.apply(null,n),e.push(t),this}}function K0(i){i.mixin=function(t){return this.options=Or(this.options,t),this}}function J0(i){i.cid=0;var t=1;i.extend=function(e){e=e||{};var n=this,r=n.cid,s=e._Ctor||(e._Ctor={});if(s[r])return s[r];var o=Na(e)||Na(n.options),a=function(u){this._init(u)};return a.prototype=Object.create(n.prototype),a.prototype.constructor=a,a.cid=t++,a.options=Or(n.options,e),a.super=n,a.options.props&&Q0(a),a.options.computed&&tv(a),a.extend=n.extend,a.mixin=n.mixin,a.use=n.use,qa.forEach(function(l){a[l]=n[l]}),o&&(a.options.components[o]=a),a.superOptions=n.options,a.extendOptions=e,a.sealedOptions=he({},a.options),s[r]=a,a}}function Q0(i){var t=i.options.props;for(var e in t)lu(i.prototype,"_props",e)}function tv(i){var t=i.options.computed;for(var e in t)Dp(i.prototype,e,t[e])}function ev(i){qa.forEach(function(t){i[t]=function(e,n){return n?(t==="component"&&On(n)&&(n.name=n.name||e,n=this.options._base.extend(n)),t==="directive"&&xe(n)&&(n={bind:n,update:n}),this.options[t+"s"][e]=n,n):this.options[t+"s"][e]}})}function $f(i){return i&&(Na(i.Ctor.options)||i.tag)}function qo(i,t){return qt(i)?i.indexOf(t)>-1:typeof i=="string"?i.split(",").indexOf(t)>-1:i_(i)?i.test(t):!1}function Xf(i,t){var e=i.cache,n=i.keys,r=i._vnode,s=i.$vnode;for(var o in e){var a=e[o];if(a){var l=a.name;l&&!t(l)&&xc(e,o,n,r)}}s.componentOptions.children=void 0}function xc(i,t,e,n){var r=i[t];r&&(!n||r.tag!==n.tag)&&r.componentInstance.$destroy(),i[t]=null,sr(e,t)}var qf=[String,RegExp,Array],nv={name:"keep-alive",abstract:!0,props:{include:qf,exclude:qf,max:[String,Number]},methods:{cacheVNode:function(){var i=this,t=i.cache,e=i.keys,n=i.vnodeToCache,r=i.keyToCache;if(n){var s=n.tag,o=n.componentInstance,a=n.componentOptions;t[r]={name:$f(a),tag:s,componentInstance:o},e.push(r),this.max&&e.length>parseInt(this.max)&&xc(t,e[0],e,this._vnode),this.vnodeToCache=null}}},created:function(){this.cache=Object.create(null),this.keys=[]},destroyed:function(){for(var i in this.cache)xc(this.cache,i,this.keys)},mounted:function(){var i=this;this.cacheVNode(),this.$watch("include",function(t){Xf(i,function(e){return qo(t,e)})}),this.$watch("exclude",function(t){Xf(i,function(e){return!qo(t,e)})})},updated:function(){this.cacheVNode()},render:function(){var i=this.$slots.default,t=bp(i),e=t&&t.componentOptions;if(e){var n=$f(e),r=this,s=r.include,o=r.exclude;if(s&&(!n||!qo(s,n))||o&&n&&qo(o,n))return t;var a=this,l=a.cache,u=a.keys,f=t.key==null?e.Ctor.cid+(e.tag?"::".concat(e.tag):""):t.key;l[f]?(t.componentInstance=l[f].componentInstance,sr(u,f),u.push(f)):(this.vnodeToCache=t,this.keyToCache=f),t.data.keepAlive=!0}return t||i&&i[0]}},iv={KeepAlive:nv};function rv(i){var t={};t.get=function(){return qn},Object.defineProperty(i,"config",t),i.util={warn:A0,extend:he,mergeOptions:Or,defineReactive:Rr},i.set=Zc,i.delete=dp,i.nextTick=tu,i.observable=function(e){return Ci(e),e},i.options=Object.create(null),qa.forEach(function(e){i.options[e+"s"]=Object.create(null)}),i.options._base=i,he(i.options.components,iv),Z0(i),K0(i),J0(i),ev(i)}rv(Le);Object.defineProperty(Le.prototype,"$isServer",{get:Do});Object.defineProperty(Le.prototype,"$ssrContext",{get:function(){return this.$vnode&&this.$vnode.ssrContext}});Object.defineProperty(Le,"FunctionalRenderContext",{value:su});Le.version=n0;var sv=oi("style,class"),ov=oi("input,textarea,option,select,progress"),av=function(i,t,e){return e==="value"&&ov(i)&&t!=="button"||e==="selected"&&i==="option"||e==="checked"&&i==="input"||e==="muted"&&i==="video"},Rp=oi("contenteditable,draggable,spellcheck"),lv=oi("events,caret,typing,plaintext-only"),cv=function(i,t){return Ua(t)||t==="false"?"false":i==="contenteditable"&&lv(t)?t:"true"},uv=oi("allowfullscreen,async,autofocus,autoplay,checked,compact,controls,declare,default,defaultchecked,defaultmuted,defaultselected,defer,disabled,enabled,formnovalidate,hidden,indeterminate,inert,ismap,itemscope,loop,multiple,muted,nohref,noresize,noshade,novalidate,nowrap,open,pauseonexit,readonly,required,reversed,scoped,seamless,selected,sortable,truespeed,typemustmatch,visible"),yc="http://www.w3.org/1999/xlink",uu=function(i){return i.charAt(5)===":"&&i.slice(0,5)==="xlink"},Ip=function(i){return uu(i)?i.slice(6,i.length):""},Ua=function(i){return i==null||i===!1};function fv(i){for(var t=i.data,e=i,n=i;nt(n.componentInstance);)n=n.componentInstance._vnode,n&&n.data&&(t=Yf(n.data,t));for(;nt(e=e.parent);)e&&e.data&&(t=Yf(t,e.data));return hv(t.staticClass,t.class)}function Yf(i,t){return{staticClass:fu(i.staticClass,t.staticClass),class:nt(i.class)?[i.class,t.class]:t.class}}function hv(i,t){return nt(i)||nt(t)?fu(i,hu(t)):""}function fu(i,t){return i?t?i+" "+t:i:t||""}function hu(i){return Array.isArray(i)?dv(i):Qe(i)?pv(i):typeof i=="string"?i:""}function dv(i){for(var t="",e,n=0,r=i.length;n<r;n++)nt(e=hu(i[n]))&&e!==""&&(t&&(t+=" "),t+=e);return t}function pv(i){var t="";for(var e in i)i[e]&&(t&&(t+=" "),t+=e);return t}var mv={svg:"http://www.w3.org/2000/svg",math:"http://www.w3.org/1998/Math/MathML"},gv=oi("html,body,base,head,link,meta,style,title,address,article,aside,footer,header,h1,h2,h3,h4,h5,h6,hgroup,nav,section,div,dd,dl,dt,figcaption,figure,picture,hr,img,li,main,ol,p,pre,ul,a,b,abbr,bdi,bdo,br,cite,code,data,dfn,em,i,kbd,mark,q,rp,rt,rtc,ruby,s,samp,small,span,strong,sub,sup,time,u,var,wbr,area,audio,map,track,video,embed,object,param,source,canvas,script,noscript,del,ins,caption,col,colgroup,table,thead,tbody,td,th,tr,button,datalist,fieldset,form,input,label,legend,meter,optgroup,option,output,progress,select,textarea,details,dialog,menu,menuitem,summary,content,element,shadow,template,blockquote,iframe,tfoot"),du=oi("svg,animate,circle,clippath,cursor,defs,desc,ellipse,filter,font-face,foreignobject,g,glyph,image,line,marker,mask,missing-glyph,path,pattern,polygon,polyline,rect,switch,symbol,text,textpath,tspan,use,view",!0),Op=function(i){return gv(i)||du(i)};function _v(i){if(du(i))return"svg";if(i==="math")return"math"}var Yo=Object.create(null);function vv(i){if(!Un)return!0;if(Op(i))return!1;if(i=i.toLowerCase(),Yo[i]!=null)return Yo[i];var t=document.createElement(i);return i.indexOf("-")>-1?Yo[i]=t.constructor===window.HTMLUnknownElement||t.constructor===window.HTMLElement:Yo[i]=/HTMLUnknownElement/.test(t.toString())}var Mc=oi("text,number,password,search,email,tel,url");function xv(i){if(typeof i=="string"){var t=document.querySelector(i);return t||document.createElement("div")}else return i}function yv(i,t){var e=document.createElement(i);return i!=="select"||t.data&&t.data.attrs&&t.data.attrs.multiple!==void 0&&e.setAttribute("multiple","multiple"),e}function Mv(i,t){return document.createElementNS(mv[i],t)}function bv(i){return document.createTextNode(i)}function Sv(i){return document.createComment(i)}function wv(i,t,e){i.insertBefore(t,e)}function Tv(i,t){i.removeChild(t)}function Ev(i,t){i.appendChild(t)}function Av(i){return i.parentNode}function Cv(i){return i.nextSibling}function Pv(i){return i.tagName}function Lv(i,t){i.textContent=t}function Dv(i,t){i.setAttribute(t,"")}var Rv=Object.freeze({__proto__:null,createElement:yv,createElementNS:Mv,createTextNode:bv,createComment:Sv,insertBefore:wv,removeChild:Tv,appendChild:Ev,parentNode:Av,nextSibling:Cv,tagName:Pv,setTextContent:Lv,setStyleScope:Dv}),Iv={create:function(i,t){as(t)},update:function(i,t){i.data.ref!==t.data.ref&&(as(i,!0),as(t))},destroy:function(i){as(i,!0)}};function as(i,t){var e=i.data.ref;if(nt(e)){var n=i.context,r=i.componentInstance||i.elm,s=t?null:r,o=t?void 0:r;if(xe(e)){tr(e,n,[s],n,"template ref function");return}var a=i.data.refInFor,l=typeof e=="string"||typeof e=="number",u=pi(e),f=n.$refs;if(l||u){if(a){var h=l?f[e]:e.value;t?qt(h)&&sr(h,r):qt(h)?h.includes(r)||h.push(r):l?(f[e]=[r],Zf(n,e,f[e])):e.value=[r]}else if(l){if(t&&f[e]!==r)return;f[e]=o,Zf(n,e,s)}else if(u){if(t&&e.value!==r)return;e.value=s}}}}function Zf(i,t,e){var n=i._setupState;n&&on(n,t)&&(pi(n[t])?n[t].value=e:n[t]=e)}var Hi=new Fn("",{},[]),Hs=["create","activate","update","remove","destroy"];function cr(i,t){return i.key===t.key&&i.asyncFactory===t.asyncFactory&&(i.tag===t.tag&&i.isComment===t.isComment&&nt(i.data)===nt(t.data)&&Ov(i,t)||ye(i.isAsyncPlaceholder)&&Ut(t.asyncFactory.error))}function Ov(i,t){if(i.tag!=="input")return!0;var e,n=nt(e=i.data)&&nt(e=e.attrs)&&e.type,r=nt(e=t.data)&&nt(e=e.attrs)&&e.type;return n===r||Mc(n)&&Mc(r)}function Fv(i,t,e){var n,r,s={};for(n=t;n<=e;++n)r=i[n].key,nt(r)&&(s[r]=n);return s}function Nv(i){var t,e,n={},r=i.modules,s=i.nodeOps;for(t=0;t<Hs.length;++t)for(n[Hs[t]]=[],e=0;e<r.length;++e)nt(r[e][Hs[t]])&&n[Hs[t]].push(r[e][Hs[t]]);function o(L){return new Fn(s.tagName(L).toLowerCase(),{},[],void 0,L)}function a(L,E){function R(){--R.listeners===0&&l(L)}return R.listeners=E,R}function l(L){var E=s.parentNode(L);nt(E)&&s.removeChild(E,L)}function u(L,E,R,H,G,X,W){if(nt(L.elm)&&nt(X)&&(L=X[W]=cc(L)),L.isRootInsert=!G,!f(L,E,R,H)){var K=L.data,Q=L.children,ut=L.tag;nt(ut)?(L.elm=L.ns?s.createElementNS(L.ns,ut):s.createElement(ut,L),w(L),x(L,Q,E),nt(K)&&g(L,E),_(R,L.elm,H)):ye(L.isComment)?(L.elm=s.createComment(L.text),_(R,L.elm,H)):(L.elm=s.createTextNode(L.text),_(R,L.elm,H))}}function f(L,E,R,H){var G=L.data;if(nt(G)){var X=nt(L.componentInstance)&&G.keepAlive;if(nt(G=G.hook)&&nt(G=G.init)&&G(L,!1),nt(L.componentInstance))return h(L,E),_(R,L.elm,H),ye(X)&&d(L,E,R,H),!0}}function h(L,E){nt(L.data.pendingInsert)&&(E.push.apply(E,L.data.pendingInsert),L.data.pendingInsert=null),L.elm=L.componentInstance.$el,p(L)?(g(L,E),w(L)):(as(L),E.push(L))}function d(L,E,R,H){for(var G,X=L;X.componentInstance;)if(X=X.componentInstance._vnode,nt(G=X.data)&&nt(G=G.transition)){for(G=0;G<n.activate.length;++G)n.activate[G](Hi,X);E.push(X);break}_(R,L.elm,H)}function _(L,E,R){nt(L)&&(nt(R)?s.parentNode(R)===L&&s.insertBefore(L,E,R):s.appendChild(L,E))}function x(L,E,R){if(qt(E))for(var H=0;H<E.length;++H)u(E[H],R,L.elm,null,!0,E,H);else Po(L.text)&&s.appendChild(L.elm,s.createTextNode(String(L.text)))}function p(L){for(;L.componentInstance;)L=L.componentInstance._vnode;return nt(L.tag)}function g(L,E){for(var R=0;R<n.create.length;++R)n.create[R](Hi,L);t=L.data.hook,nt(t)&&(nt(t.create)&&t.create(Hi,L),nt(t.insert)&&E.push(L))}function w(L){var E;if(nt(E=L.fnScopeId))s.setStyleScope(L.elm,E);else for(var R=L;R;)nt(E=R.context)&&nt(E=E.$options._scopeId)&&s.setStyleScope(L.elm,E),R=R.parent;nt(E=Sr)&&E!==L.context&&E!==L.fnContext&&nt(E=E.$options._scopeId)&&s.setStyleScope(L.elm,E)}function T(L,E,R,H,G,X){for(;H<=G;++H)u(R[H],X,L,E,!1,R,H)}function S(L){var E,R,H=L.data;if(nt(H))for(nt(E=H.hook)&&nt(E=E.destroy)&&E(L),E=0;E<n.destroy.length;++E)n.destroy[E](L);if(nt(E=L.children))for(R=0;R<L.children.length;++R)S(L.children[R])}function M(L,E,R){for(;E<=R;++E){var H=L[E];nt(H)&&(nt(H.tag)?(P(H),S(H)):l(H.elm))}}function P(L,E){if(nt(E)||nt(L.data)){var R,H=n.remove.length+1;for(nt(E)?E.listeners+=H:E=a(L.elm,H),nt(R=L.componentInstance)&&nt(R=R._vnode)&&nt(R.data)&&P(R,E),R=0;R<n.remove.length;++R)n.remove[R](L,E);nt(R=L.data.hook)&&nt(R=R.remove)?R(L,E):E()}else l(L.elm)}function F(L,E,R,H,G){for(var X=0,W=0,K=E.length-1,Q=E[0],ut=E[K],j=R.length-1,rt=R[0],lt=R[j],q,vt,xt,Mt,St=!G;X<=K&&W<=j;)Ut(Q)?Q=E[++X]:Ut(ut)?ut=E[--K]:cr(Q,rt)?(b(Q,rt,H,R,W),Q=E[++X],rt=R[++W]):cr(ut,lt)?(b(ut,lt,H,R,j),ut=E[--K],lt=R[--j]):cr(Q,lt)?(b(Q,lt,H,R,j),St&&s.insertBefore(L,Q.elm,s.nextSibling(ut.elm)),Q=E[++X],lt=R[--j]):cr(ut,rt)?(b(ut,rt,H,R,W),St&&s.insertBefore(L,ut.elm,Q.elm),ut=E[--K],rt=R[++W]):(Ut(q)&&(q=Fv(E,X,K)),vt=nt(rt.key)?q[rt.key]:U(rt,E,X,K),Ut(vt)?u(rt,H,L,Q.elm,!1,R,W):(xt=E[vt],cr(xt,rt)?(b(xt,rt,H,R,W),E[vt]=void 0,St&&s.insertBefore(L,xt.elm,Q.elm)):u(rt,H,L,Q.elm,!1,R,W)),rt=R[++W]);X>K?(Mt=Ut(R[j+1])?null:R[j+1].elm,T(L,Mt,R,W,j,H)):W>j&&M(E,X,K)}function U(L,E,R,H){for(var G=R;G<H;G++){var X=E[G];if(nt(X)&&cr(L,X))return G}}function b(L,E,R,H,G,X){if(L!==E){nt(E.elm)&&nt(H)&&(E=H[G]=cc(E));var W=E.elm=L.elm;if(ye(L.isAsyncPlaceholder)){nt(E.asyncFactory.resolved)?k(L.elm,E,R):E.isAsyncPlaceholder=!0;return}if(ye(E.isStatic)&&ye(L.isStatic)&&E.key===L.key&&(ye(E.isCloned)||ye(E.isOnce))){E.componentInstance=L.componentInstance;return}var K,Q=E.data;nt(Q)&&nt(K=Q.hook)&&nt(K=K.prepatch)&&K(L,E);var ut=L.children,j=E.children;if(nt(Q)&&p(E)){for(K=0;K<n.update.length;++K)n.update[K](L,E);nt(K=Q.hook)&&nt(K=K.update)&&K(L,E)}Ut(E.text)?nt(ut)&&nt(j)?ut!==j&&F(W,ut,j,R,X):nt(j)?(nt(L.text)&&s.setTextContent(W,""),T(W,null,j,0,j.length-1,R)):nt(ut)?M(ut,0,ut.length-1):nt(L.text)&&s.setTextContent(W,""):L.text!==E.text&&s.setTextContent(W,E.text),nt(Q)&&nt(K=Q.hook)&&nt(K=K.postpatch)&&K(L,E)}}function C(L,E,R){if(ye(R)&&nt(L.parent))L.parent.data.pendingInsert=E;else for(var H=0;H<E.length;++H)E[H].data.hook.insert(E[H])}var A=oi("attrs,class,staticClass,staticStyle,key");function k(L,E,R,H){var G,X=E.tag,W=E.data,K=E.children;if(H=H||W&&W.pre,E.elm=L,ye(E.isComment)&&nt(E.asyncFactory))return E.isAsyncPlaceholder=!0,!0;if(nt(W)&&(nt(G=W.hook)&&nt(G=G.init)&&G(E,!0),nt(G=E.componentInstance)))return h(E,R),!0;if(nt(X)){if(nt(K))if(!L.hasChildNodes())x(E,K,R);else if(nt(G=W)&&nt(G=G.domProps)&&nt(G=G.innerHTML)){if(G!==L.innerHTML)return!1}else{for(var Q=!0,ut=L.firstChild,j=0;j<K.length;j++){if(!ut||!k(ut,K[j],R,H)){Q=!1;break}ut=ut.nextSibling}if(!Q||ut)return!1}if(nt(W)){var rt=!1;for(var lt in W)if(!A(lt)){rt=!0,g(E,R);break}!rt&&W.class&&Oa(W.class)}}else L.data!==E.text&&(L.data=E.text);return!0}return function(E,R,H,G){if(Ut(R)){nt(E)&&S(E);return}var X=!1,W=[];if(Ut(E))X=!0,u(R,W);else{var K=nt(E.nodeType);if(!K&&cr(E,R))b(E,R,W,null,null,G);else{if(K){if(E.nodeType===1&&E.hasAttribute(wf)&&(E.removeAttribute(wf),H=!0),ye(H)&&k(E,R,W))return C(R,W,!0),E;E=o(E)}var Q=E.elm,ut=s.parentNode(Q);if(u(R,W,Q._leaveCb?null:ut,s.nextSibling(Q)),nt(R.parent))for(var j=R.parent,rt=p(R);j;){for(var lt=0;lt<n.destroy.length;++lt)n.destroy[lt](j);if(j.elm=R.elm,rt){for(var q=0;q<n.create.length;++q)n.create[q](Hi,j);var vt=j.data.hook.insert;if(vt.merged)for(var xt=vt.fns.slice(1),Mt=0;Mt<xt.length;Mt++)xt[Mt]()}else as(j);j=j.parent}nt(ut)?M([E],0,0):nt(E.tag)&&S(E)}}return C(R,W,X),R.elm}}var zv={create:hl,update:hl,destroy:function(t){hl(t,Hi)}};function hl(i,t){(i.data.directives||t.data.directives)&&Uv(i,t)}function Uv(i,t){var e=i===Hi,n=t===Hi,r=Kf(i.data.directives,i.context),s=Kf(t.data.directives,t.context),o=[],a=[],l,u,f;for(l in s)u=r[l],f=s[l],u?(f.oldValue=u.value,f.oldArg=u.arg,Ws(f,"update",t,i),f.def&&f.def.componentUpdated&&a.push(f)):(Ws(f,"bind",t,i),f.def&&f.def.inserted&&o.push(f));if(o.length){var h=function(){for(var d=0;d<o.length;d++)Ws(o[d],"inserted",t,i)};e?Gi(t,"insert",h):h()}if(a.length&&Gi(t,"postpatch",function(){for(var d=0;d<a.length;d++)Ws(a[d],"componentUpdated",t,i)}),!e)for(l in r)s[l]||Ws(r[l],"unbind",i,i,n)}var kv=Object.create(null);function Kf(i,t){var e=Object.create(null);if(!i)return e;var n,r;for(n=0;n<i.length;n++){if(r=i[n],r.modifiers||(r.modifiers=kv),e[Bv(r)]=r,t._setupState&&t._setupState.__sfc){var s=r.def||za(t,"_setupState","v-"+r.name);typeof s=="function"?r.def={bind:s,update:s}:r.def=s}r.def=r.def||za(t.$options,"directives",r.name)}return e}function Bv(i){return i.rawName||"".concat(i.name,".").concat(Object.keys(i.modifiers||{}).join("."))}function Ws(i,t,e,n,r){var s=i.def&&i.def[t];if(s)try{s(e.elm,i,e,n,r)}catch(o){Ir(o,e.context,"directive ".concat(i.name," ").concat(t," hook"))}}var Gv=[Iv,zv];function Jf(i,t){var e=t.componentOptions;if(!(nt(e)&&e.Ctor.options.inheritAttrs===!1)&&!(Ut(i.data.attrs)&&Ut(t.data.attrs))){var n,r,s,o=t.elm,a=i.data.attrs||{},l=t.data.attrs||{};(nt(l.__ob__)||ye(l._v_attr_proxy))&&(l=t.data.attrs=he({},l));for(n in l)r=l[n],s=a[n],s!==r&&Qf(o,n,r,t.data.pre);(Ls||cp)&&l.value!==a.value&&Qf(o,"value",l.value);for(n in a)Ut(l[n])&&(uu(n)?o.removeAttributeNS(yc,Ip(n)):Rp(n)||o.removeAttribute(n))}}function Qf(i,t,e,n){n||i.tagName.indexOf("-")>-1?th(i,t,e):uv(t)?Ua(e)?i.removeAttribute(t):(e=t==="allowfullscreen"&&i.tagName==="EMBED"?"true":t,i.setAttribute(t,e)):Rp(t)?i.setAttribute(t,cv(t,e)):uu(t)?Ua(e)?i.removeAttributeNS(yc,Ip(t)):i.setAttributeNS(yc,t,e):th(i,t,e)}function th(i,t,e){if(Ua(e))i.removeAttribute(t);else{if(Ls&&!Ds&&i.tagName==="TEXTAREA"&&t==="placeholder"&&e!==""&&!i.__ieph){var n=function(r){r.stopImmediatePropagation(),i.removeEventListener("input",n)};i.addEventListener("input",n),i.__ieph=!0}i.setAttribute(t,e)}}var Hv={create:Jf,update:Jf};function eh(i,t){var e=t.elm,n=t.data,r=i.data;if(!(Ut(n.staticClass)&&Ut(n.class)&&(Ut(r)||Ut(r.staticClass)&&Ut(r.class)))){var s=fv(t),o=e._transitionClasses;nt(o)&&(s=fu(s,hu(o))),s!==e._prevClass&&(e.setAttribute("class",s),e._prevClass=s)}}var Wv={create:eh,update:eh},dl="__r",pl="__c";function Vv(i){if(nt(i[dl])){var t=Ls?"change":"input";i[t]=[].concat(i[dl],i[t]||[]),delete i[dl]}nt(i[pl])&&(i.change=[].concat(i[pl],i.change||[]),delete i[pl])}var go;function jv(i,t,e){var n=go;return function r(){var s=t.apply(null,arguments);s!==null&&Fp(i,r,e,n)}}var $v=hc&&!(Tf&&Number(Tf[1])<=53);function Xv(i,t,e,n){if($v){var r=Pp,s=t;t=s._wrapper=function(o){if(o.target===o.currentTarget||o.timeStamp>=r||o.timeStamp<=0||o.target.ownerDocument!==document)return s.apply(this,arguments)}}go.addEventListener(i,t,up?{capture:e,passive:n}:e)}function Fp(i,t,e,n){(n||go).removeEventListener(i,t._wrapper||t,e)}function ml(i,t){if(!(Ut(i.data.on)&&Ut(t.data.on))){var e=t.data.on||{},n=i.data.on||{};go=t.elm||i.elm,Vv(e),gp(e,n,Xv,Fp,jv,t.context),go=void 0}}var qv={create:ml,update:ml,destroy:function(i){return ml(i,Hi)}},Zo;function nh(i,t){if(!(Ut(i.data.domProps)&&Ut(t.data.domProps))){var e,n,r=t.elm,s=i.data.domProps||{},o=t.data.domProps||{};(nt(o.__ob__)||ye(o._v_attr_proxy))&&(o=t.data.domProps=he({},o));for(e in s)e in o||(r[e]="");for(e in o){if(n=o[e],e==="textContent"||e==="innerHTML"){if(t.children&&(t.children.length=0),n===s[e])continue;r.childNodes.length===1&&r.removeChild(r.childNodes[0])}if(e==="value"&&r.tagName!=="PROGRESS"){r._value=n;var a=Ut(n)?"":String(n);Yv(r,a)&&(r.value=a)}else if(e==="innerHTML"&&du(r.tagName)&&Ut(r.innerHTML)){Zo=Zo||document.createElement("div"),Zo.innerHTML="<svg>".concat(n,"</svg>");for(var l=Zo.firstChild;r.firstChild;)r.removeChild(r.firstChild);for(;l.firstChild;)r.appendChild(l.firstChild)}else if(n!==s[e])try{r[e]=n}catch{}}}}function Yv(i,t){return!i.composing&&(i.tagName==="OPTION"||Zv(i,t)||Kv(i,t))}function Zv(i,t){var e=!0;try{e=document.activeElement!==i}catch{}return e&&i.value!==t}function Kv(i,t){var e=i.value,n=i._vModifiers;if(nt(n)){if(n.number)return uo(e)!==uo(t);if(n.trim)return e.trim()!==t.trim()}return e!==t}var Jv={create:nh,update:nh},Qv=kr(function(i){var t={},e=/;(?![^(]*\))/g,n=/:(.+)/;return i.split(e).forEach(function(r){if(r){var s=r.split(n);s.length>1&&(t[s[0].trim()]=s[1].trim())}}),t});function gl(i){var t=Np(i.style);return i.staticStyle?he(i.staticStyle,t):t}function Np(i){return Array.isArray(i)?rp(i):typeof i=="string"?Qv(i):i}function tx(i,t){var e={},n;if(t)for(var r=i;r.componentInstance;)r=r.componentInstance._vnode,r&&r.data&&(n=gl(r.data))&&he(e,n);(n=gl(i.data))&&he(e,n);for(var s=i;s=s.parent;)s.data&&(n=gl(s.data))&&he(e,n);return e}var ex=/^--/,ih=/\s*!important$/,rh=function(i,t,e){if(ex.test(t))i.style.setProperty(t,e);else if(ih.test(e))i.style.setProperty(Lo(t),e.replace(ih,""),"important");else{var n=nx(t);if(Array.isArray(e))for(var r=0,s=e.length;r<s;r++)i.style[n]=e[r];else i.style[n]=e}},sh=["Webkit","Moz","ms"],Ko,nx=kr(function(i){if(Ko=Ko||document.createElement("div").style,i=Lr(i),i!=="filter"&&i in Ko)return i;for(var t=i.charAt(0).toUpperCase()+i.slice(1),e=0;e<sh.length;e++){var n=sh[e]+t;if(n in Ko)return n}});function oh(i,t){var e=t.data,n=i.data;if(!(Ut(e.staticStyle)&&Ut(e.style)&&Ut(n.staticStyle)&&Ut(n.style))){var r,s,o=t.elm,a=n.staticStyle,l=n.normalizedStyle||n.style||{},u=a||l,f=Np(t.data.style)||{};t.data.normalizedStyle=nt(f.__ob__)?he({},f):f;var h=tx(t,!0);for(s in u)Ut(h[s])&&rh(o,s,"");for(s in h)r=h[s],rh(o,s,r??"")}}var ix={create:oh,update:oh},zp=/\s+/;function Up(i,t){if(!(!t||!(t=t.trim())))if(i.classList)t.indexOf(" ")>-1?t.split(zp).forEach(function(n){return i.classList.add(n)}):i.classList.add(t);else{var e=" ".concat(i.getAttribute("class")||""," ");e.indexOf(" "+t+" ")<0&&i.setAttribute("class",(e+t).trim())}}function kp(i,t){if(!(!t||!(t=t.trim())))if(i.classList)t.indexOf(" ")>-1?t.split(zp).forEach(function(r){return i.classList.remove(r)}):i.classList.remove(t),i.classList.length||i.removeAttribute("class");else{for(var e=" ".concat(i.getAttribute("class")||""," "),n=" "+t+" ";e.indexOf(n)>=0;)e=e.replace(n," ");e=e.trim(),e?i.setAttribute("class",e):i.removeAttribute("class")}}function Bp(i){if(i){if(typeof i=="object"){var t={};return i.css!==!1&&he(t,ah(i.name||"v")),he(t,i),t}else if(typeof i=="string")return ah(i)}}var ah=kr(function(i){return{enterClass:"".concat(i,"-enter"),enterToClass:"".concat(i,"-enter-to"),enterActiveClass:"".concat(i,"-enter-active"),leaveClass:"".concat(i,"-leave"),leaveToClass:"".concat(i,"-leave-to"),leaveActiveClass:"".concat(i,"-leave-active")}}),Gp=Un&&!Ds,is="transition",_l="animation",wa="transition",ka="transitionend",bc="animation",Hp="animationend";Gp&&(window.ontransitionend===void 0&&window.onwebkittransitionend!==void 0&&(wa="WebkitTransition",ka="webkitTransitionEnd"),window.onanimationend===void 0&&window.onwebkitanimationend!==void 0&&(bc="WebkitAnimation",Hp="webkitAnimationEnd"));var lh=Un?window.requestAnimationFrame?window.requestAnimationFrame.bind(window):setTimeout:function(i){return i()};function Wp(i){lh(function(){lh(i)})}function wr(i,t){var e=i._transitionClasses||(i._transitionClasses=[]);e.indexOf(t)<0&&(e.push(t),Up(i,t))}function Ti(i,t){i._transitionClasses&&sr(i._transitionClasses,t),kp(i,t)}function Vp(i,t,e){var n=jp(i,t),r=n.type,s=n.timeout,o=n.propCount;if(!r)return e();var a=r===is?ka:Hp,l=0,u=function(){i.removeEventListener(a,f),e()},f=function(h){h.target===i&&++l>=o&&u()};setTimeout(function(){l<o&&u()},s+1),i.addEventListener(a,f)}var rx=/\b(transform|all)(,|$)/;function jp(i,t){var e=window.getComputedStyle(i),n=(e[wa+"Delay"]||"").split(", "),r=(e[wa+"Duration"]||"").split(", "),s=ch(n,r),o=(e[bc+"Delay"]||"").split(", "),a=(e[bc+"Duration"]||"").split(", "),l=ch(o,a),u,f=0,h=0;t===is?s>0&&(u=is,f=s,h=r.length):t===_l?l>0&&(u=_l,f=l,h=a.length):(f=Math.max(s,l),u=f>0?s>l?is:_l:null,h=u?u===is?r.length:a.length:0);var d=u===is&&rx.test(e[wa+"Property"]);return{type:u,timeout:f,propCount:h,hasTransform:d}}function ch(i,t){for(;i.length<t.length;)i=i.concat(i);return Math.max.apply(null,t.map(function(e,n){return uh(e)+uh(i[n])}))}function uh(i){return Number(i.slice(0,-1).replace(",","."))*1e3}function Sc(i,t){var e=i.elm;nt(e._leaveCb)&&(e._leaveCb.cancelled=!0,e._leaveCb());var n=Bp(i.data.transition);if(!Ut(n)&&!(nt(e._enterCb)||e.nodeType!==1)){for(var r=n.css,s=n.type,o=n.enterClass,a=n.enterToClass,l=n.enterActiveClass,u=n.appearClass,f=n.appearToClass,h=n.appearActiveClass,d=n.beforeEnter,_=n.enter,x=n.afterEnter,p=n.enterCancelled,g=n.beforeAppear,w=n.appear,T=n.afterAppear,S=n.appearCancelled,M=n.duration,P=Sr,F=Sr.$vnode;F&&F.parent;)P=F.context,F=F.parent;var U=!P._isMounted||!i.isRootInsert;if(!(U&&!w&&w!=="")){var b=U&&u?u:o,C=U&&h?h:l,A=U&&f?f:a,k=U&&g||d,L=U&&xe(w)?w:_,E=U&&T||x,R=U&&S||p,H=uo(Qe(M)?M.enter:M),G=r!==!1&&!Ds,X=pu(L),W=e._enterCb=Pa(function(){G&&(Ti(e,A),Ti(e,C)),W.cancelled?(G&&Ti(e,b),R&&R(e)):E&&E(e),e._enterCb=null});i.data.show||Gi(i,"insert",function(){var K=e.parentNode,Q=K&&K._pending&&K._pending[i.key];Q&&Q.tag===i.tag&&Q.elm._leaveCb&&Q.elm._leaveCb(),L&&L(e,W)}),k&&k(e),G&&(wr(e,b),wr(e,C),Wp(function(){Ti(e,b),W.cancelled||(wr(e,A),X||(Xp(H)?setTimeout(W,H):Vp(e,s,W)))})),i.data.show&&(t&&t(),L&&L(e,W)),!G&&!X&&W()}}}function $p(i,t){var e=i.elm;nt(e._enterCb)&&(e._enterCb.cancelled=!0,e._enterCb());var n=Bp(i.data.transition);if(Ut(n)||e.nodeType!==1)return t();if(nt(e._leaveCb))return;var r=n.css,s=n.type,o=n.leaveClass,a=n.leaveToClass,l=n.leaveActiveClass,u=n.beforeLeave,f=n.leave,h=n.afterLeave,d=n.leaveCancelled,_=n.delayLeave,x=n.duration,p=r!==!1&&!Ds,g=pu(f),w=uo(Qe(x)?x.leave:x),T=e._leaveCb=Pa(function(){e.parentNode&&e.parentNode._pending&&(e.parentNode._pending[i.key]=null),p&&(Ti(e,a),Ti(e,l)),T.cancelled?(p&&Ti(e,o),d&&d(e)):(t(),h&&h(e)),e._leaveCb=null});_?_(S):S();function S(){T.cancelled||(!i.data.show&&e.parentNode&&((e.parentNode._pending||(e.parentNode._pending={}))[i.key]=i),u&&u(e),p&&(wr(e,o),wr(e,l),Wp(function(){Ti(e,o),T.cancelled||(wr(e,a),g||(Xp(w)?setTimeout(T,w):Vp(e,s,T)))})),f&&f(e,T),!p&&!g&&T())}}function Xp(i){return typeof i=="number"&&!isNaN(i)}function pu(i){if(Ut(i))return!1;var t=i.fns;return nt(t)?pu(Array.isArray(t)?t[0]:t):(i._length||i.length)>1}function fh(i,t){t.data.show!==!0&&Sc(t)}var sx=Un?{create:fh,activate:fh,remove:function(i,t){i.data.show!==!0?$p(i,t):t()}}:{},ox=[Hv,Wv,qv,Jv,ix,sx],ax=ox.concat(Gv),lx=Nv({nodeOps:Rv,modules:ax});Ds&&document.addEventListener("selectionchange",function(){var i=document.activeElement;i&&i.vmodel&&mu(i,"input")});var qp={inserted:function(i,t,e,n){e.tag==="select"?(n.elm&&!n.elm._vOptions?Gi(e,"postpatch",function(){qp.componentUpdated(i,t,e)}):hh(i,t,e.context),i._vOptions=[].map.call(i.options,Ba)):(e.tag==="textarea"||Mc(i.type))&&(i._vModifiers=t.modifiers,t.modifiers.lazy||(i.addEventListener("compositionstart",cx),i.addEventListener("compositionend",mh),i.addEventListener("change",mh),Ds&&(i.vmodel=!0)))},componentUpdated:function(i,t,e){if(e.tag==="select"){hh(i,t,e.context);var n=i._vOptions,r=i._vOptions=[].map.call(i.options,Ba);if(r.some(function(o,a){return!Dr(o,n[a])})){var s=i.multiple?t.value.some(function(o){return ph(o,r)}):t.value!==t.oldValue&&ph(t.value,r);s&&mu(i,"change")}}}};function hh(i,t,e){dh(i,t),(Ls||cp)&&setTimeout(function(){dh(i,t)},0)}function dh(i,t,e){var n=t.value,r=i.multiple;if(!(r&&!Array.isArray(n))){for(var s,o,a=0,l=i.options.length;a<l;a++)if(o=i.options[a],r)s=op(n,Ba(o))>-1,o.selected!==s&&(o.selected=s);else if(Dr(Ba(o),n)){i.selectedIndex!==a&&(i.selectedIndex=a);return}r||(i.selectedIndex=-1)}}function ph(i,t){return t.every(function(e){return!Dr(e,i)})}function Ba(i){return"_value"in i?i._value:i.value}function cx(i){i.target.composing=!0}function mh(i){i.target.composing&&(i.target.composing=!1,mu(i.target,"input"))}function mu(i,t){var e=document.createEvent("HTMLEvents");e.initEvent(t,!0,!0),i.dispatchEvent(e)}function wc(i){return i.componentInstance&&(!i.data||!i.data.transition)?wc(i.componentInstance._vnode):i}var ux={bind:function(i,t,e){var n=t.value;e=wc(e);var r=e.data&&e.data.transition,s=i.__vOriginalDisplay=i.style.display==="none"?"":i.style.display;n&&r?(e.data.show=!0,Sc(e,function(){i.style.display=s})):i.style.display=n?s:"none"},update:function(i,t,e){var n=t.value,r=t.oldValue;if(!n!=!r){e=wc(e);var s=e.data&&e.data.transition;s?(e.data.show=!0,n?Sc(e,function(){i.style.display=i.__vOriginalDisplay}):$p(e,function(){i.style.display="none"})):i.style.display=n?i.__vOriginalDisplay:"none"}},unbind:function(i,t,e,n,r){r||(i.style.display=i.__vOriginalDisplay)}},fx={model:qp,show:ux},Yp={name:String,appear:Boolean,css:Boolean,mode:String,type:String,enterClass:String,leaveClass:String,enterToClass:String,leaveToClass:String,enterActiveClass:String,leaveActiveClass:String,appearClass:String,appearActiveClass:String,appearToClass:String,duration:[Number,String,Object]};function Tc(i){var t=i&&i.componentOptions;return t&&t.Ctor.options.abstract?Tc(bp(t.children)):i}function Zp(i){var t={},e=i.$options;for(var n in e.propsData)t[n]=i[n];var r=e._parentListeners;for(var n in r)t[Lr(n)]=r[n];return t}function gh(i,t){if(/\d-keep-alive$/.test(t.tag))return i("keep-alive",{props:t.componentOptions.propsData})}function hx(i){for(;i=i.parent;)if(i.data.transition)return!0}function dx(i,t){return t.key===i.key&&t.tag===i.tag}var px=function(i){return i.tag||ho(i)},mx=function(i){return i.name==="show"},gx={name:"transition",props:Yp,abstract:!0,render:function(i){var t=this,e=this.$slots.default;if(e&&(e=e.filter(px),!!e.length)){var n=this.mode,r=e[0];if(hx(this.$vnode))return r;var s=Tc(r);if(!s)return r;if(this._leaving)return gh(i,r);var o="__transition-".concat(this._uid,"-");s.key=s.key==null?s.isComment?o+"comment":o+s.tag:Po(s.key)?String(s.key).indexOf(o)===0?s.key:o+s.key:s.key;var a=(s.data||(s.data={})).transition=Zp(this),l=this._vnode,u=Tc(l);if(s.data.directives&&s.data.directives.some(mx)&&(s.data.show=!0),u&&u.data&&!dx(s,u)&&!ho(u)&&!(u.componentInstance&&u.componentInstance._vnode.isComment)){var f=u.data.transition=he({},a);if(n==="out-in")return this._leaving=!0,Gi(f,"afterLeave",function(){t._leaving=!1,t.$forceUpdate()}),gh(i,r);if(n==="in-out"){if(ho(s))return l;var h,d=function(){h()};Gi(a,"afterEnter",d),Gi(a,"enterCancelled",d),Gi(f,"delayLeave",function(_){h=_})}}return r}}},Kp=he({tag:String,moveClass:String},Yp);delete Kp.mode;var _x={props:Kp,beforeMount:function(){var i=this,t=this._update;this._update=function(e,n){var r=Ep(i);i.__patch__(i._vnode,i.kept,!1,!0),i._vnode=i.kept,r(),t.call(i,e,n)}},render:function(i){for(var t=this.tag||this.$vnode.data.tag||"span",e=Object.create(null),n=this.prevChildren=this.children,r=this.$slots.default||[],s=this.children=[],o=Zp(this),a=0;a<r.length;a++){var l=r[a];l.tag&&l.key!=null&&String(l.key).indexOf("__vlist")!==0&&(s.push(l),e[l.key]=l,(l.data||(l.data={})).transition=o)}if(n){for(var u=[],f=[],a=0;a<n.length;a++){var l=n[a];l.data.transition=o,l.data.pos=l.elm.getBoundingClientRect(),e[l.key]?u.push(l):f.push(l)}this.kept=i(t,null,u),this.removed=f}return i(t,null,s)},updated:function(){var i=this.prevChildren,t=this.moveClass||(this.name||"v")+"-move";!i.length||!this.hasMove(i[0].elm,t)||(i.forEach(vx),i.forEach(xx),i.forEach(yx),this._reflow=document.body.offsetHeight,i.forEach(function(e){if(e.data.moved){var n=e.elm,r=n.style;wr(n,t),r.transform=r.WebkitTransform=r.transitionDuration="",n.addEventListener(ka,n._moveCb=function s(o){o&&o.target!==n||(!o||/transform$/.test(o.propertyName))&&(n.removeEventListener(ka,s),n._moveCb=null,Ti(n,t))})}}))},methods:{hasMove:function(i,t){if(!Gp)return!1;if(this._hasMove)return this._hasMove;var e=i.cloneNode();i._transitionClasses&&i._transitionClasses.forEach(function(r){kp(e,r)}),Up(e,t),e.style.display="none",this.$el.appendChild(e);var n=jp(e);return this.$el.removeChild(e),this._hasMove=n.hasTransform}}};function vx(i){i.elm._moveCb&&i.elm._moveCb(),i.elm._enterCb&&i.elm._enterCb()}function xx(i){i.data.newPos=i.elm.getBoundingClientRect()}function yx(i){var t=i.data.pos,e=i.data.newPos,n=t.left-e.left,r=t.top-e.top;if(n||r){i.data.moved=!0;var s=i.elm.style;s.transform=s.WebkitTransform="translate(".concat(n,"px,").concat(r,"px)"),s.transitionDuration="0s"}}var Mx={Transition:gx,TransitionGroup:_x};Le.config.mustUseProp=av;Le.config.isReservedTag=Op;Le.config.isReservedAttr=sv;Le.config.getTagNamespace=_v;Le.config.isUnknownElement=vv;he(Le.options.directives,fx);he(Le.options.components,Mx);Le.prototype.__patch__=Un?lx:ke;Le.prototype.$mount=function(i,t){return i=i&&Un?xv(i):void 0,f0(this,i,t)};Un&&setTimeout(function(){qn.devtools&&La&&La.emit("init",Le)},0);/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const gu="150",bx=0,_h=1,Sx=2,Jp=1,wx=2,eo=3,er=0,Dn=1,Ei=2,qi=0,ds=1,vh=2,xh=3,yh=4,Tx=5,rs=100,Ex=101,Ax=102,Mh=103,bh=104,Cx=200,Px=201,Lx=202,Dx=203,Qp=204,tm=205,Rx=206,Ix=207,Ox=208,Fx=209,Nx=210,zx=0,Ux=1,kx=2,Ec=3,Bx=4,Gx=5,Hx=6,Wx=7,em=0,Vx=1,jx=2,Ai=0,$x=1,Xx=2,qx=3,nm=4,Yx=5,im=300,ys=301,Ms=302,Ac=303,Cc=304,Ya=306,Pc=1e3,ei=1001,Lc=1002,nn=1003,Sh=1004,vl=1005,jn=1006,Zx=1007,_o=1008,Fr=1009,Kx=1010,Jx=1011,rm=1012,Qx=1013,xr=1014,yr=1015,vo=1016,ty=1017,ey=1018,ps=1020,ny=1021,ni=1023,iy=1024,ry=1025,Tr=1026,bs=1027,sy=1028,oy=1029,ay=1030,ly=1031,cy=1033,xl=33776,yl=33777,Ml=33778,bl=33779,wh=35840,Th=35841,Eh=35842,Ah=35843,uy=36196,Ch=37492,Ph=37496,Lh=37808,Dh=37809,Rh=37810,Ih=37811,Oh=37812,Fh=37813,Nh=37814,zh=37815,Uh=37816,kh=37817,Bh=37818,Gh=37819,Hh=37820,Wh=37821,Sl=36492,fy=36283,Vh=36284,jh=36285,$h=36286,Nr=3e3,me=3001,hy=3200,dy=3201,sm=0,py=1,li="srgb",xo="srgb-linear",om="display-p3",wl=7680,my=519,Xh=35044,qh="300 es",Dc=1035;class Os{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const r=this._listeners[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tl=Math.PI/180,Yh=180/Math.PI;function Io(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function Tn(i,t,e){return Math.max(t,Math.min(e,i))}function gy(i,t){return(i%t+t)%t}function El(i,t,e){return(1-e)*i+e*t}function Zh(i){return(i&i-1)===0&&i!==0}function _y(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jo(i,t){switch(t.constructor){case Float32Array:return i;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Jt{constructor(t=0,e=0){Jt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class sn{constructor(){sn.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1]}set(t,e,n,r,s,o,a,l,u){const f=this.elements;return f[0]=t,f[1]=r,f[2]=a,f[3]=e,f[4]=s,f[5]=l,f[6]=n,f[7]=o,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],u=n[1],f=n[4],h=n[7],d=n[2],_=n[5],x=n[8],p=r[0],g=r[3],w=r[6],T=r[1],S=r[4],M=r[7],P=r[2],F=r[5],U=r[8];return s[0]=o*p+a*T+l*P,s[3]=o*g+a*S+l*F,s[6]=o*w+a*M+l*U,s[1]=u*p+f*T+h*P,s[4]=u*g+f*S+h*F,s[7]=u*w+f*M+h*U,s[2]=d*p+_*T+x*P,s[5]=d*g+_*S+x*F,s[8]=d*w+_*M+x*U,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],u=t[7],f=t[8];return e*o*f-e*a*u-n*s*f+n*a*l+r*s*u-r*o*l}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],u=t[7],f=t[8],h=f*o-a*u,d=a*l-f*s,_=u*s-o*l,x=e*h+n*d+r*_;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const p=1/x;return t[0]=h*p,t[1]=(r*u-f*n)*p,t[2]=(a*n-r*o)*p,t[3]=d*p,t[4]=(f*e-r*l)*p,t[5]=(r*s-a*e)*p,t[6]=_*p,t[7]=(n*l-u*e)*p,t[8]=(o*e-n*s)*p,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(n*l,n*u,-n*(l*o+u*a)+o+t,-r*u,r*l,-r*(-u*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Al.makeScale(t,e)),this}rotate(t){return this.premultiply(Al.makeRotation(-t)),this}translate(t,e){return this.premultiply(Al.makeTranslation(t,e)),this}makeTranslation(t,e){return this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Al=new sn;function am(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function yo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}class Oo{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let l=n[r+0],u=n[r+1],f=n[r+2],h=n[r+3];const d=s[o+0],_=s[o+1],x=s[o+2],p=s[o+3];if(a===0){t[e+0]=l,t[e+1]=u,t[e+2]=f,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=_,t[e+2]=x,t[e+3]=p;return}if(h!==p||l!==d||u!==_||f!==x){let g=1-a;const w=l*d+u*_+f*x+h*p,T=w>=0?1:-1,S=1-w*w;if(S>Number.EPSILON){const P=Math.sqrt(S),F=Math.atan2(P,w*T);g=Math.sin(g*F)/P,a=Math.sin(a*F)/P}const M=a*T;if(l=l*g+d*M,u=u*g+_*M,f=f*g+x*M,h=h*g+p*M,g===1-a){const P=1/Math.sqrt(l*l+u*u+f*f+h*h);l*=P,u*=P,f*=P,h*=P}}t[e]=l,t[e+1]=u,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],l=n[r+1],u=n[r+2],f=n[r+3],h=s[o],d=s[o+1],_=s[o+2],x=s[o+3];return t[e]=a*x+f*h+l*_-u*d,t[e+1]=l*x+f*d+u*h-a*_,t[e+2]=u*x+f*_+a*d-l*h,t[e+3]=f*x-a*h-l*d-u*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,u=a(n/2),f=a(r/2),h=a(s/2),d=l(n/2),_=l(r/2),x=l(s/2);switch(o){case"XYZ":this._x=d*f*h+u*_*x,this._y=u*_*h-d*f*x,this._z=u*f*x+d*_*h,this._w=u*f*h-d*_*x;break;case"YXZ":this._x=d*f*h+u*_*x,this._y=u*_*h-d*f*x,this._z=u*f*x-d*_*h,this._w=u*f*h+d*_*x;break;case"ZXY":this._x=d*f*h-u*_*x,this._y=u*_*h+d*f*x,this._z=u*f*x+d*_*h,this._w=u*f*h-d*_*x;break;case"ZYX":this._x=d*f*h-u*_*x,this._y=u*_*h+d*f*x,this._z=u*f*x-d*_*h,this._w=u*f*h+d*_*x;break;case"YZX":this._x=d*f*h+u*_*x,this._y=u*_*h+d*f*x,this._z=u*f*x-d*_*h,this._w=u*f*h-d*_*x;break;case"XZY":this._x=d*f*h-u*_*x,this._y=u*_*h-d*f*x,this._z=u*f*x+d*_*h,this._w=u*f*h+d*_*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e!==!1&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],u=e[2],f=e[6],h=e[10],d=n+a+h;if(d>0){const _=.5/Math.sqrt(d+1);this._w=.25/_,this._x=(f-l)*_,this._y=(s-u)*_,this._z=(o-r)*_}else if(n>a&&n>h){const _=2*Math.sqrt(1+n-a-h);this._w=(f-l)/_,this._x=.25*_,this._y=(r+o)/_,this._z=(s+u)/_}else if(a>h){const _=2*Math.sqrt(1+a-n-h);this._w=(s-u)/_,this._x=(r+o)/_,this._y=.25*_,this._z=(l+f)/_}else{const _=2*Math.sqrt(1+h-n-a);this._w=(o-r)/_,this._x=(s+u)/_,this._y=(l+f)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Tn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,u=e._z,f=e._w;return this._x=n*f+o*a+r*u-s*l,this._y=r*f+o*l+s*a-n*u,this._z=s*f+o*u+n*l-r*a,this._w=o*f-n*a-r*l-s*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const _=1-e;return this._w=_*o+e*this._w,this._x=_*n+e*this._x,this._y=_*r+e*this._y,this._z=_*s+e*this._z,this.normalize(),this._onChangeCallback(),this}const u=Math.sqrt(l),f=Math.atan2(u,a),h=Math.sin((1-e)*f)/u,d=Math.sin(e*f)/u;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(e*Math.cos(r),n*Math.sin(s),n*Math.cos(s),e*Math.sin(r))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(t=0,e=0,n=0){Z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,u=l*e+o*r-a*n,f=l*n+a*e-s*r,h=l*r+s*n-o*e,d=-s*e-o*n-a*r;return this.x=u*l+d*-s+f*-a-h*-o,this.y=f*l+d*-o+h*-s-u*-a,this.z=h*l+d*-a+u*-o-f*-s,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Cl.copy(this).projectOnVector(t),this.sub(Cl)}reflect(t){return this.sub(Cl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Tn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Cl=new Z,Kh=new Oo;function ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const vy=new sn().fromArray([.8224621,.0331941,.0170827,.177538,.9668058,.0723974,-1e-7,1e-7,.9105199]),xy=new sn().fromArray([1.2249401,-.0420569,-.0196376,-.2249404,1.0420571,-.0786361,1e-7,0,1.0982735]),Wi=new Z;function yy(i){return i.convertSRGBToLinear(),Wi.set(i.r,i.g,i.b).applyMatrix3(xy),i.setRGB(Wi.x,Wi.y,Wi.z)}function My(i){return Wi.set(i.r,i.g,i.b).applyMatrix3(vy),i.setRGB(Wi.x,Wi.y,Wi.z).convertLinearToSRGB()}const by={[xo]:i=>i,[li]:i=>i.convertSRGBToLinear(),[om]:yy},Sy={[xo]:i=>i,[li]:i=>i.convertLinearToSRGB(),[om]:My},tn={enabled:!1,get legacyMode(){return console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),!this.enabled},set legacyMode(i){console.warn("THREE.ColorManagement: .legacyMode=false renamed to .enabled=true in r150."),this.enabled=!i},get workingColorSpace(){return xo},set workingColorSpace(i){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=by[t],r=Sy[e];if(n===void 0||r===void 0)throw new Error(`Unsupported color space conversion, "${t}" to "${e}".`);return r(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)}};let Wr;class lm{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Wr===void 0&&(Wr=yo("canvas")),Wr.width=t.width,Wr.height=t.height;const n=Wr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Wr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=yo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ms(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ms(e[n]/255)*255):e[n]=ms(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}class cm{constructor(t=null){this.isSource=!0,this.uuid=Io(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ll(r[o].image)):s.push(Ll(r[o]))}else s=Ll(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function Ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let wy=0;class an extends Os{constructor(t=an.DEFAULT_IMAGE,e=an.DEFAULT_MAPPING,n=ei,r=ei,s=jn,o=_o,a=ni,l=Fr,u=an.DEFAULT_ANISOTROPY,f=Nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wy++}),this.uuid=Io(),this.name="",this.source=new cm(t),this.mipmaps=[],this.mapping=e,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new sn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.encoding=t.encoding,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==im)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pc:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case Lc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pc:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case Lc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=im;an.DEFAULT_ANISOTROPY=1;class _e{constructor(t=0,e=0,n=0,r=1){_e.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const l=t.elements,u=l[0],f=l[4],h=l[8],d=l[1],_=l[5],x=l[9],p=l[2],g=l[6],w=l[10];if(Math.abs(f-d)<.01&&Math.abs(h-p)<.01&&Math.abs(x-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(h+p)<.1&&Math.abs(x+g)<.1&&Math.abs(u+_+w-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(u+1)/2,M=(_+1)/2,P=(w+1)/2,F=(f+d)/4,U=(h+p)/4,b=(x+g)/4;return S>M&&S>P?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=F/n,s=U/n):M>P?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=F/r,s=b/r):P<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),n=U/s,r=b/s),this.set(n,r,s,e),this}let T=Math.sqrt((g-x)*(g-x)+(h-p)*(h-p)+(d-f)*(d-f));return Math.abs(T)<.001&&(T=1),this.x=(g-x)/T,this.y=(h-p)/T,this.z=(d-f)/T,this.w=Math.acos((u+_+w-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zr extends Os{constructor(t=1,e=1,n={}){super(),this.isWebGLRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e);const r={width:t,height:e,depth:1};this.texture=new an(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.internalFormat=n.internalFormat!==void 0?n.internalFormat:null,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:jn,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null,this.samples=n.samples!==void 0?n.samples:0}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new cm(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class um extends an{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ty extends an{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fo{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){let e=1/0,n=1/0,r=1/0,s=-1/0,o=-1/0,a=-1/0;for(let l=0,u=t.length;l<u;l+=3){const f=t[l],h=t[l+1],d=t[l+2];f<e&&(e=f),h<n&&(n=h),d<r&&(r=d),f>s&&(s=f),h>o&&(o=h),d>a&&(a=d)}return this.min.set(e,n,r),this.max.set(s,o,a),this}setFromBufferAttribute(t){let e=1/0,n=1/0,r=1/0,s=-1/0,o=-1/0,a=-1/0;for(let l=0,u=t.count;l<u;l++){const f=t.getX(l),h=t.getY(l),d=t.getZ(l);f<e&&(e=f),h<n&&(n=h),d<r&&(r=d),f>s&&(s=f),h>o&&(o=h),d>a&&(a=d)}return this.min.set(e,n,r),this.max.set(s,o,a),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ur.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0)if(e&&n.attributes!=null&&n.attributes.position!==void 0){const s=n.attributes.position;for(let o=0,a=s.count;o<a;o++)ur.fromBufferAttribute(s,o).applyMatrix4(t.matrixWorld),this.expandByPoint(ur)}else n.boundingBox===null&&n.computeBoundingBox(),Dl.copy(n.boundingBox),Dl.applyMatrix4(t.matrixWorld),this.union(Dl);const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,ur),ur.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vs),Qo.subVectors(this.max,Vs),Vr.subVectors(t.a,Vs),jr.subVectors(t.b,Vs),$r.subVectors(t.c,Vs),Ni.subVectors(jr,Vr),zi.subVectors($r,jr),fr.subVectors(Vr,$r);let e=[0,-Ni.z,Ni.y,0,-zi.z,zi.y,0,-fr.z,fr.y,Ni.z,0,-Ni.x,zi.z,0,-zi.x,fr.z,0,-fr.x,-Ni.y,Ni.x,0,-zi.y,zi.x,0,-fr.y,fr.x,0];return!Rl(e,Vr,jr,$r,Qo)||(e=[1,0,0,0,1,0,0,0,1],!Rl(e,Vr,jr,$r,Qo))?!1:(ta.crossVectors(Ni,zi),e=[ta.x,ta.y,ta.z],Rl(e,Vr,jr,$r,Qo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ur).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ur).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const gi=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],ur=new Z,Dl=new Fo,Vr=new Z,jr=new Z,$r=new Z,Ni=new Z,zi=new Z,fr=new Z,Vs=new Z,Qo=new Z,ta=new Z,hr=new Z;function Rl(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){hr.fromArray(i,s);const a=r.x*Math.abs(hr.x)+r.y*Math.abs(hr.y)+r.z*Math.abs(hr.z),l=t.dot(hr),u=e.dot(hr),f=n.dot(hr);if(Math.max(-Math.max(l,u,f),Math.min(l,u,f))>a)return!1}return!0}const Ey=new Fo,js=new Z,Il=new Z;class _u{constructor(t=new Z,e=-1){this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ey.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);const e=js.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(js,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Il.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(Il)),this.expandByPoint(js.copy(t.center).sub(Il))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _i=new Z,Ol=new Z,ea=new Z,Ui=new Z,Fl=new Z,na=new Z,Nl=new Z;class fm{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Ol.copy(t).add(e).multiplyScalar(.5),ea.copy(e).sub(t).normalize(),Ui.copy(this.origin).sub(Ol);const s=t.distanceTo(e)*.5,o=-this.direction.dot(ea),a=Ui.dot(this.direction),l=-Ui.dot(ea),u=Ui.lengthSq(),f=Math.abs(1-o*o);let h,d,_,x;if(f>0)if(h=o*l-a,d=o*a-l,x=s*f,h>=0)if(d>=-x)if(d<=x){const p=1/f;h*=p,d*=p,_=h*(h+o*d+2*a)+d*(o*h+d+2*l)+u}else d=s,h=Math.max(0,-(o*d+a)),_=-h*h+d*(d+2*l)+u;else d=-s,h=Math.max(0,-(o*d+a)),_=-h*h+d*(d+2*l)+u;else d<=-x?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),_=-h*h+d*(d+2*l)+u):d<=x?(h=0,d=Math.min(Math.max(-s,-l),s),_=d*(d+2*l)+u):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),_=-h*h+d*(d+2*l)+u);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),_=-h*h+d*(d+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ol).addScaledVector(ea,d),_}intersectSphere(t,e){_i.subVectors(t.center,this.origin);const n=_i.dot(this.direction),r=_i.dot(_i)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,l;const u=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(n=(t.min.x-d.x)*u,r=(t.max.x-d.x)*u):(n=(t.max.x-d.x)*u,r=(t.min.x-d.x)*u),f>=0?(s=(t.min.y-d.y)*f,o=(t.max.y-d.y)*f):(s=(t.max.y-d.y)*f,o=(t.min.y-d.y)*f),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,r,s){Fl.subVectors(e,t),na.subVectors(n,t),Nl.crossVectors(Fl,na);let o=this.direction.dot(Nl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ui.subVectors(this.origin,t);const l=a*this.direction.dot(na.crossVectors(Ui,na));if(l<0)return null;const u=a*this.direction.dot(Fl.cross(Ui));if(u<0||l+u>o)return null;const f=-a*Ui.dot(Nl);return f<0?null:this.at(f/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class we{constructor(){we.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}set(t,e,n,r,s,o,a,l,u,f,h,d,_,x,p,g){const w=this.elements;return w[0]=t,w[4]=e,w[8]=n,w[12]=r,w[1]=s,w[5]=o,w[9]=a,w[13]=l,w[2]=u,w[6]=f,w[10]=h,w[14]=d,w[3]=_,w[7]=x,w[11]=p,w[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new we().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/Xr.setFromMatrixColumn(t,0).length(),s=1/Xr.setFromMatrixColumn(t,1).length(),o=1/Xr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),u=Math.sin(r),f=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const d=o*f,_=o*h,x=a*f,p=a*h;e[0]=l*f,e[4]=-l*h,e[8]=u,e[1]=_+x*u,e[5]=d-p*u,e[9]=-a*l,e[2]=p-d*u,e[6]=x+_*u,e[10]=o*l}else if(t.order==="YXZ"){const d=l*f,_=l*h,x=u*f,p=u*h;e[0]=d+p*a,e[4]=x*a-_,e[8]=o*u,e[1]=o*h,e[5]=o*f,e[9]=-a,e[2]=_*a-x,e[6]=p+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*f,_=l*h,x=u*f,p=u*h;e[0]=d-p*a,e[4]=-o*h,e[8]=x+_*a,e[1]=_+x*a,e[5]=o*f,e[9]=p-d*a,e[2]=-o*u,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*f,_=o*h,x=a*f,p=a*h;e[0]=l*f,e[4]=x*u-_,e[8]=d*u+p,e[1]=l*h,e[5]=p*u+d,e[9]=_*u-x,e[2]=-u,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,_=o*u,x=a*l,p=a*u;e[0]=l*f,e[4]=p-d*h,e[8]=x*h+_,e[1]=h,e[5]=o*f,e[9]=-a*f,e[2]=-u*f,e[6]=_*h+x,e[10]=d-p*h}else if(t.order==="XZY"){const d=o*l,_=o*u,x=a*l,p=a*u;e[0]=l*f,e[4]=-h,e[8]=u*f,e[1]=d*h+p,e[5]=o*f,e[9]=_*h-x,e[2]=x*h-_,e[6]=a*f,e[10]=p*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ay,t,Cy)}lookAt(t,e,n){const r=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),ki.crossVectors(n,bn),ki.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),ki.crossVectors(n,bn)),ki.normalize(),ia.crossVectors(bn,ki),r[0]=ki.x,r[4]=ia.x,r[8]=bn.x,r[1]=ki.y,r[5]=ia.y,r[9]=bn.y,r[2]=ki.z,r[6]=ia.z,r[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],u=n[12],f=n[1],h=n[5],d=n[9],_=n[13],x=n[2],p=n[6],g=n[10],w=n[14],T=n[3],S=n[7],M=n[11],P=n[15],F=r[0],U=r[4],b=r[8],C=r[12],A=r[1],k=r[5],L=r[9],E=r[13],R=r[2],H=r[6],G=r[10],X=r[14],W=r[3],K=r[7],Q=r[11],ut=r[15];return s[0]=o*F+a*A+l*R+u*W,s[4]=o*U+a*k+l*H+u*K,s[8]=o*b+a*L+l*G+u*Q,s[12]=o*C+a*E+l*X+u*ut,s[1]=f*F+h*A+d*R+_*W,s[5]=f*U+h*k+d*H+_*K,s[9]=f*b+h*L+d*G+_*Q,s[13]=f*C+h*E+d*X+_*ut,s[2]=x*F+p*A+g*R+w*W,s[6]=x*U+p*k+g*H+w*K,s[10]=x*b+p*L+g*G+w*Q,s[14]=x*C+p*E+g*X+w*ut,s[3]=T*F+S*A+M*R+P*W,s[7]=T*U+S*k+M*H+P*K,s[11]=T*b+S*L+M*G+P*Q,s[15]=T*C+S*E+M*X+P*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],u=t[13],f=t[2],h=t[6],d=t[10],_=t[14],x=t[3],p=t[7],g=t[11],w=t[15];return x*(+s*l*h-r*u*h-s*a*d+n*u*d+r*a*_-n*l*_)+p*(+e*l*_-e*u*d+s*o*d-r*o*_+r*u*f-s*l*f)+g*(+e*u*h-e*a*_-s*o*h+n*o*_+s*a*f-n*u*f)+w*(-r*a*f-e*l*h+e*a*d+r*o*h-n*o*d+n*l*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],u=t[7],f=t[8],h=t[9],d=t[10],_=t[11],x=t[12],p=t[13],g=t[14],w=t[15],T=h*g*u-p*d*u+p*l*_-a*g*_-h*l*w+a*d*w,S=x*d*u-f*g*u-x*l*_+o*g*_+f*l*w-o*d*w,M=f*p*u-x*h*u+x*a*_-o*p*_-f*a*w+o*h*w,P=x*h*l-f*p*l-x*a*d+o*p*d+f*a*g-o*h*g,F=e*T+n*S+r*M+s*P;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/F;return t[0]=T*U,t[1]=(p*d*s-h*g*s-p*r*_+n*g*_+h*r*w-n*d*w)*U,t[2]=(a*g*s-p*l*s+p*r*u-n*g*u-a*r*w+n*l*w)*U,t[3]=(h*l*s-a*d*s-h*r*u+n*d*u+a*r*_-n*l*_)*U,t[4]=S*U,t[5]=(f*g*s-x*d*s+x*r*_-e*g*_-f*r*w+e*d*w)*U,t[6]=(x*l*s-o*g*s-x*r*u+e*g*u+o*r*w-e*l*w)*U,t[7]=(o*d*s-f*l*s+f*r*u-e*d*u-o*r*_+e*l*_)*U,t[8]=M*U,t[9]=(x*h*s-f*p*s-x*n*_+e*p*_+f*n*w-e*h*w)*U,t[10]=(o*p*s-x*a*s+x*n*u-e*p*u-o*n*w+e*a*w)*U,t[11]=(f*a*s-o*h*s-f*n*u+e*h*u+o*n*_-e*a*_)*U,t[12]=P*U,t[13]=(f*p*r-x*h*r+x*n*d-e*p*d-f*n*g+e*h*g)*U,t[14]=(x*a*r-o*p*r-x*n*l+e*p*l+o*n*g-e*a*g)*U,t[15]=(o*h*r-f*a*r+f*n*l-e*h*l-o*n*d+e*a*d)*U,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,u=s*o,f=s*a;return this.set(u*o+n,u*a-r*l,u*l+r*a,0,u*a+r*l,f*a+n,f*l-r*o,0,u*l-r*a,f*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,u=s+s,f=o+o,h=a+a,d=s*u,_=s*f,x=s*h,p=o*f,g=o*h,w=a*h,T=l*u,S=l*f,M=l*h,P=n.x,F=n.y,U=n.z;return r[0]=(1-(p+w))*P,r[1]=(_+M)*P,r[2]=(x-S)*P,r[3]=0,r[4]=(_-M)*F,r[5]=(1-(d+w))*F,r[6]=(g+T)*F,r[7]=0,r[8]=(x+S)*U,r[9]=(g-T)*U,r[10]=(1-(d+p))*U,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=Xr.set(r[0],r[1],r[2]).length();const o=Xr.set(r[4],r[5],r[6]).length(),a=Xr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Jn.copy(this);const u=1/s,f=1/o,h=1/a;return Jn.elements[0]*=u,Jn.elements[1]*=u,Jn.elements[2]*=u,Jn.elements[4]*=f,Jn.elements[5]*=f,Jn.elements[6]*=f,Jn.elements[8]*=h,Jn.elements[9]*=h,Jn.elements[10]*=h,e.setFromRotationMatrix(Jn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o){const a=this.elements,l=2*s/(e-t),u=2*s/(n-r),f=(e+t)/(e-t),h=(n+r)/(n-r),d=-(o+s)/(o-s),_=-2*o*s/(o-s);return a[0]=l,a[4]=0,a[8]=f,a[12]=0,a[1]=0,a[5]=u,a[9]=h,a[13]=0,a[2]=0,a[6]=0,a[10]=d,a[14]=_,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,n,r,s,o){const a=this.elements,l=1/(e-t),u=1/(n-r),f=1/(o-s),h=(e+t)*l,d=(n+r)*u,_=(o+s)*f;return a[0]=2*l,a[4]=0,a[8]=0,a[12]=-h,a[1]=0,a[5]=2*u,a[9]=0,a[13]=-d,a[2]=0,a[6]=0,a[10]=-2*f,a[14]=-_,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Xr=new Z,Jn=new we,Ay=new Z(0,0,0),Cy=new Z(1,1,1),ki=new Z,ia=new Z,bn=new Z,Jh=new we,Qh=new Oo;class Za{constructor(t=0,e=0,n=0,r=Za.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],f=r[9],h=r[2],d=r[6],_=r[10];switch(e){case"XYZ":this._y=Math.asin(Tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,_),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Tn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,_),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Tn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,_),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Tn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,_),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(Tn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,_));break;case"XZY":this._z=Math.asin(-Tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qh.setFromEuler(this),this.setFromQuaternion(Qh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Za.DEFAULT_ORDER="XYZ";class vu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Py=0;const td=new Z,qr=new Oo,vi=new we,ra=new Z,$s=new Z,Ly=new Z,Dy=new Oo,ed=new Z(1,0,0),nd=new Z(0,1,0),id=new Z(0,0,1),Ry={type:"added"},rd={type:"removed"};class Ve extends Os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Py++}),this.uuid=Io(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ve.DEFAULT_UP.clone();const t=new Z,e=new Za,n=new Oo,r=new Z(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new we},normalMatrix:{value:new sn}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=Ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new vu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.multiply(qr),this}rotateOnWorldAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.premultiply(qr),this}rotateX(t){return this.rotateOnAxis(ed,t)}rotateY(t){return this.rotateOnAxis(nd,t)}rotateZ(t){return this.rotateOnAxis(id,t)}translateOnAxis(t,e){return td.copy(t).applyQuaternion(this.quaternion),this.position.add(td.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ed,t)}translateY(t){return this.translateOnAxis(nd,t)}translateZ(t){return this.translateOnAxis(id,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ra.copy(t):ra.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt($s,ra,this.up):vi.lookAt(ra,$s,this.up),this.quaternion.setFromRotationMatrix(vi),r&&(vi.extractRotation(r.matrixWorld),qr.setFromRotationMatrix(vi),this.quaternion.premultiply(qr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Ry)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rd)),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){for(let t=0;t<this.children.length;t++){const e=this.children[t];e.parent=null,e.dispatchEvent(rd)}return this.children.length=0,this}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e){let n=[];this[t]===e&&n.push(this);for(let r=0,s=this.children.length;r<s;r++){const o=this.children[r].getObjectsByProperty(t,e);o.length>0&&(n=n.concat(o))}return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,Ly),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,Dy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++){const s=e[n];(s.matrixWorldAutoUpdate===!0||t===!0)&&s.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++){const a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,f=l.length;u<f;u++){const h=l[u];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),u=o(t.textures),f=o(t.images),h=o(t.shapes),d=o(t.skeletons),_=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),_.length>0&&(n.animations=_),x.length>0&&(n.nodes=x)}return n.object=r,n;function o(a){const l=[];for(const u in a){const f=a[u];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Ve.DEFAULT_UP=new Z(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qn=new Z,xi=new Z,zl=new Z,yi=new Z,Yr=new Z,Zr=new Z,sd=new Z,Ul=new Z,kl=new Z,Bl=new Z;class Si{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Qn.subVectors(t,e),r.cross(Qn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Qn.subVectors(r,e),xi.subVectors(n,e),zl.subVectors(t,e);const o=Qn.dot(Qn),a=Qn.dot(xi),l=Qn.dot(zl),u=xi.dot(xi),f=xi.dot(zl),h=o*u-a*a;if(h===0)return s.set(-2,-1,-1);const d=1/h,_=(u*l-a*f)*d,x=(o*f-a*l)*d;return s.set(1-_-x,x,_)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,yi),yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getUV(t,e,n,r,s,o,a,l){return this.getBarycoord(t,e,n,r,yi),l.set(0,0),l.addScaledVector(s,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l}static isFrontFacing(t,e,n,r){return Qn.subVectors(n,e),xi.subVectors(t,e),Qn.cross(xi).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Qn.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Si.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Si.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,r,s){return Si.getUV(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return Si.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Si.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;Yr.subVectors(r,n),Zr.subVectors(s,n),Ul.subVectors(t,n);const l=Yr.dot(Ul),u=Zr.dot(Ul);if(l<=0&&u<=0)return e.copy(n);kl.subVectors(t,r);const f=Yr.dot(kl),h=Zr.dot(kl);if(f>=0&&h<=f)return e.copy(r);const d=l*h-f*u;if(d<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(n).addScaledVector(Yr,o);Bl.subVectors(t,s);const _=Yr.dot(Bl),x=Zr.dot(Bl);if(x>=0&&_<=x)return e.copy(s);const p=_*u-l*x;if(p<=0&&u>=0&&x<=0)return a=u/(u-x),e.copy(n).addScaledVector(Zr,a);const g=f*x-_*h;if(g<=0&&h-f>=0&&_-x>=0)return sd.subVectors(s,r),a=(h-f)/(h-f+(_-x)),e.copy(r).addScaledVector(sd,a);const w=1/(g+p+d);return o=p*w,a=d*w,e.copy(n).addScaledVector(Yr,o).addScaledVector(Zr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}let Iy=0;class No extends Os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Iy++}),this.uuid=Io(),this.name="",this.type="Material",this.blending=ds,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=Qp,this.blendDst=tm,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=Ec,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=my,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wl,this.stencilZFail=wl,this.stencilZPass=wl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn("THREE.Material: '"+e+"' parameter is undefined.");continue}const r=this[e];if(r===void 0){console.warn("THREE."+this.type+": '"+e+"' is not a property of this material.");continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(n.blending=this.blending),this.side!==er&&(n.side=this.side),this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=this.transparent),n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.stencilWrite=this.stencilWrite,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(n.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=this.premultipliedAlpha),this.forceSinglePass===!0&&(n.forceSinglePass=this.forceSinglePass),this.wireframe===!0&&(n.wireframe=this.wireframe),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=this.flatShading),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const hm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},sa={h:0,s:0,l:0};function Gl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ee{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,e===void 0&&n===void 0?this.set(t):this.setRGB(t,e,n)}set(t){return t&&t.isColor?this.copy(t):typeof t=="number"?this.setHex(t):typeof t=="string"&&this.setStyle(t),this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=li){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,tn.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=tn.workingColorSpace){return this.r=t,this.g=e,this.b=n,tn.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=tn.workingColorSpace){if(t=gy(t,1),e=Tn(e,0,1),n=Tn(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Gl(o,s,t+1/3),this.g=Gl(o,s,t),this.b=Gl(o,s,t-1/3)}return tn.toWorkingColorSpace(this,r),this}setStyle(t,e=li){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return this.r=Math.min(255,parseInt(s[1],10))/255,this.g=Math.min(255,parseInt(s[2],10))/255,this.b=Math.min(255,parseInt(s[3],10))/255,tn.toWorkingColorSpace(this,e),n(s[4]),this;if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return this.r=Math.min(100,parseInt(s[1],10))/100,this.g=Math.min(100,parseInt(s[2],10))/100,this.b=Math.min(100,parseInt(s[3],10))/100,tn.toWorkingColorSpace(this,e),n(s[4]),this;break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a)){const l=parseFloat(s[1])/360,u=parseFloat(s[2])/100,f=parseFloat(s[3])/100;return n(s[4]),this.setHSL(l,u,f,e)}break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.r=parseInt(s.charAt(0)+s.charAt(0),16)/255,this.g=parseInt(s.charAt(1)+s.charAt(1),16)/255,this.b=parseInt(s.charAt(2)+s.charAt(2),16)/255,tn.toWorkingColorSpace(this,e),this;if(o===6)return this.r=parseInt(s.charAt(0)+s.charAt(1),16)/255,this.g=parseInt(s.charAt(2)+s.charAt(3),16)/255,this.b=parseInt(s.charAt(4)+s.charAt(5),16)/255,tn.toWorkingColorSpace(this,e),this;console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=li){const n=hm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}copyLinearToSRGB(t){return this.r=Pl(t.r),this.g=Pl(t.g),this.b=Pl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=li){return tn.fromWorkingColorSpace(Ze.copy(this),t),Tn(Ze.r*255,0,255)<<16^Tn(Ze.g*255,0,255)<<8^Tn(Ze.b*255,0,255)<<0}getHexString(t=li){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=tn.workingColorSpace){tn.fromWorkingColorSpace(Ze.copy(this),e);const n=Ze.r,r=Ze.g,s=Ze.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let l,u;const f=(a+o)/2;if(a===o)l=0,u=0;else{const h=o-a;switch(u=f<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return t.h=l,t.s=u,t.l=f,t}getRGB(t,e=tn.workingColorSpace){return tn.fromWorkingColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=li){tn.fromWorkingColorSpace(Ze.copy(this),t);const e=Ze.r,n=Ze.g,r=Ze.b;return t!==li?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${e*255|0},${n*255|0},${r*255|0})`}offsetHSL(t,e,n){return this.getHSL(ti),ti.h+=t,ti.s+=e,ti.l+=n,this.setHSL(ti.h,ti.s,ti.l),this}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(sa);const n=El(ti.h,sa.h,e),r=El(ti.s,sa.s,e),s=El(ti.l,sa.l,e);return this.setHSL(n,r,s),this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ze=new ee;ee.NAMES=hm;class xu extends No{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=em,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const De=new Z,oa=new Jt;class si{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xh,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oa.fromBufferAttribute(this,e),oa.applyMatrix3(t),this.setXY(e,oa.x,oa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Jo(e,this.array)),e}setX(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Jo(e,this.array)),e}setY(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Jo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Jo(e,this.array)),e}setW(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array),r=Mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array),r=Mn(r,this.array),s=Mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xh&&(t.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(t.updateRange=this.updateRange),t}copyColorsArray(){console.error("THREE.BufferAttribute: copyColorsArray() was removed in r144.")}copyVector2sArray(){console.error("THREE.BufferAttribute: copyVector2sArray() was removed in r144.")}copyVector3sArray(){console.error("THREE.BufferAttribute: copyVector3sArray() was removed in r144.")}copyVector4sArray(){console.error("THREE.BufferAttribute: copyVector4sArray() was removed in r144.")}}class dm extends si{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class pm extends si{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Rn extends si{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Oy=0;const Wn=new we,Hl=new Ve,Kr=new Z,Sn=new Fo,Xs=new Fo,Ue=new Z;class Di extends Os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Oy++}),this.uuid=Io(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(am(t)?pm:dm)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new sn().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return Hl.lookAt(t),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(t){const e=[];for(let n=0,r=t.length;n<r;n++){const s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Rn(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];Sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _u);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new Z,1/0);return}if(t){const n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Xs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(Sn.min,Xs.min),Sn.expandByPoint(Ue),Ue.addVectors(Sn.max,Xs.max),Sn.expandByPoint(Ue)):(Sn.expandByPoint(Xs.min),Sn.expandByPoint(Xs.max))}Sn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Ue.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ue));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],l=this.morphTargetsRelative;for(let u=0,f=a.count;u<f;u++)Ue.fromBufferAttribute(a,u),l&&(Kr.fromBufferAttribute(t,u),Ue.add(Kr)),r=Math.max(r,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.array,r=e.position.array,s=e.normal.array,o=e.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new si(new Float32Array(4*a),4));const l=this.getAttribute("tangent").array,u=[],f=[];for(let A=0;A<a;A++)u[A]=new Z,f[A]=new Z;const h=new Z,d=new Z,_=new Z,x=new Jt,p=new Jt,g=new Jt,w=new Z,T=new Z;function S(A,k,L){h.fromArray(r,A*3),d.fromArray(r,k*3),_.fromArray(r,L*3),x.fromArray(o,A*2),p.fromArray(o,k*2),g.fromArray(o,L*2),d.sub(h),_.sub(h),p.sub(x),g.sub(x);const E=1/(p.x*g.y-g.x*p.y);isFinite(E)&&(w.copy(d).multiplyScalar(g.y).addScaledVector(_,-p.y).multiplyScalar(E),T.copy(_).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(E),u[A].add(w),u[k].add(w),u[L].add(w),f[A].add(T),f[k].add(T),f[L].add(T))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let A=0,k=M.length;A<k;++A){const L=M[A],E=L.start,R=L.count;for(let H=E,G=E+R;H<G;H+=3)S(n[H+0],n[H+1],n[H+2])}const P=new Z,F=new Z,U=new Z,b=new Z;function C(A){U.fromArray(s,A*3),b.copy(U);const k=u[A];P.copy(k),P.sub(U.multiplyScalar(U.dot(k))).normalize(),F.crossVectors(b,k);const E=F.dot(f[A])<0?-1:1;l[A*4]=P.x,l[A*4+1]=P.y,l[A*4+2]=P.z,l[A*4+3]=E}for(let A=0,k=M.length;A<k;++A){const L=M[A],E=L.start,R=L.count;for(let H=E,G=E+R;H<G;H+=3)C(n[H+0]),C(n[H+1]),C(n[H+2])}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new si(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,_=n.count;d<_;d++)n.setXYZ(d,0,0,0);const r=new Z,s=new Z,o=new Z,a=new Z,l=new Z,u=new Z,f=new Z,h=new Z;if(t)for(let d=0,_=t.count;d<_;d+=3){const x=t.getX(d+0),p=t.getX(d+1),g=t.getX(d+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,p),o.fromBufferAttribute(e,g),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),u.fromBufferAttribute(n,g),a.add(f),l.add(f),u.add(f),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(g,u.x,u.y,u.z)}else for(let d=0,_=e.count;d<_;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(){return console.error("THREE.BufferGeometry.merge() has been removed. Use THREE.BufferGeometryUtils.mergeBufferGeometries() instead."),this}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,l){const u=a.array,f=a.itemSize,h=a.normalized,d=new u.constructor(l.length*f);let _=0,x=0;for(let p=0,g=l.length;p<g;p++){a.isInterleavedBufferAttribute?_=l[p]*a.data.stride+a.offset:_=l[p]*f;for(let w=0;w<f;w++)d[x++]=u[_++]}return new si(d,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Di,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=t(l,n);e.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let f=0,h=u.length;f<h;f++){const d=u[f],_=t(d,n);l.push(_)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){const t={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const u=n[l];t.data.attributes[l]=u.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],f=[];for(let h=0,d=u.length;h<d;h++){const _=u[h];f.push(_.toJSON(t.data))}f.length>0&&(r[l]=f,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const r=t.attributes;for(const u in r){const f=r[u];this.setAttribute(u,f.clone(e))}const s=t.morphAttributes;for(const u in s){const f=[],h=s[u];for(let d=0,_=h.length;d<_;d++)f.push(h[d].clone(e));this.morphAttributes[u]=f}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let u=0,f=o.length;u<f;u++){const h=o[u];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const od=new we,ai=new fm,aa=new _u,ad=new Z,qs=new Z,Ys=new Z,Zs=new Z,Wl=new Z,la=new Z,ca=new Jt,ua=new Jt,fa=new Jt,Vl=new Z,ha=new Z;class ii extends Ve{constructor(t=new Di,e=new xu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){la.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const f=a[l],h=s[l];f!==0&&(Wl.fromBufferAttribute(h,t),o?la.addScaledVector(Wl,f):la.addScaledVector(Wl.sub(e),f))}e.add(la)}return this.isSkinnedMesh&&this.boneTransform(t,e),e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;if(r===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(s),ai.copy(t.ray).recast(t.near),aa.containsPoint(ai.origin)===!1&&(ai.intersectSphere(aa,ad)===null||ai.origin.distanceToSquared(ad)>(t.far-t.near)**2))||(od.copy(s).invert(),ai.copy(t.ray).applyMatrix4(od),n.boundingBox!==null&&ai.intersectsBox(n.boundingBox)===!1))return;let o;const a=n.index,l=n.attributes.position,u=n.attributes.uv,f=n.attributes.uv2,h=n.groups,d=n.drawRange;if(a!==null)if(Array.isArray(r))for(let _=0,x=h.length;_<x;_++){const p=h[_],g=r[p.materialIndex],w=Math.max(p.start,d.start),T=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let S=w,M=T;S<M;S+=3){const P=a.getX(S),F=a.getX(S+1),U=a.getX(S+2);o=da(this,g,t,ai,u,f,P,F,U),o&&(o.faceIndex=Math.floor(S/3),o.face.materialIndex=p.materialIndex,e.push(o))}}else{const _=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=_,g=x;p<g;p+=3){const w=a.getX(p),T=a.getX(p+1),S=a.getX(p+2);o=da(this,r,t,ai,u,f,w,T,S),o&&(o.faceIndex=Math.floor(p/3),e.push(o))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,x=h.length;_<x;_++){const p=h[_],g=r[p.materialIndex],w=Math.max(p.start,d.start),T=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let S=w,M=T;S<M;S+=3){const P=S,F=S+1,U=S+2;o=da(this,g,t,ai,u,f,P,F,U),o&&(o.faceIndex=Math.floor(S/3),o.face.materialIndex=p.materialIndex,e.push(o))}}else{const _=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=_,g=x;p<g;p+=3){const w=p,T=p+1,S=p+2;o=da(this,r,t,ai,u,f,w,T,S),o&&(o.faceIndex=Math.floor(p/3),e.push(o))}}}}function Fy(i,t,e,n,r,s,o,a){let l;if(t.side===Dn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,t.side===er,a),l===null)return null;ha.copy(a),ha.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(ha);return u<e.near||u>e.far?null:{distance:u,point:ha.clone(),object:i}}function da(i,t,e,n,r,s,o,a,l){i.getVertexPosition(o,qs),i.getVertexPosition(a,Ys),i.getVertexPosition(l,Zs);const u=Fy(i,t,e,n,qs,Ys,Zs,Vl);if(u){r&&(ca.fromBufferAttribute(r,o),ua.fromBufferAttribute(r,a),fa.fromBufferAttribute(r,l),u.uv=Si.getUV(Vl,qs,Ys,Zs,ca,ua,fa,new Jt)),s&&(ca.fromBufferAttribute(s,o),ua.fromBufferAttribute(s,a),fa.fromBufferAttribute(s,l),u.uv2=Si.getUV(Vl,qs,Ys,Zs,ca,ua,fa,new Jt));const f={a:o,b:a,c:l,normal:new Z,materialIndex:0};Si.getNormal(qs,Ys,Zs,f.normal),u.face=f}return u}class Fs extends Di{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],f=[],h=[];let d=0,_=0;x("z","y","x",-1,-1,n,e,t,o,s,0),x("z","y","x",1,-1,n,e,-t,o,s,1),x("x","z","y",1,1,t,n,e,r,o,2),x("x","z","y",1,-1,t,n,-e,r,o,3),x("x","y","z",1,-1,t,e,n,r,s,4),x("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Rn(u,3)),this.setAttribute("normal",new Rn(f,3)),this.setAttribute("uv",new Rn(h,2));function x(p,g,w,T,S,M,P,F,U,b,C){const A=M/U,k=P/b,L=M/2,E=P/2,R=F/2,H=U+1,G=b+1;let X=0,W=0;const K=new Z;for(let Q=0;Q<G;Q++){const ut=Q*k-E;for(let j=0;j<H;j++){const rt=j*A-L;K[p]=rt*T,K[g]=ut*S,K[w]=R,u.push(K.x,K.y,K.z),K[p]=0,K[g]=0,K[w]=F>0?1:-1,f.push(K.x,K.y,K.z),h.push(j/U),h.push(1-Q/b),X+=1}}for(let Q=0;Q<b;Q++)for(let ut=0;ut<U;ut++){const j=d+ut+H*Q,rt=d+ut+H*(Q+1),lt=d+(ut+1)+H*(Q+1),q=d+(ut+1)+H*Q;l.push(j,rt,q),l.push(rt,lt,q),W+=6}a.addGroup(_,W,C),_+=W,d+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ss(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function en(i){const t={};for(let e=0;e<i.length;e++){const n=Ss(i[e]);for(const r in n)t[r]=n[r]}return t}function Ny(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mm(i){return i.getRenderTarget()===null&&i.outputEncoding===me?li:xo}const zy={clone:Ss,merge:en};var Uy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ky=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ur extends No{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uy,this.fragmentShader=ky,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=Ny(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class gm extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(-e[8],-e[9],-e[10]).normalize()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class En extends gm{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Yh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Tl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yh*2*Math.atan(Math.tan(Tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Tl*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*n/u,r*=o.width/l,n*=o.height/u}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Jr=-90,Qr=1;class By extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n;const r=new En(Jr,Qr,t,e);r.layers=this.layers,r.up.set(0,1,0),r.lookAt(1,0,0),this.add(r);const s=new En(Jr,Qr,t,e);s.layers=this.layers,s.up.set(0,1,0),s.lookAt(-1,0,0),this.add(s);const o=new En(Jr,Qr,t,e);o.layers=this.layers,o.up.set(0,0,-1),o.lookAt(0,1,0),this.add(o);const a=new En(Jr,Qr,t,e);a.layers=this.layers,a.up.set(0,0,1),a.lookAt(0,-1,0),this.add(a);const l=new En(Jr,Qr,t,e);l.layers=this.layers,l.up.set(0,1,0),l.lookAt(0,0,1),this.add(l);const u=new En(Jr,Qr,t,e);u.layers=this.layers,u.up.set(0,1,0),u.lookAt(0,0,-1),this.add(u)}update(t,e){this.parent===null&&this.updateMatrixWorld();const n=this.renderTarget,[r,s,o,a,l,u]=this.children,f=t.getRenderTarget(),h=t.toneMapping,d=t.xr.enabled;t.toneMapping=Ai,t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0),t.render(e,r),t.setRenderTarget(n,1),t.render(e,s),t.setRenderTarget(n,2),t.render(e,o),t.setRenderTarget(n,3),t.render(e,a),t.setRenderTarget(n,4),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5),t.render(e,u),t.setRenderTarget(f),t.toneMapping=h,t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}}class _m extends an{constructor(t,e,n,r,s,o,a,l,u,f){t=t!==void 0?t:[],e=e!==void 0?e:ys,super(t,e,n,r,s,o,a,l,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Gy extends zr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new _m(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.encoding),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:jn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.encoding=e.encoding,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Fs(5,5,5),s=new Ur({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:qi});s.uniforms.tEquirect.value=e;const o=new ii(r,s),a=e.minFilter;return e.minFilter===_o&&(e.minFilter=jn),new By(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,r){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}const jl=new Z,Hy=new Z,Wy=new sn;class mr{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=jl.subVectors(n,e).cross(Hy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(jl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Wy.getNormalMatrix(t),r=this.coplanarPoint(jl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ts=new _u,pa=new Z;class yu{constructor(t=new mr,e=new mr,n=new mr,r=new mr,s=new mr,o=new mr){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t){const e=this.planes,n=t.elements,r=n[0],s=n[1],o=n[2],a=n[3],l=n[4],u=n[5],f=n[6],h=n[7],d=n[8],_=n[9],x=n[10],p=n[11],g=n[12],w=n[13],T=n[14],S=n[15];return e[0].setComponents(a-r,h-l,p-d,S-g).normalize(),e[1].setComponents(a+r,h+l,p+d,S+g).normalize(),e[2].setComponents(a+s,h+u,p+_,S+w).normalize(),e[3].setComponents(a-s,h-u,p-_,S-w).normalize(),e[4].setComponents(a-o,h-f,p-x,S-T).normalize(),e[5].setComponents(a+o,h+f,p+x,S+T).normalize(),this}intersectsObject(t){const e=t.geometry;return e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSprite(t){return ts.center.set(0,0,0),ts.radius=.7071067811865476,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(pa.x=r.normal.x>0?t.max.x:t.min.x,pa.y=r.normal.y>0?t.max.y:t.min.y,pa.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(pa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function vm(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Vy(i,t){const e=t.isWebGL2,n=new WeakMap;function r(u,f){const h=u.array,d=u.usage,_=i.createBuffer();i.bindBuffer(f,_),i.bufferData(f,h,d),u.onUploadCallback();let x;if(h instanceof Float32Array)x=5126;else if(h instanceof Uint16Array)if(u.isFloat16BufferAttribute)if(e)x=5131;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=5123;else if(h instanceof Int16Array)x=5122;else if(h instanceof Uint32Array)x=5125;else if(h instanceof Int32Array)x=5124;else if(h instanceof Int8Array)x=5120;else if(h instanceof Uint8Array)x=5121;else if(h instanceof Uint8ClampedArray)x=5121;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:_,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:u.version}}function s(u,f,h){const d=f.array,_=f.updateRange;i.bindBuffer(h,u),_.count===-1?i.bufferSubData(h,0,d):(e?i.bufferSubData(h,_.offset*d.BYTES_PER_ELEMENT,d,_.offset,_.count):i.bufferSubData(h,_.offset*d.BYTES_PER_ELEMENT,d.subarray(_.offset,_.offset+_.count)),_.count=-1),f.onUploadCallback()}function o(u){return u.isInterleavedBufferAttribute&&(u=u.data),n.get(u)}function a(u){u.isInterleavedBufferAttribute&&(u=u.data);const f=n.get(u);f&&(i.deleteBuffer(f.buffer),n.delete(u))}function l(u,f){if(u.isGLBufferAttribute){const d=n.get(u);(!d||d.version<u.version)&&n.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}u.isInterleavedBufferAttribute&&(u=u.data);const h=n.get(u);h===void 0?n.set(u,r(u,f)):h.version<u.version&&(s(h.buffer,u,f),h.version=u.version)}return{get:o,remove:a,update:l}}class Mo extends Di{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(r),u=a+1,f=l+1,h=t/a,d=e/l,_=[],x=[],p=[],g=[];for(let w=0;w<f;w++){const T=w*d-o;for(let S=0;S<u;S++){const M=S*h-s;x.push(M,-T,0),p.push(0,0,1),g.push(S/a),g.push(1-w/l)}}for(let w=0;w<l;w++)for(let T=0;T<a;T++){const S=T+u*w,M=T+u*(w+1),P=T+1+u*(w+1),F=T+1+u*w;_.push(S,M,F),_.push(M,P,F)}this.setIndex(_),this.setAttribute("position",new Rn(x,3)),this.setAttribute("normal",new Rn(p,3)),this.setAttribute("uv",new Rn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mo(t.width,t.height,t.widthSegments,t.heightSegments)}}var jy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,$y=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xy=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,qy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yy=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Zy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ky="vec3 transformed = vec3( position );",Jy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qy=`vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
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
#endif`,tM=`#ifdef USE_IRIDESCENCE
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
#endif`,eM=`#ifdef USE_BUMPMAP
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
#endif`,nM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,iM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,oM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,aM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,cM=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,uM=`#define PI 3.141592653589793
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
}`,fM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hM=`vec3 transformedNormal = objectNormal;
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
#endif`,dM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,mM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_M="gl_FragColor = linearToOutputTexel( gl_FragColor );",vM=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xM=`#ifdef USE_ENVMAP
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
#endif`,yM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,MM=`#ifdef USE_ENVMAP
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
#endif`,bM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,SM=`#ifdef USE_ENVMAP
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
#endif`,wM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,TM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,EM=`#ifdef USE_FOG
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
#endif`,CM=`#ifdef USE_GRADIENTMAP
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
}`,PM=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vUv2 );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,LM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,DM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,RM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,IM=`uniform bool receiveShadow;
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
#endif`,OM=`#if defined( USE_ENVMAP )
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
#endif`,FM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,NM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zM=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kM=`PhysicalMaterial material;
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
#endif`,BM=`struct PhysicalMaterial {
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
}`,GM=`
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
#endif`,HM=`#if defined( RE_IndirectDiffuse )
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
#endif`,WM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,VM=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jM=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$M=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,XM=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,qM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,YM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ZM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,KM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,JM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,QM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tb=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,eb=`#ifdef USE_MORPHNORMALS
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
#endif`,nb=`#ifdef USE_MORPHTARGETS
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
#endif`,ib=`#ifdef USE_MORPHTARGETS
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
#endif`,rb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 geometryNormal = normal;`,sb=`#ifdef OBJECTSPACE_NORMALMAP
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
#endif`,ob=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ab=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cb=`#ifdef USE_NORMALMAP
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
#endif`,ub=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,fb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,hb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,db=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha + 0.1;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_b=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tb=`float getShadowMask() {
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
}`,Eb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ab=`#ifdef USE_SKINNING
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
#endif`,Cb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pb=`#ifdef USE_SKINNING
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
#endif`,Lb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Db=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ib=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ob=`#ifdef USE_TRANSMISSION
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
#endif`,Fb=`#ifdef USE_TRANSMISSION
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
#endif`,Nb=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,zb=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,Ub=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,kb=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,Bb=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,Gb=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,Hb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Wb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vb=`uniform sampler2D t2D;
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
}`,jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$b=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Yb=`#include <common>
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
}`,Zb=`#if DEPTH_PACKING == 3200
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
}`,Kb=`#define DISTANCE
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
}`,Jb=`#define DISTANCE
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
}`,Qb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,eS=`uniform float scale;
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
}`,nS=`uniform vec3 diffuse;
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
}`,iS=`#include <common>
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
}`,rS=`uniform vec3 diffuse;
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
}`,sS=`#define LAMBERT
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
}`,oS=`#define LAMBERT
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
}`,aS=`#define MATCAP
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
}`,lS=`#define MATCAP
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
}`,cS=`#define NORMAL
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
}`,uS=`#define NORMAL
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
}`,fS=`#define PHONG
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
}`,hS=`#define PHONG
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
}`,dS=`#define STANDARD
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
}`,pS=`#define STANDARD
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
}`,mS=`#define TOON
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
}`,gS=`#define TOON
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
}`,_S=`uniform float size;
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
}`,vS=`uniform vec3 diffuse;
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
}`,xS=`#include <common>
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
}`,yS=`uniform vec3 color;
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
}`,MS=`uniform float rotation;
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
}`,bS=`uniform vec3 diffuse;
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
}`,Wt={alphamap_fragment:jy,alphamap_pars_fragment:$y,alphatest_fragment:Xy,alphatest_pars_fragment:qy,aomap_fragment:Yy,aomap_pars_fragment:Zy,begin_vertex:Ky,beginnormal_vertex:Jy,bsdfs:Qy,iridescence_fragment:tM,bumpmap_pars_fragment:eM,clipping_planes_fragment:nM,clipping_planes_pars_fragment:iM,clipping_planes_pars_vertex:rM,clipping_planes_vertex:sM,color_fragment:oM,color_pars_fragment:aM,color_pars_vertex:lM,color_vertex:cM,common:uM,cube_uv_reflection_fragment:fM,defaultnormal_vertex:hM,displacementmap_pars_vertex:dM,displacementmap_vertex:pM,emissivemap_fragment:mM,emissivemap_pars_fragment:gM,encodings_fragment:_M,encodings_pars_fragment:vM,envmap_fragment:xM,envmap_common_pars_fragment:yM,envmap_pars_fragment:MM,envmap_pars_vertex:bM,envmap_physical_pars_fragment:OM,envmap_vertex:SM,fog_vertex:wM,fog_pars_vertex:TM,fog_fragment:EM,fog_pars_fragment:AM,gradientmap_pars_fragment:CM,lightmap_fragment:PM,lightmap_pars_fragment:LM,lights_lambert_fragment:DM,lights_lambert_pars_fragment:RM,lights_pars_begin:IM,lights_toon_fragment:FM,lights_toon_pars_fragment:NM,lights_phong_fragment:zM,lights_phong_pars_fragment:UM,lights_physical_fragment:kM,lights_physical_pars_fragment:BM,lights_fragment_begin:GM,lights_fragment_maps:HM,lights_fragment_end:WM,logdepthbuf_fragment:VM,logdepthbuf_pars_fragment:jM,logdepthbuf_pars_vertex:$M,logdepthbuf_vertex:XM,map_fragment:qM,map_pars_fragment:YM,map_particle_fragment:ZM,map_particle_pars_fragment:KM,metalnessmap_fragment:JM,metalnessmap_pars_fragment:QM,morphcolor_vertex:tb,morphnormal_vertex:eb,morphtarget_pars_vertex:nb,morphtarget_vertex:ib,normal_fragment_begin:rb,normal_fragment_maps:sb,normal_pars_fragment:ob,normal_pars_vertex:ab,normal_vertex:lb,normalmap_pars_fragment:cb,clearcoat_normal_fragment_begin:ub,clearcoat_normal_fragment_maps:fb,clearcoat_pars_fragment:hb,iridescence_pars_fragment:db,output_fragment:pb,packing:mb,premultiplied_alpha_fragment:gb,project_vertex:_b,dithering_fragment:vb,dithering_pars_fragment:xb,roughnessmap_fragment:yb,roughnessmap_pars_fragment:Mb,shadowmap_pars_fragment:bb,shadowmap_pars_vertex:Sb,shadowmap_vertex:wb,shadowmask_pars_fragment:Tb,skinbase_vertex:Eb,skinning_pars_vertex:Ab,skinning_vertex:Cb,skinnormal_vertex:Pb,specularmap_fragment:Lb,specularmap_pars_fragment:Db,tonemapping_fragment:Rb,tonemapping_pars_fragment:Ib,transmission_fragment:Ob,transmission_pars_fragment:Fb,uv_pars_fragment:Nb,uv_pars_vertex:zb,uv_vertex:Ub,uv2_pars_fragment:kb,uv2_pars_vertex:Bb,uv2_vertex:Gb,worldpos_vertex:Hb,background_vert:Wb,background_frag:Vb,backgroundCube_vert:jb,backgroundCube_frag:$b,cube_vert:Xb,cube_frag:qb,depth_vert:Yb,depth_frag:Zb,distanceRGBA_vert:Kb,distanceRGBA_frag:Jb,equirect_vert:Qb,equirect_frag:tS,linedashed_vert:eS,linedashed_frag:nS,meshbasic_vert:iS,meshbasic_frag:rS,meshlambert_vert:sS,meshlambert_frag:oS,meshmatcap_vert:aS,meshmatcap_frag:lS,meshnormal_vert:cS,meshnormal_frag:uS,meshphong_vert:fS,meshphong_frag:hS,meshphysical_vert:dS,meshphysical_frag:pS,meshtoon_vert:mS,meshtoon_frag:gS,points_vert:_S,points_frag:vS,shadow_vert:xS,shadow_frag:yS,sprite_vert:MS,sprite_frag:bS},mt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},uvTransform:{value:new sn},uv2Transform:{value:new sn},alphaMap:{value:null},alphaTest:{value:0}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new sn}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new sn}}},ui={basic:{uniforms:en([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:en([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:en([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:en([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:en([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:en([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:en([mt.points,mt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:en([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:en([mt.common,mt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:en([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:en([mt.sprite,mt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new sn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:en([mt.common,mt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:en([mt.lights,mt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};ui.physical={uniforms:en([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatNormalMap:{value:null},iridescence:{value:0},iridescenceMap:{value:null},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},transmission:{value:0},transmissionMap:{value:null},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularIntensity:{value:1},specularIntensityMap:{value:null},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};const ma={r:0,b:0,g:0};function SS(i,t,e,n,r,s,o){const a=new ee(0);let l=s===!0?0:1,u,f,h=null,d=0,_=null;function x(g,w){let T=!1,S=w.isScene===!0?w.background:null;S&&S.isTexture&&(S=(w.backgroundBlurriness>0?e:t).get(S));const M=i.xr,P=M.getSession&&M.getSession();P&&P.environmentBlendMode==="additive"&&(S=null),S===null?p(a,l):S&&S.isColor&&(p(S,1),T=!0),(i.autoClear||T)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),S&&(S.isCubeTexture||S.mapping===Ya)?(f===void 0&&(f=new ii(new Fs(1,1,1),new Ur({name:"BackgroundCubeMaterial",uniforms:Ss(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(F,U,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),f.material.uniforms.envMap.value=S,f.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,f.material.toneMapped=S.encoding!==me,(h!==S||d!==S.version||_!==i.toneMapping)&&(f.material.needsUpdate=!0,h=S,d=S.version,_=i.toneMapping),f.layers.enableAll(),g.unshift(f,f.geometry,f.material,0,0,null)):S&&S.isTexture&&(u===void 0&&(u=new ii(new Mo(2,2),new Ur({name:"BackgroundMaterial",uniforms:Ss(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=S,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.toneMapped=S.encoding!==me,S.matrixAutoUpdate===!0&&S.updateMatrix(),u.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||_!==i.toneMapping)&&(u.material.needsUpdate=!0,h=S,d=S.version,_=i.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null))}function p(g,w){g.getRGB(ma,mm(i)),n.buffers.color.setClear(ma.r,ma.g,ma.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(g,w=1){a.set(g),l=w,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,p(a,l)},render:x}}function wS(i,t,e,n){const r=i.getParameter(34921),s=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||s!==null,a={},l=g(null);let u=l,f=!1;function h(R,H,G,X,W){let K=!1;if(o){const Q=p(X,G,H);u!==Q&&(u=Q,_(u.object)),K=w(R,X,G,W),K&&T(R,X,G,W)}else{const Q=H.wireframe===!0;(u.geometry!==X.id||u.program!==G.id||u.wireframe!==Q)&&(u.geometry=X.id,u.program=G.id,u.wireframe=Q,K=!0)}W!==null&&e.update(W,34963),(K||f)&&(f=!1,b(R,H,G,X),W!==null&&i.bindBuffer(34963,e.get(W).buffer))}function d(){return n.isWebGL2?i.createVertexArray():s.createVertexArrayOES()}function _(R){return n.isWebGL2?i.bindVertexArray(R):s.bindVertexArrayOES(R)}function x(R){return n.isWebGL2?i.deleteVertexArray(R):s.deleteVertexArrayOES(R)}function p(R,H,G){const X=G.wireframe===!0;let W=a[R.id];W===void 0&&(W={},a[R.id]=W);let K=W[H.id];K===void 0&&(K={},W[H.id]=K);let Q=K[X];return Q===void 0&&(Q=g(d()),K[X]=Q),Q}function g(R){const H=[],G=[],X=[];for(let W=0;W<r;W++)H[W]=0,G[W]=0,X[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:G,attributeDivisors:X,object:R,attributes:{},index:null}}function w(R,H,G,X){const W=u.attributes,K=H.attributes;let Q=0;const ut=G.getAttributes();for(const j in ut)if(ut[j].location>=0){const lt=W[j];let q=K[j];if(q===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(q=R.instanceColor)),lt===void 0||lt.attribute!==q||q&&lt.data!==q.data)return!0;Q++}return u.attributesNum!==Q||u.index!==X}function T(R,H,G,X){const W={},K=H.attributes;let Q=0;const ut=G.getAttributes();for(const j in ut)if(ut[j].location>=0){let lt=K[j];lt===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(lt=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(lt=R.instanceColor));const q={};q.attribute=lt,lt&&lt.data&&(q.data=lt.data),W[j]=q,Q++}u.attributes=W,u.attributesNum=Q,u.index=X}function S(){const R=u.newAttributes;for(let H=0,G=R.length;H<G;H++)R[H]=0}function M(R){P(R,0)}function P(R,H){const G=u.newAttributes,X=u.enabledAttributes,W=u.attributeDivisors;G[R]=1,X[R]===0&&(i.enableVertexAttribArray(R),X[R]=1),W[R]!==H&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,H),W[R]=H)}function F(){const R=u.newAttributes,H=u.enabledAttributes;for(let G=0,X=H.length;G<X;G++)H[G]!==R[G]&&(i.disableVertexAttribArray(G),H[G]=0)}function U(R,H,G,X,W,K){n.isWebGL2===!0&&(G===5124||G===5125)?i.vertexAttribIPointer(R,H,G,W,K):i.vertexAttribPointer(R,H,G,X,W,K)}function b(R,H,G,X){if(n.isWebGL2===!1&&(R.isInstancedMesh||X.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;S();const W=X.attributes,K=G.getAttributes(),Q=H.defaultAttributeValues;for(const ut in K){const j=K[ut];if(j.location>=0){let rt=W[ut];if(rt===void 0&&(ut==="instanceMatrix"&&R.instanceMatrix&&(rt=R.instanceMatrix),ut==="instanceColor"&&R.instanceColor&&(rt=R.instanceColor)),rt!==void 0){const lt=rt.normalized,q=rt.itemSize,vt=e.get(rt);if(vt===void 0)continue;const xt=vt.buffer,Mt=vt.type,St=vt.bytesPerElement;if(rt.isInterleavedBufferAttribute){const Rt=rt.data,kt=Rt.stride,Vt=rt.offset;if(Rt.isInstancedInterleavedBuffer){for(let It=0;It<j.locationSize;It++)P(j.location+It,Rt.meshPerAttribute);R.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let It=0;It<j.locationSize;It++)M(j.location+It);i.bindBuffer(34962,xt);for(let It=0;It<j.locationSize;It++)U(j.location+It,q/j.locationSize,Mt,lt,kt*St,(Vt+q/j.locationSize*It)*St)}else{if(rt.isInstancedBufferAttribute){for(let Rt=0;Rt<j.locationSize;Rt++)P(j.location+Rt,rt.meshPerAttribute);R.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Rt=0;Rt<j.locationSize;Rt++)M(j.location+Rt);i.bindBuffer(34962,xt);for(let Rt=0;Rt<j.locationSize;Rt++)U(j.location+Rt,q/j.locationSize,Mt,lt,q*St,q/j.locationSize*Rt*St)}}else if(Q!==void 0){const lt=Q[ut];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(j.location,lt);break;case 3:i.vertexAttrib3fv(j.location,lt);break;case 4:i.vertexAttrib4fv(j.location,lt);break;default:i.vertexAttrib1fv(j.location,lt)}}}}F()}function C(){L();for(const R in a){const H=a[R];for(const G in H){const X=H[G];for(const W in X)x(X[W].object),delete X[W];delete H[G]}delete a[R]}}function A(R){if(a[R.id]===void 0)return;const H=a[R.id];for(const G in H){const X=H[G];for(const W in X)x(X[W].object),delete X[W];delete H[G]}delete a[R.id]}function k(R){for(const H in a){const G=a[H];if(G[R.id]===void 0)continue;const X=G[R.id];for(const W in X)x(X[W].object),delete X[W];delete G[R.id]}}function L(){E(),f=!0,u!==l&&(u=l,_(u.object))}function E(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:L,resetDefaultState:E,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:k,initAttributes:S,enableAttribute:M,disableUnusedAttributes:F}}function TS(i,t,e,n){const r=n.isWebGL2;let s;function o(u){s=u}function a(u,f){i.drawArrays(s,u,f),e.update(f,s,1)}function l(u,f,h){if(h===0)return;let d,_;if(r)d=i,_="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[_](s,u,f,h),e.update(f,s,h)}this.setMode=o,this.render=a,this.renderInstances=l}function ES(i,t,e){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const U=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(U){if(U==="highp"){if(i.getShaderPrecisionFormat(35633,36338).precision>0&&i.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(35633,36337).precision>0&&i.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&i instanceof WebGL2RenderingContext;let a=e.precision!==void 0?e.precision:"highp";const l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const u=o||t.has("WEBGL_draw_buffers"),f=e.logarithmicDepthBuffer===!0,h=i.getParameter(34930),d=i.getParameter(35660),_=i.getParameter(3379),x=i.getParameter(34076),p=i.getParameter(34921),g=i.getParameter(36347),w=i.getParameter(36348),T=i.getParameter(36349),S=d>0,M=o||t.has("OES_texture_float"),P=S&&M,F=o?i.getParameter(36183):0;return{isWebGL2:o,drawBuffers:u,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:f,maxTextures:h,maxVertexTextures:d,maxTextureSize:_,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:g,maxVaryings:w,maxFragmentUniforms:T,vertexTextures:S,floatFragmentTextures:M,floatVertexTextures:P,maxSamples:F}}function AS(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new mr,a=new sn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const _=h.length!==0||d||n!==0||r;return r=d,n=h.length,_},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){e=f(h,d,0)},this.setState=function(h,d,_){const x=h.clippingPlanes,p=h.clipIntersection,g=h.clipShadows,w=i.get(h);if(!r||x===null||x.length===0||s&&!g)s?f(null):u();else{const T=s?0:n,S=T*4;let M=w.clippingState||null;l.value=M,M=f(x,d,S,_);for(let P=0;P!==S;++P)M[P]=e[P];w.clippingState=M,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=T}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,d,_,x){const p=h!==null?h.length:0;let g=null;if(p!==0){if(g=l.value,x!==!0||g===null){const w=_+p*4,T=d.matrixWorldInverse;a.getNormalMatrix(T),(g===null||g.length<w)&&(g=new Float32Array(w));for(let S=0,M=_;S!==p;++S,M+=4)o.copy(h[S]).applyMatrix4(T,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,g}}function CS(i){let t=new WeakMap;function e(o,a){return a===Ac?o.mapping=ys:a===Cc&&(o.mapping=Ms),o}function n(o){if(o&&o.isTexture&&o.isRenderTargetTexture===!1){const a=o.mapping;if(a===Ac||a===Cc)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const u=new Gy(l.height/2);return u.fromEquirectangularTexture(i,o),t.set(o,u),o.addEventListener("dispose",r),e(u.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class xm extends gm{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ls=4,ld=[.125,.215,.35,.446,.526,.582],vr=20,$l=new xm,cd=new ee;let Xl=null;const gr=(1+Math.sqrt(5))/2,es=1/gr,ud=[new Z(1,1,1),new Z(-1,1,1),new Z(1,1,-1),new Z(-1,1,-1),new Z(0,gr,es),new Z(0,gr,-es),new Z(es,0,gr),new Z(-es,0,gr),new Z(gr,es,0),new Z(-gr,es,0)];class fd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100){Xl=this._renderer.getRenderTarget(),this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xl),t.scissorTest=!1,ga(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ys||t.mapping===Ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xl=this._renderer.getRenderTarget();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:vo,format:ni,encoding:Nr,depthBuffer:!1},r=hd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hd(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=PS(s)),this._blurMaterial=LS(s,t,e)}return r}_compileMaterial(t){const e=new ii(this._lodPlanes[0],t);this._renderer.compile(e,$l)}_sceneToCubeUV(t,e,n,r){const a=new En(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,d=f.toneMapping;f.getClearColor(cd),f.toneMapping=Ai,f.autoClear=!1;const _=new xu({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1}),x=new ii(new Fs,_);let p=!1;const g=t.background;g?g.isColor&&(_.color.copy(g),t.background=null,p=!0):(_.color.copy(cd),p=!0);for(let w=0;w<6;w++){const T=w%3;T===0?(a.up.set(0,l[w],0),a.lookAt(u[w],0,0)):T===1?(a.up.set(0,0,l[w]),a.lookAt(0,u[w],0)):(a.up.set(0,l[w],0),a.lookAt(0,0,u[w]));const S=this._cubeSize;ga(r,T*S,w>2?S:0,S,S),f.setRenderTarget(r),p&&f.render(x,a),f.render(t,a)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=d,f.autoClear=h,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===ys||t.mapping===Ms;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=pd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dd());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new ii(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;ga(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,$l)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ud[(r-1)%ud.length];this._blur(t,r-1,r,s,o)}e.autoClear=n}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const l=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new ii(this._lodPlanes[r],u),d=u.uniforms,_=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*_):2*Math.PI/(2*vr-1),p=s/x,g=isFinite(s)?1+Math.floor(f*p):vr;g>vr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${vr}`);const w=[];let T=0;for(let U=0;U<vr;++U){const b=U/p,C=Math.exp(-b*b/2);w.push(C),U===0?T+=C:U<g&&(T+=2*C)}for(let U=0;U<w.length;U++)w[U]=w[U]/T;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=w,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:S}=this;d.dTheta.value=x,d.mipInt.value=S-n;const M=this._sizeLods[r],P=3*M*(r>S-ls?r-S+ls:0),F=4*(this._cubeSize-M);ga(e,P,F,3*M,2*M),l.setRenderTarget(e),l.render(h,$l)}}function PS(i){const t=[],e=[],n=[];let r=i;const s=i-ls+1+ld.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let l=1/a;o>i-ls?l=ld[o-i+ls-1]:o===0&&(l=0),n.push(l);const u=1/(a-2),f=-u,h=1+u,d=[f,f,h,f,h,h,f,f,h,h,f,h],_=6,x=6,p=3,g=2,w=1,T=new Float32Array(p*x*_),S=new Float32Array(g*x*_),M=new Float32Array(w*x*_);for(let F=0;F<_;F++){const U=F%3*2/3-1,b=F>2?0:-1,C=[U,b,0,U+2/3,b,0,U+2/3,b+1,0,U,b,0,U+2/3,b+1,0,U,b+1,0];T.set(C,p*x*F),S.set(d,g*x*F);const A=[F,F,F,F,F,F];M.set(A,w*x*F)}const P=new Di;P.setAttribute("position",new si(T,p)),P.setAttribute("uv",new si(S,g)),P.setAttribute("faceIndex",new si(M,w)),t.push(P),r>ls&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function hd(i,t,e){const n=new zr(i,t,e);return n.texture.mapping=Ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ga(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function LS(i,t,e){const n=new Float32Array(vr),r=new Z(0,1,0);return new Ur({name:"SphericalGaussianBlur",defines:{n:vr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Mu(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function dd(){return new Ur({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mu(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function pd(){return new Ur({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Mu(){return`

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
	`}function DS(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,u=l===Ac||l===Cc,f=l===ys||l===Ms;if(u||f)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=t.get(a);return e===null&&(e=new fd(i)),h=u?e.fromEquirectangular(a,h):e.fromCubemap(a,h),t.set(a,h),h.texture}else{if(t.has(a))return t.get(a).texture;{const h=a.image;if(u&&h&&h.height>0||f&&h&&r(h)){e===null&&(e=new fd(i));const d=u?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",s),d.texture}else return null}}}return a}function r(a){let l=0;const u=6;for(let f=0;f<u;f++)a[f]!==void 0&&l++;return l===u}function s(a){const l=a.target;l.removeEventListener("dispose",s);const u=t.get(l);u!==void 0&&(t.delete(l),u.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function RS(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?e("EXT_color_buffer_float"):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const r=e(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function IS(i,t,e,n){const r={},s=new WeakMap;function o(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete r[d.id];const _=s.get(d);_&&(t.remove(_),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(h,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const x in d)t.update(d[x],34962);const _=h.morphAttributes;for(const x in _){const p=_[x];for(let g=0,w=p.length;g<w;g++)t.update(p[g],34962)}}function u(h){const d=[],_=h.index,x=h.attributes.position;let p=0;if(_!==null){const T=_.array;p=_.version;for(let S=0,M=T.length;S<M;S+=3){const P=T[S+0],F=T[S+1],U=T[S+2];d.push(P,F,F,U,U,P)}}else{const T=x.array;p=x.version;for(let S=0,M=T.length/3-1;S<M;S+=3){const P=S+0,F=S+1,U=S+2;d.push(P,F,F,U,U,P)}}const g=new(am(d)?pm:dm)(d,1);g.version=p;const w=s.get(h);w&&t.remove(w),s.set(h,g)}function f(h){const d=s.get(h);if(d){const _=h.index;_!==null&&d.version<_.version&&u(h)}else u(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:f}}function OS(i,t,e,n){const r=n.isWebGL2;let s;function o(d){s=d}let a,l;function u(d){a=d.type,l=d.bytesPerElement}function f(d,_){i.drawElements(s,_,a,d*l),e.update(_,s,1)}function h(d,_,x){if(x===0)return;let p,g;if(r)p=i,g="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](s,_,a,d*l,x),e.update(_,s,x)}this.setMode=o,this.setIndex=u,this.render=f,this.renderInstances=h}function FS(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case 4:e.triangles+=a*(s/3);break;case 1:e.lines+=a*(s/2);break;case 3:e.lines+=a*(s-1);break;case 2:e.lines+=a*s;break;case 0:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.frame++,e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function NS(i,t){return i[0]-t[0]}function zS(i,t){return Math.abs(t[1])-Math.abs(i[1])}function US(i,t,e){const n={},r=new Float32Array(8),s=new WeakMap,o=new _e,a=[];for(let u=0;u<8;u++)a[u]=[u,0];function l(u,f,h){const d=u.morphTargetInfluences;if(t.isWebGL2===!0){const x=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,p=x!==void 0?x.length:0;let g=s.get(f);if(g===void 0||g.count!==p){let H=function(){E.dispose(),s.delete(f),f.removeEventListener("dispose",H)};var _=H;g!==void 0&&g.texture.dispose();const S=f.morphAttributes.position!==void 0,M=f.morphAttributes.normal!==void 0,P=f.morphAttributes.color!==void 0,F=f.morphAttributes.position||[],U=f.morphAttributes.normal||[],b=f.morphAttributes.color||[];let C=0;S===!0&&(C=1),M===!0&&(C=2),P===!0&&(C=3);let A=f.attributes.position.count*C,k=1;A>t.maxTextureSize&&(k=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const L=new Float32Array(A*k*4*p),E=new um(L,A,k,p);E.type=yr,E.needsUpdate=!0;const R=C*4;for(let G=0;G<p;G++){const X=F[G],W=U[G],K=b[G],Q=A*k*4*G;for(let ut=0;ut<X.count;ut++){const j=ut*R;S===!0&&(o.fromBufferAttribute(X,ut),L[Q+j+0]=o.x,L[Q+j+1]=o.y,L[Q+j+2]=o.z,L[Q+j+3]=0),M===!0&&(o.fromBufferAttribute(W,ut),L[Q+j+4]=o.x,L[Q+j+5]=o.y,L[Q+j+6]=o.z,L[Q+j+7]=0),P===!0&&(o.fromBufferAttribute(K,ut),L[Q+j+8]=o.x,L[Q+j+9]=o.y,L[Q+j+10]=o.z,L[Q+j+11]=K.itemSize===4?o.w:1)}}g={count:p,texture:E,size:new Jt(A,k)},s.set(f,g),f.addEventListener("dispose",H)}let w=0;for(let S=0;S<d.length;S++)w+=d[S];const T=f.morphTargetsRelative?1:1-w;h.getUniforms().setValue(i,"morphTargetBaseInfluence",T),h.getUniforms().setValue(i,"morphTargetInfluences",d),h.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}else{const x=d===void 0?0:d.length;let p=n[f.id];if(p===void 0||p.length!==x){p=[];for(let M=0;M<x;M++)p[M]=[M,0];n[f.id]=p}for(let M=0;M<x;M++){const P=p[M];P[0]=M,P[1]=d[M]}p.sort(zS);for(let M=0;M<8;M++)M<x&&p[M][1]?(a[M][0]=p[M][0],a[M][1]=p[M][1]):(a[M][0]=Number.MAX_SAFE_INTEGER,a[M][1]=0);a.sort(NS);const g=f.morphAttributes.position,w=f.morphAttributes.normal;let T=0;for(let M=0;M<8;M++){const P=a[M],F=P[0],U=P[1];F!==Number.MAX_SAFE_INTEGER&&U?(g&&f.getAttribute("morphTarget"+M)!==g[F]&&f.setAttribute("morphTarget"+M,g[F]),w&&f.getAttribute("morphNormal"+M)!==w[F]&&f.setAttribute("morphNormal"+M,w[F]),r[M]=U,T+=U):(g&&f.hasAttribute("morphTarget"+M)===!0&&f.deleteAttribute("morphTarget"+M),w&&f.hasAttribute("morphNormal"+M)===!0&&f.deleteAttribute("morphNormal"+M),r[M]=0)}const S=f.morphTargetsRelative?1:1-T;h.getUniforms().setValue(i,"morphTargetBaseInfluence",S),h.getUniforms().setValue(i,"morphTargetInfluences",r)}}return{update:l}}function kS(i,t,e,n){let r=new WeakMap;function s(l){const u=n.render.frame,f=l.geometry,h=t.get(l,f);return r.get(h)!==u&&(t.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),e.update(l.instanceMatrix,34962),l.instanceColor!==null&&e.update(l.instanceColor,34962)),h}function o(){r=new WeakMap}function a(l){const u=l.target;u.removeEventListener("dispose",a),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:s,dispose:o}}const ym=new an,Mm=new um,bm=new Ty,Sm=new _m,md=[],gd=[],_d=new Float32Array(16),vd=new Float32Array(9),xd=new Float32Array(4);function Ns(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=md[r];if(s===void 0&&(s=new Float32Array(r),md[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ka(i,t){let e=gd[t];e===void 0&&(e=new Int32Array(t),gd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function BS(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function GS(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function HS(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function WS(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function VS(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;xd.set(n),i.uniformMatrix2fv(this.addr,!1,xd),Fe(e,n)}}function jS(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;vd.set(n),i.uniformMatrix3fv(this.addr,!1,vd),Fe(e,n)}}function $S(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;_d.set(n),i.uniformMatrix4fv(this.addr,!1,_d),Fe(e,n)}}function XS(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qS(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function YS(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function ZS(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function KS(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function JS(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function QS(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function t1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function e1(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2D(t||ym,r)}function n1(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||bm,r)}function i1(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Sm,r)}function r1(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Mm,r)}function s1(i){switch(i){case 5126:return BS;case 35664:return GS;case 35665:return HS;case 35666:return WS;case 35674:return VS;case 35675:return jS;case 35676:return $S;case 5124:case 35670:return XS;case 35667:case 35671:return qS;case 35668:case 35672:return YS;case 35669:case 35673:return ZS;case 5125:return KS;case 36294:return JS;case 36295:return QS;case 36296:return t1;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return n1;case 35680:case 36300:case 36308:case 36293:return i1;case 36289:case 36303:case 36311:case 36292:return r1}}function o1(i,t){i.uniform1fv(this.addr,t)}function a1(i,t){const e=Ns(t,this.size,2);i.uniform2fv(this.addr,e)}function l1(i,t){const e=Ns(t,this.size,3);i.uniform3fv(this.addr,e)}function c1(i,t){const e=Ns(t,this.size,4);i.uniform4fv(this.addr,e)}function u1(i,t){const e=Ns(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function f1(i,t){const e=Ns(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function h1(i,t){const e=Ns(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function d1(i,t){i.uniform1iv(this.addr,t)}function p1(i,t){i.uniform2iv(this.addr,t)}function m1(i,t){i.uniform3iv(this.addr,t)}function g1(i,t){i.uniform4iv(this.addr,t)}function _1(i,t){i.uniform1uiv(this.addr,t)}function v1(i,t){i.uniform2uiv(this.addr,t)}function x1(i,t){i.uniform3uiv(this.addr,t)}function y1(i,t){i.uniform4uiv(this.addr,t)}function M1(i,t,e){const n=this.cache,r=t.length,s=Ka(e,r);Oe(n,s)||(i.uniform1iv(this.addr,s),Fe(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||ym,s[o])}function b1(i,t,e){const n=this.cache,r=t.length,s=Ka(e,r);Oe(n,s)||(i.uniform1iv(this.addr,s),Fe(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||bm,s[o])}function S1(i,t,e){const n=this.cache,r=t.length,s=Ka(e,r);Oe(n,s)||(i.uniform1iv(this.addr,s),Fe(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Sm,s[o])}function w1(i,t,e){const n=this.cache,r=t.length,s=Ka(e,r);Oe(n,s)||(i.uniform1iv(this.addr,s),Fe(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Mm,s[o])}function T1(i){switch(i){case 5126:return o1;case 35664:return a1;case 35665:return l1;case 35666:return c1;case 35674:return u1;case 35675:return f1;case 35676:return h1;case 5124:case 35670:return d1;case 35667:case 35671:return p1;case 35668:case 35672:return m1;case 35669:case 35673:return g1;case 5125:return _1;case 36294:return v1;case 36295:return x1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return M1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return w1}}class E1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.setValue=s1(e.type)}}class A1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.size=e.size,this.setValue=T1(e.type)}}class C1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const ql=/(\w+)(\])?(\[|\.)?/g;function yd(i,t){i.seq.push(t),i.map[t.id]=t}function P1(i,t,e){const n=i.name,r=n.length;for(ql.lastIndex=0;;){const s=ql.exec(n),o=ql.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){yd(e,u===void 0?new E1(a,i,t):new A1(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new C1(a),yd(e,h)),e=h}}}class Ta{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,35718);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);P1(s,o,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function Md(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}let L1=0;function D1(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function R1(i){switch(i){case Nr:return["Linear","( value )"];case me:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",i),["Linear","( value )"]}}function bd(i,t,e){const n=i.getShaderParameter(t,35713),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+D1(i.getShaderSource(t),o)}else return r}function I1(i,t){const e=R1(t);return"vec4 "+i+"( vec4 value ) { return LinearTo"+e[0]+e[1]+"; }"}function O1(i,t){let e;switch(t){case $x:e="Linear";break;case Xx:e="Reinhard";break;case qx:e="OptimizedCineon";break;case nm:e="ACESFilmic";break;case Yx:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function F1(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.tangentSpaceNormalMap||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(no).join(`
`)}function N1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function z1(i,t){const e={},n=i.getProgramParameter(t,35721);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===35674&&(a=2),s.type===35675&&(a=3),s.type===35676&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function no(i){return i!==""}function Sd(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const U1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(i){return i.replace(U1,k1)}function k1(i,t){const e=Wt[t];if(e===void 0)throw new Error("Can not resolve #include <"+t+">");return Rc(e)}const B1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Td(i){return i.replace(B1,G1)}function G1(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ed(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function H1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Jp?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===wx?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===eo&&(t="SHADOWMAP_TYPE_VSM"),t}function W1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ys:case Ms:t="ENVMAP_TYPE_CUBE";break;case Ya:t="ENVMAP_TYPE_CUBE_UV";break}return t}function V1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ms:t="ENVMAP_MODE_REFRACTION";break}return t}function j1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case em:t="ENVMAP_BLENDING_MULTIPLY";break;case Vx:t="ENVMAP_BLENDING_MIX";break;case jx:t="ENVMAP_BLENDING_ADD";break}return t}function $1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function X1(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=H1(e),u=W1(e),f=V1(e),h=j1(e),d=$1(e),_=e.isWebGL2?"":F1(e),x=N1(s),p=r.createProgram();let g,w,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=[x].filter(no).join(`
`),g.length>0&&(g+=`
`),w=[_,x].filter(no).join(`
`),w.length>0&&(w+=`
`)):(g=[Ed(e),"#define SHADER_NAME "+e.shaderName,x,e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.supportsVertexTextures?"#define VERTEX_TEXTURES":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMap&&e.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",e.normalMap&&e.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.displacementMap&&e.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",e.specularColorMap?"#define USE_SPECULARCOLORMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEENCOLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",e.vertexTangents?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUvs?"#define USE_UV":"",e.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),w=[_,Ed(e),"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMap&&e.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",e.normalMap&&e.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",e.specularColorMap?"#define USE_SPECULARCOLORMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEENCOLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.vertexTangents?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUvs?"#define USE_UV":"",e.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?Wt.tonemapping_pars_fragment:"",e.toneMapping!==Ai?O1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.encodings_pars_fragment,I1("linearToOutputTexel",e.outputEncoding),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(no).join(`
`)),o=Rc(o),o=Sd(o,e),o=wd(o,e),a=Rc(a),a=Sd(a,e),a=wd(a,e),o=Td(o),a=Td(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,g=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,w=["#define varying in",e.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+w);const S=T+g+o,M=T+w+a,P=Md(r,35633,S),F=Md(r,35632,M);if(r.attachShader(p,P),r.attachShader(p,F),e.index0AttributeName!==void 0?r.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p),i.debug.checkShaderErrors){const C=r.getProgramInfoLog(p).trim(),A=r.getShaderInfoLog(P).trim(),k=r.getShaderInfoLog(F).trim();let L=!0,E=!0;if(r.getProgramParameter(p,35714)===!1){L=!1;const R=bd(r,P,"vertex"),H=bd(r,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,35715)+`

Program Info Log: `+C+`
`+R+`
`+H)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(A===""||k==="")&&(E=!1);E&&(this.diagnostics={runnable:L,programLog:C,vertexShader:{log:A,prefix:g},fragmentShader:{log:k,prefix:w}})}r.deleteShader(P),r.deleteShader(F);let U;this.getUniforms=function(){return U===void 0&&(U=new Ta(r,p)),U};let b;return this.getAttributes=function(){return b===void 0&&(b=z1(r,p)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.name=e.shaderName,this.id=L1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=P,this.fragmentShader=F,this}let q1=0;class Y1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Z1(t),e.set(t,n)),n}}class Z1{constructor(t){this.id=q1++,this.code=t,this.usedTimes=0}}function K1(i,t,e,n,r,s,o){const a=new vu,l=new Y1,u=[],f=r.isWebGL2,h=r.logarithmicDepthBuffer,d=r.vertexTextures;let _=r.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b,C,A,k,L){const E=k.fog,R=L.geometry,H=b.isMeshStandardMaterial?k.environment:null,G=(b.isMeshStandardMaterial?e:t).get(b.envMap||H),X=G&&G.mapping===Ya?G.image.height:null,W=x[b.type];b.precision!==null&&(_=r.getMaxPrecision(b.precision),_!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",_,"instead."));const K=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,Q=K!==void 0?K.length:0;let ut=0;R.morphAttributes.position!==void 0&&(ut=1),R.morphAttributes.normal!==void 0&&(ut=2),R.morphAttributes.color!==void 0&&(ut=3);let j,rt,lt,q;if(W){const kt=ui[W];j=kt.vertexShader,rt=kt.fragmentShader}else j=b.vertexShader,rt=b.fragmentShader,l.update(b),lt=l.getVertexShaderID(b),q=l.getFragmentShaderID(b);const vt=i.getRenderTarget(),xt=b.alphaTest>0,Mt=b.clearcoat>0,St=b.iridescence>0;return{isWebGL2:f,shaderID:W,shaderName:b.type,vertexShader:j,fragmentShader:rt,defines:b.defines,customVertexShaderID:lt,customFragmentShaderID:q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:_,instancing:L.isInstancedMesh===!0,instancingColor:L.isInstancedMesh===!0&&L.instanceColor!==null,supportsVertexTextures:d,outputEncoding:vt===null?i.outputEncoding:vt.isXRRenderTarget===!0?vt.texture.encoding:Nr,map:!!b.map,matcap:!!b.matcap,envMap:!!G,envMapMode:G&&G.mapping,envMapCubeUVHeight:X,lightMap:!!b.lightMap,aoMap:!!b.aoMap,emissiveMap:!!b.emissiveMap,bumpMap:!!b.bumpMap,normalMap:!!b.normalMap,objectSpaceNormalMap:b.normalMapType===py,tangentSpaceNormalMap:b.normalMapType===sm,decodeVideoTexture:!!b.map&&b.map.isVideoTexture===!0&&b.map.encoding===me,clearcoat:Mt,clearcoatMap:Mt&&!!b.clearcoatMap,clearcoatRoughnessMap:Mt&&!!b.clearcoatRoughnessMap,clearcoatNormalMap:Mt&&!!b.clearcoatNormalMap,iridescence:St,iridescenceMap:St&&!!b.iridescenceMap,iridescenceThicknessMap:St&&!!b.iridescenceThicknessMap,displacementMap:!!b.displacementMap,roughnessMap:!!b.roughnessMap,metalnessMap:!!b.metalnessMap,specularMap:!!b.specularMap,specularIntensityMap:!!b.specularIntensityMap,specularColorMap:!!b.specularColorMap,opaque:b.transparent===!1&&b.blending===ds,alphaMap:!!b.alphaMap,alphaTest:xt,gradientMap:!!b.gradientMap,sheen:b.sheen>0,sheenColorMap:!!b.sheenColorMap,sheenRoughnessMap:!!b.sheenRoughnessMap,transmission:b.transmission>0,transmissionMap:!!b.transmissionMap,thicknessMap:!!b.thicknessMap,combine:b.combine,vertexTangents:!!b.normalMap&&!!R.attributes.tangent,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,vertexUvs:!!b.map||!!b.bumpMap||!!b.normalMap||!!b.specularMap||!!b.alphaMap||!!b.emissiveMap||!!b.roughnessMap||!!b.metalnessMap||!!b.clearcoatMap||!!b.clearcoatRoughnessMap||!!b.clearcoatNormalMap||!!b.iridescenceMap||!!b.iridescenceThicknessMap||!!b.displacementMap||!!b.transmissionMap||!!b.thicknessMap||!!b.specularIntensityMap||!!b.specularColorMap||!!b.sheenColorMap||!!b.sheenRoughnessMap,uvsVertexOnly:!(b.map||b.bumpMap||b.normalMap||b.specularMap||b.alphaMap||b.emissiveMap||b.roughnessMap||b.metalnessMap||b.clearcoatNormalMap||b.iridescenceMap||b.iridescenceThicknessMap||b.transmission>0||b.transmissionMap||b.thicknessMap||b.specularIntensityMap||b.specularColorMap||b.sheen>0||b.sheenColorMap||b.sheenRoughnessMap)&&!!b.displacementMap,fog:!!E,useFog:b.fog===!0,fogExp2:E&&E.isFogExp2,flatShading:!!b.flatShading,sizeAttenuation:b.sizeAttenuation,logarithmicDepthBuffer:h,skinning:L.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ut,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:b.toneMapped?i.toneMapping:Ai,useLegacyLights:i.useLegacyLights,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ei,flipSided:b.side===Dn,useDepthPacking:!!b.depthPacking,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:b.extensions&&b.extensions.derivatives,extensionFragDepth:b.extensions&&b.extensions.fragDepth,extensionDrawBuffers:b.extensions&&b.extensions.drawBuffers,extensionShaderTextureLOD:b.extensions&&b.extensions.shaderTextureLOD,rendererExtensionFragDepth:f||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||n.has("EXT_shader_texture_lod"),customProgramCacheKey:b.customProgramCacheKey()}}function g(b){const C=[];if(b.shaderID?C.push(b.shaderID):(C.push(b.customVertexShaderID),C.push(b.customFragmentShaderID)),b.defines!==void 0)for(const A in b.defines)C.push(A),C.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(w(C,b),T(C,b),C.push(i.outputEncoding)),C.push(b.customProgramCacheKey),C.join()}function w(b,C){b.push(C.precision),b.push(C.outputEncoding),b.push(C.envMapMode),b.push(C.envMapCubeUVHeight),b.push(C.combine),b.push(C.vertexUvs),b.push(C.fogExp2),b.push(C.sizeAttenuation),b.push(C.morphTargetsCount),b.push(C.morphAttributeCount),b.push(C.numDirLights),b.push(C.numPointLights),b.push(C.numSpotLights),b.push(C.numSpotLightMaps),b.push(C.numHemiLights),b.push(C.numRectAreaLights),b.push(C.numDirLightShadows),b.push(C.numPointLightShadows),b.push(C.numSpotLightShadows),b.push(C.numSpotLightShadowsWithMaps),b.push(C.shadowMapType),b.push(C.toneMapping),b.push(C.numClippingPlanes),b.push(C.numClipIntersection),b.push(C.depthPacking)}function T(b,C){a.disableAll(),C.isWebGL2&&a.enable(0),C.supportsVertexTextures&&a.enable(1),C.instancing&&a.enable(2),C.instancingColor&&a.enable(3),C.map&&a.enable(4),C.matcap&&a.enable(5),C.envMap&&a.enable(6),C.lightMap&&a.enable(7),C.aoMap&&a.enable(8),C.emissiveMap&&a.enable(9),C.bumpMap&&a.enable(10),C.normalMap&&a.enable(11),C.objectSpaceNormalMap&&a.enable(12),C.tangentSpaceNormalMap&&a.enable(13),C.clearcoat&&a.enable(14),C.clearcoatMap&&a.enable(15),C.clearcoatRoughnessMap&&a.enable(16),C.clearcoatNormalMap&&a.enable(17),C.iridescence&&a.enable(18),C.iridescenceMap&&a.enable(19),C.iridescenceThicknessMap&&a.enable(20),C.displacementMap&&a.enable(21),C.specularMap&&a.enable(22),C.roughnessMap&&a.enable(23),C.metalnessMap&&a.enable(24),C.gradientMap&&a.enable(25),C.alphaMap&&a.enable(26),C.alphaTest&&a.enable(27),C.vertexColors&&a.enable(28),C.vertexAlphas&&a.enable(29),C.vertexUvs&&a.enable(30),C.vertexTangents&&a.enable(31),C.uvsVertexOnly&&a.enable(32),b.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.skinning&&a.enable(4),C.morphTargets&&a.enable(5),C.morphNormals&&a.enable(6),C.morphColors&&a.enable(7),C.premultipliedAlpha&&a.enable(8),C.shadowMapEnabled&&a.enable(9),C.useLegacyLights&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.specularIntensityMap&&a.enable(15),C.specularColorMap&&a.enable(16),C.transmission&&a.enable(17),C.transmissionMap&&a.enable(18),C.thicknessMap&&a.enable(19),C.sheen&&a.enable(20),C.sheenColorMap&&a.enable(21),C.sheenRoughnessMap&&a.enable(22),C.decodeVideoTexture&&a.enable(23),C.opaque&&a.enable(24),b.push(a.mask)}function S(b){const C=x[b.type];let A;if(C){const k=ui[C];A=zy.clone(k.uniforms)}else A=b.uniforms;return A}function M(b,C){let A;for(let k=0,L=u.length;k<L;k++){const E=u[k];if(E.cacheKey===C){A=E,++A.usedTimes;break}}return A===void 0&&(A=new X1(i,C,b,s),u.push(A)),A}function P(b){if(--b.usedTimes===0){const C=u.indexOf(b);u[C]=u[u.length-1],u.pop(),b.destroy()}}function F(b){l.remove(b)}function U(){l.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:S,acquireProgram:M,releaseProgram:P,releaseShaderCache:F,programs:u,dispose:U}}function J1(){let i=new WeakMap;function t(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function e(s){i.delete(s)}function n(s,o,a){i.get(s)[o]=a}function r(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:r}}function Q1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ad(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cd(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(h,d,_,x,p,g){let w=i[t];return w===void 0?(w={id:h.id,object:h,geometry:d,material:_,groupOrder:x,renderOrder:h.renderOrder,z:p,group:g},i[t]=w):(w.id=h.id,w.object=h,w.geometry=d,w.material=_,w.groupOrder=x,w.renderOrder=h.renderOrder,w.z=p,w.group=g),t++,w}function a(h,d,_,x,p,g){const w=o(h,d,_,x,p,g);_.transmission>0?n.push(w):_.transparent===!0?r.push(w):e.push(w)}function l(h,d,_,x,p,g){const w=o(h,d,_,x,p,g);_.transmission>0?n.unshift(w):_.transparent===!0?r.unshift(w):e.unshift(w)}function u(h,d){e.length>1&&e.sort(h||Q1),n.length>1&&n.sort(d||Ad),r.length>1&&r.sort(d||Ad)}function f(){for(let h=t,d=i.length;h<d;h++){const _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:f,sort:u}}function tw(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new Cd,i.set(n,[o])):r>=s.length?(o=new Cd,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function ew(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Z,color:new ee};break;case"SpotLight":e={position:new Z,direction:new Z,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function nw(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let iw=0;function rw(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function sw(i,t){const e=new ew,n=nw(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let f=0;f<9;f++)r.probe.push(new Z);const s=new Z,o=new we,a=new we;function l(f,h){let d=0,_=0,x=0;for(let k=0;k<9;k++)r.probe[k].set(0,0,0);let p=0,g=0,w=0,T=0,S=0,M=0,P=0,F=0,U=0,b=0;f.sort(rw);const C=h===!0?Math.PI:1;for(let k=0,L=f.length;k<L;k++){const E=f[k],R=E.color,H=E.intensity,G=E.distance,X=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)d+=R.r*H*C,_+=R.g*H*C,x+=R.b*H*C;else if(E.isLightProbe)for(let W=0;W<9;W++)r.probe[W].addScaledVector(E.sh.coefficients[W],H);else if(E.isDirectionalLight){const W=e.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity*C),E.castShadow){const K=E.shadow,Q=n.get(E);Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,r.directionalShadow[p]=Q,r.directionalShadowMap[p]=X,r.directionalShadowMatrix[p]=E.shadow.matrix,M++}r.directional[p]=W,p++}else if(E.isSpotLight){const W=e.get(E);W.position.setFromMatrixPosition(E.matrixWorld),W.color.copy(R).multiplyScalar(H*C),W.distance=G,W.coneCos=Math.cos(E.angle),W.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),W.decay=E.decay,r.spot[w]=W;const K=E.shadow;if(E.map&&(r.spotLightMap[U]=E.map,U++,K.updateMatrices(E),E.castShadow&&b++),r.spotLightMatrix[w]=K.matrix,E.castShadow){const Q=n.get(E);Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,r.spotShadow[w]=Q,r.spotShadowMap[w]=X,F++}w++}else if(E.isRectAreaLight){const W=e.get(E);W.color.copy(R).multiplyScalar(H),W.halfWidth.set(E.width*.5,0,0),W.halfHeight.set(0,E.height*.5,0),r.rectArea[T]=W,T++}else if(E.isPointLight){const W=e.get(E);if(W.color.copy(E.color).multiplyScalar(E.intensity*C),W.distance=E.distance,W.decay=E.decay,E.castShadow){const K=E.shadow,Q=n.get(E);Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,Q.shadowCameraNear=K.camera.near,Q.shadowCameraFar=K.camera.far,r.pointShadow[g]=Q,r.pointShadowMap[g]=X,r.pointShadowMatrix[g]=E.shadow.matrix,P++}r.point[g]=W,g++}else if(E.isHemisphereLight){const W=e.get(E);W.skyColor.copy(E.color).multiplyScalar(H*C),W.groundColor.copy(E.groundColor).multiplyScalar(H*C),r.hemi[S]=W,S++}}T>0&&(t.isWebGL2||i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=mt.LTC_FLOAT_1,r.rectAreaLTC2=mt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=mt.LTC_HALF_1,r.rectAreaLTC2=mt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=d,r.ambient[1]=_,r.ambient[2]=x;const A=r.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==w||A.rectAreaLength!==T||A.hemiLength!==S||A.numDirectionalShadows!==M||A.numPointShadows!==P||A.numSpotShadows!==F||A.numSpotMaps!==U)&&(r.directional.length=p,r.spot.length=w,r.rectArea.length=T,r.point.length=g,r.hemi.length=S,r.directionalShadow.length=M,r.directionalShadowMap.length=M,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=F,r.spotShadowMap.length=F,r.directionalShadowMatrix.length=M,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=F+U-b,r.spotLightMap.length=U,r.numSpotLightShadowsWithMaps=b,A.directionalLength=p,A.pointLength=g,A.spotLength=w,A.rectAreaLength=T,A.hemiLength=S,A.numDirectionalShadows=M,A.numPointShadows=P,A.numSpotShadows=F,A.numSpotMaps=U,r.version=iw++)}function u(f,h){let d=0,_=0,x=0,p=0,g=0;const w=h.matrixWorldInverse;for(let T=0,S=f.length;T<S;T++){const M=f[T];if(M.isDirectionalLight){const P=r.directional[d];P.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(w),d++}else if(M.isSpotLight){const P=r.spot[x];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(w),P.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(w),x++}else if(M.isRectAreaLight){const P=r.rectArea[p];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(w),a.identity(),o.copy(M.matrixWorld),o.premultiply(w),a.extractRotation(o),P.halfWidth.set(M.width*.5,0,0),P.halfHeight.set(0,M.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),p++}else if(M.isPointLight){const P=r.point[_];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(w),_++}else if(M.isHemisphereLight){const P=r.hemi[g];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(w),g++}}}return{setup:l,setupView:u,state:r}}function Pd(i,t){const e=new sw(i,t),n=[],r=[];function s(){n.length=0,r.length=0}function o(h){n.push(h)}function a(h){r.push(h)}function l(h){e.setup(n,h)}function u(h){e.setupView(n,h)}return{init:s,state:{lightsArray:n,shadowsArray:r,lights:e},setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function ow(i,t){let e=new WeakMap;function n(s,o=0){const a=e.get(s);let l;return a===void 0?(l=new Pd(i,t),e.set(s,[l])):o>=a.length?(l=new Pd(i,t),a.push(l)):l=a[o],l}function r(){e=new WeakMap}return{get:n,dispose:r}}class aw extends No{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class lw extends No{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.referencePosition=new Z,this.nearDistance=1,this.farDistance=1e3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.referencePosition.copy(t.referencePosition),this.nearDistance=t.nearDistance,this.farDistance=t.farDistance,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const cw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uw=`uniform sampler2D shadow_pass;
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
}`;function fw(i,t,e){let n=new yu;const r=new Jt,s=new Jt,o=new _e,a=new aw({depthPacking:dy}),l=new lw,u={},f=e.maxTextureSize,h={[er]:Dn,[Dn]:er,[Ei]:Ei},d=new Ur({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:cw,fragmentShader:uw}),_=d.clone();_.defines.HORIZONTAL_PASS=1;const x=new Di;x.setAttribute("position",new si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const p=new ii(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jp,this.render=function(M,P,F){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;const U=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),A=i.state;A.setBlending(qi),A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);for(let k=0,L=M.length;k<L;k++){const E=M[k],R=E.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",E,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;r.copy(R.mapSize);const H=R.getFrameExtents();if(r.multiply(H),s.copy(R.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/H.x),r.x=s.x*H.x,R.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/H.y),r.y=s.y*H.y,R.mapSize.y=s.y)),R.map===null){const X=this.type!==eo?{minFilter:nn,magFilter:nn}:{};R.map=new zr(r.x,r.y,X),R.map.texture.name=E.name+".shadowMap",R.camera.updateProjectionMatrix()}i.setRenderTarget(R.map),i.clear();const G=R.getViewportCount();for(let X=0;X<G;X++){const W=R.getViewport(X);o.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),A.viewport(o),R.updateMatrices(E,X),n=R.getFrustum(),S(P,F,R.camera,E,this.type)}R.isPointLightShadow!==!0&&this.type===eo&&w(R,F),R.needsUpdate=!1}g.needsUpdate=!1,i.setRenderTarget(U,b,C)};function w(M,P){const F=t.update(p);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,_.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,_.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new zr(r.x,r.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(P,null,F,d,p,null),_.uniforms.shadow_pass.value=M.mapPass.texture,_.uniforms.resolution.value=M.mapSize,_.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(P,null,F,_,p,null)}function T(M,P,F,U,b,C){let A=null;const k=F.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(k!==void 0)A=k;else if(A=F.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const L=A.uuid,E=P.uuid;let R=u[L];R===void 0&&(R={},u[L]=R);let H=R[E];H===void 0&&(H=A.clone(),R[E]=H),A=H}return A.visible=P.visible,A.wireframe=P.wireframe,C===eo?A.side=P.shadowSide!==null?P.shadowSide:P.side:A.side=P.shadowSide!==null?P.shadowSide:h[P.side],A.alphaMap=P.alphaMap,A.alphaTest=P.alphaTest,A.map=P.map,A.clipShadows=P.clipShadows,A.clippingPlanes=P.clippingPlanes,A.clipIntersection=P.clipIntersection,A.displacementMap=P.displacementMap,A.displacementScale=P.displacementScale,A.displacementBias=P.displacementBias,A.wireframeLinewidth=P.wireframeLinewidth,A.linewidth=P.linewidth,F.isPointLight===!0&&A.isMeshDistanceMaterial===!0&&(A.referencePosition.setFromMatrixPosition(F.matrixWorld),A.nearDistance=U,A.farDistance=b),A}function S(M,P,F,U,b){if(M.visible===!1)return;if(M.layers.test(P.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===eo)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,M.matrixWorld);const k=t.update(M),L=M.material;if(Array.isArray(L)){const E=k.groups;for(let R=0,H=E.length;R<H;R++){const G=E[R],X=L[G.materialIndex];if(X&&X.visible){const W=T(M,X,U,F.near,F.far,b);i.renderBufferDirect(F,null,k,W,M,G)}}}else if(L.visible){const E=T(M,L,U,F.near,F.far,b);i.renderBufferDirect(F,null,k,E,M,null)}}const A=M.children;for(let k=0,L=A.length;k<L;k++)S(A[k],P,F,U,b)}}function hw(i,t,e){const n=e.isWebGL2;function r(){let $=!1;const it=new _e;let ft=null;const yt=new _e(0,0,0,0);return{setMask:function(wt){ft!==wt&&!$&&(i.colorMask(wt,wt,wt,wt),ft=wt)},setLocked:function(wt){$=wt},setClear:function(wt,ne,ae,Ie,xn){xn===!0&&(wt*=Ie,ne*=Ie,ae*=Ie),it.set(wt,ne,ae,Ie),yt.equals(it)===!1&&(i.clearColor(wt,ne,ae,Ie),yt.copy(it))},reset:function(){$=!1,ft=null,yt.set(-1,0,0,0)}}}function s(){let $=!1,it=null,ft=null,yt=null;return{setTest:function(wt){wt?xt(2929):Mt(2929)},setMask:function(wt){it!==wt&&!$&&(i.depthMask(wt),it=wt)},setFunc:function(wt){if(ft!==wt){switch(wt){case zx:i.depthFunc(512);break;case Ux:i.depthFunc(519);break;case kx:i.depthFunc(513);break;case Ec:i.depthFunc(515);break;case Bx:i.depthFunc(514);break;case Gx:i.depthFunc(518);break;case Hx:i.depthFunc(516);break;case Wx:i.depthFunc(517);break;default:i.depthFunc(515)}ft=wt}},setLocked:function(wt){$=wt},setClear:function(wt){yt!==wt&&(i.clearDepth(wt),yt=wt)},reset:function(){$=!1,it=null,ft=null,yt=null}}}function o(){let $=!1,it=null,ft=null,yt=null,wt=null,ne=null,ae=null,Ie=null,xn=null;return{setTest:function(le){$||(le?xt(2960):Mt(2960))},setMask:function(le){it!==le&&!$&&(i.stencilMask(le),it=le)},setFunc:function(le,Ge,kn){(ft!==le||yt!==Ge||wt!==kn)&&(i.stencilFunc(le,Ge,kn),ft=le,yt=Ge,wt=kn)},setOp:function(le,Ge,kn){(ne!==le||ae!==Ge||Ie!==kn)&&(i.stencilOp(le,Ge,kn),ne=le,ae=Ge,Ie=kn)},setLocked:function(le){$=le},setClear:function(le){xn!==le&&(i.clearStencil(le),xn=le)},reset:function(){$=!1,it=null,ft=null,yt=null,wt=null,ne=null,ae=null,Ie=null,xn=null}}}const a=new r,l=new s,u=new o,f=new WeakMap,h=new WeakMap;let d={},_={},x=new WeakMap,p=[],g=null,w=!1,T=null,S=null,M=null,P=null,F=null,U=null,b=null,C=!1,A=null,k=null,L=null,E=null,R=null;const H=i.getParameter(35661);let G=!1,X=0;const W=i.getParameter(7938);W.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=X>=1):W.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=X>=2);let K=null,Q={};const ut=i.getParameter(3088),j=i.getParameter(2978),rt=new _e().fromArray(ut),lt=new _e().fromArray(j);function q($,it,ft){const yt=new Uint8Array(4),wt=i.createTexture();i.bindTexture($,wt),i.texParameteri($,10241,9728),i.texParameteri($,10240,9728);for(let ne=0;ne<ft;ne++)i.texImage2D(it+ne,0,6408,1,1,0,6408,5121,yt);return wt}const vt={};vt[3553]=q(3553,3553,1),vt[34067]=q(34067,34069,6),a.setClear(0,0,0,1),l.setClear(1),u.setClear(0),xt(2929),l.setFunc(Ec),$e(!1),Ne(_h),xt(2884),te(qi);function xt($){d[$]!==!0&&(i.enable($),d[$]=!0)}function Mt($){d[$]!==!1&&(i.disable($),d[$]=!1)}function St($,it){return _[$]!==it?(i.bindFramebuffer($,it),_[$]=it,n&&($===36009&&(_[36160]=it),$===36160&&(_[36009]=it)),!0):!1}function Rt($,it){let ft=p,yt=!1;if($)if(ft=x.get(it),ft===void 0&&(ft=[],x.set(it,ft)),$.isWebGLMultipleRenderTargets){const wt=$.texture;if(ft.length!==wt.length||ft[0]!==36064){for(let ne=0,ae=wt.length;ne<ae;ne++)ft[ne]=36064+ne;ft.length=wt.length,yt=!0}}else ft[0]!==36064&&(ft[0]=36064,yt=!0);else ft[0]!==1029&&(ft[0]=1029,yt=!0);yt&&(e.isWebGL2?i.drawBuffers(ft):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(ft))}function kt($){return g!==$?(i.useProgram($),g=$,!0):!1}const Vt={[rs]:32774,[Ex]:32778,[Ax]:32779};if(n)Vt[Mh]=32775,Vt[bh]=32776;else{const $=t.get("EXT_blend_minmax");$!==null&&(Vt[Mh]=$.MIN_EXT,Vt[bh]=$.MAX_EXT)}const It={[Cx]:0,[Px]:1,[Lx]:768,[Qp]:770,[Nx]:776,[Ox]:774,[Rx]:772,[Dx]:769,[tm]:771,[Fx]:775,[Ix]:773};function te($,it,ft,yt,wt,ne,ae,Ie){if($===qi){w===!0&&(Mt(3042),w=!1);return}if(w===!1&&(xt(3042),w=!0),$!==Tx){if($!==T||Ie!==C){if((S!==rs||F!==rs)&&(i.blendEquation(32774),S=rs,F=rs),Ie)switch($){case ds:i.blendFuncSeparate(1,771,1,771);break;case vh:i.blendFunc(1,1);break;case xh:i.blendFuncSeparate(0,769,0,1);break;case yh:i.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case ds:i.blendFuncSeparate(770,771,1,771);break;case vh:i.blendFunc(770,1);break;case xh:i.blendFuncSeparate(0,769,0,1);break;case yh:i.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}M=null,P=null,U=null,b=null,T=$,C=Ie}return}wt=wt||it,ne=ne||ft,ae=ae||yt,(it!==S||wt!==F)&&(i.blendEquationSeparate(Vt[it],Vt[wt]),S=it,F=wt),(ft!==M||yt!==P||ne!==U||ae!==b)&&(i.blendFuncSeparate(It[ft],It[yt],It[ne],It[ae]),M=ft,P=yt,U=ne,b=ae),T=$,C=!1}function ln($,it){$.side===Ei?Mt(2884):xt(2884);let ft=$.side===Dn;it&&(ft=!ft),$e(ft),$.blending===ds&&$.transparent===!1?te(qi):te($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.premultipliedAlpha),l.setFunc($.depthFunc),l.setTest($.depthTest),l.setMask($.depthWrite),a.setMask($.colorWrite);const yt=$.stencilWrite;u.setTest(yt),yt&&(u.setMask($.stencilWriteMask),u.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),u.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),se($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?xt(32926):Mt(32926)}function $e($){A!==$&&($?i.frontFace(2304):i.frontFace(2305),A=$)}function Ne($){$!==bx?(xt(2884),$!==k&&($===_h?i.cullFace(1029):$===Sx?i.cullFace(1028):i.cullFace(1032))):Mt(2884),k=$}function de($){$!==L&&(G&&i.lineWidth($),L=$)}function se($,it,ft){$?(xt(32823),(E!==it||R!==ft)&&(i.polygonOffset(it,ft),E=it,R=ft)):Mt(32823)}function vn($){$?xt(3089):Mt(3089)}function cn($){$===void 0&&($=33984+H-1),K!==$&&(i.activeTexture($),K=$)}function z($,it,ft){ft===void 0&&(K===null?ft=33984+H-1:ft=K);let yt=Q[ft];yt===void 0&&(yt={type:void 0,texture:void 0},Q[ft]=yt),(yt.type!==$||yt.texture!==it)&&(K!==ft&&(i.activeTexture(ft),K=ft),i.bindTexture($,it||vt[$]),yt.type=$,yt.texture=it)}function D(){const $=Q[K];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function st(){try{i.compressedTexImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ht(){try{i.texSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function _t(){try{i.texSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ct(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function at(){try{i.texStorage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ot(){try{i.texStorage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Tt(){try{i.texImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Dt(){try{i.texImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Pt($){rt.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),rt.copy($))}function At($){lt.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),lt.copy($))}function Kt($,it){let ft=h.get(it);ft===void 0&&(ft=new WeakMap,h.set(it,ft));let yt=ft.get($);yt===void 0&&(yt=i.getUniformBlockIndex(it,$.name),ft.set($,yt))}function oe($,it){const yt=h.get(it).get($);f.get(it)!==yt&&(i.uniformBlockBinding(it,yt,$.__bindingPointIndex),f.set(it,yt))}function Te(){i.disable(3042),i.disable(2884),i.disable(2929),i.disable(32823),i.disable(3089),i.disable(2960),i.disable(32926),i.blendEquation(32774),i.blendFunc(1,0),i.blendFuncSeparate(1,0,1,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(513),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(519,0,4294967295),i.stencilOp(7680,7680,7680),i.clearStencil(0),i.cullFace(1029),i.frontFace(2305),i.polygonOffset(0,0),i.activeTexture(33984),i.bindFramebuffer(36160,null),n===!0&&(i.bindFramebuffer(36009,null),i.bindFramebuffer(36008,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},K=null,Q={},_={},x=new WeakMap,p=[],g=null,w=!1,T=null,S=null,M=null,P=null,F=null,U=null,b=null,C=!1,A=null,k=null,L=null,E=null,R=null,rt.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),u.reset()}return{buffers:{color:a,depth:l,stencil:u},enable:xt,disable:Mt,bindFramebuffer:St,drawBuffers:Rt,useProgram:kt,setBlending:te,setMaterial:ln,setFlipSided:$e,setCullFace:Ne,setLineWidth:de,setPolygonOffset:se,setScissorTest:vn,activeTexture:cn,bindTexture:z,unbindTexture:D,compressedTexImage2D:st,compressedTexImage3D:dt,texImage2D:Tt,texImage3D:Dt,updateUBOMapping:Kt,uniformBlockBinding:oe,texStorage2D:at,texStorage3D:Ot,texSubImage2D:ht,texSubImage3D:_t,compressedTexSubImage2D:Ct,compressedTexSubImage3D:bt,scissor:Pt,viewport:At,reset:Te}}function dw(i,t,e,n,r,s,o){const a=r.isWebGL2,l=r.maxTextures,u=r.maxCubemapSize,f=r.maxTextureSize,h=r.maxSamples,d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,_=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),x=new WeakMap;let p;const g=new WeakMap;let w=!1;try{w=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(z,D){return w?new OffscreenCanvas(z,D):yo("canvas")}function S(z,D,st,dt){let ht=1;if((z.width>dt||z.height>dt)&&(ht=dt/Math.max(z.width,z.height)),ht<1||D===!0)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap){const _t=D?_y:Math.floor,Ct=_t(ht*z.width),bt=_t(ht*z.height);p===void 0&&(p=T(Ct,bt));const at=st?T(Ct,bt):p;return at.width=Ct,at.height=bt,at.getContext("2d").drawImage(z,0,0,Ct,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+Ct+"x"+bt+")."),at}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),z;return z}function M(z){return Zh(z.width)&&Zh(z.height)}function P(z){return a?!1:z.wrapS!==ei||z.wrapT!==ei||z.minFilter!==nn&&z.minFilter!==jn}function F(z,D){return z.generateMipmaps&&D&&z.minFilter!==nn&&z.minFilter!==jn}function U(z){i.generateMipmap(z)}function b(z,D,st,dt,ht=!1){if(a===!1)return D;if(z!==null){if(i[z]!==void 0)return i[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let _t=D;return D===6403&&(st===5126&&(_t=33326),st===5131&&(_t=33325),st===5121&&(_t=33321)),D===33319&&(st===5126&&(_t=33328),st===5131&&(_t=33327),st===5121&&(_t=33323)),D===6408&&(st===5126&&(_t=34836),st===5131&&(_t=34842),st===5121&&(_t=dt===me&&ht===!1?35907:32856),st===32819&&(_t=32854),st===32820&&(_t=32855)),(_t===33325||_t===33326||_t===33327||_t===33328||_t===34842||_t===34836)&&t.get("EXT_color_buffer_float"),_t}function C(z,D,st){return F(z,st)===!0||z.isFramebufferTexture&&z.minFilter!==nn&&z.minFilter!==jn?Math.log2(Math.max(D.width,D.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?D.mipmaps.length:1}function A(z){return z===nn||z===Sh||z===vl?9728:9729}function k(z){const D=z.target;D.removeEventListener("dispose",k),E(D),D.isVideoTexture&&x.delete(D)}function L(z){const D=z.target;D.removeEventListener("dispose",L),H(D)}function E(z){const D=n.get(z);if(D.__webglInit===void 0)return;const st=z.source,dt=g.get(st);if(dt){const ht=dt[D.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&R(z),Object.keys(dt).length===0&&g.delete(st)}n.remove(z)}function R(z){const D=n.get(z);i.deleteTexture(D.__webglTexture);const st=z.source,dt=g.get(st);delete dt[D.__cacheKey],o.memory.textures--}function H(z){const D=z.texture,st=n.get(z),dt=n.get(D);if(dt.__webglTexture!==void 0&&(i.deleteTexture(dt.__webglTexture),o.memory.textures--),z.depthTexture&&z.depthTexture.dispose(),z.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++)i.deleteFramebuffer(st.__webglFramebuffer[ht]),st.__webglDepthbuffer&&i.deleteRenderbuffer(st.__webglDepthbuffer[ht]);else{if(i.deleteFramebuffer(st.__webglFramebuffer),st.__webglDepthbuffer&&i.deleteRenderbuffer(st.__webglDepthbuffer),st.__webglMultisampledFramebuffer&&i.deleteFramebuffer(st.__webglMultisampledFramebuffer),st.__webglColorRenderbuffer)for(let ht=0;ht<st.__webglColorRenderbuffer.length;ht++)st.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(st.__webglColorRenderbuffer[ht]);st.__webglDepthRenderbuffer&&i.deleteRenderbuffer(st.__webglDepthRenderbuffer)}if(z.isWebGLMultipleRenderTargets)for(let ht=0,_t=D.length;ht<_t;ht++){const Ct=n.get(D[ht]);Ct.__webglTexture&&(i.deleteTexture(Ct.__webglTexture),o.memory.textures--),n.remove(D[ht])}n.remove(D),n.remove(z)}let G=0;function X(){G=0}function W(){const z=G;return z>=l&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+l),G+=1,z}function K(z){const D=[];return D.push(z.wrapS),D.push(z.wrapT),D.push(z.wrapR||0),D.push(z.magFilter),D.push(z.minFilter),D.push(z.anisotropy),D.push(z.internalFormat),D.push(z.format),D.push(z.type),D.push(z.generateMipmaps),D.push(z.premultiplyAlpha),D.push(z.flipY),D.push(z.unpackAlignment),D.push(z.encoding),D.join()}function Q(z,D){const st=n.get(z);if(z.isVideoTexture&&vn(z),z.isRenderTargetTexture===!1&&z.version>0&&st.__version!==z.version){const dt=z.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(st,z,D);return}}e.bindTexture(3553,st.__webglTexture,33984+D)}function ut(z,D){const st=n.get(z);if(z.version>0&&st.__version!==z.version){Mt(st,z,D);return}e.bindTexture(35866,st.__webglTexture,33984+D)}function j(z,D){const st=n.get(z);if(z.version>0&&st.__version!==z.version){Mt(st,z,D);return}e.bindTexture(32879,st.__webglTexture,33984+D)}function rt(z,D){const st=n.get(z);if(z.version>0&&st.__version!==z.version){St(st,z,D);return}e.bindTexture(34067,st.__webglTexture,33984+D)}const lt={[Pc]:10497,[ei]:33071,[Lc]:33648},q={[nn]:9728,[Sh]:9984,[vl]:9986,[jn]:9729,[Zx]:9985,[_o]:9987};function vt(z,D,st){if(st?(i.texParameteri(z,10242,lt[D.wrapS]),i.texParameteri(z,10243,lt[D.wrapT]),(z===32879||z===35866)&&i.texParameteri(z,32882,lt[D.wrapR]),i.texParameteri(z,10240,q[D.magFilter]),i.texParameteri(z,10241,q[D.minFilter])):(i.texParameteri(z,10242,33071),i.texParameteri(z,10243,33071),(z===32879||z===35866)&&i.texParameteri(z,32882,33071),(D.wrapS!==ei||D.wrapT!==ei)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(z,10240,A(D.magFilter)),i.texParameteri(z,10241,A(D.minFilter)),D.minFilter!==nn&&D.minFilter!==jn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),t.has("EXT_texture_filter_anisotropic")===!0){const dt=t.get("EXT_texture_filter_anisotropic");if(D.magFilter===nn||D.minFilter!==vl&&D.minFilter!==_o||D.type===yr&&t.has("OES_texture_float_linear")===!1||a===!1&&D.type===vo&&t.has("OES_texture_half_float_linear")===!1)return;(D.anisotropy>1||n.get(D).__currentAnisotropy)&&(i.texParameterf(z,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,r.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy)}}function xt(z,D){let st=!1;z.__webglInit===void 0&&(z.__webglInit=!0,D.addEventListener("dispose",k));const dt=D.source;let ht=g.get(dt);ht===void 0&&(ht={},g.set(dt,ht));const _t=K(D);if(_t!==z.__cacheKey){ht[_t]===void 0&&(ht[_t]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,st=!0),ht[_t].usedTimes++;const Ct=ht[z.__cacheKey];Ct!==void 0&&(ht[z.__cacheKey].usedTimes--,Ct.usedTimes===0&&R(D)),z.__cacheKey=_t,z.__webglTexture=ht[_t].texture}return st}function Mt(z,D,st){let dt=3553;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(dt=35866),D.isData3DTexture&&(dt=32879);const ht=xt(z,D),_t=D.source;e.bindTexture(dt,z.__webglTexture,33984+st);const Ct=n.get(_t);if(_t.version!==Ct.__version||ht===!0){e.activeTexture(33984+st),i.pixelStorei(37440,D.flipY),i.pixelStorei(37441,D.premultiplyAlpha),i.pixelStorei(3317,D.unpackAlignment),i.pixelStorei(37443,0);const bt=P(D)&&M(D.image)===!1;let at=S(D.image,bt,!1,f);at=cn(D,at);const Ot=M(at)||a,Tt=s.convert(D.format,D.encoding);let Dt=s.convert(D.type),Pt=b(D.internalFormat,Tt,Dt,D.encoding,D.isVideoTexture);vt(dt,D,Ot);let At;const Kt=D.mipmaps,oe=a&&D.isVideoTexture!==!0,Te=Ct.__version===void 0||ht===!0,$=C(D,at,Ot);if(D.isDepthTexture)Pt=6402,a?D.type===yr?Pt=36012:D.type===xr?Pt=33190:D.type===ps?Pt=35056:Pt=33189:D.type===yr&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),D.format===Tr&&Pt===6402&&D.type!==rm&&D.type!==xr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),D.type=xr,Dt=s.convert(D.type)),D.format===bs&&Pt===6402&&(Pt=34041,D.type!==ps&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),D.type=ps,Dt=s.convert(D.type))),Te&&(oe?e.texStorage2D(3553,1,Pt,at.width,at.height):e.texImage2D(3553,0,Pt,at.width,at.height,0,Tt,Dt,null));else if(D.isDataTexture)if(Kt.length>0&&Ot){oe&&Te&&e.texStorage2D(3553,$,Pt,Kt[0].width,Kt[0].height);for(let it=0,ft=Kt.length;it<ft;it++)At=Kt[it],oe?e.texSubImage2D(3553,it,0,0,At.width,At.height,Tt,Dt,At.data):e.texImage2D(3553,it,Pt,At.width,At.height,0,Tt,Dt,At.data);D.generateMipmaps=!1}else oe?(Te&&e.texStorage2D(3553,$,Pt,at.width,at.height),e.texSubImage2D(3553,0,0,0,at.width,at.height,Tt,Dt,at.data)):e.texImage2D(3553,0,Pt,at.width,at.height,0,Tt,Dt,at.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){oe&&Te&&e.texStorage3D(35866,$,Pt,Kt[0].width,Kt[0].height,at.depth);for(let it=0,ft=Kt.length;it<ft;it++)At=Kt[it],D.format!==ni?Tt!==null?oe?e.compressedTexSubImage3D(35866,it,0,0,0,At.width,At.height,at.depth,Tt,At.data,0,0):e.compressedTexImage3D(35866,it,Pt,At.width,At.height,at.depth,0,At.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?e.texSubImage3D(35866,it,0,0,0,At.width,At.height,at.depth,Tt,Dt,At.data):e.texImage3D(35866,it,Pt,At.width,At.height,at.depth,0,Tt,Dt,At.data)}else{oe&&Te&&e.texStorage2D(3553,$,Pt,Kt[0].width,Kt[0].height);for(let it=0,ft=Kt.length;it<ft;it++)At=Kt[it],D.format!==ni?Tt!==null?oe?e.compressedTexSubImage2D(3553,it,0,0,At.width,At.height,Tt,At.data):e.compressedTexImage2D(3553,it,Pt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?e.texSubImage2D(3553,it,0,0,At.width,At.height,Tt,Dt,At.data):e.texImage2D(3553,it,Pt,At.width,At.height,0,Tt,Dt,At.data)}else if(D.isDataArrayTexture)oe?(Te&&e.texStorage3D(35866,$,Pt,at.width,at.height,at.depth),e.texSubImage3D(35866,0,0,0,0,at.width,at.height,at.depth,Tt,Dt,at.data)):e.texImage3D(35866,0,Pt,at.width,at.height,at.depth,0,Tt,Dt,at.data);else if(D.isData3DTexture)oe?(Te&&e.texStorage3D(32879,$,Pt,at.width,at.height,at.depth),e.texSubImage3D(32879,0,0,0,0,at.width,at.height,at.depth,Tt,Dt,at.data)):e.texImage3D(32879,0,Pt,at.width,at.height,at.depth,0,Tt,Dt,at.data);else if(D.isFramebufferTexture){if(Te)if(oe)e.texStorage2D(3553,$,Pt,at.width,at.height);else{let it=at.width,ft=at.height;for(let yt=0;yt<$;yt++)e.texImage2D(3553,yt,Pt,it,ft,0,Tt,Dt,null),it>>=1,ft>>=1}}else if(Kt.length>0&&Ot){oe&&Te&&e.texStorage2D(3553,$,Pt,Kt[0].width,Kt[0].height);for(let it=0,ft=Kt.length;it<ft;it++)At=Kt[it],oe?e.texSubImage2D(3553,it,0,0,Tt,Dt,At):e.texImage2D(3553,it,Pt,Tt,Dt,At);D.generateMipmaps=!1}else oe?(Te&&e.texStorage2D(3553,$,Pt,at.width,at.height),e.texSubImage2D(3553,0,0,0,Tt,Dt,at)):e.texImage2D(3553,0,Pt,Tt,Dt,at);F(D,Ot)&&U(dt),Ct.__version=_t.version,D.onUpdate&&D.onUpdate(D)}z.__version=D.version}function St(z,D,st){if(D.image.length!==6)return;const dt=xt(z,D),ht=D.source;e.bindTexture(34067,z.__webglTexture,33984+st);const _t=n.get(ht);if(ht.version!==_t.__version||dt===!0){e.activeTexture(33984+st),i.pixelStorei(37440,D.flipY),i.pixelStorei(37441,D.premultiplyAlpha),i.pixelStorei(3317,D.unpackAlignment),i.pixelStorei(37443,0);const Ct=D.isCompressedTexture||D.image[0].isCompressedTexture,bt=D.image[0]&&D.image[0].isDataTexture,at=[];for(let it=0;it<6;it++)!Ct&&!bt?at[it]=S(D.image[it],!1,!0,u):at[it]=bt?D.image[it].image:D.image[it],at[it]=cn(D,at[it]);const Ot=at[0],Tt=M(Ot)||a,Dt=s.convert(D.format,D.encoding),Pt=s.convert(D.type),At=b(D.internalFormat,Dt,Pt,D.encoding),Kt=a&&D.isVideoTexture!==!0,oe=_t.__version===void 0||dt===!0;let Te=C(D,Ot,Tt);vt(34067,D,Tt);let $;if(Ct){Kt&&oe&&e.texStorage2D(34067,Te,At,Ot.width,Ot.height);for(let it=0;it<6;it++){$=at[it].mipmaps;for(let ft=0;ft<$.length;ft++){const yt=$[ft];D.format!==ni?Dt!==null?Kt?e.compressedTexSubImage2D(34069+it,ft,0,0,yt.width,yt.height,Dt,yt.data):e.compressedTexImage2D(34069+it,ft,At,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?e.texSubImage2D(34069+it,ft,0,0,yt.width,yt.height,Dt,Pt,yt.data):e.texImage2D(34069+it,ft,At,yt.width,yt.height,0,Dt,Pt,yt.data)}}}else{$=D.mipmaps,Kt&&oe&&($.length>0&&Te++,e.texStorage2D(34067,Te,At,at[0].width,at[0].height));for(let it=0;it<6;it++)if(bt){Kt?e.texSubImage2D(34069+it,0,0,0,at[it].width,at[it].height,Dt,Pt,at[it].data):e.texImage2D(34069+it,0,At,at[it].width,at[it].height,0,Dt,Pt,at[it].data);for(let ft=0;ft<$.length;ft++){const wt=$[ft].image[it].image;Kt?e.texSubImage2D(34069+it,ft+1,0,0,wt.width,wt.height,Dt,Pt,wt.data):e.texImage2D(34069+it,ft+1,At,wt.width,wt.height,0,Dt,Pt,wt.data)}}else{Kt?e.texSubImage2D(34069+it,0,0,0,Dt,Pt,at[it]):e.texImage2D(34069+it,0,At,Dt,Pt,at[it]);for(let ft=0;ft<$.length;ft++){const yt=$[ft];Kt?e.texSubImage2D(34069+it,ft+1,0,0,Dt,Pt,yt.image[it]):e.texImage2D(34069+it,ft+1,At,Dt,Pt,yt.image[it])}}}F(D,Tt)&&U(34067),_t.__version=ht.version,D.onUpdate&&D.onUpdate(D)}z.__version=D.version}function Rt(z,D,st,dt,ht){const _t=s.convert(st.format,st.encoding),Ct=s.convert(st.type),bt=b(st.internalFormat,_t,Ct,st.encoding);n.get(D).__hasExternalTextures||(ht===32879||ht===35866?e.texImage3D(ht,0,bt,D.width,D.height,D.depth,0,_t,Ct,null):e.texImage2D(ht,0,bt,D.width,D.height,0,_t,Ct,null)),e.bindFramebuffer(36160,z),se(D)?d.framebufferTexture2DMultisampleEXT(36160,dt,ht,n.get(st).__webglTexture,0,de(D)):(ht===3553||ht>=34069&&ht<=34074)&&i.framebufferTexture2D(36160,dt,ht,n.get(st).__webglTexture,0),e.bindFramebuffer(36160,null)}function kt(z,D,st){if(i.bindRenderbuffer(36161,z),D.depthBuffer&&!D.stencilBuffer){let dt=33189;if(st||se(D)){const ht=D.depthTexture;ht&&ht.isDepthTexture&&(ht.type===yr?dt=36012:ht.type===xr&&(dt=33190));const _t=de(D);se(D)?d.renderbufferStorageMultisampleEXT(36161,_t,dt,D.width,D.height):i.renderbufferStorageMultisample(36161,_t,dt,D.width,D.height)}else i.renderbufferStorage(36161,dt,D.width,D.height);i.framebufferRenderbuffer(36160,36096,36161,z)}else if(D.depthBuffer&&D.stencilBuffer){const dt=de(D);st&&se(D)===!1?i.renderbufferStorageMultisample(36161,dt,35056,D.width,D.height):se(D)?d.renderbufferStorageMultisampleEXT(36161,dt,35056,D.width,D.height):i.renderbufferStorage(36161,34041,D.width,D.height),i.framebufferRenderbuffer(36160,33306,36161,z)}else{const dt=D.isWebGLMultipleRenderTargets===!0?D.texture:[D.texture];for(let ht=0;ht<dt.length;ht++){const _t=dt[ht],Ct=s.convert(_t.format,_t.encoding),bt=s.convert(_t.type),at=b(_t.internalFormat,Ct,bt,_t.encoding),Ot=de(D);st&&se(D)===!1?i.renderbufferStorageMultisample(36161,Ot,at,D.width,D.height):se(D)?d.renderbufferStorageMultisampleEXT(36161,Ot,at,D.width,D.height):i.renderbufferStorage(36161,at,D.width,D.height)}}i.bindRenderbuffer(36161,null)}function Vt(z,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(36160,z),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(D.depthTexture).__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),Q(D.depthTexture,0);const dt=n.get(D.depthTexture).__webglTexture,ht=de(D);if(D.depthTexture.format===Tr)se(D)?d.framebufferTexture2DMultisampleEXT(36160,36096,3553,dt,0,ht):i.framebufferTexture2D(36160,36096,3553,dt,0);else if(D.depthTexture.format===bs)se(D)?d.framebufferTexture2DMultisampleEXT(36160,33306,3553,dt,0,ht):i.framebufferTexture2D(36160,33306,3553,dt,0);else throw new Error("Unknown depthTexture format")}function It(z){const D=n.get(z),st=z.isWebGLCubeRenderTarget===!0;if(z.depthTexture&&!D.__autoAllocateDepthBuffer){if(st)throw new Error("target.depthTexture not supported in Cube render targets");Vt(D.__webglFramebuffer,z)}else if(st){D.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)e.bindFramebuffer(36160,D.__webglFramebuffer[dt]),D.__webglDepthbuffer[dt]=i.createRenderbuffer(),kt(D.__webglDepthbuffer[dt],z,!1)}else e.bindFramebuffer(36160,D.__webglFramebuffer),D.__webglDepthbuffer=i.createRenderbuffer(),kt(D.__webglDepthbuffer,z,!1);e.bindFramebuffer(36160,null)}function te(z,D,st){const dt=n.get(z);D!==void 0&&Rt(dt.__webglFramebuffer,z,z.texture,36064,3553),st!==void 0&&It(z)}function ln(z){const D=z.texture,st=n.get(z),dt=n.get(D);z.addEventListener("dispose",L),z.isWebGLMultipleRenderTargets!==!0&&(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=D.version,o.memory.textures++);const ht=z.isWebGLCubeRenderTarget===!0,_t=z.isWebGLMultipleRenderTargets===!0,Ct=M(z)||a;if(ht){st.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)st.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(st.__webglFramebuffer=i.createFramebuffer(),_t)if(r.drawBuffers){const bt=z.texture;for(let at=0,Ot=bt.length;at<Ot;at++){const Tt=n.get(bt[at]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&z.samples>0&&se(z)===!1){const bt=_t?D:[D];st.__webglMultisampledFramebuffer=i.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(36160,st.__webglMultisampledFramebuffer);for(let at=0;at<bt.length;at++){const Ot=bt[at];st.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(36161,st.__webglColorRenderbuffer[at]);const Tt=s.convert(Ot.format,Ot.encoding),Dt=s.convert(Ot.type),Pt=b(Ot.internalFormat,Tt,Dt,Ot.encoding,z.isXRRenderTarget===!0),At=de(z);i.renderbufferStorageMultisample(36161,At,Pt,z.width,z.height),i.framebufferRenderbuffer(36160,36064+at,36161,st.__webglColorRenderbuffer[at])}i.bindRenderbuffer(36161,null),z.depthBuffer&&(st.__webglDepthRenderbuffer=i.createRenderbuffer(),kt(st.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(36160,null)}}if(ht){e.bindTexture(34067,dt.__webglTexture),vt(34067,D,Ct);for(let bt=0;bt<6;bt++)Rt(st.__webglFramebuffer[bt],z,D,36064,34069+bt);F(D,Ct)&&U(34067),e.unbindTexture()}else if(_t){const bt=z.texture;for(let at=0,Ot=bt.length;at<Ot;at++){const Tt=bt[at],Dt=n.get(Tt);e.bindTexture(3553,Dt.__webglTexture),vt(3553,Tt,Ct),Rt(st.__webglFramebuffer,z,Tt,36064+at,3553),F(Tt,Ct)&&U(3553)}e.unbindTexture()}else{let bt=3553;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(a?bt=z.isWebGL3DRenderTarget?32879:35866:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(bt,dt.__webglTexture),vt(bt,D,Ct),Rt(st.__webglFramebuffer,z,D,36064,bt),F(D,Ct)&&U(bt),e.unbindTexture()}z.depthBuffer&&It(z)}function $e(z){const D=M(z)||a,st=z.isWebGLMultipleRenderTargets===!0?z.texture:[z.texture];for(let dt=0,ht=st.length;dt<ht;dt++){const _t=st[dt];if(F(_t,D)){const Ct=z.isWebGLCubeRenderTarget?34067:3553,bt=n.get(_t).__webglTexture;e.bindTexture(Ct,bt),U(Ct),e.unbindTexture()}}}function Ne(z){if(a&&z.samples>0&&se(z)===!1){const D=z.isWebGLMultipleRenderTargets?z.texture:[z.texture],st=z.width,dt=z.height;let ht=16384;const _t=[],Ct=z.stencilBuffer?33306:36096,bt=n.get(z),at=z.isWebGLMultipleRenderTargets===!0;if(at)for(let Ot=0;Ot<D.length;Ot++)e.bindFramebuffer(36160,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(36160,36064+Ot,36161,null),e.bindFramebuffer(36160,bt.__webglFramebuffer),i.framebufferTexture2D(36009,36064+Ot,3553,null,0);e.bindFramebuffer(36008,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(36009,bt.__webglFramebuffer);for(let Ot=0;Ot<D.length;Ot++){_t.push(36064+Ot),z.depthBuffer&&_t.push(Ct);const Tt=bt.__ignoreDepthValues!==void 0?bt.__ignoreDepthValues:!1;if(Tt===!1&&(z.depthBuffer&&(ht|=256),z.stencilBuffer&&(ht|=1024)),at&&i.framebufferRenderbuffer(36008,36064,36161,bt.__webglColorRenderbuffer[Ot]),Tt===!0&&(i.invalidateFramebuffer(36008,[Ct]),i.invalidateFramebuffer(36009,[Ct])),at){const Dt=n.get(D[Ot]).__webglTexture;i.framebufferTexture2D(36009,36064,3553,Dt,0)}i.blitFramebuffer(0,0,st,dt,0,0,st,dt,ht,9728),_&&i.invalidateFramebuffer(36008,_t)}if(e.bindFramebuffer(36008,null),e.bindFramebuffer(36009,null),at)for(let Ot=0;Ot<D.length;Ot++){e.bindFramebuffer(36160,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(36160,36064+Ot,36161,bt.__webglColorRenderbuffer[Ot]);const Tt=n.get(D[Ot]).__webglTexture;e.bindFramebuffer(36160,bt.__webglFramebuffer),i.framebufferTexture2D(36009,36064+Ot,3553,Tt,0)}e.bindFramebuffer(36009,bt.__webglMultisampledFramebuffer)}}function de(z){return Math.min(h,z.samples)}function se(z){const D=n.get(z);return a&&z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function vn(z){const D=o.render.frame;x.get(z)!==D&&(x.set(z,D),z.update())}function cn(z,D){const st=z.encoding,dt=z.format,ht=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||z.format===Dc||st!==Nr&&(st===me?a===!1?t.has("EXT_sRGB")===!0&&dt===ni?(z.format=Dc,z.minFilter=jn,z.generateMipmaps=!1):D=lm.sRGBToLinear(D):(dt!==ni||ht!==Fr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture encoding:",st)),D}this.allocateTextureUnit=W,this.resetTextureUnits=X,this.setTexture2D=Q,this.setTexture2DArray=ut,this.setTexture3D=j,this.setTextureCube=rt,this.rebindTextures=te,this.setupRenderTarget=ln,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=se}function pw(i,t,e){const n=e.isWebGL2;function r(s,o=null){let a;if(s===Fr)return 5121;if(s===ty)return 32819;if(s===ey)return 32820;if(s===Kx)return 5120;if(s===Jx)return 5122;if(s===rm)return 5123;if(s===Qx)return 5124;if(s===xr)return 5125;if(s===yr)return 5126;if(s===vo)return n?5131:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===ny)return 6406;if(s===ni)return 6408;if(s===iy)return 6409;if(s===ry)return 6410;if(s===Tr)return 6402;if(s===bs)return 34041;if(s===Dc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===sy)return 6403;if(s===oy)return 36244;if(s===ay)return 33319;if(s===ly)return 33320;if(s===cy)return 36249;if(s===xl||s===yl||s===Ml||s===bl)if(o===me)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===xl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===yl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Ml)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===bl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===xl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===yl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Ml)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===bl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===wh||s===Th||s===Eh||s===Ah)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===wh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Th)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Eh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Ah)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===uy)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Ch||s===Ph)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(s===Ch)return o===me?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===Ph)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Lh||s===Dh||s===Rh||s===Ih||s===Oh||s===Fh||s===Nh||s===zh||s===Uh||s===kh||s===Bh||s===Gh||s===Hh||s===Wh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(s===Lh)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Dh)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Rh)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Ih)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Oh)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Fh)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Nh)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===zh)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Uh)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===kh)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Bh)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Gh)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Hh)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Wh)return o===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Sl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(s===Sl)return o===me?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT}else return null;if(s===fy||s===Vh||s===jh||s===$h)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(s===Sl)return a.COMPRESSED_RED_RGTC1_EXT;if(s===Vh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===jh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===$h)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ps?n?34042:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[s]!==void 0?i[s]:null}return{convert:r}}class mw extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class _a extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gw={type:"move"};class Yl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _a,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _a,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _a,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(const p of t.hand.values()){const g=e.getJointPose(p,n),w=this._getHandJoint(u,p);g!==null&&(w.matrix.fromArray(g.transform.matrix),w.matrix.decompose(w.position,w.rotation,w.scale),w.jointRadius=g.radius),w.visible=g!==null}const f=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=f.position.distanceTo(h.position),_=.02,x=.005;u.inputState.pinching&&d>_+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&d<=_-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gw)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new _a;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class _w extends an{constructor(t,e,n,r,s,o,a,l,u,f){if(f=f!==void 0?f:Tr,f!==Tr&&f!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Tr&&(n=xr),n===void 0&&f===bs&&(n=ps),super(null,r,s,o,a,l,f,n,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:nn,this.minFilter=l!==void 0?l:nn,this.flipY=!1,this.generateMipmaps=!1}}class vw extends Os{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,f=null,h=null,d=null,_=null,x=null;const p=e.getContextAttributes();let g=null,w=null;const T=[],S=[],M=new Set,P=new Map,F=new En;F.layers.enable(1),F.viewport=new _e;const U=new En;U.layers.enable(2),U.viewport=new _e;const b=[F,U],C=new mw;C.layers.enable(1),C.layers.enable(2);let A=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let rt=T[j];return rt===void 0&&(rt=new Yl,T[j]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(j){let rt=T[j];return rt===void 0&&(rt=new Yl,T[j]=rt),rt.getGripSpace()},this.getHand=function(j){let rt=T[j];return rt===void 0&&(rt=new Yl,T[j]=rt),rt.getHandSpace()};function L(j){const rt=S.indexOf(j.inputSource);if(rt===-1)return;const lt=T[rt];lt!==void 0&&lt.dispatchEvent({type:j.type,data:j.inputSource})}function E(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",E),r.removeEventListener("inputsourceschange",R);for(let j=0;j<T.length;j++){const rt=S[j];rt!==null&&(S[j]=null,T[j].disconnect(rt))}A=null,k=null,t.setRenderTarget(g),_=null,d=null,h=null,r=null,w=null,ut.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(j){u=j},this.getBaseLayer=function(){return d!==null?d:_},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(g=t.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",E),r.addEventListener("inputsourceschange",R),p.xrCompatible!==!0&&await e.makeXRCompatible(),r.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const rt={antialias:r.renderState.layers===void 0?p.antialias:!0,alpha:p.alpha,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};_=new XRWebGLLayer(r,e,rt),r.updateRenderState({baseLayer:_}),w=new zr(_.framebufferWidth,_.framebufferHeight,{format:ni,type:Fr,encoding:t.outputEncoding,stencilBuffer:p.stencil})}else{let rt=null,lt=null,q=null;p.depth&&(q=p.stencil?35056:33190,rt=p.stencil?bs:Tr,lt=p.stencil?ps:xr);const vt={colorFormat:32856,depthFormat:q,scaleFactor:s};h=new XRWebGLBinding(r,e),d=h.createProjectionLayer(vt),r.updateRenderState({layers:[d]}),w=new zr(d.textureWidth,d.textureHeight,{format:ni,type:Fr,depthTexture:new _w(d.textureWidth,d.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:p.stencil,encoding:t.outputEncoding,samples:p.antialias?4:0});const xt=t.properties.get(w);xt.__ignoreDepthValues=d.ignoreDepthValues}w.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),ut.setContext(r),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function R(j){for(let rt=0;rt<j.removed.length;rt++){const lt=j.removed[rt],q=S.indexOf(lt);q>=0&&(S[q]=null,T[q].disconnect(lt))}for(let rt=0;rt<j.added.length;rt++){const lt=j.added[rt];let q=S.indexOf(lt);if(q===-1){for(let xt=0;xt<T.length;xt++)if(xt>=S.length){S.push(lt),q=xt;break}else if(S[xt]===null){S[xt]=lt,q=xt;break}if(q===-1)break}const vt=T[q];vt&&vt.connect(lt)}}const H=new Z,G=new Z;function X(j,rt,lt){H.setFromMatrixPosition(rt.matrixWorld),G.setFromMatrixPosition(lt.matrixWorld);const q=H.distanceTo(G),vt=rt.projectionMatrix.elements,xt=lt.projectionMatrix.elements,Mt=vt[14]/(vt[10]-1),St=vt[14]/(vt[10]+1),Rt=(vt[9]+1)/vt[5],kt=(vt[9]-1)/vt[5],Vt=(vt[8]-1)/vt[0],It=(xt[8]+1)/xt[0],te=Mt*Vt,ln=Mt*It,$e=q/(-Vt+It),Ne=$e*-Vt;rt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ne),j.translateZ($e),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert();const de=Mt+$e,se=St+$e,vn=te-Ne,cn=ln+(q-Ne),z=Rt*St/se*de,D=kt*St/se*de;j.projectionMatrix.makePerspective(vn,cn,z,D,de,se)}function W(j,rt){rt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(rt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;C.near=U.near=F.near=j.near,C.far=U.far=F.far=j.far,(A!==C.near||k!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),A=C.near,k=C.far);const rt=j.parent,lt=C.cameras;W(C,rt);for(let vt=0;vt<lt.length;vt++)W(lt[vt],rt);C.matrixWorld.decompose(C.position,C.quaternion,C.scale),j.matrix.copy(C.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale);const q=j.children;for(let vt=0,xt=q.length;vt<xt;vt++)q[vt].updateMatrixWorld(!0);lt.length===2?X(C,F,U):C.projectionMatrix.copy(F.projectionMatrix)},this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&_===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=j)},this.getPlanes=function(){return M};let K=null;function Q(j,rt){if(f=rt.getViewerPose(u||o),x=rt,f!==null){const lt=f.views;_!==null&&(t.setRenderTargetFramebuffer(w,_.framebuffer),t.setRenderTarget(w));let q=!1;lt.length!==C.cameras.length&&(C.cameras.length=0,q=!0);for(let vt=0;vt<lt.length;vt++){const xt=lt[vt];let Mt=null;if(_!==null)Mt=_.getViewport(xt);else{const Rt=h.getViewSubImage(d,xt);Mt=Rt.viewport,vt===0&&(t.setRenderTargetTextures(w,Rt.colorTexture,d.ignoreDepthValues?void 0:Rt.depthStencilTexture),t.setRenderTarget(w))}let St=b[vt];St===void 0&&(St=new En,St.layers.enable(vt),St.viewport=new _e,b[vt]=St),St.matrix.fromArray(xt.transform.matrix),St.projectionMatrix.fromArray(xt.projectionMatrix),St.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),vt===0&&C.matrix.copy(St.matrix),q===!0&&C.cameras.push(St)}}for(let lt=0;lt<T.length;lt++){const q=S[lt],vt=T[lt];q!==null&&vt!==void 0&&vt.update(q,rt,u||o)}if(K&&K(j,rt),rt.detectedPlanes){n.dispatchEvent({type:"planesdetected",data:rt.detectedPlanes});let lt=null;for(const q of M)rt.detectedPlanes.has(q)||(lt===null&&(lt=[]),lt.push(q));if(lt!==null)for(const q of lt)M.delete(q),P.delete(q),n.dispatchEvent({type:"planeremoved",data:q});for(const q of rt.detectedPlanes)if(!M.has(q))M.add(q),P.set(q,rt.lastChangedTime),n.dispatchEvent({type:"planeadded",data:q});else{const vt=P.get(q);q.lastChangedTime>vt&&(P.set(q,q.lastChangedTime),n.dispatchEvent({type:"planechanged",data:q}))}}x=null}const ut=new vm;ut.setAnimationLoop(Q),this.setAnimationLoop=function(j){K=j},this.dispose=function(){}}}function xw(i,t){function e(p,g){g.color.getRGB(p.fogColor.value,mm(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,w,T,S){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g)):g.isMeshStandardMaterial?(r(p,g),h(p,g),g.isMeshPhysicalMaterial&&d(p,g,S)):g.isMeshMatcapMaterial?(r(p,g),_(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(s(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?a(p,g,w,T):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map),g.alphaMap&&(p.alphaMap.value=g.alphaMap),g.bumpMap&&(p.bumpMap.value=g.bumpMap,p.bumpScale.value=g.bumpScale,g.side===Dn&&(p.bumpScale.value*=-1)),g.displacementMap&&(p.displacementMap.value=g.displacementMap,p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap),g.normalMap&&(p.normalMap.value=g.normalMap,p.normalScale.value.copy(g.normalScale),g.side===Dn&&p.normalScale.value.negate()),g.specularMap&&(p.specularMap.value=g.specularMap),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const w=t.get(g).envMap;if(w&&(p.envMap.value=w,p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap){p.lightMap.value=g.lightMap;const M=i.useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=g.lightMapIntensity*M}g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity);let T;g.map?T=g.map:g.specularMap?T=g.specularMap:g.displacementMap?T=g.displacementMap:g.normalMap?T=g.normalMap:g.bumpMap?T=g.bumpMap:g.roughnessMap?T=g.roughnessMap:g.metalnessMap?T=g.metalnessMap:g.alphaMap?T=g.alphaMap:g.emissiveMap?T=g.emissiveMap:g.clearcoatMap?T=g.clearcoatMap:g.clearcoatNormalMap?T=g.clearcoatNormalMap:g.clearcoatRoughnessMap?T=g.clearcoatRoughnessMap:g.iridescenceMap?T=g.iridescenceMap:g.iridescenceThicknessMap?T=g.iridescenceThicknessMap:g.specularIntensityMap?T=g.specularIntensityMap:g.specularColorMap?T=g.specularColorMap:g.transmissionMap?T=g.transmissionMap:g.thicknessMap?T=g.thicknessMap:g.sheenColorMap?T=g.sheenColorMap:g.sheenRoughnessMap&&(T=g.sheenRoughnessMap),T!==void 0&&(T.isWebGLRenderTarget&&(T=T.texture),T.matrixAutoUpdate===!0&&T.updateMatrix(),p.uvTransform.value.copy(T.matrix));let S;g.aoMap?S=g.aoMap:g.lightMap&&(S=g.lightMap),S!==void 0&&(S.isWebGLRenderTarget&&(S=S.texture),S.matrixAutoUpdate===!0&&S.updateMatrix(),p.uv2Transform.value.copy(S.matrix))}function s(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function a(p,g,w,T){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*w,p.scale.value=T*.5,g.map&&(p.map.value=g.map),g.alphaMap&&(p.alphaMap.value=g.alphaMap),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let S;g.map?S=g.map:g.alphaMap&&(S=g.alphaMap),S!==void 0&&(S.matrixAutoUpdate===!0&&S.updateMatrix(),p.uvTransform.value.copy(S.matrix))}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map),g.alphaMap&&(p.alphaMap.value=g.alphaMap),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let w;g.map?w=g.map:g.alphaMap&&(w=g.alphaMap),w!==void 0&&(w.matrixAutoUpdate===!0&&w.updateMatrix(),p.uvTransform.value.copy(w.matrix))}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function h(p,g){p.roughness.value=g.roughness,p.metalness.value=g.metalness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap),g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap),t.get(g).envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,w){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap)),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap),g.clearcoatNormalMap&&(p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),p.clearcoatNormalMap.value=g.clearcoatNormalMap,g.side===Dn&&p.clearcoatNormalScale.value.negate())),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap)),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap)}function _(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){p.referencePosition.value.copy(g.referencePosition),p.nearDistance.value=g.nearDistance,p.farDistance.value=g.farDistance}return{refreshFogUniforms:e,refreshMaterialUniforms:n}}function yw(i,t,e,n){let r={},s={},o=[];const a=e.isWebGL2?i.getParameter(35375):0;function l(T,S){const M=S.program;n.uniformBlockBinding(T,M)}function u(T,S){let M=r[T.id];M===void 0&&(x(T),M=f(T),r[T.id]=M,T.addEventListener("dispose",g));const P=S.program;n.updateUBOMapping(T,P);const F=t.render.frame;s[T.id]!==F&&(d(T),s[T.id]=F)}function f(T){const S=h();T.__bindingPointIndex=S;const M=i.createBuffer(),P=T.__size,F=T.usage;return i.bindBuffer(35345,M),i.bufferData(35345,P,F),i.bindBuffer(35345,null),i.bindBufferBase(35345,S,M),M}function h(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){const S=r[T.id],M=T.uniforms,P=T.__cache;i.bindBuffer(35345,S);for(let F=0,U=M.length;F<U;F++){const b=M[F];if(_(b,F,P)===!0){const C=b.__offset,A=Array.isArray(b.value)?b.value:[b.value];let k=0;for(let L=0;L<A.length;L++){const E=A[L],R=p(E);typeof E=="number"?(b.__data[0]=E,i.bufferSubData(35345,C+k,b.__data)):E.isMatrix3?(b.__data[0]=E.elements[0],b.__data[1]=E.elements[1],b.__data[2]=E.elements[2],b.__data[3]=E.elements[0],b.__data[4]=E.elements[3],b.__data[5]=E.elements[4],b.__data[6]=E.elements[5],b.__data[7]=E.elements[0],b.__data[8]=E.elements[6],b.__data[9]=E.elements[7],b.__data[10]=E.elements[8],b.__data[11]=E.elements[0]):(E.toArray(b.__data,k),k+=R.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(35345,C,b.__data)}}i.bindBuffer(35345,null)}function _(T,S,M){const P=T.value;if(M[S]===void 0){if(typeof P=="number")M[S]=P;else{const F=Array.isArray(P)?P:[P],U=[];for(let b=0;b<F.length;b++)U.push(F[b].clone());M[S]=U}return!0}else if(typeof P=="number"){if(M[S]!==P)return M[S]=P,!0}else{const F=Array.isArray(M[S])?M[S]:[M[S]],U=Array.isArray(P)?P:[P];for(let b=0;b<F.length;b++){const C=F[b];if(C.equals(U[b])===!1)return C.copy(U[b]),!0}}return!1}function x(T){const S=T.uniforms;let M=0;const P=16;let F=0;for(let U=0,b=S.length;U<b;U++){const C=S[U],A={boundary:0,storage:0},k=Array.isArray(C.value)?C.value:[C.value];for(let L=0,E=k.length;L<E;L++){const R=k[L],H=p(R);A.boundary+=H.boundary,A.storage+=H.storage}if(C.__data=new Float32Array(A.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=M,U>0){F=M%P;const L=P-F;F!==0&&L-A.boundary<0&&(M+=P-F,C.__offset=M)}M+=A.storage}return F=M%P,F>0&&(M+=P-F),T.__size=M,T.__cache={},this}function p(T){const S={boundary:0,storage:0};return typeof T=="number"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=48,S.storage=48):T.isMatrix4?(S.boundary=64,S.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),S}function g(T){const S=T.target;S.removeEventListener("dispose",g);const M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function w(){for(const T in r)i.deleteBuffer(r[T]);o=[],r={},s={}}return{bind:l,update:u,dispose:w}}function Mw(){const i=yo("canvas");return i.style.display="block",i}function bu(i={}){this.isWebGLRenderer=!0;const t=i.canvas!==void 0?i.canvas:Mw(),e=i.context!==void 0?i.context:null,n=i.depth!==void 0?i.depth:!0,r=i.stencil!==void 0?i.stencil:!0,s=i.antialias!==void 0?i.antialias:!1,o=i.premultipliedAlpha!==void 0?i.premultipliedAlpha:!0,a=i.preserveDrawingBuffer!==void 0?i.preserveDrawingBuffer:!1,l=i.powerPreference!==void 0?i.powerPreference:"default",u=i.failIfMajorPerformanceCaveat!==void 0?i.failIfMajorPerformanceCaveat:!1;let f;e!==null?f=e.getContextAttributes().alpha:f=i.alpha!==void 0?i.alpha:!1;let h=null,d=null;const _=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputEncoding=Nr,this.useLegacyLights=!0,this.toneMapping=Ai,this.toneMappingExposure=1;const p=this;let g=!1,w=0,T=0,S=null,M=-1,P=null;const F=new _e,U=new _e;let b=null,C=t.width,A=t.height,k=1,L=null,E=null;const R=new _e(0,0,C,A),H=new _e(0,0,C,A);let G=!1;const X=new yu;let W=!1,K=!1,Q=null;const ut=new we,j=new Z,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function lt(){return S===null?k:1}let q=e;function vt(I,J){for(let et=0;et<I.length;et++){const Y=I[et],ot=t.getContext(Y,J);if(ot!==null)return ot}return null}try{const I={alpha:!0,depth:n,stencil:r,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:a,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${gu}`),t.addEventListener("webglcontextlost",Dt,!1),t.addEventListener("webglcontextrestored",Pt,!1),t.addEventListener("webglcontextcreationerror",At,!1),q===null){const J=["webgl2","webgl","experimental-webgl"];if(p.isWebGL1Renderer===!0&&J.shift(),q=vt(J,I),q===null)throw vt(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}q.getShaderPrecisionFormat===void 0&&(q.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let xt,Mt,St,Rt,kt,Vt,It,te,ln,$e,Ne,de,se,vn,cn,z,D,st,dt,ht,_t,Ct,bt,at;function Ot(){xt=new RS(q),Mt=new ES(q,xt,i),xt.init(Mt),Ct=new pw(q,xt,Mt),St=new hw(q,xt,Mt),Rt=new FS,kt=new J1,Vt=new dw(q,xt,St,kt,Mt,Ct,Rt),It=new CS(p),te=new DS(p),ln=new Vy(q,Mt),bt=new wS(q,xt,ln,Mt),$e=new IS(q,ln,Rt,bt),Ne=new kS(q,$e,ln,Rt),dt=new US(q,Mt,Vt),z=new AS(kt),de=new K1(p,It,te,xt,Mt,bt,z),se=new xw(p,kt),vn=new tw,cn=new ow(xt,Mt),st=new SS(p,It,te,St,Ne,f,o),D=new fw(p,Ne,Mt),at=new yw(q,Rt,Mt,St),ht=new TS(q,xt,Rt,Mt),_t=new OS(q,xt,Rt,Mt),Rt.programs=de.programs,p.capabilities=Mt,p.extensions=xt,p.properties=kt,p.renderLists=vn,p.shadowMap=D,p.state=St,p.info=Rt}Ot();const Tt=new vw(p,q);this.xr=Tt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const I=xt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=xt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(I){I!==void 0&&(k=I,this.setSize(C,A,!1))},this.getSize=function(I){return I.set(C,A)},this.setSize=function(I,J,et=!0){if(Tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}C=I,A=J,t.width=Math.floor(I*k),t.height=Math.floor(J*k),et===!0&&(t.style.width=I+"px",t.style.height=J+"px"),this.setViewport(0,0,I,J)},this.getDrawingBufferSize=function(I){return I.set(C*k,A*k).floor()},this.setDrawingBufferSize=function(I,J,et){C=I,A=J,k=et,t.width=Math.floor(I*et),t.height=Math.floor(J*et),this.setViewport(0,0,I,J)},this.getCurrentViewport=function(I){return I.copy(F)},this.getViewport=function(I){return I.copy(R)},this.setViewport=function(I,J,et,Y){I.isVector4?R.set(I.x,I.y,I.z,I.w):R.set(I,J,et,Y),St.viewport(F.copy(R).multiplyScalar(k).floor())},this.getScissor=function(I){return I.copy(H)},this.setScissor=function(I,J,et,Y){I.isVector4?H.set(I.x,I.y,I.z,I.w):H.set(I,J,et,Y),St.scissor(U.copy(H).multiplyScalar(k).floor())},this.getScissorTest=function(){return G},this.setScissorTest=function(I){St.setScissorTest(G=I)},this.setOpaqueSort=function(I){L=I},this.setTransparentSort=function(I){E=I},this.getClearColor=function(I){return I.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor.apply(st,arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha.apply(st,arguments)},this.clear=function(I=!0,J=!0,et=!0){let Y=0;I&&(Y|=16384),J&&(Y|=256),et&&(Y|=1024),q.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Dt,!1),t.removeEventListener("webglcontextrestored",Pt,!1),t.removeEventListener("webglcontextcreationerror",At,!1),vn.dispose(),cn.dispose(),kt.dispose(),It.dispose(),te.dispose(),Ne.dispose(),bt.dispose(),at.dispose(),de.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",ft),Tt.removeEventListener("sessionend",yt),Q&&(Q.dispose(),Q=null),wt.stop()};function Dt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),g=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),g=!1;const I=Rt.autoReset,J=D.enabled,et=D.autoUpdate,Y=D.needsUpdate,ot=D.type;Ot(),Rt.autoReset=I,D.enabled=J,D.autoUpdate=et,D.needsUpdate=Y,D.type=ot}function At(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Kt(I){const J=I.target;J.removeEventListener("dispose",Kt),oe(J)}function oe(I){Te(I),kt.remove(I)}function Te(I){const J=kt.get(I).programs;J!==void 0&&(J.forEach(function(et){de.releaseProgram(et)}),I.isShaderMaterial&&de.releaseShaderCache(I))}this.renderBufferDirect=function(I,J,et,Y,ot,Lt){J===null&&(J=rt);const Ft=ot.isMesh&&ot.matrixWorld.determinant()<0,Bt=Ri(I,J,et,Y,ot);St.setMaterial(Y,Ft);let Gt=et.index,jt=1;Y.wireframe===!0&&(Gt=$e.getWireframeAttribute(et),jt=2);const Yt=et.drawRange,$t=et.attributes.position;let ge=Yt.start*jt,Xe=(Yt.start+Yt.count)*jt;Lt!==null&&(ge=Math.max(ge,Lt.start*jt),Xe=Math.min(Xe,(Lt.start+Lt.count)*jt)),Gt!==null?(ge=Math.max(ge,0),Xe=Math.min(Xe,Gt.count)):$t!=null&&(ge=Math.max(ge,0),Xe=Math.min(Xe,$t.count));const Ae=Xe-ge;if(Ae<0||Ae===1/0)return;bt.setup(ot,Y,Bt,et,Gt);let ze,ce=ht;if(Gt!==null&&(ze=ln.get(Gt),ce=_t,ce.setIndex(ze)),ot.isMesh)Y.wireframe===!0?(St.setLineWidth(Y.wireframeLinewidth*lt()),ce.setMode(1)):ce.setMode(4);else if(ot.isLine){let Xt=Y.linewidth;Xt===void 0&&(Xt=1),St.setLineWidth(Xt*lt()),ot.isLineSegments?ce.setMode(1):ot.isLineLoop?ce.setMode(2):ce.setMode(3)}else ot.isPoints?ce.setMode(0):ot.isSprite&&ce.setMode(4);if(ot.isInstancedMesh)ce.renderInstances(ge,Ae,ot.count);else if(et.isInstancedBufferGeometry){const Xt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,ar=Math.min(et.instanceCount,Xt);ce.renderInstances(ge,Ae,ar)}else ce.render(ge,Ae)},this.compile=function(I,J){function et(Y,ot,Lt){Y.transparent===!0&&Y.side===Ei&&Y.forceSinglePass===!1?(Y.side=Dn,Y.needsUpdate=!0,Ge(Y,ot,Lt),Y.side=er,Y.needsUpdate=!0,Ge(Y,ot,Lt),Y.side=Ei):Ge(Y,ot,Lt)}d=cn.get(I),d.init(),x.push(d),I.traverseVisible(function(Y){Y.isLight&&Y.layers.test(J.layers)&&(d.pushLight(Y),Y.castShadow&&d.pushShadow(Y))}),d.setupLights(p.useLegacyLights),I.traverse(function(Y){const ot=Y.material;if(ot)if(Array.isArray(ot))for(let Lt=0;Lt<ot.length;Lt++){const Ft=ot[Lt];et(Ft,I,Y)}else et(ot,I,Y)}),x.pop(),d=null};let $=null;function it(I){$&&$(I)}function ft(){wt.stop()}function yt(){wt.start()}const wt=new vm;wt.setAnimationLoop(it),typeof self<"u"&&wt.setContext(self),this.setAnimationLoop=function(I){$=I,Tt.setAnimationLoop(I),I===null?wt.stop():wt.start()},Tt.addEventListener("sessionstart",ft),Tt.addEventListener("sessionend",yt),this.render=function(I,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(g===!0)return;I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(J),J=Tt.getCamera()),I.isScene===!0&&I.onBeforeRender(p,I,J,S),d=cn.get(I,x.length),d.init(),x.push(d),ut.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),X.setFromProjectionMatrix(ut),K=this.localClippingEnabled,W=z.init(this.clippingPlanes,K),h=vn.get(I,_.length),h.init(),_.push(h),ne(I,J,0,p.sortObjects),h.finish(),p.sortObjects===!0&&h.sort(L,E),W===!0&&z.beginShadows();const et=d.state.shadowsArray;if(D.render(et,I,J),W===!0&&z.endShadows(),this.info.autoReset===!0&&this.info.reset(),st.render(h,I),d.setupLights(p.useLegacyLights),J.isArrayCamera){const Y=J.cameras;for(let ot=0,Lt=Y.length;ot<Lt;ot++){const Ft=Y[ot];ae(h,I,Ft,Ft.viewport)}}else ae(h,I,J);S!==null&&(Vt.updateMultisampleRenderTarget(S),Vt.updateRenderTargetMipmap(S)),I.isScene===!0&&I.onAfterRender(p,I,J),bt.resetDefaultState(),M=-1,P=null,x.pop(),x.length>0?d=x[x.length-1]:d=null,_.pop(),_.length>0?h=_[_.length-1]:h=null};function ne(I,J,et,Y){if(I.visible===!1)return;if(I.layers.test(J.layers)){if(I.isGroup)et=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(J);else if(I.isLight)d.pushLight(I),I.castShadow&&d.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||X.intersectsSprite(I)){Y&&j.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ut);const Ft=Ne.update(I),Bt=I.material;Bt.visible&&h.push(I,Ft,Bt,et,j.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(I.isSkinnedMesh&&I.skeleton.frame!==Rt.render.frame&&(I.skeleton.update(),I.skeleton.frame=Rt.render.frame),!I.frustumCulled||X.intersectsObject(I))){Y&&j.setFromMatrixPosition(I.matrixWorld).applyMatrix4(ut);const Ft=Ne.update(I),Bt=I.material;if(Array.isArray(Bt)){const Gt=Ft.groups;for(let jt=0,Yt=Gt.length;jt<Yt;jt++){const $t=Gt[jt],ge=Bt[$t.materialIndex];ge&&ge.visible&&h.push(I,Ft,ge,et,j.z,$t)}}else Bt.visible&&h.push(I,Ft,Bt,et,j.z,null)}}const Lt=I.children;for(let Ft=0,Bt=Lt.length;Ft<Bt;Ft++)ne(Lt[Ft],J,et,Y)}function ae(I,J,et,Y){const ot=I.opaque,Lt=I.transmissive,Ft=I.transparent;d.setupLightsView(et),W===!0&&z.setGlobalState(p.clippingPlanes,et),Lt.length>0&&Ie(ot,J,et),Y&&St.viewport(F.copy(Y)),ot.length>0&&xn(ot,J,et),Lt.length>0&&xn(Lt,J,et),Ft.length>0&&xn(Ft,J,et),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Ie(I,J,et){const Y=Mt.isWebGL2;Q===null&&(Q=new zr(1024,1024,{generateMipmaps:!0,type:xt.has("EXT_color_buffer_half_float")?vo:Fr,minFilter:_o,samples:Y&&s===!0?4:0}));const ot=p.getRenderTarget();p.setRenderTarget(Q),p.clear();const Lt=p.toneMapping;p.toneMapping=Ai,xn(I,J,et),p.toneMapping=Lt,Vt.updateMultisampleRenderTarget(Q),Vt.updateRenderTargetMipmap(Q),p.setRenderTarget(ot)}function xn(I,J,et){const Y=J.isScene===!0?J.overrideMaterial:null;for(let ot=0,Lt=I.length;ot<Lt;ot++){const Ft=I[ot],Bt=Ft.object,Gt=Ft.geometry,jt=Y===null?Ft.material:Y,Yt=Ft.group;Bt.layers.test(et.layers)&&le(Bt,J,et,Gt,jt,Yt)}}function le(I,J,et,Y,ot,Lt){I.onBeforeRender(p,J,et,Y,ot,Lt),I.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ot.onBeforeRender(p,J,et,Y,I,Lt),ot.transparent===!0&&ot.side===Ei&&ot.forceSinglePass===!1?(ot.side=Dn,ot.needsUpdate=!0,p.renderBufferDirect(et,J,Y,ot,I,Lt),ot.side=er,ot.needsUpdate=!0,p.renderBufferDirect(et,J,Y,ot,I,Lt),ot.side=Ei):p.renderBufferDirect(et,J,Y,ot,I,Lt),I.onAfterRender(p,J,et,Y,ot,Lt)}function Ge(I,J,et){J.isScene!==!0&&(J=rt);const Y=kt.get(I),ot=d.state.lights,Lt=d.state.shadowsArray,Ft=ot.state.version,Bt=de.getParameters(I,ot.state,Lt,J,et),Gt=de.getProgramCacheKey(Bt);let jt=Y.programs;Y.environment=I.isMeshStandardMaterial?J.environment:null,Y.fog=J.fog,Y.envMap=(I.isMeshStandardMaterial?te:It).get(I.envMap||Y.environment),jt===void 0&&(I.addEventListener("dispose",Kt),jt=new Map,Y.programs=jt);let Yt=jt.get(Gt);if(Yt!==void 0){if(Y.currentProgram===Yt&&Y.lightsStateVersion===Ft)return kn(I,Bt),Yt}else Bt.uniforms=de.getUniforms(I),I.onBuild(et,Bt,p),I.onBeforeCompile(Bt,p),Yt=de.acquireProgram(Bt,Gt),jt.set(Gt,Yt),Y.uniforms=Bt.uniforms;const $t=Y.uniforms;(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&($t.clippingPlanes=z.uniform),kn(I,Bt),Y.needsLights=Zn(I),Y.lightsStateVersion=Ft,Y.needsLights&&($t.ambientLightColor.value=ot.state.ambient,$t.lightProbe.value=ot.state.probe,$t.directionalLights.value=ot.state.directional,$t.directionalLightShadows.value=ot.state.directionalShadow,$t.spotLights.value=ot.state.spot,$t.spotLightShadows.value=ot.state.spotShadow,$t.rectAreaLights.value=ot.state.rectArea,$t.ltc_1.value=ot.state.rectAreaLTC1,$t.ltc_2.value=ot.state.rectAreaLTC2,$t.pointLights.value=ot.state.point,$t.pointLightShadows.value=ot.state.pointShadow,$t.hemisphereLights.value=ot.state.hemi,$t.directionalShadowMap.value=ot.state.directionalShadowMap,$t.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,$t.spotShadowMap.value=ot.state.spotShadowMap,$t.spotLightMatrix.value=ot.state.spotLightMatrix,$t.spotLightMap.value=ot.state.spotLightMap,$t.pointShadowMap.value=ot.state.pointShadowMap,$t.pointShadowMatrix.value=ot.state.pointShadowMatrix);const ge=Yt.getUniforms(),Xe=Ta.seqWithValue(ge.seq,$t);return Y.currentProgram=Yt,Y.uniformsList=Xe,Yt}function kn(I,J){const et=kt.get(I);et.outputEncoding=J.outputEncoding,et.instancing=J.instancing,et.skinning=J.skinning,et.morphTargets=J.morphTargets,et.morphNormals=J.morphNormals,et.morphColors=J.morphColors,et.morphTargetsCount=J.morphTargetsCount,et.numClippingPlanes=J.numClippingPlanes,et.numIntersection=J.numClipIntersection,et.vertexAlphas=J.vertexAlphas,et.vertexTangents=J.vertexTangents,et.toneMapping=J.toneMapping}function Ri(I,J,et,Y,ot){J.isScene!==!0&&(J=rt),Vt.resetTextureUnits();const Lt=J.fog,Ft=Y.isMeshStandardMaterial?J.environment:null,Bt=S===null?p.outputEncoding:S.isXRRenderTarget===!0?S.texture.encoding:Nr,Gt=(Y.isMeshStandardMaterial?te:It).get(Y.envMap||Ft),jt=Y.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,Yt=!!Y.normalMap&&!!et.attributes.tangent,$t=!!et.morphAttributes.position,ge=!!et.morphAttributes.normal,Xe=!!et.morphAttributes.color,Ae=Y.toneMapped?p.toneMapping:Ai,ze=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,ce=ze!==void 0?ze.length:0,Xt=kt.get(Y),ar=d.state.lights;if(W===!0&&(K===!0||I!==P)){const qe=I===P&&Y.id===M;z.setState(Y,I,qe)}let Ce=!1;Y.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==ar.state.version||Xt.outputEncoding!==Bt||ot.isInstancedMesh&&Xt.instancing===!1||!ot.isInstancedMesh&&Xt.instancing===!0||ot.isSkinnedMesh&&Xt.skinning===!1||!ot.isSkinnedMesh&&Xt.skinning===!0||Xt.envMap!==Gt||Y.fog===!0&&Xt.fog!==Lt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==z.numPlanes||Xt.numIntersection!==z.numIntersection)||Xt.vertexAlphas!==jt||Xt.vertexTangents!==Yt||Xt.morphTargets!==$t||Xt.morphNormals!==ge||Xt.morphColors!==Xe||Xt.toneMapping!==Ae||Mt.isWebGL2===!0&&Xt.morphTargetsCount!==ce)&&(Ce=!0):(Ce=!0,Xt.__version=Y.version);let Bn=Xt.currentProgram;Ce===!0&&(Bn=Ge(Y,J,ot));let yn=!1,Ii=!1,Oi=!1;const ue=Bn.getUniforms(),Gn=Xt.uniforms;if(St.useProgram(Bn.program)&&(yn=!0,Ii=!0,Oi=!0),Y.id!==M&&(M=Y.id,Ii=!0),yn||P!==I){if(ue.setValue(q,"projectionMatrix",I.projectionMatrix),Mt.logarithmicDepthBuffer&&ue.setValue(q,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),P!==I&&(P=I,Ii=!0,Oi=!0),Y.isShaderMaterial||Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshStandardMaterial||Y.envMap){const qe=ue.map.cameraPosition;qe!==void 0&&qe.setValue(q,j.setFromMatrixPosition(I.matrixWorld))}(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ue.setValue(q,"isOrthographic",I.isOrthographicCamera===!0),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial||Y.isShadowMaterial||ot.isSkinnedMesh)&&ue.setValue(q,"viewMatrix",I.matrixWorldInverse)}if(ot.isSkinnedMesh){ue.setOptional(q,ot,"bindMatrix"),ue.setOptional(q,ot,"bindMatrixInverse");const qe=ot.skeleton;qe&&(Mt.floatVertexTextures?(qe.boneTexture===null&&qe.computeBoneTexture(),ue.setValue(q,"boneTexture",qe.boneTexture,Vt),ue.setValue(q,"boneTextureSize",qe.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}const zs=et.morphAttributes;if((zs.position!==void 0||zs.normal!==void 0||zs.color!==void 0&&Mt.isWebGL2===!0)&&dt.update(ot,et,Bn),(Ii||Xt.receiveShadow!==ot.receiveShadow)&&(Xt.receiveShadow=ot.receiveShadow,ue.setValue(q,"receiveShadow",ot.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Gn.envMap.value=Gt,Gn.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),Ii&&(ue.setValue(q,"toneMappingExposure",p.toneMappingExposure),Xt.needsLights&&el(Gn,Oi),Lt&&Y.fog===!0&&se.refreshFogUniforms(Gn,Lt),se.refreshMaterialUniforms(Gn,Y,k,A,Q),Ta.upload(q,Xt.uniformsList,Gn,Vt)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ta.upload(q,Xt.uniformsList,Gn,Vt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ue.setValue(q,"center",ot.center),ue.setValue(q,"modelViewMatrix",ot.modelViewMatrix),ue.setValue(q,"normalMatrix",ot.normalMatrix),ue.setValue(q,"modelMatrix",ot.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const qe=Y.uniformsGroups;for(let lr=0,nl=qe.length;lr<nl;lr++)if(Mt.isWebGL2){const Uo=qe[lr];at.update(Uo,Bn),at.bind(Uo,Bn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Bn}function el(I,J){I.ambientLightColor.needsUpdate=J,I.lightProbe.needsUpdate=J,I.directionalLights.needsUpdate=J,I.directionalLightShadows.needsUpdate=J,I.pointLights.needsUpdate=J,I.pointLightShadows.needsUpdate=J,I.spotLights.needsUpdate=J,I.spotLightShadows.needsUpdate=J,I.rectAreaLights.needsUpdate=J,I.hemisphereLights.needsUpdate=J}function Zn(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(I,J,et){kt.get(I.texture).__webglTexture=J,kt.get(I.depthTexture).__webglTexture=et;const Y=kt.get(I);Y.__hasExternalTextures=!0,Y.__hasExternalTextures&&(Y.__autoAllocateDepthBuffer=et===void 0,Y.__autoAllocateDepthBuffer||xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(I,J){const et=kt.get(I);et.__webglFramebuffer=J,et.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(I,J=0,et=0){S=I,w=J,T=et;let Y=!0,ot=null,Lt=!1,Ft=!1;if(I){const Gt=kt.get(I);Gt.__useDefaultFramebuffer!==void 0?(St.bindFramebuffer(36160,null),Y=!1):Gt.__webglFramebuffer===void 0?Vt.setupRenderTarget(I):Gt.__hasExternalTextures&&Vt.rebindTextures(I,kt.get(I.texture).__webglTexture,kt.get(I.depthTexture).__webglTexture);const jt=I.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Ft=!0);const Yt=kt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(ot=Yt[J],Lt=!0):Mt.isWebGL2&&I.samples>0&&Vt.useMultisampledRTT(I)===!1?ot=kt.get(I).__webglMultisampledFramebuffer:ot=Yt,F.copy(I.viewport),U.copy(I.scissor),b=I.scissorTest}else F.copy(R).multiplyScalar(k).floor(),U.copy(H).multiplyScalar(k).floor(),b=G;if(St.bindFramebuffer(36160,ot)&&Mt.drawBuffers&&Y&&St.drawBuffers(I,ot),St.viewport(F),St.scissor(U),St.setScissorTest(b),Lt){const Gt=kt.get(I.texture);q.framebufferTexture2D(36160,36064,34069+J,Gt.__webglTexture,et)}else if(Ft){const Gt=kt.get(I.texture),jt=J||0;q.framebufferTextureLayer(36160,36064,Gt.__webglTexture,et||0,jt)}M=-1},this.readRenderTargetPixels=function(I,J,et,Y,ot,Lt,Ft){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=kt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ft!==void 0&&(Bt=Bt[Ft]),Bt){St.bindFramebuffer(36160,Bt);try{const Gt=I.texture,jt=Gt.format,Yt=Gt.type;if(jt!==ni&&Ct.convert(jt)!==q.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const $t=Yt===vo&&(xt.has("EXT_color_buffer_half_float")||Mt.isWebGL2&&xt.has("EXT_color_buffer_float"));if(Yt!==Fr&&Ct.convert(Yt)!==q.getParameter(35738)&&!(Yt===yr&&(Mt.isWebGL2||xt.has("OES_texture_float")||xt.has("WEBGL_color_buffer_float")))&&!$t){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=I.width-Y&&et>=0&&et<=I.height-ot&&q.readPixels(J,et,Y,ot,Ct.convert(jt),Ct.convert(Yt),Lt)}finally{const Gt=S!==null?kt.get(S).__webglFramebuffer:null;St.bindFramebuffer(36160,Gt)}}},this.copyFramebufferToTexture=function(I,J,et=0){const Y=Math.pow(2,-et),ot=Math.floor(J.image.width*Y),Lt=Math.floor(J.image.height*Y);Vt.setTexture2D(J,0),q.copyTexSubImage2D(3553,et,0,0,I.x,I.y,ot,Lt),St.unbindTexture()},this.copyTextureToTexture=function(I,J,et,Y=0){const ot=J.image.width,Lt=J.image.height,Ft=Ct.convert(et.format),Bt=Ct.convert(et.type);Vt.setTexture2D(et,0),q.pixelStorei(37440,et.flipY),q.pixelStorei(37441,et.premultiplyAlpha),q.pixelStorei(3317,et.unpackAlignment),J.isDataTexture?q.texSubImage2D(3553,Y,I.x,I.y,ot,Lt,Ft,Bt,J.image.data):J.isCompressedTexture?q.compressedTexSubImage2D(3553,Y,I.x,I.y,J.mipmaps[0].width,J.mipmaps[0].height,Ft,J.mipmaps[0].data):q.texSubImage2D(3553,Y,I.x,I.y,Ft,Bt,J.image),Y===0&&et.generateMipmaps&&q.generateMipmap(3553),St.unbindTexture()},this.copyTextureToTexture3D=function(I,J,et,Y,ot=0){if(p.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Lt=I.max.x-I.min.x+1,Ft=I.max.y-I.min.y+1,Bt=I.max.z-I.min.z+1,Gt=Ct.convert(Y.format),jt=Ct.convert(Y.type);let Yt;if(Y.isData3DTexture)Vt.setTexture3D(Y,0),Yt=32879;else if(Y.isDataArrayTexture)Vt.setTexture2DArray(Y,0),Yt=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}q.pixelStorei(37440,Y.flipY),q.pixelStorei(37441,Y.premultiplyAlpha),q.pixelStorei(3317,Y.unpackAlignment);const $t=q.getParameter(3314),ge=q.getParameter(32878),Xe=q.getParameter(3316),Ae=q.getParameter(3315),ze=q.getParameter(32877),ce=et.isCompressedTexture?et.mipmaps[0]:et.image;q.pixelStorei(3314,ce.width),q.pixelStorei(32878,ce.height),q.pixelStorei(3316,I.min.x),q.pixelStorei(3315,I.min.y),q.pixelStorei(32877,I.min.z),et.isDataTexture||et.isData3DTexture?q.texSubImage3D(Yt,ot,J.x,J.y,J.z,Lt,Ft,Bt,Gt,jt,ce.data):et.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),q.compressedTexSubImage3D(Yt,ot,J.x,J.y,J.z,Lt,Ft,Bt,Gt,ce.data)):q.texSubImage3D(Yt,ot,J.x,J.y,J.z,Lt,Ft,Bt,Gt,jt,ce),q.pixelStorei(3314,$t),q.pixelStorei(32878,ge),q.pixelStorei(3316,Xe),q.pixelStorei(3315,Ae),q.pixelStorei(32877,ze),ot===0&&Y.generateMipmaps&&q.generateMipmap(Yt),St.unbindTexture()},this.initTexture=function(I){I.isCubeTexture?Vt.setTextureCube(I,0):I.isData3DTexture?Vt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Vt.setTexture2DArray(I,0):Vt.setTexture2D(I,0),St.unbindTexture()},this.resetState=function(){w=0,T=0,S=null,St.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}Object.defineProperties(bu.prototype,{physicallyCorrectLights:{get:function(){return console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),!this.useLegacyLights},set:function(i){console.warn("THREE.WebGLRenderer: the property .physicallyCorrectLights has been removed. Set renderer.useLegacyLights instead."),this.useLegacyLights=!i}}});class bw extends bu{}bw.prototype.isWebGL1Renderer=!0;class Su{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ee(t),this.density=e}clone(){return new Su(this.color,this.density)}toJSON(){return{type:"FogExp2",color:this.color.getHex(),density:this.density}}}class Sw extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}get autoUpdate(){return console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate}set autoUpdate(t){console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate=t}}class Ld extends si{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Dd=new we,Rd=new we,va=[],ww=new we,Ks=new ii;class Tw extends ii{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ld(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.frustumCulled=!1;for(let r=0;r<n;r++)this.setMatrixAt(r,ww)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){const n=this.matrixWorld,r=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0)for(let s=0;s<r;s++){this.getMatrixAt(s,Dd),Rd.multiplyMatrices(n,Dd),Ks.matrixWorld=Rd,Ks.raycast(t,va);for(let o=0,a=va.length;o<a;o++){const l=va[o];l.instanceId=s,l.object=this,e.push(l)}va.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ld(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class Ew extends an{constructor(t,e,n,r,s,o,a,l,u){super(t,e,n,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wu extends Di{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],o=[];a(r),u(n),f(),this.setAttribute("position",new Rn(s,3)),this.setAttribute("normal",new Rn(s.slice(),3)),this.setAttribute("uv",new Rn(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(T){const S=new Z,M=new Z,P=new Z;for(let F=0;F<e.length;F+=3)_(e[F+0],S),_(e[F+1],M),_(e[F+2],P),l(S,M,P,T)}function l(T,S,M,P){const F=P+1,U=[];for(let b=0;b<=F;b++){U[b]=[];const C=T.clone().lerp(M,b/F),A=S.clone().lerp(M,b/F),k=F-b;for(let L=0;L<=k;L++)L===0&&b===F?U[b][L]=C:U[b][L]=C.clone().lerp(A,L/k)}for(let b=0;b<F;b++)for(let C=0;C<2*(F-b)-1;C++){const A=Math.floor(C/2);C%2===0?(d(U[b][A+1]),d(U[b+1][A]),d(U[b][A])):(d(U[b][A+1]),d(U[b+1][A+1]),d(U[b+1][A]))}}function u(T){const S=new Z;for(let M=0;M<s.length;M+=3)S.x=s[M+0],S.y=s[M+1],S.z=s[M+2],S.normalize().multiplyScalar(T),s[M+0]=S.x,s[M+1]=S.y,s[M+2]=S.z}function f(){const T=new Z;for(let S=0;S<s.length;S+=3){T.x=s[S+0],T.y=s[S+1],T.z=s[S+2];const M=g(T)/2/Math.PI+.5,P=w(T)/Math.PI+.5;o.push(M,1-P)}x(),h()}function h(){for(let T=0;T<o.length;T+=6){const S=o[T+0],M=o[T+2],P=o[T+4],F=Math.max(S,M,P),U=Math.min(S,M,P);F>.9&&U<.1&&(S<.2&&(o[T+0]+=1),M<.2&&(o[T+2]+=1),P<.2&&(o[T+4]+=1))}}function d(T){s.push(T.x,T.y,T.z)}function _(T,S){const M=T*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function x(){const T=new Z,S=new Z,M=new Z,P=new Z,F=new Jt,U=new Jt,b=new Jt;for(let C=0,A=0;C<s.length;C+=9,A+=6){T.set(s[C+0],s[C+1],s[C+2]),S.set(s[C+3],s[C+4],s[C+5]),M.set(s[C+6],s[C+7],s[C+8]),F.set(o[A+0],o[A+1]),U.set(o[A+2],o[A+3]),b.set(o[A+4],o[A+5]),P.copy(T).add(S).add(M).divideScalar(3);const k=g(P);p(F,A+0,T,k),p(U,A+2,S,k),p(b,A+4,M,k)}}function p(T,S,M,P){P<0&&T.x===1&&(o[S]=T.x-1),M.x===0&&M.z===0&&(o[S]=P/2/Math.PI+.5)}function g(T){return Math.atan2(T.z,-T.x)}function w(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wu(t.vertices,t.indices,t.radius,t.details)}}class Tu extends Di{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let u=0;const f=[],h=new Z,d=new Z,_=[],x=[],p=[],g=[];for(let w=0;w<=n;w++){const T=[],S=w/n;let M=0;w==0&&o==0?M=.5/e:w==n&&l==Math.PI&&(M=-.5/e);for(let P=0;P<=e;P++){const F=P/e;h.x=-t*Math.cos(r+F*s)*Math.sin(o+S*a),h.y=t*Math.cos(o+S*a),h.z=t*Math.sin(r+F*s)*Math.sin(o+S*a),x.push(h.x,h.y,h.z),d.copy(h).normalize(),p.push(d.x,d.y,d.z),g.push(F+M,1-S),T.push(u++)}f.push(T)}for(let w=0;w<n;w++)for(let T=0;T<e;T++){const S=f[w][T+1],M=f[w][T],P=f[w+1][T],F=f[w+1][T+1];(w!==0||o>0)&&_.push(S,M,F),(w!==n-1||l<Math.PI)&&_.push(M,P,F)}this.setIndex(_),this.setAttribute("position",new Rn(x,3)),this.setAttribute("normal",new Rn(p,3)),this.setAttribute("uv",new Rn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tu(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Eu extends wu{constructor(t=1,e=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],r=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,r,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Eu(t.radius,t.detail)}}class Aw extends No{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sm,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const Id={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Cw{constructor(t,e,n){const r=this;let s=!1,o=0,a=0,l;const u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){a++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,a),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return u.push(f,h),this},this.removeHandler=function(f){const h=u.indexOf(f);return h!==-1&&u.splice(h,2),this},this.getHandler=function(f){for(let h=0,d=u.length;h<d;h+=2){const _=u[h],x=u[h+1];if(_.global&&(_.lastIndex=0),_.test(f))return x}return null}}}const Pw=new Cw;class wm{constructor(t){this.manager=t!==void 0?t:Pw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}class Lw extends wm{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=Id.get(t);if(o!==void 0)return s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o;const a=yo("img");function l(){f(),Id.add(t,this),e&&e(this),s.manager.itemEnd(t)}function u(h){f(),r&&r(h),s.manager.itemError(t),s.manager.itemEnd(t)}function f(){a.removeEventListener("load",l,!1),a.removeEventListener("error",u,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(t),a.src=t,a}}class Dw extends wm{constructor(t){super(t)}load(t,e,n,r){const s=new an,o=new Lw(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}}class Au extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}const Zl=new we,Od=new Z,Fd=new Z;class Tm{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yu,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Od.setFromMatrixPosition(t.matrixWorld),e.position.copy(Od),Fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fd),e.updateMatrixWorld(),Zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Nd=new we,Js=new Z,Kl=new Z;class Rw extends Tm{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Jt(4,2),this._viewportCount=6,this._viewports=[new _e(2,1,1,1),new _e(0,1,1,1),new _e(3,1,1,1),new _e(1,1,1,1),new _e(3,0,1,1),new _e(1,0,1,1)],this._cubeDirections=[new Z(1,0,0),new Z(-1,0,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,1,0),new Z(0,-1,0)],this._cubeUps=[new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,0,1),new Z(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Js.setFromMatrixPosition(t.matrixWorld),n.position.copy(Js),Kl.copy(n.position),Kl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Kl),n.updateMatrixWorld(),r.makeTranslation(-Js.x,-Js.y,-Js.z),Nd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nd)}}class Iw extends Au{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Rw}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ow extends Tm{constructor(){super(new xm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Fw extends Au{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new Ow}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Nw extends Au{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class zw{constructor(t,e,n=0,r=1/0){this.ray=new fm(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new vu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Ic(t,this,n,e),n.sort(zd),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)Ic(t[r],this,n,e);return n.sort(zd),n}}function zd(i,t){return i.distance-t.distance}function Ic(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){const r=i.children;for(let s=0,o=r.length;s<o;s++)Ic(r[s],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gu);function Mi(i){if(i===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return i}function Em(i,t){i.prototype=Object.create(t.prototype),i.prototype.constructor=i,i.__proto__=t}/*!
 * GSAP 3.14.1
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var In={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},ws={duration:.5,overwrite:!1,delay:0},Cu,je,ve,$n=1e8,re=1/$n,Oc=Math.PI*2,Uw=Oc/4,kw=0,Am=Math.sqrt,Bw=Math.cos,Gw=Math.sin,Be=function(t){return typeof t=="string"},Ee=function(t){return typeof t=="function"},Pi=function(t){return typeof t=="number"},Pu=function(t){return typeof t>"u"},mi=function(t){return typeof t=="object"},dn=function(t){return t!==!1},Lu=function(){return typeof window<"u"},xa=function(t){return Ee(t)||Be(t)},Cm=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Je=Array.isArray,Hw=/random\([^)]+\)/g,Ww=/,\s*/g,Ud=/(?:-?\.?\d|\.)+/gi,Pm=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,cs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Jl=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Lm=/[+-]=-?[.\d]+/,Vw=/[^,'"\[\]\s]+/gi,jw=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,be,ci,Fc,Du,Nn={},Ga={},Dm,Rm=function(t){return(Ga=Ts(t,Nn))&&_n},Ru=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},bo=function(t,e){return!e&&console.warn(t)},Im=function(t,e){return t&&(Nn[t]=e)&&Ga&&(Ga[t]=e)||Nn},So=function(){return 0},$w={suppressEvents:!0,isStart:!0,kill:!1},Ea={suppressEvents:!0,kill:!1},Xw={suppressEvents:!0},Iu={},Yi=[],Nc={},Om,wn={},Ql={},kd=30,Aa=[],Ou="",Fu=function(t){var e=t[0],n,r;if(mi(e)||Ee(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(r=Aa.length;r--&&!Aa[r].targetTest(e););n=Aa[r]}for(r=t.length;r--;)t[r]&&(t[r]._gsap||(t[r]._gsap=new rg(t[r],n)))||t.splice(r,1);return t},Er=function(t){return t._gsap||Fu(Xn(t))[0]._gsap},Fm=function(t,e,n){return(n=t[e])&&Ee(n)?t[e]():Pu(n)&&t.getAttribute&&t.getAttribute(e)||n},pn=function(t,e){return(t=t.split(",")).forEach(e)||t},Pe=function(t){return Math.round(t*1e5)/1e5||0},Me=function(t){return Math.round(t*1e7)/1e7||0},gs=function(t,e){var n=e.charAt(0),r=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+r:n==="-"?t-r:n==="*"?t*r:t/r},qw=function(t,e){for(var n=e.length,r=0;t.indexOf(e[r])<0&&++r<n;);return r<n},Ha=function(){var t=Yi.length,e=Yi.slice(0),n,r;for(Nc={},Yi.length=0,n=0;n<t;n++)r=e[n],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Nu=function(t){return!!(t._initted||t._startAt||t.add)},Nm=function(t,e,n,r){Yi.length&&!je&&Ha(),t.render(e,n,r||!!(je&&e<0&&Nu(t))),Yi.length&&!je&&Ha()},zm=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(Vw).length<2?e:Be(t)?t.trim():t},Um=function(t){return t},zn=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Yw=function(t){return function(e,n){for(var r in n)r in e||r==="duration"&&t||r==="ease"||(e[r]=n[r])}},Ts=function(t,e){for(var n in e)t[n]=e[n];return t},Bd=function i(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=mi(e[n])?i(t[n]||(t[n]={}),e[n]):e[n]);return t},Wa=function(t,e){var n={},r;for(r in t)r in e||(n[r]=t[r]);return n},ao=function(t){var e=t.parent||be,n=t.keyframes?Yw(Je(t.keyframes)):zn;if(dn(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},Zw=function(t,e){for(var n=t.length,r=n===e.length;r&&n--&&t[n]===e[n];);return n<0},km=function(t,e,n,r,s){n===void 0&&(n="_first"),r===void 0&&(r="_last");var o=t[r],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[r]=e,e._prev=o,e.parent=e._dp=t,e},Ja=function(t,e,n,r){n===void 0&&(n="_first"),r===void 0&&(r="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[r]===e&&(t[r]=s),e._next=e._prev=e.parent=null},nr=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Ar=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},Kw=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},zc=function(t,e,n,r){return t._startAt&&(je?t._startAt.revert(Ea):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,r))},Jw=function i(t){return!t||t._ts&&i(t.parent)},Gd=function(t){return t._repeat?Es(t._tTime,t=t.duration()+t._rDelay)*t:0},Es=function(t,e){var n=Math.floor(t=Me(t/e));return t&&n===t?n-1:n},Va=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Qa=function(t){return t._end=Me(t._start+(t._tDur/Math.abs(t._ts||t._rts||re)||0))},tl=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=Me(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Qa(t),n._dirty||Ar(n,t)),t},Bm=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=Va(t.rawTime(),e),(!e._dur||zo(0,e.totalDuration(),n)-e._tTime>re)&&e.render(n,!0)),Ar(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-re}},fi=function(t,e,n,r){return e.parent&&nr(e),e._start=Me((Pi(n)?n:n||t!==be?Vn(t,n,e):t._time)+e._delay),e._end=Me(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),km(t,e,"_first","_last",t._sort?"_start":0),Uc(e)||(t._recent=e),r||Bm(t,e),t._ts<0&&tl(t,t._tTime),t},Gm=function(t,e){return(Nn.ScrollTrigger||Ru("scrollTrigger",e))&&Nn.ScrollTrigger.create(e,t)},Hm=function(t,e,n,r,s){if(Uu(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!je&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Om!==Cn.frame)return Yi.push(t),t._lazy=[s,r],1},Qw=function i(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||i(e))},Uc=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},tT=function(t,e,n,r){var s=t.ratio,o=e<0||!e&&(!t._start&&Qw(t)&&!(!t._initted&&Uc(t))||(t._ts<0||t._dp._ts<0)&&!Uc(t))?0:1,a=t._rDelay,l=0,u,f,h;if(a&&t._repeat&&(l=zo(0,t._tDur,e),f=Es(l,a),t._yoyo&&f&1&&(o=1-o),f!==Es(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||je||r||t._zTime===re||!e&&t._zTime){if(!t._initted&&Hm(t,e,r,n,l))return;for(h=t._zTime,t._zTime=e||(n?re:0),n||(n=e&&!h),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,u=t._pt;u;)u.r(o,u.d),u=u._next;e<0&&zc(t,e,n,!0),t._onUpdate&&!n&&Pn(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&Pn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&nr(t,1),!n&&!je&&(Pn(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},eT=function(t,e,n){var r;if(n>e)for(r=t._first;r&&r._start<=n;){if(r.data==="isPause"&&r._start>e)return r;r=r._next}else for(r=t._last;r&&r._start>=n;){if(r.data==="isPause"&&r._start<e)return r;r=r._prev}},As=function(t,e,n,r){var s=t._repeat,o=Me(e)||0,a=t._tTime/t._tDur;return a&&!r&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:Me(o*(s+1)+t._rDelay*s):o,a>0&&!r&&tl(t,t._tTime=t._tDur*a),t.parent&&Qa(t),n||Ar(t.parent,t),t},Hd=function(t){return t instanceof rn?Ar(t):As(t,t._dur)},nT={_start:0,endTime:So,totalDuration:So},Vn=function i(t,e,n){var r=t.labels,s=t._recent||nT,o=t.duration()>=$n?s.endTime(!1):t._dur,a,l,u;return Be(e)&&(isNaN(e)||e in r)?(l=e.charAt(0),u=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(u?(a<0?s:n).totalDuration()/100:1)):a<0?(e in r||(r[e]=o),r[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),u&&n&&(l=l/100*(Je(n)?n[0]:n).totalDuration()),a>1?i(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},lo=function(t,e,n){var r=Pi(e[1]),s=(r?2:1)+(t<2?0:1),o=e[s],a,l;if(r&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=dn(l.vars.inherit)&&l.parent;o.immediateRender=dn(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new Re(e[0],o,e[s+1])},or=function(t,e){return t||t===0?e(t):e},zo=function(t,e,n){return n<t?t:n>e?e:n},Ke=function(t,e){return!Be(t)||!(e=jw.exec(t))?"":e[1]},iT=function(t,e,n){return or(n,function(r){return zo(t,e,r)})},kc=[].slice,Wm=function(t,e){return t&&mi(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&mi(t[0]))&&!t.nodeType&&t!==ci},rT=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(r){var s;return Be(r)&&!e||Wm(r,1)?(s=n).push.apply(s,Xn(r)):n.push(r)})||n},Xn=function(t,e,n){return ve&&!e&&ve.selector?ve.selector(t):Be(t)&&!n&&(Fc||!Cs())?kc.call((e||Du).querySelectorAll(t),0):Je(t)?rT(t,n):Wm(t)?kc.call(t,0):t?[t]:[]},Bc=function(t){return t=Xn(t)[0]||bo("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Xn(e,n.querySelectorAll?n:n===t?bo("Invalid scope")||Du.createElement("div"):t)}},Vm=function(t){return t.sort(function(){return .5-Math.random()})},jm=function(t){if(Ee(t))return t;var e=mi(t)?t:{each:t},n=Cr(e.ease),r=e.from||0,s=parseFloat(e.base)||0,o={},a=r>0&&r<1,l=isNaN(r)||a,u=e.axis,f=r,h=r;return Be(r)?f=h={center:.5,edges:.5,end:1}[r]||0:!a&&l&&(f=r[0],h=r[1]),function(d,_,x){var p=(x||e).length,g=o[p],w,T,S,M,P,F,U,b,C;if(!g){if(C=e.grid==="auto"?0:(e.grid||[1,$n])[1],!C){for(U=-$n;U<(U=x[C++].getBoundingClientRect().left)&&C<p;);C<p&&C--}for(g=o[p]=[],w=l?Math.min(C,p)*f-.5:r%C,T=C===$n?0:l?p*h/C-.5:r/C|0,U=0,b=$n,F=0;F<p;F++)S=F%C-w,M=T-(F/C|0),g[F]=P=u?Math.abs(u==="y"?M:S):Am(S*S+M*M),P>U&&(U=P),P<b&&(b=P);r==="random"&&Vm(g),g.max=U-b,g.min=b,g.v=p=(parseFloat(e.amount)||parseFloat(e.each)*(C>p?p-1:u?u==="y"?p/C:C:Math.max(C,p/C))||0)*(r==="edges"?-1:1),g.b=p<0?s-p:s,g.u=Ke(e.amount||e.each)||0,n=n&&p<0?eg(n):n}return p=(g[d]-g.min)/g.max||0,Me(g.b+(n?n(p):p)*g.v)+g.u}},Gc=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var r=Me(Math.round(parseFloat(n)/t)*t*e);return(r-r%1)/e+(Pi(n)?0:Ke(n))}},$m=function(t,e){var n=Je(t),r,s;return!n&&mi(t)&&(r=n=t.radius||$n,t.values?(t=Xn(t.values),(s=!Pi(t[0]))&&(r*=r)):t=Gc(t.increment)),or(e,n?Ee(t)?function(o){return s=t(o),Math.abs(s-o)<=r?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),u=$n,f=0,h=t.length,d,_;h--;)s?(d=t[h].x-a,_=t[h].y-l,d=d*d+_*_):d=Math.abs(t[h]-a),d<u&&(u=d,f=h);return f=!r||u<=r?t[f]:o,s||f===o||Pi(o)?f:f+Ke(o)}:Gc(t))},Xm=function(t,e,n,r){return or(Je(t)?!e:n===!0?!!(n=0):!r,function(){return Je(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(r=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*r)/r})},sT=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(r){return e.reduce(function(s,o){return o(s)},r)}},oT=function(t,e){return function(n){return t(parseFloat(n))+(e||Ke(n))}},aT=function(t,e,n){return Ym(t,e,0,1,n)},qm=function(t,e,n){return or(n,function(r){return t[~~e(r)]})},lT=function i(t,e,n){var r=e-t;return Je(t)?qm(t,i(0,t.length),e):or(n,function(s){return(r+(s-t)%r)%r+t})},cT=function i(t,e,n){var r=e-t,s=r*2;return Je(t)?qm(t,i(0,t.length-1),e):or(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>r?s-o:o)})},wo=function(t){return t.replace(Hw,function(e){var n=e.indexOf("[")+1,r=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(Ww);return Xm(n?r:+r[0],n?0:+r[1],+r[2]||1e-5)})},Ym=function(t,e,n,r,s){var o=e-t,a=r-n;return or(s,function(l){return n+((l-t)/o*a||0)})},uT=function i(t,e,n,r){var s=isNaN(t+e)?0:function(_){return(1-_)*t+_*e};if(!s){var o=Be(t),a={},l,u,f,h,d;if(n===!0&&(r=1)&&(n=null),o)t={p:t},e={p:e};else if(Je(t)&&!Je(e)){for(f=[],h=t.length,d=h-2,u=1;u<h;u++)f.push(i(t[u-1],t[u]));h--,s=function(x){x*=h;var p=Math.min(d,~~x);return f[p](x-p)},n=e}else r||(t=Ts(Je(t)?[]:{},t));if(!f){for(l in e)zu.call(a,t,l,"get",e[l]);s=function(x){return Gu(x,a)||(o?t.p:t)}}}return or(n,s)},Wd=function(t,e,n){var r=t.labels,s=$n,o,a,l;for(o in r)a=r[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},Pn=function(t,e,n){var r=t.vars,s=r[e],o=ve,a=t._ctx,l,u,f;if(s)return l=r[e+"Params"],u=r.callbackScope||t,n&&Yi.length&&Ha(),a&&(ve=a),f=l?s.apply(u,l):s.call(u),ve=o,f},io=function(t){return nr(t),t.scrollTrigger&&t.scrollTrigger.kill(!!je),t.progress()<1&&Pn(t,"onInterrupt"),t},us,Zm=[],Km=function(t){if(t)if(t=!t.name&&t.default||t,Lu()||t.headless){var e=t.name,n=Ee(t),r=e&&!n&&t.init?function(){this._props=[]}:t,s={init:So,render:Gu,add:zu,kill:ET,modifier:TT,rawVars:0},o={targetTest:0,get:0,getSetter:Bu,aliases:{},register:0};if(Cs(),t!==r){if(wn[e])return;zn(r,zn(Wa(t,s),o)),Ts(r.prototype,Ts(s,Wa(t,o))),wn[r.prop=e]=r,t.targetTest&&(Aa.push(r),Iu[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Im(e,r),t.register&&t.register(_n,r,mn)}else Zm.push(t)},ie=255,ro={aqua:[0,ie,ie],lime:[0,ie,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,ie],navy:[0,0,128],white:[ie,ie,ie],olive:[128,128,0],yellow:[ie,ie,0],orange:[ie,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[ie,0,0],pink:[ie,192,203],cyan:[0,ie,ie],transparent:[ie,ie,ie,0]},tc=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*ie+.5|0},Jm=function(t,e,n){var r=t?Pi(t)?[t>>16,t>>8&ie,t&ie]:0:ro.black,s,o,a,l,u,f,h,d,_,x;if(!r){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),ro[t])r=ro[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return r=parseInt(t.substr(1,6),16),[r>>16,r>>8&ie,r&ie,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),r=[t>>16,t>>8&ie,t&ie]}else if(t.substr(0,3)==="hsl"){if(r=x=t.match(Ud),!e)l=+r[0]%360/360,u=+r[1]/100,f=+r[2]/100,o=f<=.5?f*(u+1):f+u-f*u,s=f*2-o,r.length>3&&(r[3]*=1),r[0]=tc(l+1/3,s,o),r[1]=tc(l,s,o),r[2]=tc(l-1/3,s,o);else if(~t.indexOf("="))return r=t.match(Pm),n&&r.length<4&&(r[3]=1),r}else r=t.match(Ud)||ro.transparent;r=r.map(Number)}return e&&!x&&(s=r[0]/ie,o=r[1]/ie,a=r[2]/ie,h=Math.max(s,o,a),d=Math.min(s,o,a),f=(h+d)/2,h===d?l=u=0:(_=h-d,u=f>.5?_/(2-h-d):_/(h+d),l=h===s?(o-a)/_+(o<a?6:0):h===o?(a-s)/_+2:(s-o)/_+4,l*=60),r[0]=~~(l+.5),r[1]=~~(u*100+.5),r[2]=~~(f*100+.5)),n&&r.length<4&&(r[3]=1),r},Qm=function(t){var e=[],n=[],r=-1;return t.split(Zi).forEach(function(s){var o=s.match(cs)||[];e.push.apply(e,o),n.push(r+=o.length+1)}),e.c=n,e},Vd=function(t,e,n){var r="",s=(t+r).match(Zi),o=e?"hsla(":"rgba(",a=0,l,u,f,h;if(!s)return t;if(s=s.map(function(d){return(d=Jm(d,e,1))&&o+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(f=Qm(t),l=n.c,l.join(r)!==f.c.join(r)))for(u=t.replace(Zi,"1").split(cs),h=u.length-1;a<h;a++)r+=u[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(f.length?f:s.length?s:n).shift());if(!u)for(u=t.split(Zi),h=u.length-1;a<h;a++)r+=u[a]+s[a];return r+u[h]},Zi=function(){var i="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in ro)i+="|"+t+"\\b";return new RegExp(i+")","gi")}(),fT=/hsl[a]?\(/,tg=function(t){var e=t.join(" "),n;if(Zi.lastIndex=0,Zi.test(e))return n=fT.test(e),t[1]=Vd(t[1],n),t[0]=Vd(t[0],n,Qm(t[1])),!0},To,Cn=function(){var i=Date.now,t=500,e=33,n=i(),r=n,s=1e3/240,o=s,a=[],l,u,f,h,d,_,x=function p(g){var w=i()-r,T=g===!0,S,M,P,F;if((w>t||w<0)&&(n+=w-e),r+=w,P=r-n,S=P-o,(S>0||T)&&(F=++h.frame,d=P-h.time*1e3,h.time=P=P/1e3,o+=S+(S>=s?4:s-S),M=1),T||(l=u(p)),M)for(_=0;_<a.length;_++)a[_](P,d,F,g)};return h={time:0,frame:0,tick:function(){x(!0)},deltaRatio:function(g){return d/(1e3/(g||60))},wake:function(){Dm&&(!Fc&&Lu()&&(ci=Fc=window,Du=ci.document||{},Nn.gsap=_n,(ci.gsapVersions||(ci.gsapVersions=[])).push(_n.version),Rm(Ga||ci.GreenSockGlobals||!ci.gsap&&ci||{}),Zm.forEach(Km)),f=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),u=f||function(g){return setTimeout(g,o-h.time*1e3+1|0)},To=1,x(2))},sleep:function(){(f?cancelAnimationFrame:clearTimeout)(l),To=0,u=So},lagSmoothing:function(g,w){t=g||1/0,e=Math.min(w||33,t)},fps:function(g){s=1e3/(g||240),o=h.time*1e3+s},add:function(g,w,T){var S=w?function(M,P,F,U){g(M,P,F,U),h.remove(S)}:g;return h.remove(g),a[T?"unshift":"push"](S),Cs(),S},remove:function(g,w){~(w=a.indexOf(g))&&a.splice(w,1)&&_>=w&&_--},_listeners:a},h}(),Cs=function(){return!To&&Cn.wake()},Zt={},hT=/^[\d.\-M][\d.\-,\s]/,dT=/["']/g,pT=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),r=n[0],s=1,o=n.length,a,l,u;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,u=l.substr(0,a),e[r]=isNaN(u)?u.replace(dT,"").trim():+u,r=l.substr(a+1).trim();return e},mT=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),r=t.indexOf("(",e);return t.substring(e,~r&&r<n?t.indexOf(")",n+1):n)},gT=function(t){var e=(t+"").split("("),n=Zt[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[pT(e[1])]:mT(t).split(",").map(zm)):Zt._CE&&hT.test(t)?Zt._CE("",t):n},eg=function(t){return function(e){return 1-t(1-e)}},ng=function i(t,e){for(var n=t._first,r;n;)n instanceof rn?i(n,e):n.vars.yoyoEase&&(!n._yoyo||!n._repeat)&&n._yoyo!==e&&(n.timeline?i(n.timeline,e):(r=n._ease,n._ease=n._yEase,n._yEase=r,n._yoyo=e)),n=n._next},Cr=function(t,e){return t&&(Ee(t)?t:Zt[t]||gT(t))||e},Br=function(t,e,n,r){n===void 0&&(n=function(l){return 1-e(1-l)}),r===void 0&&(r=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:r},o;return pn(t,function(a){Zt[a]=Nn[a]=s,Zt[o=a.toLowerCase()]=n;for(var l in s)Zt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Zt[a+"."+l]=s[l]}),s},ig=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},ec=function i(t,e,n){var r=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/Oc*(Math.asin(1/r)||0),a=function(f){return f===1?1:r*Math.pow(2,-10*f)*Gw((f-o)*s)+1},l=t==="out"?a:t==="in"?function(u){return 1-a(1-u)}:ig(a);return s=Oc/s,l.config=function(u,f){return i(t,u,f)},l},nc=function i(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},r=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:ig(n);return r.config=function(s){return i(t,s)},r};pn("Linear,Quad,Cubic,Quart,Quint,Strong",function(i,t){var e=t<5?t+1:t;Br(i+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});Zt.Linear.easeNone=Zt.none=Zt.Linear.easeIn;Br("Elastic",ec("in"),ec("out"),ec());(function(i,t){var e=1/t,n=2*e,r=2.5*e,s=function(a){return a<e?i*a*a:a<n?i*Math.pow(a-1.5/t,2)+.75:a<r?i*(a-=2.25/t)*a+.9375:i*Math.pow(a-2.625/t,2)+.984375};Br("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Br("Expo",function(i){return Math.pow(2,10*(i-1))*i+i*i*i*i*i*i*(1-i)});Br("Circ",function(i){return-(Am(1-i*i)-1)});Br("Sine",function(i){return i===1?1:-Bw(i*Uw)+1});Br("Back",nc("in"),nc("out"),nc());Zt.SteppedEase=Zt.steps=Nn.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,r=t+(e?0:1),s=e?1:0,o=1-re;return function(a){return((r*zo(0,o,a)|0)+s)*n}}};ws.ease=Zt["quad.out"];pn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(i){return Ou+=i+","+i+"Params,"});var rg=function(t,e){this.id=kw++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Fm,this.set=e?e.getSetter:Bu},Eo=function(){function i(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,As(this,+e.duration,1,1),this.data=e.data,ve&&(this._ctx=ve,ve.data.push(this)),To||Cn.wake()}var t=i.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,As(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,r){if(Cs(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(tl(this,n),!s._dp||s.parent||Bm(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&fi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===re||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Nm(this,n,r)),this},t.time=function(n,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Gd(this))%(this._dur+this._rDelay)||(n?this._dur:0),r):this._time},t.totalProgress=function(n,r){return arguments.length?this.totalTime(this.totalDuration()*n,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Gd(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,r):this._repeat?Es(this._tTime,s)+1:1},t.timeScale=function(n,r){if(!arguments.length)return this._rts===-re?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Va(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-re?0:this._rts,this.totalTime(zo(-Math.abs(this._delay),this.totalDuration(),s),r!==!1),Qa(this),Kw(this)},t.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Cs(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==re&&(this._tTime-=re)))),this):this._ps},t.startTime=function(n){if(arguments.length){this._start=Me(n);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&fi(r,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(dn(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var r=this.parent||this._dp;return r?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Va(r.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=Xw);var r=je;return je=n,Nu(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),je=r,this},t.globalTime=function(n){for(var r=this,s=arguments.length?n:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Hd(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var r=this._time;return this._rDelay=n,Hd(this),r?this.time(r):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,r){return this.totalTime(Vn(this,n),dn(r))},t.restart=function(n,r){return this.play().totalTime(n?-this._delay:0,dn(r)),this._dur||(this._zTime=-re),this},t.play=function(n,r){return n!=null&&this.seek(n,r),this.reversed(!1).paused(!1)},t.reverse=function(n,r){return n!=null&&this.seek(n||this.totalDuration(),r),this.reversed(!0).paused(!1)},t.pause=function(n,r){return n!=null&&this.seek(n,r),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-re:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-re,this},t.isActive=function(){var n=this.parent||this._dp,r=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=r&&s<this.endTime(!0)-re)},t.eventCallback=function(n,r,s){var o=this.vars;return arguments.length>1?(r?(o[n]=r,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=r)):delete o[n],this):o[n]},t.then=function(n){var r=this,s=r._prom;return new Promise(function(o){var a=Ee(n)?n:Um,l=function(){var f=r.then;r.then=null,s&&s(),Ee(a)&&(a=a(r))&&(a.then||a===r)&&(r.then=f),o(a),r.then=f};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?l():r._prom=l})},t.kill=function(){io(this)},i}();zn(Eo.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-re,_prom:0,_ps:!1,_rts:1});var rn=function(i){Em(t,i);function t(n,r){var s;return n===void 0&&(n={}),s=i.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=dn(n.sortChildren),be&&fi(n.parent||be,Mi(s),r),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Gm(Mi(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(r,s,o){return lo(0,arguments,this),this},e.from=function(r,s,o){return lo(1,arguments,this),this},e.fromTo=function(r,s,o,a){return lo(2,arguments,this),this},e.set=function(r,s,o){return s.duration=0,s.parent=this,ao(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Re(r,s,Vn(this,o),1),this},e.call=function(r,s,o){return fi(this,Re.delayedCall(0,r,s),o)},e.staggerTo=function(r,s,o,a,l,u,f){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=u,o.onCompleteParams=f,o.parent=this,new Re(r,o,Vn(this,l)),this},e.staggerFrom=function(r,s,o,a,l,u,f){return o.runBackwards=1,ao(o).immediateRender=dn(o.immediateRender),this.staggerTo(r,s,o,a,l,u,f)},e.staggerFromTo=function(r,s,o,a,l,u,f,h){return a.startAt=o,ao(a).immediateRender=dn(a.immediateRender),this.staggerTo(r,s,a,l,u,f,h)},e.render=function(r,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,u=this._dur,f=r<=0?0:Me(r),h=this._zTime<0!=r<0&&(this._initted||!u),d,_,x,p,g,w,T,S,M,P,F,U;if(this!==be&&f>l&&r>=0&&(f=l),f!==this._tTime||o||h){if(a!==this._time&&u&&(f+=this._time-a,r+=this._time-a),d=f,M=this._start,S=this._ts,w=!S,h&&(u||(a=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(F=this._yoyo,g=u+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(g*100+r,s,o);if(d=Me(f%g),f===l?(p=this._repeat,d=u):(P=Me(f/g),p=~~P,p&&p===P&&(d=u,p--),d>u&&(d=u)),P=Es(this._tTime,g),!a&&this._tTime&&P!==p&&this._tTime-P*g-this._dur<=0&&(P=p),F&&p&1&&(d=u-d,U=1),p!==P&&!this._lock){var b=F&&P&1,C=b===(F&&p&1);if(p<P&&(b=!b),a=b?0:f%u?u:f,this._lock=1,this.render(a||(U?0:Me(p*g)),s,!u)._lock=0,this._tTime=f,!s&&this.parent&&Pn(this,"onRepeat"),this.vars.repeatRefresh&&!U&&(this.invalidate()._lock=1,P=p),a&&a!==this._time||w!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(u=this._dur,l=this._tDur,C&&(this._lock=2,a=b?u:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!U&&this.invalidate()),this._lock=0,!this._ts&&!w)return this;ng(this,U)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(T=eT(this,Me(a),Me(d)),T&&(f-=d-(d=T._start))),this._tTime=f,this._time=d,this._act=!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,a=0),!a&&f&&u&&!s&&!P&&(Pn(this,"onStart"),this._tTime!==f))return this;if(d>=a&&r>=0)for(_=this._first;_;){if(x=_._next,(_._act||d>=_._start)&&_._ts&&T!==_){if(_.parent!==this)return this.render(r,s,o);if(_.render(_._ts>0?(d-_._start)*_._ts:(_._dirty?_.totalDuration():_._tDur)+(d-_._start)*_._ts,s,o),d!==this._time||!this._ts&&!w){T=0,x&&(f+=this._zTime=-re);break}}_=x}else{_=this._last;for(var A=r<0?r:d;_;){if(x=_._prev,(_._act||A<=_._end)&&_._ts&&T!==_){if(_.parent!==this)return this.render(r,s,o);if(_.render(_._ts>0?(A-_._start)*_._ts:(_._dirty?_.totalDuration():_._tDur)+(A-_._start)*_._ts,s,o||je&&Nu(_)),d!==this._time||!this._ts&&!w){T=0,x&&(f+=this._zTime=A?-re:re);break}}_=x}}if(T&&!s&&(this.pause(),T.render(d>=a?0:-re)._zTime=d>=a?1:-1,this._ts))return this._start=M,Qa(this),this.render(r,s,o);this._onUpdate&&!s&&Pn(this,"onUpdate",!0),(f===l&&this._tTime>=this.totalDuration()||!f&&a)&&(M===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((r||!u)&&(f===l&&this._ts>0||!f&&this._ts<0)&&nr(this,1),!s&&!(r<0&&!a)&&(f||a||!l)&&(Pn(this,f===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(r,s){var o=this;if(Pi(s)||(s=Vn(this,s,r)),!(r instanceof Eo)){if(Je(r))return r.forEach(function(a){return o.add(a,s)}),this;if(Be(r))return this.addLabel(r,s);if(Ee(r))r=Re.delayedCall(0,r);else return this}return this!==r?fi(this,r,s):this},e.getChildren=function(r,s,o,a){r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-$n);for(var l=[],u=this._first;u;)u._start>=a&&(u instanceof Re?s&&l.push(u):(o&&l.push(u),r&&l.push.apply(l,u.getChildren(!0,s,o)))),u=u._next;return l},e.getById=function(r){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===r)return s[o]},e.remove=function(r){return Be(r)?this.removeLabel(r):Ee(r)?this.killTweensOf(r):(r.parent===this&&Ja(this,r),r===this._recent&&(this._recent=this._last),Ar(this))},e.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Me(Cn.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),i.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},e.addLabel=function(r,s){return this.labels[r]=Vn(this,s),this},e.removeLabel=function(r){return delete this.labels[r],this},e.addPause=function(r,s,o){var a=Re.delayedCall(0,s||So,o);return a.data="isPause",this._hasPause=1,fi(this,a,Vn(this,r))},e.removePause=function(r){var s=this._first;for(r=Vn(this,r);s;)s._start===r&&s.data==="isPause"&&nr(s),s=s._next},e.killTweensOf=function(r,s,o){for(var a=this.getTweensOf(r,o),l=a.length;l--;)Vi!==a[l]&&a[l].kill(r,s);return this},e.getTweensOf=function(r,s){for(var o=[],a=Xn(r),l=this._first,u=Pi(s),f;l;)l instanceof Re?qw(l._targets,a)&&(u?(!Vi||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(f=l.getTweensOf(a,s)).length&&o.push.apply(o,f),l=l._next;return o},e.tweenTo=function(r,s){s=s||{};var o=this,a=Vn(o,r),l=s,u=l.startAt,f=l.onStart,h=l.onStartParams,d=l.immediateRender,_,x=Re.to(o,zn({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(u&&"time"in u?u.time:o._time))/o.timeScale())||re,onStart:function(){if(o.pause(),!_){var g=s.duration||Math.abs((a-(u&&"time"in u?u.time:o._time))/o.timeScale());x._dur!==g&&As(x,g,0,1).render(x._time,!0,!0),_=1}f&&f.apply(x,h||[])}},s));return d?x.render(0):x},e.tweenFromTo=function(r,s,o){return this.tweenTo(s,zn({startAt:{time:Vn(this,r)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(r){return r===void 0&&(r=this._time),Wd(this,Vn(this,r))},e.previousLabel=function(r){return r===void 0&&(r=this._time),Wd(this,Vn(this,r),1)},e.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+re)},e.shiftChildren=function(r,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,u;for(r=Me(r);a;)a._start>=o&&(a._start+=r,a._end+=r),a=a._next;if(s)for(u in l)l[u]>=o&&(l[u]+=r);return Ar(this)},e.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return i.prototype.invalidate.call(this,r)},e.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),Ar(this)},e.totalDuration=function(r){var s=0,o=this,a=o._last,l=$n,u,f,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-r:r));if(o._dirty){for(h=o.parent;a;)u=a._prev,a._dirty&&a.totalDuration(),f=a._start,f>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,fi(o,a,f-a._delay,1)._lock=0):l=f,f<0&&a._ts&&(s-=f,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=Me(f/o._ts),o._time-=f,o._tTime-=f),o.shiftChildren(-f,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=u;As(o,o===be&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(r){if(be._ts&&(Nm(be,Va(r,be)),Om=Cn.frame),Cn.frame>=kd){kd+=In.autoSleep||120;var s=be._first;if((!s||!s._ts)&&In.autoSleep&&Cn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Cn.sleep()}}},t}(Eo);zn(rn.prototype,{_lock:0,_hasPause:0,_forcing:0});var _T=function(t,e,n,r,s,o,a){var l=new mn(this._pt,t,e,0,1,ug,null,s),u=0,f=0,h,d,_,x,p,g,w,T;for(l.b=n,l.e=r,n+="",r+="",(w=~r.indexOf("random("))&&(r=wo(r)),o&&(T=[n,r],o(T,t,e),n=T[0],r=T[1]),d=n.match(Jl)||[];h=Jl.exec(r);)x=h[0],p=r.substring(u,h.index),_?_=(_+1)%5:p.substr(-5)==="rgba("&&(_=1),x!==d[f++]&&(g=parseFloat(d[f-1])||0,l._pt={_next:l._pt,p:p||f===1?p:",",s:g,c:x.charAt(1)==="="?gs(g,x)-g:parseFloat(x)-g,m:_&&_<4?Math.round:0},u=Jl.lastIndex);return l.c=u<r.length?r.substring(u,r.length):"",l.fp=a,(Lm.test(r)||w)&&(l.e=0),this._pt=l,l},zu=function(t,e,n,r,s,o,a,l,u,f){Ee(r)&&(r=r(s||0,t,o));var h=t[e],d=n!=="get"?n:Ee(h)?u?t[e.indexOf("set")||!Ee(t["get"+e.substr(3)])?e:"get"+e.substr(3)](u):t[e]():h,_=Ee(h)?u?bT:lg:ku,x;if(Be(r)&&(~r.indexOf("random(")&&(r=wo(r)),r.charAt(1)==="="&&(x=gs(d,r)+(Ke(d)||0),(x||x===0)&&(r=x))),!f||d!==r||Hc)return!isNaN(d*r)&&r!==""?(x=new mn(this._pt,t,e,+d||0,r-(d||0),typeof h=="boolean"?wT:cg,0,_),u&&(x.fp=u),a&&x.modifier(a,this,t),this._pt=x):(!h&&!(e in t)&&Ru(e,r),_T.call(this,t,e,d,r,_,l||In.stringFilter,u))},vT=function(t,e,n,r,s){if(Ee(t)&&(t=co(t,s,e,n,r)),!mi(t)||t.style&&t.nodeType||Je(t)||Cm(t))return Be(t)?co(t,s,e,n,r):t;var o={},a;for(a in t)o[a]=co(t[a],s,e,n,r);return o},sg=function(t,e,n,r,s,o){var a,l,u,f;if(wn[t]&&(a=new wn[t]).init(s,a.rawVars?e[t]:vT(e[t],r,s,o,n),n,r,o)!==!1&&(n._pt=l=new mn(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==us))for(u=n._ptLookup[n._targets.indexOf(s)],f=a._props.length;f--;)u[a._props[f]]=l;return a},Vi,Hc,Uu=function i(t,e,n){var r=t.vars,s=r.ease,o=r.startAt,a=r.immediateRender,l=r.lazy,u=r.onUpdate,f=r.runBackwards,h=r.yoyoEase,d=r.keyframes,_=r.autoRevert,x=t._dur,p=t._startAt,g=t._targets,w=t.parent,T=w&&w.data==="nested"?w.vars.targets:g,S=t._overwrite==="auto"&&!Cu,M=t.timeline,P,F,U,b,C,A,k,L,E,R,H,G,X;if(M&&(!d||!s)&&(s="none"),t._ease=Cr(s,ws.ease),t._yEase=h?eg(Cr(h===!0?s:h,ws.ease)):0,h&&t._yoyo&&!t._repeat&&(h=t._yEase,t._yEase=t._ease,t._ease=h),t._from=!M&&!!r.runBackwards,!M||d&&!r.stagger){if(L=g[0]?Er(g[0]).harness:0,G=L&&r[L.prop],P=Wa(r,Iu),p&&(p._zTime<0&&p.progress(1),e<0&&f&&a&&!_?p.render(-1,!0):p.revert(f&&x?Ea:$w),p._lazy=0),o){if(nr(t._startAt=Re.set(g,zn({data:"isStart",overwrite:!1,parent:w,immediateRender:!0,lazy:!p&&dn(l),startAt:null,delay:0,onUpdate:u&&function(){return Pn(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(je||!a&&!_)&&t._startAt.revert(Ea),a&&x&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(f&&x&&!p){if(e&&(a=!1),U=zn({overwrite:!1,data:"isFromStart",lazy:a&&!p&&dn(l),immediateRender:a,stagger:0,parent:w},P),G&&(U[L.prop]=G),nr(t._startAt=Re.set(g,U)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(je?t._startAt.revert(Ea):t._startAt.render(-1,!0)),t._zTime=e,!a)i(t._startAt,re,re);else if(!e)return}for(t._pt=t._ptCache=0,l=x&&dn(l)||l&&!x,F=0;F<g.length;F++){if(C=g[F],k=C._gsap||Fu(g)[F]._gsap,t._ptLookup[F]=R={},Nc[k.id]&&Yi.length&&Ha(),H=T===g?F:T.indexOf(C),L&&(E=new L).init(C,G||P,t,H,T)!==!1&&(t._pt=b=new mn(t._pt,C,E.name,0,1,E.render,E,0,E.priority),E._props.forEach(function(W){R[W]=b}),E.priority&&(A=1)),!L||G)for(U in P)wn[U]&&(E=sg(U,P,t,H,C,T))?E.priority&&(A=1):R[U]=b=zu.call(t,C,U,"get",P[U],H,T,0,r.stringFilter);t._op&&t._op[F]&&t.kill(C,t._op[F]),S&&t._pt&&(Vi=t,be.killTweensOf(C,R,t.globalTime(e)),X=!t.parent,Vi=0),t._pt&&l&&(Nc[k.id]=1)}A&&fg(t),t._onInit&&t._onInit(t)}t._onUpdate=u,t._initted=(!t._op||t._pt)&&!X,d&&e<=0&&M.render($n,!0,!0)},xT=function(t,e,n,r,s,o,a,l){var u=(t._pt&&t._ptCache||(t._ptCache={}))[e],f,h,d,_;if(!u)for(u=t._ptCache[e]=[],d=t._ptLookup,_=t._targets.length;_--;){if(f=d[_][e],f&&f.d&&f.d._pt)for(f=f.d._pt;f&&f.p!==e&&f.fp!==e;)f=f._next;if(!f)return Hc=1,t.vars[e]="+=0",Uu(t,a),Hc=0,l?bo(e+" not eligible for reset"):1;u.push(f)}for(_=u.length;_--;)h=u[_],f=h._pt||h,f.s=(r||r===0)&&!s?r:f.s+(r||0)+o*f.c,f.c=n-f.s,h.e&&(h.e=Pe(n)+Ke(h.e)),h.b&&(h.b=f.s+Ke(h.b))},yT=function(t,e){var n=t[0]?Er(t[0]).harness:0,r=n&&n.aliases,s,o,a,l;if(!r)return e;s=Ts({},e);for(o in r)if(o in s)for(l=r[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},MT=function(t,e,n,r){var s=e.ease||r||"power1.inOut",o,a;if(Je(e))a=n[t]||(n[t]=[]),e.forEach(function(l,u){return a.push({t:u/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},co=function(t,e,n,r,s){return Ee(t)?t.call(e,n,r,s):Be(t)&&~t.indexOf("random(")?wo(t):t},og=Ou+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",ag={};pn(og+",id,stagger,delay,duration,paused,scrollTrigger",function(i){return ag[i]=1});var Re=function(i){Em(t,i);function t(n,r,s,o){var a;typeof r=="number"&&(s.duration=r,r=s,s=null),a=i.call(this,o?r:ao(r))||this;var l=a.vars,u=l.duration,f=l.delay,h=l.immediateRender,d=l.stagger,_=l.overwrite,x=l.keyframes,p=l.defaults,g=l.scrollTrigger,w=l.yoyoEase,T=r.parent||be,S=(Je(n)||Cm(n)?Pi(n[0]):"length"in r)?[n]:Xn(n),M,P,F,U,b,C,A,k;if(a._targets=S.length?Fu(S):bo("GSAP target "+n+" not found. https://gsap.com",!In.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=_,x||d||xa(u)||xa(f)){if(r=a.vars,M=a.timeline=new rn({data:"nested",defaults:p||{},targets:T&&T.data==="nested"?T.vars.targets:S}),M.kill(),M.parent=M._dp=Mi(a),M._start=0,d||xa(u)||xa(f)){if(U=S.length,A=d&&jm(d),mi(d))for(b in d)~og.indexOf(b)&&(k||(k={}),k[b]=d[b]);for(P=0;P<U;P++)F=Wa(r,ag),F.stagger=0,w&&(F.yoyoEase=w),k&&Ts(F,k),C=S[P],F.duration=+co(u,Mi(a),P,C,S),F.delay=(+co(f,Mi(a),P,C,S)||0)-a._delay,!d&&U===1&&F.delay&&(a._delay=f=F.delay,a._start+=f,F.delay=0),M.to(C,F,A?A(P,C,S):0),M._ease=Zt.none;M.duration()?u=f=0:a.timeline=0}else if(x){ao(zn(M.vars.defaults,{ease:"none"})),M._ease=Cr(x.ease||r.ease||"none");var L=0,E,R,H;if(Je(x))x.forEach(function(G){return M.to(S,G,">")}),M.duration();else{F={};for(b in x)b==="ease"||b==="easeEach"||MT(b,x[b],F,x.easeEach);for(b in F)for(E=F[b].sort(function(G,X){return G.t-X.t}),L=0,P=0;P<E.length;P++)R=E[P],H={ease:R.e,duration:(R.t-(P?E[P-1].t:0))/100*u},H[b]=R.v,M.to(S,H,L),L+=H.duration;M.duration()<u&&M.to({},{duration:u-M.duration()})}}u||a.duration(u=M.duration())}else a.timeline=0;return _===!0&&!Cu&&(Vi=Mi(a),be.killTweensOf(S),Vi=0),fi(T,Mi(a),s),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(h||!u&&!x&&a._start===Me(T._time)&&dn(h)&&Jw(Mi(a))&&T.data!=="nested")&&(a._tTime=-re,a.render(Math.max(0,-f)||0)),g&&Gm(Mi(a),g),a}var e=t.prototype;return e.render=function(r,s,o){var a=this._time,l=this._tDur,u=this._dur,f=r<0,h=r>l-re&&!f?l:r<re?0:r,d,_,x,p,g,w,T,S,M;if(!u)tT(this,r,s,o);else if(h!==this._tTime||!r||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==f||this._lazy){if(d=h,S=this.timeline,this._repeat){if(p=u+this._rDelay,this._repeat<-1&&f)return this.totalTime(p*100+r,s,o);if(d=Me(h%p),h===l?(x=this._repeat,d=u):(g=Me(h/p),x=~~g,x&&x===g?(d=u,x--):d>u&&(d=u)),w=this._yoyo&&x&1,w&&(M=this._yEase,d=u-d),g=Es(this._tTime,p),d===a&&!o&&this._initted&&x===g)return this._tTime=h,this;x!==g&&(S&&this._yEase&&ng(S,w),this.vars.repeatRefresh&&!w&&!this._lock&&d!==p&&this._initted&&(this._lock=o=1,this.render(Me(p*x),!0).invalidate()._lock=0))}if(!this._initted){if(Hm(this,f?r:d,o,s,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&x!==g))return this;if(u!==this._dur)return this.render(r,s,o)}if(this._tTime=h,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=T=(M||this._ease)(d/u),this._from&&(this.ratio=T=1-T),!a&&h&&!s&&!g&&(Pn(this,"onStart"),this._tTime!==h))return this;for(_=this._pt;_;)_.r(T,_.d),_=_._next;S&&S.render(r<0?r:S._dur*S._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(f&&zc(this,r,s,o),Pn(this,"onUpdate")),this._repeat&&x!==g&&this.vars.onRepeat&&!s&&this.parent&&Pn(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(f&&!this._onUpdate&&zc(this,r,!0,!0),(r||!u)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&nr(this,1),!s&&!(f&&!a)&&(h||a||w)&&(Pn(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),i.prototype.invalidate.call(this,r)},e.resetTo=function(r,s,o,a,l){To||Cn.wake(),this._ts||this.play();var u=Math.min(this._dur,(this._dp._time-this._start)*this._ts),f;return this._initted||Uu(this,u),f=this._ease(u/this._dur),xT(this,r,s,o,a,f,u,l)?this.resetTo(r,s,o,a,1):(tl(this,0),this.parent||km(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?io(this):this.scrollTrigger&&this.scrollTrigger.kill(!!je),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,Vi&&Vi.vars.overwrite!==!0)._first||io(this),this.parent&&o!==this.timeline.totalDuration()&&As(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=r?Xn(r):a,u=this._ptLookup,f=this._pt,h,d,_,x,p,g,w;if((!s||s==="all")&&Zw(a,l))return s==="all"&&(this._pt=0),io(this);for(h=this._op=this._op||[],s!=="all"&&(Be(s)&&(p={},pn(s,function(T){return p[T]=1}),s=p),s=yT(a,s)),w=a.length;w--;)if(~l.indexOf(a[w])){d=u[w],s==="all"?(h[w]=s,x=d,_={}):(_=h[w]=h[w]||{},x=s);for(p in x)g=d&&d[p],g&&((!("kill"in g.d)||g.d.kill(p)===!0)&&Ja(this,g,"_pt"),delete d[p]),_!=="all"&&(_[p]=1)}return this._initted&&!this._pt&&f&&io(this),this},t.to=function(r,s){return new t(r,s,arguments[2])},t.from=function(r,s){return lo(1,arguments)},t.delayedCall=function(r,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(r,s,o){return lo(2,arguments)},t.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(r,s)},t.killTweensOf=function(r,s,o){return be.killTweensOf(r,s,o)},t}(Eo);zn(Re.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});pn("staggerTo,staggerFrom,staggerFromTo",function(i){Re[i]=function(){var t=new rn,e=kc.call(arguments,0);return e.splice(i==="staggerFromTo"?5:4,0,0),t[i].apply(t,e)}});var ku=function(t,e,n){return t[e]=n},lg=function(t,e,n){return t[e](n)},bT=function(t,e,n,r){return t[e](r.fp,n)},ST=function(t,e,n){return t.setAttribute(e,n)},Bu=function(t,e){return Ee(t[e])?lg:Pu(t[e])&&t.setAttribute?ST:ku},cg=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},wT=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},ug=function(t,e){var n=e._pt,r="";if(!t&&e.b)r=e.b;else if(t===1&&e.e)r=e.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+r,n=n._next;r+=e.c}e.set(e.t,e.p,r,e)},Gu=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},TT=function(t,e,n,r){for(var s=this._pt,o;s;)o=s._next,s.p===r&&s.modifier(t,e,n),s=o},ET=function(t){for(var e=this._pt,n,r;e;)r=e._next,e.p===t&&!e.op||e.op===t?Ja(this,e,"_pt"):e.dep||(n=1),e=r;return!n},AT=function(t,e,n,r){r.mSet(t,e,r.m.call(r.tween,n,r.mt),r)},fg=function(t){for(var e=t._pt,n,r,s,o;e;){for(n=e._next,r=s;r&&r.pr>e.pr;)r=r._next;(e._prev=r?r._prev:o)?e._prev._next=e:s=e,(e._next=r)?r._prev=e:o=e,e=n}t._pt=s},mn=function(){function i(e,n,r,s,o,a,l,u,f){this.t=n,this.s=s,this.c=o,this.p=r,this.r=a||cg,this.d=l||this,this.set=u||ku,this.pr=f||0,this._next=e,e&&(e._prev=this)}var t=i.prototype;return t.modifier=function(n,r,s){this.mSet=this.mSet||this.set,this.set=AT,this.m=n,this.mt=s,this.tween=r},i}();pn(Ou+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(i){return Iu[i]=1});Nn.TweenMax=Nn.TweenLite=Re;Nn.TimelineLite=Nn.TimelineMax=rn;be=new rn({sortChildren:!1,defaults:ws,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});In.stringFilter=tg;var Pr=[],Ca={},CT=[],jd=0,PT=0,ic=function(t){return(Ca[t]||CT).map(function(e){return e()})},Wc=function(){var t=Date.now(),e=[];t-jd>2&&(ic("matchMediaInit"),Pr.forEach(function(n){var r=n.queries,s=n.conditions,o,a,l,u;for(a in r)o=ci.matchMedia(r[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,u=1);u&&(n.revert(),l&&e.push(n))}),ic("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(r){return n.add(null,r)})}),jd=t,ic("matchMedia"))},hg=function(){function i(e,n){this.selector=n&&Bc(n),this.data=[],this._r=[],this.isReverted=!1,this.id=PT++,e&&this.add(e)}var t=i.prototype;return t.add=function(n,r,s){Ee(n)&&(s=r,r=n,n=Ee);var o=this,a=function(){var u=ve,f=o.selector,h;return u&&u!==o&&u.data.push(o),s&&(o.selector=Bc(s)),ve=o,h=r.apply(o,arguments),Ee(h)&&o._r.push(h),ve=u,o.selector=f,o.isReverted=!1,h};return o.last=a,n===Ee?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var r=ve;ve=null,n(this),ve=r},t.getTweens=function(){var n=[];return this.data.forEach(function(r){return r instanceof i?n.push.apply(n,r.getTweens()):r instanceof Re&&!(r.parent&&r.parent.data==="nested")&&n.push(r)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,r){var s=this;if(n?function(){for(var a=s.getTweens(),l=s.data.length,u;l--;)u=s.data[l],u.data==="isFlip"&&(u.revert(),u.getChildren(!0,!0,!1).forEach(function(f){return a.splice(a.indexOf(f),1)}));for(a.map(function(f){return{g:f._dur||f._delay||f._sat&&!f._sat.vars.immediateRender?f.globalTime(0):-1/0,t:f}}).sort(function(f,h){return h.g-f.g||-1/0}).forEach(function(f){return f.t.revert(n)}),l=s.data.length;l--;)u=s.data[l],u instanceof rn?u.data!=="nested"&&(u.scrollTrigger&&u.scrollTrigger.revert(),u.kill()):!(u instanceof Re)&&u.revert&&u.revert(n);s._r.forEach(function(f){return f(n,s)}),s.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),r)for(var o=Pr.length;o--;)Pr[o].id===this.id&&Pr.splice(o,1)},t.revert=function(n){this.kill(n||{})},i}(),LT=function(){function i(e){this.contexts=[],this.scope=e,ve&&ve.data.push(this)}var t=i.prototype;return t.add=function(n,r,s){mi(n)||(n={matches:n});var o=new hg(0,s||this.scope),a=o.conditions={},l,u,f;ve&&!o.selector&&(o.selector=ve.selector),this.contexts.push(o),r=o.add("onMatch",r),o.queries=n;for(u in n)u==="all"?f=1:(l=ci.matchMedia(n[u]),l&&(Pr.indexOf(o)<0&&Pr.push(o),(a[u]=l.matches)&&(f=1),l.addListener?l.addListener(Wc):l.addEventListener("change",Wc)));return f&&r(o,function(h){return o.add(null,h)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(r){return r.kill(n,!0)})},i}(),ja={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(r){return Km(r)})},timeline:function(t){return new rn(t)},getTweensOf:function(t,e){return be.getTweensOf(t,e)},getProperty:function(t,e,n,r){Be(t)&&(t=Xn(t)[0]);var s=Er(t||{}).get,o=n?Um:zm;return n==="native"&&(n=""),t&&(e?o((wn[e]&&wn[e].get||s)(t,e,n,r)):function(a,l,u){return o((wn[a]&&wn[a].get||s)(t,a,l,u))})},quickSetter:function(t,e,n){if(t=Xn(t),t.length>1){var r=t.map(function(f){return _n.quickSetter(f,e,n)}),s=r.length;return function(f){for(var h=s;h--;)r[h](f)}}t=t[0]||{};var o=wn[e],a=Er(t),l=a.harness&&(a.harness.aliases||{})[e]||e,u=o?function(f){var h=new o;us._pt=0,h.init(t,n?f+n:f,us,0,[t]),h.render(1,h),us._pt&&Gu(1,us)}:a.set(t,l);return o?u:function(f){return u(t,l,n?f+n:f,a,1)}},quickTo:function(t,e,n){var r,s=_n.to(t,zn((r={},r[e]="+=0.1",r.paused=!0,r.stagger=0,r),n||{})),o=function(l,u,f){return s.resetTo(e,l,u,f)};return o.tween=s,o},isTweening:function(t){return be.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Cr(t.ease,ws.ease)),Bd(ws,t||{})},config:function(t){return Bd(In,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,r=t.plugins,s=t.defaults,o=t.extendTimeline;(r||"").split(",").forEach(function(a){return a&&!wn[a]&&!Nn[a]&&bo(e+" effect requires "+a+" plugin.")}),Ql[e]=function(a,l,u){return n(Xn(a),zn(l||{},s),u)},o&&(rn.prototype[e]=function(a,l,u){return this.add(Ql[e](a,mi(l)?l:(u=l)&&{},this),u)})},registerEase:function(t,e){Zt[t]=Cr(e)},parseEase:function(t,e){return arguments.length?Cr(t,e):Zt},getById:function(t){return be.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new rn(t),r,s;for(n.smoothChildTiming=dn(t.smoothChildTiming),be.remove(n),n._dp=0,n._time=n._tTime=be._time,r=be._first;r;)s=r._next,(e||!(!r._dur&&r instanceof Re&&r.vars.onComplete===r._targets[0]))&&fi(n,r,r._start-r._delay),r=s;return fi(be,n,0),n},context:function(t,e){return t?new hg(t,e):ve},matchMedia:function(t){return new LT(t)},matchMediaRefresh:function(){return Pr.forEach(function(t){var e=t.conditions,n,r;for(r in e)e[r]&&(e[r]=!1,n=1);n&&t.revert()})||Wc()},addEventListener:function(t,e){var n=Ca[t]||(Ca[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Ca[t],r=n&&n.indexOf(e);r>=0&&n.splice(r,1)},utils:{wrap:lT,wrapYoyo:cT,distribute:jm,random:Xm,snap:$m,normalize:aT,getUnit:Ke,clamp:iT,splitColor:Jm,toArray:Xn,selector:Bc,mapRange:Ym,pipe:sT,unitize:oT,interpolate:uT,shuffle:Vm},install:Rm,effects:Ql,ticker:Cn,updateRoot:rn.updateRoot,plugins:wn,globalTimeline:be,core:{PropTween:mn,globals:Im,Tween:Re,Timeline:rn,Animation:Eo,getCache:Er,_removeLinkedListItem:Ja,reverting:function(){return je},context:function(t){return t&&ve&&(ve.data.push(t),t._ctx=ve),ve},suppressOverwrites:function(t){return Cu=t}}};pn("to,from,fromTo,delayedCall,set,killTweensOf",function(i){return ja[i]=Re[i]});Cn.add(rn.updateRoot);us=ja.to({},{duration:0});var DT=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},RT=function(t,e){var n=t._targets,r,s,o;for(r in e)for(s=n.length;s--;)o=t._ptLookup[s][r],o&&(o=o.d)&&(o._pt&&(o=DT(o,r)),o&&o.modifier&&o.modifier(e[r],t,n[s],r))},rc=function(t,e){return{name:t,headless:1,rawVars:1,init:function(r,s,o){o._onInit=function(a){var l,u;if(Be(s)&&(l={},pn(s,function(f){return l[f]=1}),s=l),e){l={};for(u in s)l[u]=e(s[u]);s=l}RT(a,s)}}}},_n=ja.registerPlugin({name:"attr",init:function(t,e,n,r,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],r,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)je?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},rc("roundProps",Gc),rc("modifiers"),rc("snap",$m))||ja;Re.version=rn.version=_n.version="3.14.1";Dm=1;Lu()&&Cs();Zt.Power0;Zt.Power1;Zt.Power2;Zt.Power3;Zt.Power4;Zt.Linear;Zt.Quad;Zt.Cubic;Zt.Quart;Zt.Quint;Zt.Strong;Zt.Elastic;Zt.Back;Zt.SteppedEase;Zt.Bounce;Zt.Sine;Zt.Expo;Zt.Circ;/*!
 * CSSPlugin 3.14.1
 * https://gsap.com
 *
 * Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var $d,ji,_s,Hu,Mr,Xd,Wu,IT=function(){return typeof window<"u"},Li={},_r=180/Math.PI,vs=Math.PI/180,ns=Math.atan2,qd=1e8,Vu=/([A-Z])/g,OT=/(left|right|width|margin|padding|x)/i,FT=/[\s,\(]\S/,di={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Vc=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},NT=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},zT=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},UT=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},kT=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},dg=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},pg=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},BT=function(t,e,n){return t.style[e]=n},GT=function(t,e,n){return t.style.setProperty(e,n)},HT=function(t,e,n){return t._gsap[e]=n},WT=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},VT=function(t,e,n,r,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},jT=function(t,e,n,r,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},Se="transform",gn=Se+"Origin",$T=function i(t,e){var n=this,r=this.target,s=r.style,o=r._gsap;if(t in Li&&s){if(this.tfm=this.tfm||{},t!=="transform")t=di[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=bi(r,a)}):this.tfm[t]=o.x?o[t]:bi(r,t),t===gn&&(this.tfm.zOrigin=o.zOrigin);else return di.transform.split(",").forEach(function(a){return i.call(n,a,e)});if(this.props.indexOf(Se)>=0)return;o.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(gn,e,"")),t=Se}(s||e)&&this.props.push(t,e,s[t])},mg=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},XT=function(){var t=this.props,e=this.target,n=e.style,r=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(Vu,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)r[o]=this.tfm[o];r.svg&&(r.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=Wu(),(!s||!s.isStart)&&!n[Se]&&(mg(n),r.zOrigin&&n[gn]&&(n[gn]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},gg=function(t,e){var n={target:t,props:[],revert:XT,save:$T};return t._gsap||_n.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(r){return n.save(r)}),n},_g,jc=function(t,e){var n=ji.createElementNS?ji.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):ji.createElement(t);return n&&n.style?n:ji.createElement(t)},Ln=function i(t,e,n){var r=getComputedStyle(t);return r[e]||r.getPropertyValue(e.replace(Vu,"-$1").toLowerCase())||r.getPropertyValue(e)||!n&&i(t,Ps(e)||e,1)||""},Yd="O,Moz,ms,Ms,Webkit".split(","),Ps=function(t,e,n){var r=e||Mr,s=r.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(Yd[o]+t in s););return o<0?null:(o===3?"ms":o>=0?Yd[o]:"")+t},$c=function(){IT()&&window.document&&($d=window,ji=$d.document,_s=ji.documentElement,Mr=jc("div")||{style:{}},jc("div"),Se=Ps(Se),gn=Se+"Origin",Mr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",_g=!!Ps("perspective"),Wu=_n.core.reverting,Hu=1)},Zd=function(t){var e=t.ownerSVGElement,n=jc("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=t.cloneNode(!0),s;r.style.display="block",n.appendChild(r),_s.appendChild(n);try{s=r.getBBox()}catch{}return n.removeChild(r),_s.removeChild(n),s},Kd=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},vg=function(t){var e,n;try{e=t.getBBox()}catch{e=Zd(t),n=1}return e&&(e.width||e.height)||n||(e=Zd(t)),e&&!e.width&&!e.x&&!e.y?{x:+Kd(t,["x","cx","x1"])||0,y:+Kd(t,["y","cy","y1"])||0,width:0,height:0}:e},xg=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&vg(t))},ir=function(t,e){if(e){var n=t.style,r;e in Li&&e!==gn&&(e=Se),n.removeProperty?(r=e.substr(0,2),(r==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(r==="--"?e:e.replace(Vu,"-$1").toLowerCase())):n.removeAttribute(e)}},$i=function(t,e,n,r,s,o){var a=new mn(t._pt,e,n,0,1,o?pg:dg);return t._pt=a,a.b=r,a.e=s,t._props.push(n),a},Jd={deg:1,rad:1,turn:1},qT={grid:1,flex:1},rr=function i(t,e,n,r){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Mr.style,l=OT.test(e),u=t.tagName.toLowerCase()==="svg",f=(u?"client":"offset")+(l?"Width":"Height"),h=100,d=r==="px",_=r==="%",x,p,g,w;if(r===o||!s||Jd[r]||Jd[o])return s;if(o!=="px"&&!d&&(s=i(t,e,n,"px")),w=t.getCTM&&xg(t),(_||o==="%")&&(Li[e]||~e.indexOf("adius")))return x=w?t.getBBox()[l?"width":"height"]:t[f],Pe(_?s/x*h:s/100*x);if(a[l?"width":"height"]=h+(d?o:r),p=r!=="rem"&&~e.indexOf("adius")||r==="em"&&t.appendChild&&!u?t:t.parentNode,w&&(p=(t.ownerSVGElement||{}).parentNode),(!p||p===ji||!p.appendChild)&&(p=ji.body),g=p._gsap,g&&_&&g.width&&l&&g.time===Cn.time&&!g.uncache)return Pe(s/g.width*h);if(_&&(e==="height"||e==="width")){var T=t.style[e];t.style[e]=h+r,x=t[f],T?t.style[e]=T:ir(t,e)}else(_||o==="%")&&!qT[Ln(p,"display")]&&(a.position=Ln(t,"position")),p===t&&(a.position="static"),p.appendChild(Mr),x=Mr[f],p.removeChild(Mr),a.position="absolute";return l&&_&&(g=Er(p),g.time=Cn.time,g.width=p[f]),Pe(d?x*s/h:x&&s?h/x*s:0)},bi=function(t,e,n,r){var s;return Hu||$c(),e in di&&e!=="transform"&&(e=di[e],~e.indexOf(",")&&(e=e.split(",")[0])),Li[e]&&e!=="transform"?(s=Co(t,r),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:Xa(Ln(t,gn))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=$a[e]&&$a[e](t,e,n)||Ln(t,e)||Fm(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?rr(t,e,s,n)+n:s},YT=function(t,e,n,r){if(!n||n==="none"){var s=Ps(e,t,1),o=s&&Ln(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=Ln(t,"borderTopColor"))}var a=new mn(this._pt,t.style,e,0,1,ug),l=0,u=0,f,h,d,_,x,p,g,w,T,S,M,P;if(a.b=n,a.e=r,n+="",r+="",r.substring(0,6)==="var(--"&&(r=Ln(t,r.substring(4,r.indexOf(")")))),r==="auto"&&(p=t.style[e],t.style[e]=r,r=Ln(t,e)||r,p?t.style[e]=p:ir(t,e)),f=[n,r],tg(f),n=f[0],r=f[1],d=n.match(cs)||[],P=r.match(cs)||[],P.length){for(;h=cs.exec(r);)g=h[0],T=r.substring(l,h.index),x?x=(x+1)%5:(T.substr(-5)==="rgba("||T.substr(-5)==="hsla(")&&(x=1),g!==(p=d[u++]||"")&&(_=parseFloat(p)||0,M=p.substr((_+"").length),g.charAt(1)==="="&&(g=gs(_,g)+M),w=parseFloat(g),S=g.substr((w+"").length),l=cs.lastIndex-S.length,S||(S=S||In.units[e]||M,l===r.length&&(r+=S,a.e+=S)),M!==S&&(_=rr(t,e,p,S)||0),a._pt={_next:a._pt,p:T||u===1?T:",",s:_,c:w-_,m:x&&x<4||e==="zIndex"?Math.round:0});a.c=l<r.length?r.substring(l,r.length):""}else a.r=e==="display"&&r==="none"?pg:dg;return Lm.test(r)&&(a.e=0),this._pt=a,a},Qd={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},ZT=function(t){var e=t.split(" "),n=e[0],r=e[1]||"50%";return(n==="top"||n==="bottom"||r==="left"||r==="right")&&(t=n,n=r,r=t),e[0]=Qd[n]||n,e[1]=Qd[r]||r,e.join(" ")},KT=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,r=n.style,s=e.u,o=n._gsap,a,l,u;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),u=s.length;--u>-1;)a=s[u],Li[a]&&(l=1,a=a==="transformOrigin"?gn:Se),ir(n,a);l&&(ir(n,Se),o&&(o.svg&&n.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",Co(n,1),o.uncache=1,mg(r)))}},$a={clearProps:function(t,e,n,r,s){if(s.data!=="isFromStart"){var o=t._pt=new mn(t._pt,e,n,0,0,KT);return o.u=r,o.pr=-10,o.tween=s,t._props.push(n),1}}},Ao=[1,0,0,1,0,0],yg={},Mg=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},tp=function(t){var e=Ln(t,Se);return Mg(e)?Ao:e.substr(7).match(Pm).map(Pe)},ju=function(t,e){var n=t._gsap||Er(t),r=t.style,s=tp(t),o,a,l,u;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Ao:s):(s===Ao&&!t.offsetParent&&t!==_s&&!n.svg&&(l=r.display,r.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(u=1,a=t.nextElementSibling,_s.appendChild(t)),s=tp(t),l?r.display=l:ir(t,"display"),u&&(a?o.insertBefore(t,a):o?o.appendChild(t):_s.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Xc=function(t,e,n,r,s,o){var a=t._gsap,l=s||ju(t,!0),u=a.xOrigin||0,f=a.yOrigin||0,h=a.xOffset||0,d=a.yOffset||0,_=l[0],x=l[1],p=l[2],g=l[3],w=l[4],T=l[5],S=e.split(" "),M=parseFloat(S[0])||0,P=parseFloat(S[1])||0,F,U,b,C;n?l!==Ao&&(U=_*g-x*p)&&(b=M*(g/U)+P*(-p/U)+(p*T-g*w)/U,C=M*(-x/U)+P*(_/U)-(_*T-x*w)/U,M=b,P=C):(F=vg(t),M=F.x+(~S[0].indexOf("%")?M/100*F.width:M),P=F.y+(~(S[1]||S[0]).indexOf("%")?P/100*F.height:P)),r||r!==!1&&a.smooth?(w=M-u,T=P-f,a.xOffset=h+(w*_+T*p)-w,a.yOffset=d+(w*x+T*g)-T):a.xOffset=a.yOffset=0,a.xOrigin=M,a.yOrigin=P,a.smooth=!!r,a.origin=e,a.originIsAbsolute=!!n,t.style[gn]="0px 0px",o&&($i(o,a,"xOrigin",u,M),$i(o,a,"yOrigin",f,P),$i(o,a,"xOffset",h,a.xOffset),$i(o,a,"yOffset",d,a.yOffset)),t.setAttribute("data-svg-origin",M+" "+P)},Co=function(t,e){var n=t._gsap||new rg(t);if("x"in n&&!e&&!n.uncache)return n;var r=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),u=Ln(t,gn)||"0",f,h,d,_,x,p,g,w,T,S,M,P,F,U,b,C,A,k,L,E,R,H,G,X,W,K,Q,ut,j,rt,lt,q;return f=h=d=p=g=w=T=S=M=0,_=x=1,n.svg=!!(t.getCTM&&xg(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[Se]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Se]!=="none"?l[Se]:"")),r.scale=r.rotate=r.translate="none"),U=ju(t,n.svg),n.svg&&(n.uncache?(W=t.getBBox(),u=n.xOrigin-W.x+"px "+(n.yOrigin-W.y)+"px",X=""):X=!e&&t.getAttribute("data-svg-origin"),Xc(t,X||u,!!X||n.originIsAbsolute,n.smooth!==!1,U)),P=n.xOrigin||0,F=n.yOrigin||0,U!==Ao&&(k=U[0],L=U[1],E=U[2],R=U[3],f=H=U[4],h=G=U[5],U.length===6?(_=Math.sqrt(k*k+L*L),x=Math.sqrt(R*R+E*E),p=k||L?ns(L,k)*_r:0,T=E||R?ns(E,R)*_r+p:0,T&&(x*=Math.abs(Math.cos(T*vs))),n.svg&&(f-=P-(P*k+F*E),h-=F-(P*L+F*R))):(q=U[6],rt=U[7],Q=U[8],ut=U[9],j=U[10],lt=U[11],f=U[12],h=U[13],d=U[14],b=ns(q,j),g=b*_r,b&&(C=Math.cos(-b),A=Math.sin(-b),X=H*C+Q*A,W=G*C+ut*A,K=q*C+j*A,Q=H*-A+Q*C,ut=G*-A+ut*C,j=q*-A+j*C,lt=rt*-A+lt*C,H=X,G=W,q=K),b=ns(-E,j),w=b*_r,b&&(C=Math.cos(-b),A=Math.sin(-b),X=k*C-Q*A,W=L*C-ut*A,K=E*C-j*A,lt=R*A+lt*C,k=X,L=W,E=K),b=ns(L,k),p=b*_r,b&&(C=Math.cos(b),A=Math.sin(b),X=k*C+L*A,W=H*C+G*A,L=L*C-k*A,G=G*C-H*A,k=X,H=W),g&&Math.abs(g)+Math.abs(p)>359.9&&(g=p=0,w=180-w),_=Pe(Math.sqrt(k*k+L*L+E*E)),x=Pe(Math.sqrt(G*G+q*q)),b=ns(H,G),T=Math.abs(b)>2e-4?b*_r:0,M=lt?1/(lt<0?-lt:lt):0),n.svg&&(X=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!Mg(Ln(t,Se)),X&&t.setAttribute("transform",X))),Math.abs(T)>90&&Math.abs(T)<270&&(s?(_*=-1,T+=p<=0?180:-180,p+=p<=0?180:-180):(x*=-1,T+=T<=0?180:-180)),e=e||n.uncache,n.x=f-((n.xPercent=f&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-f)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=h-((n.yPercent=h&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-h)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=Pe(_),n.scaleY=Pe(x),n.rotation=Pe(p)+a,n.rotationX=Pe(g)+a,n.rotationY=Pe(w)+a,n.skewX=T+a,n.skewY=S+a,n.transformPerspective=M+o,(n.zOrigin=parseFloat(u.split(" ")[2])||!e&&n.zOrigin||0)&&(r[gn]=Xa(u)),n.xOffset=n.yOffset=0,n.force3D=In.force3D,n.renderTransform=n.svg?QT:_g?bg:JT,n.uncache=0,n},Xa=function(t){return(t=t.split(" "))[0]+" "+t[1]},sc=function(t,e,n){var r=Ke(e);return Pe(parseFloat(e)+parseFloat(rr(t,"x",n+"px",r)))+r},JT=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,bg(t,e)},dr="0deg",Qs="0px",pr=") ",bg=function(t,e){var n=e||this,r=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,u=n.rotation,f=n.rotationY,h=n.rotationX,d=n.skewX,_=n.skewY,x=n.scaleX,p=n.scaleY,g=n.transformPerspective,w=n.force3D,T=n.target,S=n.zOrigin,M="",P=w==="auto"&&t&&t!==1||w===!0;if(S&&(h!==dr||f!==dr)){var F=parseFloat(f)*vs,U=Math.sin(F),b=Math.cos(F),C;F=parseFloat(h)*vs,C=Math.cos(F),o=sc(T,o,U*C*-S),a=sc(T,a,-Math.sin(F)*-S),l=sc(T,l,b*C*-S+S)}g!==Qs&&(M+="perspective("+g+pr),(r||s)&&(M+="translate("+r+"%, "+s+"%) "),(P||o!==Qs||a!==Qs||l!==Qs)&&(M+=l!==Qs||P?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+pr),u!==dr&&(M+="rotate("+u+pr),f!==dr&&(M+="rotateY("+f+pr),h!==dr&&(M+="rotateX("+h+pr),(d!==dr||_!==dr)&&(M+="skew("+d+", "+_+pr),(x!==1||p!==1)&&(M+="scale("+x+", "+p+pr),T.style[Se]=M||"translate(0, 0)"},QT=function(t,e){var n=e||this,r=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,u=n.skewX,f=n.skewY,h=n.scaleX,d=n.scaleY,_=n.target,x=n.xOrigin,p=n.yOrigin,g=n.xOffset,w=n.yOffset,T=n.forceCSS,S=parseFloat(o),M=parseFloat(a),P,F,U,b,C;l=parseFloat(l),u=parseFloat(u),f=parseFloat(f),f&&(f=parseFloat(f),u+=f,l+=f),l||u?(l*=vs,u*=vs,P=Math.cos(l)*h,F=Math.sin(l)*h,U=Math.sin(l-u)*-d,b=Math.cos(l-u)*d,u&&(f*=vs,C=Math.tan(u-f),C=Math.sqrt(1+C*C),U*=C,b*=C,f&&(C=Math.tan(f),C=Math.sqrt(1+C*C),P*=C,F*=C)),P=Pe(P),F=Pe(F),U=Pe(U),b=Pe(b)):(P=h,b=d,F=U=0),(S&&!~(o+"").indexOf("px")||M&&!~(a+"").indexOf("px"))&&(S=rr(_,"x",o,"px"),M=rr(_,"y",a,"px")),(x||p||g||w)&&(S=Pe(S+x-(x*P+p*U)+g),M=Pe(M+p-(x*F+p*b)+w)),(r||s)&&(C=_.getBBox(),S=Pe(S+r/100*C.width),M=Pe(M+s/100*C.height)),C="matrix("+P+","+F+","+U+","+b+","+S+","+M+")",_.setAttribute("transform",C),T&&(_.style[Se]=C)},tE=function(t,e,n,r,s){var o=360,a=Be(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?_r:1),u=l-r,f=r+u+"deg",h,d;return a&&(h=s.split("_")[1],h==="short"&&(u%=o,u!==u%(o/2)&&(u+=u<0?o:-o)),h==="cw"&&u<0?u=(u+o*qd)%o-~~(u/o)*o:h==="ccw"&&u>0&&(u=(u-o*qd)%o-~~(u/o)*o)),t._pt=d=new mn(t._pt,e,n,r,u,NT),d.e=f,d.u="deg",t._props.push(n),d},ep=function(t,e){for(var n in e)t[n]=e[n];return t},eE=function(t,e,n){var r=ep({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,u,f,h,d,_,x;r.svg?(u=n.getAttribute("transform"),n.setAttribute("transform",""),o[Se]=e,a=Co(n,1),ir(n,Se),n.setAttribute("transform",u)):(u=getComputedStyle(n)[Se],o[Se]=e,a=Co(n,1),o[Se]=u);for(l in Li)u=r[l],f=a[l],u!==f&&s.indexOf(l)<0&&(_=Ke(u),x=Ke(f),h=_!==x?rr(n,l,u,x):parseFloat(u),d=parseFloat(f),t._pt=new mn(t._pt,a,l,h,d-h,Vc),t._pt.u=x||0,t._props.push(l));ep(a,r)};pn("padding,margin,Width,Radius",function(i,t){var e="Top",n="Right",r="Bottom",s="Left",o=(t<3?[e,n,r,s]:[e+s,e+n,r+n,r+s]).map(function(a){return t<2?i+a:"border"+a+i});$a[t>1?"border"+i:i]=function(a,l,u,f,h){var d,_;if(arguments.length<4)return d=o.map(function(x){return bi(a,x,u)}),_=d.join(" "),_.split(d[0]).length===5?d[0]:_;d=(f+"").split(" "),_={},o.forEach(function(x,p){return _[x]=d[p]=d[p]||d[(p-1)/2|0]}),a.init(l,_,h)}});var Sg={name:"css",register:$c,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,r,s){var o=this._props,a=t.style,l=n.vars.startAt,u,f,h,d,_,x,p,g,w,T,S,M,P,F,U,b,C;Hu||$c(),this.styles=this.styles||gg(t),b=this.styles.props,this.tween=n;for(p in e)if(p!=="autoRound"&&(f=e[p],!(wn[p]&&sg(p,e,n,r,t,s)))){if(_=typeof f,x=$a[p],_==="function"&&(f=f.call(n,r,t,s),_=typeof f),_==="string"&&~f.indexOf("random(")&&(f=wo(f)),x)x(this,t,p,f,n)&&(U=1);else if(p.substr(0,2)==="--")u=(getComputedStyle(t).getPropertyValue(p)+"").trim(),f+="",Zi.lastIndex=0,Zi.test(u)||(g=Ke(u),w=Ke(f),w?g!==w&&(u=rr(t,p,u,w)+w):g&&(f+=g)),this.add(a,"setProperty",u,f,r,s,0,0,p),o.push(p),b.push(p,0,a[p]);else if(_!=="undefined"){if(l&&p in l?(u=typeof l[p]=="function"?l[p].call(n,r,t,s):l[p],Be(u)&&~u.indexOf("random(")&&(u=wo(u)),Ke(u+"")||u==="auto"||(u+=In.units[p]||Ke(bi(t,p))||""),(u+"").charAt(1)==="="&&(u=bi(t,p))):u=bi(t,p),d=parseFloat(u),T=_==="string"&&f.charAt(1)==="="&&f.substr(0,2),T&&(f=f.substr(2)),h=parseFloat(f),p in di&&(p==="autoAlpha"&&(d===1&&bi(t,"visibility")==="hidden"&&h&&(d=0),b.push("visibility",0,a.visibility),$i(this,a,"visibility",d?"inherit":"hidden",h?"inherit":"hidden",!h)),p!=="scale"&&p!=="transform"&&(p=di[p],~p.indexOf(",")&&(p=p.split(",")[0]))),S=p in Li,S){if(this.styles.save(p),C=f,_==="string"&&f.substring(0,6)==="var(--"){if(f=Ln(t,f.substring(4,f.indexOf(")"))),f.substring(0,5)==="calc("){var A=t.style.perspective;t.style.perspective=f,f=Ln(t,"perspective"),A?t.style.perspective=A:ir(t,"perspective")}h=parseFloat(f)}if(M||(P=t._gsap,P.renderTransform&&!e.parseTransform||Co(t,e.parseTransform),F=e.smoothOrigin!==!1&&P.smooth,M=this._pt=new mn(this._pt,a,Se,0,1,P.renderTransform,P,0,-1),M.dep=1),p==="scale")this._pt=new mn(this._pt,P,"scaleY",P.scaleY,(T?gs(P.scaleY,T+h):h)-P.scaleY||0,Vc),this._pt.u=0,o.push("scaleY",p),p+="X";else if(p==="transformOrigin"){b.push(gn,0,a[gn]),f=ZT(f),P.svg?Xc(t,f,0,F,0,this):(w=parseFloat(f.split(" ")[2])||0,w!==P.zOrigin&&$i(this,P,"zOrigin",P.zOrigin,w),$i(this,a,p,Xa(u),Xa(f)));continue}else if(p==="svgOrigin"){Xc(t,f,1,F,0,this);continue}else if(p in yg){tE(this,P,p,d,T?gs(d,T+f):f);continue}else if(p==="smoothOrigin"){$i(this,P,"smooth",P.smooth,f);continue}else if(p==="force3D"){P[p]=f;continue}else if(p==="transform"){eE(this,f,t);continue}}else p in a||(p=Ps(p)||p);if(S||(h||h===0)&&(d||d===0)&&!FT.test(f)&&p in a)g=(u+"").substr((d+"").length),h||(h=0),w=Ke(f)||(p in In.units?In.units[p]:g),g!==w&&(d=rr(t,p,u,w)),this._pt=new mn(this._pt,S?P:a,p,d,(T?gs(d,T+h):h)-d,!S&&(w==="px"||p==="zIndex")&&e.autoRound!==!1?kT:Vc),this._pt.u=w||0,S&&C!==f?(this._pt.b=u,this._pt.e=C,this._pt.r=UT):g!==w&&w!=="%"&&(this._pt.b=u,this._pt.r=zT);else if(p in a)YT.call(this,t,p,u,T?T+f:f);else if(p in t)this.add(t,p,u||t[p],T?T+f:f,r,s);else if(p!=="parseTransform"){Ru(p,f);continue}S||(p in a?b.push(p,0,a[p]):typeof t[p]=="function"?b.push(p,2,t[p]()):b.push(p,1,u||t[p])),o.push(p)}}U&&fg(this)},render:function(t,e){if(e.tween._time||!Wu())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:bi,aliases:di,getSetter:function(t,e,n){var r=di[e];return r&&r.indexOf(",")<0&&(e=r),e in Li&&e!==gn&&(t._gsap.x||bi(t,"x"))?n&&Xd===n?e==="scale"?WT:HT:(Xd=n||{})&&(e==="scale"?VT:jT):t.style&&!Pu(t.style[e])?BT:~e.indexOf("-")?GT:Bu(t,e)},core:{_removeProperty:ir,_getMatrix:ju}};_n.utils.checkPrefix=Ps;_n.core.getStyleSaver=gg;(function(i,t,e,n){var r=pn(i+","+t+","+e,function(s){Li[s]=1});pn(t,function(s){In.units[s]="deg",yg[s]=1}),di[r[13]]=i+","+t,pn(n,function(s){var o=s.split(":");di[o[1]]=r[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");pn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(i){In.units[i]="px"});_n.registerPlugin(Sg);var so=_n.registerPlugin(Sg)||_n;so.core.Tween;function $u(i,t,e,n,r,s,o,a){var l=typeof i=="function"?i.options:i;t&&(l.render=t,l.staticRenderFns=e,l._compiled=!0),n&&(l.functional=!0),s&&(l._scopeId="data-v-"+s);var u;if(o?(u=function(d){d=d||this.$vnode&&this.$vnode.ssrContext||this.parent&&this.parent.$vnode&&this.parent.$vnode.ssrContext,!d&&typeof __VUE_SSR_CONTEXT__<"u"&&(d=__VUE_SSR_CONTEXT__),r&&r.call(this,d),d&&d._registeredComponents&&d._registeredComponents.add(o)},l._ssrRegister=u):r&&(u=a?function(){r.call(this,(l.functional?this.parent:this).$root.$options.shadowRoot)}:r),u)if(l.functional){l._injectStyles=u;var f=l.render;l.render=function(_,x){return u.call(x),f(_,x)}}else{var h=l.beforeCreate;l.beforeCreate=h?[].concat(h,u):[u]}return{exports:i,options:l}}const nE={name:"ChristmasTree",props:{handState:{type:String,default:"tree"},handPosition:{type:Object,default:()=>({x:.5,y:.5})},isPinching:{type:Boolean,default:!1},pinchPosition:{type:Object,default:()=>({x:0,y:0})}},data(){return{loading:!0,isFullscreen:!1,activePhoto:null,activePhotoStyle:{},photos:[],scene:null,camera:null,renderer:null,mouse:new Jt,raycaster:new zw,instances:[],dummy:new Ve,time:0,dispersion:0,rotationSpeed:0,interactionPaused:!1}},watch:{handState(i){this.interactionPaused||(i==="scatter"?so.to(this,{dispersion:1,duration:1.5,ease:"power2.out"}):i==="tree"&&so.to(this,{dispersion:0,duration:1.5,ease:"back.out(1.2)"}))},isPinching(i){i&&!this.activePhoto?this.checkInteraction():!i&&this.activePhoto&&this.closePhoto()}},mounted(){this.initThree(),this.generateAssets().then(()=>{this.createParticles(),this.createPhotoPlaceholders(),this.loading=!1,this.animate()}),window.addEventListener("resize",this.onResize)},beforeDestroy(){window.removeEventListener("resize",this.onResize)},methods:{initThree(){const i=this.$refs.container;this.scene=new Sw,this.scene.background=new ee(328976),this.scene.fog=new Su(328976,.02),this.camera=new En(60,window.innerWidth/window.innerHeight,.1,100),this.camera.position.set(0,10,35),this.camera.lookAt(0,10,0),this.renderer=new bu({antialias:!0,alpha:!1}),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.physicallyCorrectLights=!0,this.renderer.toneMapping=nm,i.appendChild(this.renderer.domElement);const t=new Nw(16777215,.5);this.scene.add(t);const e=new Iw(16768256,2,50);e.position.set(0,22,0),this.scene.add(e);const n=new Fw(16777215,1);n.position.set(10,10,20),this.scene.add(n)},async generateAssets(){this.textures={gift:this.createEmojiTexture("🎁"),santa:this.createEmojiTexture("🎅"),bell:this.createEmojiTexture("🔔"),sock:this.createEmojiTexture("🧦"),tree:this.createEmojiTexture("🎄"),tie:this.createEmojiTexture("👔")},this.geometries={box:new Fs(.8,.8,.8),sphere:new Tu(.5,16,16),tetra:new Eu(.6),plane:new Mo(1,1)},this.baseMaterial=new Aw({roughness:.2,metalness:.6,color:16777215})},createEmojiTexture(i){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.font="100px serif",e.textAlign="center",e.textBaseline="middle",e.fillStyle="white",e.fillText(i,64,64);const n=new Ew(t);return n.needsUpdate=!0,n},createParticles(){[{geo:this.geometries.sphere,color:16711680,count:400},{geo:this.geometries.sphere,color:13938487,count:400},{geo:this.geometries.box,color:65280,count:300},{geo:this.geometries.tetra,color:16777215,count:300},{geo:this.geometries.box,map:this.textures.gift,count:100},{geo:this.geometries.box,map:this.textures.santa,count:50},{geo:this.geometries.box,map:this.textures.bell,count:100},{geo:this.geometries.box,map:this.textures.sock,count:50}].forEach(t=>{const e=this.baseMaterial.clone();t.map?(e.map=t.map,e.transparent=!0):e.color.setHex(t.color);const n=new Tw(t.geo,e,t.count),r=new Float32Array(t.count*3),s=new Float32Array(t.count*3),o=new Float32Array(t.count*3);for(let a=0;a<t.count;a++){const l=Math.random()*Math.PI*2*6,u=Math.random()*20,f=(20-u)*.4*Math.random()+.5,h=Math.cos(l)*f,d=u,_=Math.sin(l)*f;r[a*3]=h,r[a*3+1]=d,r[a*3+2]=_;const x=15+Math.random()*10,p=Math.random()*Math.PI*2,g=Math.acos(2*Math.random()-1);s[a*3]=x*Math.sin(g)*Math.cos(p),s[a*3+1]=x*Math.sin(g)*Math.sin(p)+10,s[a*3+2]=x*Math.cos(g),o[a*3]=Math.random()*Math.PI,this.dummy.position.set(h,d,_),this.dummy.updateMatrix(),n.setMatrixAt(a,this.dummy.matrix)}n.userData={treePos:r,scatterPos:s,randomOffsets:o,count:t.count},this.scene.add(n),this.instances.push(n)})},createPhotoPlaceholders(){["https://picsum.photos/id/101/400/400","https://picsum.photos/id/102/400/400","https://picsum.photos/id/103/400/400","https://picsum.photos/id/104/400/400"].forEach(t=>this.addPhoto(t))},addPhoto(i){const t=new Dw().load(i),e=new xu({map:t,side:Ei}),n=new Mo(1.5,1.5),r=new ii(n,e),s=Math.random()*Math.PI*2,o=Math.random()*18+1,a=(20-o)*.45;r.position.set(Math.cos(s)*a,o,Math.sin(s)*a),r.userData={originalPos:r.position.clone(),scatterPos:new Z((Math.random()-.5)*30,(Math.random()-.5)*30+10,(Math.random()-.5)*30),id:Math.random().toString(36).substr(2,9),url:i},this.scene.add(r),this.photos.push(r)},animate(){if(requestAnimationFrame(this.animate),!!this.scene){if(this.time+=.01,!this.activePhoto){const i=(this.handPosition.x-.5)*4;this.rotationSpeed+=(i-this.rotationSpeed)*.1,this.scene.rotation.y+=this.rotationSpeed*.02}this.instances.forEach(i=>{const{treePos:t,scatterPos:e,count:n,randomOffsets:r}=i.userData;for(let s=0;s<n;s++){const o=s*3,a=t[o],l=t[o+1],u=t[o+2],f=e[o],h=e[o+1],d=e[o+2];let _=a+(f-a)*this.dispersion,x=l+(h-l)*this.dispersion,p=u+(d-u)*this.dispersion;if(this.dispersion>.1){const g=r[o];x+=Math.sin(this.time+g)*.5*this.dispersion,_+=Math.cos(this.time*.5+g)*.2*this.dispersion}this.dummy.position.set(_,x,p),this.dummy.rotation.x=this.time+o,this.dummy.rotation.y=this.time*.5+o,this.dummy.updateMatrix(),i.setMatrixAt(s,this.dummy.matrix)}i.instanceMatrix.needsUpdate=!0}),this.photos.forEach(i=>{var n;if(i===((n=this.activePhoto)==null?void 0:n.mesh))return;const t=i.userData;i.position.lerpVectors(t.originalPos,t.scatterPos,this.dispersion),i.lookAt(this.camera.position);const e=1+Math.sin(this.time*2+i.id)*.1;i.scale.set(e,e,e)}),this.renderer.render(this.scene,this.camera)}},checkInteraction(){this.mouse.x=this.pinchPosition.x*2-1,this.mouse.y=-(this.pinchPosition.y*2)+1,this.raycaster.setFromCamera(this.mouse,this.camera);const i=this.raycaster.intersectObjects(this.photos);if(i.length>0){const t=i[0].object;this.openPhoto(t)}},openPhoto(i){if(this.activePhoto)return;this.interactionPaused=!0;const t=i.userData;this.activePhoto={mesh:i,url:t.url};const e=i.position.clone();e.project(this.camera);const n=(e.x*.5+.5)*window.innerWidth,r=(-(e.y*.5)+.5)*window.innerHeight;this.activePhotoStyle={top:`${r}px`,left:`${n}px`,width:"0px",height:"0px",opacity:0,transform:"translate(-50%, -50%) rotate(0deg)"},this.$nextTick(()=>{const s=[{scale:1,rotation:360,ease:"elastic.out(1, 0.3)"},{scale:1,rotation:-15,ease:"power4.out"},{scale:1,rotation:0,ease:"back.out(1.7)"}],o=s[Math.floor(Math.random()*s.length)];this.activePhotoStyle={top:"50%",left:"50%",width:"60vmin",height:"60vmin",opacity:1,transform:`translate(-50%, -50%) rotate(${o.rotation}deg)`,transition:`all 0.8s ${o.ease}`};const a=document.querySelector(".active-photo-container");a&&so.fromTo(a,{x:n-window.innerWidth/2,y:r-window.innerHeight/2,scale:.1,rotation:0,opacity:.5},{x:0,y:0,scale:1,rotation:o.rotation,opacity:1,duration:1,ease:o.ease})})},closePhoto(){if(!this.activePhoto)return;const i=document.querySelector(".active-photo-container");i?so.to(i,{scale:0,opacity:0,duration:.5,ease:"power2.in",onComplete:()=>{this.activePhoto=null,this.interactionPaused=!1}}):(this.activePhoto=null,this.interactionPaused=!1)},handleFileUpload(i){const t=i.target.files;t.length&&Array.from(t).forEach(e=>{const n=new FileReader;n.onload=r=>{this.addPhoto(r.target.result)},n.readAsDataURL(e)})},toggleFullscreen(){document.fullscreenElement?document.exitFullscreen&&(document.exitFullscreen(),this.isFullscreen=!1):(document.documentElement.requestFullscreen(),this.isFullscreen=!0)},onResize(){this.camera&&this.renderer&&(this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight))}}};var iE=function(){var t=this,e=t._self._c;return e("div",{ref:"container",staticClass:"scene-container"},[t.loading?e("div",{staticClass:"loading"},[t._v("正在生成节日粒子...")]):t._e(),e("div",{staticClass:"ui-layer"},[e("div",{staticClass:"controls"},[e("button",{staticClass:"btn",on:{click:t.toggleFullscreen}},[t._v(" "+t._s(t.isFullscreen?"退出全屏":"全屏沉浸")+" ")]),e("label",{staticClass:"btn upload-btn"},[t._v(" 上传照片 "),e("input",{attrs:{type:"file",multiple:"",accept:"image/*",hidden:""},on:{change:t.handleFileUpload}})])]),e("transition",{attrs:{name:"fade"}},[t.activePhoto?e("div",{staticClass:"active-photo-container",on:{click:t.closePhoto}},[e("div",{staticClass:"photo-glow"}),e("img",{staticClass:"photo-img",style:t.activePhotoStyle,attrs:{src:t.activePhoto.url}})]):t._e()])],1)])},rE=[],sE=$u(nE,iE,rE,!1,null,"49d172d8",null,null);const oE=sE.exports;var xs=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},aE={};(function(){var i;function t(c){var m=0;return function(){return m<c.length?{done:!1,value:c[m++]}:{done:!0}}}var e=typeof Object.defineProperties=="function"?Object.defineProperty:function(c,m,v){return c==Array.prototype||c==Object.prototype||(c[m]=v.value),c};function n(c){c=[typeof globalThis=="object"&&globalThis,c,typeof window=="object"&&window,typeof self=="object"&&self,typeof xs=="object"&&xs];for(var m=0;m<c.length;++m){var v=c[m];if(v&&v.Math==Math)return v}throw Error("Cannot find global object")}var r=n(this);function s(c,m){if(m)t:{var v=r;c=c.split(".");for(var y=0;y<c.length-1;y++){var O=c[y];if(!(O in v))break t;v=v[O]}c=c[c.length-1],y=v[c],m=m(y),m!=y&&m!=null&&e(v,c,{configurable:!0,writable:!0,value:m})}}s("Symbol",function(c){function m(B){if(this instanceof m)throw new TypeError("Symbol is not a constructor");return new v(y+(B||"")+"_"+O++,B)}function v(B,N){this.h=B,e(this,"description",{configurable:!0,writable:!0,value:N})}if(c)return c;v.prototype.toString=function(){return this.h};var y="jscomp_symbol_"+(1e9*Math.random()>>>0)+"_",O=0;return m}),s("Symbol.iterator",function(c){if(c)return c;c=Symbol("Symbol.iterator");for(var m="Array Int8Array Uint8Array Uint8ClampedArray Int16Array Uint16Array Int32Array Uint32Array Float32Array Float64Array".split(" "),v=0;v<m.length;v++){var y=r[m[v]];typeof y=="function"&&typeof y.prototype[c]!="function"&&e(y.prototype,c,{configurable:!0,writable:!0,value:function(){return o(t(this))}})}return c});function o(c){return c={next:c},c[Symbol.iterator]=function(){return this},c}function a(c){var m=typeof Symbol<"u"&&Symbol.iterator&&c[Symbol.iterator];return m?m.call(c):{next:t(c)}}function l(c){if(!(c instanceof Array)){c=a(c);for(var m,v=[];!(m=c.next()).done;)v.push(m.value);c=v}return c}var u=typeof Object.assign=="function"?Object.assign:function(c,m){for(var v=1;v<arguments.length;v++){var y=arguments[v];if(y)for(var O in y)Object.prototype.hasOwnProperty.call(y,O)&&(c[O]=y[O])}return c};s("Object.assign",function(c){return c||u});var f=typeof Object.create=="function"?Object.create:function(c){function m(){}return m.prototype=c,new m},h;if(typeof Object.setPrototypeOf=="function")h=Object.setPrototypeOf;else{var d;t:{var _={a:!0},x={};try{x.__proto__=_,d=x.a;break t}catch{}d=!1}h=d?function(c,m){if(c.__proto__=m,c.__proto__!==m)throw new TypeError(c+" is not extensible");return c}:null}var p=h;function g(c,m){if(c.prototype=f(m.prototype),c.prototype.constructor=c,p)p(c,m);else for(var v in m)if(v!="prototype")if(Object.defineProperties){var y=Object.getOwnPropertyDescriptor(m,v);y&&Object.defineProperty(c,v,y)}else c[v]=m[v];c.ya=m.prototype}function w(){this.m=!1,this.j=null,this.i=void 0,this.h=1,this.v=this.s=0,this.l=null}function T(c){if(c.m)throw new TypeError("Generator is already running");c.m=!0}w.prototype.u=function(c){this.i=c};function S(c,m){c.l={ma:m,na:!0},c.h=c.s||c.v}w.prototype.return=function(c){this.l={return:c},this.h=this.v};function M(c,m,v){return c.h=v,{value:m}}function P(c){this.h=new w,this.i=c}function F(c,m){T(c.h);var v=c.h.j;return v?U(c,"return"in v?v.return:function(y){return{value:y,done:!0}},m,c.h.return):(c.h.return(m),b(c))}function U(c,m,v,y){try{var O=m.call(c.h.j,v);if(!(O instanceof Object))throw new TypeError("Iterator result "+O+" is not an object");if(!O.done)return c.h.m=!1,O;var B=O.value}catch(N){return c.h.j=null,S(c.h,N),b(c)}return c.h.j=null,y.call(c.h,B),b(c)}function b(c){for(;c.h.h;)try{var m=c.i(c.h);if(m)return c.h.m=!1,{value:m.value,done:!1}}catch(v){c.h.i=void 0,S(c.h,v)}if(c.h.m=!1,c.h.l){if(m=c.h.l,c.h.l=null,m.na)throw m.ma;return{value:m.return,done:!0}}return{value:void 0,done:!0}}function C(c){this.next=function(m){return T(c.h),c.h.j?m=U(c,c.h.j.next,m,c.h.u):(c.h.u(m),m=b(c)),m},this.throw=function(m){return T(c.h),c.h.j?m=U(c,c.h.j.throw,m,c.h.u):(S(c.h,m),m=b(c)),m},this.return=function(m){return F(c,m)},this[Symbol.iterator]=function(){return this}}function A(c){function m(y){return c.next(y)}function v(y){return c.throw(y)}return new Promise(function(y,O){function B(N){N.done?y(N.value):Promise.resolve(N.value).then(m,v).then(B,O)}B(c.next())})}function k(c){return A(new C(new P(c)))}s("Promise",function(c){function m(N){this.i=0,this.j=void 0,this.h=[],this.u=!1;var V=this.l();try{N(V.resolve,V.reject)}catch(tt){V.reject(tt)}}function v(){this.h=null}function y(N){return N instanceof m?N:new m(function(V){V(N)})}if(c)return c;v.prototype.i=function(N){if(this.h==null){this.h=[];var V=this;this.j(function(){V.m()})}this.h.push(N)};var O=r.setTimeout;v.prototype.j=function(N){O(N,0)},v.prototype.m=function(){for(;this.h&&this.h.length;){var N=this.h;this.h=[];for(var V=0;V<N.length;++V){var tt=N[V];N[V]=null;try{tt()}catch(ct){this.l(ct)}}}this.h=null},v.prototype.l=function(N){this.j(function(){throw N})},m.prototype.l=function(){function N(ct){return function(pt){tt||(tt=!0,ct.call(V,pt))}}var V=this,tt=!1;return{resolve:N(this.I),reject:N(this.m)}},m.prototype.I=function(N){if(N===this)this.m(new TypeError("A Promise cannot resolve to itself"));else if(N instanceof m)this.L(N);else{t:switch(typeof N){case"object":var V=N!=null;break t;case"function":V=!0;break t;default:V=!1}V?this.F(N):this.s(N)}},m.prototype.F=function(N){var V=void 0;try{V=N.then}catch(tt){this.m(tt);return}typeof V=="function"?this.M(V,N):this.s(N)},m.prototype.m=function(N){this.v(2,N)},m.prototype.s=function(N){this.v(1,N)},m.prototype.v=function(N,V){if(this.i!=0)throw Error("Cannot settle("+N+", "+V+"): Promise already settled in state"+this.i);this.i=N,this.j=V,this.i===2&&this.K(),this.H()},m.prototype.K=function(){var N=this;O(function(){if(N.D()){var V=r.console;typeof V<"u"&&V.error(N.j)}},1)},m.prototype.D=function(){if(this.u)return!1;var N=r.CustomEvent,V=r.Event,tt=r.dispatchEvent;return typeof tt>"u"?!0:(typeof N=="function"?N=new N("unhandledrejection",{cancelable:!0}):typeof V=="function"?N=new V("unhandledrejection",{cancelable:!0}):(N=r.document.createEvent("CustomEvent"),N.initCustomEvent("unhandledrejection",!1,!0,N)),N.promise=this,N.reason=this.j,tt(N))},m.prototype.H=function(){if(this.h!=null){for(var N=0;N<this.h.length;++N)B.i(this.h[N]);this.h=null}};var B=new v;return m.prototype.L=function(N){var V=this.l();N.T(V.resolve,V.reject)},m.prototype.M=function(N,V){var tt=this.l();try{N.call(V,tt.resolve,tt.reject)}catch(ct){tt.reject(ct)}},m.prototype.then=function(N,V){function tt(Et,gt){return typeof Et=="function"?function(zt){try{ct(Et(zt))}catch(Ht){pt(Ht)}}:gt}var ct,pt,Nt=new m(function(Et,gt){ct=Et,pt=gt});return this.T(tt(N,ct),tt(V,pt)),Nt},m.prototype.catch=function(N){return this.then(void 0,N)},m.prototype.T=function(N,V){function tt(){switch(ct.i){case 1:N(ct.j);break;case 2:V(ct.j);break;default:throw Error("Unexpected state: "+ct.i)}}var ct=this;this.h==null?B.i(tt):this.h.push(tt),this.u=!0},m.resolve=y,m.reject=function(N){return new m(function(V,tt){tt(N)})},m.race=function(N){return new m(function(V,tt){for(var ct=a(N),pt=ct.next();!pt.done;pt=ct.next())y(pt.value).T(V,tt)})},m.all=function(N){var V=a(N),tt=V.next();return tt.done?y([]):new m(function(ct,pt){function Nt(zt){return function(Ht){Et[zt]=Ht,gt--,gt==0&&ct(Et)}}var Et=[],gt=0;do Et.push(void 0),gt++,y(tt.value).T(Nt(Et.length-1),pt),tt=V.next();while(!tt.done)})},m});function L(c,m){c instanceof String&&(c+="");var v=0,y=!1,O={next:function(){if(!y&&v<c.length){var B=v++;return{value:m(B,c[B]),done:!1}}return y=!0,{done:!0,value:void 0}}};return O[Symbol.iterator]=function(){return O},O}s("Array.prototype.keys",function(c){return c||function(){return L(this,function(m){return m})}}),s("Array.prototype.fill",function(c){return c||function(m,v,y){var O=this.length||0;for(0>v&&(v=Math.max(0,O+v)),(y==null||y>O)&&(y=O),y=Number(y),0>y&&(y=Math.max(0,O+y)),v=Number(v||0);v<y;v++)this[v]=m;return this}});function E(c){return c||Array.prototype.fill}s("Int8Array.prototype.fill",E),s("Uint8Array.prototype.fill",E),s("Uint8ClampedArray.prototype.fill",E),s("Int16Array.prototype.fill",E),s("Uint16Array.prototype.fill",E),s("Int32Array.prototype.fill",E),s("Uint32Array.prototype.fill",E),s("Float32Array.prototype.fill",E),s("Float64Array.prototype.fill",E),s("Object.is",function(c){return c||function(m,v){return m===v?m!==0||1/m===1/v:m!==m&&v!==v}}),s("Array.prototype.includes",function(c){return c||function(m,v){var y=this;y instanceof String&&(y=String(y));var O=y.length;for(v=v||0,0>v&&(v=Math.max(v+O,0));v<O;v++){var B=y[v];if(B===m||Object.is(B,m))return!0}return!1}}),s("String.prototype.includes",function(c){return c||function(m,v){if(this==null)throw new TypeError("The 'this' value for String.prototype.includes must not be null or undefined");if(m instanceof RegExp)throw new TypeError("First argument to String.prototype.includes must not be a regular expression");return this.indexOf(m,v||0)!==-1}});var R=this||self;function H(c,m){c=c.split(".");var v=R;c[0]in v||typeof v.execScript>"u"||v.execScript("var "+c[0]);for(var y;c.length&&(y=c.shift());)c.length||m===void 0?v[y]&&v[y]!==Object.prototype[y]?v=v[y]:v=v[y]={}:v[y]=m}function G(c){var m;t:{if((m=R.navigator)&&(m=m.userAgent))break t;m=""}return m.indexOf(c)!=-1}var X=Array.prototype.map?function(c,m){return Array.prototype.map.call(c,m,void 0)}:function(c,m){for(var v=c.length,y=Array(v),O=typeof c=="string"?c.split(""):c,B=0;B<v;B++)B in O&&(y[B]=m.call(void 0,O[B],B,c));return y},W={},K=null;function Q(c){var m=c.length,v=3*m/4;v%3?v=Math.floor(v):"=.".indexOf(c[m-1])!=-1&&(v="=.".indexOf(c[m-2])!=-1?v-2:v-1);var y=new Uint8Array(v),O=0;return ut(c,function(B){y[O++]=B}),O!==v?y.subarray(0,O):y}function ut(c,m){function v(tt){for(;y<c.length;){var ct=c.charAt(y++),pt=K[ct];if(pt!=null)return pt;if(!/^[\s\xa0]*$/.test(ct))throw Error("Unknown base64 encoding at char: "+ct)}return tt}j();for(var y=0;;){var O=v(-1),B=v(0),N=v(64),V=v(64);if(V===64&&O===-1)break;m(O<<2|B>>4),N!=64&&(m(B<<4&240|N>>2),V!=64&&m(N<<6&192|V))}}function j(){if(!K){K={};for(var c="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),m=["+/=","+/","-_=","-_.","-_"],v=0;5>v;v++){var y=c.concat(m[v].split(""));W[v]=y;for(var O=0;O<y.length;O++){var B=y[O];K[B]===void 0&&(K[B]=O)}}}}var rt=typeof Uint8Array<"u",lt=!(G("Trident")||G("MSIE"))&&typeof R.btoa=="function";function q(c){if(!lt){var m;m===void 0&&(m=0),j(),m=W[m];for(var v=Array(Math.floor(c.length/3)),y=m[64]||"",O=0,B=0;O<c.length-2;O+=3){var N=c[O],V=c[O+1],tt=c[O+2],ct=m[N>>2];N=m[(N&3)<<4|V>>4],V=m[(V&15)<<2|tt>>6],tt=m[tt&63],v[B++]=ct+N+V+tt}switch(ct=0,tt=y,c.length-O){case 2:ct=c[O+1],tt=m[(ct&15)<<2]||y;case 1:c=c[O],v[B]=m[c>>2]+m[(c&3)<<4|ct>>4]+tt+y}return v.join("")}for(m="";10240<c.length;)m+=String.fromCharCode.apply(null,c.subarray(0,10240)),c=c.subarray(10240);return m+=String.fromCharCode.apply(null,c),btoa(m)}var vt=RegExp("[-_.]","g");function xt(c){switch(c){case"-":return"+";case"_":return"/";case".":return"=";default:return""}}function Mt(c){if(!lt)return Q(c);vt.test(c)&&(c=c.replace(vt,xt)),c=atob(c);for(var m=new Uint8Array(c.length),v=0;v<c.length;v++)m[v]=c.charCodeAt(v);return m}var St;function Rt(){return St||(St=new Uint8Array(0))}var kt={},Vt=typeof Uint8Array.prototype.slice=="function",It=0,te=0;function ln(c){var m=0>c;c=Math.abs(c);var v=c>>>0;c=Math.floor((c-v)/4294967296),m&&(v=a(Ne(v,c)),m=v.next().value,c=v.next().value,v=m),It=v>>>0,te=c>>>0}var $e=typeof BigInt=="function";function Ne(c,m){return m=~m,c?c=~c+1:m+=1,[c,m]}function de(c,m){this.i=c>>>0,this.h=m>>>0}function se(c){if(!c)return vn||(vn=new de(0,0));if(!/^-?\d+$/.test(c))return null;if(16>c.length)ln(Number(c));else if($e)c=BigInt(c),It=Number(c&BigInt(4294967295))>>>0,te=Number(c>>BigInt(32)&BigInt(4294967295));else{var m=+(c[0]==="-");te=It=0;for(var v=c.length,y=m,O=(v-m)%6+m;O<=v;y=O,O+=6)y=Number(c.slice(y,O)),te*=1e6,It=1e6*It+y,4294967296<=It&&(te+=It/4294967296|0,It%=4294967296);m&&(m=a(Ne(It,te)),c=m.next().value,m=m.next().value,It=c,te=m)}return new de(It,te)}var vn;function cn(c,m){return Error("Invalid wire type: "+c+" (at position "+m+")")}function z(){return Error("Failed to read varint, encoding is invalid.")}function D(c,m){return Error("Tried to read past the end of the data "+m+" > "+c)}function st(){throw Error("Invalid UTF8")}function dt(c,m){return m=String.fromCharCode.apply(null,m),c==null?m:c+m}var ht=void 0,_t,Ct=typeof TextDecoder<"u",bt,at=typeof TextEncoder<"u",Ot;function Tt(c){if(c!==kt)throw Error("illegal external caller")}function Dt(c,m){if(Tt(m),this.V=c,c!=null&&c.length===0)throw Error("ByteString should be constructed with non-empty values")}function Pt(){return Ot||(Ot=new Dt(null,kt))}function At(c){Tt(kt);var m=c.V;return m=m==null||rt&&m!=null&&m instanceof Uint8Array?m:typeof m=="string"?Mt(m):null,m==null?m:c.V=m}function Kt(c){if(typeof c=="string")return{buffer:Mt(c),C:!1};if(Array.isArray(c))return{buffer:new Uint8Array(c),C:!1};if(c.constructor===Uint8Array)return{buffer:c,C:!1};if(c.constructor===ArrayBuffer)return{buffer:new Uint8Array(c),C:!1};if(c.constructor===Dt)return{buffer:At(c)||Rt(),C:!0};if(c instanceof Uint8Array)return{buffer:new Uint8Array(c.buffer,c.byteOffset,c.byteLength),C:!1};throw Error("Type not convertible to a Uint8Array, expected a Uint8Array, an ArrayBuffer, a base64 encoded string, a ByteString or an Array of numbers")}function oe(c,m){this.i=null,this.m=!1,this.h=this.j=this.l=0,Te(this,c,m)}function Te(c,m,v){v=v===void 0?{}:v,c.S=v.S===void 0?!1:v.S,m&&(m=Kt(m),c.i=m.buffer,c.m=m.C,c.l=0,c.j=c.i.length,c.h=c.l)}oe.prototype.reset=function(){this.h=this.l};function $(c,m){if(c.h=m,m>c.j)throw D(c.j,m)}function it(c){var m=c.i,v=c.h,y=m[v++],O=y&127;if(y&128&&(y=m[v++],O|=(y&127)<<7,y&128&&(y=m[v++],O|=(y&127)<<14,y&128&&(y=m[v++],O|=(y&127)<<21,y&128&&(y=m[v++],O|=y<<28,y&128&&m[v++]&128&&m[v++]&128&&m[v++]&128&&m[v++]&128&&m[v++]&128)))))throw z();return $(c,v),O}function ft(c,m){if(0>m)throw Error("Tried to read a negative byte length: "+m);var v=c.h,y=v+m;if(y>c.j)throw D(m,c.j-v);return c.h=y,v}var yt=[];function wt(){this.h=[]}wt.prototype.length=function(){return this.h.length},wt.prototype.end=function(){var c=this.h;return this.h=[],c};function ne(c,m,v){for(;0<v||127<m;)c.h.push(m&127|128),m=(m>>>7|v<<25)>>>0,v>>>=7;c.h.push(m)}function ae(c,m){for(;127<m;)c.h.push(m&127|128),m>>>=7;c.h.push(m)}function Ie(c,m){if(yt.length){var v=yt.pop();Te(v,c,m),c=v}else c=new oe(c,m);this.h=c,this.j=this.h.h,this.i=this.l=-1,this.setOptions(m)}Ie.prototype.setOptions=function(c){c=c===void 0?{}:c,this.ca=c.ca===void 0?!1:c.ca},Ie.prototype.reset=function(){this.h.reset(),this.j=this.h.h,this.i=this.l=-1};function xn(c){var m=c.h;if(m.h==m.j)return!1;c.j=c.h.h;var v=it(c.h)>>>0;if(m=v>>>3,v&=7,!(0<=v&&5>=v))throw cn(v,c.j);if(1>m)throw Error("Invalid field number: "+m+" (at position "+c.j+")");return c.l=m,c.i=v,!0}function le(c){switch(c.i){case 0:if(c.i!=0)le(c);else t:{c=c.h;for(var m=c.h,v=m+10,y=c.i;m<v;)if(!(y[m++]&128)){$(c,m);break t}throw z()}break;case 1:c=c.h,$(c,c.h+8);break;case 2:c.i!=2?le(c):(m=it(c.h)>>>0,c=c.h,$(c,c.h+m));break;case 5:c=c.h,$(c,c.h+4);break;case 3:m=c.l;do{if(!xn(c))throw Error("Unmatched start-group tag: stream EOF");if(c.i==4){if(c.l!=m)throw Error("Unmatched end-group tag");break}le(c)}while(1);break;default:throw cn(c.i,c.j)}}var Ge=[];function kn(){this.j=[],this.i=0,this.h=new wt}function Ri(c,m){m.length!==0&&(c.j.push(m),c.i+=m.length)}function el(c,m){if(m=m.R){Ri(c,c.h.end());for(var v=0;v<m.length;v++)Ri(c,At(m[v])||Rt())}}var Zn=typeof Symbol=="function"&&typeof Symbol()=="symbol"?Symbol():void 0;function I(c,m){return Zn?c[Zn]|=m:c.A!==void 0?c.A|=m:(Object.defineProperties(c,{A:{value:m,configurable:!0,writable:!0,enumerable:!1}}),m)}function J(c,m){Zn?c[Zn]&&(c[Zn]&=~m):c.A!==void 0&&(c.A&=~m)}function et(c){var m;return Zn?m=c[Zn]:m=c.A,m??0}function Y(c,m){Zn?c[Zn]=m:c.A!==void 0?c.A=m:Object.defineProperties(c,{A:{value:m,configurable:!0,writable:!0,enumerable:!1}})}function ot(c){return I(c,1),c}function Lt(c,m){Y(m,(c|0)&-51)}function Ft(c,m){Y(m,(c|18)&-41)}var Bt={};function Gt(c){return c!==null&&typeof c=="object"&&!Array.isArray(c)&&c.constructor===Object}var jt,Yt=[];Y(Yt,23),jt=Object.freeze(Yt);function $t(c){if(et(c.o)&2)throw Error("Cannot mutate an immutable Message")}function ge(c){var m=c.length;(m=m?c[m-1]:void 0)&&Gt(m)?m.g=1:(m={},c.push((m.g=1,m)))}function Xe(c){var m=c.i+c.G;return c.B||(c.B=c.o[m]={})}function Ae(c,m){return m===-1?null:m>=c.i?c.B?c.B[m]:void 0:c.o[m+c.G]}function ze(c,m,v,y){$t(c),ce(c,m,v,y)}function ce(c,m,v,y){c.j&&(c.j=void 0),m>=c.i||y?Xe(c)[m]=v:(c.o[m+c.G]=v,(c=c.B)&&m in c&&delete c[m])}function Xt(c,m,v,y){var O=Ae(c,m);Array.isArray(O)||(O=jt);var B=et(O);if(B&1||ot(O),y)B&2||I(O,2),v&1||Object.freeze(O);else{y=!(v&2);var N=B&2;v&1||!N?y&&B&16&&!N&&J(O,16):(O=ot(Array.prototype.slice.call(O)),ce(c,m,O))}return O}function ar(c,m){var v=Ae(c,m),y=v==null?v:typeof v=="number"||v==="NaN"||v==="Infinity"||v==="-Infinity"?Number(v):void 0;return y!=null&&y!==v&&ce(c,m,y),y}function Ce(c,m,v,y,O){c.h||(c.h={});var B=c.h[v],N=Xt(c,v,3,O);if(!B){var V=N;B=[];var tt=!!(et(c.o)&16);N=!!(et(V)&2);var ct=V;!O&&N&&(V=Array.prototype.slice.call(V));for(var pt=N,Nt=0;Nt<V.length;Nt++){var Et=V[Nt],gt=m,zt=!1;if(zt=zt===void 0?!1:zt,Et=Array.isArray(Et)?new gt(Et):zt?new gt:void 0,Et!==void 0){gt=Et.o;var Ht=zt=et(gt);N&&(Ht|=2),tt&&(Ht|=16),Ht!=zt&&Y(gt,Ht),gt=Ht,pt=pt||!!(2&gt),B.push(Et)}}return c.h[v]=B,tt=et(V),m=tt|33,m=pt?m&-9:m|8,tt!=m&&(pt=V,Object.isFrozen(pt)&&(pt=Array.prototype.slice.call(pt)),Y(pt,m),V=pt),ct!==V&&ce(c,v,V),(O||y&&N)&&I(B,2),y&&Object.freeze(B),B}return O||(O=Object.isFrozen(B),y&&!O?Object.freeze(B):!y&&O&&(B=Array.prototype.slice.call(B),c.h[v]=B)),B}function Bn(c,m,v){var y=!!(et(c.o)&2);if(m=Ce(c,m,v,y,y),c=Xt(c,v,3,y),!(y||et(c)&8)){for(y=0;y<m.length;y++){if(v=m[y],et(v.o)&2){var O=Zu(v,!1);O.j=v}else O=v;v!==O&&(m[y]=O,c[y]=O.o)}I(c,8)}return m}function yn(c,m,v){if(v!=null&&typeof v!="number")throw Error("Value of float/double field must be a number|null|undefined, found "+typeof v+": "+v);ze(c,m,v)}function Ii(c,m,v,y,O){$t(c);var B=Ce(c,v,m,!1,!1);return v=y??new v,c=Xt(c,m,2,!1),O!=null?(B.splice(O,0,v),c.splice(O,0,v.o)):(B.push(v),c.push(v.o)),v.C()&&J(c,8),v}function Oi(c,m){return c??m}function ue(c,m,v){return v=v===void 0?0:v,Oi(ar(c,m),v)}var Gn;function zs(c){switch(typeof c){case"number":return isFinite(c)?c:String(c);case"object":if(c)if(Array.isArray(c)){if(et(c)&128)return c=Array.prototype.slice.call(c),ge(c),c}else{if(rt&&c!=null&&c instanceof Uint8Array)return q(c);if(c instanceof Dt){var m=c.V;return m==null?"":typeof m=="string"?m:c.V=q(m)}}}return c}function qe(c,m,v,y){if(c!=null){if(Array.isArray(c))c=lr(c,m,v,y!==void 0);else if(Gt(c)){var O={},B;for(B in c)O[B]=qe(c[B],m,v,y);c=O}else c=m(c,y);return c}}function lr(c,m,v,y){var O=et(c);y=y?!!(O&16):void 0,c=Array.prototype.slice.call(c);for(var B=0;B<c.length;B++)c[B]=qe(c[B],m,v,y);return v(O,c),c}function nl(c){return c.ja===Bt?c.toJSON():zs(c)}function Uo(c,m){c&128&&ge(m)}function Xu(c,m,v){if(v=v===void 0?Ft:v,c!=null){if(rt&&c instanceof Uint8Array)return c.length?new Dt(new Uint8Array(c),kt):Pt();if(Array.isArray(c)){var y=et(c);return y&2?c:m&&!(y&32)&&(y&16||y===0)?(Y(c,y|2),c):(c=lr(c,Xu,y&4?Ft:v,!0),m=et(c),m&4&&m&2&&Object.freeze(c),c)}return c.ja===Bt?Yu(c):c}}function qu(c,m,v,y,O,B,N){if(c=c.h&&c.h[v]){if(y=et(c),y&2?y=c:(B=X(c,Yu),Ft(y,B),Object.freeze(B),y=B),$t(m),N=y==null?jt:ot([]),y!=null){for(B=!!y.length,c=0;c<y.length;c++){var V=y[c];B=B&&!(et(V.o)&2),N[c]=V.o}B=(B?8:0)|1,c=et(N),(c&B)!==B&&(Object.isFrozen(N)&&(N=Array.prototype.slice.call(N)),Y(N,c|B)),m.h||(m.h={}),m.h[v]=y}else m.h&&(m.h[v]=void 0);ce(m,v,N,O)}else ze(m,v,Xu(y,B,N),O)}function Yu(c){return et(c.o)&2||(c=Zu(c,!0),I(c.o,2)),c}function Zu(c,m){var v=c.o,y=[];I(y,16);var O=c.constructor.h;if(O&&y.push(O),O=c.B,O){y.length=v.length,y.fill(void 0,y.length,v.length);var B={};y[y.length-1]=B}et(v)&128&&ge(y),m=m||c.C()?Ft:Lt,B=c.constructor,Gn=y,y=new B(y),Gn=void 0,c.R&&(y.R=c.R.slice()),B=!!(et(v)&16);for(var N=O?v.length-1:v.length,V=0;V<N;V++)qu(c,y,V-c.G,v[V],!1,B,m);if(O)for(var tt in O)qu(c,y,+tt,O[tt],!0,B,m);return y}function un(c,m,v){c==null&&(c=Gn),Gn=void 0;var y=this.constructor.i||0,O=0<y,B=this.constructor.h,N=!1;if(c==null){c=B?[B]:[];var V=48,tt=!0;O&&(y=0,V|=128),Y(c,V)}else{if(!Array.isArray(c)||B&&B!==c[0])throw Error();var ct=V=I(c,0);if((tt=(16&ct)!==0)&&((N=(32&ct)!==0)||(ct|=32)),O){if(128&ct)y=0;else if(0<c.length){var pt=c[c.length-1];if(Gt(pt)&&"g"in pt){y=0,ct|=128,delete pt.g;var Nt=!0,Et;for(Et in pt){Nt=!1;break}Nt&&c.pop()}}}else if(128&ct)throw Error();V!==ct&&Y(c,ct)}this.G=(B?0:-1)-y,this.h=void 0,this.o=c;t:{if(B=this.o.length,y=B-1,B&&(B=this.o[y],Gt(B))){this.B=B,this.i=y-this.G;break t}m!==void 0&&-1<m?(this.i=Math.max(m,y+1-this.G),this.B=void 0):this.i=Number.MAX_VALUE}if(!O&&this.B&&"g"in this.B)throw Error('Unexpected "g" flag in sparse object of message that is not a group type.');if(v){m=tt&&!N&&!0,O=this.i;var gt;for(tt=0;tt<v.length;tt++)N=v[tt],N<O?(N+=this.G,(y=c[N])?Ku(y,m):c[N]=jt):(gt||(gt=Xe(this)),(y=gt[N])?Ku(y,m):gt[N]=jt)}}un.prototype.toJSON=function(){return lr(this.o,nl,Uo)},un.prototype.C=function(){return!!(et(this.o)&2)};function Ku(c,m){if(Array.isArray(c)){var v=et(c),y=1;!m||v&2||(y|=16),(v&y)!==y&&Y(c,v|y)}}un.prototype.ja=Bt,un.prototype.toString=function(){return this.o.toString()};function Ju(c,m,v){if(v){var y={},O;for(O in v){var B=v[O],N=B.qa;N||(y.J=B.wa||B.oa.W,B.ia?(y.aa=rf(B.ia),N=function(V){return function(tt,ct,pt){return V.J(tt,ct,pt,V.aa)}}(y)):B.ka?(y.Z=sf(B.da.P,B.ka),N=function(V){return function(tt,ct,pt){return V.J(tt,ct,pt,V.Z)}}(y)):N=y.J,B.qa=N),N(m,c,B.da),y={J:y.J,aa:y.aa,Z:y.Z}}}el(m,c)}var ko=Symbol();function Qu(c,m,v){return c[ko]||(c[ko]=function(y,O){return m(y,O,v)})}function tf(c){var m=c[ko];if(!m){var v=rl(c);m=function(y,O){return of(y,O,v)},c[ko]=m}return m}function wg(c){var m=c.ia;if(m)return tf(m);if(m=c.va)return Qu(c.da.P,m,c.ka)}function Tg(c){var m=wg(c),v=c.da,y=c.oa.U;return m?function(O,B){return y(O,B,v,m)}:function(O,B){return y(O,B,v)}}function ef(c,m){var v=c[m];return typeof v=="function"&&v.length===0&&(v=v(),c[m]=v),Array.isArray(v)&&(ks in v||Us in v||0<v.length&&typeof v[0]=="function")?v:void 0}function nf(c,m,v,y,O,B){m.P=c[0];var N=1;if(c.length>N&&typeof c[N]!="number"){var V=c[N++];v(m,V)}for(;N<c.length;){v=c[N++];for(var tt=N+1;tt<c.length&&typeof c[tt]!="number";)tt++;switch(V=c[N++],tt-=N,tt){case 0:y(m,v,V);break;case 1:(tt=ef(c,N))?(N++,O(m,v,V,tt)):y(m,v,V,c[N++]);break;case 2:tt=N++,tt=ef(c,tt),O(m,v,V,tt,c[N++]);break;case 3:B(m,v,V,c[N++],c[N++],c[N++]);break;case 4:B(m,v,V,c[N++],c[N++],c[N++],c[N++]);break;default:throw Error("unexpected number of binary field arguments: "+tt)}}return m}var Bo=Symbol();function rf(c){var m=c[Bo];if(!m){var v=il(c);m=function(y,O){return af(y,O,v)},c[Bo]=m}return m}function sf(c,m){var v=c[Bo];return v||(v=function(y,O){return Ju(y,O,m)},c[Bo]=v),v}var Us=Symbol();function Eg(c,m){c.push(m)}function Ag(c,m,v){c.push(m,v.W)}function Cg(c,m,v,y){var O=rf(y),B=il(y).P,N=v.W;c.push(m,function(V,tt,ct){return N(V,tt,ct,B,O)})}function Pg(c,m,v,y,O,B){var N=sf(y,B),V=v.W;c.push(m,function(tt,ct,pt){return V(tt,ct,pt,y,N)})}function il(c){var m=c[Us];return m||(m=nf(c,c[Us]=[],Eg,Ag,Cg,Pg),ks in c&&Us in c&&(c.length=0),m)}var ks=Symbol();function Lg(c,m){c[0]=m}function Dg(c,m,v,y){var O=v.U;c[m]=y?function(B,N,V){return O(B,N,V,y)}:O}function Rg(c,m,v,y,O){var B=v.U,N=tf(y),V=rl(y).P;c[m]=function(tt,ct,pt){return B(tt,ct,pt,V,N,O)}}function Ig(c,m,v,y,O,B,N){var V=v.U,tt=Qu(y,O,B);c[m]=function(ct,pt,Nt){return V(ct,pt,Nt,y,tt,N)}}function rl(c){var m=c[ks];return m||(m=nf(c,c[ks]={},Lg,Dg,Rg,Ig),ks in c&&Us in c&&(c.length=0),m)}function of(c,m,v){for(;xn(m)&&m.i!=4;){var y=m.l,O=v[y];if(!O){var B=v[0];B&&(B=B[y])&&(O=v[y]=Tg(B))}if(!O||!O(m,c,y)){O=m,y=c,B=O.j,le(O);var N=O;if(!N.ca){if(O=N.h.h-B,N.h.h=B,N=N.h,O==0)O=Pt();else{if(B=ft(N,O),N.S&&N.m)O=N.i.subarray(B,B+O);else{N=N.i;var V=B;O=B+O,O=V===O?Rt():Vt?N.slice(V,O):new Uint8Array(N.subarray(V,O))}O=O.length==0?Pt():new Dt(O,kt)}(B=y.R)?B.push(O):y.R=[O]}}}return c}function af(c,m,v){for(var y=v.length,O=y%2==1,B=O?1:0;B<y;B+=2)(0,v[B+1])(m,c,v[B]);Ju(c,m,O?v[0]:void 0)}function Bs(c,m){return{U:c,W:m}}var Kn=Bs(function(c,m,v){if(c.i!==5)return!1;c=c.h;var y=c.i,O=c.h,B=y[O],N=y[O+1],V=y[O+2];return y=y[O+3],$(c,c.h+4),N=(B<<0|N<<8|V<<16|y<<24)>>>0,c=2*(N>>31)+1,B=N>>>23&255,N&=8388607,ze(m,v,B==255?N?NaN:1/0*c:B==0?c*Math.pow(2,-149)*N:c*Math.pow(2,B-150)*(N+Math.pow(2,23))),!0},function(c,m,v){if(m=ar(m,v),m!=null){ae(c.h,8*v+5),c=c.h;var y=+m;y===0?0<1/y?It=te=0:(te=0,It=2147483648):isNaN(y)?(te=0,It=2147483647):(y=(v=0>y?-2147483648:0)?-y:y,34028234663852886e22<y?(te=0,It=(v|2139095040)>>>0):11754943508222875e-54>y?(y=Math.round(y/Math.pow(2,-149)),te=0,It=(v|y)>>>0):(m=Math.floor(Math.log(y)/Math.LN2),y*=Math.pow(2,-m),y=Math.round(8388608*y),16777216<=y&&++m,te=0,It=(v|m+127<<23|y&8388607)>>>0)),v=It,c.h.push(v>>>0&255),c.h.push(v>>>8&255),c.h.push(v>>>16&255),c.h.push(v>>>24&255)}}),Og=Bs(function(c,m,v){if(c.i!==0)return!1;var y=c.h,O=0,B=c=0,N=y.i,V=y.h;do{var tt=N[V++];O|=(tt&127)<<B,B+=7}while(32>B&&tt&128);for(32<B&&(c|=(tt&127)>>4),B=3;32>B&&tt&128;B+=7)tt=N[V++],c|=(tt&127)<<B;if($(y,V),128>tt)y=O>>>0,tt=c>>>0,(c=tt&2147483648)&&(y=~y+1>>>0,tt=~tt>>>0,y==0&&(tt=tt+1>>>0)),y=4294967296*tt+(y>>>0);else throw z();return ze(m,v,c?-y:y),!0},function(c,m,v){m=Ae(m,v),m!=null&&(typeof m=="string"&&se(m),m!=null&&(ae(c.h,8*v),typeof m=="number"?(c=c.h,ln(m),ne(c,It,te)):(v=se(m),ne(c.h,v.i,v.h))))}),Fg=Bs(function(c,m,v){return c.i!==0?!1:(ze(m,v,it(c.h)),!0)},function(c,m,v){if(m=Ae(m,v),m!=null&&m!=null)if(ae(c.h,8*v),c=c.h,v=m,0<=v)ae(c,v);else{for(m=0;9>m;m++)c.h.push(v&127|128),v>>=7;c.h.push(1)}}),lf=Bs(function(c,m,v){if(c.i!==2)return!1;var y=it(c.h)>>>0;c=c.h;var O=ft(c,y);if(c=c.i,Ct){var B=c,N;(N=_t)||(N=_t=new TextDecoder("utf-8",{fatal:!0})),c=O+y,B=O===0&&c===B.length?B:B.subarray(O,c);try{var V=N.decode(B)}catch(Nt){if(ht===void 0){try{N.decode(new Uint8Array([128]))}catch{}try{N.decode(new Uint8Array([97])),ht=!0}catch{ht=!1}}throw!ht&&(_t=void 0),Nt}}else{V=O,y=V+y,O=[];for(var tt=null,ct,pt;V<y;)ct=c[V++],128>ct?O.push(ct):224>ct?V>=y?st():(pt=c[V++],194>ct||(pt&192)!==128?(V--,st()):O.push((ct&31)<<6|pt&63)):240>ct?V>=y-1?st():(pt=c[V++],(pt&192)!==128||ct===224&&160>pt||ct===237&&160<=pt||((B=c[V++])&192)!==128?(V--,st()):O.push((ct&15)<<12|(pt&63)<<6|B&63)):244>=ct?V>=y-2?st():(pt=c[V++],(pt&192)!==128||(ct<<28)+(pt-144)>>30||((B=c[V++])&192)!==128||((N=c[V++])&192)!==128?(V--,st()):(ct=(ct&7)<<18|(pt&63)<<12|(B&63)<<6|N&63,ct-=65536,O.push((ct>>10&1023)+55296,(ct&1023)+56320))):st(),8192<=O.length&&(tt=dt(tt,O),O.length=0);V=dt(tt,O)}return ze(m,v,V),!0},function(c,m,v){if(m=Ae(m,v),m!=null){var y=!1;if(y=y===void 0?!1:y,at){if(y&&/(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])/.test(m))throw Error("Found an unpaired surrogate");m=(bt||(bt=new TextEncoder)).encode(m)}else{for(var O=0,B=new Uint8Array(3*m.length),N=0;N<m.length;N++){var V=m.charCodeAt(N);if(128>V)B[O++]=V;else{if(2048>V)B[O++]=V>>6|192;else{if(55296<=V&&57343>=V){if(56319>=V&&N<m.length){var tt=m.charCodeAt(++N);if(56320<=tt&&57343>=tt){V=1024*(V-55296)+tt-56320+65536,B[O++]=V>>18|240,B[O++]=V>>12&63|128,B[O++]=V>>6&63|128,B[O++]=V&63|128;continue}else N--}if(y)throw Error("Found an unpaired surrogate");V=65533}B[O++]=V>>12|224,B[O++]=V>>6&63|128}B[O++]=V&63|128}}m=O===B.length?B:B.subarray(0,O)}ae(c.h,8*v+2),ae(c.h,m.length),Ri(c,c.h.end()),Ri(c,m)}}),cf=Bs(function(c,m,v,y,O){if(c.i!==2)return!1;m=Ii(m,v,y),v=c.h.j,y=it(c.h)>>>0;var B=c.h.h+y,N=B-v;if(0>=N&&(c.h.j=B,O(m,c,void 0,void 0,void 0),N=B-c.h.h),N)throw Error("Message parsing ended unexpectedly. Expected to read "+(y+" bytes, instead read "+(y-N)+" bytes, either the data ended unexpectedly or the message misreported its own length"));return c.h.h=B,c.h.j=v,!0},function(c,m,v,y,O){if(m=Bn(m,y,v),m!=null)for(y=0;y<m.length;y++){var B=c;ae(B.h,8*v+2);var N=B.h.end();Ri(B,N),N.push(B.i),B=N,O(m[y],c),N=c;var V=B.pop();for(V=N.i+N.h.length()-V;127<V;)B.push(V&127|128),V>>>=7,N.i++;B.push(V),N.i++}});function sl(c){return function(m,v){t:{if(Ge.length){var y=Ge.pop();y.setOptions(v),Te(y.h,m,v),m=y}else m=new Ie(m,v);try{var O=rl(c),B=of(new O.P,m,O);break t}finally{O=m.h,O.i=null,O.m=!1,O.l=0,O.j=0,O.h=0,O.S=!1,m.l=-1,m.i=-1,100>Ge.length&&Ge.push(m)}B=void 0}return B}}function ol(c){return function(){var m=new kn;af(this,m,il(c)),Ri(m,m.h.end());for(var v=new Uint8Array(m.i),y=m.j,O=y.length,B=0,N=0;N<O;N++){var V=y[N];v.set(V,B),B+=V.length}return m.j=[v],v}}function Gr(c){un.call(this,c)}g(Gr,un);var uf=[Gr,1,Fg,2,Kn,3,lf,4,lf];Gr.prototype.l=ol(uf);function al(c){un.call(this,c,-1,Ng)}g(al,un),al.prototype.addClassification=function(c,m){return Ii(this,1,Gr,c,m),this};var Ng=[1],ff=sl([al,1,cf,uf]);function Hr(c){un.call(this,c)}g(Hr,un);var hf=[Hr,1,Kn,2,Kn,3,Kn,4,Kn,5,Kn];Hr.prototype.l=ol(hf);function df(c){un.call(this,c,-1,zg)}g(df,un);var zg=[1],pf=sl([df,1,cf,hf]);function Go(c){un.call(this,c)}g(Go,un);var mf=[Go,1,Kn,2,Kn,3,Kn,4,Kn,5,Kn,6,Og],Ug=sl(mf);Go.prototype.l=ol(mf);function gf(c,m,v){if(v=c.createShader(v===0?c.VERTEX_SHADER:c.FRAGMENT_SHADER),c.shaderSource(v,m),c.compileShader(v),!c.getShaderParameter(v,c.COMPILE_STATUS))throw Error(`Could not compile WebGL shader.

`+c.getShaderInfoLog(v));return v}function _f(c){return Bn(c,Gr,1).map(function(m){var v=Ae(m,1);return{index:v??0,score:ue(m,2),label:Ae(m,3)!=null?Oi(Ae(m,3),""):void 0,displayName:Ae(m,4)!=null?Oi(Ae(m,4),""):void 0}})}function vf(c){return{x:ue(c,1),y:ue(c,2),z:ue(c,3),visibility:ar(c,4)!=null?ue(c,4):void 0}}function xf(c){return c.map(function(m){return Bn(pf(m),Hr,1).map(vf)})}function ll(c,m){this.i=c,this.h=m,this.m=0}function yf(c,m,v){return kg(c,m),typeof c.h.canvas.transferToImageBitmap=="function"?Promise.resolve(c.h.canvas.transferToImageBitmap()):v?Promise.resolve(c.h.canvas):typeof createImageBitmap=="function"?createImageBitmap(c.h.canvas):(c.j===void 0&&(c.j=document.createElement("canvas")),new Promise(function(y){c.j.height=c.h.canvas.height,c.j.width=c.h.canvas.width,c.j.getContext("2d",{}).drawImage(c.h.canvas,0,0,c.h.canvas.width,c.h.canvas.height),y(c.j)}))}function kg(c,m){var v=c.h;if(c.s===void 0){var y=gf(v,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,0),O=gf(v,`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D sampler0;
  void main(){
    gl_FragColor = texture2D(sampler0, vTex);
  }`,1),B=v.createProgram();if(v.attachShader(B,y),v.attachShader(B,O),v.linkProgram(B),!v.getProgramParameter(B,v.LINK_STATUS))throw Error(`Could not compile WebGL program.

`+v.getProgramInfoLog(B));y=c.s=B,v.useProgram(y),O=v.getUniformLocation(y,"sampler0"),c.l={O:v.getAttribLocation(y,"aVertex"),N:v.getAttribLocation(y,"aTex"),xa:O},c.v=v.createBuffer(),v.bindBuffer(v.ARRAY_BUFFER,c.v),v.enableVertexAttribArray(c.l.O),v.vertexAttribPointer(c.l.O,2,v.FLOAT,!1,0,0),v.bufferData(v.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),v.STATIC_DRAW),v.bindBuffer(v.ARRAY_BUFFER,null),c.u=v.createBuffer(),v.bindBuffer(v.ARRAY_BUFFER,c.u),v.enableVertexAttribArray(c.l.N),v.vertexAttribPointer(c.l.N,2,v.FLOAT,!1,0,0),v.bufferData(v.ARRAY_BUFFER,new Float32Array([0,1,0,0,1,0,1,1]),v.STATIC_DRAW),v.bindBuffer(v.ARRAY_BUFFER,null),v.uniform1i(O,0)}y=c.l,v.useProgram(c.s),v.canvas.width=m.width,v.canvas.height=m.height,v.viewport(0,0,m.width,m.height),v.activeTexture(v.TEXTURE0),c.i.bindTexture2d(m.glName),v.enableVertexAttribArray(y.O),v.bindBuffer(v.ARRAY_BUFFER,c.v),v.vertexAttribPointer(y.O,2,v.FLOAT,!1,0,0),v.enableVertexAttribArray(y.N),v.bindBuffer(v.ARRAY_BUFFER,c.u),v.vertexAttribPointer(y.N,2,v.FLOAT,!1,0,0),v.bindFramebuffer(v.DRAW_FRAMEBUFFER?v.DRAW_FRAMEBUFFER:v.FRAMEBUFFER,null),v.clearColor(0,0,0,0),v.clear(v.COLOR_BUFFER_BIT),v.colorMask(!0,!0,!0,!0),v.drawArrays(v.TRIANGLE_FAN,0,4),v.disableVertexAttribArray(y.O),v.disableVertexAttribArray(y.N),v.bindBuffer(v.ARRAY_BUFFER,null),c.i.bindTexture2d(0)}function Bg(c){this.h=c}var Gg=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,9,1,7,0,65,0,253,15,26,11]);function Hg(c,m){return m+c}function Mf(c,m){window[c]=m}function Wg(c){var m=document.createElement("script");return m.setAttribute("src",c),m.setAttribute("crossorigin","anonymous"),new Promise(function(v){m.addEventListener("load",function(){v()},!1),m.addEventListener("error",function(){v()},!1),document.body.appendChild(m)})}function Vg(){return k(function(c){switch(c.h){case 1:return c.s=2,M(c,WebAssembly.instantiate(Gg),4);case 4:c.h=3,c.s=0;break;case 2:return c.s=0,c.l=null,c.return(!1);case 3:return c.return(!0)}})}function cl(c){if(this.h=c,this.listeners={},this.l={},this.L={},this.s={},this.v={},this.M=this.u=this.ga=!0,this.I=Promise.resolve(),this.fa="",this.D={},this.locateFile=c&&c.locateFile||Hg,typeof window=="object")var m=window.location.pathname.toString().substring(0,window.location.pathname.toString().lastIndexOf("/"))+"/";else if(typeof location<"u")m=location.pathname.toString().substring(0,location.pathname.toString().lastIndexOf("/"))+"/";else throw Error("solutions can only be loaded on a web page or in a web worker");if(this.ha=m,c.options){m=a(Object.keys(c.options));for(var v=m.next();!v.done;v=m.next()){v=v.value;var y=c.options[v].default;y!==void 0&&(this.l[v]=typeof y=="function"?y():y)}}}i=cl.prototype,i.close=function(){return this.j&&this.j.delete(),Promise.resolve()};function jg(c){var m,v,y,O,B,N,V,tt,ct,pt,Nt;return k(function(Et){switch(Et.h){case 1:return c.ga?(m=c.h.files===void 0?[]:typeof c.h.files=="function"?c.h.files(c.l):c.h.files,M(Et,Vg(),2)):Et.return();case 2:if(v=Et.i,typeof window=="object")return Mf("createMediapipeSolutionsWasm",{locateFile:c.locateFile}),Mf("createMediapipeSolutionsPackedAssets",{locateFile:c.locateFile}),N=m.filter(function(gt){return gt.data!==void 0}),V=m.filter(function(gt){return gt.data===void 0}),tt=Promise.all(N.map(function(gt){var zt=Ho(c,gt.url);if(gt.path!==void 0){var Ht=gt.path;zt=zt.then(function(pe){return c.overrideFile(Ht,pe),Promise.resolve(pe)})}return zt})),ct=Promise.all(V.map(function(gt){return gt.simd===void 0||gt.simd&&v||!gt.simd&&!v?Wg(c.locateFile(gt.url,c.ha)):Promise.resolve()})).then(function(){var gt,zt,Ht;return k(function(pe){if(pe.h==1)return gt=window.createMediapipeSolutionsWasm,zt=window.createMediapipeSolutionsPackedAssets,Ht=c,M(pe,gt(zt),2);Ht.i=pe.i,pe.h=0})}),pt=function(){return k(function(gt){return c.h.graph&&c.h.graph.url?gt=M(gt,Ho(c,c.h.graph.url),0):(gt.h=0,gt=void 0),gt})}(),M(Et,Promise.all([ct,tt,pt]),7);if(typeof importScripts!="function")throw Error("solutions can only be loaded on a web page or in a web worker");return y=m.filter(function(gt){return gt.simd===void 0||gt.simd&&v||!gt.simd&&!v}).map(function(gt){return c.locateFile(gt.url,c.ha)}),importScripts.apply(null,l(y)),O=c,M(Et,createMediapipeSolutionsWasm(Module),6);case 6:O.i=Et.i,c.m=new OffscreenCanvas(1,1),c.i.canvas=c.m,B=c.i.GL.createContext(c.m,{antialias:!1,alpha:!1,ua:typeof WebGL2RenderingContext<"u"?2:1}),c.i.GL.makeContextCurrent(B),Et.h=4;break;case 7:if(c.m=document.createElement("canvas"),Nt=c.m.getContext("webgl2",{}),!Nt&&(Nt=c.m.getContext("webgl",{}),!Nt))return alert("Failed to create WebGL canvas context when passing video frame."),Et.return();c.K=Nt,c.i.canvas=c.m,c.i.createContext(c.m,!0,!0,{});case 4:c.j=new c.i.SolutionWasm,c.ga=!1,Et.h=0}})}function $g(c){var m,v,y,O,B,N,V,tt;return k(function(ct){if(ct.h==1){if(c.h.graph&&c.h.graph.url&&c.fa===c.h.graph.url)return ct.return();if(c.u=!0,!c.h.graph||!c.h.graph.url){ct.h=2;return}return c.fa=c.h.graph.url,M(ct,Ho(c,c.h.graph.url),3)}for(ct.h!=2&&(m=ct.i,c.j.loadGraph(m)),v=a(Object.keys(c.D)),y=v.next();!y.done;y=v.next())O=y.value,c.j.overrideFile(O,c.D[O]);if(c.D={},c.h.listeners)for(B=a(c.h.listeners),N=B.next();!N.done;N=B.next())V=N.value,Zg(c,V);tt=c.l,c.l={},c.setOptions(tt),ct.h=0})}i.reset=function(){var c=this;return k(function(m){c.j&&(c.j.reset(),c.s={},c.v={}),m.h=0})},i.setOptions=function(c,m){var v=this;if(m=m||this.h.options){for(var y=[],O=[],B={},N=a(Object.keys(c)),V=N.next();!V.done;B={X:B.X,Y:B.Y},V=N.next())if(V=V.value,!(V in this.l&&this.l[V]===c[V])){this.l[V]=c[V];var tt=m[V];tt!==void 0&&(tt.onChange&&(B.X=tt.onChange,B.Y=c[V],y.push(function(ct){return function(){var pt;return k(function(Nt){if(Nt.h==1)return M(Nt,ct.X(ct.Y),2);pt=Nt.i,pt===!0&&(v.u=!0),Nt.h=0})}}(B))),tt.graphOptionXref&&(V=Object.assign({},{calculatorName:"",calculatorIndex:0},tt.graphOptionXref,{valueNumber:tt.type===1?c[V]:0,valueBoolean:tt.type===0?c[V]:!1,valueString:tt.type===2?c[V]:""}),O.push(V)))}(y.length!==0||O.length!==0)&&(this.u=!0,this.H=(this.H===void 0?[]:this.H).concat(O),this.F=(this.F===void 0?[]:this.F).concat(y))}};function Xg(c){var m,v,y,O,B,N,V;return k(function(tt){switch(tt.h){case 1:if(!c.u)return tt.return();if(!c.F){tt.h=2;break}m=a(c.F),v=m.next();case 3:if(v.done){tt.h=5;break}return y=v.value,M(tt,y(),4);case 4:v=m.next(),tt.h=3;break;case 5:c.F=void 0;case 2:if(c.H){for(O=new c.i.GraphOptionChangeRequestList,B=a(c.H),N=B.next();!N.done;N=B.next())V=N.value,O.push_back(V);c.j.changeOptions(O),O.delete(),c.H=void 0}c.u=!1,tt.h=0}})}i.initialize=function(){var c=this;return k(function(m){return m.h==1?M(m,jg(c),2):m.h!=3?M(m,$g(c),3):M(m,Xg(c),0)})};function Ho(c,m){var v,y;return k(function(O){return m in c.L?O.return(c.L[m]):(v=c.locateFile(m,""),y=fetch(v).then(function(B){return B.arrayBuffer()}),c.L[m]=y,O.return(y))})}i.overrideFile=function(c,m){this.j?this.j.overrideFile(c,m):this.D[c]=m},i.clearOverriddenFiles=function(){this.D={},this.j&&this.j.clearOverriddenFiles()},i.send=function(c,m){var v=this,y,O,B,N,V,tt,ct,pt,Nt;return k(function(Et){switch(Et.h){case 1:return v.h.inputs?(y=1e3*(m??performance.now()),M(Et,v.I,2)):Et.return();case 2:return M(Et,v.initialize(),3);case 3:for(O=new v.i.PacketDataList,B=a(Object.keys(c)),N=B.next();!N.done;N=B.next())if(V=N.value,tt=v.h.inputs[V]){t:{var gt=c[V];switch(tt.type){case"video":var zt=v.s[tt.stream];if(zt||(zt=new ll(v.i,v.K),v.s[tt.stream]=zt),zt.m===0&&(zt.m=zt.i.createTexture()),typeof HTMLVideoElement<"u"&&gt instanceof HTMLVideoElement)var Ht=gt.videoWidth,pe=gt.videoHeight;else typeof HTMLImageElement<"u"&&gt instanceof HTMLImageElement?(Ht=gt.naturalWidth,pe=gt.naturalHeight):(Ht=gt.width,pe=gt.height);pe={glName:zt.m,width:Ht,height:pe},Ht=zt.h,Ht.canvas.width=pe.width,Ht.canvas.height=pe.height,Ht.activeTexture(Ht.TEXTURE0),zt.i.bindTexture2d(zt.m),Ht.texImage2D(Ht.TEXTURE_2D,0,Ht.RGBA,Ht.RGBA,Ht.UNSIGNED_BYTE,gt),zt.i.bindTexture2d(0),zt=pe;break t;case"detections":for(zt=v.s[tt.stream],zt||(zt=new Bg(v.i),v.s[tt.stream]=zt),zt.data||(zt.data=new zt.h.DetectionListData),zt.data.reset(gt.length),pe=0;pe<gt.length;++pe){Ht=gt[pe];var fe=zt.data,He=fe.setBoundingBox,Hn=pe,fn=Ht.la,Qt=new Go;if(yn(Qt,1,fn.ra),yn(Qt,2,fn.sa),yn(Qt,3,fn.height),yn(Qt,4,fn.width),yn(Qt,5,fn.rotation),ze(Qt,6,fn.pa),fn=Qt.l(),He.call(fe,Hn,fn),Ht.ea)for(fe=0;fe<Ht.ea.length;++fe){Qt=Ht.ea[fe],He=zt.data,Hn=He.addNormalizedLandmark,fn=pe,Qt=Object.assign({},Qt,{visibility:Qt.visibility?Qt.visibility:0});var We=new Hr;yn(We,1,Qt.x),yn(We,2,Qt.y),yn(We,3,Qt.z),Qt.visibility&&yn(We,4,Qt.visibility),Qt=We.l(),Hn.call(He,fn,Qt)}if(Ht.ba)for(fe=0;fe<Ht.ba.length;++fe)He=zt.data,Hn=He.addClassification,fn=pe,Qt=Ht.ba[fe],We=new Gr,yn(We,2,Qt.score),Qt.index&&ze(We,1,Qt.index),Qt.label&&ze(We,3,Qt.label),Qt.displayName&&ze(We,4,Qt.displayName),Qt=We.l(),Hn.call(He,fn,Qt)}zt=zt.data;break t;default:zt={}}}switch(ct=zt,pt=tt.stream,tt.type){case"video":O.pushTexture2d(Object.assign({},ct,{stream:pt,timestamp:y}));break;case"detections":Nt=ct,Nt.stream=pt,Nt.timestamp=y,O.pushDetectionList(Nt);break;default:throw Error("Unknown input config type: '"+tt.type+"'")}}return v.j.send(O),M(Et,v.I,4);case 4:O.delete(),Et.h=0}})};function qg(c,m,v){var y,O,B,N,V,tt,ct,pt,Nt,Et,gt,zt,Ht,pe;return k(function(fe){switch(fe.h){case 1:if(!v)return fe.return(m);for(y={},O=0,B=a(Object.keys(v)),N=B.next();!N.done;N=B.next())V=N.value,tt=v[V],typeof tt!="string"&&tt.type==="texture"&&m[tt.stream]!==void 0&&++O;1<O&&(c.M=!1),ct=a(Object.keys(v)),N=ct.next();case 2:if(N.done){fe.h=4;break}if(pt=N.value,Nt=v[pt],typeof Nt=="string")return Ht=y,pe=pt,M(fe,Yg(c,pt,m[Nt]),14);if(Et=m[Nt.stream],Nt.type==="detection_list"){if(Et){for(var He=Et.getRectList(),Hn=Et.getLandmarksList(),fn=Et.getClassificationsList(),Qt=[],We=0;We<He.size();++We){var Fi=Ug(He.get(We)),Kg=ue(Fi,1),Jg=ue(Fi,2),Qg=ue(Fi,3),t_=ue(Fi,4),e_=ue(Fi,5,0),Wo=void 0;Wo=Wo===void 0?0:Wo,Fi={la:{ra:Kg,sa:Jg,height:Qg,width:t_,rotation:e_,pa:Oi(Ae(Fi,6),Wo)},ea:Bn(pf(Hn.get(We)),Hr,1).map(vf),ba:_f(ff(fn.get(We)))},Qt.push(Fi)}He=Qt}else He=[];y[pt]=He,fe.h=7;break}if(Nt.type==="proto_list"){if(Et){for(He=Array(Et.size()),Hn=0;Hn<Et.size();Hn++)He[Hn]=Et.get(Hn);Et.delete()}else He=[];y[pt]=He,fe.h=7;break}if(Et===void 0){fe.h=3;break}if(Nt.type==="float_list"){y[pt]=Et,fe.h=7;break}if(Nt.type==="proto"){y[pt]=Et,fe.h=7;break}if(Nt.type!=="texture")throw Error("Unknown output config type: '"+Nt.type+"'");return gt=c.v[pt],gt||(gt=new ll(c.i,c.K),c.v[pt]=gt),M(fe,yf(gt,Et,c.M),13);case 13:zt=fe.i,y[pt]=zt;case 7:Nt.transform&&y[pt]&&(y[pt]=Nt.transform(y[pt])),fe.h=3;break;case 14:Ht[pe]=fe.i;case 3:N=ct.next(),fe.h=2;break;case 4:return fe.return(y)}})}function Yg(c,m,v){var y;return k(function(O){return typeof v=="number"||v instanceof Uint8Array||v instanceof c.i.Uint8BlobList?O.return(v):v instanceof c.i.Texture2dDataOut?(y=c.v[m],y||(y=new ll(c.i,c.K),c.v[m]=y),O.return(yf(y,v,c.M))):O.return(void 0)})}function Zg(c,m){for(var v=m.name||"$",y=[].concat(l(m.wants)),O=new c.i.StringList,B=a(m.wants),N=B.next();!N.done;N=B.next())O.push_back(N.value);B=c.i.PacketListener.implement({onResults:function(V){for(var tt={},ct=0;ct<m.wants.length;++ct)tt[y[ct]]=V.get(ct);var pt=c.listeners[v];pt&&(c.I=qg(c,tt,m.outs).then(function(Nt){Nt=pt(Nt);for(var Et=0;Et<m.wants.length;++Et){var gt=tt[y[Et]];typeof gt=="object"&&gt.hasOwnProperty&&gt.hasOwnProperty("delete")&&gt.delete()}Nt&&(c.I=Nt)}))}}),c.j.attachMultiListener(O,B),O.delete()}i.onResults=function(c,m){this.listeners[m||"$"]=c},H("Solution",cl),H("OptionType",{BOOL:0,NUMBER:1,ta:2,0:"BOOL",1:"NUMBER",2:"STRING"});function bf(c){return c===void 0&&(c=0),c===1?"hand_landmark_full.tflite":"hand_landmark_lite.tflite"}function Sf(c){var m=this;c=c||{},this.h=new cl({locateFile:c.locateFile,files:function(v){return[{url:"hands_solution_packed_assets_loader.js"},{simd:!1,url:"hands_solution_wasm_bin.js"},{simd:!0,url:"hands_solution_simd_wasm_bin.js"},{data:!0,url:bf(v.modelComplexity)}]},graph:{url:"hands.binarypb"},inputs:{image:{type:"video",stream:"input_frames_gpu"}},listeners:[{wants:["multi_hand_landmarks","multi_hand_world_landmarks","image_transformed","multi_handedness"],outs:{image:"image_transformed",multiHandLandmarks:{type:"proto_list",stream:"multi_hand_landmarks",transform:xf},multiHandWorldLandmarks:{type:"proto_list",stream:"multi_hand_world_landmarks",transform:xf},multiHandedness:{type:"proto_list",stream:"multi_handedness",transform:function(v){return v.map(function(y){return _f(ff(y))[0]})}}}}],options:{useCpuInference:{type:0,graphOptionXref:{calculatorType:"InferenceCalculator",fieldName:"use_cpu_inference"},default:typeof window!="object"||window.navigator===void 0?!1:"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"ontouchend"in document},selfieMode:{type:0,graphOptionXref:{calculatorType:"GlScalerCalculator",calculatorIndex:1,fieldName:"flip_horizontal"}},maxNumHands:{type:1,graphOptionXref:{calculatorType:"ConstantSidePacketCalculator",calculatorName:"ConstantSidePacketCalculator",fieldName:"int_value"}},modelComplexity:{type:1,graphOptionXref:{calculatorType:"ConstantSidePacketCalculator",calculatorName:"ConstantSidePacketCalculatorModelComplexity",fieldName:"int_value"},onChange:function(v){var y,O,B;return k(function(N){return N.h==1?(y=bf(v),O="third_party/mediapipe/modules/hand_landmark/"+y,M(N,Ho(m.h,y),2)):(B=N.i,m.h.overrideFile(O,B),N.return(!0))})}},minDetectionConfidence:{type:1,graphOptionXref:{calculatorType:"TensorsToDetectionsCalculator",calculatorName:"handlandmarktrackinggpu__palmdetectiongpu__TensorsToDetectionsCalculator",fieldName:"min_score_thresh"}},minTrackingConfidence:{type:1,graphOptionXref:{calculatorType:"ThresholdingCalculator",calculatorName:"handlandmarktrackinggpu__handlandmarkgpu__ThresholdingCalculator",fieldName:"threshold"}}}})}i=Sf.prototype,i.close=function(){return this.h.close(),Promise.resolve()},i.onResults=function(c){this.h.onResults(c)},i.initialize=function(){var c=this;return k(function(m){return M(m,c.h.initialize(),0)})},i.reset=function(){this.h.reset()},i.send=function(c){var m=this;return k(function(v){return M(v,m.h.send(c),0)})},i.setOptions=function(c){this.h.setOptions(c)},H("Hands",Sf),H("HAND_CONNECTIONS",[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]]),H("VERSION","0.4.1675469240")}).call(xs);var lE={};(function(){function i(A){var k=0;return function(){return k<A.length?{done:!1,value:A[k++]}:{done:!0}}}var t=typeof Object.defineProperties=="function"?Object.defineProperty:function(A,k,L){return A==Array.prototype||A==Object.prototype||(A[k]=L.value),A};function e(A){A=[typeof globalThis=="object"&&globalThis,A,typeof window=="object"&&window,typeof self=="object"&&self,typeof xs=="object"&&xs];for(var k=0;k<A.length;++k){var L=A[k];if(L&&L.Math==Math)return L}throw Error("Cannot find global object")}var n=e(this);function r(A,k){if(k)t:{var L=n;A=A.split(".");for(var E=0;E<A.length-1;E++){var R=A[E];if(!(R in L))break t;L=L[R]}A=A[A.length-1],E=L[A],k=k(E),k!=E&&k!=null&&t(L,A,{configurable:!0,writable:!0,value:k})}}r("Symbol",function(A){function k(H){if(this instanceof k)throw new TypeError("Symbol is not a constructor");return new L(E+(H||"")+"_"+R++,H)}function L(H,G){this.g=H,t(this,"description",{configurable:!0,writable:!0,value:G})}if(A)return A;L.prototype.toString=function(){return this.g};var E="jscomp_symbol_"+(1e9*Math.random()>>>0)+"_",R=0;return k}),r("Symbol.iterator",function(A){if(A)return A;A=Symbol("Symbol.iterator");for(var k="Array Int8Array Uint8Array Uint8ClampedArray Int16Array Uint16Array Int32Array Uint32Array Float32Array Float64Array".split(" "),L=0;L<k.length;L++){var E=n[k[L]];typeof E=="function"&&typeof E.prototype[A]!="function"&&t(E.prototype,A,{configurable:!0,writable:!0,value:function(){return s(i(this))}})}return A});function s(A){return A={next:A},A[Symbol.iterator]=function(){return this},A}function o(A){var k=typeof Symbol<"u"&&Symbol.iterator&&A[Symbol.iterator];return k?k.call(A):{next:i(A)}}function a(){this.i=!1,this.g=null,this.o=void 0,this.j=1,this.m=0,this.h=null}function l(A){if(A.i)throw new TypeError("Generator is already running");A.i=!0}a.prototype.l=function(A){this.o=A};function u(A,k){A.h={F:k,G:!0},A.j=A.m}a.prototype.return=function(A){this.h={return:A},this.j=this.m};function f(A){this.g=new a,this.h=A}function h(A,k){l(A.g);var L=A.g.g;return L?d(A,"return"in L?L.return:function(E){return{value:E,done:!0}},k,A.g.return):(A.g.return(k),_(A))}function d(A,k,L,E){try{var R=k.call(A.g.g,L);if(!(R instanceof Object))throw new TypeError("Iterator result "+R+" is not an object");if(!R.done)return A.g.i=!1,R;var H=R.value}catch(G){return A.g.g=null,u(A.g,G),_(A)}return A.g.g=null,E.call(A.g,H),_(A)}function _(A){for(;A.g.j;)try{var k=A.h(A.g);if(k)return A.g.i=!1,{value:k.value,done:!1}}catch(L){A.g.o=void 0,u(A.g,L)}if(A.g.i=!1,A.g.h){if(k=A.g.h,A.g.h=null,k.G)throw k.F;return{value:k.return,done:!0}}return{value:void 0,done:!0}}function x(A){this.next=function(k){return l(A.g),A.g.g?k=d(A,A.g.g.next,k,A.g.l):(A.g.l(k),k=_(A)),k},this.throw=function(k){return l(A.g),A.g.g?k=d(A,A.g.g.throw,k,A.g.l):(u(A.g,k),k=_(A)),k},this.return=function(k){return h(A,k)},this[Symbol.iterator]=function(){return this}}function p(A){function k(E){return A.next(E)}function L(E){return A.throw(E)}return new Promise(function(E,R){function H(G){G.done?E(G.value):Promise.resolve(G.value).then(k,L).then(H,R)}H(A.next())})}r("Promise",function(A){function k(G){this.h=0,this.i=void 0,this.g=[],this.o=!1;var X=this.j();try{G(X.resolve,X.reject)}catch(W){X.reject(W)}}function L(){this.g=null}function E(G){return G instanceof k?G:new k(function(X){X(G)})}if(A)return A;L.prototype.h=function(G){if(this.g==null){this.g=[];var X=this;this.i(function(){X.l()})}this.g.push(G)};var R=n.setTimeout;L.prototype.i=function(G){R(G,0)},L.prototype.l=function(){for(;this.g&&this.g.length;){var G=this.g;this.g=[];for(var X=0;X<G.length;++X){var W=G[X];G[X]=null;try{W()}catch(K){this.j(K)}}}this.g=null},L.prototype.j=function(G){this.i(function(){throw G})},k.prototype.j=function(){function G(K){return function(Q){W||(W=!0,K.call(X,Q))}}var X=this,W=!1;return{resolve:G(this.A),reject:G(this.l)}},k.prototype.A=function(G){if(G===this)this.l(new TypeError("A Promise cannot resolve to itself"));else if(G instanceof k)this.C(G);else{t:switch(typeof G){case"object":var X=G!=null;break t;case"function":X=!0;break t;default:X=!1}X?this.v(G):this.m(G)}},k.prototype.v=function(G){var X=void 0;try{X=G.then}catch(W){this.l(W);return}typeof X=="function"?this.D(X,G):this.m(G)},k.prototype.l=function(G){this.u(2,G)},k.prototype.m=function(G){this.u(1,G)},k.prototype.u=function(G,X){if(this.h!=0)throw Error("Cannot settle("+G+", "+X+"): Promise already settled in state"+this.h);this.h=G,this.i=X,this.h===2&&this.B(),this.H()},k.prototype.B=function(){var G=this;R(function(){if(G.I()){var X=n.console;typeof X<"u"&&X.error(G.i)}},1)},k.prototype.I=function(){if(this.o)return!1;var G=n.CustomEvent,X=n.Event,W=n.dispatchEvent;return typeof W>"u"?!0:(typeof G=="function"?G=new G("unhandledrejection",{cancelable:!0}):typeof X=="function"?G=new X("unhandledrejection",{cancelable:!0}):(G=n.document.createEvent("CustomEvent"),G.initCustomEvent("unhandledrejection",!1,!0,G)),G.promise=this,G.reason=this.i,W(G))},k.prototype.H=function(){if(this.g!=null){for(var G=0;G<this.g.length;++G)H.h(this.g[G]);this.g=null}};var H=new L;return k.prototype.C=function(G){var X=this.j();G.s(X.resolve,X.reject)},k.prototype.D=function(G,X){var W=this.j();try{G.call(X,W.resolve,W.reject)}catch(K){W.reject(K)}},k.prototype.then=function(G,X){function W(j,rt){return typeof j=="function"?function(lt){try{K(j(lt))}catch(q){Q(q)}}:rt}var K,Q,ut=new k(function(j,rt){K=j,Q=rt});return this.s(W(G,K),W(X,Q)),ut},k.prototype.catch=function(G){return this.then(void 0,G)},k.prototype.s=function(G,X){function W(){switch(K.h){case 1:G(K.i);break;case 2:X(K.i);break;default:throw Error("Unexpected state: "+K.h)}}var K=this;this.g==null?H.h(W):this.g.push(W),this.o=!0},k.resolve=E,k.reject=function(G){return new k(function(X,W){W(G)})},k.race=function(G){return new k(function(X,W){for(var K=o(G),Q=K.next();!Q.done;Q=K.next())E(Q.value).s(X,W)})},k.all=function(G){var X=o(G),W=X.next();return W.done?E([]):new k(function(K,Q){function ut(lt){return function(q){j[lt]=q,rt--,rt==0&&K(j)}}var j=[],rt=0;do j.push(void 0),rt++,E(W.value).s(ut(j.length-1),Q),W=X.next();while(!W.done)})},k});var g=typeof Object.assign=="function"?Object.assign:function(A,k){for(var L=1;L<arguments.length;L++){var E=arguments[L];if(E)for(var R in E)Object.prototype.hasOwnProperty.call(E,R)&&(A[R]=E[R])}return A};r("Object.assign",function(A){return A||g});var w=this||self,T={facingMode:"user",width:640,height:480};function S(A,k){this.video=A,this.i=0,this.h=Object.assign(Object.assign({},T),k)}S.prototype.stop=function(){var A=this,k,L,E,R;return p(new x(new f(function(H){if(A.g){for(k=A.g.getTracks(),L=o(k),E=L.next();!E.done;E=L.next())R=E.value,R.stop();A.g=void 0}H.j=0})))},S.prototype.start=function(){var A=this,k;return p(new x(new f(function(L){return navigator.mediaDevices&&navigator.mediaDevices.getUserMedia||alert("No navigator.mediaDevices.getUserMedia exists."),k=A.h,L.return(navigator.mediaDevices.getUserMedia({video:{facingMode:k.facingMode,width:k.width,height:k.height}}).then(function(E){P(A,E)}).catch(function(E){var R="Failed to acquire camera feed: "+E;throw console.error(R),alert(R),E}))})))};function M(A){window.requestAnimationFrame(function(){F(A)})}function P(A,k){A.g=k,A.video.srcObject=k,A.video.onloadedmetadata=function(){A.video.play(),M(A)}}function F(A){var k=null;A.video.paused||A.video.currentTime===A.i||(A.i=A.video.currentTime,k=A.h.onFrame()),k?k.then(function(){M(A)}):M(A)}var U=["Camera"],b=w;U[0]in b||typeof b.execScript>"u"||b.execScript("var "+U[0]);for(var C;U.length&&(C=U.shift());)U.length||S===void 0?b[C]&&b[C]!==Object.prototype[C]?b=b[C]:b=b[C]={}:b[C]=S}).call(xs);const cE={name:"HandTracker",data(){return{camera:null,hands:null,minimized:!1,statusText:"初始化中...",history:{x:[],y:[]},lastState:"tree",frameCount:0}},mounted(){this.initMediaPipe()},beforeDestroy(){this.camera&&this.camera.stop(),this.hands&&this.hands.close()},methods:{initMediaPipe(){const i=this.$refs.video;this.hands=new aE.Hands({locateFile:t=>`https://cdn.jsdelivr.net/npm/@mediapipe/hands/${t}`}),this.hands.setOptions({maxNumHands:1,modelComplexity:1,minDetectionConfidence:.6,minTrackingConfidence:.6}),this.hands.onResults(this.onResults),this.camera=new lE.Camera(i,{onFrame:async()=>{this.hands&&await this.hands.send({image:i})},width:320,height:240}),this.camera.start()},onResults(i){if(!i.multiHandLandmarks||i.multiHandLandmarks.length===0){this.statusText="未检测到手";return}const t=i.multiHandLandmarks[0];this.drawDebug(i);const e=t[0],n=t[9],r=1-(e.x+n.x)/2,s=(e.y+n.y)/2,o=this.smoothPosition(r,s);this.$emit("position-change",o);const a=this.countExtendedFingers(t),l=t[4],u=t[8],h=this.getDistance(l,u)<.04;let d=this.lastState,_="";if(h){d="pinch",_="👌 捏合选中";const x=1-(l.x+u.x)/2,p=(l.y+u.y)/2;this.$emit("pinch-change",{isPinching:!0,position:{x,y:p}})}else this.$emit("pinch-change",{isPinching:!1}),a<2?(d="tree",_="✊ 聚合 (树)"):a>=3&&(d="scatter",_="🖐️ 散开 (旋转)");this.lastState=d,this.statusText=_,this.$emit("state-change",d)},smoothPosition(i,t){this.history.x.push(i),this.history.y.push(t),this.history.x.length>5&&this.history.x.shift(),this.history.y.length>5&&this.history.y.shift();const n=this.history.x.reduce((s,o)=>s+o,0)/this.history.x.length,r=this.history.y.reduce((s,o)=>s+o,0)/this.history.y.length;return{x:n,y:r}},countExtendedFingers(i){let t=0;return this.getDistance(i[4],i[17])>.15&&t++,i[8].y<i[6].y&&t++,i[12].y<i[10].y&&t++,i[16].y<i[14].y&&t++,i[20].y<i[18].y&&t++,t},getDistance(i,t){return Math.sqrt(Math.pow(i.x-t.x,2)+Math.pow(i.y-t.y,2))},drawDebug(i){const t=this.$refs.canvas,e=t.getContext("2d");if(t.width=320,t.height=240,e.save(),e.clearRect(0,0,t.width,t.height),e.scale(-1,1),e.translate(-t.width,0),i.multiHandLandmarks)for(const n of i.multiHandLandmarks)for(const r of n)e.beginPath(),e.arc(r.x*t.width,r.y*t.height,3,0,2*Math.PI),e.fillStyle="#00FF00",e.fill();e.restore()}}};var uE=function(){var t=this,e=t._self._c;return e("div",{staticClass:"hand-tracker",class:{minimized:t.minimized}},[e("div",{staticClass:"header"},[e("span",[t._v("📷 视觉控制")]),e("button",{on:{click:function(n){t.minimized=!t.minimized}}},[t._v(t._s(t.minimized?"+":"-"))])]),e("div",{directives:[{name:"show",rawName:"v-show",value:!t.minimized,expression:"!minimized"}],staticClass:"video-container"},[e("video",{ref:"video",staticClass:"input_video",attrs:{playsinline:""}}),e("canvas",{ref:"canvas",staticClass:"output_canvas"})]),e("div",{directives:[{name:"show",rawName:"v-show",value:!t.minimized,expression:"!minimized"}],staticClass:"status"},[t._v(" 状态: "+t._s(t.statusText)+" ")])])},fE=[],hE=$u(cE,uE,fE,!1,null,"6856d40c",null,null);const dE=hE.exports;const pE={name:"App",components:{ChristmasTree:oE,HandTracker:dE},data(){return{handState:"tree",handPosition:{x:.5,y:.5},isPinching:!1,pinchPosition:{x:0,y:0}}},methods:{onHandStateChange(i){this.handState=i},onHandPositionChange(i){this.handPosition=i},onPinchChange(i){this.isPinching=i.isPinching,i.position&&(this.pinchPosition=i.position)}}};var mE=function(){var t=this,e=t._self._c;return e("div",{attrs:{id:"app"}},[e("ChristmasTree",{ref:"tree",attrs:{"hand-state":t.handState,"hand-position":t.handPosition,"is-pinching":t.isPinching,"pinch-position":t.pinchPosition}}),e("HandTracker",{on:{"state-change":t.onHandStateChange,"position-change":t.onHandPositionChange,"pinch-change":t.onPinchChange}}),t._m(0)],1)},gE=[function(){var i=this,t=i._self._c;return t("div",{staticClass:"instructions"},[t("p",[i._v("🎄 粒子圣诞树互动指南 🎄")]),t("p",[i._v("🖐️ "),t("b",[i._v("张开手掌")]),i._v("：变成球体并旋转")]),t("p",[i._v("✊ "),t("b",[i._v("握拳")]),i._v("：变回圣诞树")]),t("p",[i._v("👌 "),t("b",[i._v("捏合手指")]),i._v("：选中并查看照片")])])}],_E=$u(pE,mE,gE,!1,null,null,null,null);const vE=_E.exports;new Le({render:i=>i(vE)}).$mount("#app");
