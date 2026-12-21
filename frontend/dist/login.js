(()=>{var n_=Object.create;var qd=Object.defineProperty;var i_=Object.getOwnPropertyDescriptor;var a_=Object.getOwnPropertyNames;var l_=Object.getPrototypeOf,r_=Object.prototype.hasOwnProperty;var sn=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var s_=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of a_(t))!r_.call(e,a)&&a!==n&&qd(e,a,{get:()=>t[a],enumerable:!(i=i_(t,a))||i.enumerable});return e};var Gd=(e,t,n)=>(n=e!=null?n_(l_(e)):{},s_(t||!e||!e.__esModule?qd(n,"default",{value:e,enumerable:!0}):n,e));var nh=sn(N=>{"use strict";/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Io=Symbol.for("react.transitional.element"),o_=Symbol.for("react.portal"),u_=Symbol.for("react.fragment"),c_=Symbol.for("react.strict_mode"),f_=Symbol.for("react.profiler"),d_=Symbol.for("react.consumer"),h_=Symbol.for("react.context"),m_=Symbol.for("react.forward_ref"),p_=Symbol.for("react.suspense"),g_=Symbol.for("react.memo"),Qd=Symbol.for("react.lazy"),y_=Symbol.for("react.activity"),v_=Symbol.for("react.view_transition"),jd=Symbol.iterator;function __(e){return e===null||typeof e!="object"?null:(e=jd&&e[jd]||e["@@iterator"],typeof e=="function"?e:null)}var Zd={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Jd=Object.assign,Fd={};function Oi(e,t,n){this.props=e,this.context=t,this.refs=Fd,this.updater=n||Zd}Oi.prototype.isReactComponent={};Oi.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Oi.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Wd(){}Wd.prototype=Oi.prototype;function Do(e,t,n){this.props=e,this.context=t,this.refs=Fd,this.updater=n||Zd}var Mo=Do.prototype=new Wd;Mo.constructor=Do;Jd(Mo,Oi.prototype);Mo.isPureReactComponent=!0;var Yd=Array.isArray;function Ro(){}var X={H:null,A:null,T:null,S:null},$d=Object.prototype.hasOwnProperty;function Uo(e,t,n){var i=n.ref;return{$$typeof:Io,type:e,key:t,ref:i!==void 0?i:null,props:n}}function E_(e,t){return Uo(e.type,t,e.props)}function Lo(e){return typeof e=="object"&&e!==null&&e.$$typeof===Io}function T_(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Kd=/\/+/g;function wo(e,t){return typeof e=="object"&&e!==null&&e.key!=null?T_(""+e.key):t.toString(36)}function S_(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Ro,Ro):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Ai(e,t,n,i,a){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(l){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case Io:case o_:r=!0;break;case Qd:return r=e._init,Ai(r(e._payload),t,n,i,a)}}if(r)return a=a(e),r=i===""?"."+wo(e,0):i,Yd(a)?(n="",r!=null&&(n=r.replace(Kd,"$&/")+"/"),Ai(a,t,n,"",function(u){return u})):a!=null&&(Lo(a)&&(a=E_(a,n+(a.key==null||e&&e.key===a.key?"":(""+a.key).replace(Kd,"$&/")+"/")+r)),t.push(a)),1;r=0;var s=i===""?".":i+":";if(Yd(e))for(var o=0;o<e.length;o++)i=e[o],l=s+wo(i,o),r+=Ai(i,t,n,l,a);else if(o=__(e),typeof o=="function")for(e=o.call(e),o=0;!(i=e.next()).done;)i=i.value,l=s+wo(i,o++),r+=Ai(i,t,n,l,a);else if(l==="object"){if(typeof e.then=="function")return Ai(S_(e),t,n,i,a);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function ir(e,t,n){if(e==null)return e;var i=[],a=0;return Ai(e,i,"","",function(l){return t.call(n,l,a++)}),i}function b_(e){if(e._status===-1){var t=e._result,n=t();n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var Xd=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function eh(e){var t=X.T,n={};n.types=t!==null?t.types:null,X.T=n;try{var i=e(),a=X.S;a!==null&&a(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(Ro,Xd)}catch(l){Xd(l)}finally{t!==null&&n.types!==null&&(t.types=n.types),X.T=t}}function th(e){var t=X.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else eh(th.bind(null,e))}var A_={map:ir,forEach:function(e,t,n){ir(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ir(e,function(){t++}),t},toArray:function(e){return ir(e,function(t){return t})||[]},only:function(e){if(!Lo(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};N.Activity=y_;N.Children=A_;N.Component=Oi;N.Fragment=u_;N.Profiler=f_;N.PureComponent=Do;N.StrictMode=c_;N.Suspense=p_;N.ViewTransition=v_;N.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=X;N.__COMPILER_RUNTIME={__proto__:null,c:function(e){return X.H.useMemoCache(e)}};N.addTransitionType=th;N.cache=function(e){return function(){return e.apply(null,arguments)}};N.cacheSignal=function(){return null};N.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=Jd({},e.props),a=e.key;if(t!=null)for(l in t.key!==void 0&&(a=""+t.key),t)!$d.call(t,l)||l==="key"||l==="__self"||l==="__source"||l==="ref"&&t.ref===void 0||(i[l]=t[l]);var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){for(var r=Array(l),s=0;s<l;s++)r[s]=arguments[s+2];i.children=r}return Uo(e.type,a,i)};N.createContext=function(e){return e={$$typeof:h_,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:d_,_context:e},e};N.createElement=function(e,t,n){var i,a={},l=null;if(t!=null)for(i in t.key!==void 0&&(l=""+t.key),t)$d.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(a[i]=t[i]);var r=arguments.length-2;if(r===1)a.children=n;else if(1<r){for(var s=Array(r),o=0;o<r;o++)s[o]=arguments[o+2];a.children=s}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)a[i]===void 0&&(a[i]=r[i]);return Uo(e,l,a)};N.createRef=function(){return{current:null}};N.forwardRef=function(e){return{$$typeof:m_,render:e}};N.isValidElement=Lo;N.lazy=function(e){return{$$typeof:Qd,_payload:{_status:-1,_result:e},_init:b_}};N.memo=function(e,t){return{$$typeof:g_,type:e,compare:t===void 0?null:t}};N.startTransition=eh;N.unstable_useCacheRefresh=function(){return X.H.useCacheRefresh()};N.use=function(e){return X.H.use(e)};N.useActionState=function(e,t,n){return X.H.useActionState(e,t,n)};N.useCallback=function(e,t){return X.H.useCallback(e,t)};N.useContext=function(e){return X.H.useContext(e)};N.useDebugValue=function(){};N.useDeferredValue=function(e,t){return X.H.useDeferredValue(e,t)};N.useEffect=function(e,t){return X.H.useEffect(e,t)};N.useEffectEvent=function(e){return X.H.useEffectEvent(e)};N.useId=function(){return X.H.useId()};N.useImperativeHandle=function(e,t,n){return X.H.useImperativeHandle(e,t,n)};N.useInsertionEffect=function(e,t){return X.H.useInsertionEffect(e,t)};N.useLayoutEffect=function(e,t){return X.H.useLayoutEffect(e,t)};N.useMemo=function(e,t){return X.H.useMemo(e,t)};N.useOptimistic=function(e,t){return X.H.useOptimistic(e,t)};N.useReducer=function(e,t,n){return X.H.useReducer(e,t,n)};N.useRef=function(e){return X.H.useRef(e)};N.useState=function(e){return X.H.useState(e)};N.useSyncExternalStore=function(e,t,n){return X.H.useSyncExternalStore(e,t,n)};N.useTransition=function(){return X.H.useTransition()};N.version="19.3.1"});var ar=sn((tO,ih)=>{"use strict";ih.exports=nh()});var hh=sn(F=>{"use strict";/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */function Vo(e,t){var n=e.length;e.push(t);e:for(;0<n;){var i=n-1>>>1,a=e[i];if(0<lr(a,t))e[i]=t,e[n]=a,n=i;else break e}}function vt(e){return e.length===0?null:e[0]}function sr(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var i=0,a=e.length,l=a>>>1;i<l;){var r=2*(i+1)-1,s=e[r],o=r+1,u=e[o];if(0>lr(s,n))o<a&&0>lr(u,s)?(e[i]=u,e[o]=n,i=o):(e[i]=s,e[r]=n,i=r);else if(o<a&&0>lr(u,n))e[i]=u,e[o]=n,i=o;else break e}}return t}function lr(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}F.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(ah=performance,F.unstable_now=function(){return ah.now()}):(zo=Date,lh=zo.now(),F.unstable_now=function(){return zo.now()-lh});var ah,zo,lh,Vt=[],on=[],O_=1,We=null,be=3,Bo=!1,La=!1,za=!1,xo=!1,oh=typeof setTimeout=="function"?setTimeout:null,uh=typeof clearTimeout=="function"?clearTimeout:null,rh=typeof setImmediate<"u"?setImmediate:null;function rr(e){for(var t=vt(on);t!==null;){if(t.callback===null)sr(on);else if(t.startTime<=e)sr(on),t.sortIndex=t.expirationTime,Vo(Vt,t);else break;t=vt(on)}}function Po(e){if(za=!1,rr(e),!La)if(vt(Vt)!==null)La=!0,Ni||(Ni=!0,Ci());else{var t=vt(on);t!==null&&qo(Po,t.startTime-e)}}var Ni=!1,Ha=-1,ch=5,fh=-1;function dh(){return xo?!0:!(F.unstable_now()-fh<ch)}function Ho(){if(xo=!1,Ni){var e=F.unstable_now();fh=e;var t=!0;try{e:{La=!1,za&&(za=!1,uh(Ha),Ha=-1),Bo=!0;var n=be;try{t:{for(rr(e),We=vt(Vt);We!==null&&!(We.expirationTime>e&&dh());){var i=We.callback;if(typeof i=="function"){We.callback=null,be=We.priorityLevel;var a=i(We.expirationTime<=e);if(e=F.unstable_now(),typeof a=="function"){We.callback=a,rr(e),t=!0;break t}We===vt(Vt)&&sr(Vt),rr(e)}else sr(Vt);We=vt(Vt)}if(We!==null)t=!0;else{var l=vt(on);l!==null&&qo(Po,l.startTime-e),t=!1}}break e}finally{We=null,be=n,Bo=!1}t=void 0}}finally{t?Ci():Ni=!1}}}var Ci;typeof rh=="function"?Ci=function(){rh(Ho)}:typeof MessageChannel<"u"?(ko=new MessageChannel,sh=ko.port2,ko.port1.onmessage=Ho,Ci=function(){sh.postMessage(null)}):Ci=function(){oh(Ho,0)};var ko,sh;function qo(e,t){Ha=oh(function(){e(F.unstable_now())},t)}F.unstable_IdlePriority=5;F.unstable_ImmediatePriority=1;F.unstable_LowPriority=4;F.unstable_NormalPriority=3;F.unstable_Profiling=null;F.unstable_UserBlockingPriority=2;F.unstable_cancelCallback=function(e){e.callback=null};F.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ch=0<e?Math.floor(1e3/e):5};F.unstable_getCurrentPriorityLevel=function(){return be};F.unstable_next=function(e){switch(be){case 1:case 2:case 3:var t=3;break;default:t=be}var n=be;be=t;try{return e()}finally{be=n}};F.unstable_requestPaint=function(){xo=!0};F.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=be;be=e;try{return t()}finally{be=n}};F.unstable_scheduleCallback=function(e,t,n){var i=F.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var a=-1;break;case 2:a=250;break;case 5:a=1073741823;break;case 4:a=1e4;break;default:a=5e3}return a=n+a,e={id:O_++,callback:t,priorityLevel:e,startTime:n,expirationTime:a,sortIndex:-1},n>i?(e.sortIndex=n,Vo(on,e),vt(Vt)===null&&e===vt(on)&&(za?(uh(Ha),Ha=-1):za=!0,qo(Po,n-i))):(e.sortIndex=a,Vo(Vt,e),La||Bo||(La=!0,Ni||(Ni=!0,Ci()))),e};F.unstable_shouldYield=dh;F.unstable_wrapCallback=function(e){var t=be;return function(){var n=be;be=t;try{return e.apply(this,arguments)}finally{be=n}}}});var ph=sn((iO,mh)=>{"use strict";mh.exports=hh()});var vh=sn(Ae=>{"use strict";/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var C_=ar();function yh(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function un(){}var Ne={d:{f:un,r:function(){throw Error(yh(522))},D:un,C:un,L:un,m:un,X:un,S:un,M:un},p:0,findDOMNode:null},N_=Symbol.for("react.portal"),w_=Symbol.for("react.recoverable"),gh=Symbol.for("react.optimistic_key");function R_(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:N_,key:i==null?null:i===gh?gh:""+i,children:e,containerInfo:t,implementation:n}}var ka=C_.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function or(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Ae.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ne;Ae.browser=function(e){return{$$typeof:w_,_reason:e}};Ae.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(yh(299));return R_(e,t,null,n)};Ae.flushSync=function(e){var t=ka.T,n=Ne.p;try{if(ka.T=null,Ne.p=2,e)return e()}finally{ka.T=t,Ne.p=n,Ne.d.f()}};Ae.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Ne.d.C(e,t))};Ae.prefetchDNS=function(e){typeof e=="string"&&Ne.d.D(e)};Ae.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=or(n,t.crossOrigin),a=typeof t.integrity=="string"?t.integrity:void 0,l=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Ne.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:a,fetchPriority:l}):n==="script"&&Ne.d.X(e,{crossOrigin:i,integrity:a,fetchPriority:l,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Ae.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=or(t.as,t.crossOrigin);Ne.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Ne.d.M(e)};Ae.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=or(n,t.crossOrigin);Ne.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Ae.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=or(t.as,t.crossOrigin);Ne.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Ne.d.m(e)};Ae.requestFormReset=function(e){Ne.d.r(e)};Ae.unstable_batchedUpdates=function(e,t){return e(t)};Ae.useFormState=function(e,t,n){return ka.H.useFormState(e,t,n)};Ae.useFormStatus=function(){return ka.H.useHostTransitionStatus()};Ae.version="19.3.1"});var Th=sn((lO,Eh)=>{"use strict";function _h(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_h)}catch(e){console.error(e)}}_h(),Eh.exports=vh()});var sv=sn(Gs=>{"use strict";/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ce=ph(),rp=ar(),I_=Th();function _(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function sp(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Al(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function op(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function up(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Sh(e){if(Al(e)!==e)throw Error(_(188))}function D_(e){var t=e.alternate;if(!t){if(t=Al(e),t===null)throw Error(_(188));return t!==e?null:e}for(var n=e,i=t;;){var a=n.return;if(a===null)break;var l=a.alternate;if(l===null){if(i=a.return,i!==null){n=i;continue}break}if(a.child===l.child){for(l=a.child;l;){if(l===n)return Sh(a),e;if(l===i)return Sh(a),t;l=l.sibling}throw Error(_(188))}if(n.return!==i.return)n=a,i=l;else{for(var r=!1,s=a.child;s;){if(s===n){r=!0,n=a,i=l;break}if(s===i){r=!0,i=a,n=l;break}s=s.sibling}if(!r){for(s=l.child;s;){if(s===n){r=!0,n=l,i=a;break}if(s===i){r=!0,i=l,n=a;break}s=s.sibling}if(!r)throw Error(_(189))}}if(n.alternate!==i)throw Error(_(190))}if(n.tag!==3)throw Error(_(188));return n.stateNode.current===n?e:t}function cp(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=cp(e),t!==null)return t;e=e.sibling}return null}function ke(e,t,n,i,a,l){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,a,l)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&ke(e.child,t,n,i,a,l))return!0;e=e.sibling}return!1}function ui(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function bh(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function fp(e){var t=[null,null],n=ui(e);return n===null||dp(t,e,n.child,{foundSelf:!1}),t}function dp(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&dp(e,t,n.child,i))return!0;n=n.sibling}return!1}function ue(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(_(559))}}var Li=null,Eu=null;function M_(e,t,n){return e===n?!0:e===t?(Li=e,!0):!1}function U_(e,t,n){return e===n?(Eu=e,!1):e===t?(Eu!==null&&(Li=e),!0):!1}function Ah(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Tu(e,t,n){for(var i=0,a=e;a;a=n(a))i++;a=0;for(var l=t;l;l=n(l))a++;for(;0<i-a;)e=n(e),i--;for(;0<a-i;)t=n(t),a--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var K=Object.assign,L_=Symbol.for("react.element"),ur=Symbol.for("react.transitional.element"),ja=Symbol.for("react.portal"),zi=Symbol.for("react.fragment"),hp=Symbol.for("react.strict_mode"),Su=Symbol.for("react.profiler"),mp=Symbol.for("react.consumer"),At=Symbol.for("react.context"),Dc=Symbol.for("react.forward_ref"),bu=Symbol.for("react.suspense"),Au=Symbol.for("react.suspense_list"),Mc=Symbol.for("react.memo"),hn=Symbol.for("react.lazy"),Ou=Symbol.for("react.activity"),z_=Symbol.for("react.legacy_hidden"),H_=Symbol.for("react.memo_cache_sentinel"),Cu=Symbol.for("react.view_transition"),k_=Symbol.for("react.recoverable"),Oh=Symbol.iterator;function Va(e){return e===null||typeof e!="object"?null:(e=Oh&&e[Oh]||e["@@iterator"],typeof e=="function"?e:null)}var V_=Symbol.for("react.client.reference");function Nu(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===V_?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case zi:return"Fragment";case Su:return"Profiler";case hp:return"StrictMode";case bu:return"Suspense";case Au:return"SuspenseList";case Ou:return"Activity";case Cu:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case ja:return"Portal";case At:return e.displayName||"Context";case mp:return(e._context.displayName||"Context")+".Consumer";case Dc:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Mc:return t=e.displayName||null,t!==null?t:Nu(e.type)||"Memo";case hn:t=e._payload,e=e._init;try{return Nu(e(t))}catch{}}return null}var Ya=Array.isArray,C=rp.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,V=I_.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Jn={pending:!1,data:null,method:null,action:null},wu=[],Hi=-1;function Dt(e){return{current:e}}function _e(e){0>Hi||(e.current=wu[Hi],wu[Hi]=null,Hi--)}function J(e,t){Hi++,wu[Hi]=e.current,e.current=t}var wt=Dt(null),ol=Dt(null),Sn=Dt(null),Zr=Dt(null);function Jr(e,t){switch(J(Sn,t),J(ol,e),J(wt,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Bm(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Bm(t),e=Hy(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}_e(wt),J(wt,e)}function na(){_e(wt),_e(ol),_e(Sn)}function Ru(e){var t=e.memoizedState;t!==null&&(da._currentValue=t.memoizedState,J(Zr,e)),t=wt.current;var n=Hy(t,e.type);t!==n&&(J(ol,e),J(wt,n))}function Fr(e){ol.current===e&&(_e(wt),_e(ol)),Zr.current===e&&(_e(Zr),da._currentValue=Jn)}var Go,Ch;function fn(e){if(Go===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Go=t&&t[1]||"",Ch=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Go+e+Ch}var jo=!1;function Yo(e,t){if(!e||jo)return"";jo=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var g=function(){throw Error()};if(Object.defineProperty(g.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(g,[])}catch(v){var f=v}Reflect.construct(e,[],g)}else{try{g.call()}catch(v){f=v}g=!1;try{var m=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),g=!0,new e}finally{g&&(m!==void 0?Object.defineProperty(e.prototype,"props",m):delete e.prototype.props)}}}else{try{throw Error()}catch(v){f=v}(g=e())&&typeof g.catch=="function"&&g.catch(function(){})}}catch(v){if(v&&f&&typeof v.stack=="string")return[v.stack,f.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var l=i.DetermineComponentFrameRoot(),r=l[0],s=l[1];if(r&&s){var o=r.split(`
`),u=s.split(`
`);for(a=i=0;i<o.length&&!o[i].includes("DetermineComponentFrameRoot");)i++;for(;a<u.length&&!u[a].includes("DetermineComponentFrameRoot");)a++;if(i===o.length||a===u.length)for(i=o.length-1,a=u.length-1;1<=i&&0<=a&&o[i]!==u[a];)a--;for(;1<=i&&0<=a;i--,a--)if(o[i]!==u[a]){if(i!==1||a!==1)do if(i--,a--,0>a||o[i]!==u[a]){var c=`
`+o[i].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=i&&0<=a);break}}}finally{jo=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?fn(n):""}function B_(e,t){switch(e.tag){case 26:case 27:case 5:return fn(e.type);case 16:return fn("Lazy");case 13:return e.child!==t&&t!==null?fn("Suspense Fallback"):fn("Suspense");case 19:return fn("SuspenseList");case 0:case 15:return Yo(e.type,!1);case 11:return Yo(e.type.render,!1);case 1:return Yo(e.type,!0);case 31:return fn("Activity");case 30:return fn("ViewTransition");default:return""}}function Nh(e){try{var t="",n=null;do t+=B_(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var Iu=Object.prototype.hasOwnProperty,Uc=ce.unstable_scheduleCallback,Ko=ce.unstable_cancelCallback,x_=ce.unstable_shouldYield,P_=ce.unstable_requestPaint,je=ce.unstable_now,q_=ce.unstable_getCurrentPriorityLevel,pp=ce.unstable_ImmediatePriority,gp=ce.unstable_UserBlockingPriority,Wr=ce.unstable_NormalPriority,G_=ce.unstable_LowPriority,yp=ce.unstable_IdlePriority,j_=ce.log,Y_=ce.unstable_setDisableYieldValue,Ol=null,Ye=null;function gn(e){if(typeof j_=="function"&&Y_(e),Ye&&typeof Ye.setStrictMode=="function")try{Ye.setStrictMode(Ol,e)}catch{}}var Ke=Math.clz32?Math.clz32:Q_,K_=Math.log,X_=Math.LN2;function Q_(e){return e>>>=0,e===0?32:31-(K_(e)/X_|0)|0}var cr=256,fr=262144,dr=4194304;function Yn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function As(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var a=0,l=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var s=i&134217727;return s!==0?(i=s&~l,i!==0?a=Yn(i):(r&=s,r!==0?a=Yn(r):n||(n=s&~e,n!==0&&(a=Yn(n))))):(s=i&~l,s!==0?a=Yn(s):r!==0?a=Yn(r):n||(n=i&~e,n!==0&&(a=Yn(n)))),a===0?0:t!==0&&t!==a&&(t&l)===0&&(l=a&-a,n=t&-t,l>=n||l===32&&(n&4194048)!==0)?t:a}function Cl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function vp(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-Ke(n),a=1<<i;t|=e[i],n&=~a}return t}function Z_(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function _p(){var e=dr;return dr<<=1,(dr&62914560)===0&&(dr=4194304),e}function Xo(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Nl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function J_(e,t,n,i,a,l){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,o=e.expirationTimes,u=e.hiddenUpdates;for(n=r&~n;0<n;){var c=31-Ke(n),g=1<<c;s[c]=0,o[c]=-1;var f=u[c];if(f!==null)for(u[c]=null,c=0;c<f.length;c++){var m=f[c];m!==null&&(m.lane&=-536870913)}n&=~g}i!==0&&Ep(e,i,0),l!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=l&~(r&~t))}function Ep(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-Ke(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function Tp(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-Ke(n),a=1<<i;a&t|e[i]&t&&(e[i]|=t),n&=~a}}function Sp(e,t){var n=t&-t;return n=(n&42)!==0?1:Lc(n),(n&(e.suspendedLanes|t))!==0?0:n}function Lc(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function zc(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function bp(){var e=V.p;return e!==0?e:(e=window.event,e===void 0?32:av(e.type))}function wh(e,t){var n=V.p;try{return V.p=e,t()}finally{V.p=n}}var Ft=Math.random().toString(36).slice(2),ye="__reactFiber$"+Ft,Ve="__reactProps$"+Ft,pa="__reactContainer$"+Ft,Rh="__reactEvents$"+Ft,F_="__reactListeners$"+Ft,W_="__reactHandles$"+Ft,Ih="__reactResources$"+Ft,wl="__reactMarker$"+Ft,$r="__reactLoad$"+Ft;function Os(e){delete e[ye],delete e[Ve],delete e[F_],delete e[W_]}function Qn(e){var t;if(t=e[ye])return t;for(var n=e.parentNode;n;){if(t=n[pa]||n[ye]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Xm(e);e!==null;){if(n=e[ye])return n;e=Xm(e)}return t}e=n,n=e.parentNode}return null}function ga(e){if(e=e[ye]||e[pa]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ka(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(_(33))}function Ki(e){var t=e[Ih];return t||(t=e[Ih]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function he(e){e[wl]=!0}function Ap(e){e[$r]=void 0}var Op=new Set,Cp={};function ci(e,t){ia(e,t),ia(e+"Capture",t)}function ia(e,t){for(Cp[e]=t,e=0;e<t.length;e++)Op.add(t[e])}var $_=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Dh={},Mh={};function eE(e){return Iu.call(Mh,e)?!0:Iu.call(Dh,e)?!1:$_.test(e)?Mh[e]=!0:(Dh[e]=!0,!1)}var H=!1;function Uh(){var e=H;return H=!1,e}function Ir(e,t,n){if(eE(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function hr(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Bt(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function xe(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Np(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function tE(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var a=i.get,l=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(r){n=""+r,l.call(this,r)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Du(e){if(!e._valueTracker){var t=Np(e)?"checked":"value";e._valueTracker=tE(e,t,""+e[t])}}function wp(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=Np(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var nE=/[\n"\\]/g;function it(e){return e.replace(nE,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Mu(e,t,n,i,a,l,r,s){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+xe(t)):e.value!==""+xe(t)&&(e.value=""+xe(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?r==="number"&&e.value==t?Qo(e,xe(e.value)):Qo(e,xe(t)):n!=null?Qo(e,xe(n)):i!=null&&e.removeAttribute("value"),a==null&&l!=null&&(e.defaultChecked=!!l),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.name=""+xe(s):e.removeAttribute("name")}function Rp(e,t,n,i,a,l,r,s){if(l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.type=l),t!=null||n!=null){if(!(l!=="submit"&&l!=="reset"||t!=null)){Du(e);return}n=n!=null?""+xe(n):"",t=t!=null?""+xe(t):n,s||t===e.value||(e.value=t),e.defaultValue=t}i=i??a,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=s?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),Du(e)}function Qo(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Xi(e,t,n,i){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&i&&(e[n].defaultSelected=!0)}else{for(n=""+xe(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,i&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function Ip(e,t,n){if(t!=null&&(t=""+xe(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+xe(n):""}function Dp(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(_(92));if(Ya(i)){if(1<i.length)throw Error(_(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=xe(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),Du(e)}function aa(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var iE=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Lh(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||iE.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Mp(e,t,n){if(t!=null&&typeof t!="object")throw Error(_(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",H=!0);for(var a in t)i=t[a],t.hasOwnProperty(a)&&n[a]!==i&&(Lh(e,a,i),H=!0)}else for(var l in t)t.hasOwnProperty(l)&&Lh(e,l,t[l])}function Hc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var aE=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),lE=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Dr(e){return lE.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ot(){}var Uu=null;function kc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ki=null,Qi=null;function zh(e){var t=ga(e);if(t&&(e=t.stateNode)){var n=e[Ve]||null;e:switch(e=t.stateNode,t.type){case"input":if(Mu(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+it(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var a=i[Ve]||null;if(!a)throw Error(_(90));Mu(i,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&wp(i)}break e;case"textarea":Ip(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Xi(e,!!n.multiple,t,!1)}}}var Zo=!1;function Up(e,t,n){if(Zo)return e(t,n);Zo=!0;try{var i=e(t);return i}finally{if(Zo=!1,(ki!==null||Qi!==null)&&(Bs(),ki&&(t=ki,e=Qi,Qi=ki=null,zh(t),e)))for(t=0;t<e.length;t++)zh(e[t])}}function ul(e,t){var n=e.stateNode;if(n===null)return null;var i=n[Ve]||null;if(i===null)return null;n=i[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(_(231,t,typeof n));return n}var Yt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Lu=!1;if(Yt)try{wi={},Object.defineProperty(wi,"passive",{get:function(){Lu=!0}}),window.addEventListener("test",wi,wi),window.removeEventListener("test",wi,wi)}catch{Lu=!1}var wi,yn=null,Vc=null,Mr=null;function Lp(){if(Mr)return Mr;var e,t=Vc,n=t.length,i,a="value"in yn?yn.value:yn.textContent,l=a.length;for(e=0;e<n&&t[e]===a[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===a[l-i];i++);return Mr=a.slice(e,1<i?1-i:void 0)}function Ur(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function mr(){return!0}function Hh(){return!1}function De(e){function t(n,i,a,l,r){this._reactName=n,this._targetInst=a,this.type=i,this.nativeEvent=l,this.target=r,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(n=e[s],this[s]=n?n(l):l[s]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?mr:Hh,this.isPropagationStopped=Hh,this}return K(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=mr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=mr)},persist:function(){},isPersistent:mr}),t}var kn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Cs=De(kn),Rl=K({},kn,{view:0,detail:0}),rE=De(Rl),Jo,Fo,Ba,Ns=K({},Rl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Bc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ba&&(Ba&&e.type==="mousemove"?(Jo=e.screenX-Ba.screenX,Fo=e.screenY-Ba.screenY):Fo=Jo=0,Ba=e),Jo)},movementY:function(e){return"movementY"in e?e.movementY:Fo}}),kh=De(Ns),sE=K({},Ns,{dataTransfer:0}),oE=De(sE),uE=K({},Rl,{relatedTarget:0}),Wo=De(uE),cE=K({},kn,{animationName:0,elapsedTime:0,pseudoElement:0}),fE=De(cE),dE=K({},kn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),hE=De(dE),mE=K({},kn,{data:0}),Vh=De(mE),pE={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},gE={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},yE={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function vE(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=yE[e])?!!t[e]:!1}function Bc(){return vE}var _E=K({},Rl,{key:function(e){if(e.key){var t=pE[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Ur(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?gE[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Bc,charCode:function(e){return e.type==="keypress"?Ur(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ur(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),EE=De(_E),TE=K({},Ns,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Bh=De(TE),SE=K({},kn,{submitter:0}),bE=De(SE),AE=K({},Rl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Bc}),OE=De(AE),CE=K({},kn,{propertyName:0,elapsedTime:0,pseudoElement:0}),NE=De(CE),wE=K({},Ns,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),RE=De(wE),IE=K({},kn,{newState:0,oldState:0,source:0}),DE=De(IE),ME=[9,13,27,32],xc=Yt&&"CompositionEvent"in window,Za=null;Yt&&"documentMode"in document&&(Za=document.documentMode);var UE=Yt&&"TextEvent"in window&&!Za,zp=Yt&&(!xc||Za&&8<Za&&11>=Za),xh=" ",Ph=!1;function Hp(e,t){switch(e){case"keyup":return ME.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function kp(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Vi=!1;function LE(e,t){switch(e){case"compositionend":return kp(t);case"keypress":return t.which!==32?null:(Ph=!0,xh);case"textInput":return e=t.data,e===xh&&Ph?null:e;default:return null}}function zE(e,t){if(Vi)return e==="compositionend"||!xc&&Hp(e,t)?(e=Lp(),Mr=Vc=yn=null,Vi=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return zp&&t.locale!=="ko"?null:t.data;default:return null}}var HE={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function qh(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!HE[e.type]:t==="textarea"}function Vp(e,t,n,i){ki?Qi?Qi.push(i):Qi=[i]:ki=i,t=Ts(t,"onChange"),0<t.length&&(n=new Cs("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var Ja=null,cl=null;function kE(e){Uy(e,0)}function ws(e){var t=Ka(e);if(wp(t))return e}function Gh(e,t){if(e==="change")return t}var Bp=!1;Yt&&(Yt?(gr="oninput"in document,gr||($o=document.createElement("div"),$o.setAttribute("oninput","return;"),gr=typeof $o.oninput=="function"),pr=gr):pr=!1,Bp=pr&&(!document.documentMode||9<document.documentMode));var pr,gr,$o;function jh(){Ja&&(Ja.detachEvent("onpropertychange",xp),cl=Ja=null)}function xp(e){if(e.propertyName==="value"&&ws(cl)){var t=[];Vp(t,cl,e,kc(e)),Up(kE,t)}}function VE(e,t,n){e==="focusin"?(jh(),Ja=t,cl=n,Ja.attachEvent("onpropertychange",xp)):e==="focusout"&&jh()}function BE(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ws(cl)}function xE(e,t){if(e==="click")return ws(t)}function PE(e,t){if(e==="input"||e==="change")return ws(t)}function qE(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Qe=typeof Object.is=="function"?Object.is:qE;function fl(e,t){if(Qe(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var a=n[i];if(!Iu.call(t,a)||!Qe(e[a],t[a]))return!1}return!0}function zu(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Yh(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Kh(e,t){var n=Yh(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Yh(n)}}function Pp(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Pp(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function qp(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=zu(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=zu(e.document)}return t}function Pc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var GE=Yt&&"documentMode"in document&&11>=document.documentMode,Bi=null,Hu=null,Fa=null,ku=!1;function Xh(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ku||Bi==null||Bi!==zu(i)||(i=Bi,"selectionStart"in i&&Pc(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Fa&&fl(Fa,i)||(Fa=i,i=Ts(Hu,"onSelect"),0<i.length&&(t=new Cs("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=Bi)))}function Gn(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var xi={animationend:Gn("Animation","AnimationEnd"),animationiteration:Gn("Animation","AnimationIteration"),animationstart:Gn("Animation","AnimationStart"),transitionrun:Gn("Transition","TransitionRun"),transitionstart:Gn("Transition","TransitionStart"),transitioncancel:Gn("Transition","TransitionCancel"),transitionend:Gn("Transition","TransitionEnd")},eu={},Gp={};Yt&&(Gp=document.createElement("div").style,"AnimationEvent"in window||(delete xi.animationend.animation,delete xi.animationiteration.animation,delete xi.animationstart.animation),"TransitionEvent"in window||delete xi.transitionend.transition);function fi(e){if(eu[e])return eu[e];if(!xi[e])return e;var t=xi[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Gp)return eu[e]=t[n];return e}var jp=fi("animationend"),Yp=fi("animationiteration"),Kp=fi("animationstart"),jE=fi("transitionrun"),YE=fi("transitionstart"),KE=fi("transitioncancel"),Xp=fi("transitionend"),Qp=new Map,Vu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Vu.push("scrollEnd");function pt(e,t){Qp.set(e,t),ci(t,[e])}var XE=0;function Kt(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=mt.identifierPrefix;var n=XE++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function Qh(e){if(e==null||typeof e=="string")return e;var t=null,n=ta;if(n!==null)for(var i=0;i<n.length;i++){var a=e[n[i]];if(a!=null){if(a==="none")return"none";t=t==null?a:t+(" "+a)}}return t??e.default}function Wt(e,t){return e=Qh(e),t=Qh(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var es=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},et=[],Pi=0,qc=0;function Rs(){for(var e=Pi,t=qc=Pi=0;t<e;){var n=et[t];et[t++]=null;var i=et[t];et[t++]=null;var a=et[t];et[t++]=null;var l=et[t];if(et[t++]=null,i!==null&&a!==null){var r=i.pending;r===null?a.next=a:(a.next=r.next,r.next=a),i.pending=a}l!==0&&Zp(n,a,l)}}function Is(e,t,n,i){et[Pi++]=e,et[Pi++]=t,et[Pi++]=n,et[Pi++]=i,qc|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function Gc(e,t,n,i){return Is(e,t,n,i),ts(e)}function di(e,t){return Is(e,null,null,t),ts(e)}function Zp(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var a=!1,l=e.return;l!==null;)l.childLanes|=n,i=l.alternate,i!==null&&(i.childLanes|=n),l.tag===22&&(e=l.stateNode,e===null||e._visibility&1||(a=!0)),e=l,l=l.return;return e.tag===3?(l=e.stateNode,a&&t!==null&&(a=31-Ke(n),e=l.hiddenUpdates,i=e[a],i===null?e[a]=[t]:i.push(t),t.lane=n|536870912),l):null}function ts(e){if(50<sl)throw sl=0,Gr=null,Error(_(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var qi={};function QE(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ze(e,t,n,i){return new QE(e,t,n,i)}function jc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Gt(e,t){var n=e.alternate;return n===null?(n=ze(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Jp(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Lr(e,t,n,i,a,l){var r=0;if(i=e,typeof i=="function")jc(i)&&(r=1);else if(typeof i=="string")r=ES(e,n,wt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(i){case Ou:return e=ze(31,n,t,a),e.elementType=Ou,e.lanes=l,e;case zi:return Fn(n.children,a,l,t);case hp:r=8,a|=24;break;case Su:return e=ze(12,n,t,a|2),e.elementType=Su,e.lanes=l,e;case bu:return e=ze(13,n,t,a),e.elementType=bu,e.lanes=l,e;case Au:return e=ze(19,n,t,a),e.elementType=Au,e.lanes=l,e;case z_:case Cu:return e=a|32,e=ze(30,n,t,e),e.elementType=Cu,e.lanes=l,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case At:r=10;break e;case mp:r=9;break e;case Dc:r=11;break e;case Mc:r=14;break e;case hn:r=16,i=null;break e}r=29,n=Error(_(130,e===null?"null":typeof e,"")),i=null}return t=ze(r,n,t,a),t.elementType=e,t.type=i,t.lanes=l,t}function Fn(e,t,n,i){return e=ze(7,e,i,t),e.lanes=n,e}function tu(e,t,n){return e=ze(6,e,null,t),e.lanes=n,e}function Fp(e){var t=ze(18,null,null,0);return t.stateNode=e,t}function nu(e,t,n){return t=ze(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Zh=new WeakMap;function at(e,t){if(typeof e=="object"&&e!==null){var n=Zh.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Nh(t)},Zh.set(e,t),t)}return{value:e,source:t,stack:Nh(t)}}var Gi=[],ji=0,ns=null,dl=0,tt=[],nt=0,Mn=null,Ct=1,Nt="";function Pt(e,t){Gi[ji++]=dl,Gi[ji++]=ns,ns=e,dl=t}function Wp(e,t,n){tt[nt++]=Ct,tt[nt++]=Nt,tt[nt++]=Mn,Mn=e;var i=Ct;e=Nt;var a=32-Ke(i)-1;i&=~(1<<a),n+=1;var l=32-Ke(t)+a;if(30<l){var r=a-a%5;l=(i&(1<<r)-1).toString(32),i>>=r,a-=r,Ct=1<<32-Ke(t)+a|n<<a|i,Nt=l+e}else Ct=1<<l|n<<a|i,Nt=e}function Ds(e){e.return!==null&&(Pt(e,1),Wp(e,1,0))}function Yc(e){for(;e===ns;)ns=Gi[--ji],Gi[ji]=null,dl=Gi[--ji],Gi[ji]=null;for(;e===Mn;)Mn=tt[--nt],tt[nt]=null,Nt=tt[--nt],tt[nt]=null,Ct=tt[--nt],tt[nt]=null}function $p(e,t){tt[nt++]=Ct,tt[nt++]=Nt,tt[nt++]=Mn,Ct=t.id,Nt=t.overflow,Mn=e}var me=null,Z=null,I=!1,bn=null,lt=!1,Bu=Error(_(519));function Un(e){var t=Error(_(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw hl(at(t,e)),Bu}function Jh(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[ye]=e,t[Ve]=i,n){case"dialog":D("cancel",t),D("close",t);break;case"iframe":case"object":case"embed":D("load",t);break;case"video":case"audio":for(n=0;n<yl.length;n++)D(yl[n],t);break;case"source":D("error",t);break;case"img":case"image":case"link":D("error",t),D("load",t);break;case"details":D("toggle",t);break;case"input":D("invalid",t),Rp(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":D("invalid",t);break;case"textarea":D("invalid",t),Dp(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||zy(t.textContent,n)?(i.popover!=null&&(D("beforetoggle",t),D("toggle",t)),i.onScroll!=null&&D("scroll",t),i.onScrollEnd!=null&&D("scrollend",t),i.onClick!=null&&(t.onclick=Ot),t=!0):t=!1,t||Un(e,!0)}function is(e){for(me=e.return;me;)switch(me.tag){case 5:case 31:case 13:lt=!1;return;case 27:case 3:lt=!0;return;default:me=me.return}}function Ri(e){if(e!==me)return!1;if(!I)return is(e),I=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||bc(e.type,e.memoizedProps)),n=!n),n&&Z&&Un(e),is(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(_(317));Z=Km(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(_(317));Z=Km(e)}else t===27?(t=Z,Vn(e.type)?(e=Nc,Nc=null,Z=e):Z=t):Z=me?rt(e.stateNode.nextSibling):null;return!0}function ti(){Z=me=null,I=!1}function iu(){var e=bn;return e!==null&&(Ue===null?Ue=e:Ue.push.apply(Ue,e),bn=null),e}function hl(e){bn===null?bn=[e]:bn.push(e)}var xu=Dt(null),hi=null,qt=null;function vn(e,t,n){J(xu,t._currentValue),t._currentValue=n}function jt(e){e._currentValue=xu.current,_e(xu)}function zr(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function Pu(e,t,n,i){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var l=a.dependencies;if(l!==null){var r=a.child;l=l.firstContext;e:for(;l!==null;){var s=l;l=a;for(var o=0;o<t.length;o++)if(s.context===t[o]){l.lanes|=n,s=l.alternate,s!==null&&(s.lanes|=n),zr(l.return,n,e),i||(r=null);break e}l=s.next}}else if(a.tag===18){if(r=a.return,r===null)throw Error(_(341));r.lanes|=n,l=r.alternate,l!==null&&(l.lanes|=n),zr(r,n,e),r=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,r=a.alternate,r!==null&&(r.lanes|=n),zr(a.return,n,e),r=a.child,r=r!==null?r.sibling:null):r=a.child;if(r!==null)r.return=a;else for(r=a;r!==null;){if(r===e){r=null;break}if(a=r.sibling,a!==null){a.return=r.return,r=a;break}r=r.return}a=r}}function ni(e,t,n,i){e=null;for(var a=t,l=!1;a!==null;){if(!l){if((a.flags&524288)!==0)l=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var r=a.alternate;if(r===null)throw Error(_(387));if(r=r.memoizedProps,r!==null){var s=a.type;Qe(a.pendingProps.value,r.value)||(e!==null?e.push(s):e=[s])}}else if(a===Zr.current){if(r=a.alternate,r===null)throw Error(_(387));r.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(da):e=[da])}a=a.return}return e!==null&&Pu(t,e,n,i),t.flags|=262144,e!==null}function as(e){for(e=e.firstContext;e!==null;){if(!Qe(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ii(e){hi=e,qt=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ve(e){return eg(hi,e)}function yr(e,t){return hi===null&&ii(e),eg(e,t)}function eg(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},qt===null){if(e===null)throw Error(_(308));qt=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else qt=qt.next=t;return n}var ZE=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},JE=ce.unstable_scheduleCallback,FE=ce.unstable_NormalPriority,le={$$typeof:At,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Kc(){return{controller:new ZE,data:new Map,refCount:0}}function Il(e){e.refCount--,e.refCount===0&&JE(FE,function(){e.controller.abort()})}function Fh(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var Xa=null;function WE(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Wa=null,qu=0,ai=0,Zi=null;function $E(e,t){if(Wa===null){var n=Wa=[];qu=0,ai=Tf(),Zi={status:"pending",value:void 0,then:function(i){n.push(i)}}}return qu++,t.then(Wh,Wh),t}function Wh(){if(--qu===0&&(Xa=null,Wa!==null)){Zi!==null&&(Zi.status="fulfilled");var e=Wa;Wa=null,ai=0,Zi=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function eT(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var a=0;a<n.length;a++)(0,n[a])(t)},function(a){for(i.status="rejected",i.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),i}var $h=C.S;C.S=function(e,t){if(vy=je(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&$E(e,t),Xa!==null)for(var n=ua;n!==null;)Fh(n,Xa),n=n.next;if(n=e.types,n!==null){for(var i=ua;i!==null;)Fh(i,n),i=i.next;if(ai!==0){i=Xa,i===null&&(i=Xa=[]);for(var a=0;a<n.length;a++){var l=n[a];i.indexOf(l)===-1&&i.push(l)}}}$h!==null&&$h(e,t)};var Wn=Dt(null);function Xc(){var e=Wn.current;return e!==null?e:Y.pooledCache}function Hr(e,t){t===null?J(Wn,Wn.current):J(Wn,t.pool)}function tg(){var e=Xc();return e===null?null:{parent:le._currentValue,pool:e}}var ya=Error(_(460)),Qc=Error(_(474)),Ms=Error(_(542)),ls={then:function(){}};function em(e){return e=e.status,e==="fulfilled"||e==="rejected"}function ng(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Ot,Ot),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,nm(e),e===void 0&&!("reason"in t)?Error(_(600)):e;default:if(typeof t.status=="string")t.then(Ot,Ot);else{if(e=Y,e!==null&&100<e.shellSuspendCounter)throw Error(_(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=i}},function(i){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,nm(e),e}throw $n=t,ya}}function Kn(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?($n=n,ya):n}}var $n=null;function tm(){if($n===null)throw Error(_(459));var e=$n;return $n=null,e}function nm(e){if(e===ya||e===Ms)throw Error(_(483))}var Ji=null,ml=0;function vr(e){var t=ml;return ml+=1,Ji===null&&(Ji=[]),ng(Ji,e,t)}function cn(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function _r(e,t){throw t.$$typeof===L_?Error(_(525)):(e=Object.prototype.toString.call(t),Error(_(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function ig(e){function t(h,d){if(e){var p=h.deletions;p===null?(h.deletions=[d],h.flags|=16):p.push(d)}}function n(h,d){if(!e)return null;for(;d!==null;)t(h,d),d=d.sibling;return null}function i(h){for(var d=new Map;h!==null;)h.key===null?d.set(h.index,h):d.set(h.key,h),h=h.sibling;return d}function a(h,d){return h=Gt(h,d),h.index=0,h.sibling=null,h}function l(h,d,p){return h.index=p,e?(p=h.alternate,p!==null?(p=p.index,p<d?(h.flags|=2,d):p):(h.flags|=134217730,d)):(h.flags|=1048576,d)}function r(h){return e&&h.alternate===null&&(h.flags|=134217730),h}function s(h,d,p,y){return d===null||d.tag!==6?(d=tu(p,h.mode,y),d.return=h,d):(d=a(d,p),d.return=h,d)}function o(h,d,p,y){var T=p.type;return T===zi?(h=c(h,d,p.props.children,y,p.key),cn(h,p),h):d!==null&&(d.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===hn&&Kn(T)===d.type)?(d=a(d,p.props),cn(d,p),d.return=h,d):(d=Lr(p.type,p.key,p.props,null,h.mode,y),cn(d,p),d.return=h,d)}function u(h,d,p,y){return d===null||d.tag!==4||d.stateNode.containerInfo!==p.containerInfo||d.stateNode.implementation!==p.implementation?(d=nu(p,h.mode,y),d.return=h,d):(d=a(d,p.children||[]),d.return=h,d)}function c(h,d,p,y,T){return d===null||d.tag!==7?(d=Fn(p,h.mode,y,T),d.return=h,d):(d=a(d,p),d.return=h,d)}function g(h,d,p){if(typeof d=="string"&&d!==""||typeof d=="number"||typeof d=="bigint")return d=tu(""+d,h.mode,p),d.return=h,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case ur:return p=Lr(d.type,d.key,d.props,null,h.mode,p),cn(p,d),p.return=h,p;case ja:return d=nu(d,h.mode,p),d.return=h,d;case hn:return d=Kn(d),g(h,d,p)}if(Ya(d)||Va(d))return d=Fn(d,h.mode,p,null),d.return=h,d;if(typeof d.then=="function")return g(h,vr(d),p);if(d.$$typeof===At)return g(h,yr(h,d),p);_r(h,d)}return null}function f(h,d,p,y){var T=d!==null?d.key:null;if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return T!==null?null:s(h,d,""+p,y);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case ur:return p.key===T?o(h,d,p,y):null;case ja:return p.key===T?u(h,d,p,y):null;case hn:return p=Kn(p),f(h,d,p,y)}if(Ya(p)||Va(p))return T!==null?null:c(h,d,p,y,null);if(typeof p.then=="function")return f(h,d,vr(p),y);if(p.$$typeof===At)return f(h,d,yr(h,p),y);_r(h,p)}return null}function m(h,d,p,y,T){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return h=h.get(p)||null,s(d,h,""+y,T);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ur:return h=h.get(y.key===null?p:y.key)||null,o(d,h,y,T);case ja:return h=h.get(y.key===null?p:y.key)||null,u(d,h,y,T);case hn:return y=Kn(y),m(h,d,p,y,T)}if(Ya(y)||Va(y))return h=h.get(p)||null,c(d,h,y,T,null);if(typeof y.then=="function")return m(h,d,p,vr(y),T);if(y.$$typeof===At)return m(h,d,p,yr(d,y),T);_r(d,y)}return null}function v(h,d,p,y){for(var T=null,U=null,A=d,O=d=0,ie=null;A!==null&&O<p.length;O++){A.index>O?(ie=A,A=null):ie=A.sibling;var z=f(h,A,p[O],y);if(z===null){A===null&&(A=ie);break}e&&A&&z.alternate===null&&t(h,A),d=l(z,d,O),U===null?T=z:U.sibling=z,U=z,A=ie}if(O===p.length)return n(h,A),I&&Pt(h,O),T;if(A===null){for(;O<p.length;O++)A=g(h,p[O],y),A!==null&&(d=l(A,d,O),U===null?T=A:U.sibling=A,U=A);return I&&Pt(h,O),T}for(A=i(A);O<p.length;O++)ie=m(A,h,O,p[O],y),ie!==null&&(e&&(z=ie.alternate,z!==null&&A.delete(z.key===null?O:z.key)),d=l(ie,d,O),U===null?T=ie:U.sibling=ie,U=ie);return e&&A.forEach(function(rn){return t(h,rn)}),I&&Pt(h,O),T}function E(h,d,p,y){if(p==null)throw Error(_(151));for(var T=null,U=null,A=d,O=d=0,ie=null,z=p.next();A!==null&&!z.done;O++,z=p.next()){A.index>O?(ie=A,A=null):ie=A.sibling;var rn=f(h,A,z.value,y);if(rn===null){A===null&&(A=ie);break}e&&A&&rn.alternate===null&&t(h,A),d=l(rn,d,O),U===null?T=rn:U.sibling=rn,U=rn,A=ie}if(z.done)return n(h,A),I&&Pt(h,O),T;if(A===null){for(;!z.done;O++,z=p.next())z=g(h,z.value,y),z!==null&&(d=l(z,d,O),U===null?T=z:U.sibling=z,U=z);return I&&Pt(h,O),T}for(A=i(A);!z.done;O++,z=p.next())z=m(A,h,O,z.value,y),z!==null&&(e&&(ie=z.alternate,ie!==null&&A.delete(ie.key===null?O:ie.key)),d=l(z,d,O),U===null?T=z:U.sibling=z,U=z);return e&&A.forEach(function(t_){return t(h,t_)}),I&&Pt(h,O),T}function b(h,d,p,y){if(typeof p=="object"&&p!==null&&p.type===zi&&p.key===null&&p.props.ref===void 0&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case ur:e:{for(var T=p.key;d!==null;){if(d.key===T){if(T=p.type,T===zi){if(d.tag===7){n(h,d.sibling),y=a(d,p.props.children),cn(y,p),y.return=h,h=y;break e}}else if(d.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===hn&&Kn(T)===d.type){n(h,d.sibling),y=a(d,p.props),cn(y,p),y.return=h,h=y;break e}n(h,d);break}else t(h,d);d=d.sibling}p.type===zi?(y=Fn(p.props.children,h.mode,y,p.key),cn(y,p),y.return=h,h=y):(y=Lr(p.type,p.key,p.props,null,h.mode,y),cn(y,p),y.return=h,h=y)}return r(h);case ja:e:{for(T=p.key;d!==null;){if(d.key===T)if(d.tag===4&&d.stateNode.containerInfo===p.containerInfo&&d.stateNode.implementation===p.implementation){n(h,d.sibling),y=a(d,p.children||[]),y.return=h,h=y;break e}else{n(h,d);break}else t(h,d);d=d.sibling}y=nu(p,h.mode,y),y.return=h,h=y}return r(h);case hn:return p=Kn(p),b(h,d,p,y)}if(Ya(p))return v(h,d,p,y);if(Va(p)){if(T=Va(p),typeof T!="function")throw Error(_(150));return p=T.call(p),E(h,d,p,y)}if(typeof p.then=="function")return b(h,d,vr(p),y);if(p.$$typeof===At)return b(h,d,yr(h,p),y);_r(h,p)}return typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint"?(p=""+p,d!==null&&d.tag===6?(n(h,d.sibling),y=a(d,p),y.return=h,h=y):(n(h,d),y=tu(p,h.mode,y),y.return=h,h=y),r(h)):n(h,d)}return function(h,d,p,y){try{ml=0;var T=b(h,d,p,y);return Ji=null,T}catch(A){if(A===ya||A===Ms)throw A;var U=ze(29,A,null,h.mode);return U.lanes=y,U.return=h,U}}}var li=ig(!0),ag=ig(!1),mn=!1;function Zc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Gu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function An(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function On(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(k&2)!==0){var a=i.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),i.pending=t,t=ts(e),Zp(e,null,n),t}return Is(e,i,t,n),ts(e)}function $a(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,Tp(e,n)}}function au(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var a=null,l=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};l===null?a=l=r:l=l.next=r,n=n.next}while(n!==null);l===null?a=l=t:l=l.next=t}else a=l=t;n={baseState:i.baseState,firstBaseUpdate:a,lastBaseUpdate:l,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var ju=!1;function el(){if(ju){var e=Zi;if(e!==null)throw e}}function tl(e,t,n,i){ju=!1;var a=e.updateQueue;mn=!1;var l=a.firstBaseUpdate,r=a.lastBaseUpdate,s=a.shared.pending;if(s!==null){a.shared.pending=null;var o=s,u=o.next;o.next=null,r===null?l=u:r.next=u,r=o;var c=e.alternate;c!==null&&(c=c.updateQueue,s=c.lastBaseUpdate,s!==r&&(s===null?c.firstBaseUpdate=u:s.next=u,c.lastBaseUpdate=o))}if(l!==null){var g=a.baseState;r=0,c=u=o=null,s=l;do{var f=s.lane&-536870913,m=f!==s.lane;if(m?(L&f)===f:(i&f)===f){f!==0&&f===ai&&(ju=!0),c!==null&&(c=c.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var v=e,E=s;f=t;var b=n;switch(E.tag){case 1:if(v=E.payload,typeof v=="function"){g=v.call(b,g,f);break e}g=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=E.payload,f=typeof v=="function"?v.call(b,g,f):v,f==null)break e;g=K({},g,f);break e;case 2:mn=!0}}f=s.callback,f!==null&&(e.flags|=64,m&&(e.flags|=8192),m=a.callbacks,m===null?a.callbacks=[f]:m.push(f))}else m={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},c===null?(u=c=m,o=g):c=c.next=m,r|=f;if(s=s.next,s===null){if(s=a.shared.pending,s===null)break;m=s,s=m.next,m.next=null,a.lastBaseUpdate=m,a.shared.pending=null}}while(!0);c===null&&(o=g),a.baseState=o,a.firstBaseUpdate=u,a.lastBaseUpdate=c,l===null&&(a.shared.lanes=0),Hn|=r,e.lanes=r,e.memoizedState=g}}function lg(e,t){if(typeof e!="function")throw Error(_(191,e));e.call(t)}function rg(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)lg(n[e],t)}var Ln=Dt(null),rs=Dt(0);function im(e,t){e=Jt,J(rs,e),J(Ln,t),Jt=e|t.baseLanes}function Yu(){J(rs,Jt),J(Ln,Ln.current)}function Jc(){Jt=rs.current,_e(Ln),_e(rs)}var Se=Dt(null),Oe=null;function Cn(e){var t=e.alternate;J(Ee,Ee.current&1),J(Se,e),Oe===null&&(t===null||Ln.current!==null||t.memoizedState!==null)&&(Oe=e)}function Ku(e){J(Ee,Ee.current),J(Se,e),Oe===null&&(Oe=e)}function sg(e){e.tag===22?(J(Ee,Ee.current),J(Se,e),Oe===null&&(Oe=e)):Nn()}function Nn(){J(Ee,Ee.current),J(Se,Se.current)}function Pe(e){_e(Se),Oe===e&&(Oe=null),_e(Ee)}var Ee=Dt(0);function pl(e,t){J(Se,Se.current),J(Ee,t)}function Fc(e){_e(Ee),_e(Se),Oe===e&&(Oe=null)}function ss(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Cc(n)||Of(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Xt=0,w=null,G=null,ae=null,os=!1,Fi=!1,ri=!1,us=0,gl=0,Wi=null,tT=0;function ee(){throw Error(_(321))}function Wc(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Qe(e[n],t[n]))return!1;return!0}function $c(e,t,n,i,a,l){return Xt=l,w=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,C.H=e===null||e.memoizedState===null?Vg:Bg,ri=!1,l=n(i,a),ri=!1,Fi&&(l=ug(t,n,i,a)),og(e),l}function og(e){C.H=cs;var t=G!==null&&G.next!==null;if(Xt=0,ae=G=w=null,os=!1,gl=0,Wi=null,t)throw Error(_(300));e===null||re||(e=e.dependencies,e!==null&&as(e)&&(re=!0))}function ug(e,t,n,i){w=e;var a=0;do{if(Fi&&(Wi=null),gl=0,Fi=!1,25<=a)throw Error(_(301));if(a+=1,ae=G=null,e.updateQueue!=null){var l=e.updateQueue;l.lastEffect=null,l.events=null,l.stores=null,l.memoCache!=null&&(l.memoCache.index=0)}C.H=uT,l=t(n,i)}while(Fi);return l}function nT(){var e=C.H,t=e.useState()[0];return t=typeof t.then=="function"?Dl(t):t,e=e.useState()[0],(G!==null?G.memoizedState:null)!==e&&(w.flags|=1024),t}function ef(){var e=us!==0;return us=0,e}function tf(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function nf(e){if(os){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}os=!1}Xt=0,ae=G=w=null,Fi=!1,gl=us=0,Wi=null}function Ie(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ae===null?w.memoizedState=ae=e:ae=ae.next=e,ae}function ne(){if(G===null){var e=w.alternate;e=e!==null?e.memoizedState:null}else e=G.next;var t=ae===null?w.memoizedState:ae.next;if(t!==null)ae=t,G=e;else{if(e===null)throw w.alternate===null?Error(_(467)):Error(_(310));G=e,e={memoizedState:G.memoizedState,baseState:G.baseState,baseQueue:G.baseQueue,queue:G.queue,next:null},ae===null?w.memoizedState=ae=e:ae=ae.next=e}return ae}function Us(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Dl(e){var t=gl;return gl+=1,Wi===null&&(Wi=[]),e=ng(Wi,e,t),t=w,(ae===null?t.memoizedState:ae.next)===null&&(t=t.alternate,C.H=t===null||t.memoizedState===null?Vg:Bg),e}function Ls(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Dl(e);if(e.$$typeof===k_)return;if(e.$$typeof===At)return ve(e)}throw Error(_(438,String(e)))}function af(e){var t=null,n=w.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=w.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Us(),w.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=H_;return t.index++,n}function Qt(e,t){return typeof t=="function"?t(e):t}function kr(e){var t=ne();return lf(t,G,e)}function lf(e,t,n){var i=e.queue;if(i===null)throw Error(_(311));i.lastRenderedReducer=n;var a=e.baseQueue,l=i.pending;if(l!==null){if(a!==null){var r=a.next;a.next=l.next,l.next=r}t.baseQueue=a=l,i.pending=null}if(l=e.baseState,a===null)e.memoizedState=l;else{t=a.next;var s=r=null,o=null,u=t,c=!1;do{var g=u.lane&-536870913;if(g!==u.lane?(L&g)===g:(Xt&g)===g){var f=u.revertLane;if(f===0)o!==null&&(o=o.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),g===ai&&(c=!0);else if((Xt&f)===f){u=u.next,f===ai&&(c=!0);continue}else g={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},o===null?(s=o=g,r=l):o=o.next=g,w.lanes|=f,Hn|=f;g=u.action,ri&&n(l,g),l=u.hasEagerState?u.eagerState:n(l,g)}else f={lane:g,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},o===null?(s=o=f,r=l):o=o.next=f,w.lanes|=g,Hn|=g;u=u.next}while(u!==null&&u!==t);if(o===null?r=l:o.next=s,!Qe(l,e.memoizedState)&&(re=!0,c&&(n=Zi,n!==null)))throw n;e.memoizedState=l,e.baseState=r,e.baseQueue=o,i.lastRenderedState=l}return a===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function lu(e){var t=ne(),n=t.queue;if(n===null)throw Error(_(311));n.lastRenderedReducer=e;var i=n.dispatch,a=n.pending,l=t.memoizedState;if(a!==null){n.pending=null;var r=a=a.next;do l=e(l,r.action),r=r.next;while(r!==a);Qe(l,t.memoizedState)||(re=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),n.lastRenderedState=l}return[l,i]}function cg(e,t,n){var i=w,a=ne(),l=I;if(l){if(n===void 0)throw Error(_(407));n=n()}else n=t();var r=!Qe((G||a).memoizedState,n);if(r&&(a.memoizedState=n,re=!0),a=a.queue,rf(hg.bind(null,i,a,e),[e]),e=a.getSnapshot!==t||r||ae!==null&&(ae.memoizedState.tag&1)!==0,la(e?9:8,{destroy:void 0},dg.bind(null,i,a,n,t),null),e){if(i.flags|=2048,Y===null)throw Error(_(349));l||(Xt&127)!==0||fg(i,t,n)}return n}function fg(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=w.updateQueue,t===null?(t=Us(),w.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function dg(e,t,n,i){t.value=n,t.getSnapshot=i,mg(t)&&pg(e)}function hg(e,t,n){return n(function(){mg(t)&&pg(e)})}function mg(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Qe(e,n)}catch{return!0}}function pg(e){var t=di(e,2);t!==null&&He(t,e,2)}function Xu(e){var t=Ie();if(typeof e=="function"){var n=e;if(e=n(),ri){gn(!0);try{n()}finally{gn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qt,lastRenderedState:e},t}function gg(e,t,n,i){return e.baseState=n,lf(e,G,typeof i=="function"?i:Qt)}function iT(e,t,n,i,a){if(Hs(e))throw Error(_(485));if(e=t.action,e!==null){var l={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){l.listeners.push(r)}};C.T!==null?n(!0):l.isTransition=!1,i(l),n=t.pending,n===null?(l.next=t.pending=l,yg(t,l)):(l.next=n.next,t.pending=n.next=l)}}function yg(e,t){var n=t.action,i=t.payload,a=e.state;if(t.isTransition){var l=C.T,r={};r.types=l!==null?l.types:null,C.T=r;try{var s=n(a,i),o=C.S;o!==null&&o(r,s),am(e,t,s)}catch(u){Qu(e,t,u)}finally{l!==null&&r.types!==null&&(l.types=r.types),C.T=l}}else try{l=n(a,i),am(e,t,l)}catch(u){Qu(e,t,u)}}function am(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){lm(e,t,i)},function(i){return Qu(e,t,i)}):lm(e,t,n)}function lm(e,t,n){t.status="fulfilled",t.value=n,vg(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,yg(e,n)))}function Qu(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,vg(t),t=t.next;while(t!==i)}e.action=null}function vg(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function _g(e,t){return t}function rm(e,t){if(I){var n=Y.formState;if(n!==null){e:{var i=w;if(I){if(Z){t:{for(var a=Z,l=lt;a.nodeType!==8;){if(!l){a=null;break t}if(a=rt(a.nextSibling),a===null){a=null;break t}}l=a.data,a=l==="F!"||l==="F"?a:null}if(a){Z=rt(a.nextSibling),i=a.data==="F!";break e}}Un(i)}i=!1}i&&(t=n[0])}}return n=Ie(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_g,lastRenderedState:t},n.queue=i,n=zg.bind(null,w,i),i.dispatch=n,i=Xu(!1),l=cf.bind(null,w,!1,i.queue),i=Ie(),a={state:t,dispatch:null,action:e,pending:null},i.queue=a,n=iT.bind(null,w,a,l,n),a.dispatch=n,i.memoizedState=e,[t,n,!1]}function sm(e){var t=ne();return Eg(t,G,e)}function Eg(e,t,n){if(t=lf(e,t,_g)[0],e=kr(Qt)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Dl(t)}catch(r){throw r===ya?Ms:r}else i=t;t=ne();var a=t.queue,l=a.dispatch;return n!==t.memoizedState&&(w.flags|=2048,la(9,{destroy:void 0},aT.bind(null,a,n),null)),[i,l,e]}function aT(e,t){e.action=t}function om(e){var t=ne(),n=G;if(n!==null)return Eg(t,n,e);ne(),t=t.memoizedState,n=ne();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function la(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=w.updateQueue,t===null&&(t=Us(),w.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function Tg(){return ne().memoizedState}function Vr(e,t,n,i){var a=Ie();w.flags|=e,a.memoizedState=la(1|t,{destroy:void 0},n,i===void 0?null:i)}function zs(e,t,n,i){var a=ne();i=i===void 0?null:i;var l=a.memoizedState.inst;G!==null&&i!==null&&Wc(i,G.memoizedState.deps)?a.memoizedState=la(t,l,n,i):(w.flags|=e,a.memoizedState=la(1|t,l,n,i))}function um(e,t){Vr(8390656,8,e,t)}function rf(e,t){zs(2048,8,e,t)}function lT(e){w.flags|=4;var t=w.updateQueue;if(t===null)t=Us(),w.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Sg(e){var t=ne().memoizedState;return lT({ref:t,nextImpl:e}),function(){if((k&2)!==0)throw Error(_(440));return t.impl.apply(void 0,arguments)}}function bg(e,t){return zs(4,2,e,t)}function Ag(e,t){return zs(4,4,e,t)}function Og(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Cg(e,t,n){n=n!=null?n.concat([e]):null,zs(4,4,Og.bind(null,t,e),n)}function sf(){}function Ng(e,t){var n=ne();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&Wc(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function wg(e,t){var n=ne();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&Wc(t,i[1]))return i[0];if(i=e(),ri){gn(!0);try{e()}finally{gn(!1)}}return n.memoizedState=[i,t],i}function of(e,t,n){return n===void 0||(Xt&1073741824)!==0&&(L&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=Ey(),w.lanes|=e,Hn|=e,n)}function Rg(e,t,n,i){return Qe(n,t)?n:Ln.current!==null?(e=of(e,n,i),Qe(e,t)||(re=!0),e):(Xt&106)===0||(Xt&1073741824)!==0&&(L&261930)===0?(re=!0,e.memoizedState=n):(e=Ey(),w.lanes|=e,Hn|=e,t)}function Ig(e,t,n,i,a){var l=V.p;V.p=l!==0&&8>l?l:8;var r=C.T,s={};s.types=r!==null?r.types:null,C.T=s,cf(e,!1,t,n);try{var o=a(),u=C.S;if(u!==null&&u(s,o),o!==null&&typeof o=="object"&&typeof o.then=="function"){var c=eT(o,i);nl(e,t,c,Xe(e))}else nl(e,t,i,Xe(e))}catch(g){nl(e,t,{then:function(){},status:"rejected",reason:g},Xe())}finally{V.p=l,r!==null&&s.types!==null&&(r.types=s.types),C.T=r}}function rT(){}function Zu(e,t,n,i){if(e.tag!==5)throw Error(_(476));var a=Dg(e).queue;Ig(e,a,t,Jn,n===null?rT:function(){return Mg(e),n(i)})}function Dg(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Jn,baseState:Jn,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qt,lastRenderedState:Jn},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qt,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Mg(e){var t=Dg(e);t.next===null&&(t=e.alternate.memoizedState),nl(e,t.next.queue,{},Xe())}function uf(){return ve(da)}function Ug(){return ne().memoizedState}function Lg(){return ne().memoizedState}function sT(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Xe();e=An(n);var i=On(t,e,n);i!==null&&(He(i,t,n),$a(i,t,n)),t={cache:Kc()},e.payload=t;return}t=t.return}}function oT(e,t,n){var i=Xe();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Hs(e)?Hg(t,n):(n=Gc(e,t,n,i),n!==null&&(He(n,e,i),kg(n,t,i)))}function zg(e,t,n){var i=Xe();nl(e,t,n,i)}function nl(e,t,n,i){var a={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Hs(e))Hg(t,a);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var r=t.lastRenderedState,s=l(r,n);if(a.hasEagerState=!0,a.eagerState=s,Qe(s,r))return Is(e,t,a,0),Y===null&&Rs(),!1}catch{}if(n=Gc(e,t,a,i),n!==null)return He(n,e,i),kg(n,t,i),!0}return!1}function cf(e,t,n,i){if(i={lane:2,revertLane:Tf(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Hs(e)){if(t)throw Error(_(479))}else t=Gc(e,n,i,2),t!==null&&He(t,e,2)}function Hs(e){var t=e.alternate;return e===w||t!==null&&t===w}function Hg(e,t){Fi=os=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function kg(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,Tp(e,n)}}var cs={readContext:ve,use:Ls,useCallback:ee,useContext:ee,useEffect:ee,useImperativeHandle:ee,useLayoutEffect:ee,useInsertionEffect:ee,useMemo:ee,useReducer:ee,useRef:ee,useState:ee,useDebugValue:ee,useDeferredValue:ee,useTransition:ee,useSyncExternalStore:ee,useId:ee,useHostTransitionStatus:ee,useFormState:ee,useActionState:ee,useOptimistic:ee,useMemoCache:ee,useCacheRefresh:ee,useEffectEvent:ee},Vg={readContext:ve,use:Ls,useCallback:function(e,t){return Ie().memoizedState=[e,t===void 0?null:t],e},useContext:ve,useEffect:um,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Vr(4194308,4,Og.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Vr(4194308,4,e,t)},useInsertionEffect:function(e,t){Vr(4,2,e,t)},useMemo:function(e,t){var n=Ie();t=t===void 0?null:t;var i=e();if(ri){gn(!0);try{e()}finally{gn(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=Ie();if(n!==void 0){var a=n(t);if(ri){gn(!0);try{n(t)}finally{gn(!1)}}}else a=t;return i.memoizedState=i.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},i.queue=e,e=e.dispatch=oT.bind(null,w,e),[i.memoizedState,e]},useRef:function(e){var t=Ie();return e={current:e},t.memoizedState=e},useState:function(e){e=Xu(e);var t=e.queue,n=zg.bind(null,w,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:sf,useDeferredValue:function(e,t){var n=Ie();return of(n,e,t)},useTransition:function(){var e=Xu(!1);return e=Ig.bind(null,w,e.queue,!0,!1),Ie().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=w,a=Ie();if(I){if(n===void 0)throw Error(_(407));n=n()}else{if(n=t(),Y===null)throw Error(_(349));(L&127)!==0||fg(i,t,n)}a.memoizedState=n;var l={value:n,getSnapshot:t};return a.queue=l,um(hg.bind(null,i,l,e),[e]),i.flags|=2048,la(9,{destroy:void 0},dg.bind(null,i,l,n,t),null),n},useId:function(){var e=Ie(),t=Y.identifierPrefix;if(I){var n=Nt,i=Ct;n=(i&~(1<<32-Ke(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=us++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=tT++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:uf,useFormState:rm,useActionState:rm,useOptimistic:function(e){var t=Ie();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=cf.bind(null,w,!0,n),n.dispatch=t,[e,t]},useMemoCache:af,useCacheRefresh:function(){return Ie().memoizedState=sT.bind(null,w)},useEffectEvent:function(e){var t=Ie(),n={impl:e};return t.memoizedState=n,function(){if((k&2)!==0)throw Error(_(440));return n.impl.apply(void 0,arguments)}}},Bg={readContext:ve,use:Ls,useCallback:Ng,useContext:ve,useEffect:rf,useImperativeHandle:Cg,useInsertionEffect:bg,useLayoutEffect:Ag,useMemo:wg,useReducer:kr,useRef:Tg,useState:function(){return kr(Qt)},useDebugValue:sf,useDeferredValue:function(e,t){var n=ne();return Rg(n,G.memoizedState,e,t)},useTransition:function(){var e=kr(Qt)[0],t=ne().memoizedState;return[typeof e=="boolean"?e:Dl(e),t]},useSyncExternalStore:cg,useId:Ug,useHostTransitionStatus:uf,useFormState:sm,useActionState:sm,useOptimistic:function(e,t){var n=ne();return gg(n,G,e,t)},useMemoCache:af,useCacheRefresh:Lg,useEffectEvent:Sg},uT={readContext:ve,use:Ls,useCallback:Ng,useContext:ve,useEffect:rf,useImperativeHandle:Cg,useInsertionEffect:bg,useLayoutEffect:Ag,useMemo:wg,useReducer:lu,useRef:Tg,useState:function(){return lu(Qt)},useDebugValue:sf,useDeferredValue:function(e,t){var n=ne();return G===null?of(n,e,t):Rg(n,G.memoizedState,e,t)},useTransition:function(){var e=lu(Qt)[0],t=ne().memoizedState;return[typeof e=="boolean"?e:Dl(e),t]},useSyncExternalStore:cg,useId:Ug,useHostTransitionStatus:uf,useFormState:om,useActionState:om,useOptimistic:function(e,t){var n=ne();return G!==null?gg(n,G,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:af,useCacheRefresh:Lg,useEffectEvent:Sg};function ru(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:K({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Ju={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=Xe(),a=An(i);a.payload=t,n!=null&&(a.callback=n),t=On(e,a,i),t!==null&&(He(t,e,i),$a(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=Xe(),a=An(i);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=On(e,a,i),t!==null&&(He(t,e,i),$a(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Xe(),i=An(n);i.tag=2,t!=null&&(i.callback=t),t=On(e,i,n),t!==null&&(He(t,e,n),$a(t,e,n))}};function cm(e,t,n,i,a,l,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,l,r):t.prototype&&t.prototype.isPureReactComponent?!fl(n,i)||!fl(a,l):!0}function fm(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&Ju.enqueueReplaceState(t,t.state,null)}function si(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=K({},n));for(var a in e)n[a]===void 0&&(n[a]=e[a])}return n}function xg(e){es(e)}function Pg(e){console.error(e)}function qg(e){es(e)}function fs(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function dm(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function Fu(e,t,n){return n=An(n),n.tag=3,n.payload={element:null},n.callback=function(){fs(e,t)},n}function Gg(e){return e=An(e),e.tag=3,e}function jg(e,t,n,i){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var l=i.value;e.payload=function(){return a(l)},e.callback=function(){dm(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){dm(t,n,i),typeof a!="function"&&(wn===null?wn=new Set([this]):wn.add(this));var s=i.stack;this.componentDidCatch(i.value,{componentStack:s!==null?s:""})})}function cT(e,t,n,i,a){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&ni(t,n,a,!0),n=Se.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Oe===null?_s():n.alternate===null&&te===0&&(te=3),n.flags&=-257,n.flags|=65536,n.lanes=a,i===ls?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),hu(e,i,a)),!1;case 22:return n.flags|=65536,i===ls?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),hu(e,i,a)),!1}throw Error(_(435,n.tag))}return hu(e,i,a),_s(),!1}if(I)return t=Se.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=a,i!==Bu&&(e=Error(_(422),{cause:i}),hl(at(e,n)))):(i!==Bu&&(t=Error(_(423),{cause:i}),hl(at(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,i=at(i,n),a=Fu(e.stateNode,i,a),au(e,a),te!==4&&(te=2)),!1;var l=Error(_(520),{cause:i});if(l=at(l,n),rl===null?rl=[l]:rl.push(l),te!==4&&(te=2),t===null)return!0;i=at(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Fu(n.stateNode,i,e),au(n,e),!1;case 1:if(t=n.type,l=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||l!==null&&typeof l.componentDidCatch=="function"&&(wn===null||!wn.has(l))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Gg(a),jg(a,e,n,i),au(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var ff=Error(_(461)),re=!1;function oe(e,t,n,i){t.child=e===null?ag(t,null,n,i):li(t,e.child,n,i)}function hm(e,t,n,i,a){n=n.render;var l=t.ref;if("ref"in i){var r={};for(var s in i)s!=="ref"&&(r[s]=i[s])}else r=i;return ii(t),i=$c(e,t,n,r,l,a),s=ef(),e!==null&&!re?(tf(e,t,a),Zt(e,t,a)):(I&&s&&Ds(t),t.flags|=1,oe(e,t,i,a),t.child)}function mm(e,t,n,i,a){if(e===null){var l=n.type;return typeof l=="function"&&!jc(l)&&l.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=l,Yg(e,t,l,i,a)):(e=Lr(n.type,null,i,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,!hf(e,a)){var r=l.memoizedProps;if(n=n.compare,n=n!==null?n:fl,n(r,i)&&e.ref===t.ref)return Zt(e,t,a)}return t.flags|=1,e=Gt(l,i),e.ref=t.ref,e.return=t,t.child=e}function Yg(e,t,n,i,a){if(e!==null){var l=e.memoizedProps;if(fl(l,i)&&e.ref===t.ref)if(re=!1,t.pendingProps=i=l,hf(e,a))(e.flags&131072)!==0&&(re=!0);else return t.lanes=e.lanes,Zt(e,t,a)}return Wu(e,t,n,i,a)}function Kg(e,t,n,i){var a=i.children,l=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(l=l!==null?l.baseLanes|n:n,e!==null){for(i=t.child=e.child,a=0;i!==null;)a=a|i.lanes|i.childLanes,i=i.sibling;i=a&~l}else i=0,t.child=null;return pm(e,t,l,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Hr(t,l!==null?l.cachePool:null),l!==null?im(t,l):Yu(),sg(t);else return i=t.lanes=536870912,pm(e,t,l!==null?l.baseLanes|n:n,n,i)}else l!==null?(Hr(t,l.cachePool),im(t,l),Nn(),t.memoizedState=null):(e!==null&&Hr(t,null),Yu(),Nn());return oe(e,t,a,n),t.child}function il(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function pm(e,t,n,i,a){var l=Xc();return l=l===null?null:{parent:le._currentValue,pool:l},t.memoizedState={baseLanes:n,cachePool:l},e!==null&&Hr(t,null),Yu(),sg(t),e!==null&&ni(e,t,i,!0),t.childLanes=a,null}function Br(e,t){return t=ks({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function gm(e,t,n){return li(t,e.child,null,n),e=Br(t,t.pendingProps),e.flags|=2,Pe(t),t.memoizedState=null,e}function fT(e,t,n){var i=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(I){if(i.mode==="hidden")return e=Br(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},il(null,e);if(Ku(t),(e=Z)?(e=Ky(e,lt),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Mn!==null?{id:Ct,overflow:Nt}:null,retryLane:536870912,hydrationErrors:null},n=Fp(e),n.return=t,t.child=n,me=t,Z=null)):e=null,e===null)throw Un(t);return t.lanes=536870912,null}return Br(t,i)}var l=e.memoizedState;if(l!==null){var r=l.dehydrated;if(Ku(t),a)if(t.flags&256)t.flags&=-257,t=gm(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(_(558));else if(re||ni(e,t,n,!1),a=(n&e.childLanes)!==0,re||a){if(Ln.current===null){if(i=Y,i!==null&&(r=Sp(i,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,di(e,r),He(i,e,r),ff;_s()}t=gm(e,t,n)}else e=l.treeContext,Z=rt(r.nextSibling),me=t,I=!0,bn=null,lt=!1,e!==null&&$p(t,e),t=Br(t,i),t.flags|=134221824;return t}return e=Gt(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Di(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(_(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Wu(e,t,n,i,a){return ii(t),n=$c(e,t,n,i,void 0,a),i=ef(),e!==null&&!re?(tf(e,t,a),Zt(e,t,a)):(I&&i&&Ds(t),t.flags|=1,oe(e,t,n,a),t.child)}function ym(e,t,n,i,a,l){return ii(t),t.updateQueue=null,n=ug(t,i,n,a),og(e),i=ef(),e!==null&&!re?(tf(e,t,l),Zt(e,t,l)):(I&&i&&Ds(t),t.flags|=1,oe(e,t,n,l),t.child)}function vm(e,t,n,i,a){if(ii(t),t.stateNode===null){var l=qi,r=n.contextType;typeof r=="object"&&r!==null&&(l=ve(r)),l=new n(i,l),t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,l.updater=Ju,t.stateNode=l,l._reactInternals=t,l=t.stateNode,l.props=i,l.state=t.memoizedState,l.refs={},Zc(t),r=n.contextType,l.context=typeof r=="object"&&r!==null?ve(r):qi,l.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(ru(t,n,r,i),l.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(r=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),r!==l.state&&Ju.enqueueReplaceState(l,l.state,null),tl(t,i,l,a),el(),l.state=t.memoizedState),typeof l.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){l=t.stateNode;var s=t.memoizedProps,o=si(n,s);l.props=o;var u=l.context,c=n.contextType;r=qi,typeof c=="object"&&c!==null&&(r=ve(c));var g=n.getDerivedStateFromProps;c=typeof g=="function"||typeof l.getSnapshotBeforeUpdate=="function",s=t.pendingProps!==s,c||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(s||u!==r)&&fm(t,l,i,r),mn=!1;var f=t.memoizedState;l.state=f,tl(t,i,l,a),el(),u=t.memoizedState,s||f!==u||mn?(typeof g=="function"&&(ru(t,n,g,i),u=t.memoizedState),(o=mn||cm(t,n,o,i,f,u,r))?(c||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=u),l.props=i,l.state=u,l.context=r,i=o):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{l=t.stateNode,Gu(e,t),r=t.memoizedProps,c=si(n,r),l.props=c,g=t.pendingProps,f=l.context,u=n.contextType,o=qi,typeof u=="object"&&u!==null&&(o=ve(u)),s=n.getDerivedStateFromProps,(u=typeof s=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(r!==g||f!==o)&&fm(t,l,i,o),mn=!1,f=t.memoizedState,l.state=f,tl(t,i,l,a),el();var m=t.memoizedState;r!==g||f!==m||mn||e!==null&&e.dependencies!==null&&as(e.dependencies)?(typeof s=="function"&&(ru(t,n,s,i),m=t.memoizedState),(c=mn||cm(t,n,c,i,f,m,o)||e!==null&&e.dependencies!==null&&as(e.dependencies))?(u||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(i,m,o),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(i,m,o)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=m),l.props=i,l.state=m,l.context=o,i=c):(typeof l.componentDidUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),i=!1)}return l=i,Di(e,t),i=(t.flags&128)!==0,l||i?(l=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:l.render(),t.flags|=1,e!==null&&i?(t.child=li(t,e.child,null,a),t.child=li(t,null,n,a)):oe(e,t,n,a),t.memoizedState=l.state,e=t.child):e=Zt(e,t,a),e}function _m(e,t,n,i){return ti(),t.flags|=256,oe(e,t,n,i),t.child}var $u={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ec(e){return{baseLanes:e,cachePool:tg()}}function tc(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Ge),e}function Xg(e,t,n){var i=t.pendingProps,a=!1,l=(t.flags&128)!==0,r;if((r=l)||(r=e!==null&&e.memoizedState===null?!1:(Ee.current&2)!==0),r&&(a=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(I){if(a?Cn(t):Nn(),(e=Z)?(e=Ky(e,lt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Mn!==null?{id:Ct,overflow:Nt}:null,retryLane:536870912,hydrationErrors:null},n=Fp(e),n.return=t,t.child=n,me=t,Z=null)):e=null,e===null)throw Un(t);return Of(e)?t.lanes=32:t.lanes=536870912,null}return l=i.children,i=i.fallback,a?(Nn(),a=t.mode,l=ks({mode:"hidden",children:l},a),i=Fn(i,a,n,null),l.return=t,i.return=t,l.sibling=i,t.child=l,i=t.child,i.memoizedState=ec(n),i.childLanes=tc(e,r,n),t.memoizedState=$u,il(null,i)):(Cn(t),df(t,l))}var s=e.memoizedState;if(s!==null){var o=s.dehydrated;if(o!==null)return dT(e,t,l,r,i,o,s,n)}return a?(Nn(),a=i.fallback,l=t.mode,s=e.child,o=s.sibling,i=Gt(s,{mode:"hidden",children:i.children}),i.subtreeFlags=s.subtreeFlags&1206910976,o!==null?a=Gt(o,a):(a=Fn(a,l,n,null),a.flags|=2),a.return=t,i.return=t,i.sibling=a,t.child=i,il(null,i),i=t.child,a=e.child.memoizedState,a===null?a=ec(n):(l=a.cachePool,l!==null?(s=le._currentValue,l=l.parent!==s?{parent:s,pool:s}:l):l=tg(),a={baseLanes:a.baseLanes|n,cachePool:l}),i.memoizedState=a,i.childLanes=tc(e,r,n),t.memoizedState=$u,il(e.child,i)):(Cn(t),n=e.child,e=n.sibling,n=Gt(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function df(e,t){return t=ks({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function ks(e,t){return e=ze(22,e,null,t),e.lanes=0,e}function Er(e,t,n){return li(t,e.child,null,n),e=df(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function dT(e,t,n,i,a,l,r,s){if(n)return t.flags&256?(Cn(t),t.flags&=-257,Er(e,t,s)):t.memoizedState!==null?(Nn(),t.child=e.child,t.flags|=128,null):(Nn(),l=a.fallback,r=t.mode,a=ks({mode:"visible",children:a.children},r),l=Fn(l,r,s,null),l.flags|=2,a.return=t,l.return=t,a.sibling=l,t.child=a,li(t,e.child,null,s),a=t.child,a.memoizedState=ec(s),a.childLanes=tc(e,i,s),t.memoizedState=$u,il(null,a));if(Cn(t),Of(l)){if(i=l.nextSibling&&l.nextSibling.dataset,i)var o=i.dgst;return i=o,i!==""&&(a=Error(_(419)),a.stack="",a.digest=i,hl({value:a,source:null,stack:null})),Er(e,t,s)}if(re||ni(e,t,s,!1),i=(s&e.childLanes)!==0,re||i){if(Ln.current!==null)return Er(e,t,s);if(i=Y,i!==null&&(a=Sp(i,s),a!==0&&a!==r.retryLane))throw r.retryLane=a,di(e,a),He(i,e,a),ff;return Cc(l)||_s(),Er(e,t,s)}return Cc(l)?(t.flags|=192,t.child=e.child,null):(e=r.treeContext,Z=rt(l.nextSibling),me=t,I=!0,bn=null,lt=!1,e!==null&&$p(t,e),t=df(t,a.children),t.flags|=134221824,t)}function Em(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),zr(e.return,t,n)}function Tm(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&ss(n)===null&&(t=e),e=e.sibling}return t}function Tr(e,t,n,i,a,l){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:a,treeForkCount:l}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=a,r.treeForkCount=l)}function su(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function nc(e,t,n){var i=t.pendingProps,a=i.revealOrder,l=i.tail;i=i.children;var r=Ee.current;if(t.flags&128)return pl(t,r),null;var s=(r&2)!==0;if(s?(r=r&1|2,t.flags|=128):r&=1,pl(t,r),a==="backwards"&&e!==null?(su(e),oe(e,t,i,n),su(e)):oe(e,t,i,n),i=I?dl:0,!s&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Em(e,n,t);else if(e.tag===19)Em(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"backwards":n=Tm(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null,su(t)),Tr(t,!0,a,null,l,i);break;case"unstable_legacy-backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&ss(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}Tr(t,!0,n,null,l,i);break;case"together":Tr(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=Tm(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),Tr(t,!1,a,n,l,i)}return t.child}function Sm(e,t,n){var i=t.pendingProps;return vn(t,t.type,i.value),oe(e,t,i.children,n),t.child}function Zt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Hn|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(ni(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(_(153));if(t.child!==null){for(e=t.child,n=Gt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Gt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function hf(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&as(e)))}function hT(e,t,n){switch(t.tag){case 3:Jr(t,t.stateNode.containerInfo),vn(t,le,e.memoizedState.cache),ti();break;case 27:case 5:Ru(t);break;case 4:Jr(t,t.stateNode.containerInfo);break;case 10:vn(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Ku(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return Cn(t),t.flags|=128,null;i=ni(e,t,n,!1);var a=t.child.childLanes;return i||(n&a)!==0?Xg(e,t,n):(Cn(t),e=Zt(e,t,n),e!==null?e.sibling:null)}Cn(t);break;case 19:if(t.flags&128)return nc(e,t,n);if(a=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(ni(e,t,n,!1),i=(n&t.childLanes)!==0),a){if(i)return nc(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),pl(t,Ee.current),i)break;return null;case 22:return t.lanes=0,Kg(e,t,n,t.pendingProps);case 24:vn(t,le,e.memoizedState.cache)}return Zt(e,t,n)}function Qg(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)re=!0;else{if(!hf(e,n)&&(t.flags&128)===0)return re=!1,hT(e,t,n);re=(e.flags&131072)!==0}else re=!1,I&&(t.flags&1048576)!==0&&Wp(t,dl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var i=t.pendingProps;if(e=Kn(t.elementType),t.type=e,typeof e=="function")jc(e)?(i=si(e,i),t.tag=1,t=vm(null,t,e,i,n)):(t.tag=0,t=Wu(null,t,e,i,n));else{if(e!=null){var a=e.$$typeof;if(a===Dc){t.tag=11,t=hm(null,t,e,i,n);break e}else if(a===Mc){t.tag=14,t=mm(null,t,e,i,n);break e}else if(a===At){t.tag=10,t.type=e,t=Sm(null,t,n);break e}}throw t=Nu(e)||e,Error(_(306,t,""))}}return t;case 0:return Wu(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,a=si(i,t.pendingProps),vm(e,t,i,a,n);case 3:e:{if(Jr(t,t.stateNode.containerInfo),e===null)throw Error(_(387));i=t.pendingProps;var l=t.memoizedState;a=l.element,Gu(e,t),tl(t,i,null,n);var r=t.memoizedState;if(i=r.cache,vn(t,le,i),i!==l.cache&&Pu(t,[le],n,!0),el(),i=r.element,l.isDehydrated)if(l={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){t=_m(e,t,i,n);break e}else if(i!==a){a=at(Error(_(424)),t),hl(a),t=_m(e,t,i,n);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Z=rt(e.firstChild),me=t,I=!0,bn=null,lt=!0,n=ag(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(ti(),i===a){t=Zt(e,t,n);break e}oe(e,t,i,n)}t=t.child}return t;case 26:return Di(e,t),e===null?(n=Zm(t.type,null,t.pendingProps,null))?t.memoizedState=n:I||(t.stateNode=ky(t.type,t.pendingProps,Sn.current,t)):t.memoizedState=Zm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ru(t),e===null&&I&&(i=t.stateNode=Xy(t.type,t.pendingProps,Sn.current),me=t,lt=!0,a=Z,Vn(t.type)?(Nc=a,Z=rt(i.firstChild)):Z=a),oe(e,t,t.pendingProps.children,n),Di(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&I&&((a=i=Z)&&(i=lS(i,t.type,t.pendingProps,lt),i!==null?(t.stateNode=i,me=t,Z=rt(i.firstChild),lt=!1,a=!0):a=!1),a||Un(t)),Ru(t),a=t.type,l=t.pendingProps,r=e!==null?e.memoizedProps:null,i=l.children,bc(a,l)?i=null:r!==null&&bc(a,r)&&(t.flags|=32),t.memoizedState!==null&&(a=$c(e,t,nT,null,null,n),da._currentValue=a),Di(e,t),oe(e,t,i,n),t.child;case 6:return e===null&&I&&((e=n=Z)&&(n=rS(n,t.pendingProps,lt),n!==null?(t.stateNode=n,me=t,Z=null,e=!0):e=!1),e||Un(t)),null;case 13:return Xg(e,t,n);case 4:return Jr(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=li(t,null,i,n):oe(e,t,i,n),t.child;case 11:return hm(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,Di(e,t),oe(e,t,i,n),t.child;case 8:return oe(e,t,t.pendingProps.children,n),t.child;case 12:return oe(e,t,t.pendingProps.children,n),t.child;case 10:return Sm(e,t,n);case 9:return a=t.type._context,i=t.pendingProps.children,ii(t),a=ve(a),i=i(a),t.flags|=1,oe(e,t,i,n),t.child;case 14:return mm(e,t,t.type,t.pendingProps,n);case 15:return Yg(e,t,t.type,t.pendingProps,n);case 19:return nc(e,t,n);case 31:return fT(e,t,n);case 22:return Kg(e,t,n,t.pendingProps);case 24:return ii(t),i=ve(le),e===null?(a=Xc(),a===null&&(a=Y,l=Kc(),a.pooledCache=l,l.refCount++,l!==null&&(a.pooledCacheLanes|=n),a=l),t.memoizedState={parent:i,cache:a},Zc(t),vn(t,le,a)):((e.lanes&n)!==0&&(Gu(e,t),tl(t,null,null,n),el()),a=e.memoizedState,l=t.memoizedState,a.parent!==i?(a={parent:i,cache:i},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),vn(t,le,i)):(i=l.cache,vn(t,le,i),i!==a.cache&&Pu(t,[le],n,!0))),oe(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:I&&Ds(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:Di(e,t),oe(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(_(156,t.tag))}function xt(e){e.flags|=4}function ou(e,t,n,i,a){var l;if((l=(e.mode&32)!==0)&&(l=n===null?Wm(t,i):Wm(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),l){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(by())e.flags|=8192;else throw $n=ls,Qc}else e.flags&=-16777217}function bm(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Fy(t))if(by())e.flags|=8192;else throw $n=ls,Qc}function Sr(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?_p():536870912,e.lanes|=t,ra|=t)}function xa(e,t){if(!I)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Q(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags&1206910976,i|=a.flags&1206910976,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags,i|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function mT(e,t,n){var i=t.pendingProps;switch(Yc(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Q(t),null;case 1:return Q(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),jt(le),na(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Ri(t)?xt(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,iu())),Q(t),null;case 26:var a=t.type,l=t.memoizedState;return e===null?(xt(t),l!==null?(Q(t),bm(t,l)):(Q(t),ou(t,a,null,i,n))):l?l!==e.memoizedState?(xt(t),Q(t),bm(t,l)):(Q(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&xt(t),Q(t),ou(t,a,e,i,n)),null;case 27:if(Fr(t),n=Sn.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&xt(t);else{if(!i){if(t.stateNode===null)throw Error(_(166));return Q(t),t.subtreeFlags&=-33554433,null}e=wt.current,Ri(t)?Jh(t,e):(e=Xy(a,i,n),t.stateNode=e,xt(t))}return Q(t),t.subtreeFlags&=-33554433,null;case 5:if(Fr(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&xt(t);else{if(!i){if(t.stateNode===null)throw Error(_(166));return Q(t),t.subtreeFlags&=-33554433,null}if(l=wt.current,Ri(t))Jh(t,l);else{var r=_l(Sn.current);switch(l){case 1:l=r.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:l=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":l=r.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":l=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":l=r.createElement("div"),l.innerHTML="<script><\/script>",l=l.removeChild(l.firstChild);break;case"select":l=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?l.multiple=!0:i.size&&(l.size=i.size);break;default:l=typeof i.is=="string"?r.createElement(a,{is:i.is}):r.createElement(a)}}l[ye]=t,l[Ve]=i;e:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)l.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break e;for(;r.sibling===null;){if(r.return===null||r.return===t)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=l;e:switch(Te(l,a,i),a){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}i&&xt(t)}}return Q(t),t.subtreeFlags&=-33554433,ou(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&xt(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(_(166));if(e=Sn.current,Ri(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,a=me,a!==null)switch(a.tag){case 27:case 5:i=a.memoizedProps}e[ye]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||zy(e.nodeValue,n)),e||Un(t,!0)}else e=_l(e).createTextNode(i),e[ye]=t,t.stateNode=e}return Q(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=Ri(t),n!==null){if(e===null){if(!i)throw Error(_(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(_(557));e[ye]=t}else ti(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Q(t),e=!1}else n=iu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Pe(t),t):(Pe(t),null);if((t.flags&128)!==0)throw Error(_(558))}return Q(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Ri(t),i!==null&&i.dehydrated!==null){if(e===null){if(!a)throw Error(_(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(_(317));a[ye]=t}else ti(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Q(t),a=!1}else a=iu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Pe(t),t):(Pe(t),null)}return Pe(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,a=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(a=i.alternate.memoizedState.cachePool.pool),l=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(l=i.memoizedState.cachePool.pool),l!==a&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Sr(t,t.updateQueue),Q(t),null);case 4:return na(),e===null&&Sf(t.stateNode.containerInfo),t.flags|=67108864,Q(t),null;case 10:return jt(t.type),Q(t),null;case 19:if(Fc(t),i=t.memoizedState,i===null)return Q(t),null;if(a=(t.flags&128)!==0,l=i.rendering,l===null)if(a)xa(i,!1);else{if(te!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=ss(e),l!==null){for(t.flags|=128,xa(i,!1),e=l.updateQueue,t.updateQueue=e,Sr(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Jp(n,e),n=n.sibling;return pl(t,Ee.current&1|2),I&&Pt(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&je()>ys&&(t.flags|=128,a=!0,xa(i,!1),t.lanes=4194304)}else{if(!a)if(e=ss(l),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Sr(t,e),xa(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!l.alternate&&!I)return Q(t),null}else 2*je()-i.renderingStartTime>ys&&n!==536870912&&(t.flags|=128,a=!0,xa(i,!1),t.lanes=4194304);i.isBackwards?(l.sibling=t.child,t.child=l):(e=i.last,e!==null?e.sibling=l:t.child=l,i.last=l)}if(i.tail!==null){e=i.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=je(),e.sibling=null,l=Ee.current,l=a?l&1|2:l&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||I?pl(t,l):(n=l,J(Se,t),J(Ee,n),Oe===null&&(Oe=t)),I&&Pt(t,i.treeForkCount),e}return Q(t),null;case 22:case 23:return Pe(t),Jc(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Q(t),t.subtreeFlags&6&&(t.flags|=8192)):Q(t),n=t.updateQueue,n!==null&&Sr(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&_e(Wn),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),jt(le),Q(t),null;case 25:return null;case 30:return t.flags|=33554432,Q(t),null}throw Error(_(156,t.tag))}function pT(e,t){switch(Yc(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return jt(le),na(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Fr(t),null;case 31:if(t.memoizedState!==null){if(Pe(t),t.alternate===null)throw Error(_(340));ti()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Pe(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(_(340));ti()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Fc(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return na(),null;case 10:return jt(t.type),null;case 22:case 23:return Pe(t),Jc(),e!==null&&_e(Wn),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return jt(le),null;case 25:return null;default:return null}}function Zg(e,t){switch(Yc(t),t.tag){case 3:jt(le),na();break;case 26:case 27:case 5:Fr(t);break;case 4:na();break;case 31:t.memoizedState!==null&&Pe(t);break;case 13:Pe(t);break;case 19:Fc(t);break;case 10:jt(t.type);break;case 22:case 23:Pe(t),Jc(),e!==null&&_e(Wn);break;case 24:jt(le)}}function Ml(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var a=i.next;n=a;do{if((n.tag&e)===e){i=void 0;var l=n.create,r=n.inst;i=l(),r.destroy=i}n=n.next}while(n!==a)}}catch(s){q(t,t.return,s)}}function zn(e,t,n){try{var i=t.updateQueue,a=i!==null?i.lastEffect:null;if(a!==null){var l=a.next;i=l;do{if((i.tag&e)===e){var r=i.inst,s=r.destroy;if(s!==void 0){r.destroy=void 0,a=t;var o=n,u=s;try{u()}catch(c){q(a,o,c)}}}i=i.next}while(i!==l)}}catch(c){q(t,t.return,c)}}function Jg(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{rg(t,n)}catch(i){q(e,e.return,i)}}}function Fg(e,t,n){n.props=si(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){q(e,t,i)}}function St(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var a=e.stateNode,l=Kt(e.memoizedProps,a);(a.ref===null||a.ref.name!==l)&&(a.ref=Py(l)),i=a.ref;break;case 7:if(e.stateNode===null){var r=new Ze(e);ke(e.child,!1,iS,r,void 0,void 0),e.stateNode=r}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(s){q(e,t,s)}}function ge(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(a){q(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){q(e,t,a)}else n.current=null}function ds(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)Yy(e.stateNode,t[n])}function Am(e){for(var t=e.return;t!==null&&(pf(t)&&Yy(e.stateNode,t.stateNode),!mf(t));)t=t.return}function al(e){for(var t=e.return;t!==null&&(pf(t)&&aS(e.stateNode,t.stateNode),!mf(t));)t=t.return}function mf(e){return e.tag===5||e.tag===3||e.tag===27}function pf(e){return e&&e.tag===7&&e.stateNode!==null}function ic(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break e;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(a){q(e,e.return,a)}}function uu(e,t,n){try{var i=e.stateNode;BT(i,e.type,n,t),i[Ve]=t}catch(a){q(e,e.return,a)}}function Wg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Vn(e.type)||e.tag===4}function cu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Wg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Vn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ac(e,t,n,i){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(a,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(a),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Ot)),ds(e,i),H=!0;else if(a!==4&&(a===27&&(ds(e,i),i=null,Vn(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(ac(e,t,n,i),e=e.sibling;e!==null;)ac(e,t,n,i),e=e.sibling}function hs(e,t,n,i){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?n.insertBefore(a,t):n.appendChild(a),ds(e,i),H=!0;else if(a!==4&&(a===27&&(ds(e,i),i=null,Vn(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(hs(e,t,n,i),e=e.sibling;e!==null;)hs(e,t,n,i),e=e.sibling}function $g(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);Te(t,i,n),t[ye]=e,t[Ve]=n}catch(l){q(e,e.return,l)}}var ms=!1,qe=null;function Om(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(ms=!0)}var bt=null;function Cm(){var e=bt;return bt=null,e}var Le=0;function va(e,t,n,i,a){return Le=0,ey(e.child,t,n,i,a)}function ey(e,t,n,i,a){for(var l=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(i!==null){var s=Ac(r);i.push(s),s.view&&(l=!0)}else l||Ac(r).view&&(l=!0);ms=!0,Vy(r,Le===0?t:t+"_"+Le,n),Le++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||ey(e.child,t,n,i,a)&&(l=!0));e=e.sibling}return l}function It(e,t){for(;e!==null;)e.tag===5?By(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||It(e.child,t)),e=e.sibling}function xr(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(xr(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(_(544));var n=t.name;t=Wt(t.default,t.share),t!=="none"&&(va(e,n,t,null,!1)||It(e.child,!1))}e=e.sibling}}function lc(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,a=Kt(i,n),l=Wt(i.default,n.paired?i.share:i.enter);l!=="none"?va(e,a,l,null,!1)?(xr(e),n.paired||t||sa(e,i.onEnter)):It(e.child,!1):xr(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)lc(e,t),e=e.sibling;else xr(e)}function rc(e){if(qe!==null&&qe.size!==0){var t=qe;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var a=t.get(i);if(a!==void 0){var l=Wt(n.default,n.share);if(l!=="none"&&(va(e,i,l,null,!1)?(l=e.stateNode,a.paired=l,l.paired=a,sa(e,n.onShare)):It(e.child,!1)),t.delete(i),t.size===0)break}}}rc(e)}e=e.sibling}}}function sc(e){if(e.tag===30){var t=e.memoizedProps,n=Kt(t,e.stateNode),i=qe!==null?qe.get(n):void 0,a=Wt(t.default,i!==void 0?t.share:t.exit);a!=="none"&&(va(e,n,a,null,!1)?i!==void 0?(a=e.stateNode,i.paired=a,a.paired=i,qe.delete(n),sa(e,t.onShare)):sa(e,t.onExit):It(e.child,!1)),qe!==null&&rc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)sc(e),e=e.sibling;else qe!==null&&rc(e)}function ty(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Kt(t,e.stateNode);t=Wt(t.default,t.update),e.flags&=-5,t!=="none"&&va(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&ty(e);e=e.sibling}}function oc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,It(e.child,!1))}oc(e)}e=e.sibling}}function Pr(e){if(e.tag===30)e.stateNode.paired=null,It(e.child,!1),oc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Pr(e),e=e.sibling;else oc(e)}function ny(e){for(e=e.child;e!==null;)e.tag===30?It(e.child,!1):(e.subtreeFlags&33554432)!==0&&ny(e),e=e.sibling}function gf(e,t,n,i,a,l,r){for(var s=!1;t!==null;){if(t.tag===5){var o=t.stateNode;if(l!==null&&Le<l.length){var u=l[Le],c=Ac(o);(u.view||c.view)&&(s=!0);var g;if(g=(e.flags&4)===0)if(c.clip)g=!0;else{g=u.rect;var f=c.rect;g=g.y!==f.y||g.x!==f.x||g.height!==f.height||g.width!==f.width}g&&(e.flags|=4),c.abs?c=!u.abs:(u=u.rect,c=c.rect,c=u.height!==c.height||u.width!==c.width),c&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Vy(o,Le===0?n:n+"_"+Le,a),s&&(e.flags&4)!==0||(bt===null&&(bt=[]),bt.push(o,Le===0?i:i+"_"+Le,t.memoizedProps)),Le++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r?e.flags|=t.flags&32:gf(e,t.child,n,i,a,l,r)&&(s=!0));t=t.sibling}return s}function iy(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,a=Kt(n,i),l=Wt(n.default,n.update);if(t){i=i.clones;var r=i===null?null:i.map(YT)}else r=e.memoizedState,e.memoizedState=null;i=e;var s=e.child;Le=0,a=gf(i,s,a,a,l,r,!1),(e.flags&4)!==0&&a&&(t||sa(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&iy(e,t);e=e.sibling}}var fe=!1,B=!1,_t=!1,fu=!1,Nm=typeof WeakSet=="function"?WeakSet:Set,de=null,Et=!1,Qa=!1,ps=!1,uc=!1;function gT(e,t,n){if(e=e.containerInfo,Tc=ha,e=qp(e),Pc(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else e:{i=(i=e.ownerDocument)&&i.defaultView||window;var a=i.getSelection&&i.getSelection();if(a&&a.rangeCount!==0){i=a.anchorNode;var l=a.anchorOffset,r=a.focusNode;a=a.focusOffset;try{i.nodeType,r.nodeType}catch{i=null;break e}var s=0,o=-1,u=-1,c=0,g=0,f=e,m=null;t:for(;;){for(var v;f!==i||l!==0&&f.nodeType!==3||(o=s+l),f!==r||a!==0&&f.nodeType!==3||(u=s+a),f.nodeType===3&&(s+=f.nodeValue.length),(v=f.firstChild)!==null;)m=f,f=v;for(;;){if(f===e)break t;if(m===i&&++c===l&&(o=s),m===r&&++g===a&&(u=s),(v=f.nextSibling)!==null)break;f=m,m=f.parentNode}f=v}i=o===-1||u===-1?null:{start:o,end:u}}else i=null}i=i||{start:0,end:0}}else i=null;for(Sc={focusedElem:e,selectionRange:i},ha=!1,n=(n&335544064)===n,de=t,t=n?9270:1024;de!==null;){if(e=de,n&&(i=e.deletions,i!==null))for(l=0;l<i.length;l++)n&&sc(i[l]);if(e.alternate===null&&(e.flags&2)!==0)n&&Om(e),br(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&sc(i),br(n);continue}else if(i!==null&&i.memoizedState!==null){n&&Om(e),br(n);continue}}i=e.child,(e.subtreeFlags&t)!==0&&i!==null?(i.return=e,de=i):(n&&ty(e),br(n))}}qe=null}function br(e){for(;de!==null;){var t=de,n=e,i=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((a&1024)!==0&&i!==null){n=void 0,a=i.memoizedProps,i=i.memoizedState;var l=t.stateNode;try{var r=si(t.type,a);n=l.getSnapshotBeforeUpdate(r,i),l.__reactInternalSnapshotBeforeUpdate=n}catch(s){q(t,t.return,s)}}break;case 3:if((a&1024)!==0){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)Oc(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":Oc(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=Kt(i.memoizedProps,i.stateNode),a=t.memoizedProps,a=Wt(a.default,a.update),a!=="none"&&va(i,n,a,i.memoizedState=[],!0));break;default:if((a&1024)!==0)throw Error(_(163))}if(i=t.sibling,i!==null){i.return=t.return,de=i;break}de=t.return}}function ay(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Tt(e,n),i&4&&Ml(5,n);break;case 1:if(Tt(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){q(n,n.return,r)}else{var a=si(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){q(n,n.return,r)}}i&64&&Jg(n),i&512&&St(n,n.return);break;case 3:if(Tt(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{rg(e,t)}catch(r){q(n,n.return,r)}}break;case 27:t===null&&i&4&&$g(n);case 26:case 5:Tt(e,n),t===null&&i&4&&ic(n),i&512&&St(n,n.return);break;case 12:Tt(e,n);break;case 31:Tt(e,n),i&4&&oy(e,n);break;case 13:Tt(e,n),i&4&&uy(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=wT.bind(null,n),sS(e,n))));break;case 22:if(i=n.memoizedState!==null||fe,!i){var l=t!==null&&t.memoizedState!==null||B;t=fe,a=B,fe=i,(B=l)&&!a?(i=2,(n.subtreeFlags&8772)!==0&&(i|=1),ft(e,n,i)):Tt(e,n),fe=t,B=a}break;case 30:Tt(e,n),i&512&&St(n,n.return);break;case 7:i&512&&St(n,n.return);default:Tt(e,n)}}function cc(e,t){for(e=e.child;e!==null;)ly(e,t),e=e.sibling}function ly(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var a=e.stateNode,l=e.memoizedProps.style,r=l!=null&&l.hasOwnProperty("display")?l.display:null;a.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(o){q(e,e.return,o)}fc(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,H=!0}catch(o){q(e,e.return,o)}break;case 18:try{var s=e.stateNode;t?Gm(s,!0):Gm(e.stateNode,!1)}catch(o){q(e,e.return,o)}break;case 22:case 23:e.memoizedState===null&&cc(e,t);break;default:cc(e,t)}}function fc(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,i=t;switch(n.tag){case 4:ly(n,i);break e;case 22:n.memoizedState===null&&fc(n,i);break e;default:fc(n,i)}}e=e.sibling}}function ry(e){var t=e.alternate;t!==null&&(e.alternate=null,ry(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Os(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var W=null,Me=!1;function ct(e,t,n){for(n=n.child;n!==null;)sy(e,t,n),n=n.sibling}function sy(e,t,n){if(Ye&&typeof Ye.onCommitFiberUnmount=="function")try{Ye.onCommitFiberUnmount(Ol,n)}catch{}switch(n.tag){case 26:B||ge(n,t),ct(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!B&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:B||ge(n,t),al(n);var i=W,a=Me;Vn(n.type)&&(W=n.stateNode,Me=!1),ct(e,t,n),Qy(n.stateNode,n.type,n.memoizedProps),W=i,Me=a;break;case 5:B||ge(n,t),al(n);case 6:if(n.tag===6&&al(n),i=W,a=Me,W=null,ct(e,t,n),W=i,Me=a,W!==null)if(Me)try{(W.nodeType===9?W.body:W.nodeName==="HTML"?W.ownerDocument.body:W).removeChild(n.stateNode),H=!0}catch(l){q(n,t,l)}else try{W.removeChild(n.stateNode),H=!0}catch(l){q(n,t,l)}break;case 18:W!==null&&(Me?(e=W,qm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),ma(e)):qm(W,n.stateNode));break;case 4:i=W,a=Me,W=n.stateNode.containerInfo,Me=!0,ct(e,t,n),W=i,Me=a;break;case 0:case 11:case 14:case 15:zn(2,n,t),B||zn(4,n,t),ct(e,t,n);break;case 1:B||(ge(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&Fg(n,t,i)),ct(e,t,n);break;case 21:ct(e,t,n);break;case 22:B=(i=B)||n.memoizedState!==null,ct(e,t,n),B=i;break;case 30:ge(n,t),ct(e,t,n);break;case 7:B||ge(n,t),ct(e,t,n);break;default:ct(e,t,n)}}function oy(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{ma(e)}catch(n){q(t,t.return,n)}}}function uy(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ma(e)}catch(n){q(t,t.return,n)}}function yT(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Nm),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Nm),t;default:throw Error(_(435,e.tag))}}function Ar(e,t){var n=yT(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var a=RT.bind(null,e,i);i.then(a,a)}})}function we(e,t,n){var i=t.deletions;if(i!==null)for(var a=0;a<i.length;a++){var l=i[a],r=e,s=t,o=s;e:for(;o!==null;){switch(o.tag){case 27:if(Vn(o.type)){W=o.stateNode,Me=!1;break e}break;case 5:W=o.stateNode,Me=!1;break e;case 3:case 4:W=o.stateNode.containerInfo,Me=!0;break e}o=o.return}if(W===null)throw Error(_(160));sy(r,s,l),W=null,Me=!1,r=l.alternate,r!==null&&(r.return=null),l.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)cy(t,e,n),t=t.sibling}var dt=null;function cy(e,t,n){var i=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var l=0;l<i.length;l++){var r=i[l];r.ref.impl=r.nextImpl}we(t,e,n),Re(e),a&4&&(zn(3,e,e.return),Ml(3,e),zn(5,e,e.return));break;case 1:we(t,e,n),Re(e),a&512&&(B||i===null||ge(i,i.return)),a&64&&fe&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(l=dt,we(t,e,n),Re(e),a&512&&(B||i===null||ge(i,i.return)),a&4)if(a=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(fe)e.stateNode=ky(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=l.ownerDocument||l;t:switch(t){case"title":i=a.getElementsByTagName("title")[0],(!i||i[wl]||i[ye]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=a.createElement(t),a.head.insertBefore(i,a.querySelector("head > title"))),Te(i,t,n),i[ye]=e,he(i),t=i;break e;case"link":if(l=Fm("link","href",a).get(t+(n.href||""))){for(r=0;r<l.length;r++)if(i=l[r],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){l.splice(r,1);break t}}i=a.createElement(t),Te(i,t,n),a.head.appendChild(i);break;case"meta":if(l=Fm("meta","content",a).get(t+(n.content||""))){for(r=0;r<l.length;r++)if(i=l[r],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){l.splice(r,1);break t}}i=a.createElement(t),Te(i,t,n),a.head.appendChild(i);break;default:throw Error(_(468,t))}i[ye]=e,he(i),t=i}e.stateNode=t}else fe||wc(l,e.type,e.stateNode);else e.stateNode=Jm(l,n,e.memoizedProps);else a!==n?(a===null?(t=i.stateNode,t===null||B||t.parentNode.removeChild(t)):a.count--,n===null?fe||wc(l,e.type,e.stateNode):Jm(l,n,e.memoizedProps)):n===null&&e.stateNode!==null&&uu(e,e.memoizedProps,i.memoizedProps);break;case 27:we(t,e,n),Re(e),a&512&&(B||i===null||ge(i,i.return)),i!==null&&a&4&&uu(e,e.memoizedProps,i.memoizedProps);break;case 5:if(l=_t,_t=!1,we(t,e,n),_t=l,Re(e),a&512&&(B||i===null||ge(i,i.return)),e.flags&32){t=e.stateNode;try{aa(t,""),H=!0}catch(c){q(e,e.return,c)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,uu(e,t,i!==null?i.memoizedProps:t)),a&1024&&(fu=!0);break;case 6:if(we(t,e,n),Re(e),a&4){if(e.stateNode===null)throw Error(_(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,H=!0}catch(c){q(e,e.return,c)}}break;case 3:if(H=!1,Yr=null,l=dt,dt=El(t.containerInfo),we(t,e,n),dt=l,Re(e),a&4&&i!==null&&i.memoizedState.isDehydrated)try{ma(t.containerInfo)}catch(c){q(e,e.return,c)}fu&&(fu=!1,fy(e)),H=!1;break;case 4:a=_t,_t=fe,i=Uh(),l=dt,dt=El(e.stateNode.containerInfo),we(t,e,n),Re(e),dt=l,H&&Qa&&(ps=!0),H=i,_t=a;break;case 12:we(t,e,n),Re(e);break;case 31:we(t,e,n),Re(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ar(e,t)));break;case 13:we(t,e,n),Re(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(Vs=je()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ar(e,t)));break;case 22:l=e.memoizedState!==null,r=i!==null&&i.memoizedState!==null;var s=fe,o=B,u=_t;fe=s||l,_t=u||l,B=o||r,we(t,e,n),B=o,_t=u,fe=s,Re(e),a&8192&&(t=e.stateNode,t._visibility=l?t._visibility&-2:t._visibility|1,!l||i===null||r||fe||B||(t=r||B,n=fe,i=B,fe=l||fe,B=t,dn(e,2),fe=n,B=i),!l&&_t||cc(e,l)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Ar(e,n))));break;case 19:we(t,e,n),Re(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ar(e,t)));break;case 30:a&512&&(B||i===null||ge(i,i.return)),a=Uh(),l=Qa,r=(n&335544064)===n,s=e.memoizedProps,Qa=r&&Wt(s.default,s.update)!=="none",we(t,e,n),Re(e),r&&i!==null&&H&&(e.flags|=4),Qa=l,H=a;break;case 21:break;case 7:a&512&&(B||i===null||ge(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:we(t,e,n),Re(e)}}function Re(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(Wg(i)){n=i;break}i=i.return}i=null;for(var a=e.return;a!==null;){if(pf(a)){var l=a.stateNode;i===null?i=[l]:i.push(l)}if(mf(a))break;a=a.return}var r=i;if(n==null)throw Error(_(160));switch(n.tag){case 27:var s=n.stateNode,o=cu(e);hs(e,o,s,r);break;case 5:var u=n.stateNode;n.flags&32&&(aa(u,""),n.flags&=-33);var c=cu(e);hs(e,c,u,r);break;case 3:case 4:var g=n.stateNode.containerInfo,f=cu(e);ac(e,f,g,r);break;default:throw Error(_(161))}}catch(m){q(e,e.return,m)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function fy(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;fy(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,ha=!0,t.reset(),ha=!1),e=e.sibling}}function Ii(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)dy(t,e),t=t.sibling;else iy(t,!1)}function dy(e,t){var n=e.alternate;if(n===null)lc(e,!1);else switch(e.tag){case 3:if(uc=Et=!1,Cm(),Ii(t,e),!Et&&!ps){if(e=bt,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var a=e[i+1];By(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+a+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),uc=!0}bt=null;break;case 5:Ii(t,e);break;case 4:i=Et,Et=!1,Ii(t,e),Et&&(ps=!0),Et=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?lc(e,!1):Ii(t,e));break;case 30:i=Et,a=Cm(),Et=!1,Ii(t,e),Et&&(e.flags|=4);var l=e.memoizedProps,r=e.stateNode;t=Kt(l,r),r=Kt(n.memoizedProps,r);var s=Wt(l.default,l.update);s==="none"?t=!1:(l=n.memoizedState,n.memoizedState=null,n=e.child,Le=0,t=gf(e,n,t,r,s,l,!0),Le!==(l===null?0:l.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(sa(e,e.memoizedProps.onUpdate),bt=a):a!==null&&(a.push.apply(a,bt),bt=a),Et=(e.flags&32)!==0?!0:i;break;default:Ii(t,e)}}function Tt(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)ay(e,t.alternate,t),t=t.sibling}function dn(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:zn(4,n,n.return),dn(n,i);break;case 1:ge(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&Fg(n,n.return,a),dn(n,i);break;case 27:(i&2)!==0&&Qy(n.stateNode,n.type,n.memoizedProps);case 5:ge(n,n.return),n.tag!==5&&n.tag!==27||al(n),dn(n,i);break;case 6:al(n);break;case 26:ge(n,n.return),a=n.stateNode,n.memoizedState!==null||a===null||B||a.parentNode.removeChild(a),dn(n,i);break;case 22:n.memoizedState===null&&dn(n,i);break;case 30:ge(n,n.return),dn(n,i);break;case 7:ge(n,n.return);default:dn(n,i)}e=e.sibling}}function ft(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var i=t.alternate,a=e,l=t,r=l.flags,s=(n&1)!==0;switch(l.tag){case 0:case 11:case 15:ft(a,l,n),Ml(4,l);break;case 1:if(ft(a,l,n),i=l,a=i.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(c){q(i,i.return,c)}if(i=l,a=i.updateQueue,a!==null){var o=i.stateNode;try{var u=a.shared.hiddenCallbacks;if(u!==null)for(a.shared.hiddenCallbacks=null,a=0;a<u.length;a++)lg(u[a],o)}catch(c){q(i,i.return,c)}}s&&r&64&&Jg(l),St(l,l.return);break;case 27:(n&2)!==0&&$g(l);case 5:l.tag!==5&&l.tag!==27||Am(l),ft(a,l,n),s&&i===null&&r&4&&ic(l),St(l,l.return);break;case 6:Am(l);break;case 26:o=l.stateNode,l.memoizedState!==null||o===null||fe||wc(El(o.ownerDocument),l.type,o),ft(a,l,n),s&&i===null&&r&4&&ic(l),St(l,l.return);break;case 12:ft(a,l,n);break;case 31:ft(a,l,n),s&&r&4&&oy(a,l);break;case 13:ft(a,l,n),s&&r&4&&uy(a,l);break;case 22:l.memoizedState===null&&ft(a,l,n),St(l,l.return);break;case 30:ft(a,l,n),St(l,l.return);break;case 7:St(l,l.return);default:ft(a,l,n)}t=t.sibling}}function yf(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Il(n))}function vf(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Il(e))}function $e(e,t,n,i){var a=(n&335544064)===n;if(t.subtreeFlags&(a?10262:10256))for(t=t.child;t!==null;)hy(e,t,n,i),t=t.sibling;else a&&ny(t)}function hy(e,t,n,i){var a=(n&335544064)===n;a&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Pr(t);var l=t.flags;switch(t.tag){case 0:case 11:case 15:$e(e,t,n,i),l&2048&&Ml(9,t);break;case 1:$e(e,t,n,i);break;case 3:$e(e,t,n,i),a&&uc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),l&2048&&(l=null,t.alternate!==null&&(l=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==l&&(t.refCount++,l!=null&&Il(l)));break;case 12:if(l&2048){$e(e,t,n,i),l=t.stateNode;try{var r=t.memoizedProps,s=r.id,o=r.onPostCommit;typeof o=="function"&&o(s,t.alternate===null?"mount":"update",l.passiveEffectDuration,-0)}catch(u){q(t,t.return,u)}}else $e(e,t,n,i);break;case 31:$e(e,t,n,i);break;case 13:$e(e,t,n,i);break;case 23:break;case 22:r=t.stateNode,s=t.alternate,t.memoizedState!==null?(a&&s!==null&&s.memoizedState===null&&Pr(s),r._visibility&2?$e(e,t,n,i):ll(e,t)):(a&&s!==null&&s.memoizedState!==null&&Pr(t),r._visibility&2?$e(e,t,n,i):(r._visibility|=2,Mi(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),l&2048&&yf(s,t);break;case 24:$e(e,t,n,i),l&2048&&vf(t.alternate,t);break;case 30:a&&(l=t.alternate,l!==null&&(It(l.child,!0),It(t.child,!0))),$e(e,t,n,i);break;default:$e(e,t,n,i)}}function Mi(e,t,n,i,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var l=e,r=t,s=n,o=i,u=r.flags;switch(r.tag){case 0:case 11:case 15:Mi(l,r,s,o,a),Ml(8,r);break;case 23:break;case 22:var c=r.stateNode;r.memoizedState!==null?c._visibility&2?Mi(l,r,s,o,a):ll(l,r):(c._visibility|=2,Mi(l,r,s,o,a)),a&&u&2048&&yf(r.alternate,r);break;case 24:Mi(l,r,s,o,a),a&&u&2048&&vf(r.alternate,r);break;default:Mi(l,r,s,o,a)}t=t.sibling}}function ll(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,a=i.flags;switch(i.tag){case 22:ll(n,i),a&2048&&yf(i.alternate,i);break;case 24:ll(n,i),a&2048&&vf(i.alternate,i);break;default:ll(n,i)}t=t.sibling}}var Xn=8192;function jn(e,t,n){if(e.subtreeFlags&Xn)for(e=e.child;e!==null;)my(e,t,n),e=e.sibling}function my(e,t,n){switch(e.tag){case 26:jn(e,t,n),e.flags&Xn&&(e.memoizedState!==null?TS(n,dt,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&$m(n,e)));break;case 5:jn(e,t,n),e.flags&Xn&&(e=e.stateNode,(t&335544128)===t&&$m(n,e));break;case 3:case 4:var i=dt;dt=El(e.stateNode.containerInfo),jn(e,t,n),dt=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=Xn,Xn=16777216,jn(e,t,n),Xn=i):jn(e,t,n));break;case 30:if((e.flags&Xn)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var a=e.stateNode;a.paired=null,qe===null&&(qe=new Map),qe.set(i,a)}jn(e,t,n);break;default:jn(e,t,n)}}function py(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Pa(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];de=i,yy(i,e)}py(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)gy(e),e=e.sibling}function gy(e){switch(e.tag){case 0:case 11:case 15:Pa(e),e.flags&2048&&zn(9,e,e.return);break;case 3:Pa(e);break;case 12:Pa(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,qr(e)):Pa(e);break;default:Pa(e)}}function qr(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];de=i,yy(i,e)}py(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:zn(8,t,t.return),qr(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,qr(t));break;default:qr(t)}e=e.sibling}}function yy(e,t){for(;de!==null;){var n=de;switch(n.tag){case 0:case 11:case 15:zn(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Il(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,de=i;else e:for(n=e;de!==null;){i=de;var a=i.sibling,l=i.return;if(ry(i),i===n){de=null;break e}if(a!==null){a.return=l,de=a;break e}de=l}}}var vT={getCacheForType:function(e){var t=ve(le),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return ve(le).controller.signal}},_T=typeof WeakMap=="function"?WeakMap:Map,k=0,Y=null,M=null,L=0,x=0,Be=null,_n=!1,_a=!1,_f=!1,Jt=0,te=0,Hn=0,ei=0,gs=0,Ge=0,ra=0,rl=null,Ue=null,dc=!1,Vs=0,vy=0,ys=1/0,vs=null,wn=null,$=0,mt=null,oi=null,Rt=0,hc=0,mc=null,_y=null,$i=null,ea=null,ta=null,sl=0,Gr=null;function Xe(){return(k&2)!==0&&L!==0?L&-L:C.T!==null?Tf():bp()}function Ey(){if(Ge===0)if((L&536870912)===0||I){var e=fr;fr<<=1,(fr&3932160)===0&&(fr=262144),Ge=e}else Ge=536870912;return e=Se.current,e!==null&&(e.flags|=32),Ge}function sa(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=Py(Kt(e.memoizedProps,n))),ea===null&&(ea=[]),ea.push(t.bind(null,i))}}function He(e,t,n){(e===Y&&(x===2||x===9)||e.cancelPendingCommit!==null)&&(oa(e,0),En(e,L,Ge,!1)),Nl(e,n),((k&2)===0||e!==Y)&&(e===Y&&((k&2)===0&&(ei|=n),te===4&&En(e,L,Ge,!1)),Mt(e))}function Ty(e,t,n){if((k&6)!==0)throw Error(_(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Cl(e,t),a=i?ST(e,t):du(e,t,!0),l=i;do{if(a===0){_a&&!i&&En(e,t,0,!1);break}else{if(n=e.current.alternate,l&&!ET(n)){a=du(e,t,!1),l=!1;continue}if(a===2){if(l=t,e.errorRecoveryDisabledLanes&l)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;e:{var s=e;a=rl;var o=s.current.memoizedState.isDehydrated;if(o&&(oa(s,r).flags|=256),r=du(s,r,!1),r!==2&&r!==6){if(_f&&!o){s.errorRecoveryDisabledLanes|=l,ei|=l,a=4;break e}l=Ue,Ue=a,l!==null&&(Ue===null?Ue=l:Ue.push.apply(Ue,l))}a=r}if(l=!1,a!==2)continue}}if(a===1){oa(e,0),En(e,t,0,!0);break}e:{switch(i=e,l=a,l){case 0:case 1:throw Error(_(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:En(i,t,Ge,!_n);break e;case 2:Ue=null;break;case 3:case 5:break;default:throw Error(_(329))}if((t&62914560)===t&&(a=Vs+300-je(),10<a)){if(En(i,t,Ge,!_n),As(i,0,!0)!==0)break e;Rt=t,i.timeoutHandle=bf(wm.bind(null,i,n,Ue,vs,dc,t,Ge,ei,ra,_n,l,"Throttled",-0,0),a);break e}wm(i,n,Ue,vs,dc,t,Ge,ei,ra,_n,l,null,-0,0)}}break}while(!0);Mt(e)}function wm(e,t,n,i,a,l,r,s,o,u,c,g,f,m){e.timeoutHandle=-1;var v=t.subtreeFlags,E=(l&335544064)===l;if(g=null,(E||v&8192||(v&16785408)===16785408)&&(g={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ot},qe=null,my(t,l,g),E&&(v=g,E=e.containerInfo,E=(E.nodeType===9?E:E.ownerDocument).__reactViewTransition,E!=null&&(v.count++,v.waitingForViewTransition=!0,v=Tl.bind(v),E.finished.then(v,v))),v=(l&62914560)===l?Vs-je():(l&4194048)===l?vy-je():0,v=SS(g,v),v!==null)){Rt=l,e.cancelPendingCommit=v(Im.bind(null,e,t,l,n,i,a,r,s,o,u,c,g,null,f,m)),En(e,l,r,!u);return}Im(e,t,l,n,i,a,r,s,o,u,c,g)}function ET(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var a=n[i],l=a.getSnapshot;a=a.value;try{if(!Qe(l(),a))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function En(e,t,n,i){t=vp(e,t),t&=~gs,t&=~ei,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var a=t;0<a;){var l=31-Ke(a),r=1<<l;i[l]=-1,a&=~r}n!==0&&Ep(e,n,t)}function Bs(){return(k&6)===0?(Ul(0,!1),!1):!0}function Ef(){if(M!==null){if(x===0)var e=M.return;else e=M,qt=hi=null,nf(e),Ji=null,ml=0,e=M;for(;e!==null;)Zg(e.alternate,e),e=e.return;M=null}}function oa(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,qT(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Rt=0,Ef(),Y=e,M=n=Gt(e.current,null),L=t,x=0,Be=null,_n=!1,_a=Cl(e,t),_f=!1,ra=Ge=gs=ei=Hn=te=0,Ue=rl=null,dc=!1,Jt=vp(e,t),Rs(),n}function Sy(e,t){w=null,C.H=cs,t===ya||t===Ms?(t=tm(),x=3):t===Qc?(t=tm(),x=4):x=t===ff?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Be=t,M===null&&(te=1,fs(e,at(t,e.current)))}function by(){var e=Se.current;return e===null?!0:(L&4194048)===L?Oe===null:(L&62914560)===L||(L&536870912)!==0?e===Oe:!1}function Ay(){var e=C.H;return C.H=cs,e===null?cs:e}function Oy(){var e=C.A;return C.A=vT,e}function _s(){te=4,_n||(L&4194048)!==L&&Se.current!==null||(_a=!0),(Hn&134217727)===0&&(ei&134217727)===0||Y===null||En(Y,L,Ge,!1)}function du(e,t,n){var i=k;k|=2;var a=Ay(),l=Oy();(Y!==e||L!==t)&&(vs=null,oa(e,t)),t=!1;var r=te;e:do try{if(x!==0&&M!==null){var s=M,o=Be;switch(x){case 8:Ef(),r=6;break e;case 3:case 2:case 9:case 6:Se.current===null&&(t=!0);var u=x;if(x=0,Be=null,Yi(e,s,o,u),n&&_a){r=0;break e}break;default:u=x,x=0,Be=null,Yi(e,s,o,u)}}TT(),r=te;break}catch(c){Sy(e,c)}while(!0);return t&&e.shellSuspendCounter++,qt=hi=null,k=i,C.H=a,C.A=l,M===null&&(Y=null,L=0,Rs()),r}function TT(){for(;M!==null;)Cy(M)}function ST(e,t){var n=k;k|=2;var i=Ay(),a=Oy();Y!==e||L!==t?(vs=null,ys=je()+500,oa(e,t)):_a=Cl(e,t);e:do try{if(x!==0&&M!==null){t=M;var l=Be;t:switch(x){case 1:x=0,Be=null,Yi(e,t,l,1);break;case 2:case 9:if(em(l)){x=0,Be=null,Rm(t);break}t=function(){x!==2&&x!==9||Y!==e||(x=7),Mt(e)},l.then(t,t);break e;case 3:x=7;break e;case 4:x=5;break e;case 7:em(l)?(x=0,Be=null,Rm(t)):(x=0,Be=null,Yi(e,t,l,7));break;case 5:var r=null;switch(M.tag){case 26:r=M.memoizedState;case 5:case 27:var s=M;if(r?Fy(r):s.stateNode.complete){x=0,Be=null;var o=s.sibling;if(o!==null)M=o;else{var u=s.return;u!==null?(M=u,xs(u)):M=null}break t}}x=0,Be=null,Yi(e,t,l,5);break;case 6:x=0,Be=null,Yi(e,t,l,6);break;case 8:Ef(),te=6;break e;default:throw Error(_(462))}}bT();break}catch(c){Sy(e,c)}while(!0);return qt=hi=null,C.H=i,C.A=a,k=n,M!==null?0:(Y=null,L=0,Rs(),te)}function bT(){for(;M!==null&&!x_();)Cy(M)}function Cy(e){var t=Qg(e.alternate,e,Jt);e.memoizedProps=e.pendingProps,t===null?xs(e):M=t}function Rm(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=ym(n,t,t.pendingProps,t.type,void 0,L);break;case 11:t=ym(n,t,t.pendingProps,t.type.render,t.ref,L);break;case 5:nf(t);var i=t;i===me&&(I?(is(i),i.tag===5&&i.stateNode!=null&&(Z=i.stateNode)):(is(i),I=!0));default:Zg(n,t),t=M=Jp(t,Jt),t=Qg(n,t,Jt)}e.memoizedProps=e.pendingProps,t===null?xs(e):M=t}function Yi(e,t,n,i){qt=hi=null,nf(t),Ji=null,ml=0;var a=t.return;try{if(cT(e,a,t,n,L)){te=1,fs(e,at(n,e.current)),M=null;return}}catch(l){if(a!==null)throw M=a,l;te=1,fs(e,at(n,e.current)),M=null;return}t.flags&32768?(I||i===1?e=!0:_a||(L&536870912)!==0?e=!1:(_n=e=!0,(i===2||i===9||i===3||i===6)&&(i=Se.current,i!==null&&i.tag===13&&(i.flags|=16384))),Ny(t,e)):xs(t)}function xs(e){var t=e;do{if((t.flags&32768)!==0){Ny(t,_n);return}e=t.return;var n=mT(t.alternate,t,Jt);if(n!==null){M=n;return}if(t=t.sibling,t!==null){M=t;return}M=t=e}while(t!==null);te===0&&(te=5)}function Ny(e,t){do{var n=pT(e.alternate,e);if(n!==null){n.flags&=32767,M=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){M=e;return}M=e=n}while(e!==null);te=6,M=null}function Im(e,t,n,i,a,l,r,s,o,u,c,g){e.cancelPendingCommit=null;do Ps();while($!==0);if((k&6)!==0)throw Error(_(327));if(t!==null){if(t===e.current)throw Error(_(177));e===Y&&(M=Y=null,L=0),oi=t,mt=e,Rt=n,mc=a,_y=i,AT(e,t,n,r,s,o,g)}}function AT(e,t,n,i,a,l,r){var s=t.lanes|t.childLanes;if(hc=s,s|=qc,J_(e,n,s,i,a,l),ea=null,(n&335544064)===n?(ta=WE(e),i=10262):(ta=null,i=10256),(t.subtreeFlags&i)!==0||(t.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,IT(Wr,function(){return vc(),null})):(e.callbackNode=null,e.callbackPriority=0),ms=!1,i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=C.T,C.T=null,a=V.p,V.p=2,l=k,k|=4;try{gT(e,t,n)}finally{k=l,V.p=a,C.T=i}}$=1,ms?$i=QT(r,e.containerInfo,ta,pc,gc,CT,yc,vc,OT,null,null):(pc(),gc(),yc())}function OT(e){if($!==0){var t=mt.onRecoverableError;t(e,{componentStack:null})}}function CT(){$===3&&($=0,dy(oi,mt),$=4)}function pc(){if($===1){$=0;var e=mt,t=oi,n=Rt,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=C.T,C.T=null;var a=V.p;V.p=2;var l=k;k|=4;try{Qa=ps=!1,cy(t,e,n),n=Sc;var r=qp(e.containerInfo),s=n.focusedElem,o=n.selectionRange;if(r!==s&&s&&s.ownerDocument&&Pp(s.ownerDocument.documentElement,s)){if(o!==null&&Pc(s)){var u=o.start,c=o.end;if(c===void 0&&(c=u),"selectionStart"in s)s.selectionStart=u,s.selectionEnd=Math.min(c,s.value.length);else{var g=s.ownerDocument||document,f=g&&g.defaultView||window;if(f.getSelection){var m=f.getSelection(),v=s.textContent.length,E=Math.min(o.start,v),b=o.end===void 0?E:Math.min(o.end,v);!m.extend&&E>b&&(r=b,b=E,E=r);var h=Kh(s,E),d=Kh(s,b);if(h&&d&&(m.rangeCount!==1||m.anchorNode!==h.node||m.anchorOffset!==h.offset||m.focusNode!==d.node||m.focusOffset!==d.offset)){var p=g.createRange();p.setStart(h.node,h.offset),m.removeAllRanges(),E>b?(m.addRange(p),m.extend(d.node,d.offset)):(p.setEnd(d.node,d.offset),m.addRange(p))}}}}for(g=[],m=s;m=m.parentNode;)m.nodeType===1&&g.push({element:m,left:m.scrollLeft,top:m.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<g.length;s++){var y=g[s];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}ha=!!Tc,Sc=Tc=null}finally{k=l,V.p=a,C.T=i}}e.current=t,$=2}}function gc(){if($===2){$=0;var e=mt,t=oi,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=C.T,C.T=null;var i=V.p;V.p=2;var a=k;k|=4;try{ay(e,t.alternate,t)}finally{k=a,V.p=i,C.T=n}}$=3}}function yc(){if($===4||$===3){$=0;var e=$i;$i=null,P_();var t=mt,n=oi,i=Rt,a=_y,l=(i&335544064)===i?10262:10256;if((n.subtreeFlags&l)!==0||(n.flags&l)!==0?$=5:($=0,oi=mt=null,wy(t,t.pendingLanes)),l=t.pendingLanes,l===0&&(wn=null),zc(i),n=n.stateNode,Ye&&typeof Ye.onCommitFiberRoot=="function")try{Ye.onCommitFiberRoot(Ol,n,void 0,(n.current.flags&128)===128)}catch{}if(a!==null){n=C.T,l=V.p,V.p=2,C.T=null;try{for(var r=t.onRecoverableError,s=0;s<a.length;s++){var o=a[s];r(o.value,{componentStack:o.stack})}}finally{C.T=n,V.p=l}}if(a=ea,r=ta,ta=null,a!==null&&(ea=null,r===null&&(r=[]),e!==null))for(o=0;o<a.length;o++)n=(0,a[o])(r),n!==void 0&&e.finished.finally(n);(Rt&3)!==0&&Ps(),Mt(t),l=t.pendingLanes,(i&261930)!==0&&(l&42)!==0?t===Gr?sl++:(sl=0,Gr=t):(sl=0,Gr=null),Ul(0,!1)}}function wy(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Il(t)))}function Ps(){return $i!==null&&($i.skipTransition(),$i=null),pc(),gc(),yc(),vc()}function vc(){if($!==5)return!1;var e=mt,t=hc;hc=0;var n=zc(Rt),i=C.T,a=V.p;try{V.p=32>n?32:n,C.T=null,n=mc,mc=null;var l=mt,r=Rt;if($=0,oi=mt=null,Rt=0,(k&6)!==0)throw Error(_(331));var s=k;if(k|=4,gy(l.current),hy(l,l.current,r,n),k=s,Ul(0,!1),Ye&&typeof Ye.onPostCommitFiberRoot=="function")try{Ye.onPostCommitFiberRoot(Ol,l)}catch{}return!0}finally{V.p=a,C.T=i,wy(e,t)}}function Dm(e,t,n){t=at(n,t),t=Fu(e.stateNode,t,2),e=On(e,t,2),e!==null&&(Nl(e,2),Mt(e))}function q(e,t,n){if(e.tag===3)Dm(e,e,n);else for(;t!==null;){if(t.tag===3){Dm(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(wn===null||!wn.has(i))){e=at(n,e),n=Gg(2),i=On(t,n,2),i!==null&&(jg(n,i,t,e),Nl(i,2),Mt(i));break}}t=t.return}}function hu(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new _T;var a=new Set;i.set(t,a)}else a=i.get(t),a===void 0&&(a=new Set,i.set(t,a));a.has(n)||(_f=!0,a.add(n),e=NT.bind(null,e,t,n),t.then(e,e))}function NT(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Y===e&&(L&n)===n&&((te===4||te===3&&(L&62914560)===L&&300>je()-Vs)&&(k&2)===0?oa(e,0):gs|=n,ra===L&&(ra=0)),Mt(e)}function Ry(e,t){t===0&&(t=_p()),e=di(e,t),e!==null&&(Nl(e,t),Mt(e))}function wT(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Ry(e,n)}function RT(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(_(314))}i!==null&&i.delete(t),Ry(e,n)}function IT(e,t){return Uc(e,t)}var ua=null,Ui=null,_c=!1,Es=!1,mu=!1,Tn=0;function Mt(e){e!==Ui&&e.next===null&&(Ui===null?ua=Ui=e:Ui=Ui.next=e),Es=!0,_c||(_c=!0,MT())}function Ul(e,t){if(!mu&&Es){mu=!0;do for(var n=!1,i=ua;i!==null;){if(!t)if(e!==0){var a=i.pendingLanes;if(a===0)var l=0;else{var r=i.suspendedLanes,s=i.pingedLanes;l=(1<<31-Ke(42|e)+1)-1,l&=a&~(r&~s),l=l&201326741?l&201326741|1:l?l|2:0}l!==0&&(n=!0,Mm(i,l))}else l=L,l=As(i,i===Y?l:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(l&3)===0||Cl(i,l)||(n=!0,Mm(i,l));i=i.next}while(n);mu=!1}}function DT(){Iy()}function Iy(){Es=_c=!1;var e=0;Tn!==0&&PT()&&(e=Tn);for(var t=je(),n=null,i=ua;i!==null;){var a=i.next,l=Dy(i,t);l===0?(i.next=null,n===null?ua=a:n.next=a,a===null&&(Ui=n)):(n=i,(e!==0||(l&3)!==0)&&(Es=!0)),i=a}$!==0&&$!==5||Ul(e,!1),Tn!==0&&(Tn=0)}function Dy(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,a=e.expirationTimes,l=e.pendingLanes&-62914561;0<l;){var r=31-Ke(l),s=1<<r,o=a[r];o===-1?((s&n)===0||(s&i)!==0)&&(a[r]=Z_(s,t)):o<=t&&(e.expiredLanes|=s),l&=~s}if(t=Y,n=L,n=As(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(x===2||x===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&Ko(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Cl(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&Ko(i),zc(n)){case 2:case 8:n=gp;break;case 32:n=Wr;break;case 268435456:n=yp;break;default:n=Wr}return i=My.bind(null,e),n=Uc(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&Ko(i),e.callbackPriority=2,e.callbackNode=null,2}function My(e,t){if($!==0&&$!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Ps()&&e.callbackNode!==n)return null;var i=L;return i=As(e,e===Y?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(Ty(e,i,t),Dy(e,je()),e.callbackNode!=null&&e.callbackNode===n?My.bind(null,e):null)}function Mm(e,t){if(Ps())return null;Ty(e,t,!0)}function MT(){GT(function(){(k&6)!==0?Uc(pp,DT):Iy()})}function Tf(){if(Tn===0){var e=ai;e===0&&(e=cr,cr<<=1,(cr&261888)===0&&(cr=256)),Tn=e}return Tn}function Um(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Dr(e)}function UT(e,t,n,i,a){if(t==="submit"&&n&&n.stateNode===a){var l=Um((a[Ve]||null).action),r=i.submitter;r&&(t=(t=r[Ve]||null)?Um(t.formAction):r.getAttribute("formAction"),t!==null&&(l=t,r=null));var s=new Cs("action","action",null,i,a);e.push({event:s,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Tn!==0){var o=new FormData(a,r);Zu(n,{pending:!0,data:o,method:a.method,action:l},null,o)}}else typeof l=="function"&&(s.preventDefault(),o=new FormData(a,r),Zu(n,{pending:!0,data:o,method:a.method,action:l},l,o))},currentTarget:a}]})}}for(Or=0;Or<Vu.length;Or++)Cr=Vu[Or],Lm=Cr.toLowerCase(),zm=Cr[0].toUpperCase()+Cr.slice(1),pt(Lm,"on"+zm);var Cr,Lm,zm,Or;pt(jp,"onAnimationEnd");pt(Yp,"onAnimationIteration");pt(Kp,"onAnimationStart");pt("dblclick","onDoubleClick");pt("focusin","onFocus");pt("focusout","onBlur");pt(jE,"onTransitionRun");pt(YE,"onTransitionStart");pt(KE,"onTransitionCancel");pt(Xp,"onTransitionEnd");ia("onMouseEnter",["mouseout","mouseover"]);ia("onMouseLeave",["mouseout","mouseover"]);ia("onPointerEnter",["pointerout","pointerover"]);ia("onPointerLeave",["pointerout","pointerover"]);ci("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ci("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ci("onBeforeInput",["compositionend","keypress","textInput","paste"]);ci("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ci("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ci("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var yl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),LT=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(yl));function Uy(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],a=i.event;i=i.listeners;e:{var l=void 0;if(t)for(var r=i.length-1;0<=r;r--){var s=i[r],o=s.instance,u=s.currentTarget;if(s=s.listener,o!==l&&a.isPropagationStopped())break e;l=s,a.currentTarget=u;try{l(a)}catch(c){es(c)}a.currentTarget=null,l=o}else for(r=0;r<i.length;r++){if(s=i[r],o=s.instance,u=s.currentTarget,s=s.listener,o!==l&&a.isPropagationStopped())break e;l=s,a.currentTarget=u;try{l(a)}catch(c){es(c)}a.currentTarget=null,l=o}}}}function D(e,t){var n=t[Rh];n===void 0&&(n=t[Rh]=new Set);var i=e+"__bubble";n.has(i)||(Ly(t,e,2,!1),n.add(i))}function pu(e,t,n){var i=0;t&&(i|=4),Ly(n,e,i,t)}var Nr="_reactListening"+Math.random().toString(36).slice(2);function Sf(e){if(!e[Nr]){e[Nr]=!0,Op.forEach(function(n){n!=="selectionchange"&&(LT.has(n)||pu(n,!1,e),pu(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Nr]||(t[Nr]=!0,pu("selectionchange",!1,t))}}function Ly(e,t,n,i){switch(av(t)){case 2:var a=CS;break;case 8:a=NS;break;default:a=Rf}n=a.bind(null,t,n,e),a=void 0,!Lu||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),i?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function gu(e,t,n,i,a){var l=i;if((t&1)===0&&(t&2)===0&&i!==null)e:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var s=i.stateNode.containerInfo;if(s===a)break;if(r===4)for(r=i.return;r!==null;){var o=r.tag;if((o===3||o===4)&&r.stateNode.containerInfo===a)return;r=r.return}for(;s!==null;){if(r=Qn(s),r===null)return;if(o=r.tag,o===5||o===6||o===26||o===27){i=l=r;continue e}s=s.parentNode}}i=i.return}Up(function(){var u=l,c=kc(n),g=[];e:{var f=Qp.get(e);if(f!==void 0){var m=Cs,v=e;switch(e){case"keypress":if(Ur(n)===0)break e;case"keydown":case"keyup":m=EE;break;case"focusin":v="focus",m=Wo;break;case"focusout":v="blur",m=Wo;break;case"beforeblur":case"afterblur":m=Wo;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=kh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=oE;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=OE;break;case jp:case Yp:case Kp:m=fE;break;case Xp:m=NE;break;case"scroll":case"scrollend":m=rE;break;case"wheel":m=RE;break;case"copy":case"cut":case"paste":m=hE;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Bh;break;case"submit":m=bE;break;case"toggle":case"beforetoggle":m=DE}var E=(t&4)!==0,b=!E&&(e==="scroll"||e==="scrollend"),h=E?f!==null?f+"Capture":null:f;E=[];for(var d=u,p;d!==null;){var y=d;if(p=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||p===null||h===null||(y=ul(d,h),y!=null&&E.push(vl(d,y,p))),b)break;d=d.return}0<E.length&&(f=new m(f,v,null,n,c),g.push({event:f,listeners:E}))}}if((t&7)===0){e:{if(m=e==="mouseover"||e==="pointerover",f=e==="mouseout"||e==="pointerout",m&&n!==Uu&&(v=n.relatedTarget||n.fromElement)&&(Qn(v)||v[pa]))break e;(f||m)&&(v=c.window===c?c:(m=c.ownerDocument)?m.defaultView||m.parentWindow:window,f?(m=n.relatedTarget||n.toElement,f=u,m=m?Qn(m):null,m!==null&&(b=Al(m),E=m.tag,m!==b||E!==5&&E!==27&&E!==6)&&(m=null)):(f=null,m=u),f!==m&&(E=kh,y="onMouseLeave",h="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(E=Bh,y="onPointerLeave",h="onPointerEnter",d="pointer"),b=f==null?v:Ka(f),p=m==null?v:Ka(m),v=new E(y,d+"leave",f,n,c),v.target=b,v.relatedTarget=p,y=null,Qn(c)===u&&(E=new E(h,d+"enter",m,n,c),E.target=p,E.relatedTarget=b,y=E),b=y,E=f&&m?Tu(f,m,zT):null,f!==null&&Hm(g,v,f,E,!1),m!==null&&b!==null&&Hm(g,b,m,E,!0)))}e:{if(f=u?Ka(u):window,m=f.nodeName&&f.nodeName.toLowerCase(),m==="select"||m==="input"&&f.type==="file")var T=Gh;else if(qh(f))if(Bp)T=PE;else{T=BE;var U=VE}else m=f.nodeName,!m||m.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?u&&Hc(u.elementType)&&(T=Gh):T=xE;if(T&&(T=T(e,u))){Vp(g,T,n,c);break e}U&&U(e,f,u)}switch(U=u?Ka(u):window,e){case"focusin":(qh(U)||U.contentEditable==="true")&&(Bi=U,Hu=u,Fa=null);break;case"focusout":Fa=Hu=Bi=null;break;case"mousedown":ku=!0;break;case"contextmenu":case"mouseup":case"dragend":ku=!1,Xh(g,n,c);break;case"selectionchange":if(GE)break;case"keydown":case"keyup":Xh(g,n,c)}var A;if(xc)e:{switch(e){case"compositionstart":var O="onCompositionStart";break e;case"compositionend":O="onCompositionEnd";break e;case"compositionupdate":O="onCompositionUpdate";break e}O=void 0}else Vi?Hp(e,n)&&(O="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(O="onCompositionStart");O&&(zp&&n.locale!=="ko"&&(Vi||O!=="onCompositionStart"?O==="onCompositionEnd"&&Vi&&(A=Lp()):(yn=c,Vc="value"in yn?yn.value:yn.textContent,Vi=!0)),U=Ts(u,O),0<U.length&&(O=new Vh(O,e,null,n,c),g.push({event:O,listeners:U}),A?O.data=A:(A=kp(n),A!==null&&(O.data=A)))),(A=UE?LE(e,n):zE(e,n))&&(O=Ts(u,"onBeforeInput"),0<O.length&&(U=new Vh("onBeforeInput","beforeinput",null,n,c),g.push({event:U,listeners:O}),U.data=A)),UT(g,e,u,n,c)}Uy(g,t)})}function vl(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ts(e,t){for(var n=t+"Capture",i=[];e!==null;){var a=e,l=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||l===null||(a=ul(e,n),a!=null&&i.unshift(vl(e,a,l)),a=ul(e,t),a!=null&&i.push(vl(e,a,l))),e.tag===3)return i;e=e.return}return[]}function zT(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Hm(e,t,n,i,a){for(var l=t._reactName,r=[];n!==null&&n!==i;){var s=n,o=s.alternate,u=s.stateNode;if(s=s.tag,o!==null&&o===i)break;s!==5&&s!==26&&s!==27||u===null||(o=u,a?(u=ul(n,l),u!=null&&r.unshift(vl(n,u,o))):a||(u=ul(n,l),u!=null&&r.push(vl(n,u,o)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var HT=/\r\n?/g,kT=/\u0000|\uFFFD/g;function km(e){return(typeof e=="string"?e:""+e).replace(HT,`
`).replace(kT,"")}function zy(e,t){return t=km(t),km(e)===t}function P(e,t,n,i,a,l){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||aa(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&aa(e,""+i);else return;break;case"className":hr(e,"class",i);break;case"tabIndex":hr(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":hr(e,n,i);break;case"style":Mp(e,i,l);return;case"data":if(t!=="object"){hr(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Dr(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof l=="function"&&(n==="formAction"?(t!=="input"&&P(e,t,"name",a.name,a,null),P(e,t,"formEncType",a.formEncType,a,null),P(e,t,"formMethod",a.formMethod,a,null),P(e,t,"formTarget",a.formTarget,a,null)):(P(e,t,"encType",a.encType,a,null),P(e,t,"method",a.method,a,null),P(e,t,"target",a.target,a,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Dr(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=Ot);return;case"onScroll":i!=null&&D("scroll",e);return;case"onScrollEnd":i!=null&&D("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(_(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(_(60));l?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=Dr(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":D("beforetoggle",e),D("toggle",e),Ir(e,"popover",i);break;case"xlinkActuate":Bt(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Bt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Bt(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Bt(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Bt(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Bt(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Bt(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Bt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Bt(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Ir(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=aE.get(n)||n,Ir(e,n,i);else return}H=!0}function Ec(e,t,n,i,a,l){switch(n){case"style":Mp(e,i,l);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(_(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(_(60));l?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")aa(e,i);else if(typeof i=="number"||typeof i=="bigint")aa(e,""+i);else return;break;case"onScroll":i!=null&&D("scroll",e);return;case"onScrollEnd":i!=null&&D("scrollend",e);return;case"onClick":i!=null&&(e.onclick=Ot);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Cp.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),l=n.slice(2,a?n.length-7:void 0),t=e[Ve]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(l,t,a),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(l,i,a);break e}H=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):Ir(e,n,i)}return}H=!0}function Te(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":D("error",e),D("load",e);var i=!1,a=!1,l;for(l in n)if(n.hasOwnProperty(l)){var r=n[l];if(r!=null)switch(l){case"src":i=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(_(137,t));default:P(e,t,l,r,n,null)}}a&&P(e,t,"srcSet",n.srcSet,n,null),i&&P(e,t,"src",n.src,n,null);return;case"input":D("invalid",e);var s=l=r=a=null,o=null,u=null;for(i in n)if(n.hasOwnProperty(i)){var c=n[i];if(c!=null)switch(i){case"name":a=c;break;case"type":r=c;break;case"checked":o=c;break;case"defaultChecked":u=c;break;case"value":l=c;break;case"defaultValue":s=c;break;case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(_(137,t));break;default:P(e,t,i,c,n,null)}}Rp(e,l,s,o,u,r,a,!1);return;case"select":D("invalid",e),i=r=l=null;for(a in n)if(n.hasOwnProperty(a)&&(s=n[a],s!=null))switch(a){case"value":l=s;break;case"defaultValue":r=s;break;case"multiple":i=s;default:P(e,t,a,s,n,null)}t=l,n=r,e.multiple=!!i,t!=null?Xi(e,!!i,t,!1):n!=null&&Xi(e,!!i,n,!0);return;case"textarea":D("invalid",e),l=a=i=null;for(r in n)if(n.hasOwnProperty(r)&&(s=n[r],s!=null))switch(r){case"value":i=s;break;case"defaultValue":a=s;break;case"children":l=s;break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(_(91));break;default:P(e,t,r,s,n,null)}Dp(e,i,a,l);return;case"option":for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null)&&(o==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":P(e,t,o,i,n,null));return;case"dialog":D("beforetoggle",e),D("toggle",e),D("cancel",e),D("close",e);break;case"iframe":case"object":D("load",e);break;case"video":case"audio":for(i=0;i<yl.length;i++)D(yl[i],e);break;case"image":D("error",e),D("load",e);break;case"details":D("toggle",e);break;case"embed":case"source":case"link":D("error",e),D("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in n)if(n.hasOwnProperty(u)&&(i=n[u],i!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(_(137,t));default:P(e,t,u,i,n,null)}return;default:if(Hc(t)){for(c in n)n.hasOwnProperty(c)&&(i=n[c],i!==void 0&&Ec(e,t,c,i,n,void 0));return}}for(s in n)n.hasOwnProperty(s)&&(i=n[s],i!=null&&P(e,t,s,i,n,null))}var VT={};function BT(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,l=null,r=null,s=null,o=null,u=null,c=null;for(m in n){var g=n[m];if(n.hasOwnProperty(m)&&g!=null)switch(m){case"checked":break;case"value":break;case"defaultValue":o=g;default:i.hasOwnProperty(m)||P(e,t,m,null,i,g)}}for(var f in i){var m=i[f];if(g=n[f],i.hasOwnProperty(f)&&(m!=null||g!=null))switch(f){case"type":m!==g&&(H=!0),l=m;break;case"name":m!==g&&(H=!0),a=m;break;case"checked":m!==g&&(H=!0),u=m;break;case"defaultChecked":m!==g&&(H=!0),c=m;break;case"value":m!==g&&(H=!0),r=m;break;case"defaultValue":m!==g&&(H=!0),s=m;break;case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(_(137,t));break;default:m!==g&&P(e,t,f,m,i,g)}}Mu(e,r,s,o,u,c,l,a);return;case"select":m=r=s=f=null;for(l in n)if(o=n[l],n.hasOwnProperty(l)&&o!=null)switch(l){case"value":break;case"multiple":m=o;default:i.hasOwnProperty(l)||P(e,t,l,null,i,o)}for(a in i)if(l=i[a],o=n[a],i.hasOwnProperty(a)&&(l!=null||o!=null))switch(a){case"value":l!==o&&(H=!0),f=l;break;case"defaultValue":l!==o&&(H=!0),s=l;break;case"multiple":l!==o&&(H=!0),r=l;default:l!==o&&P(e,t,a,l,i,o)}t=s,n=r,i=m,f!=null?Xi(e,!!n,f,!1):!!i!=!!n&&(t!=null?Xi(e,!!n,t,!0):Xi(e,!!n,n?[]:"",!1));return;case"textarea":m=f=null;for(s in n)if(a=n[s],n.hasOwnProperty(s)&&a!=null&&!i.hasOwnProperty(s))switch(s){case"value":break;case"children":break;default:P(e,t,s,null,i,a)}for(r in i)if(a=i[r],l=n[r],i.hasOwnProperty(r)&&(a!=null||l!=null))switch(r){case"value":a!==l&&(H=!0),f=a;break;case"defaultValue":a!==l&&(H=!0),m=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(_(91));break;default:a!==l&&P(e,t,r,a,i,l)}Ip(e,f,m);return;case"option":for(var v in n)f=n[v],n.hasOwnProperty(v)&&f!=null&&!i.hasOwnProperty(v)&&(v==="selected"?e.selected=!1:P(e,t,v,null,i,f));for(o in i)f=i[o],m=n[o],i.hasOwnProperty(o)&&f!==m&&(f!=null||m!=null)&&(o==="selected"?(f!==m&&(H=!0),e.selected=f&&typeof f!="function"&&typeof f!="symbol"):P(e,t,o,f,i,m));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var E in n)f=n[E],n.hasOwnProperty(E)&&f!=null&&!i.hasOwnProperty(E)&&P(e,t,E,null,i,f);for(u in i)if(f=i[u],m=n[u],i.hasOwnProperty(u)&&f!==m&&(f!=null||m!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(_(137,t));break;default:P(e,t,u,f,i,m)}return;default:if(Hc(t)){for(var b in n)f=n[b],n.hasOwnProperty(b)&&f!==void 0&&!i.hasOwnProperty(b)&&Ec(e,t,b,void 0,i,f);for(c in i)f=i[c],m=n[c],!i.hasOwnProperty(c)||f===m||f===void 0&&m===void 0||Ec(e,t,c,f,i,m);return}}for(var h in n)f=n[h],n.hasOwnProperty(h)&&f!=null&&!i.hasOwnProperty(h)&&P(e,t,h,null,i,f);for(g in i)f=i[g],m=n[g],!i.hasOwnProperty(g)||f===m||f==null&&m==null||P(e,t,g,f,i,m)}function Vm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function xT(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var a=n[i],l=a.transferSize,r=a.initiatorType,s=a.duration;if(l&&s&&Vm(r)){for(r=0,s=a.responseEnd,i+=1;i<n.length;i++){var o=n[i],u=o.startTime;if(u>s)break;var c=o.transferSize,g=o.initiatorType;c&&Vm(g)&&(o=o.responseEnd,r+=c*(o<s?1:(s-u)/(o-u)))}if(--i,t+=8*(l+r)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Tc=null,Sc=null;function _l(e){return e.nodeType===9?e:e.ownerDocument}function Bm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Hy(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function ky(e,t,n,i){return n=_l(n).createElement(e),n[ye]=i,n[Ve]=t,Te(n,e,t),he(n),n}function bc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var yu=null;function PT(){var e=window.event;return e&&e.type==="popstate"?e===yu?!1:(yu=e,!0):(yu=null,!1)}var bf=typeof setTimeout=="function"?setTimeout:void 0,qT=typeof clearTimeout=="function"?clearTimeout:void 0,xm=typeof Promise=="function"?Promise:void 0,Pm=typeof requestAnimationFrame=="function"?requestAnimationFrame:bf,GT=typeof queueMicrotask=="function"?queueMicrotask:typeof xm<"u"?function(e){return xm.resolve(null).then(e).catch(jT)}:bf;function jT(e){setTimeout(function(){throw e})}function Vn(e){return e==="head"}function qm(e,t){var n=t,i=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(a),ma(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")_u(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,_u(n);for(var l=n.firstChild;l;){var r=l.nextSibling,s=l.nodeName;l[wl]||s==="SCRIPT"||s==="STYLE"||s==="LINK"&&l.rel.toLowerCase()==="stylesheet"||n.removeChild(l),l=r}}else n==="body"&&_u(e.ownerDocument.body);n=a}while(n);ma(t)}function Gm(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function Vy(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var a=i=0;a<t.length;a++){var l=t[a];0<l.width&&0<l.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function By(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function xy(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Ac(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return xy(t,n,e)}function YT(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return xy(t,n,e)}function KT(e){return e.documentElement.clientHeight}function XT(e){this.addEventListener("load",e),this.addEventListener("error",e)}function QT(e,t,n,i,a,l,r,s,o){var u=t.nodeType===9?t:t.ownerDocument;try{var c=u.startViewTransition({update:function(){var f=u.defaultView,m=f.navigation&&f.navigation.transition,v=u.fonts.status;i();var E=[];if(v==="loaded"&&(KT(u),u.fonts.status==="loading"&&E.push(u.fonts.ready)),v=E.length,e!==null)for(var b=e.suspenseyImages,h=0,d=0;d<b.length;d++){var p=b[d];if(!p.complete){var y=p.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<f.innerHeight&&y.left<f.innerWidth){if(h+=Wy(p),h>Kr){E.length=v;break}p=new Promise(XT.bind(p)),E.push(p)}}}if(0<E.length)return f=Promise.race([Promise.all(E),new Promise(function(T){return setTimeout(T,500)})]).then(a,a),(m?Promise.allSettled([m.finished,f]):f).then(l,l);if(a(),m)return m.finished.then(l,l);l()},types:n});u.__reactViewTransition=c;var g=[];return c.ready.then(function(){for(var f=u.documentElement.getAnimations({subtree:!0}),m=0;m<f.length;m++){var v=f[m],E=v.effect,b=E.pseudoElement;if(b!=null&&b.startsWith("::view-transition")){g.push(v),v=E.getKeyframes();for(var h=b=void 0,d=!0,p=0;p<v.length;p++){var y=v[p],T=y.width;if(b===void 0)b=T;else if(b!==T){d=!1;break}if(T=y.height,h===void 0)h=T;else if(h!==T){d=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}d&&b!==void 0&&h!==void 0&&(E.setKeyframes(v),d=getComputedStyle(E.target,E.pseudoElement),d.width!==b||d.height!==h)&&(d=v[0],d.width=b,d.height=h,d=v[v.length-1],d.width=b,d.height=h,E.setKeyframes(v))}}r()},function(f){u.__reactViewTransition===c&&(u.__reactViewTransition=null);try{typeof f=="object"&&f!==null&&f.name==="InvalidStateError"&&(f.message==="View transition was skipped because document visibility state is hidden."||f.message==="Skipping view transition because document visibility state has become hidden."||f.message==="Skipping view transition because viewport size changed."||f.message==="Transition was aborted because of invalid state")&&(f=null),f!==null&&o(f)}finally{i(),a(),r()}}),c.finished.finally(function(){for(var f=0;f<g.length;f++)g[f].cancel();u.__reactViewTransition===c&&(u.__reactViewTransition=null),s()}),c}catch{return i(),a(),r(),null}}function Zn(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Zn.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:K({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Zn.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],a=0;a<n.length;a++){var l=n[a].effect;l!==null&&l.target===e&&l.pseudoElement===t&&i.push(n[a])}return i};Zn.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Py(e){return{name:e,group:new Zn("group",e),imagePair:new Zn("image-pair",e),old:new Zn("old",e),new:new Zn("new",e)}}function Ze(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Ze.prototype.addEventListener=function(e,t,n){var i=null,a=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var l=this._eventListeners;if(qy(l,e,t,n)===-1){var r=this,s=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(s=function(o){r.removeEventListener(e,t,n),typeof t=="function"?t.call(this,o):t.handleEvent(o)}),i!==null&&(a=r.removeEventListener.bind(r,e,t,n),i.addEventListener("abort",a,{once:!0}),a=i.removeEventListener.bind(i,"abort",a)),i=ca(n),l.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:a}),ke(this._fragmentFiber.child,!1,ZT,e,s,i)}this._eventListeners=l}};function ZT(e,t,n,i){return ue(e).addEventListener(t,n,i),!1}Ze.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=qy(i,e,t,n),t!==-1)){var a=i[t];n=a.attachedListener;var l=a.cleanup;a=ca(a.optionsOrUseCapture),ke(this._fragmentFiber.child,!1,JT,e,n,a),i.splice(t,1),l!==null&&l()}};function JT(e,t,n,i){return ue(e).removeEventListener(t,n,i),!1}function ca(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function jm(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function qy(e,t,n,i){if(e.length===0)return-1;i=jm(i);for(var a=0;a<e.length;a++){var l=e[a];if(l.type===t&&l.listener===n&&jm(l.optionsOrUseCapture)===i)return a}return-1}Ze.prototype.dispatchEvent=function(e){var t=ui(this._fragmentFiber);if(t===null)return!0;t=ue(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var a=0;a<n.length;a++){var l=n[a];i.addEventListener(l.type,l.attachedListener,ca(l.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(a=0;a<n.length;a++)l=n[a],i.removeEventListener(l.type,l.attachedListener,ca(l.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};Ze.prototype.focus=function(e){ke(this._fragmentFiber.child,!0,Gy,e,void 0,void 0)};function Gy(e,t){return e.tag===6?!1:(e=ue(e),oS(e,t))}Ze.prototype.focusLast=function(e){var t=[];ke(this._fragmentFiber.child,!0,Af,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Gy(t[n],e);n--);};function Af(e,t){return t.push(e),!1}Ze.prototype.blur=function(){var e=ui(this._fragmentFiber);e!==null&&(e=ue(e),e=_l(e).activeElement,e!==null&&ke(this._fragmentFiber.child,!1,FT,e,void 0,void 0))};function FT(e,t){return e.tag===6?!1:(e=ue(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Ze.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),ke(this._fragmentFiber.child,!1,WT,e,void 0,void 0)};function WT(e,t){return e.tag===6||(e=ue(e),t.observe(e)),!1}Ze.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),ke(this._fragmentFiber.child,!1,$T,e,void 0,void 0);for(var n=t=0;n<ht.length;n++){var i=ht[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):ht[t++]=i}ht.length=t}};function $T(e,t){return e.tag===6||(e=ue(e),t.unobserve(e)),!1}var ht=[],vu=!1;function eS(e,t,n){ht.push({fragmentInstance:e,observer:t,instance:n}),vu||(vu=!0,uS(function(){vu=!1;var i=ht;ht=[];for(var a=0;a<i.length;a++){var l=i[a];l.observer.unobserve(l.instance)}}))}Ze.prototype.getClientRects=function(){var e=[];return ke(this._fragmentFiber.child,!1,tS,e,void 0,void 0),e};function tS(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=ue(e),t.push.apply(t,e.getClientRects());return!1}Ze.prototype.getRootNode=function(e){var t=ui(this._fragmentFiber);return t===null?this:ue(t).getRootNode(e)};Ze.prototype.compareDocumentPosition=function(e){var t=ui(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];ke(this._fragmentFiber.child,!1,Af,n,void 0,void 0);var i=ue(t);if(n.length===0){if(n=i,bh(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var a=i=n.compareDocumentPosition(e);return n===e?a=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=fp(t)[1],n===null?a=Node.DOCUMENT_POSITION_PRECEDING:(e=ue(n).compareDocumentPosition(e),a=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),a|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=ue(n[0]),a=ue(n[n.length-1]);var l=bh(this._fragmentFiber)?t.parentElement:i;if(l==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=l.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,l=l.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=t.compareDocumentPosition(e),s=a.compareDocumentPosition(e),o=r&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=i&&l&&r&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||l&&a===e||o||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!l&&a===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||nS(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function nS(e,t,n,i,a){var l=Qn(a);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!l)e:{for(;l!==null;){if(l.tag===7&&(l===t||l.alternate===t)){n=!0;break e}l=l.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(l===null)return l=a.ownerDocument,a===l||a===l.documentElement||a===l.body;e:{for(l=t,t=ui(t);l!==null;){if(!(l.tag!==5&&l.tag!==3&&l.tag!==27||l!==t&&l.alternate!==t)){l=!0;break e}l=l.return}l=!1}return l}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!l)&&!(t=l===n)&&(t=Tu(n,l,Ah),t===null?t=!1:(ke(t,!0,M_,l,n),l=Li,Li=null,t=l!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!l)&&!(t=l===i)&&(t=Tu(i,l,Ah),t===null?t=!1:(ke(t,!0,U_,l,i),l=Li,Eu=Li=null,t=l!==null)),t):!1}function Ym(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Ze.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(_(566));var t=[];ke(this._fragmentFiber.child,!1,Af,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=fp(this._fragmentFiber);if(i=n?i[1]||i[0]||ui(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=ue(i),Ym(e,n);return}if(i=ue(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var a=t[i];a.tag===6?(a=ue(a),Ym(a,n)):ue(a).scrollIntoView(e),i+=n?-1:1}};function iS(e,t){return e=ue(e),jy(e,t),!1}function jy(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Yy(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var a=n[i];e.addEventListener(a.type,a.attachedListener,ca(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(l){for(var r=0,s=0;s<ht.length;s++){var o=ht[s];(o.fragmentInstance!==t||o.observer!==l||o.instance!==e)&&(ht[r++]=o)}ht.length=r,l.observe(e)}),jy(e,t))}function aS(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var a=n[i];e.removeEventListener(a.type,a.attachedListener,ca(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(l){typeof l.rootMargin=="string"?eS(t,l,e):l.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Oc(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Oc(n),Os(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function lS(e,t,n,i){for(;e.nodeType===1;){var a=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[wl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(l=e.getAttribute("rel"),l==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(l!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(l=e.getAttribute("src"),(l!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&l&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var l=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===l)return e}else return e;if(e=rt(e.nextSibling),e===null)break}return null}function rS(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=rt(e.nextSibling),e===null))return null;return e}function Ky(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=rt(e.nextSibling),e===null))return null;return e}function Cc(e){return e.data==="$?"||e.data==="$~"}function Of(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function sS(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function rt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Nc=null;function Km(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return rt(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Xm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function oS(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function uS(e){Pm(function(){Pm(function(t){return e(t)})})}function Xy(e,t,n){switch(t=_l(n),e){case"html":if(e=t.documentElement,!e)throw Error(_(452));return e;case"head":if(e=t.head,!e)throw Error(_(453));return e;case"body":if(e=t.body,!e)throw Error(_(454));return e;default:throw Error(_(451))}}function Qy(e,t,n){for(var i in n){var a=n[i];n.hasOwnProperty(i)&&a!=null&&P(e,t,i,null,VT,a)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Ot&&(e.onclick=null),Os(e)}function _u(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Os(e)}var st=new Map,Qm=new Set;function El(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var $t=V.d;V.d={f:cS,r:fS,D:dS,C:hS,L:mS,m:pS,X:yS,S:gS,M:vS};function cS(){var e=$t.f(),t=Bs();return e||t}function fS(e){var t=ga(e);t!==null&&t.tag===5&&t.type==="form"?Mg(t):$t.r(e)}var Ea=typeof document>"u"?null:document;function Zy(e,t,n){var i=Ea;if(i&&typeof t=="string"&&t){var a=it(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),Qm.has(a)||(Qm.add(a),e={rel:e,crossOrigin:n,href:t},i.querySelector(a)===null&&(t=i.createElement("link"),Te(t,"link",e),he(t),i.head.appendChild(t)))}}function dS(e){$t.D(e),Zy("dns-prefetch",e,null)}function hS(e,t){$t.C(e,t),Zy("preconnect",e,t)}function mS(e,t,n){$t.L(e,t,n);var i=Ea;if(i&&e&&t){var a='link[rel="preload"][as="'+it(t)+'"]';t==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+it(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+it(n.imageSizes)+'"]')):a+='[href="'+it(e)+'"]';var l=a;switch(t){case"style":l=fa(e);break;case"script":l=Ta(e)}if(!(st.has(l)||(e=K({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),st.set(l,e),i.querySelector(a)!==null||t==="style"&&i.querySelector(Ll(l))||t==="script"&&i.querySelector(zl(l))))){var r=i.createElement("link");Te(r,"link",e),t==="style"&&(r[$r]=!0,r.onload=r.onerror=function(){Ap(r)}),he(r),i.head.appendChild(r)}}}function pS(e,t){$t.m(e,t);var n=Ea;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+it(i)+'"][href="'+it(e)+'"]',l=a;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":l=Ta(e)}if(!st.has(l)&&(e=K({rel:"modulepreload",href:e},t),st.set(l,e),n.querySelector(a)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(zl(l)))return}i=n.createElement("link"),Te(i,"link",e),he(i),n.head.appendChild(i)}}}function gS(e,t,n){$t.S(e,t,n);var i=Ea;if(i&&e){var a=Ki(i).hoistableStyles,l=fa(e);t=t||"default";var r=a.get(l);if(!r){var s={loading:0,preload:null};if(r=i.querySelector(Ll(l)))s.loading=5;else{e=K({rel:"stylesheet",href:e,"data-precedence":t},n),(n=st.get(l))&&Cf(e,n);var o=r=i.createElement("link");he(o),Te(o,"link",e),o._p=new Promise(function(u,c){o.onload=u,o.onerror=c}),o.addEventListener("load",function(){s.loading|=1}),o.addEventListener("error",function(){s.loading|=2}),s.loading|=4,jr(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:s},a.set(l,r)}}}function yS(e,t){$t.X(e,t);var n=Ea;if(n&&e){var i=Ki(n).hoistableScripts,a=Ta(e),l=i.get(a);l||(l=n.querySelector(zl(a)),l||(e=K({src:e,async:!0},t),(t=st.get(a))&&Nf(e,t),l=n.createElement("script"),he(l),Te(l,"link",e),n.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},i.set(a,l))}}function vS(e,t){$t.M(e,t);var n=Ea;if(n&&e){var i=Ki(n).hoistableScripts,a=Ta(e),l=i.get(a);l||(l=n.querySelector(zl(a)),l||(e=K({src:e,async:!0,type:"module"},t),(t=st.get(a))&&Nf(e,t),l=n.createElement("script"),he(l),Te(l,"link",e),n.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},i.set(a,l))}}function Zm(e,t,n,i){var a=(a=Sn.current)?El(a):null;if(!a)throw Error(_(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=fa(n.href),t=Ki(a).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=fa(n.href);var l=Ki(a).hoistableStyles,r=l.get(e);if(r||(a=a.ownerDocument||a,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},l.set(e,r),(l=a.querySelector(Ll(e)))?l._p||(r.instance=l,r.state.loading=5):(l=st.get(e),l||(l={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},st.set(e,l)),_S(a,e,l,r.state))),t&&i===null)throw Error(_(528,""));return r}if(t&&i!==null)throw Error(_(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Ta(n),t=Ki(a).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(_(444,e))}}function fa(e){return'href="'+it(e)+'"'}function Ll(e){return'link[rel="stylesheet"]['+e+"]"}function Jy(e){return K({},e,{"data-precedence":e.precedence,precedence:null})}function _S(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[$r]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[$r]=!0,t.onload=t.onerror=Ap.bind(null,t),Te(t,"link",n),he(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function Ta(e){return'[src="'+it(e)+'"]'}function zl(e){return"script[async]"+e}function Jm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+it(n.href)+'"]');if(i)return t.instance=i,he(i),i;var a=K({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),he(i),Te(i,"style",a),jr(i,n.precedence,e),t.instance=i;case"stylesheet":a=fa(n.href);var l=e.querySelector(Ll(a));if(l)return t.state.loading|=4,t.instance=l,he(l),l;i=Jy(n),(a=st.get(a))&&Cf(i,a),l=(e.ownerDocument||e).createElement("link"),he(l);var r=l;return r._p=new Promise(function(s,o){r.onload=s,r.onerror=o}),Te(l,"link",i),t.state.loading|=4,jr(l,n.precedence,e),t.instance=l;case"script":return l=Ta(n.src),(a=e.querySelector(zl(l)))?(t.instance=a,he(a),a):(i=n,(a=st.get(l))&&(i=K({},n),Nf(i,a)),e=e.ownerDocument||e,a=e.createElement("script"),he(a),Te(a,"link",i),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(_(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,jr(i,n.precedence,e));return t.instance}function jr(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=i.length?i[i.length-1]:null,l=a,r=0;r<i.length;r++){var s=i[r];if(s.dataset.precedence===t)l=s;else if(l!==a)break}l?l.parentNode.insertBefore(e,l.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Cf(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Nf(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Yr=null;function Fm(e,t,n){if(Yr===null){var i=new Map,a=Yr=new Map;a.set(n,i)}else a=Yr,i=a.get(n),i||(i=new Map,a.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),a=0;a<n.length;a++){var l=n[a];if(!(l[wl]||l[ye]||e==="link"&&l.getAttribute("rel")==="stylesheet")&&l.namespaceURI!=="http://www.w3.org/2000/svg"){var r=l.getAttribute(t)||"";r=e+r;var s=i.get(r);s?s.push(l):i.set(r,[l])}}return i}function wc(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function ES(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Wm(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Fy(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Wy(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function $m(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Wy(t),e.suspenseyImages.push(t)),e=bS.bind(e),t.decode().then(e,e))}function TS(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var a=fa(i.href),l=t.querySelector(Ll(a));if(l){t=l._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Tl.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=l,he(l);return}l=t.ownerDocument||t,i=Jy(i),(a=st.get(a))&&Cf(i,a),l=l.createElement("link"),he(l);var r=l;r._p=new Promise(function(s,o){r.onload=s,r.onerror=o}),Te(l,"link",i),n.instance=l}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Tl.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Kr=0;function SS(e,t){return e.stylesheets&&e.count===0&&Xr(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&Xr(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4+t);0<e.imgBytes&&Kr===0&&(Kr=62500*xT());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xr(e,e.stylesheets),e.unsuspend)){var l=e.unsuspend;e.unsuspend=null,l()}},(e.imgBytes>Kr?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(a)}}:null}function $y(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Xr(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Tl(){this.count--,$y(this)}function bS(){this.imgCount--,$y(this)}var Ss=null;function Xr(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Ss=new Map,t.forEach(AS,e),Ss=null,Tl.call(e))}function AS(e,t){if(!(t.state.loading&4)){var n=Ss.get(e);if(n)var i=n.get(null);else{n=new Map,Ss.set(e,n);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),l=0;l<a.length;l++){var r=a[l];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}a=t.instance,r=a.getAttribute("data-precedence"),l=n.get(r)||i,l===i&&n.set(null,a),n.set(r,a),this.count++,i=Tl.bind(this),a.addEventListener("load",i),a.addEventListener("error",i),l?l.parentNode.insertBefore(a,l.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var da={$$typeof:At,Provider:null,Consumer:null,_currentValue:Jn,_currentValue2:Jn,_threadCount:0};function OS(e,t,n,i,a,l,r,s,o){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Xo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Xo(0),this.hiddenUpdates=Xo(null),this.identifierPrefix=i,this.onUncaughtError=a,this.onCaughtError=l,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.transitionTypes=null,this.incompleteTransitions=new Map}function ev(e,t,n,i,a,l,r,s,o,u,c,g){return e=new OS(e,t,n,r,o,u,c,g,s),t=1,l===!0&&(t|=24),l=ze(3,null,null,t),e.current=l,l.stateNode=e,t=Kc(),t.refCount++,e.pooledCache=t,t.refCount++,l.memoizedState={element:i,isDehydrated:n,cache:t},Zc(l),e}function tv(e){return e?(e=qi,e):qi}function nv(e,t,n,i,a,l){a=tv(a),i.context===null?i.context=a:i.pendingContext=a,i=An(t),i.payload={element:n},l=l===void 0?null:l,l!==null&&(i.callback=l),n=On(e,i,t),n!==null&&(He(n,e,t),$a(n,e,t))}function ep(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function wf(e,t){ep(e,t),(e=e.alternate)&&ep(e,t)}function iv(e){if(e.tag===13||e.tag===31){var t=di(e,67108864);t!==null&&He(t,e,67108864),wf(e,67108864)}}function tp(e){if(e.tag===13||e.tag===31){var t=Xe();t=Lc(t);var n=di(e,t);n!==null&&He(n,e,t),wf(e,t)}}var ha=!0;function CS(e,t,n,i){var a=C.T;C.T=null;var l=V.p;try{V.p=2,Rf(e,t,n,i)}finally{V.p=l,C.T=a}}function NS(e,t,n,i){var a=C.T;C.T=null;var l=V.p;try{V.p=8,Rf(e,t,n,i)}finally{V.p=l,C.T=a}}function Rf(e,t,n,i){if(ha){var a=Rc(i);if(a===null)gu(e,t,i,bs,n),np(e,i);else if(RS(a,e,t,n,i))i.stopPropagation();else if(np(e,i),t&4&&-1<wS.indexOf(e)){for(;a!==null;){var l=ga(a);if(l!==null)switch(l.tag){case 3:if(l=l.stateNode,l.current.memoizedState.isDehydrated){var r=Yn(l.pendingLanes);if(r!==0){var s=l;for(s.pendingLanes|=2,s.entangledLanes|=2;r;){var o=1<<31-Ke(r);s.entanglements[1]|=o,r&=~o}Mt(l),(k&6)===0&&(ys=je()+500,Ul(0,!1))}}break;case 31:case 13:s=di(l,2),s!==null&&He(s,l,2),Bs(),wf(l,2)}if(l=Rc(i),l===null&&gu(e,t,i,bs,n),l===a)break;a=l}a!==null&&i.stopPropagation()}else gu(e,t,i,null,n)}}function Rc(e){return e=kc(e),If(e)}var bs=null;function If(e){if(bs=null,e=Qn(e),e!==null){var t=Al(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=op(t),e!==null)return e;e=null}else if(n===31){if(e=up(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return bs=e,null}function av(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(q_()){case pp:return 2;case gp:return 8;case Wr:case G_:return 32;case yp:return 268435456;default:return 32}default:return 32}}var Ic=!1,Rn=null,In=null,Dn=null,Sl=new Map,bl=new Map,pn=[],wS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function np(e,t){switch(e){case"focusin":case"focusout":Rn=null;break;case"dragenter":case"dragleave":In=null;break;case"mouseover":case"mouseout":Dn=null;break;case"pointerover":case"pointerout":Sl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":bl.delete(t.pointerId)}}function qa(e,t,n,i,a,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:l,targetContainers:[a]},t!==null&&(t=ga(t),t!==null&&iv(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function RS(e,t,n,i,a){switch(t){case"focusin":return Rn=qa(Rn,e,t,n,i,a),!0;case"dragenter":return In=qa(In,e,t,n,i,a),!0;case"mouseover":return Dn=qa(Dn,e,t,n,i,a),!0;case"pointerover":var l=a.pointerId;return Sl.set(l,qa(Sl.get(l)||null,e,t,n,i,a)),!0;case"gotpointercapture":return l=a.pointerId,bl.set(l,qa(bl.get(l)||null,e,t,n,i,a)),!0}return!1}function lv(e){var t=Qn(e.target);if(t!==null){var n=Al(t);if(n!==null){if(t=n.tag,t===13){if(t=op(n),t!==null){e.blockedOn=t,wh(e.priority,function(){tp(n)});return}}else if(t===31){if(t=up(n),t!==null){e.blockedOn=t,wh(e.priority,function(){tp(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Qr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Rc(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);Uu=i,n.target.dispatchEvent(i),Uu=null}else return t=ga(n),t!==null&&iv(t),e.blockedOn=n,!1;t.shift()}return!0}function ip(e,t,n){Qr(e)&&n.delete(t)}function IS(){Ic=!1,Rn!==null&&Qr(Rn)&&(Rn=null),In!==null&&Qr(In)&&(In=null),Dn!==null&&Qr(Dn)&&(Dn=null),Sl.forEach(ip),bl.forEach(ip)}function wr(e,t){e.blockedOn===t&&(e.blockedOn=null,Ic||(Ic=!0,ce.unstable_scheduleCallback(ce.unstable_NormalPriority,IS)))}var Rr=null;function ap(e){Rr!==e&&(Rr=e,ce.unstable_scheduleCallback(ce.unstable_NormalPriority,function(){Rr===e&&(Rr=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],a=e[t+2];if(typeof i!="function"){if(If(i||n)===null)continue;break}var l=ga(n);l!==null&&(e.splice(t,3),t-=3,Zu(l,{pending:!0,data:a,method:n.method,action:i},i,a))}}))}function ma(e){function t(o){return wr(o,e)}Rn!==null&&wr(Rn,e),In!==null&&wr(In,e),Dn!==null&&wr(Dn,e),Sl.forEach(t),bl.forEach(t);for(var n=0;n<pn.length;n++){var i=pn[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<pn.length&&(n=pn[0],n.blockedOn===null);)lv(n),n.blockedOn===null&&pn.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var a=n[i],l=n[i+1],r=a[Ve]||null;if(typeof l=="function")r||ap(n);else if(r){var s=null;if(l&&l.hasAttribute("formAction")){if(a=l,r=l[Ve]||null)s=r.formAction;else if(If(a)!==null)continue}else s=r.action;typeof s=="function"?n[i+1]=s:(n.splice(i,3),i-=3),ap(n)}}}function rv(){function e(l){l.canIntercept&&l.info==="react-transition"&&l.intercept({handler:function(){return new Promise(function(r){return a=r})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var l=navigation.currentEntry;l&&l.url!=null&&navigation.navigate(l.url,{state:l.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function Df(e){this._internalRoot=e}qs.prototype.render=Df.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(_(409));var n=t.current,i=Xe();nv(n,i,e,t,null,null)};qs.prototype.unmount=Df.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;nv(e.current,2,null,e,null,null),Bs(),t[pa]=null}};function qs(e){this._internalRoot=e}qs.prototype.unstable_scheduleHydration=function(e){if(e){var t=bp();e={blockedOn:null,target:e,priority:t};for(var n=0;n<pn.length&&t!==0&&t<pn[n].priority;n++);pn.splice(n,0,e),n===0&&lv(e)}};var lp=rp.version;if(lp!=="19.3.1")throw Error(_(527,lp,"19.3.1"));V.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(_(188)):(e=Object.keys(e).join(","),Error(_(268,e)));return e=D_(t),e=e!==null?cp(e):null,e=e===null?null:e.stateNode,e};var DS={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:C,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Ga=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Ga.isDisabled&&Ga.supportsFiber))try{Ol=Ga.inject(DS),Ye=Ga}catch{}var Ga;Gs.createRoot=function(e,t){if(!sp(e))throw Error(_(299));var n=!1,i="",a=xg,l=Pg,r=qg;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(l=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=ev(e,1,!1,null,null,n,i,null,a,l,r,rv),e[pa]=t.current,Sf(e),new Df(t)};Gs.hydrateRoot=function(e,t,n){if(!sp(e))throw Error(_(299));var i=!1,a="",l=xg,r=Pg,s=qg,o=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(s=n.onRecoverableError),n.formState!==void 0&&(o=n.formState)),t=ev(e,1,!0,t,n??null,i,a,o,l,r,s,rv),t.context=tv(null),n=t.current,i=Xe(),i=Lc(i),a=An(i),a.callback=null,On(n,a,i),n=i,t.current.lanes=n,Nl(t,n),Mt(t),e[pa]=t.current,Sf(e),new qs(t)};Gs.version="19.3.1"});var cv=sn((sO,uv)=>{"use strict";function ov(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ov)}catch(e){console.error(e)}}ov(),uv.exports=sv()});var R=Gd(ar()),e_=Gd(cv());/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fv=()=>{};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mv=function(e){let t=[],n=0;for(let i=0;i<e.length;i++){let a=e.charCodeAt(i);a<128?t[n++]=a:a<2048?(t[n++]=a>>6|192,t[n++]=a&63|128):(a&64512)===55296&&i+1<e.length&&(e.charCodeAt(i+1)&64512)===56320?(a=65536+((a&1023)<<10)+(e.charCodeAt(++i)&1023),t[n++]=a>>18|240,t[n++]=a>>12&63|128,t[n++]=a>>6&63|128,t[n++]=a&63|128):(t[n++]=a>>12|224,t[n++]=a>>6&63|128,t[n++]=a&63|128)}return t},MS=function(e){let t=[],n=0,i=0;for(;n<e.length;){let a=e[n++];if(a<128)t[i++]=String.fromCharCode(a);else if(a>191&&a<224){let l=e[n++];t[i++]=String.fromCharCode((a&31)<<6|l&63)}else if(a>239&&a<365){let l=e[n++],r=e[n++],s=e[n++],o=((a&7)<<18|(l&63)<<12|(r&63)<<6|s&63)-65536;t[i++]=String.fromCharCode(55296+(o>>10)),t[i++]=String.fromCharCode(56320+(o&1023))}else{let l=e[n++],r=e[n++];t[i++]=String.fromCharCode((a&15)<<12|(l&63)<<6|r&63)}}return t.join("")},pv={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(e,t){if(!Array.isArray(e))throw Error("encodeByteArray takes an array as a parameter");this.init_();let n=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,i=[];for(let a=0;a<e.length;a+=3){let l=e[a],r=a+1<e.length,s=r?e[a+1]:0,o=a+2<e.length,u=o?e[a+2]:0,c=l>>2,g=(l&3)<<4|s>>4,f=(s&15)<<2|u>>6,m=u&63;o||(m=64,r||(f=64)),i.push(n[c],n[g],n[f],n[m])}return i.join("")},encodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(e):this.encodeByteArray(mv(e),t)},decodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(e):MS(this.decodeStringToByteArray(e,t))},decodeStringToByteArray(e,t){this.init_();let n=t?this.charToByteMapWebSafe_:this.charToByteMap_,i=[];for(let a=0;a<e.length;){let l=n[e.charAt(a++)],s=a<e.length?n[e.charAt(a)]:0;++a;let u=a<e.length?n[e.charAt(a)]:64;++a;let g=a<e.length?n[e.charAt(a)]:64;if(++a,l==null||s==null||u==null||g==null)throw new Lf;let f=l<<2|s>>4;if(i.push(f),u!==64){let m=s<<4&240|u>>2;if(i.push(m),g!==64){let v=u<<6&192|g;i.push(v)}}}return i},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let e=0;e<this.ENCODED_VALS.length;e++)this.byteToCharMap_[e]=this.ENCODED_VALS.charAt(e),this.charToByteMap_[this.byteToCharMap_[e]]=e,this.byteToCharMapWebSafe_[e]=this.ENCODED_VALS_WEBSAFE.charAt(e),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]]=e,e>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)]=e,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)]=e)}}},Lf=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},US=function(e){let t=mv(e);return pv.encodeByteArray(t,!0)},Hf=function(e){return US(e).replace(/\./g,"")},js=function(e){try{return pv.decodeString(e,!0)}catch(t){console.error("base64Decode failed: ",t)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function LS(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zS=()=>LS().__FIREBASE_DEFAULTS__,HS=()=>{if(typeof process>"u"||typeof process.env>"u")return;let e=process.env.__FIREBASE_DEFAULTS__;if(e)return JSON.parse(e)},kS=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,VS=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,dv=new Set;function Mf(e){dv.has(e)||(dv.add(e),console.warn(`[@firebase/util] ${e}`))}function BS(e){if(typeof e!="string")return!1;let t=VS.exec(e);if(!t)return!1;let n=Number(t[1]);return n>=1&&n<=65535}function xS(e){if(!e||typeof e!="object"||Array.isArray(e))return;let t=e;if("forceEnvironment"in t&&(Mf("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete t.forceEnvironment),"emulatorHosts"in t){let n=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!n||!kS.test(n))Mf(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${n||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete t.emulatorHosts;else if(!t.emulatorHosts||typeof t.emulatorHosts!="object"||Array.isArray(t.emulatorHosts))delete t.emulatorHosts;else{for(let i of Object.keys(t.emulatorHosts)){let a=t.emulatorHosts[i];BS(a)||(Mf(`Ignoring \`emulatorHosts.${i}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(a)}' is not a loopback host, so '${i}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete t.emulatorHosts[i])}Object.keys(t.emulatorHosts).length===0&&delete t.emulatorHosts}}return Object.keys(t).length>0?t:void 0}var PS=()=>{if(typeof document>"u")return;let e;try{e=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let t=e&&js(e[1]);return t?xS(JSON.parse(t)):void 0},kf=()=>{try{return fv()||zS()||HS()||PS()}catch(e){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`);return}},gv=e=>kf()?.emulatorHosts?.[e];var Vf=()=>kf()?.config,Bf=e=>kf()?.[`_${e}`];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Sa=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((t,n)=>{this.resolve=t,this.reject=n})}wrapCallback(t){return(n,i)=>{n?this.reject(n):this.resolve(i),typeof t=="function"&&(this.promise.catch(()=>{}),t.length===1?t(n):t(n,i))}}};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ce(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function yv(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Ce())}function vv(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function _v(){let e=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof e=="object"&&e.id!==void 0}function Ev(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Tv(){let e=Ce();return e.indexOf("MSIE ")>=0||e.indexOf("Trident/")>=0}function Sv(){try{return typeof indexedDB=="object"}catch{return!1}}function bv(){return new Promise((e,t)=>{try{let n=!0,i="validate-browser-context-for-indexeddb-analytics-module",a=self.indexedDB.open(i);a.onsuccess=()=>{a.result.close(),n||self.indexedDB.deleteDatabase(i),e(!0)},a.onupgradeneeded=()=>{n=!1},a.onerror=()=>{t(a.error?.message||"")}}catch(n){t(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qS="FirebaseError",ot=class e extends Error{constructor(t,n,i){super(n),this.code=t,this.customData=i,this.name=qS,Object.setPrototypeOf(this,e.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,en.prototype.create)}},en=class{constructor(t,n,i){this.service=t,this.serviceName=n,this.errors=i}create(t,...n){let i=n[0]||{},a=`${this.service}/${t}`,l=this.errors[t],r=l?GS(l,i):"Error",s=`${this.serviceName}: ${r} (${a}).`;return new ot(a,s,i)}};function GS(e,t){try{let n=0,i="";for(;n<e.length;){let a=e.indexOf("{$",n);if(a===-1){i+=e.substring(n);break}let l=e.indexOf("}",a+2);if(l===-1){i+=e.substring(n);break}let r=e.substring(a+2,l),s=t[r];i+=e.substring(n,a)+(s!=null?String(s):`<${r}?>`),n=l+1}return i}catch{return e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Av(e){for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t))return!1;return!0}function Bn(e,t){if(e===t)return!0;let n=Object.keys(e),i=Object.keys(t);for(let a of n){if(!i.includes(a))return!1;let l=e[a],r=t[a];if(hv(l)&&hv(r)){if(!Bn(l,r))return!1}else if(l!==r)return!1}for(let a of i)if(!n.includes(a))return!1;return!0}function hv(e){return e!==null&&typeof e=="object"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ba(e){let t=[];for(let[n,i]of Object.entries(e))Array.isArray(i)?i.forEach(a=>{t.push(encodeURIComponent(n)+"="+encodeURIComponent(a))}):t.push(encodeURIComponent(n)+"="+encodeURIComponent(i));return t.length?"&"+t.join("&"):""}function Aa(e){let t={};return e.replace(/^\?/,"").split("&").forEach(i=>{if(i){let[a,l]=i.split("=");t[decodeURIComponent(a)]=decodeURIComponent(l)}}),t}function Oa(e){let t=e.indexOf("?");if(!t)return"";let n=e.indexOf("#",t);return e.substring(t,n>0?n:void 0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ov(e,t){let n=new zf(e,t);return n.subscribe.bind(n)}var zf=class{constructor(t,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{t(this)}).catch(i=>{this.error(i)})}next(t){this.forEachObserver(n=>{n.next(t)})}error(t){this.forEachObserver(n=>{n.error(t)}),this.close(t)}complete(){this.forEachObserver(t=>{t.complete()}),this.close()}subscribe(t,n,i){let a;if(t===void 0&&n===void 0&&i===void 0)throw new Error("Missing Observer.");jS(t,["next","error","complete"])?a=t:a={next:t,error:n,complete:i},a.next===void 0&&(a.next=Uf),a.error===void 0&&(a.error=Uf),a.complete===void 0&&(a.complete=Uf);let l=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?a.error(this.finalError):a.complete()}catch{}}),this.observers.push(a),l}unsubscribeOne(t){this.observers===void 0||this.observers[t]===void 0||(delete this.observers[t],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(t){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,t)}sendOne(t,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[t]!==void 0)try{n(this.observers[t])}catch(i){typeof console<"u"&&console.error&&console.error(i)}})}close(t){this.finalized||(this.finalized=!0,t!==void 0&&(this.finalError=t),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function jS(e,t){if(typeof e!="object"||e===null)return!1;for(let n of t)if(n in e&&typeof e[n]=="function")return!0;return!1}function Uf(){}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cO=14400*1e3;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Je(e){return e&&e._delegate?e._delegate:e}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ys(e){try{return(e.startsWith("http://")||e.startsWith("https://")?new URL(e).hostname:e).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Cv(e){return(await fetch(e,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ut=class{constructor(t,n,i){this.name=t,this.instanceFactory=n,this.type=i,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(t){return this.instantiationMode=t,this}setMultipleInstances(t){return this.multipleInstances=t,this}setServiceProps(t){return this.serviceProps=t,this}setInstanceCreatedCallback(t){return this.onInstanceCreated=t,this}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mi="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xf=class{constructor(t,n){this.name=t,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(t){let n=this.normalizeInstanceIdentifier(t);if(!this.instancesDeferred.has(n)){let i=new Sa;if(this.instancesDeferred.set(n,i),this.isInitialized(n)||this.shouldAutoInitialize())try{let a=this.getOrInitializeService({instanceIdentifier:n});a&&i.resolve(a)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(t){let n=this.normalizeInstanceIdentifier(t?.identifier),i=t?.optional??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(a){if(i)return null;throw a}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(t){if(t.name!==this.name)throw Error(`Mismatching Component ${t.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=t,!!this.shouldAutoInitialize()){if(KS(t))try{this.getOrInitializeService({instanceIdentifier:mi})}catch{}for(let[n,i]of this.instancesDeferred.entries()){let a=this.normalizeInstanceIdentifier(n);try{let l=this.getOrInitializeService({instanceIdentifier:a});i.resolve(l)}catch{}}}}clearInstance(t=mi){this.instancesDeferred.delete(t),this.instancesOptions.delete(t),this.instances.delete(t)}async delete(){let t=Array.from(this.instances.values());await Promise.all([...t.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...t.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(t=mi){return this.instances.has(t)}getOptions(t=mi){return this.instancesOptions.get(t)||{}}initialize(t={}){let{options:n={}}=t,i=this.normalizeInstanceIdentifier(t.instanceIdentifier);if(this.isInitialized(i))throw Error(`${this.name}(${i}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let a=this.getOrInitializeService({instanceIdentifier:i,options:n});for(let[l,r]of this.instancesDeferred.entries()){let s=this.normalizeInstanceIdentifier(l);i===s&&r.resolve(a)}return a}onInit(t,n){let i=this.normalizeInstanceIdentifier(n),a=this.onInitCallbacks.get(i)??new Set;a.add(t),this.onInitCallbacks.set(i,a);let l=this.instances.get(i);return l&&t(l,i),()=>{a.delete(t)}}invokeOnInitCallbacks(t,n){let i=this.onInitCallbacks.get(n);if(i)for(let a of i)try{a(t,n)}catch{}}getOrInitializeService({instanceIdentifier:t,options:n={}}){let i=this.instances.get(t);if(!i&&this.component&&(i=this.component.instanceFactory(this.container,{instanceIdentifier:YS(t),options:n}),this.instances.set(t,i),this.instancesOptions.set(t,n),this.invokeOnInitCallbacks(i,t),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,t,i)}catch{}return i||null}normalizeInstanceIdentifier(t=mi){return this.component?this.component.multipleInstances?t:mi:t}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function YS(e){return e===mi?void 0:e}function KS(e){return e.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ks=class{constructor(t){this.name=t,this.providers=new Map}addComponent(t){let n=this.getProvider(t.name);if(n.isComponentSet())throw new Error(`Component ${t.name} has already been registered with ${this.name}`);n.setComponent(t)}addOrOverwriteComponent(t){this.getProvider(t.name).isComponentSet()&&this.providers.delete(t.name),this.addComponent(t)}getProvider(t){if(this.providers.has(t))return this.providers.get(t);let n=new xf(t,this);return this.providers.set(t,n),n}getProviders(){return Array.from(this.providers.values())}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Nv;(function(e){e.LAZY="LAZY",e.EAGER="EAGER",e.EXPLICIT="EXPLICIT"})(Nv||(Nv={}));var wv;(function(e){e.PUBLIC="PUBLIC",e.PRIVATE="PRIVATE",e.VERSION="VERSION"})(wv||(wv={}));/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var XS=[],j;(function(e){e[e.DEBUG=0]="DEBUG",e[e.VERBOSE=1]="VERBOSE",e[e.INFO=2]="INFO",e[e.WARN=3]="WARN",e[e.ERROR=4]="ERROR",e[e.SILENT=5]="SILENT"})(j||(j={}));var QS={debug:j.DEBUG,verbose:j.VERBOSE,info:j.INFO,warn:j.WARN,error:j.ERROR,silent:j.SILENT},ZS=j.INFO,JS={[j.DEBUG]:"log",[j.VERBOSE]:"log",[j.INFO]:"info",[j.WARN]:"warn",[j.ERROR]:"error"},FS=(e,t,...n)=>{if(t<e.logLevel)return;let i=new Date().toISOString(),a=JS[t];if(a)console[a](`[${i}]  ${e.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${t})`)},Ca=class{constructor(t){this.name=t,this._logLevel=ZS,this._logHandler=FS,this._userLogHandler=null,XS.push(this)}get logLevel(){return this._logLevel}set logLevel(t){if(!(t in j))throw new TypeError(`Invalid value "${t}" assigned to \`logLevel\``);this._logLevel=t}setLogLevel(t){this._logLevel=typeof t=="string"?QS[t]:t}get logHandler(){return this._logHandler}set logHandler(t){if(typeof t!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=t}get userLogHandler(){return this._userLogHandler}set userLogHandler(t){this._userLogHandler=t}debug(...t){this._userLogHandler&&this._userLogHandler(this,j.DEBUG,...t),this._logHandler(this,j.DEBUG,...t)}log(...t){this._userLogHandler&&this._userLogHandler(this,j.VERBOSE,...t),this._logHandler(this,j.VERBOSE,...t)}info(...t){this._userLogHandler&&this._userLogHandler(this,j.INFO,...t),this._logHandler(this,j.INFO,...t)}warn(...t){this._userLogHandler&&this._userLogHandler(this,j.WARN,...t),this._logHandler(this,j.WARN,...t)}error(...t){this._userLogHandler&&this._userLogHandler(this,j.ERROR,...t),this._logHandler(this,j.ERROR,...t)}};var WS=(e,t)=>t.some(n=>e instanceof n),Rv,Iv;function $S(){return Rv||(Rv=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function eb(){return Iv||(Iv=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Dv=new WeakMap,qf=new WeakMap,Mv=new WeakMap,Pf=new WeakMap,jf=new WeakMap;function tb(e){let t=new Promise((n,i)=>{let a=()=>{e.removeEventListener("success",l),e.removeEventListener("error",r)},l=()=>{n(Lt(e.result)),a()},r=()=>{i(e.error),a()};e.addEventListener("success",l),e.addEventListener("error",r)});return t.then(n=>{n instanceof IDBCursor&&Dv.set(n,e)}).catch(()=>{}),jf.set(t,e),t}function nb(e){if(qf.has(e))return;let t=new Promise((n,i)=>{let a=()=>{e.removeEventListener("complete",l),e.removeEventListener("error",r),e.removeEventListener("abort",r)},l=()=>{n(),a()},r=()=>{i(e.error||new DOMException("AbortError","AbortError")),a()};e.addEventListener("complete",l),e.addEventListener("error",r),e.addEventListener("abort",r)});qf.set(e,t)}var Gf={get(e,t,n){if(e instanceof IDBTransaction){if(t==="done")return qf.get(e);if(t==="objectStoreNames")return e.objectStoreNames||Mv.get(e);if(t==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Lt(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t==="done"||t==="store")?!0:t in e}};function Uv(e){Gf=e(Gf)}function ib(e){return e===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(t,...n){let i=e.call(Xs(this),t,...n);return Mv.set(i,t.sort?t.sort():[t]),Lt(i)}:eb().includes(e)?function(...t){return e.apply(Xs(this),t),Lt(Dv.get(this))}:function(...t){return Lt(e.apply(Xs(this),t))}}function ab(e){return typeof e=="function"?ib(e):(e instanceof IDBTransaction&&nb(e),WS(e,$S())?new Proxy(e,Gf):e)}function Lt(e){if(e instanceof IDBRequest)return tb(e);if(Pf.has(e))return Pf.get(e);let t=ab(e);return t!==e&&(Pf.set(e,t),jf.set(t,e)),t}var Xs=e=>jf.get(e);function zv(e,t,{blocked:n,upgrade:i,blocking:a,terminated:l}={}){let r=indexedDB.open(e,t),s=Lt(r);return i&&r.addEventListener("upgradeneeded",o=>{i(Lt(r.result),o.oldVersion,o.newVersion,Lt(r.transaction),o)}),n&&r.addEventListener("blocked",o=>n(o.oldVersion,o.newVersion,o)),s.then(o=>{l&&o.addEventListener("close",()=>l()),a&&o.addEventListener("versionchange",u=>a(u.oldVersion,u.newVersion,u))}).catch(()=>{}),s}var lb=["get","getKey","getAll","getAllKeys","count"],rb=["put","add","delete","clear"],Yf=new Map;function Lv(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t=="string"))return;if(Yf.get(t))return Yf.get(t);let n=t.replace(/FromIndex$/,""),i=t!==n,a=rb.includes(n);if(!(n in(i?IDBIndex:IDBObjectStore).prototype)||!(a||lb.includes(n)))return;let l=async function(r,...s){let o=this.transaction(r,a?"readwrite":"readonly"),u=o.store;return i&&(u=u.index(s.shift())),(await Promise.all([u[n](...s),a&&o.done]))[0]};return Yf.set(t,l),l}Uv(e=>({...e,get:(t,n,i)=>Lv(t,n)||e.get(t,n,i),has:(t,n)=>!!Lv(t,n)||e.has(t,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xf=class{constructor(t){this.container=t}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(sb(n)){let i=n.getImmediate();return`${i.library}/${i.version}`}else return null}).filter(n=>n).join(" ")}};function sb(e){return e.getComponent()?.type==="VERSION"}var Qf="@firebase/app",Hv="0.16.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var zt=new Ca("@firebase/app"),ob="@firebase/app-compat",ub="@firebase/analytics-compat",cb="@firebase/analytics",fb="@firebase/app-check-compat",db="@firebase/app-check",hb="@firebase/auth",mb="@firebase/auth-compat",pb="@firebase/crashlytics",gb="@firebase/database",yb="@firebase/data-connect",vb="@firebase/database-compat",_b="@firebase/functions",Eb="@firebase/functions-compat",Tb="@firebase/installations",Sb="@firebase/installations-compat",bb="@firebase/messaging",Ab="@firebase/messaging-compat",Ob="@firebase/performance",Cb="@firebase/performance-compat",Nb="@firebase/remote-config",wb="@firebase/remote-config-compat",Rb="@firebase/storage",Ib="@firebase/storage-compat",Db="@firebase/firestore",Mb="@firebase/ai",Ub="@firebase/firestore-compat",Lb="firebase",zb="13.5.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zf="[DEFAULT]",Hb={[Qf]:"fire-core",[ob]:"fire-core-compat",[cb]:"fire-analytics",[ub]:"fire-analytics-compat",[db]:"fire-app-check",[fb]:"fire-app-check-compat",[hb]:"fire-auth",[mb]:"fire-auth-compat",[pb]:"fire-cls",[gb]:"fire-rtdb",[yb]:"fire-data-connect",[vb]:"fire-rtdb-compat",[_b]:"fire-fn",[Eb]:"fire-fn-compat",[Tb]:"fire-iid",[Sb]:"fire-iid-compat",[bb]:"fire-fcm",[Ab]:"fire-fcm-compat",[Ob]:"fire-perf",[Cb]:"fire-perf-compat",[Nb]:"fire-rc",[wb]:"fire-rc-compat",[Rb]:"fire-gcs",[Ib]:"fire-gcs-compat",[Db]:"fire-fst",[Ub]:"fire-fst-compat",[Mb]:"fire-vertex","fire-js":"fire-js",[Lb]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zs=new Map,kb=new Map,Jf=new Map;function kv(e,t){try{e.container.addComponent(t)}catch(n){zt.debug(`Component ${t.name} failed to register with FirebaseApp ${e.name}`,n)}}function Na(e){let t=e.name;if(Jf.has(t))return zt.debug(`There were multiple attempts to register component ${t}.`),!1;Jf.set(t,e);for(let n of Zs.values())kv(n,e);for(let n of kb.values())kv(n,e);return!0}function td(e,t){let n=e.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),e.container.getProvider(t)}function Fe(e){return e==null?!1:e.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Vb={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},tn=new en("app","Firebase",Vb);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ff=class{constructor(t,n,i){this._isDeleted=!1,this._options={...t},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=i,this.container.addComponent(new Ut("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(t){this.checkDestroyed(),this._automaticDataCollectionEnabled=t}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(t){this._isDeleted=t}checkDestroyed(){if(this.isDeleted)throw tn.create("app-deleted",{appName:this._name})}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var wa=zb;function nd(e,t={}){let n=e;typeof t!="object"&&(t={name:t});let i={name:Zf,automaticDataCollectionEnabled:!0,...t},a=i.name;if(typeof a!="string"||!a)throw tn.create("bad-app-name",{appName:String(a)});if(n||(n=Vf()),!n)throw tn.create("no-options");let l=Zs.get(a);if(l)if(Bn(n,l.options)){if(Bn(i,l.config))return l;throw tn.create("duplicate-app",{appName:a,mismatchedParam:"config",oldValue:JSON.stringify(l.config),newValue:JSON.stringify(i)})}else throw tn.create("duplicate-app",{appName:a,mismatchedParam:"options",oldValue:JSON.stringify(l.options),newValue:JSON.stringify(n)});let r=new Ks(a);for(let o of Jf.values())r.addComponent(o);let s=new Ff(n,i,r);return Zs.set(a,s),s}function Pv(e=Zf){let t=Zs.get(e);if(!t&&e===Zf&&Vf())return nd();if(!t)throw tn.create("no-app",{appName:e});return t}function xn(e,t,n){let i=Hb[e]??e;n&&(i+=`-${n}`);let a=i.match(/\s|\//),l=t.match(/\s|\//);if(a||l){let r=[`Unable to register library "${i}" with version "${t}":`];a&&r.push(`library name "${i}" contains illegal characters (whitespace or "/")`),a&&l&&r.push("and"),l&&r.push(`version name "${t}" contains illegal characters (whitespace or "/")`),zt.warn(r.join(" "));return}Na(new Ut(`${i}-version`,()=>({library:i,version:t}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Bb="firebase-heartbeat-database",xb=1,Hl="firebase-heartbeat-store",Kf=null;function qv(){return Kf||(Kf=zv(Bb,xb,{upgrade:(e,t)=>{switch(t){case 0:try{e.createObjectStore(Hl)}catch(n){console.warn(n)}}}}).catch(e=>{throw tn.create("idb-open",{originalErrorMessage:e.message})})),Kf}async function Pb(e){try{let n=(await qv()).transaction(Hl),i=await n.objectStore(Hl).get(Gv(e));return await n.done,i}catch(t){if(t instanceof ot)zt.warn(t.message);else{let n=tn.create("idb-get",{originalErrorMessage:t?.message});zt.warn(n.message)}}}async function Vv(e,t){try{let i=(await qv()).transaction(Hl,"readwrite");await i.objectStore(Hl).put(t,Gv(e)),await i.done}catch(n){if(n instanceof ot)zt.warn(n.message);else{let i=tn.create("idb-set",{originalErrorMessage:n?.message});zt.warn(i.message)}}}function Gv(e){return`${e.name}!${e.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qb=1024,Gb=30,Wf=class{constructor(t){this.container=t,this._heartbeatsCache=null;let n=this.container.getProvider("app").getImmediate();this._storage=new $f(n),this._heartbeatsCachePromise=this._storage.read().then(i=>(this._heartbeatsCache=i,i))}async triggerHeartbeat(){try{let n=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Bv();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(a=>a.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:n}),this._heartbeatsCache.heartbeats.length>Gb){let a=Yb(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(t){zt.warn(t)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";let t=Bv(),{heartbeatsToSend:n,unsentEntries:i}=jb(this._heartbeatsCache.heartbeats),a=Hf(JSON.stringify({version:2,heartbeats:n}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),a}catch(t){return zt.warn(t),""}}};function Bv(){return new Date().toISOString().substring(0,10)}function jb(e,t=qb){let n=[],i=e.slice();for(let a of e){let l=n.find(r=>r.agent===a.agent);if(l){if(l.dates.push(a.date),xv(n)>t){l.dates.pop();break}}else if(n.push({agent:a.agent,dates:[a.date]}),xv(n)>t){n.pop();break}i=i.slice(1)}return{heartbeatsToSend:n,unsentEntries:i}}var $f=class{constructor(t){this.app=t,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Sv()?bv().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let n=await Pb(this.app);return n?.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(t){if(await this._canUseIndexedDBPromise){let i=await this.read();return Vv(this.app,{lastSentHeartbeatDate:t.lastSentHeartbeatDate??i.lastSentHeartbeatDate,heartbeats:t.heartbeats})}else return}async add(t){if(await this._canUseIndexedDBPromise){let i=await this.read();return Vv(this.app,{lastSentHeartbeatDate:t.lastSentHeartbeatDate??i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...t.heartbeats]})}else return}};function xv(e){return Hf(JSON.stringify({version:2,heartbeats:e})).length}function Yb(e){if(e.length===0)return-1;let t=0,n=e[0].date;for(let i=1;i<e.length;i++)e[i].date<n&&(n=e[i].date,t=i);return t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kb(e){Na(new Ut("platform-logger",t=>new Xf(t),"PRIVATE")),Na(new Ut("heartbeat",t=>new Wf(t),"PRIVATE")),xn(Qf,Hv,e),xn(Qf,Hv,"esm2020"),xn("fire-js","")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ed="firebase-js-sdk-policy",Xb=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"],Qs,jv=!1;function Yv(e){if(!Xb.some(n=>e.startsWith(n)&&(e.length===n.length||e.charAt(n.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${e}`);return e}function Qb(){if(Qs===void 0){Qs=null;let e=typeof window<"u"?window.trustedTypes:void 0;if(e?.createPolicy)try{Qs=e.createPolicy(ed,{createScriptURL:Yv})}catch{jv=!0}}return Qs}function Kv(e,t){Yv(t);let n=Qb();if(n){e.src=n.createScriptURL(t);return}try{e.src=t}catch(i){throw jv&&zt.error(`Unable to load ${t} because this page requires Trusted Types for scripts but does not allow the "${ed}" Trusted Types policy. To fix this, add "${ed}" to the trusted-types directive of the page's Content-Security-Policy.`),i}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Kb("");var Zb="firebase",Jb="13.5.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */xn(Zb,Jb,"app");/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function h0(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var m0=h0,p0=new en("auth","Firebase",h0());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var no=new Ca("@firebase/auth");function Bl(e,...t){no.logLevel<=j.WARN&&no.warn(`Auth (${wa}): ${e}`,...t)}function Fs(e,...t){no.logLevel<=j.ERROR&&no.error(`Auth (${wa}): ${e}`,...t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gt(e,...t){throw Od(e,...t)}function ut(e,...t){return Od(e,...t)}function jl(e,t,n){let i={...m0(),[t]:n};return new en("auth","Firebase",i).create(t,{appName:e.name})}function ln(e){return jl(e,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Fb(e,t,n){let i=n;if(!(t instanceof i))throw i.name!==t.constructor.name&&gt(e,"argument-error"),jl(e,"argument-error",`Type of ${t.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Od(e,...t){if(typeof e!="string"){let n=t[0],i=[...t.slice(1)];return i[0]&&(i[0].appName=e.name),e._errorFactory.create(n,...i)}return p0.create(e,...t)}function S(e,t,...n){if(!e)throw Od(t,...n)}function Ht(e){let t="INTERNAL ASSERTION FAILED: "+e;throw Fs(t),new Error(t)}function gi(e,t){e||Ht(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ud(){return typeof self<"u"&&self.location?.href||""}function Wb(){return Xv()==="http:"||Xv()==="https:"}function Xv(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $b(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Wb()||_v()||"connection"in navigator)?navigator.onLine:!0}function e1(){if(typeof navigator>"u")return null;let e=navigator;return e.languages&&e.languages[0]||e.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yi=class{constructor(t,n){this.shortDelay=t,this.longDelay=n,gi(n>t,"Short delay should be less than long delay!"),this.isMobile=yv()||Ev()}get(){return $b()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cd(e,t){gi(e.emulator,"Emulator should always be set here");let{url:n}=e.emulator;return t?`${n}${t.startsWith("/")?t.slice(1):t}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var io=class{static initialize(t,n,i){this.fetchImpl=t,n&&(this.headersImpl=n),i&&(this.responseImpl=i)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Ht("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Ht("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Ht("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var t1={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var n1=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],i1=new yi(3e4,6e4),g0=new WeakMap;function a1(e){return e instanceof ot?g0.get(e):void 0}function se(e,t){return e.tenantId&&!t.tenantId?{...t,tenantId:e.tenantId}:t}async function pe(e,t,n,i,a={}){return y0(e,a,async()=>{let l={},r={};i&&(t==="GET"?r=i:l={body:JSON.stringify(i)});let s=ba({...r,key:e.config.apiKey}).slice(1),o=await e._getAdditionalHeaders();o["Content-Type"]="application/json",e.languageCode&&(o["X-Firebase-Locale"]=e.languageCode);let u={method:t,headers:o,...l};return vv()||(u.referrerPolicy="strict-origin-when-cross-origin"),e.emulatorConfig&&Ys(e.emulatorConfig.host)&&(u.credentials="include"),io.fetch()(await v0(e,e.config.apiHost,n,s),u)})}async function y0(e,t,n){e._canInitEmulator=!1;let i={...t1,...t};try{let a=new cd(e),l=await Promise.race([n(),a.promise]);a.clearNetworkTimeout();let r=await l.json();if("needConfirmation"in r)throw Vl(e,"account-exists-with-different-credential",r);if(l.ok&&!("errorMessage"in r))return r;{let s=l.ok?r.errorMessage:r.error.message,[o,u]=s.split(" : "),c;if(o==="FEDERATED_USER_ID_ALREADY_LINKED")c=Vl(e,"credential-already-in-use",r);else if(o==="EMAIL_EXISTS")c=Vl(e,"email-already-in-use",r);else if(o==="USER_DISABLED")c=Vl(e,"user-disabled",r);else{let g=i[o]||o.toLowerCase().replace(/[_\s]+/g,"-");c=u?jl(e,g,u):ut(e,g)}throw l.ok||g0.set(c,l.status),c}}catch(a){if(a instanceof ot)throw a;gt(e,"network-request-failed",{message:String(a)})}}async function qn(e,t,n,i,a={}){let l=await pe(e,t,n,i,a);return"mfaPendingCredential"in l&&gt(e,"multi-factor-auth-required",{_serverResponse:l}),l}async function v0(e,t,n,i){let a=`${t}${n}?${i}`,l=e,r=l.config.emulator?Cd(e.config,a):`${e.config.apiScheme}://${a}`;return n1.includes(n)&&(await l._persistenceManagerAvailable,l._getPersistenceType()==="COOKIE")?l._getPersistence()._getFinalTarget(r).toString():r}function l1(e){switch(e){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var cd=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(t){this.auth=t,this.timer=null,this.promise=new Promise((n,i)=>{this.timer=setTimeout(()=>i(ut(this.auth,"network-request-failed")),i1.get())})}};function Vl(e,t,n){let i={appName:e.name};n.email&&(i.email=n.email),n.phoneNumber&&(i.phoneNumber=n.phoneNumber);let a=ut(e,t,i);return a.customData._tokenResponse=n,a}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qv(e){return e!==void 0&&e.enterprise!==void 0}var ao=class{constructor(t){if(this.siteKey="",this.recaptchaEnforcementState=[],t.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=t.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=t.recaptchaEnforcementState}getProviderEnforcementState(t){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let n of this.recaptchaEnforcementState)if(n.provider&&n.provider===t)return l1(n.enforcementState);return null}isProviderEnabled(t){return this.getProviderEnforcementState(t)==="ENFORCE"||this.getProviderEnforcementState(t)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _0(e,t){return pe(e,"GET","/v2/recaptchaConfig",se(e,t))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function r1(e,t){return pe(e,"POST","/v1/accounts:delete",t)}async function lo(e,t){return pe(e,"POST","/v1/accounts:lookup",t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xl(e){if(e)try{let t=new Date(Number(e));if(!isNaN(t.getTime()))return t.toUTCString()}catch{}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function E0(e,t=!1){let n=Je(e),i=await n.getIdToken(t),a=Nd(i);S(a&&a.exp&&a.auth_time&&a.iat,n.auth,"internal-error");let l=typeof a.firebase=="object"?a.firebase:void 0,r=l?.sign_in_provider;return{claims:a,token:i,authTime:xl(id(a.auth_time)),issuedAtTime:xl(id(a.iat)),expirationTime:xl(id(a.exp)),signInProvider:r||null,signInSecondFactor:l?.sign_in_second_factor||null}}function id(e){return Number(e)*1e3}function Nd(e){let[t,n,i]=e.split(".");if(t===void 0||n===void 0||i===void 0)return Fs("JWT malformed, contained fewer than 3 sections"),null;try{let a=js(n);return a?JSON.parse(a):(Fs("Failed to decode base64 JWT payload"),null)}catch(a){return Fs("Caught error parsing JWT payload as JSON",a?.toString()),null}}function Zv(e){let t=Nd(e);return S(t,"internal-error"),S(typeof t.exp<"u","internal-error"),S(typeof t.iat<"u","internal-error"),Number(t.exp)-Number(t.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Da(e,t,n=!1){if(n)return t;try{return await t}catch(i){throw wd(i)&&e.auth.currentUser===e&&await e.auth.signOut(),i}}function wd(e){return e instanceof ot?e.code==="auth/user-disabled"||e.code==="auth/user-token-expired":!1}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fd=class{constructor(t){this.user=t,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(t){if(t){let n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;let i=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,i)}}schedule(t,n=!1){if(!this.isRunning||t!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);let i=this.getInterval(n);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(t)},i)}isRetryableError(t){if(wd(t))return!1;let n=t?.code;if(n==="auth/network-request-failed"||n==="auth/too-many-requests"||n==="auth/quota-exceeded"||n==="auth/try-again-later")return!0;let i=a1(t);return i!==void 0&&(i===429||i>=500&&i<600)}async iteration(t){if(!(!this.isRunning||t!==this.runId)){try{await this.user.getIdToken(!0)}catch(n){if(!this.isRunning||t!==this.runId)return;this.isRetryableError(n)?this.schedule(t,!0):this._stop();return}this.schedule(t)}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Yl=class{constructor(t,n){this.createdAt=t,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=xl(this.lastLoginAt),this.creationTime=xl(this.createdAt)}_copy(t){this.createdAt=t.createdAt,this.lastLoginAt=t.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ro(e){let t=e.auth,n=await e.getIdToken(),i=await Da(e,lo(t,{idToken:n}));S(i?.users.length,t,"internal-error");let a=i.users[0];e._notifyReloadListener(a);let l=a.providerUserInfo?.length?S0(a.providerUserInfo):[],r=s1(e.providerData,l),s=e.isAnonymous,o=!(e.email&&a.passwordHash)&&!r?.length,u=s?o:!1,c={uid:a.localId,displayName:a.displayName||null,photoURL:a.photoUrl||null,email:a.email||null,emailVerified:a.emailVerified||!1,phoneNumber:a.phoneNumber||null,tenantId:a.tenantId||null,providerData:r,metadata:new Yl(a.createdAt,a.lastLoginAt),isAnonymous:u};Object.assign(e,c)}async function T0(e){let t=Je(e);await ro(t),await t.auth._persistUserIfCurrent(t),t.auth._notifyListenersIfCurrent(t)}function s1(e,t){return[...e.filter(i=>!t.some(a=>a.providerId===i.providerId)),...t]}function S0(e){return e.map(({providerId:t,...n})=>({providerId:t,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function o1(e,t){let n=await y0(e,{},async()=>{let i=ba({grant_type:"refresh_token",refresh_token:t}).slice(1),{tokenApiHost:a,apiKey:l}=e.config,r=await v0(e,a,"/v1/token",`key=${l}`),s=await e._getAdditionalHeaders();s["Content-Type"]="application/x-www-form-urlencoded";let o={method:"POST",headers:s,body:i};return e.emulatorConfig&&Ys(e.emulatorConfig.host)&&(o.credentials="include"),io.fetch()(r,o)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function u1(e,t){return pe(e,"POST","/v2/accounts:revokeToken",se(e,t))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pl=class e{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(t){S(t.idToken,"internal-error"),S(typeof t.idToken<"u","internal-error"),S(typeof t.refreshToken<"u","internal-error");let n="expiresIn"in t&&typeof t.expiresIn<"u"?Number(t.expiresIn):Zv(t.idToken);this.updateTokensAndExpiration(t.idToken,t.refreshToken,n)}updateFromIdToken(t){S(t.length!==0,"internal-error");let n=Zv(t);this.updateTokensAndExpiration(t,null,n)}async getToken(t,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(S(this.refreshToken,t,"user-token-expired"),this.refreshToken?(await this.refresh(t,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(t,n){let{accessToken:i,refreshToken:a,expiresIn:l}=await o1(t,n);this.updateTokensAndExpiration(i,a,Number(l))}updateTokensAndExpiration(t,n,i){this.refreshToken=n||null,this.accessToken=t||null,this.expirationTime=Date.now()+i*1e3}static fromJSON(t,n){let{refreshToken:i,accessToken:a,expirationTime:l}=n,r=new e;return i&&(S(typeof i=="string","internal-error",{appName:t}),r.refreshToken=i),a&&(S(typeof a=="string","internal-error",{appName:t}),r.accessToken=a),l&&(S(typeof l=="number","internal-error",{appName:t}),r.expirationTime=l),r}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(t){this.accessToken=t.accessToken,this.refreshToken=t.refreshToken,this.expirationTime=t.expirationTime}_clone(){return Object.assign(new e,this.toJSON())}_performRefresh(){return Ht("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Pn(e,t){S(typeof e=="string"||typeof e>"u","internal-error",{appName:t})}var nn=class e{constructor({uid:t,auth:n,stsTokenManager:i,...a}){this.providerId="firebase",this.proactiveRefresh=new fd(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=n,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=a.displayName||null,this.email=a.email||null,this.emailVerified=a.emailVerified||!1,this.phoneNumber=a.phoneNumber||null,this.photoURL=a.photoURL||null,this.isAnonymous=a.isAnonymous||!1,this.tenantId=a.tenantId||null,this.providerData=a.providerData?[...a.providerData]:[],this.metadata=new Yl(a.createdAt||void 0,a.lastLoginAt||void 0)}async getIdToken(t){let n=await Da(this,this.stsTokenManager.getToken(this.auth,t));if(S(n,this.auth,"internal-error"),this.accessToken!==n){this.accessToken=n;try{await this.auth._persistUserIfCurrent(this)}catch(i){Bl(`Failed to persist refreshed token: ${i}`)}this.auth._notifyListenersIfCurrent(this)}return n}getIdTokenResult(t){return E0(this,t)}reload(){return T0(this)}_assign(t){this!==t&&(S(this.uid===t.uid,this.auth,"internal-error"),this.displayName=t.displayName,this.photoURL=t.photoURL,this.email=t.email,this.emailVerified=t.emailVerified,this.phoneNumber=t.phoneNumber,this.isAnonymous=t.isAnonymous,this.tenantId=t.tenantId,this.providerData=t.providerData.map(n=>({...n})),this.metadata._copy(t.metadata),this.stsTokenManager._assign(t.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(t){let n=new e({...this,auth:t,stsTokenManager:this.stsTokenManager._clone()});return n.metadata._copy(this.metadata),n}_onReload(t){S(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=t,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(t){this.reloadListener?this.reloadListener(t):this.reloadUserInfo=t}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(t,n=!1){let i=!1;t.idToken&&t.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(t),i=!0),n&&await ro(this),await this.auth._persistUserIfCurrent(this),i&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Fe(this.auth.app))return Promise.reject(ln(this.auth));let t=await this.getIdToken();return await Da(this,r1(this.auth,{idToken:t})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(t=>({...t})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(t,n){let i=n.displayName??void 0,a=n.email??void 0,l=n.phoneNumber??void 0,r=n.photoURL??void 0,s=n.tenantId??void 0,o=n._redirectEventId??void 0,u=n.createdAt??void 0,c=n.lastLoginAt??void 0,{uid:g,emailVerified:f,isAnonymous:m,providerData:v,stsTokenManager:E}=n;S(g&&E,t,"internal-error");let b=Pl.fromJSON(this.name,E);S(typeof g=="string",t,"internal-error"),Pn(i,t.name),Pn(a,t.name),S(typeof f=="boolean",t,"internal-error"),S(typeof m=="boolean",t,"internal-error"),Pn(l,t.name),Pn(r,t.name),Pn(s,t.name),Pn(o,t.name),Pn(u,t.name),Pn(c,t.name);let h=new e({uid:g,auth:t,email:a,emailVerified:f,displayName:i,isAnonymous:m,photoURL:r,phoneNumber:l,tenantId:s,stsTokenManager:b,createdAt:u,lastLoginAt:c});return v&&Array.isArray(v)&&(h.providerData=v.map(d=>({...d}))),o&&(h._redirectEventId=o),h}static async _fromIdTokenResponse(t,n,i=!1){let a=new Pl;a.updateFromServerResponse(n);let l=new e({uid:n.localId,auth:t,stsTokenManager:a,isAnonymous:i});return await ro(l),l}static async _fromGetAccountInfoResponse(t,n,i){let a=n.users[0];S(a.localId!==void 0,"internal-error");let l=a.providerUserInfo!==void 0?S0(a.providerUserInfo):[],r=!(a.email&&a.passwordHash)&&!l?.length,s=new Pl;s.updateFromIdToken(i);let o=new e({uid:a.localId,auth:t,stsTokenManager:s,isAnonymous:r}),u={uid:a.localId,displayName:a.displayName||null,photoURL:a.photoUrl||null,email:a.email||null,emailVerified:a.emailVerified||!1,phoneNumber:a.phoneNumber||null,tenantId:a.tenantId||null,providerData:l,metadata:new Yl(a.createdAt,a.lastLoginAt),isAnonymous:!(a.email&&a.passwordHash)&&!l?.length};return Object.assign(o,u),o}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jv=new Map;function an(e){gi(e instanceof Function,"Expected a class definition");let t=Jv.get(e);return t?(gi(t instanceof e,"Instance stored in cache mismatched with class"),t):(t=new e,Jv.set(e,t),t)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var so=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(t,n){this.storage[t]=n}async _get(t){let n=this.storage[t];return n===void 0?null:n}async _remove(t){delete this.storage[t]}_addListener(t,n){}_removeListener(t,n){}};so.type="NONE";var Kl=so;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ws(e,t,n){return`firebase:${e}:${t}:${n}`}var ql=class e{constructor(t,n,i,a=null){this.persistence=t,this.auth=n,this.userKey=i;let{config:l,name:r}=this.auth;this.fullUserKey=Ws(this.userKey,l.apiKey,r),this.fullPersistenceKey=Ws("persistence",l.apiKey,r),this.initialUser=a,this.boundEventHandler=()=>{Promise.resolve(n._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){let t=this.initialUser;return this.clearInitialUser(),t}setCurrentUser(t){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,t.toJSON())}async setCurrentUserIfSameUid(t){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,t.toJSON()),{persisted:!0};let n=await this.persistence._setIf(this.fullUserKey,t.toJSON(),a=>typeof a=="object"&&a!==null&&a.uid===t.uid);if(n.persisted)return{persisted:!0};let i=n.existingValue??null;if(!i||typeof i!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:nn._fromJSON(this.auth,i)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();let t=await this.persistence._get(this.fullUserKey);if(!t)return null;if(typeof t=="string"){let n=await lo(this.auth,{idToken:t}).catch(()=>{});return n?nn._fromGetAccountInfoResponse(this.auth,n,t):null}return nn._fromJSON(this.auth,t)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(t){if(this.persistence===t)return;this.clearInitialUser();let n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=t,n)return this.setCurrentUser(n)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(t,n,i="authUser"){if(!n.length)return new e(an(Kl),t,i);let a=Ws(i,t.config.apiKey,t.name),l=null,r=null,s=new Set;for(let v of n){let E=null;try{E=await v._get(a)}catch{s.add(v);continue}if(E)try{let b;if(typeof E=="string"){let h=await lo(t,{idToken:E}).catch(()=>{});if(!h)break;b=await nn._fromGetAccountInfoResponse(t,h,E)}else b=nn._fromJSON(t,E);l=b,r=v;break}catch{}}let o=new Set,u=(await Promise.all(n.map(async v=>{try{if(v._probeAvailability){let{available:E,timedOut:b}=await v._probeAvailability();if(E)return v;b&&(s.add(v),o.add(v));return}if(await v._isAvailable())return v}catch{return}}))).filter(v=>v),c=u[0]||an(Kl),g=null;r&&l&&(r!==c&&(g=l),c=r);let f=o.has(c)?l:null,m=u.filter(v=>v._shouldAllowMigration);return!c._shouldAllowMigration||!m.length&&!o.has(c)?new e(c,t,i,f):(o.has(c)||(c=m[0],g&&await c._set(a,g.toJSON())),await Promise.all(n.map(async v=>{if(v!==c&&!s.has(v))try{await v._remove(a)}catch{}})),new e(c,t,i,f))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fv(e){let t=e.toLowerCase();if(t.includes("opera/")||t.includes("opr/")||t.includes("opios/"))return"Opera";if(C0(t))return"IEMobile";if(t.includes("msie")||t.includes("trident/"))return"IE";if(t.includes("edge/"))return"Edge";if(b0(t))return"Firefox";if(t.includes("silk/"))return"Silk";if(w0(t))return"Blackberry";if(R0(t))return"Webos";if(A0(t))return"Safari";if((t.includes("chrome/")||O0(t))&&!t.includes("edge/"))return"Chrome";if(N0(t))return"Android";{let n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,i=e.match(n);if(i?.length===2)return i[1]}return"Other"}function b0(e=Ce()){return/firefox\//i.test(e)}function A0(e=Ce()){let t=e.toLowerCase();return t.includes("safari/")&&!t.includes("chrome/")&&!t.includes("crios/")&&!t.includes("android")}function O0(e=Ce()){return/crios\//i.test(e)}function C0(e=Ce()){return/iemobile/i.test(e)}function N0(e=Ce()){return/android/i.test(e)}function w0(e=Ce()){return/blackberry/i.test(e)}function R0(e=Ce()){return/webos/i.test(e)}function Rd(e=Ce()){return/iphone|ipad|ipod/i.test(e)||/macintosh/i.test(e)&&/mobile/i.test(e)}function c1(e=Ce()){return Rd(e)&&!!window.navigator?.standalone}function f1(){return Tv()&&document.documentMode===10}function I0(e=Ce()){return Rd(e)||N0(e)||R0(e)||w0(e)||/windows phone/i.test(e)||C0(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function D0(e,t=[]){let n;switch(e){case"Browser":n=Fv(Ce());break;case"Worker":n=`${Fv(Ce())}-${e}`;break;default:n=e}let i=t.length?t.join(","):"FirebaseCore-web";return`${n}/JsCore/${wa}/${i}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var dd=class{constructor(t){this.auth=t,this.queue=[]}pushCallback(t,n){let i=l=>new Promise((r,s)=>{try{let o=t(l);r(o)}catch(o){s(o)}});i.onAbort=n,this.queue.push(i);let a=this.queue.length-1;return()=>{this.queue[a]=()=>Promise.resolve()}}async runMiddleware(t){if(this.auth.currentUser===t)return;let n=[];try{for(let i of this.queue)await i(t),i.onAbort&&n.push(i.onAbort)}catch(i){n.reverse();for(let a of n)try{a()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:i?.message})}}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function d1(e,t={}){return pe(e,"GET","/v2/passwordPolicy",se(e,t))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var h1=6,hd=class{constructor(t){let n=t.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=n.minPasswordLength??h1,n.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=n.maxPasswordLength),n.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=n.containsLowercaseCharacter),n.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=n.containsUppercaseCharacter),n.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=n.containsNumericCharacter),n.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=n.containsNonAlphanumericCharacter),this.enforcementState=t.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=t.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=t.forceUpgradeOnSignin??!1,this.schemaVersion=t.schemaVersion}validatePassword(t){let n={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(t,n),this.validatePasswordCharacterOptions(t,n),n.isValid&&(n.isValid=n.meetsMinPasswordLength??!0),n.isValid&&(n.isValid=n.meetsMaxPasswordLength??!0),n.isValid&&(n.isValid=n.containsLowercaseLetter??!0),n.isValid&&(n.isValid=n.containsUppercaseLetter??!0),n.isValid&&(n.isValid=n.containsNumericCharacter??!0),n.isValid&&(n.isValid=n.containsNonAlphanumericCharacter??!0),n}validatePasswordLengthOptions(t,n){let i=this.customStrengthOptions.minPasswordLength,a=this.customStrengthOptions.maxPasswordLength;i&&(n.meetsMinPasswordLength=t.length>=i),a&&(n.meetsMaxPasswordLength=t.length<=a)}validatePasswordCharacterOptions(t,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let i;for(let a=0;a<t.length;a++)i=t.charAt(a),this.updatePasswordCharacterOptionsStatuses(n,i>="a"&&i<="z",i>="A"&&i<="Z",i>="0"&&i<="9",this.allowedNonAlphanumericCharacters.includes(i))}updatePasswordCharacterOptionsStatuses(t,n,i,a,l){this.customStrengthOptions.containsLowercaseLetter&&(t.containsLowercaseLetter||(t.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(t.containsUppercaseLetter||(t.containsUppercaseLetter=i)),this.customStrengthOptions.containsNumericCharacter&&(t.containsNumericCharacter||(t.containsNumericCharacter=a)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(t.containsNonAlphanumericCharacter||(t.containsNonAlphanumericCharacter=l))}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var md=class{constructor(t,n,i,a){this.app=t,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=i,this.config=a,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new oo(this),this.idTokenSubscription=new oo(this),this.beforeStateQueue=new dd(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=p0,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=t.name,this.clientVersion=a.sdkClientVersion,this._persistenceManagerAvailable=new Promise(l=>this._resolvePersistenceManagerAvailable=l)}_initializeWithPersistence(t,n){return n&&(this._popupRedirectResolver=an(n)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await ql.create(this,t)}catch(i){Bl(`Failed to initialize persistence: ${i}`),this.persistenceManager=await ql.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(n)}catch(i){Bl(`Failed to initialize current user: ${i}`)}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let t=null;await this.queue(async()=>{if(this._deleted)return;let n=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!n)){if(this.currentUser&&n&&this.currentUser.uid===n.uid){let i=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(n),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){i!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}t=this._currentUser;return}n&&S(this.tenantId===n.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(n,!1,!0),this.notifyAuthListeners()}}),t&&!this._deleted&&await t.getIdToken()}async initializeCurrentUserFromIdToken(t){try{let n=await lo(this,{idToken:t}),i=await nn._fromGetAccountInfoResponse(this,n,t);await this.directlySetCurrentUser(i)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(t){if(Fe(this.app)){let r=this.app.settings.authIdToken;return r?new Promise(s=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(r).then(s,s))}):this.directlySetCurrentUser(null)}let n=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),i=n?JSON.stringify(n.toJSON()):null,a=n,l=!1;if(t&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let r=this.redirectUser?._redirectEventId,s=a?._redirectEventId,o=await this.tryRedirectSignIn(t);(!r||r===s)&&o?.user&&(a=o.user,l=!0)}if(!a)return this.directlySetCurrentUser(null);if(!a._redirectEventId){if(l)try{await this.beforeStateQueue.runMiddleware(a)}catch(r){a=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(r))}return a?this.reloadAndSetCurrentUserOrClear(a,a===n?i:null):this.directlySetCurrentUser(null)}return S(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===a._redirectEventId?this.directlySetCurrentUser(a,!1,a===n):this.reloadAndSetCurrentUserOrClear(a,a===n?i:null)}async tryRedirectSignIn(t){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,t,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(t,n=null){try{await ro(t)}catch(l){if(wd(l))return this.directlySetCurrentUser(null)}let i=n!==null,a=i&&JSON.stringify(t.toJSON())===n;return!i||a?this.directlySetCurrentUser(t,!1,a):(await this.directlySetCurrentUser(t,!1,!0),this.directlyPersistUserIfSameUid(t))}useDeviceLanguage(){this.languageCode=e1()}async _delete(){this._deleted=!0}async updateCurrentUser(t){if(Fe(this.app))return Promise.reject(ln(this));let n=t?Je(t):null;return n&&S(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(t,n=!1){if(!this._deleted)return t&&S(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(t),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(t,!0),this.notifyAuthListeners())})}async signOut(){return Fe(this.app)?Promise.reject(ln(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(t){return Fe(this.app)?Promise.reject(ln(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(an(t))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(t){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(t)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let t=await d1(this),n=new hd(t);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(t){this._errorFactory=new en("auth","Firebase",t())}onAuthStateChanged(t,n,i){return this.registerStateListener(this.authStateSubscription,t,n,i)}beforeAuthStateChanged(t,n){return this.beforeStateQueue.pushCallback(t,n)}onIdTokenChanged(t,n,i){return this.registerStateListener(this.idTokenSubscription,t,n,i)}authStateReady(){return new Promise((t,n)=>{if(this.currentUser)t();else{let i=this.onAuthStateChanged(()=>{i(),t()},n)}})}async revokeAccessToken(t){if(this.currentUser){let n=await this.currentUser.getIdToken(),i={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:t,idToken:n};this.tenantId!=null&&(i.tenantId=this.tenantId),await u1(this,i)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(t,n){let i=await this.getOrInitRedirectPersistenceManager(n);return t===null?i.removeCurrentUser():i.setCurrentUser(t)}async getOrInitRedirectPersistenceManager(t){if(!this.redirectPersistenceManager){let n=t&&an(t)||this._popupRedirectResolver;S(n,this,"argument-error"),this.redirectPersistenceManager=await ql.create(this,[an(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(t){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===t?this._currentUser:this.redirectUser?._redirectEventId===t?this.redirectUser:null}async directlyPersistUserIfSameUid(t){if(t!==this.currentUser||this._deleted||!this.persistenceManager)return;let n;try{n=await this.persistenceManager.setCurrentUserIfSameUid(t)}catch(i){let a=i?.message||String(i),l=jl(this,"internal-error",`An internal AuthError has occurred: ${a}`);throw l.customData={originalError:i},l}if(!(this._deleted||t!==this.currentUser)&&!n.persisted){let i=n.storedUser??null;i&&S(this.tenantId===i.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(i,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(t){if(t===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(t))}_notifyListenersIfCurrent(t){t===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);let t=this.currentUser?.uid??null;this.lastNotifiedUid!==t&&(this.lastNotifiedUid=t,this.authStateSubscription.next(this.currentUser))}registerStateListener(t,n,i,a){if(this._deleted)return()=>{};let l=typeof n=="function"?n:n.next.bind(n),r=!1,s=this._isInitialized?Promise.resolve():this._initializationPromise;if(S(s,this,"internal-error"),s.then(()=>{r||l(this.currentUser)}).catch(o=>{if(!r)if(typeof n!="function"&&n.error)n.error(o);else if(i)i(o);else throw o}),typeof n=="function"){let o=t.addObserver(n,i,a);return()=>{r=!0,o()}}else{let o=t.addObserver(n);return()=>{r=!0,o()}}}async directlySetCurrentUser(t,n=!1,i=!1){let a=()=>{this.currentUser&&this.currentUser!==t&&this._currentUser._stopProactiveRefresh(),t&&this.isProactiveRefreshEnabled&&!this._deleted&&t._startProactiveRefresh(),this.currentUser=t};if((!n||i)&&a(),this.persistenceManager&&!i)try{t?await this.persistenceManager.setCurrentUser(t):await this.persistenceManager.removeCurrentUser()}catch(l){let r=l?.message||String(l),s=jl(this,"internal-error",`An internal AuthError has occurred: ${r}`);throw s.customData={originalError:l},s}if(n&&!i){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}a()}}queue(t){return this.operations=this.operations.then(t,t),this.operations}get assertedPersistence(){return S(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(t){!t||this.frameworks.includes(t)||(this.frameworks.push(t),this.frameworks.sort(),this.clientVersion=D0(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){let t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);let n=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();n&&(t["X-Firebase-Client"]=n);let i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){if(Fe(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let t=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return t?.error&&Bl(`Error while retrieving App Check token: ${t.error}`),t?.token}};function yt(e){return Je(e)}var oo=class{constructor(t){this.auth=t,this.observer=null,this.addObserver=Ov(n=>this.observer=n)}get next(){return S(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Co={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function m1(e){Co=e}function M0(e){return Co.loadJS(e)}function p1(){return Co.recaptchaEnterpriseScript}function g1(){return Co.gapiScript}function U0(e){return`__${e}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pd=class{constructor(){this.enterprise=new gd}ready(t){t()}execute(t,n){return Promise.resolve("token")}render(t,n){return""}},gd=class{ready(t){t()}execute(t,n){return Promise.resolve("token")}render(t,n){return""}};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var y1="recaptcha-enterprise",Gl="NO_RECAPTCHA",Wv="onFirebaseAuthREInstanceReady",Xl=class e{constructor(t){this.type=y1,this.auth=yt(t)}async verify(t="verify",n=!1){async function i(l){if(!n){if(l.tenantId==null&&l._agentRecaptchaConfig!=null)return l._agentRecaptchaConfig.siteKey;if(l.tenantId!=null&&l._tenantRecaptchaConfigs[l.tenantId]!==void 0)return l._tenantRecaptchaConfigs[l.tenantId].siteKey}return new Promise(async(r,s)=>{_0(l,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(o=>{if(o.recaptchaKey===void 0)s(new Error("recaptcha Enterprise site key undefined"));else{let u=new ao(o);return l.tenantId==null?l._agentRecaptchaConfig=u:l._tenantRecaptchaConfigs[l.tenantId]=u,r(u.siteKey)}}).catch(o=>{s(o)})})}function a(l,r,s){let o=window.grecaptcha;Qv(o)?o.enterprise.ready(()=>{o.enterprise.execute(l,{action:t}).then(u=>{r(u)}).catch(()=>{r(Gl)})}):s(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new pd().execute("siteKey",{action:"verify"}):new Promise((l,r)=>{i(this.auth).then(async s=>{if(!n&&Qv(window.grecaptcha)&&e.scriptInjectionDeferred)await e.scriptInjectionDeferred.promise,a(s,l,r);else{if(typeof window>"u"){r(new Error("RecaptchaVerifier is only supported in browser"));return}let o=p1();o.length!==0&&(o+=s+`&onload=${Wv}`),e.scriptInjectionDeferred=new Sa,window[Wv]=()=>{e.scriptInjectionDeferred?.resolve()},M0(o).then(()=>e.scriptInjectionDeferred?.promise).then(()=>{a(s,l,r)}).catch(u=>{r(u)})}}).catch(s=>{r(s)})})}};Xl.scriptInjectionDeferred=null;async function kl(e,t,n,i=!1,a=!1){let l=new Xl(e),r;if(a)r=Gl;else try{r=await l.verify(n)}catch{r=await l.verify(n,!0)}let s={...t};if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in s){let o=s.phoneEnrollmentInfo.phoneNumber,u=s.phoneEnrollmentInfo.recaptchaToken;Object.assign(s,{phoneEnrollmentInfo:{phoneNumber:o,recaptchaToken:u,captchaResponse:r,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in s){let o=s.phoneSignInInfo.recaptchaToken;Object.assign(s,{phoneSignInInfo:{recaptchaToken:o,captchaResponse:r,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return s}return i?Object.assign(s,{captchaResp:r}):Object.assign(s,{captchaResponse:r}),Object.assign(s,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(s,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),s}async function pi(e,t,n,i,a){if(a==="EMAIL_PASSWORD_PROVIDER")if(e._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let l=await kl(e,t,n,n==="getOobCode");return i(e,l)}else return i(e,t).catch(async l=>{if(l.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let r=await kl(e,t,n,n==="getOobCode");return i(e,r)}else return Promise.reject(l)});else if(a==="PHONE_PROVIDER")if(e._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")){let l=await kl(e,t,n);return i(e,l).catch(async r=>{if(e._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER")==="AUDIT"&&(r.code==="auth/missing-recaptcha-token"||r.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${n} flow.`);let s=await kl(e,t,n,!1,!0);return i(e,s)}return Promise.reject(r)})}else{let l=await kl(e,t,n,!1,!0);return i(e,l)}else return Promise.reject(a+" provider is not supported.")}async function v1(e){let t=yt(e),n=await _0(t,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),i=new ao(n);t.tenantId==null?t._agentRecaptchaConfig=i:t._tenantRecaptchaConfigs[t.tenantId]=i,i.isAnyProviderEnabled()&&new Xl(t).verify().catch(()=>{})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function L0(e,t){let n=td(e,"auth");if(n.isInitialized()){let a=n.getImmediate(),l=n.getOptions();if(Bn(l,t??{}))return a;gt(a,"already-initialized")}return n.initialize({options:t})}function _1(e,t){let n=t?.persistence||[],i=(Array.isArray(n)?n:[n]).map(an);t?.errorMap&&e._updateErrorMap(t.errorMap),e._initializeWithPersistence(i,t?.popupRedirectResolver)}function z0(e,t,n){let i=yt(e);S(/^https?:\/\//.test(t),i,"invalid-emulator-scheme");let a=!!n?.disableWarnings,l=H0(t),{host:r,port:s}=E1(t),o=s===null?"":`:${s}`,u={url:`${l}//${r}${o}/`},c=Object.freeze({host:r,port:s,protocol:l.replace(":",""),options:Object.freeze({disableWarnings:a})});if(!i._canInitEmulator){S(i.config.emulator&&i.emulatorConfig,i,"emulator-config-failed"),S(Bn(u,i.config.emulator)&&Bn(c,i.emulatorConfig),i,"emulator-config-failed");return}i.config.emulator=u,i.emulatorConfig=c,i.settings.appVerificationDisabledForTesting=!0,Ys(r)?Cv(`${l}//${r}${o}`):a||T1()}function H0(e){let t=e.indexOf(":");return t<0?"":e.substr(0,t+1)}function E1(e){let t=H0(e),n=/(\/\/)?([^?#/]+)/.exec(e.substr(t.length));if(!n)return{host:"",port:null};let i=n[2].split("@").pop()||"",a=/^(\[[^\]]+\])(:|$)/.exec(i);if(a){let l=a[1];return{host:l,port:$v(i.substr(l.length+1))}}else{let[l,r]=i.split(":");return{host:l,port:$v(r)}}}function $v(e){if(!e)return null;let t=Number(e);return isNaN(t)?null:t}function T1(){function e(){let t=document.createElement("p"),n=t.style;t.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",t.classList.add("firebase-emulator-warning"),document.body.appendChild(t)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",e):e())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vi=class{constructor(t,n){this.providerId=t,this.signInMethod=n}toJSON(){return Ht("not implemented")}_getIdTokenResponse(t){return Ht("not implemented")}_linkToIdToken(t,n){return Ht("not implemented")}_getReauthenticationResolver(t){return Ht("not implemented")}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function S1(e,t){return pe(e,"POST","/v1/accounts:signUp",t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function b1(e,t){return qn(e,"POST","/v1/accounts:signInWithPassword",se(e,t))}async function k0(e,t){return pe(e,"POST","/v1/accounts:sendOobCode",se(e,t))}async function A1(e,t){return k0(e,t)}async function O1(e,t){return k0(e,t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function C1(e,t){return qn(e,"POST","/v1/accounts:signInWithEmailLink",se(e,t))}async function N1(e,t){return qn(e,"POST","/v1/accounts:signInWithEmailLink",se(e,t))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ql=class e extends vi{constructor(t,n,i,a=null){super("password",i),this._email=t,this._password=n,this._tenantId=a}static _fromEmailAndPassword(t,n){return new e(t,n,"password")}static _fromEmailAndCode(t,n,i=null){return new e(t,n,"emailLink",i)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(t){let n=typeof t=="string"?JSON.parse(t):t;if(n?.email&&n?.password){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(t){switch(this.signInMethod){case"password":let n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return pi(t,n,"signInWithPassword",b1,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return C1(t,{email:this._email,oobCode:this._password});default:gt(t,"internal-error")}}async _linkToIdToken(t,n){switch(this.signInMethod){case"password":let i={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return pi(t,i,"signUpPassword",S1,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return N1(t,{idToken:n,email:this._email,oobCode:this._password});default:gt(t,"internal-error")}}_getReauthenticationResolver(t){return this._getIdTokenResponse(t)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ra(e,t){return qn(e,"POST","/v1/accounts:signInWithIdp",se(e,t))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var w1="http://localhost",_i=class e extends vi{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(t){let n=new e(t.providerId,t.signInMethod);return t.idToken||t.accessToken?(t.idToken&&(n.idToken=t.idToken),t.accessToken&&(n.accessToken=t.accessToken),t.nonce&&!t.pendingToken&&(n.nonce=t.nonce),t.pendingToken&&(n.pendingToken=t.pendingToken)):t.oauthToken&&t.oauthTokenSecret?(n.accessToken=t.oauthToken,n.secret=t.oauthTokenSecret):gt("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(t){let n=typeof t=="string"?JSON.parse(t):t,{providerId:i,signInMethod:a,...l}=n;if(!i||!a)return null;let r=new e(i,a);return r.idToken=l.idToken||void 0,r.accessToken=l.accessToken||void 0,r.secret=l.secret,r.nonce=l.nonce,r.pendingToken=l.pendingToken||null,r}_getIdTokenResponse(t){let n=this.buildRequest();return Ra(t,n)}_linkToIdToken(t,n){let i=this.buildRequest();return i.idToken=n,Ra(t,i)}_getReauthenticationResolver(t){let n=this.buildRequest();return n.autoCreate=!1,Ra(t,n)}buildRequest(){let t={requestUri:w1,returnSecureToken:!0};if(this.pendingToken)t.pendingToken=this.pendingToken;else{let n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),t.postBody=ba(n)}return t}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function e0(e,t){return pe(e,"POST","/v1/accounts:sendVerificationCode",se(e,t))}async function R1(e,t){return qn(e,"POST","/v1/accounts:signInWithPhoneNumber",se(e,t))}async function I1(e,t){let n=await qn(e,"POST","/v1/accounts:signInWithPhoneNumber",se(e,t));if(n.temporaryProof)throw Vl(e,"account-exists-with-different-credential",n);return n}var D1={USER_NOT_FOUND:"user-not-found"};async function M1(e,t){let n={...t,operation:"REAUTH"};return qn(e,"POST","/v1/accounts:signInWithPhoneNumber",se(e,n),D1)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Zl=class e extends vi{constructor(t){super("phone","phone"),this.params=t}static _fromVerification(t,n){return new e({verificationId:t,verificationCode:n})}static _fromTokenResponse(t,n){return new e({phoneNumber:t,temporaryProof:n})}_getIdTokenResponse(t){return R1(t,this._makeVerificationRequest())}_linkToIdToken(t,n){return I1(t,{idToken:n,...this._makeVerificationRequest()})}_getReauthenticationResolver(t){return M1(t,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:t,phoneNumber:n,verificationId:i,verificationCode:a}=this.params;return t&&n?{temporaryProof:t,phoneNumber:n}:{sessionInfo:i,code:a}}toJSON(){let t={providerId:this.providerId};return this.params.phoneNumber&&(t.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(t.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(t.verificationCode=this.params.verificationCode),this.params.verificationId&&(t.verificationId=this.params.verificationId),t}static fromJSON(t){typeof t=="string"&&(t=JSON.parse(t));let{verificationId:n,verificationCode:i,phoneNumber:a,temporaryProof:l}=t;return!i&&!n&&!a&&!l?null:new e({verificationId:n,verificationCode:i,phoneNumber:a,temporaryProof:l})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function U1(e){switch(e){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function L1(e){let t=Aa(Oa(e)).link,n=t?Aa(Oa(t)).deep_link_id:null,i=Aa(Oa(e)).deep_link_id;return(i?Aa(Oa(i)).link:null)||i||n||t||e}var uo=class e{constructor(t){let n=Aa(Oa(t)),i=n.apiKey??null,a=n.oobCode??null,l=U1(n.mode??null);S(i&&a&&l,"argument-error"),this.apiKey=i,this.operation=l,this.code=a,this.continueUrl=n.continueUrl??null,this.languageCode=n.lang??null,this.tenantId=n.tenantId??null}static parseLink(t){let n=L1(t);try{return new e(n)}catch{return null}}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ei=class e{constructor(){this.providerId=e.PROVIDER_ID}static credential(t,n){return Ql._fromEmailAndPassword(t,n)}static credentialWithLink(t,n){let i=uo.parseLink(n);return S(i,"argument-error"),Ql._fromEmailAndCode(t,i.code,i.tenantId)}};Ei.PROVIDER_ID="password";Ei.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Ei.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Jl=class{constructor(t){this.providerId=t,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(t){this.defaultLanguageCode=t}setCustomParameters(t){return this.customParameters=t,this}getCustomParameters(){return this.customParameters}};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ti=class extends Jl{constructor(){super(...arguments),this.scopes=[]}addScope(t){return this.scopes.includes(t)||this.scopes.push(t),this}getScopes(){return[...this.scopes]}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Fl=class e extends Ti{constructor(){super("facebook.com")}static credential(t){return _i._fromParams({providerId:e.PROVIDER_ID,signInMethod:e.FACEBOOK_SIGN_IN_METHOD,accessToken:t})}static credentialFromResult(t){return e.credentialFromTaggedObject(t)}static credentialFromError(t){return e.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t||!("oauthAccessToken"in t)||!t.oauthAccessToken)return null;try{return e.credential(t.oauthAccessToken)}catch{return null}}};Fl.FACEBOOK_SIGN_IN_METHOD="facebook.com";Fl.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Si=class e extends Ti{constructor(){super("google.com"),this.addScope("profile")}static credential(t,n){return _i._fromParams({providerId:e.PROVIDER_ID,signInMethod:e.GOOGLE_SIGN_IN_METHOD,idToken:t,accessToken:n})}static credentialFromResult(t){return e.credentialFromTaggedObject(t)}static credentialFromError(t){return e.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t)return null;let{oauthIdToken:n,oauthAccessToken:i}=t;if(!n&&!i)return null;try{return e.credential(n,i)}catch{return null}}};Si.GOOGLE_SIGN_IN_METHOD="google.com";Si.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Wl=class e extends Ti{constructor(){super("github.com")}static credential(t){return _i._fromParams({providerId:e.PROVIDER_ID,signInMethod:e.GITHUB_SIGN_IN_METHOD,accessToken:t})}static credentialFromResult(t){return e.credentialFromTaggedObject(t)}static credentialFromError(t){return e.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t||!("oauthAccessToken"in t)||!t.oauthAccessToken)return null;try{return e.credential(t.oauthAccessToken)}catch{return null}}};Wl.GITHUB_SIGN_IN_METHOD="github.com";Wl.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $l=class e extends Ti{constructor(){super("twitter.com")}static credential(t,n){return _i._fromParams({providerId:e.PROVIDER_ID,signInMethod:e.TWITTER_SIGN_IN_METHOD,oauthToken:t,oauthTokenSecret:n})}static credentialFromResult(t){return e.credentialFromTaggedObject(t)}static credentialFromError(t){return e.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t)return null;let{oauthAccessToken:n,oauthTokenSecret:i}=t;if(!n||!i)return null;try{return e.credential(n,i)}catch{return null}}};$l.TWITTER_SIGN_IN_METHOD="twitter.com";$l.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function z1(e,t){return qn(e,"POST","/v1/accounts:signUp",se(e,t))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ma=class e{constructor(t){this.user=t.user,this.providerId=t.providerId,this._tokenResponse=t._tokenResponse,this.operationType=t.operationType}static async _fromIdTokenResponse(t,n,i,a=!1){let l=await nn._fromIdTokenResponse(t,i,a),r=t0(i);return new e({user:l,providerId:r,_tokenResponse:i,operationType:n})}static async _forOperation(t,n,i){await t._updateTokensIfNecessary(i,!0);let a=t0(i);return new e({user:t,providerId:a,_tokenResponse:i,operationType:n})}};function t0(e){return e.providerId?e.providerId:"phoneNumber"in e?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yd=class e extends ot{constructor(t,n,i,a){super(n.code,n.message),this.operationType=i,this.user=a,Object.setPrototypeOf(this,e.prototype),this.customData={appName:t.name,tenantId:t.tenantId??void 0,_serverResponse:n.customData._serverResponse,operationType:i}}static _fromErrorAndOperation(t,n,i,a){return new e(t,n,i,a)}};function V0(e,t,n,i){return(t==="reauthenticate"?n._getReauthenticationResolver(e):n._getIdTokenResponse(e)).catch(l=>{throw l.code==="auth/multi-factor-auth-required"?yd._fromErrorAndOperation(e,l,t,i):l})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function H1(e,t,n=!1){let i=await Da(e,t._linkToIdToken(e.auth,await e.getIdToken()),n);return Ma._forOperation(e,"link",i)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function k1(e,t,n=!1){let{auth:i}=e;if(Fe(i.app))return Promise.reject(ln(i));let a="reauthenticate";try{let l=await Da(e,V0(i,a,t,e),n);S(l.idToken,i,"internal-error");let r=Nd(l.idToken);S(r,i,"internal-error");let{sub:s}=r;return S(e.uid===s,i,"user-mismatch"),Ma._forOperation(e,a,l)}catch(l){throw l?.code==="auth/user-not-found"&&gt(i,"user-mismatch"),l}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function B0(e,t,n=!1){if(Fe(e.app))return Promise.reject(ln(e));let i="signIn",a=await V0(e,i,t),l=await Ma._fromIdTokenResponse(e,i,a);return n||await e._updateCurrentUser(l.user),l}async function x0(e,t){return B0(yt(e),t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function P0(e,t,n){S(n.url?.length>0,e,"invalid-continue-uri"),S(typeof n.dynamicLinkDomain>"u"||n.dynamicLinkDomain.length>0,e,"invalid-dynamic-link-domain"),S(typeof n.linkDomain>"u"||n.linkDomain.length>0,e,"invalid-hosting-link-domain"),t.continueUrl=n.url,t.dynamicLinkDomain=n.dynamicLinkDomain,t.linkDomain=n.linkDomain,t.canHandleCodeInApp=n.handleCodeInApp,n.iOS&&(S(n.iOS.bundleId.length>0,e,"missing-ios-bundle-id"),t.iOSBundleId=n.iOS.bundleId),n.android&&(S(n.android.packageName.length>0,e,"missing-android-pkg-name"),t.androidInstallApp=n.android.installApp,t.androidMinimumVersionCode=n.android.minimumVersion,t.androidPackageName=n.android.packageName)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function q0(e){let t=yt(e);t._getPasswordPolicyInternal()&&await t._updatePasswordPolicy()}async function Id(e,t,n){let i=yt(e),a={requestType:"PASSWORD_RESET",email:t,clientType:"CLIENT_TYPE_WEB"};n&&P0(i,a,n),await pi(i,a,"getOobCode",O1,"EMAIL_PASSWORD_PROVIDER")}async function Dd(e,t,n){if(Fe(e.app))return Promise.reject(ln(e));let i=yt(e),r=await pi(i,{returnSecureToken:!0,email:t,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",z1,"EMAIL_PASSWORD_PROVIDER").catch(o=>{throw o.code==="auth/password-does-not-meet-requirements"&&q0(e),o}),s=await Ma._fromIdTokenResponse(i,"signIn",r);return await i._updateCurrentUser(s.user),s}function Md(e,t,n){return Fe(e.app)?Promise.reject(ln(e)):x0(Je(e),Ei.credential(t,n)).catch(async i=>{throw i.code==="auth/password-does-not-meet-requirements"&&q0(e),i})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ud(e,t){let n=Je(e),a={requestType:"VERIFY_EMAIL",idToken:await e.getIdToken()};t&&P0(n.auth,a,t);let{email:l}=await A1(n.auth,a);l!==e.email&&await e.reload()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function V1(e,t){return pe(e,"POST","/v1/accounts:update",t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ld(e,t){let{displayName:n,photoURL:i}=t;if(n===void 0&&i===void 0)return;let a=Je(e),r={idToken:await a.getIdToken(),displayName:n,photoUrl:i,returnSecureToken:!0},s=await Da(a,V1(a.auth,r));a.displayName=s.displayName||null,a.photoURL=s.photoUrl||null;let o=a.providerData.find(({providerId:u})=>u==="password");o&&(o.displayName=a.displayName,o.photoURL=a.photoURL),await a._updateTokensIfNecessary(s)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zd(e,t){return Je(e).setPersistence(t)}function G0(e,t,n,i){return Je(e).onIdTokenChanged(t,n,i)}function j0(e,t,n){return Je(e).beforeAuthStateChanged(t,n)}function Hd(e){return Je(e).signOut()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function n0(e,t){return pe(e,"POST","/v2/accounts/mfaEnrollment:start",se(e,t))}function B1(e,t){return pe(e,"POST","/v2/accounts/mfaEnrollment:finalize",se(e,t))}function x1(e,t){return pe(e,"POST","/v2/accounts/mfaEnrollment:start",se(e,t))}function P1(e,t){return pe(e,"POST","/v2/accounts/mfaEnrollment:finalize",se(e,t))}var co="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fo=class{constructor(t,n){this.storageRetriever=t,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(co,"1"),this.storage.removeItem(co),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(t,n){return this.storage.setItem(t,JSON.stringify(n)),Promise.resolve()}_get(t){let n=this.storage.getItem(t);return Promise.resolve(n?JSON.parse(n):null)}_remove(t){return this.storage.removeItem(t),Promise.resolve()}get storage(){return this.storageRetriever()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var q1=1e3,G1=10,ho=class extends fo{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(t,n)=>this.onStorageEvent(t,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=I0(),this._shouldAllowMigration=!0}forAllChangedKeys(t){for(let n of Object.keys(this.listeners)){let i=this.storage.getItem(n),a=this.localCache[n];i!==a&&t(n,a,i)}}onStorageEvent(t,n=!1){if(!t.key){this.forAllChangedKeys((r,s,o)=>{this.notifyListeners(r,o)});return}let i=t.key;n?this.detachListener():this.stopPolling();let a=()=>{let r=this.storage.getItem(i);!n&&this.localCache[i]===r||this.notifyListeners(i,r)},l=this.storage.getItem(i);f1()&&l!==t.newValue&&t.newValue!==t.oldValue?setTimeout(a,G1):a()}notifyListeners(t,n){this.localCache[t]=n;let i=this.listeners[t];if(i)for(let a of Array.from(i))a(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((t,n,i)=>{this.onStorageEvent(new StorageEvent("storage",{key:t,oldValue:n,newValue:i}),!0)})},q1)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(t,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[t]||(this.listeners[t]=new Set,this.localCache[t]=this.storage.getItem(t)),this.listeners[t].add(n)}_removeListener(t,n){this.listeners[t]&&(this.listeners[t].delete(n),this.listeners[t].size===0&&delete this.listeners[t]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(t,n){await super._set(t,n),this.localCache[t]=JSON.stringify(n)}async _get(t){let n=await super._get(t);return this.localCache[t]=JSON.stringify(n),n}async _remove(t){await super._remove(t),delete this.localCache[t]}};ho.type="LOCAL";var Y0=ho;/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var j1=1e3;function ad(e){let t=e.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),n=RegExp(`${t}=([^;]+)`);return document.cookie.match(n)?.[1]??null}function ld(e){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${e.split(":")[3]}`}var vd=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(t){if(typeof window===void 0)return t;let n=new URL(`${window.location.origin}/__cookies__`);return n.searchParams.set("finalTarget",t),n}async _isAvailable(){return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:navigator.cookieEnabled??!0}async _set(t,n){}async _get(t){if(!this._isAvailable())return null;let n=ld(t);return window.cookieStore?(await window.cookieStore.get(n))?.value:ad(n)}async _remove(t){if(!this._isAvailable()||!await this._get(t))return;let i=ld(t);document.cookie=`${i}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(t,n){if(!this._isAvailable())return;let i=ld(t);if(window.cookieStore){let s=(u=>{let c=u.changed.find(f=>f.name===i);c&&n(c.value),u.deleted.find(f=>f.name===i)&&n(null)}),o=()=>window.cookieStore.removeEventListener("change",s);return this.listenerUnsubscribes.set(n,o),window.cookieStore.addEventListener("change",s)}let a=ad(i),l=setInterval(()=>{let s=ad(i);s!==a&&(n(s),a=s)},j1),r=()=>clearInterval(l);this.listenerUnsubscribes.set(n,r)}_removeListener(t,n){let i=this.listenerUnsubscribes.get(n);i&&(i(),this.listenerUnsubscribes.delete(n))}};vd.type="COOKIE";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var mo=class extends fo{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(t,n){}_removeListener(t,n){}};mo.type="SESSION";var kd=mo;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Y1(e){return Promise.all(e.map(async t=>{try{return{fulfilled:!0,value:await t}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var po=class e{constructor(t){this.eventTarget=t,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(t){let n=this.receivers.find(a=>a.isListeningto(t));if(n)return n;let i=new e(t);return this.receivers.push(i),i}isListeningto(t){return this.eventTarget===t}async handleEvent(t){let n=t,{eventId:i,eventType:a,data:l}=n.data,r=this.handlersMap[a];if(!r?.size)return;n.ports[0].postMessage({status:"ack",eventId:i,eventType:a});let s=Array.from(r).map(async u=>u(n.origin,l)),o=await Y1(s);n.ports[0].postMessage({status:"done",eventId:i,eventType:a,response:o})}_subscribe(t,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[t]||(this.handlersMap[t]=new Set),this.handlersMap[t].add(n)}_unsubscribe(t,n){this.handlersMap[t]&&n&&this.handlersMap[t].delete(n),(!n||this.handlersMap[t].size===0)&&delete this.handlersMap[t],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};po.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vd(e="",t=10){let n="";for(let i=0;i<t;i++)n+=Math.floor(Math.random()*10);return e+n}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _d=class{constructor(t){this.target=t,this.handlers=new Set}removeMessageHandler(t){t.messageChannel&&(t.messageChannel.port1.removeEventListener("message",t.onMessage),t.messageChannel.port1.close()),this.handlers.delete(t)}async _send(t,n,i=50){let a=typeof MessageChannel<"u"?new MessageChannel:null;if(!a)throw new Error("connection_unavailable");let l,r;return new Promise((s,o)=>{let u=Vd("",20);a.port1.start();let c=setTimeout(()=>{o(new Error("unsupported_event"))},i);r={messageChannel:a,onMessage(g){let f=g;if(f.data.eventId===u)switch(f.data.status){case"ack":clearTimeout(c),l=setTimeout(()=>{o(new Error("timeout"))},3e3);break;case"done":clearTimeout(l),s(f.data.response);break;default:clearTimeout(c),clearTimeout(l),o(new Error("invalid_response"));break}}},this.handlers.add(r),a.port1.addEventListener("message",r.onMessage),this.target.postMessage({eventType:t,eventId:u,data:n},[a.port2])}).finally(()=>{r&&this.removeMessageHandler(r)})}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kt(){return window}function K1(e){kt().location.href=e}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function K0(){return typeof kt().WorkerGlobalScope<"u"&&typeof kt().importScripts=="function"}async function X1(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Q1(){return navigator?.serviceWorker?.controller||null}function Z1(){return K0()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var X0="firebaseLocalStorageDb",J1=1,Ua="firebaseLocalStorage",go="fbase_key",i0="firebase:auth:idb",F1=800,W1=3,a0=800,nr=2500,Ia="DB_TIMEOUT",bi=class{constructor(t){this.request=t}toPromise(t=nr){return new Promise((n,i)=>{let a=!1,l=setTimeout(()=>{if(!a){a=!0;try{this.request.transaction?.abort()}catch{}i(new Error(Ia))}},t);this.request.addEventListener("success",()=>{a||(a=!0,clearTimeout(l),n(this.request.result))}),this.request.addEventListener("error",()=>{a||(a=!0,clearTimeout(l),i(this.request.error))})})}};function No(e,t){return e.transaction([Ua],t?"readwrite":"readonly").objectStore(Ua)}function $1(){let e=indexedDB.deleteDatabase(X0);return new bi(e).toPromise()}function Q0(){let e=indexedDB.open(X0,J1);return new Promise((t,n)=>{let i=!1,a=setTimeout(()=>{i||(i=!0,n(new Error(Ia)))},nr);e.addEventListener("error",()=>{i||(i=!0,clearTimeout(a),n(e.error))}),e.addEventListener("upgradeneeded",()=>{let l=e.result;try{l.createObjectStore(Ua,{keyPath:go})}catch(r){i||(i=!0,clearTimeout(a),n(r))}}),e.addEventListener("success",async()=>{let l=e.result;if(i){l.close();return}if(clearTimeout(a),l.objectStoreNames.contains(Ua))i=!0,t(l);else{l.close();try{await $1();let r=await Q0();i=!0,t(r)}catch(r){i||(i=!0,n(r))}}})})}async function eA(e,t,n,i=nr){let a=No(e,!0).put({[go]:t,value:n});return new bi(a).toPromise(i)}async function tA(e,t){let n=No(e,!1).get(t),i=await new bi(n).toPromise();return i===void 0?null:i.value}function nA(e,t,n=nr){let i=No(e,!0).delete(t);return new bi(i).toPromise(n)}function iA(e){return e.error?e.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function l0(e,t){if(e===void 0)return!0;try{return JSON.stringify(e.value)!==JSON.stringify(t)}catch{return!0}}function rd(e,t,n,i=nr){let a=e.transaction([Ua],"readwrite"),l=a.objectStore(Ua);return new Promise((r,s)=>{let o=!1,u=!1,c={changed:!0,skipped:!1,existingValue:null},g=setTimeout(()=>{if(!o){o=!0;try{a.abort()}catch{}s(new Error(Ia))}},i),f=v=>{o||(o=!0,clearTimeout(g),r(v))},m=v=>{o||(o=!0,clearTimeout(g),s(v))};try{a.addEventListener("complete",()=>{u&&f(c)}),a.addEventListener("error",()=>m(a.error??new Error("IndexedDB transaction error"))),a.addEventListener("abort",()=>m(iA(a)));let v=l.get(t);v.addEventListener("error",()=>m(v.error)),v.addEventListener("success",()=>{if(!o)try{let E=v.result,b=E?.value??null,{request:h,changed:d}=n(l,E);if(!h){c={changed:!1,skipped:!0,existingValue:b},u=!0;return}c={changed:d,skipped:!1,existingValue:b},h.addEventListener("error",()=>m(h.error)),h.addEventListener("success",()=>{u=!0})}catch(E){try{a.abort()}catch{}m(E)}})}catch(v){m(v)}})}var yo=class{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(t=>t.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;let t=Q0();return this.dbPromise=t,t.catch(()=>{this.dbPromise===t&&(this.dbPromise=null)}),t}async _withRetries(t,n=()=>!0){let i=0;for(;;){if(!n())return;let a,l=null;try{let r=this._openDb();return l=this.dbPromise,a=await r,n()?await t(a):void 0}catch(r){if(a)a.close(),l&&this.dbPromise===l&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===l){let o=this.dbPromise;this.dbPromise=null;try{(await o).close()}catch{}}if(r instanceof Error&&r.message===Ia||!n()||i++>W1)throw r}}}async initializeServiceWorkerMessaging(){return K0()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=po._getInstance(Z1()),this.receiver._subscribe("keyChanged",async(t,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(t,n)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await X1(),!this.activeServiceWorker)return;this.sender=new _d(this.activeServiceWorker);let t=await this.sender._send("ping",{},800);t&&t[0]?.fulfilled&&t[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(t){if(!(!this.sender||!this.activeServiceWorker||Q1()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:t},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async t=>{await eA(t,co,"1",a0),await nA(t,co,a0)}),{available:!0,timedOut:!1})}catch(t){return{available:!1,timedOut:t instanceof Error&&t.message===Ia}}}async _isAvailable(){let{available:t}=await this._probeAvailability();return t}async _withPendingWrite(t){this.pendingWrites++;try{return await t()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(t,n){return(await this._withPendingWrite(async()=>{let a=await this._withRetries(l=>rd(l,t,(r,s)=>({changed:l0(s,n),request:r.put({[go]:t,value:n})})));return this.localCache[t]=n,a})).changed&&this.notifyBroadcastChannel(t),this.notifyServiceWorker(t)}async _setIf(t,n,i){let a=await this._withPendingWrite(async()=>{let l=await this._withRetries(r=>rd(r,t,(s,o)=>{let u=o?.value??null;return i(u)?{changed:l0(o,n),request:s.put({[go]:t,value:n})}:{request:null,changed:!1}}));return this.localCache[t]=l.skipped?l.existingValue:n,l});return a.skipped?{persisted:!1,existingValue:a.existingValue}:(a.changed&&this.notifyBroadcastChannel(t),await this.notifyServiceWorker(t),{persisted:!0})}async _get(t){try{let n=await this._withRetries(i=>tA(i,t));return this.localCache[t]=n,n}catch(n){if(n instanceof Error&&n.message===Ia&&Object.prototype.hasOwnProperty.call(this.localCache,t))return this.localCache[t];throw n}}async _remove(t){return(await this._withPendingWrite(async()=>{let i=await this._withRetries(a=>rd(a,t,(l,r)=>({changed:r!==void 0,request:l.delete(t)})));return delete this.localCache[t],i})).changed&&this.notifyBroadcastChannel(t),this.notifyServiceWorker(t)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let t=this.pollGeneration;try{let n=await this._withRetries(l=>{let r=No(l,!1).getAll();return new bi(r).toPromise()},()=>!this.isClosing&&t===this.pollGeneration);if(this.isClosing||t!==this.pollGeneration)return[];if(!n)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];let i=[],a=new Set;if(n.length!==0)for(let{fbase_key:l,value:r}of n)a.add(l),JSON.stringify(this.localCache[l])!==JSON.stringify(r)&&(this.notifyListeners(l,r),i.push(l));for(let l of Object.keys(this.localCache))this.localCache[l]&&!a.has(l)&&(this.notifyListeners(l,null),i.push(l));return i}catch(n){return!this.isClosing&&t===this.pollGeneration&&Bl(`Firebase Auth cross-tab polling failed with error: ${n}`),[]}}notifyListeners(t,n){this.localCache[t]=n;let i=this.listeners[t];if(i)for(let a of Array.from(i))a(n)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{let t=new BroadcastChannel(i0);return t.onmessage=n=>{let i=n.data?.key;typeof i=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,i)||this.schedulePoll()},this.broadcastChannel=t,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(t){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:t});else{let n=new BroadcastChannel(i0);try{n.postMessage({key:t})}finally{n.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},F1)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(t,n){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[t]||(this.listeners[t]=new Set,t in this.localCache||this._get(t).catch(()=>{})),this.listeners[t].add(n)}_removeListener(t,n){this.listeners[t]&&(this.listeners[t].delete(n),this.listeners[t].size===0&&delete this.listeners[t]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}};yo.type="LOCAL";var Z0=yo;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function r0(e,t){return pe(e,"POST","/v2/accounts/mfaSignIn:start",se(e,t))}function aA(e,t){return pe(e,"POST","/v2/accounts/mfaSignIn:finalize",se(e,t))}function lA(e,t){return pe(e,"POST","/v2/accounts/mfaSignIn:finalize",se(e,t))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var HO=U0("rcb"),kO=new yi(3e4,6e4);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var $s="recaptcha";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function rA(e,t,n){if(!e._getRecaptchaConfig())try{await v1(e)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let i;if(typeof t=="string"?i={phoneNumber:t}:i=t,"session"in i){let a=i.session;if("phoneNumber"in i){S(a.type==="enroll",e,"internal-error");let l={idToken:a.credential,phoneEnrollmentInfo:{phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await pi(e,l,"mfaSmsEnrollment",async(u,c)=>{if(c.phoneEnrollmentInfo.captchaResponse===Gl){S(n?.type===$s,u,"argument-error");let g=await sd(u,c,n);return n0(u,g)}return n0(u,c)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).phoneSessionInfo.sessionInfo}else{S(a.type==="signin",e,"internal-error");let l=i.multiFactorHint?.uid||i.multiFactorUid;S(l,e,"missing-multi-factor-info");let r={mfaPendingCredential:a.credential,mfaEnrollmentId:l,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await pi(e,r,"mfaSmsSignIn",async(c,g)=>{if(g.phoneSignInInfo.captchaResponse===Gl){S(n?.type===$s,c,"argument-error");let f=await sd(c,g,n);return r0(c,f)}return r0(c,g)},"PHONE_PROVIDER").catch(c=>Promise.reject(c))).phoneResponseInfo.sessionInfo}}else{let a={phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await pi(e,a,"sendVerificationCode",async(o,u)=>{if(u.captchaResponse===Gl){S(n?.type===$s,o,"argument-error");let c=await sd(o,u,n);return e0(o,c)}return e0(o,u)},"PHONE_PROVIDER").catch(o=>Promise.reject(o))).sessionInfo}}finally{n?._reset()}}async function sd(e,t,n){S(n.type===$s,e,"argument-error");let i=await n.verify();S(typeof i=="string",e,"argument-error");let a={...t};if("phoneEnrollmentInfo"in a){let l=a.phoneEnrollmentInfo.phoneNumber,r=a.phoneEnrollmentInfo.captchaResponse,s=a.phoneEnrollmentInfo.clientType,o=a.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(a,{phoneEnrollmentInfo:{phoneNumber:l,recaptchaToken:i,captchaResponse:r,clientType:s,recaptchaVersion:o}}),a}else if("phoneSignInInfo"in a){let l=a.phoneSignInInfo.captchaResponse,r=a.phoneSignInInfo.clientType,s=a.phoneSignInInfo.recaptchaVersion;return Object.assign(a,{phoneSignInInfo:{recaptchaToken:i,captchaResponse:l,clientType:r,recaptchaVersion:s}}),a}else return Object.assign(a,{recaptchaToken:i}),a}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var er=class e{constructor(t){this.providerId=e.PROVIDER_ID,this.auth=yt(t)}verifyPhoneNumber(t,n){return rA(this.auth,t,Je(n))}static credential(t,n){return Zl._fromVerification(t,n)}static credentialFromResult(t){let n=t;return e.credentialFromTaggedObject(n)}static credentialFromError(t){return e.credentialFromTaggedObject(t.customData||{})}static credentialFromTaggedObject({_tokenResponse:t}){if(!t)return null;let{phoneNumber:n,temporaryProof:i}=t;return n&&i?Zl._fromTokenResponse(n,i):null}};er.PROVIDER_ID="phone";er.PHONE_SIGN_IN_METHOD="phone";/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function J0(e,t){return t?an(t):(S(e._popupRedirectResolver,e,"argument-error"),e._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var tr=class extends vi{constructor(t){super("custom","custom"),this.params=t}_getIdTokenResponse(t){return Ra(t,this._buildIdpRequest())}_linkToIdToken(t,n){return Ra(t,this._buildIdpRequest(n))}_getReauthenticationResolver(t){return Ra(t,this._buildIdpRequest())}_buildIdpRequest(t){let n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return t&&(n.idToken=t),n}};function sA(e){return B0(e.auth,new tr(e),e.bypassAuthState)}function oA(e){let{auth:t,user:n}=e;return S(n,t,"internal-error"),k1(n,new tr(e),e.bypassAuthState)}async function uA(e){let{auth:t,user:n}=e;return S(n,t,"internal-error"),H1(n,new tr(e),e.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vo=class{constructor(t,n,i,a,l=!1){this.auth=t,this.resolver=i,this.user=a,this.bypassAuthState=l,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(t,n)=>{this.pendingPromise={resolve:t,reject:n};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(i){this.reject(i)}})}async onAuthEvent(t){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();let{urlResponse:n,sessionId:i,postBody:a,tenantId:l,error:r,type:s}=t;if(r){this.reject(r);return}let o={auth:this.auth,requestUri:n,sessionId:i,tenantId:l||void 0,postBody:a||void 0,user:this.user,bypassAuthState:this.bypassAuthState},u;try{u=await this.getIdpTask(s)(o)}catch(c){this.reject(c);return}this.resolve(u)}onError(t){this.isProcessingEvent||this.reject(t)}getIdpTask(t){switch(t){case"signInViaPopup":case"signInViaRedirect":return sA;case"linkViaPopup":case"linkViaRedirect":return uA;case"reauthViaPopup":case"reauthViaRedirect":return oA;default:gt(this.auth,"internal-error")}}resolve(t){if(!this.pendingPromise)return;let{resolve:n}=this.pendingPromise;this.pendingPromise=null,n(t),this.unregisterAndCleanUp()}reject(t){if(!this.pendingPromise)return;let{reject:n}=this.pendingPromise;this.pendingPromise=null,n(t),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var cA=new yi(2e3,1e4);async function Bd(e,t,n){if(Fe(e.app))return Promise.reject(ut(e,"operation-not-supported-in-this-environment"));let i=yt(e);Fb(e,t,Jl);let a=J0(i,n);return new _o(i,"signInViaPopup",t,a).executeNotNull()}var _o=class e extends vo{constructor(t,n,i,a,l){super(t,n,a,l),this.provider=i,this.authWindow=null,this.pollId=null,this.pollStopped=!1,e.currentPopupAction&&e.currentPopupAction.cancel(),e.currentPopupAction=this}async executeNotNull(){let t=await this.execute();return S(t,this.auth,"internal-error"),t}async onExecution(){gi(this.filter.length===1,"Popup operations only handle one event");let t=Vd();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],t),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=t,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(ut(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(t){return this.stopPolling(),super.onAuthEvent(t)}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(ut(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,e.currentPopupAction===this&&(e.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){let t=()=>{if(!this.pollStopped){if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(ut(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(t,cA.get())}};t()}};_o.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fA="pendingRedirect",eo=new Map,Ed=class extends vo{constructor(t,n,i=!1){super(t,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,i),this.eventId=null}async execute(){let t=eo.get(this.auth._key());if(!t){try{let i=await dA(this.resolver,this.auth)?await super.execute():null;t=()=>Promise.resolve(i)}catch(n){t=()=>Promise.reject(n)}eo.set(this.auth._key(),t)}return this.bypassAuthState||eo.set(this.auth._key(),()=>Promise.resolve(null)),t()}async onAuthEvent(t){if(t.type==="signInViaRedirect")return super.onAuthEvent(t);if(t.type==="unknown"){this.resolve(null);return}if(t.eventId){let n=await this.auth._redirectUserForId(t.eventId);if(n)return this.user=n,super.onAuthEvent(t);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function dA(e,t){let n=pA(t),i=mA(e);if(!await i._isAvailable())return!1;let a=await i._get(n)==="true";return await i._remove(n),a}function hA(e,t){eo.set(e._key(),t)}function mA(e){return an(e._redirectPersistence)}function pA(e){return Ws(fA,e.config.apiKey,e.name)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function gA(e,t,n=!1){if(Fe(e.app))return Promise.reject(ln(e));let i=yt(e),a=J0(i,t),r=await new Ed(i,a,n).execute();return r&&!n&&(delete r.user._redirectEventId,await i._persistUserIfCurrent(r.user),await i._setRedirectUser(null,t)),r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yA=600*1e3,Td=class{constructor(t){this.auth=t,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(t){this.consumers.add(t),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,t)&&(this.sendToConsumer(this.queuedRedirectEvent,t),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(t){this.consumers.delete(t)}onEvent(t){if(this.hasEventBeenHandled(t))return!1;let n=!1;return this.consumers.forEach(i=>{this.isEventForConsumer(t,i)&&(n=!0,this.sendToConsumer(t,i),this.saveEventToCache(t))}),this.hasHandledPotentialRedirect||!vA(t)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=t,n=!0)),n}sendToConsumer(t,n){if(t.error&&!F0(t)){let i=t.error.code?.split("auth/")[1]||"internal-error";n.onError(ut(this.auth,i))}else n.onAuthEvent(t)}isEventForConsumer(t,n){let i=n.eventId===null||!!t.eventId&&t.eventId===n.eventId;return n.filter.includes(t.type)&&i}hasEventBeenHandled(t){return Date.now()-this.lastProcessedEventTime>=yA&&this.cachedEventUids.clear(),this.cachedEventUids.has(s0(t))}saveEventToCache(t){this.cachedEventUids.add(s0(t)),this.lastProcessedEventTime=Date.now()}};function s0(e){return[e.type,e.eventId,e.sessionId,e.tenantId].filter(t=>t).join("-")}function F0({type:e,error:t}){return e==="unknown"&&t?.code==="auth/no-auth-event"}function vA(e){switch(e.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return F0(e);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _A(e,t={}){return pe(e,"GET","/v1/projects",t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var EA=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,TA=/^https?/;async function SA(e){if(e.config.emulator)return;let{authorizedDomains:t}=await _A(e);for(let n of t)try{if(bA(n))return}catch{}gt(e,"unauthorized-domain")}function bA(e){let t=ud(),{protocol:n,hostname:i}=new URL(t);if(e.startsWith("chrome-extension://")){let r=new URL(e);return r.hostname===""&&i===""?n==="chrome-extension:"&&e.replace("chrome-extension://","")===t.replace("chrome-extension://",""):n==="chrome-extension:"&&r.hostname===i}if(!TA.test(n))return!1;if(EA.test(e))return i===e;let a=e.replace(/\./g,"\\.");return new RegExp("^(.+\\."+a+"|"+a+")$","i").test(i)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var AA=new yi(3e4,6e4);function o0(){let e=kt().___jsl;if(e?.H){for(let t of Object.keys(e.H))if(e.H[t].r=e.H[t].r||[],e.H[t].L=e.H[t].L||[],e.H[t].r=[...e.H[t].L],e.CP)for(let n=0;n<e.CP.length;n++)e.CP[n]=null}}function OA(e){return new Promise((t,n)=>{function i(){o0(),gapi.load("gapi.iframes",{callback:()=>{t(gapi.iframes.getContext())},ontimeout:()=>{o0(),n(ut(e,"network-request-failed"))},timeout:AA.get()})}if(kt().gapi?.iframes?.Iframe)t(gapi.iframes.getContext());else if(kt().gapi?.load)i();else{let a=U0("iframefcb");return kt()[a]=()=>{gapi.load?i():n(ut(e,"network-request-failed"))},M0(`${g1()}?onload=${a}`).catch(l=>n(l))}}).catch(t=>{throw to=null,t})}var to=null;function CA(e){return to=to||OA(e),to}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var NA=new yi(5e3,15e3),wA="__/auth/iframe",RA="emulator/auth/iframe",IA={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},DA=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function MA(e){let t=e.config;S(t.authDomain,e,"auth-domain-config-required");let n=t.emulator?Cd(t,RA):`https://${e.config.authDomain}/${wA}`,i={apiKey:t.apiKey,appName:e.name,v:wa},a=DA.get(e.config.apiHost);a&&(i.eid=a);let l=e._getFrameworks();return l.length&&(i.fw=l.join(",")),`${n}?${ba(i).slice(1)}`}async function UA(e){let t=await CA(e),n=kt().gapi;return S(n,e,"internal-error"),t.open({where:document.body,url:MA(e),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:IA,dontclear:!0},i=>new Promise(async(a,l)=>{await i.restyle({setHideOnLeave:!1});let r=ut(e,"network-request-failed"),s=kt().setTimeout(()=>{l(r)},NA.get());function o(){kt().clearTimeout(s),a(i)}i.ping(o).then(o,()=>{l(r)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var LA={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},zA=500,HA=600,kA="_blank",VA="http://localhost",Eo=class{constructor(t){this.window=t,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function BA(e,t,n,i=zA,a=HA){let l=Math.max((window.screen.availHeight-a)/2,0).toString(),r=Math.max((window.screen.availWidth-i)/2,0).toString(),s="",o={...LA,width:i.toString(),height:a.toString(),top:l,left:r},u=Ce().toLowerCase();n&&(s=O0(u)?kA:n),b0(u)&&(t=t||VA,o.scrollbars="yes");let c=Object.entries(o).reduce((f,[m,v])=>`${f}${m}=${v},`,"");if(c1(u)&&s!=="_self")return xA(t||"",s),new Eo(null);let g=window.open(t||"",s,c);S(g,e,"popup-blocked");try{g.focus()}catch{}return new Eo(g)}function xA(e,t){let n=document.createElement("a");n.href=e,n.target=t;let i=document.createEvent("MouseEvent");i.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(i)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var PA="__/auth/handler",qA="emulator/auth/handler",GA=encodeURIComponent("fac");async function u0(e,t,n,i,a,l){S(e.config.authDomain,e,"auth-domain-config-required"),S(e.config.apiKey,e,"invalid-api-key");let r={apiKey:e.config.apiKey,appName:e.name,authType:n,redirectUrl:i,v:wa,eventId:a};if(t instanceof Jl){t.setDefaultLanguage(e.languageCode),r.providerId=t.providerId||"",Av(t.getCustomParameters())||(r.customParameters=JSON.stringify(t.getCustomParameters()));for(let[c,g]of Object.entries(l||{}))r[c]=g}if(t instanceof Ti){let c=t.getScopes().filter(g=>g!=="");c.length>0&&(r.scopes=c.join(","))}e.tenantId&&(r.tid=e.tenantId);let s=r;for(let c of Object.keys(s))s[c]===void 0&&delete s[c];let o=await e._getAppCheckToken(),u=o?`#${GA}=${encodeURIComponent(o)}`:"";return`${jA(e)}?${ba(s).slice(1)}${u}`}function jA({config:e}){return e.emulator?Cd(e,qA):`https://${e.authDomain}/${PA}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var od="webStorageSupport",Sd=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=kd,this._completeRedirectFn=gA,this._overrideRedirectResult=hA}async _openPopup(t,n,i,a){gi(this.eventManagers[t._key()]?.manager,"_initialize() not called before _openPopup()");let l=await u0(t,n,i,ud(),a);return BA(t,l,Vd())}async _openRedirect(t,n,i,a){await this._originValidation(t);let l=await u0(t,n,i,ud(),a);return K1(l),new Promise(()=>{})}_initialize(t){let n=t._key();if(this.eventManagers[n]){let{manager:a,promise:l}=this.eventManagers[n];return a?Promise.resolve(a):(gi(l,"If manager is not set, promise should be"),l)}let i=this.initAndGetManager(t);return this.eventManagers[n]={promise:i},i.catch(()=>{delete this.eventManagers[n]}),i}async initAndGetManager(t){let n=await UA(t),i=new Td(t);return n.register("authEvent",a=>(S(a?.authEvent,t,"invalid-auth-event"),{status:i.onEvent(a.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[t._key()]={manager:i},this.iframes[t._key()]=n,i}_isIframeWebStorageSupported(t,n){this.iframes[t._key()].send(od,{type:od},a=>{let l=a?.[0]?.[od];l!==void 0&&n(!!l),gt(t,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(t){let n=t._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=SA(t)),this.originValidationPromises[n]}get _shouldInitProactively(){return I0()||A0()||Rd()}},W0=Sd,To=class{constructor(t){this.factorId=t}_process(t,n,i){switch(n.type){case"enroll":return this._finalizeEnroll(t,n.credential,i);case"signin":return this._finalizeSignIn(t,n.credential);default:return Ht("unexpected MultiFactorSessionType")}}},bd=class e extends To{constructor(t){super("phone"),this.credential=t}static _fromCredential(t){return new e(t)}_finalizeEnroll(t,n,i){return B1(t,{idToken:n,displayName:i,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(t,n){return aA(t,{mfaPendingCredential:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},So=class{constructor(){}static assertion(t){return bd._fromCredential(t)}};So.FACTOR_ID="phone";var bo=class{static assertionForEnrollment(t,n){return Ao._fromSecret(t,n)}static assertionForSignIn(t,n){return Ao._fromEnrollmentId(t,n)}static async generateSecret(t){let n=t;S(typeof n.user?.auth<"u","internal-error");let i=await x1(n.user.auth,{idToken:n.credential,totpEnrollmentInfo:{}});return Oo._fromStartTotpMfaEnrollmentResponse(i,n.user.auth)}};bo.FACTOR_ID="totp";var Ao=class e extends To{constructor(t,n,i){super("totp"),this.otp=t,this.enrollmentId=n,this.secret=i}static _fromSecret(t,n){return new e(n,void 0,t)}static _fromEnrollmentId(t,n){return new e(n,t)}async _finalizeEnroll(t,n,i){return S(typeof this.secret<"u",t,"argument-error"),P1(t,{idToken:n,displayName:i,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(t,n){S(this.enrollmentId!==void 0&&this.otp!==void 0,t,"argument-error");let i={verificationCode:this.otp};return lA(t,{mfaPendingCredential:n,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:i})}},Oo=class e{constructor(t,n,i,a,l,r,s){this.sessionInfo=r,this.auth=s,this.secretKey=t,this.hashingAlgorithm=n,this.codeLength=i,this.codeIntervalSeconds=a,this.enrollmentCompletionDeadline=l}static _fromStartTotpMfaEnrollmentResponse(t,n){return new e(t.totpSessionInfo.sharedSecretKey,t.totpSessionInfo.hashingAlgorithm,t.totpSessionInfo.verificationCodeLength,t.totpSessionInfo.periodSec,new Date(t.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),t.totpSessionInfo.sessionInfo,n)}_makeTotpVerificationInfo(t){return{sessionInfo:this.sessionInfo,verificationCode:t}}generateQrCodeUrl(t,n){let i=!1;return(Js(t)||Js(n))&&(i=!0),i&&(Js(t)&&(t=this.auth.currentUser?.email||"unknownuser"),Js(n)&&(n=this.auth.name)),`otpauth://totp/${n}:${t}?secret=${this.secretKey}&issuer=${n}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function Js(e){return typeof e>"u"||e?.length===0}var c0="@firebase/auth",f0="1.13.13";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ad=class{constructor(t){this.auth=t,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(t){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(t)}:null}addAuthTokenListener(t){if(this.assertAuthConfigured(),this.internalListeners.has(t))return;let n=this.auth.onIdTokenChanged(i=>{t(i?.stsTokenManager.accessToken||null)});this.internalListeners.set(t,n),this.updateProactiveRefresh()}removeAuthTokenListener(t){this.assertAuthConfigured();let n=this.internalListeners.get(t);n&&(this.internalListeners.delete(t),n(),this.updateProactiveRefresh())}assertAuthConfigured(){S(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function YA(e){switch(e){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function KA(e){Na(new Ut("auth",(t,{options:n})=>{let i=t.getProvider("app").getImmediate(),a=t.getProvider("heartbeat"),l=t.getProvider("app-check-internal"),{apiKey:r,authDomain:s}=i.options;S(r&&!r.includes(":"),"invalid-api-key",{appName:i.name});let o={apiKey:r,authDomain:s,clientPlatform:e,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:D0(e)},u=new md(i,a,l,o);return _1(u,n),u},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((t,n,i)=>{t.getProvider("auth-internal").initialize()})),Na(new Ut("auth-internal",t=>{let n=yt(t.getProvider("auth").getImmediate());return(i=>new Ad(i))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),xn(c0,f0,YA(e)),xn(c0,f0,"esm2020")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function XA(){return document.getElementsByTagName("head")?.[0]??document}function QA(e){return new Promise((t,n)=>{let i=document.createElement("script");try{Kv(i,e)}catch(a){n(a);return}i.onload=t,i.onerror=a=>{let l=ut("internal-error");l.customData=a,n(l)},i.type="text/javascript",i.charset="UTF-8",XA().appendChild(i)})}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ZA=300,JA=Bf("authIdTokenMaxAge")||ZA,d0=null,FA=e=>async t=>{let n=t&&await t.getIdTokenResult(),i=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(i&&i>JA)return;let a=n?.token;d0!==a&&(d0=a,await fetch(e,{method:a?"POST":"DELETE",headers:a?{Authorization:`Bearer ${a}`}:{}}))};function xd(e=Pv()){let t=td(e,"auth");if(t.isInitialized())return t.getImmediate();let n=L0(e,{popupRedirectResolver:W0,persistence:[Z0,Y0,kd]}),i=Bf("authTokenSyncURL");if(i&&typeof isSecureContext=="boolean"&&isSecureContext){let l=new URL(i,location.origin);if(location.origin===l.origin){let r=FA(l.toString());j0(n,r,()=>r(n.currentUser)),G0(n,s=>r(s))}}let a=gv("auth");return a&&z0(n,`http://${a}`),n}m1({loadJS:QA,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});KA("Browser");var $0=(0,e_.createRoot)(document.getElementById("entry"));async function Pd(e,t){let n=await fetch("/api",{method:"POST",headers:{"X-CareFlow":"grant"},body:JSON.stringify({action:e,input:t})});if(!n.ok)throw Error();let i=await n.json();if(i.error)throw new Error(i.error);return i}function WA({auth:e,mode:t}){let[n,i]=(0,R.useState)("login"),[a,l]=(0,R.useState)(""),[r,s]=(0,R.useState)(!1),[o,u]=(0,R.useState)(""),c=n==="create",g=n==="reset",f=n==="code";async function m(E,b){s(!0),l("");try{let h;if(e){if(g){await Id(e,o),i("login"),l("Check your inbox for a reset link.");return}let{user:d}=await(E==="google"?Bd(e,new Si):c?Dd(e,o,b.secret.value):Md(e,o,b.secret.value));if(c&&await Ld(d,{displayName:b.full.value.trim()}),!d.emailVerified){await Ud(d),i("login"),l("Verify the link in your inbox, then sign in again.");return}await Pd("firebase16",await d.getIdToken(!0))}else if(f&&E!=="resend")await Pd("verify15",b.pin.value);else{h=await Pd("request15",o),i("code"),l(h.preview?"Demo code \xB7 "+h.preview:"Check your inbox. The code expires in five minutes.");return}sessionStorage.removeItem("careflowStaff"),location.reload()}catch(h){l(e?h.code?"Firebase \xB7 "+h.code.replace("auth/","").replaceAll("-"," "):"Could not open patient records. Check Firebase setup.":h.message||"Connection failed.")}finally{e&&await Hd(e),s(!1)}}function v(E){l(""),i(E)}return R.default.createElement("article",null,R.default.createElement("aside",null,R.default.createElement("b",null,"\u2733 CareFlow"),R.default.createElement("h1",null,"Welcome to",R.default.createElement("br",null),R.default.createElement("em",null,"Lotus Hospital.")),R.default.createElement("p",null,"Plan your visit, speak with Mira and follow your place in the queue."),R.default.createElement("svg",{viewBox:"0 0 300 135","aria-hidden":"true"},Array.from({length:42},(E,b)=>R.default.createElement("ellipse",{key:b,cx:63+b*4.3,cy:68+24*Math.sin(b/7),rx:"57",ry:"28",transform:"rotate("+b*4+" "+(63+b*4.3)+" "+(68+24*Math.sin(b/7))+")",fill:"none",stroke:"#cef8df",opacity:".65"})))),R.default.createElement("section",null,R.default.createElement("small",null,"PATIENT PORTAL \xB7"," ",e?"FIREBASE":t==="smtp"?"EMAIL CODE":"LOCAL DEMO"),R.default.createElement("h2",null,g?"Reset password":c?"Create account":f?"Check your email":"Sign in"),R.default.createElement("form",{onSubmit:E=>{E.preventDefault(),m("submit",E.currentTarget)}},c&&R.default.createElement("label",null,"Full name",R.default.createElement("input",{name:"full",autoComplete:"name",maxLength:80,required:!0})),R.default.createElement("label",null,"Email address",R.default.createElement("input",{type:"email",value:o,onChange:E=>u(E.target.value),autoComplete:"email",readOnly:f,required:!0})),e&&!g&&R.default.createElement("label",null,"Password",R.default.createElement("input",{name:"secret",type:"password",autoComplete:c?"new-password":"current-password",minLength:c?8:1,required:!0})),f&&R.default.createElement("label",null,"Six-digit code",R.default.createElement("input",{name:"pin",inputMode:"numeric",pattern:"[0-9]{6}",autoComplete:"one-time-code",required:!0})),R.default.createElement("output",{"aria-live":"polite"},a),R.default.createElement("button",{type:"submit",disabled:r},r?"Please wait\u2026":g?"Send reset link":c?"Create account":f?"Verify code":e?"Sign in":t==="smtp"?"Send email code":"Get demo code")),e?R.default.createElement(R.default.Fragment,null,!g&&R.default.createElement("button",{disabled:r,onClick:()=>m("google")},"Continue with Google"),R.default.createElement("button",{className:"link",disabled:r,onClick:()=>v(n==="login"?"create":"login")},n==="login"?"Create account":"Back to sign in"),n==="login"&&R.default.createElement("button",{className:"link",disabled:r,onClick:()=>v("reset")},"Forgot password?")):f&&R.default.createElement(R.default.Fragment,null,R.default.createElement("button",{className:"link",disabled:r,onClick:()=>m("resend")},"Resend after 60 seconds"),R.default.createElement("button",{className:"link",onClick:()=>v("login")},"Change email")),R.default.createElement("small",null,"Use fictional visit details only."," ",e?"Your profile and visits are stored in Firestore.":t==="smtp"?"Only the configured test inbox receives mail.":"Simulated sign-in. Anyone can view demo codes.")))}fetch("/access").then(e=>e.json()).then(async e=>{let t;e.firebase&&(t=xd(nd(e.firebase)),await zd(t,Kl)),$0.render(R.default.createElement(WA,{auth:t,mode:e.mode}))}).catch(()=>$0.render("Unable to load sign-in settings. Check the server terminal."));})();
