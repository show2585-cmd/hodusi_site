(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const l of i)if(l.type==="childList")for(const a of l.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function n(i){const l={};return i.integrity&&(l.integrity=i.integrity),i.referrerPolicy&&(l.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?l.credentials="include":i.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(i){if(i.ep)return;i.ep=!0;const l=n(i);fetch(i.href,l)}})();var ff={exports:{}},fi={},sf={exports:{}},A={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var tr=Symbol.for("react.element"),Cc=Symbol.for("react.portal"),Ec=Symbol.for("react.fragment"),Mc=Symbol.for("react.strict_mode"),Tc=Symbol.for("react.profiler"),Nc=Symbol.for("react.provider"),zc=Symbol.for("react.context"),Ac=Symbol.for("react.forward_ref"),Oc=Symbol.for("react.suspense"),Pc=Symbol.for("react.memo"),jc=Symbol.for("react.lazy"),Va=Symbol.iterator;function Fc(e){return e===null||typeof e!="object"?null:(e=Va&&e[Va]||e["@@iterator"],typeof e=="function"?e:null)}var cf={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},hf=Object.assign,df={};function dn(e,t,n){this.props=e,this.context=t,this.refs=df,this.updater=n||cf}dn.prototype.isReactComponent={};dn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};dn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function uf(){}uf.prototype=dn.prototype;function Yl(e,t,n){this.props=e,this.context=t,this.refs=df,this.updater=n||cf}var Gl=Yl.prototype=new uf;Gl.constructor=Yl;hf(Gl,dn.prototype);Gl.isPureReactComponent=!0;var Qa=Array.isArray,gf=Object.prototype.hasOwnProperty,Kl={current:null},pf={key:!0,ref:!0,__self:!0,__source:!0};function mf(e,t,n){var r,i={},l=null,a=null;if(t!=null)for(r in t.ref!==void 0&&(a=t.ref),t.key!==void 0&&(l=""+t.key),t)gf.call(t,r)&&!pf.hasOwnProperty(r)&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var f=Array(o),c=0;c<o;c++)f[c]=arguments[c+2];i.children=f}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return{$$typeof:tr,type:e,key:l,ref:a,props:i,_owner:Kl.current}}function Bc(e,t){return{$$typeof:tr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Xl(e){return typeof e=="object"&&e!==null&&e.$$typeof===tr}function Rc(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Wa=/\/+/g;function Ei(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Rc(""+e.key):t.toString(36)}function Cr(e,t,n,r,i){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var a=!1;if(e===null)a=!0;else switch(l){case"string":case"number":a=!0;break;case"object":switch(e.$$typeof){case tr:case Cc:a=!0}}if(a)return a=e,i=i(a),e=r===""?"."+Ei(a,0):r,Qa(i)?(n="",e!=null&&(n=e.replace(Wa,"$&/")+"/"),Cr(i,t,n,"",function(c){return c})):i!=null&&(Xl(i)&&(i=Bc(i,n+(!i.key||a&&a.key===i.key?"":(""+i.key).replace(Wa,"$&/")+"/")+e)),t.push(i)),1;if(a=0,r=r===""?".":r+":",Qa(e))for(var o=0;o<e.length;o++){l=e[o];var f=r+Ei(l,o);a+=Cr(l,t,n,f,i)}else if(f=Fc(e),typeof f=="function")for(e=f.call(e),o=0;!(l=e.next()).done;)l=l.value,f=r+Ei(l,o++),a+=Cr(l,t,n,f,i);else if(l==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return a}function fr(e,t,n){if(e==null)return e;var r=[],i=0;return Cr(e,r,"","",function(l){return t.call(n,l,i++)}),r}function $c(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ce={current:null},Er={transition:null},Ic={ReactCurrentDispatcher:ce,ReactCurrentBatchConfig:Er,ReactCurrentOwner:Kl};function xf(){throw Error("act(...) is not supported in production builds of React.")}A.Children={map:fr,forEach:function(e,t,n){fr(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return fr(e,function(){t++}),t},toArray:function(e){return fr(e,function(t){return t})||[]},only:function(e){if(!Xl(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};A.Component=dn;A.Fragment=Ec;A.Profiler=Tc;A.PureComponent=Yl;A.StrictMode=Mc;A.Suspense=Oc;A.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ic;A.act=xf;A.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=hf({},e.props),i=e.key,l=e.ref,a=e._owner;if(t!=null){if(t.ref!==void 0&&(l=t.ref,a=Kl.current),t.key!==void 0&&(i=""+t.key),e.type&&e.type.defaultProps)var o=e.type.defaultProps;for(f in t)gf.call(t,f)&&!pf.hasOwnProperty(f)&&(r[f]=t[f]===void 0&&o!==void 0?o[f]:t[f])}var f=arguments.length-2;if(f===1)r.children=n;else if(1<f){o=Array(f);for(var c=0;c<f;c++)o[c]=arguments[c+2];r.children=o}return{$$typeof:tr,type:e.type,key:i,ref:l,props:r,_owner:a}};A.createContext=function(e){return e={$$typeof:zc,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Nc,_context:e},e.Consumer=e};A.createElement=mf;A.createFactory=function(e){var t=mf.bind(null,e);return t.type=e,t};A.createRef=function(){return{current:null}};A.forwardRef=function(e){return{$$typeof:Ac,render:e}};A.isValidElement=Xl;A.lazy=function(e){return{$$typeof:jc,_payload:{_status:-1,_result:e},_init:$c}};A.memo=function(e,t){return{$$typeof:Pc,type:e,compare:t===void 0?null:t}};A.startTransition=function(e){var t=Er.transition;Er.transition={};try{e()}finally{Er.transition=t}};A.unstable_act=xf;A.useCallback=function(e,t){return ce.current.useCallback(e,t)};A.useContext=function(e){return ce.current.useContext(e)};A.useDebugValue=function(){};A.useDeferredValue=function(e){return ce.current.useDeferredValue(e)};A.useEffect=function(e,t){return ce.current.useEffect(e,t)};A.useId=function(){return ce.current.useId()};A.useImperativeHandle=function(e,t,n){return ce.current.useImperativeHandle(e,t,n)};A.useInsertionEffect=function(e,t){return ce.current.useInsertionEffect(e,t)};A.useLayoutEffect=function(e,t){return ce.current.useLayoutEffect(e,t)};A.useMemo=function(e,t){return ce.current.useMemo(e,t)};A.useReducer=function(e,t,n){return ce.current.useReducer(e,t,n)};A.useRef=function(e){return ce.current.useRef(e)};A.useState=function(e){return ce.current.useState(e)};A.useSyncExternalStore=function(e,t,n){return ce.current.useSyncExternalStore(e,t,n)};A.useTransition=function(){return ce.current.useTransition()};A.version="18.3.1";sf.exports=A;var we=sf.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dc=we,Zc=Symbol.for("react.element"),Uc=Symbol.for("react.fragment"),Hc=Object.prototype.hasOwnProperty,Vc=Dc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Qc={key:!0,ref:!0,__self:!0,__source:!0};function wf(e,t,n){var r,i={},l=null,a=null;n!==void 0&&(l=""+n),t.key!==void 0&&(l=""+t.key),t.ref!==void 0&&(a=t.ref);for(r in t)Hc.call(t,r)&&!Qc.hasOwnProperty(r)&&(i[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)i[r]===void 0&&(i[r]=t[r]);return{$$typeof:Zc,type:e,key:l,ref:a,props:i,_owner:Vc.current}}fi.Fragment=Uc;fi.jsx=wf;fi.jsxs=wf;ff.exports=fi;var M=ff.exports,yf={exports:{}},ke={},_f={exports:{}},vf={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(S,T){var z=S.length;S.push(T);e:for(;0<z;){var V=z-1>>>1,K=S[V];if(0<i(K,T))S[V]=T,S[z]=K,z=V;else break e}}function n(S){return S.length===0?null:S[0]}function r(S){if(S.length===0)return null;var T=S[0],z=S.pop();if(z!==T){S[0]=z;e:for(var V=0,K=S.length,ar=K>>>1;V<ar;){var vt=2*(V+1)-1,Ci=S[vt],bt=vt+1,or=S[bt];if(0>i(Ci,z))bt<K&&0>i(or,Ci)?(S[V]=or,S[bt]=z,V=bt):(S[V]=Ci,S[vt]=z,V=vt);else if(bt<K&&0>i(or,z))S[V]=or,S[bt]=z,V=bt;else break e}}return T}function i(S,T){var z=S.sortIndex-T.sortIndex;return z!==0?z:S.id-T.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;e.unstable_now=function(){return l.now()}}else{var a=Date,o=a.now();e.unstable_now=function(){return a.now()-o}}var f=[],c=[],m=1,g=null,u=3,y=!1,p=!1,_=!1,N=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,s=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function d(S){for(var T=n(c);T!==null;){if(T.callback===null)r(c);else if(T.startTime<=S)r(c),T.sortIndex=T.expirationTime,t(f,T);else break;T=n(c)}}function x(S){if(_=!1,d(S),!p)if(n(f)!==null)p=!0,Si(b);else{var T=n(c);T!==null&&Li(x,T.startTime-S)}}function b(S,T){p=!1,_&&(_=!1,h(E),E=-1),y=!0;var z=u;try{for(d(T),g=n(f);g!==null&&(!(g.expirationTime>T)||S&&!ze());){var V=g.callback;if(typeof V=="function"){g.callback=null,u=g.priorityLevel;var K=V(g.expirationTime<=T);T=e.unstable_now(),typeof K=="function"?g.callback=K:g===n(f)&&r(f),d(T)}else r(f);g=n(f)}if(g!==null)var ar=!0;else{var vt=n(c);vt!==null&&Li(x,vt.startTime-T),ar=!1}return ar}finally{g=null,u=z,y=!1}}var L=!1,C=null,E=-1,H=5,O=-1;function ze(){return!(e.unstable_now()-O<H)}function pn(){if(C!==null){var S=e.unstable_now();O=S;var T=!0;try{T=C(!0,S)}finally{T?mn():(L=!1,C=null)}}else L=!1}var mn;if(typeof s=="function")mn=function(){s(pn)};else if(typeof MessageChannel<"u"){var Ha=new MessageChannel,Lc=Ha.port2;Ha.port1.onmessage=pn,mn=function(){Lc.postMessage(null)}}else mn=function(){N(pn,0)};function Si(S){C=S,L||(L=!0,mn())}function Li(S,T){E=N(function(){S(e.unstable_now())},T)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(S){S.callback=null},e.unstable_continueExecution=function(){p||y||(p=!0,Si(b))},e.unstable_forceFrameRate=function(S){0>S||125<S?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<S?Math.floor(1e3/S):5},e.unstable_getCurrentPriorityLevel=function(){return u},e.unstable_getFirstCallbackNode=function(){return n(f)},e.unstable_next=function(S){switch(u){case 1:case 2:case 3:var T=3;break;default:T=u}var z=u;u=T;try{return S()}finally{u=z}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(S,T){switch(S){case 1:case 2:case 3:case 4:case 5:break;default:S=3}var z=u;u=S;try{return T()}finally{u=z}},e.unstable_scheduleCallback=function(S,T,z){var V=e.unstable_now();switch(typeof z=="object"&&z!==null?(z=z.delay,z=typeof z=="number"&&0<z?V+z:V):z=V,S){case 1:var K=-1;break;case 2:K=250;break;case 5:K=1073741823;break;case 4:K=1e4;break;default:K=5e3}return K=z+K,S={id:m++,callback:T,priorityLevel:S,startTime:z,expirationTime:K,sortIndex:-1},z>V?(S.sortIndex=z,t(c,S),n(f)===null&&S===n(c)&&(_?(h(E),E=-1):_=!0,Li(x,z-V))):(S.sortIndex=K,t(f,S),p||y||(p=!0,Si(b))),S},e.unstable_shouldYield=ze,e.unstable_wrapCallback=function(S){var T=u;return function(){var z=u;u=T;try{return S.apply(this,arguments)}finally{u=z}}}})(vf);_f.exports=vf;var Wc=_f.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yc=we,be=Wc;function w(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var bf=new Set,Rn={};function Ft(e,t){rn(e,t),rn(e+"Capture",t)}function rn(e,t){for(Rn[e]=t,e=0;e<t.length;e++)bf.add(t[e])}var Ke=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),el=Object.prototype.hasOwnProperty,Gc=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Ya={},Ga={};function Kc(e){return el.call(Ga,e)?!0:el.call(Ya,e)?!1:Gc.test(e)?Ga[e]=!0:(Ya[e]=!0,!1)}function Xc(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function qc(e,t,n,r){if(t===null||typeof t>"u"||Xc(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function he(e,t,n,r,i,l,a){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=l,this.removeEmptyString=a}var ne={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){ne[e]=new he(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];ne[t]=new he(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){ne[e]=new he(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){ne[e]=new he(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){ne[e]=new he(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){ne[e]=new he(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){ne[e]=new he(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){ne[e]=new he(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){ne[e]=new he(e,5,!1,e.toLowerCase(),null,!1,!1)});var ql=/[\-:]([a-z])/g;function Jl(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(ql,Jl);ne[t]=new he(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(ql,Jl);ne[t]=new he(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(ql,Jl);ne[t]=new he(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){ne[e]=new he(e,1,!1,e.toLowerCase(),null,!1,!1)});ne.xlinkHref=new he("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){ne[e]=new he(e,1,!1,e.toLowerCase(),null,!0,!0)});function ea(e,t,n,r){var i=ne.hasOwnProperty(t)?ne[t]:null;(i!==null?i.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(qc(t,n,i,r)&&(n=null),r||i===null?Kc(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):i.mustUseProperty?e[i.propertyName]=n===null?i.type===3?!1:"":n:(t=i.attributeName,r=i.attributeNamespace,n===null?e.removeAttribute(t):(i=i.type,n=i===3||i===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var et=Yc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,sr=Symbol.for("react.element"),$t=Symbol.for("react.portal"),It=Symbol.for("react.fragment"),ta=Symbol.for("react.strict_mode"),tl=Symbol.for("react.profiler"),kf=Symbol.for("react.provider"),Sf=Symbol.for("react.context"),na=Symbol.for("react.forward_ref"),nl=Symbol.for("react.suspense"),rl=Symbol.for("react.suspense_list"),ra=Symbol.for("react.memo"),nt=Symbol.for("react.lazy"),Lf=Symbol.for("react.offscreen"),Ka=Symbol.iterator;function xn(e){return e===null||typeof e!="object"?null:(e=Ka&&e[Ka]||e["@@iterator"],typeof e=="function"?e:null)}var Z=Object.assign,Mi;function Ln(e){if(Mi===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Mi=t&&t[1]||""}return`
`+Mi+e}var Ti=!1;function Ni(e,t){if(!e||Ti)return"";Ti=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(c){var r=c}Reflect.construct(e,[],t)}else{try{t.call()}catch(c){r=c}e.call(t.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var i=c.stack.split(`
`),l=r.stack.split(`
`),a=i.length-1,o=l.length-1;1<=a&&0<=o&&i[a]!==l[o];)o--;for(;1<=a&&0<=o;a--,o--)if(i[a]!==l[o]){if(a!==1||o!==1)do if(a--,o--,0>o||i[a]!==l[o]){var f=`
`+i[a].replace(" at new "," at ");return e.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",e.displayName)),f}while(1<=a&&0<=o);break}}}finally{Ti=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Ln(e):""}function Jc(e){switch(e.tag){case 5:return Ln(e.type);case 16:return Ln("Lazy");case 13:return Ln("Suspense");case 19:return Ln("SuspenseList");case 0:case 2:case 15:return e=Ni(e.type,!1),e;case 11:return e=Ni(e.type.render,!1),e;case 1:return e=Ni(e.type,!0),e;default:return""}}function il(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case It:return"Fragment";case $t:return"Portal";case tl:return"Profiler";case ta:return"StrictMode";case nl:return"Suspense";case rl:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Sf:return(e.displayName||"Context")+".Consumer";case kf:return(e._context.displayName||"Context")+".Provider";case na:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ra:return t=e.displayName||null,t!==null?t:il(e.type)||"Memo";case nt:t=e._payload,e=e._init;try{return il(e(t))}catch{}}return null}function eh(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return il(t);case 8:return t===ta?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function mt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Cf(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function th(e){var t=Cf(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(a){r=""+a,l.call(this,a)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(a){r=""+a},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function cr(e){e._valueTracker||(e._valueTracker=th(e))}function Ef(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Cf(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Rr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ll(e,t){var n=t.checked;return Z({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Xa(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=mt(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Mf(e,t){t=t.checked,t!=null&&ea(e,"checked",t,!1)}function al(e,t){Mf(e,t);var n=mt(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?ol(e,t.type,n):t.hasOwnProperty("defaultValue")&&ol(e,t.type,mt(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function qa(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function ol(e,t,n){(t!=="number"||Rr(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Cn=Array.isArray;function Xt(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=""+mt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function fl(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(w(91));return Z({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Ja(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(w(92));if(Cn(n)){if(1<n.length)throw Error(w(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:mt(n)}}function Tf(e,t){var n=mt(t.value),r=mt(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function eo(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Nf(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function sl(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Nf(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var hr,zf=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,i){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,i)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(hr=hr||document.createElement("div"),hr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=hr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function $n(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Tn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},nh=["Webkit","ms","Moz","O"];Object.keys(Tn).forEach(function(e){nh.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Tn[t]=Tn[e]})});function Af(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Tn.hasOwnProperty(e)&&Tn[e]?(""+t).trim():t+"px"}function Of(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,i=Af(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,i):e[n]=i}}var rh=Z({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function cl(e,t){if(t){if(rh[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(w(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(w(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(w(61))}if(t.style!=null&&typeof t.style!="object")throw Error(w(62))}}function hl(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var dl=null;function ia(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ul=null,qt=null,Jt=null;function to(e){if(e=ir(e)){if(typeof ul!="function")throw Error(w(280));var t=e.stateNode;t&&(t=ui(t),ul(e.stateNode,e.type,t))}}function Pf(e){qt?Jt?Jt.push(e):Jt=[e]:qt=e}function jf(){if(qt){var e=qt,t=Jt;if(Jt=qt=null,to(e),t)for(e=0;e<t.length;e++)to(t[e])}}function Ff(e,t){return e(t)}function Bf(){}var zi=!1;function Rf(e,t,n){if(zi)return e(t,n);zi=!0;try{return Ff(e,t,n)}finally{zi=!1,(qt!==null||Jt!==null)&&(Bf(),jf())}}function In(e,t){var n=e.stateNode;if(n===null)return null;var r=ui(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(w(231,t,typeof n));return n}var gl=!1;if(Ke)try{var wn={};Object.defineProperty(wn,"passive",{get:function(){gl=!0}}),window.addEventListener("test",wn,wn),window.removeEventListener("test",wn,wn)}catch{gl=!1}function ih(e,t,n,r,i,l,a,o,f){var c=Array.prototype.slice.call(arguments,3);try{t.apply(n,c)}catch(m){this.onError(m)}}var Nn=!1,$r=null,Ir=!1,pl=null,lh={onError:function(e){Nn=!0,$r=e}};function ah(e,t,n,r,i,l,a,o,f){Nn=!1,$r=null,ih.apply(lh,arguments)}function oh(e,t,n,r,i,l,a,o,f){if(ah.apply(this,arguments),Nn){if(Nn){var c=$r;Nn=!1,$r=null}else throw Error(w(198));Ir||(Ir=!0,pl=c)}}function Bt(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function $f(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function no(e){if(Bt(e)!==e)throw Error(w(188))}function fh(e){var t=e.alternate;if(!t){if(t=Bt(e),t===null)throw Error(w(188));return t!==e?null:e}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var l=i.alternate;if(l===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===l.child){for(l=i.child;l;){if(l===n)return no(i),e;if(l===r)return no(i),t;l=l.sibling}throw Error(w(188))}if(n.return!==r.return)n=i,r=l;else{for(var a=!1,o=i.child;o;){if(o===n){a=!0,n=i,r=l;break}if(o===r){a=!0,r=i,n=l;break}o=o.sibling}if(!a){for(o=l.child;o;){if(o===n){a=!0,n=l,r=i;break}if(o===r){a=!0,r=l,n=i;break}o=o.sibling}if(!a)throw Error(w(189))}}if(n.alternate!==r)throw Error(w(190))}if(n.tag!==3)throw Error(w(188));return n.stateNode.current===n?e:t}function If(e){return e=fh(e),e!==null?Df(e):null}function Df(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Df(e);if(t!==null)return t;e=e.sibling}return null}var Zf=be.unstable_scheduleCallback,ro=be.unstable_cancelCallback,sh=be.unstable_shouldYield,ch=be.unstable_requestPaint,Q=be.unstable_now,hh=be.unstable_getCurrentPriorityLevel,la=be.unstable_ImmediatePriority,Uf=be.unstable_UserBlockingPriority,Dr=be.unstable_NormalPriority,dh=be.unstable_LowPriority,Hf=be.unstable_IdlePriority,si=null,Ue=null;function uh(e){if(Ue&&typeof Ue.onCommitFiberRoot=="function")try{Ue.onCommitFiberRoot(si,e,void 0,(e.current.flags&128)===128)}catch{}}var Be=Math.clz32?Math.clz32:mh,gh=Math.log,ph=Math.LN2;function mh(e){return e>>>=0,e===0?32:31-(gh(e)/ph|0)|0}var dr=64,ur=4194304;function En(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Zr(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,i=e.suspendedLanes,l=e.pingedLanes,a=n&268435455;if(a!==0){var o=a&~i;o!==0?r=En(o):(l&=a,l!==0&&(r=En(l)))}else a=n&~i,a!==0?r=En(a):l!==0&&(r=En(l));if(r===0)return 0;if(t!==0&&t!==r&&!(t&i)&&(i=r&-r,l=t&-t,i>=l||i===16&&(l&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Be(t),i=1<<n,r|=e[n],t&=~i;return r}function xh(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function wh(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,l=e.pendingLanes;0<l;){var a=31-Be(l),o=1<<a,f=i[a];f===-1?(!(o&n)||o&r)&&(i[a]=xh(o,t)):f<=t&&(e.expiredLanes|=o),l&=~o}}function ml(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Vf(){var e=dr;return dr<<=1,!(dr&4194240)&&(dr=64),e}function Ai(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function nr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Be(t),e[t]=n}function yh(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var i=31-Be(n),l=1<<i;t[i]=0,r[i]=-1,e[i]=-1,n&=~l}}function aa(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Be(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}var j=0;function Qf(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Wf,oa,Yf,Gf,Kf,xl=!1,gr=[],ft=null,st=null,ct=null,Dn=new Map,Zn=new Map,it=[],_h="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function io(e,t){switch(e){case"focusin":case"focusout":ft=null;break;case"dragenter":case"dragleave":st=null;break;case"mouseover":case"mouseout":ct=null;break;case"pointerover":case"pointerout":Dn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Zn.delete(t.pointerId)}}function yn(e,t,n,r,i,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:l,targetContainers:[i]},t!==null&&(t=ir(t),t!==null&&oa(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function vh(e,t,n,r,i){switch(t){case"focusin":return ft=yn(ft,e,t,n,r,i),!0;case"dragenter":return st=yn(st,e,t,n,r,i),!0;case"mouseover":return ct=yn(ct,e,t,n,r,i),!0;case"pointerover":var l=i.pointerId;return Dn.set(l,yn(Dn.get(l)||null,e,t,n,r,i)),!0;case"gotpointercapture":return l=i.pointerId,Zn.set(l,yn(Zn.get(l)||null,e,t,n,r,i)),!0}return!1}function Xf(e){var t=Ct(e.target);if(t!==null){var n=Bt(t);if(n!==null){if(t=n.tag,t===13){if(t=$f(n),t!==null){e.blockedOn=t,Kf(e.priority,function(){Yf(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Mr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=wl(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);dl=r,n.target.dispatchEvent(r),dl=null}else return t=ir(n),t!==null&&oa(t),e.blockedOn=n,!1;t.shift()}return!0}function lo(e,t,n){Mr(e)&&n.delete(t)}function bh(){xl=!1,ft!==null&&Mr(ft)&&(ft=null),st!==null&&Mr(st)&&(st=null),ct!==null&&Mr(ct)&&(ct=null),Dn.forEach(lo),Zn.forEach(lo)}function _n(e,t){e.blockedOn===t&&(e.blockedOn=null,xl||(xl=!0,be.unstable_scheduleCallback(be.unstable_NormalPriority,bh)))}function Un(e){function t(i){return _n(i,e)}if(0<gr.length){_n(gr[0],e);for(var n=1;n<gr.length;n++){var r=gr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(ft!==null&&_n(ft,e),st!==null&&_n(st,e),ct!==null&&_n(ct,e),Dn.forEach(t),Zn.forEach(t),n=0;n<it.length;n++)r=it[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<it.length&&(n=it[0],n.blockedOn===null);)Xf(n),n.blockedOn===null&&it.shift()}var en=et.ReactCurrentBatchConfig,Ur=!0;function kh(e,t,n,r){var i=j,l=en.transition;en.transition=null;try{j=1,fa(e,t,n,r)}finally{j=i,en.transition=l}}function Sh(e,t,n,r){var i=j,l=en.transition;en.transition=null;try{j=4,fa(e,t,n,r)}finally{j=i,en.transition=l}}function fa(e,t,n,r){if(Ur){var i=wl(e,t,n,r);if(i===null)Zi(e,t,r,Hr,n),io(e,r);else if(vh(i,e,t,n,r))r.stopPropagation();else if(io(e,r),t&4&&-1<_h.indexOf(e)){for(;i!==null;){var l=ir(i);if(l!==null&&Wf(l),l=wl(e,t,n,r),l===null&&Zi(e,t,r,Hr,n),l===i)break;i=l}i!==null&&r.stopPropagation()}else Zi(e,t,r,null,n)}}var Hr=null;function wl(e,t,n,r){if(Hr=null,e=ia(r),e=Ct(e),e!==null)if(t=Bt(e),t===null)e=null;else if(n=t.tag,n===13){if(e=$f(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Hr=e,null}function qf(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(hh()){case la:return 1;case Uf:return 4;case Dr:case dh:return 16;case Hf:return 536870912;default:return 16}default:return 16}}var at=null,sa=null,Tr=null;function Jf(){if(Tr)return Tr;var e,t=sa,n=t.length,r,i="value"in at?at.value:at.textContent,l=i.length;for(e=0;e<n&&t[e]===i[e];e++);var a=n-e;for(r=1;r<=a&&t[n-r]===i[l-r];r++);return Tr=i.slice(e,1<r?1-r:void 0)}function Nr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function pr(){return!0}function ao(){return!1}function Se(e){function t(n,r,i,l,a){this._reactName=n,this._targetInst=i,this.type=r,this.nativeEvent=l,this.target=a,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(l):l[o]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?pr:ao,this.isPropagationStopped=ao,this}return Z(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=pr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=pr)},persist:function(){},isPersistent:pr}),t}var un={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ca=Se(un),rr=Z({},un,{view:0,detail:0}),Lh=Se(rr),Oi,Pi,vn,ci=Z({},rr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ha,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==vn&&(vn&&e.type==="mousemove"?(Oi=e.screenX-vn.screenX,Pi=e.screenY-vn.screenY):Pi=Oi=0,vn=e),Oi)},movementY:function(e){return"movementY"in e?e.movementY:Pi}}),oo=Se(ci),Ch=Z({},ci,{dataTransfer:0}),Eh=Se(Ch),Mh=Z({},rr,{relatedTarget:0}),ji=Se(Mh),Th=Z({},un,{animationName:0,elapsedTime:0,pseudoElement:0}),Nh=Se(Th),zh=Z({},un,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Ah=Se(zh),Oh=Z({},un,{data:0}),fo=Se(Oh),Ph={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},jh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Fh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Bh(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Fh[e])?!!t[e]:!1}function ha(){return Bh}var Rh=Z({},rr,{key:function(e){if(e.key){var t=Ph[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Nr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?jh[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ha,charCode:function(e){return e.type==="keypress"?Nr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Nr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),$h=Se(Rh),Ih=Z({},ci,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),so=Se(Ih),Dh=Z({},rr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ha}),Zh=Se(Dh),Uh=Z({},un,{propertyName:0,elapsedTime:0,pseudoElement:0}),Hh=Se(Uh),Vh=Z({},ci,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Qh=Se(Vh),Wh=[9,13,27,32],da=Ke&&"CompositionEvent"in window,zn=null;Ke&&"documentMode"in document&&(zn=document.documentMode);var Yh=Ke&&"TextEvent"in window&&!zn,es=Ke&&(!da||zn&&8<zn&&11>=zn),co=" ",ho=!1;function ts(e,t){switch(e){case"keyup":return Wh.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ns(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Dt=!1;function Gh(e,t){switch(e){case"compositionend":return ns(t);case"keypress":return t.which!==32?null:(ho=!0,co);case"textInput":return e=t.data,e===co&&ho?null:e;default:return null}}function Kh(e,t){if(Dt)return e==="compositionend"||!da&&ts(e,t)?(e=Jf(),Tr=sa=at=null,Dt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return es&&t.locale!=="ko"?null:t.data;default:return null}}var Xh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function uo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Xh[e.type]:t==="textarea"}function rs(e,t,n,r){Pf(r),t=Vr(t,"onChange"),0<t.length&&(n=new ca("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var An=null,Hn=null;function qh(e){gs(e,0)}function hi(e){var t=Ht(e);if(Ef(t))return e}function Jh(e,t){if(e==="change")return t}var is=!1;if(Ke){var Fi;if(Ke){var Bi="oninput"in document;if(!Bi){var go=document.createElement("div");go.setAttribute("oninput","return;"),Bi=typeof go.oninput=="function"}Fi=Bi}else Fi=!1;is=Fi&&(!document.documentMode||9<document.documentMode)}function po(){An&&(An.detachEvent("onpropertychange",ls),Hn=An=null)}function ls(e){if(e.propertyName==="value"&&hi(Hn)){var t=[];rs(t,Hn,e,ia(e)),Rf(qh,t)}}function e2(e,t,n){e==="focusin"?(po(),An=t,Hn=n,An.attachEvent("onpropertychange",ls)):e==="focusout"&&po()}function t2(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return hi(Hn)}function n2(e,t){if(e==="click")return hi(t)}function r2(e,t){if(e==="input"||e==="change")return hi(t)}function i2(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var $e=typeof Object.is=="function"?Object.is:i2;function Vn(e,t){if($e(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!el.call(t,i)||!$e(e[i],t[i]))return!1}return!0}function mo(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function xo(e,t){var n=mo(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=mo(n)}}function as(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?as(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function os(){for(var e=window,t=Rr();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Rr(e.document)}return t}function ua(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function l2(e){var t=os(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&as(n.ownerDocument.documentElement,n)){if(r!==null&&ua(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var i=n.textContent.length,l=Math.min(r.start,i);r=r.end===void 0?l:Math.min(r.end,i),!e.extend&&l>r&&(i=r,r=l,l=i),i=xo(n,l);var a=xo(n,r);i&&a&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==a.node||e.focusOffset!==a.offset)&&(t=t.createRange(),t.setStart(i.node,i.offset),e.removeAllRanges(),l>r?(e.addRange(t),e.extend(a.node,a.offset)):(t.setEnd(a.node,a.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var a2=Ke&&"documentMode"in document&&11>=document.documentMode,Zt=null,yl=null,On=null,_l=!1;function wo(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;_l||Zt==null||Zt!==Rr(r)||(r=Zt,"selectionStart"in r&&ua(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),On&&Vn(On,r)||(On=r,r=Vr(yl,"onSelect"),0<r.length&&(t=new ca("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Zt)))}function mr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Ut={animationend:mr("Animation","AnimationEnd"),animationiteration:mr("Animation","AnimationIteration"),animationstart:mr("Animation","AnimationStart"),transitionend:mr("Transition","TransitionEnd")},Ri={},fs={};Ke&&(fs=document.createElement("div").style,"AnimationEvent"in window||(delete Ut.animationend.animation,delete Ut.animationiteration.animation,delete Ut.animationstart.animation),"TransitionEvent"in window||delete Ut.transitionend.transition);function di(e){if(Ri[e])return Ri[e];if(!Ut[e])return e;var t=Ut[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in fs)return Ri[e]=t[n];return e}var ss=di("animationend"),cs=di("animationiteration"),hs=di("animationstart"),ds=di("transitionend"),us=new Map,yo="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function wt(e,t){us.set(e,t),Ft(t,[e])}for(var $i=0;$i<yo.length;$i++){var Ii=yo[$i],o2=Ii.toLowerCase(),f2=Ii[0].toUpperCase()+Ii.slice(1);wt(o2,"on"+f2)}wt(ss,"onAnimationEnd");wt(cs,"onAnimationIteration");wt(hs,"onAnimationStart");wt("dblclick","onDoubleClick");wt("focusin","onFocus");wt("focusout","onBlur");wt(ds,"onTransitionEnd");rn("onMouseEnter",["mouseout","mouseover"]);rn("onMouseLeave",["mouseout","mouseover"]);rn("onPointerEnter",["pointerout","pointerover"]);rn("onPointerLeave",["pointerout","pointerover"]);Ft("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ft("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ft("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ft("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ft("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ft("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Mn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),s2=new Set("cancel close invalid load scroll toggle".split(" ").concat(Mn));function _o(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,oh(r,t,void 0,e),e.currentTarget=null}function gs(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var l=void 0;if(t)for(var a=r.length-1;0<=a;a--){var o=r[a],f=o.instance,c=o.currentTarget;if(o=o.listener,f!==l&&i.isPropagationStopped())break e;_o(i,o,c),l=f}else for(a=0;a<r.length;a++){if(o=r[a],f=o.instance,c=o.currentTarget,o=o.listener,f!==l&&i.isPropagationStopped())break e;_o(i,o,c),l=f}}}if(Ir)throw e=pl,Ir=!1,pl=null,e}function B(e,t){var n=t[Ll];n===void 0&&(n=t[Ll]=new Set);var r=e+"__bubble";n.has(r)||(ps(t,e,2,!1),n.add(r))}function Di(e,t,n){var r=0;t&&(r|=4),ps(n,e,r,t)}var xr="_reactListening"+Math.random().toString(36).slice(2);function Qn(e){if(!e[xr]){e[xr]=!0,bf.forEach(function(n){n!=="selectionchange"&&(s2.has(n)||Di(n,!1,e),Di(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xr]||(t[xr]=!0,Di("selectionchange",!1,t))}}function ps(e,t,n,r){switch(qf(t)){case 1:var i=kh;break;case 4:i=Sh;break;default:i=fa}n=i.bind(null,t,n,e),i=void 0,!gl||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),r?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function Zi(e,t,n,r,i){var l=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var a=r.tag;if(a===3||a===4){var o=r.stateNode.containerInfo;if(o===i||o.nodeType===8&&o.parentNode===i)break;if(a===4)for(a=r.return;a!==null;){var f=a.tag;if((f===3||f===4)&&(f=a.stateNode.containerInfo,f===i||f.nodeType===8&&f.parentNode===i))return;a=a.return}for(;o!==null;){if(a=Ct(o),a===null)return;if(f=a.tag,f===5||f===6){r=l=a;continue e}o=o.parentNode}}r=r.return}Rf(function(){var c=l,m=ia(n),g=[];e:{var u=us.get(e);if(u!==void 0){var y=ca,p=e;switch(e){case"keypress":if(Nr(n)===0)break e;case"keydown":case"keyup":y=$h;break;case"focusin":p="focus",y=ji;break;case"focusout":p="blur",y=ji;break;case"beforeblur":case"afterblur":y=ji;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=oo;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=Eh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=Zh;break;case ss:case cs:case hs:y=Nh;break;case ds:y=Hh;break;case"scroll":y=Lh;break;case"wheel":y=Qh;break;case"copy":case"cut":case"paste":y=Ah;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=so}var _=(t&4)!==0,N=!_&&e==="scroll",h=_?u!==null?u+"Capture":null:u;_=[];for(var s=c,d;s!==null;){d=s;var x=d.stateNode;if(d.tag===5&&x!==null&&(d=x,h!==null&&(x=In(s,h),x!=null&&_.push(Wn(s,x,d)))),N)break;s=s.return}0<_.length&&(u=new y(u,p,null,n,m),g.push({event:u,listeners:_}))}}if(!(t&7)){e:{if(u=e==="mouseover"||e==="pointerover",y=e==="mouseout"||e==="pointerout",u&&n!==dl&&(p=n.relatedTarget||n.fromElement)&&(Ct(p)||p[Xe]))break e;if((y||u)&&(u=m.window===m?m:(u=m.ownerDocument)?u.defaultView||u.parentWindow:window,y?(p=n.relatedTarget||n.toElement,y=c,p=p?Ct(p):null,p!==null&&(N=Bt(p),p!==N||p.tag!==5&&p.tag!==6)&&(p=null)):(y=null,p=c),y!==p)){if(_=oo,x="onMouseLeave",h="onMouseEnter",s="mouse",(e==="pointerout"||e==="pointerover")&&(_=so,x="onPointerLeave",h="onPointerEnter",s="pointer"),N=y==null?u:Ht(y),d=p==null?u:Ht(p),u=new _(x,s+"leave",y,n,m),u.target=N,u.relatedTarget=d,x=null,Ct(m)===c&&(_=new _(h,s+"enter",p,n,m),_.target=d,_.relatedTarget=N,x=_),N=x,y&&p)t:{for(_=y,h=p,s=0,d=_;d;d=Rt(d))s++;for(d=0,x=h;x;x=Rt(x))d++;for(;0<s-d;)_=Rt(_),s--;for(;0<d-s;)h=Rt(h),d--;for(;s--;){if(_===h||h!==null&&_===h.alternate)break t;_=Rt(_),h=Rt(h)}_=null}else _=null;y!==null&&vo(g,u,y,_,!1),p!==null&&N!==null&&vo(g,N,p,_,!0)}}e:{if(u=c?Ht(c):window,y=u.nodeName&&u.nodeName.toLowerCase(),y==="select"||y==="input"&&u.type==="file")var b=Jh;else if(uo(u))if(is)b=r2;else{b=t2;var L=e2}else(y=u.nodeName)&&y.toLowerCase()==="input"&&(u.type==="checkbox"||u.type==="radio")&&(b=n2);if(b&&(b=b(e,c))){rs(g,b,n,m);break e}L&&L(e,u,c),e==="focusout"&&(L=u._wrapperState)&&L.controlled&&u.type==="number"&&ol(u,"number",u.value)}switch(L=c?Ht(c):window,e){case"focusin":(uo(L)||L.contentEditable==="true")&&(Zt=L,yl=c,On=null);break;case"focusout":On=yl=Zt=null;break;case"mousedown":_l=!0;break;case"contextmenu":case"mouseup":case"dragend":_l=!1,wo(g,n,m);break;case"selectionchange":if(a2)break;case"keydown":case"keyup":wo(g,n,m)}var C;if(da)e:{switch(e){case"compositionstart":var E="onCompositionStart";break e;case"compositionend":E="onCompositionEnd";break e;case"compositionupdate":E="onCompositionUpdate";break e}E=void 0}else Dt?ts(e,n)&&(E="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(E="onCompositionStart");E&&(es&&n.locale!=="ko"&&(Dt||E!=="onCompositionStart"?E==="onCompositionEnd"&&Dt&&(C=Jf()):(at=m,sa="value"in at?at.value:at.textContent,Dt=!0)),L=Vr(c,E),0<L.length&&(E=new fo(E,e,null,n,m),g.push({event:E,listeners:L}),C?E.data=C:(C=ns(n),C!==null&&(E.data=C)))),(C=Yh?Gh(e,n):Kh(e,n))&&(c=Vr(c,"onBeforeInput"),0<c.length&&(m=new fo("onBeforeInput","beforeinput",null,n,m),g.push({event:m,listeners:c}),m.data=C))}gs(g,t)})}function Wn(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Vr(e,t){for(var n=t+"Capture",r=[];e!==null;){var i=e,l=i.stateNode;i.tag===5&&l!==null&&(i=l,l=In(e,n),l!=null&&r.unshift(Wn(e,l,i)),l=In(e,t),l!=null&&r.push(Wn(e,l,i))),e=e.return}return r}function Rt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function vo(e,t,n,r,i){for(var l=t._reactName,a=[];n!==null&&n!==r;){var o=n,f=o.alternate,c=o.stateNode;if(f!==null&&f===r)break;o.tag===5&&c!==null&&(o=c,i?(f=In(n,l),f!=null&&a.unshift(Wn(n,f,o))):i||(f=In(n,l),f!=null&&a.push(Wn(n,f,o)))),n=n.return}a.length!==0&&e.push({event:t,listeners:a})}var c2=/\r\n?/g,h2=/\u0000|\uFFFD/g;function bo(e){return(typeof e=="string"?e:""+e).replace(c2,`
`).replace(h2,"")}function wr(e,t,n){if(t=bo(t),bo(e)!==t&&n)throw Error(w(425))}function Qr(){}var vl=null,bl=null;function kl(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Sl=typeof setTimeout=="function"?setTimeout:void 0,d2=typeof clearTimeout=="function"?clearTimeout:void 0,ko=typeof Promise=="function"?Promise:void 0,u2=typeof queueMicrotask=="function"?queueMicrotask:typeof ko<"u"?function(e){return ko.resolve(null).then(e).catch(g2)}:Sl;function g2(e){setTimeout(function(){throw e})}function Ui(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(r===0){e.removeChild(i),Un(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=i}while(n);Un(t)}function ht(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function So(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var gn=Math.random().toString(36).slice(2),Ze="__reactFiber$"+gn,Yn="__reactProps$"+gn,Xe="__reactContainer$"+gn,Ll="__reactEvents$"+gn,p2="__reactListeners$"+gn,m2="__reactHandles$"+gn;function Ct(e){var t=e[Ze];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Xe]||n[Ze]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=So(e);e!==null;){if(n=e[Ze])return n;e=So(e)}return t}e=n,n=e.parentNode}return null}function ir(e){return e=e[Ze]||e[Xe],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Ht(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(w(33))}function ui(e){return e[Yn]||null}var Cl=[],Vt=-1;function yt(e){return{current:e}}function R(e){0>Vt||(e.current=Cl[Vt],Cl[Vt]=null,Vt--)}function F(e,t){Vt++,Cl[Vt]=e.current,e.current=t}var xt={},oe=yt(xt),ge=yt(!1),zt=xt;function ln(e,t){var n=e.type.contextTypes;if(!n)return xt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var i={},l;for(l in n)i[l]=t[l];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function pe(e){return e=e.childContextTypes,e!=null}function Wr(){R(ge),R(oe)}function Lo(e,t,n){if(oe.current!==xt)throw Error(w(168));F(oe,t),F(ge,n)}function ms(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var i in r)if(!(i in t))throw Error(w(108,eh(e)||"Unknown",i));return Z({},n,r)}function Yr(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||xt,zt=oe.current,F(oe,e),F(ge,ge.current),!0}function Co(e,t,n){var r=e.stateNode;if(!r)throw Error(w(169));n?(e=ms(e,t,zt),r.__reactInternalMemoizedMergedChildContext=e,R(ge),R(oe),F(oe,e)):R(ge),F(ge,n)}var Qe=null,gi=!1,Hi=!1;function xs(e){Qe===null?Qe=[e]:Qe.push(e)}function x2(e){gi=!0,xs(e)}function _t(){if(!Hi&&Qe!==null){Hi=!0;var e=0,t=j;try{var n=Qe;for(j=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Qe=null,gi=!1}catch(i){throw Qe!==null&&(Qe=Qe.slice(e+1)),Zf(la,_t),i}finally{j=t,Hi=!1}}return null}var Qt=[],Wt=0,Gr=null,Kr=0,Le=[],Ce=0,At=null,We=1,Ye="";function St(e,t){Qt[Wt++]=Kr,Qt[Wt++]=Gr,Gr=e,Kr=t}function ws(e,t,n){Le[Ce++]=We,Le[Ce++]=Ye,Le[Ce++]=At,At=e;var r=We;e=Ye;var i=32-Be(r)-1;r&=~(1<<i),n+=1;var l=32-Be(t)+i;if(30<l){var a=i-i%5;l=(r&(1<<a)-1).toString(32),r>>=a,i-=a,We=1<<32-Be(t)+i|n<<i|r,Ye=l+e}else We=1<<l|n<<i|r,Ye=e}function ga(e){e.return!==null&&(St(e,1),ws(e,1,0))}function pa(e){for(;e===Gr;)Gr=Qt[--Wt],Qt[Wt]=null,Kr=Qt[--Wt],Qt[Wt]=null;for(;e===At;)At=Le[--Ce],Le[Ce]=null,Ye=Le[--Ce],Le[Ce]=null,We=Le[--Ce],Le[Ce]=null}var ve=null,_e=null,$=!1,Fe=null;function ys(e,t){var n=Ee(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Eo(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,ve=e,_e=ht(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,ve=e,_e=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=At!==null?{id:We,overflow:Ye}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Ee(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,ve=e,_e=null,!0):!1;default:return!1}}function El(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ml(e){if($){var t=_e;if(t){var n=t;if(!Eo(e,t)){if(El(e))throw Error(w(418));t=ht(n.nextSibling);var r=ve;t&&Eo(e,t)?ys(r,n):(e.flags=e.flags&-4097|2,$=!1,ve=e)}}else{if(El(e))throw Error(w(418));e.flags=e.flags&-4097|2,$=!1,ve=e}}}function Mo(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;ve=e}function yr(e){if(e!==ve)return!1;if(!$)return Mo(e),$=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!kl(e.type,e.memoizedProps)),t&&(t=_e)){if(El(e))throw _s(),Error(w(418));for(;t;)ys(e,t),t=ht(t.nextSibling)}if(Mo(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(w(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){_e=ht(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}_e=null}}else _e=ve?ht(e.stateNode.nextSibling):null;return!0}function _s(){for(var e=_e;e;)e=ht(e.nextSibling)}function an(){_e=ve=null,$=!1}function ma(e){Fe===null?Fe=[e]:Fe.push(e)}var w2=et.ReactCurrentBatchConfig;function bn(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(w(309));var r=n.stateNode}if(!r)throw Error(w(147,e));var i=r,l=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===l?t.ref:(t=function(a){var o=i.refs;a===null?delete o[l]:o[l]=a},t._stringRef=l,t)}if(typeof e!="string")throw Error(w(284));if(!n._owner)throw Error(w(290,e))}return e}function _r(e,t){throw e=Object.prototype.toString.call(t),Error(w(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function To(e){var t=e._init;return t(e._payload)}function vs(e){function t(h,s){if(e){var d=h.deletions;d===null?(h.deletions=[s],h.flags|=16):d.push(s)}}function n(h,s){if(!e)return null;for(;s!==null;)t(h,s),s=s.sibling;return null}function r(h,s){for(h=new Map;s!==null;)s.key!==null?h.set(s.key,s):h.set(s.index,s),s=s.sibling;return h}function i(h,s){return h=pt(h,s),h.index=0,h.sibling=null,h}function l(h,s,d){return h.index=d,e?(d=h.alternate,d!==null?(d=d.index,d<s?(h.flags|=2,s):d):(h.flags|=2,s)):(h.flags|=1048576,s)}function a(h){return e&&h.alternate===null&&(h.flags|=2),h}function o(h,s,d,x){return s===null||s.tag!==6?(s=Xi(d,h.mode,x),s.return=h,s):(s=i(s,d),s.return=h,s)}function f(h,s,d,x){var b=d.type;return b===It?m(h,s,d.props.children,x,d.key):s!==null&&(s.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===nt&&To(b)===s.type)?(x=i(s,d.props),x.ref=bn(h,s,d),x.return=h,x):(x=Br(d.type,d.key,d.props,null,h.mode,x),x.ref=bn(h,s,d),x.return=h,x)}function c(h,s,d,x){return s===null||s.tag!==4||s.stateNode.containerInfo!==d.containerInfo||s.stateNode.implementation!==d.implementation?(s=qi(d,h.mode,x),s.return=h,s):(s=i(s,d.children||[]),s.return=h,s)}function m(h,s,d,x,b){return s===null||s.tag!==7?(s=Nt(d,h.mode,x,b),s.return=h,s):(s=i(s,d),s.return=h,s)}function g(h,s,d){if(typeof s=="string"&&s!==""||typeof s=="number")return s=Xi(""+s,h.mode,d),s.return=h,s;if(typeof s=="object"&&s!==null){switch(s.$$typeof){case sr:return d=Br(s.type,s.key,s.props,null,h.mode,d),d.ref=bn(h,null,s),d.return=h,d;case $t:return s=qi(s,h.mode,d),s.return=h,s;case nt:var x=s._init;return g(h,x(s._payload),d)}if(Cn(s)||xn(s))return s=Nt(s,h.mode,d,null),s.return=h,s;_r(h,s)}return null}function u(h,s,d,x){var b=s!==null?s.key:null;if(typeof d=="string"&&d!==""||typeof d=="number")return b!==null?null:o(h,s,""+d,x);if(typeof d=="object"&&d!==null){switch(d.$$typeof){case sr:return d.key===b?f(h,s,d,x):null;case $t:return d.key===b?c(h,s,d,x):null;case nt:return b=d._init,u(h,s,b(d._payload),x)}if(Cn(d)||xn(d))return b!==null?null:m(h,s,d,x,null);_r(h,d)}return null}function y(h,s,d,x,b){if(typeof x=="string"&&x!==""||typeof x=="number")return h=h.get(d)||null,o(s,h,""+x,b);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case sr:return h=h.get(x.key===null?d:x.key)||null,f(s,h,x,b);case $t:return h=h.get(x.key===null?d:x.key)||null,c(s,h,x,b);case nt:var L=x._init;return y(h,s,d,L(x._payload),b)}if(Cn(x)||xn(x))return h=h.get(d)||null,m(s,h,x,b,null);_r(s,x)}return null}function p(h,s,d,x){for(var b=null,L=null,C=s,E=s=0,H=null;C!==null&&E<d.length;E++){C.index>E?(H=C,C=null):H=C.sibling;var O=u(h,C,d[E],x);if(O===null){C===null&&(C=H);break}e&&C&&O.alternate===null&&t(h,C),s=l(O,s,E),L===null?b=O:L.sibling=O,L=O,C=H}if(E===d.length)return n(h,C),$&&St(h,E),b;if(C===null){for(;E<d.length;E++)C=g(h,d[E],x),C!==null&&(s=l(C,s,E),L===null?b=C:L.sibling=C,L=C);return $&&St(h,E),b}for(C=r(h,C);E<d.length;E++)H=y(C,h,E,d[E],x),H!==null&&(e&&H.alternate!==null&&C.delete(H.key===null?E:H.key),s=l(H,s,E),L===null?b=H:L.sibling=H,L=H);return e&&C.forEach(function(ze){return t(h,ze)}),$&&St(h,E),b}function _(h,s,d,x){var b=xn(d);if(typeof b!="function")throw Error(w(150));if(d=b.call(d),d==null)throw Error(w(151));for(var L=b=null,C=s,E=s=0,H=null,O=d.next();C!==null&&!O.done;E++,O=d.next()){C.index>E?(H=C,C=null):H=C.sibling;var ze=u(h,C,O.value,x);if(ze===null){C===null&&(C=H);break}e&&C&&ze.alternate===null&&t(h,C),s=l(ze,s,E),L===null?b=ze:L.sibling=ze,L=ze,C=H}if(O.done)return n(h,C),$&&St(h,E),b;if(C===null){for(;!O.done;E++,O=d.next())O=g(h,O.value,x),O!==null&&(s=l(O,s,E),L===null?b=O:L.sibling=O,L=O);return $&&St(h,E),b}for(C=r(h,C);!O.done;E++,O=d.next())O=y(C,h,E,O.value,x),O!==null&&(e&&O.alternate!==null&&C.delete(O.key===null?E:O.key),s=l(O,s,E),L===null?b=O:L.sibling=O,L=O);return e&&C.forEach(function(pn){return t(h,pn)}),$&&St(h,E),b}function N(h,s,d,x){if(typeof d=="object"&&d!==null&&d.type===It&&d.key===null&&(d=d.props.children),typeof d=="object"&&d!==null){switch(d.$$typeof){case sr:e:{for(var b=d.key,L=s;L!==null;){if(L.key===b){if(b=d.type,b===It){if(L.tag===7){n(h,L.sibling),s=i(L,d.props.children),s.return=h,h=s;break e}}else if(L.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===nt&&To(b)===L.type){n(h,L.sibling),s=i(L,d.props),s.ref=bn(h,L,d),s.return=h,h=s;break e}n(h,L);break}else t(h,L);L=L.sibling}d.type===It?(s=Nt(d.props.children,h.mode,x,d.key),s.return=h,h=s):(x=Br(d.type,d.key,d.props,null,h.mode,x),x.ref=bn(h,s,d),x.return=h,h=x)}return a(h);case $t:e:{for(L=d.key;s!==null;){if(s.key===L)if(s.tag===4&&s.stateNode.containerInfo===d.containerInfo&&s.stateNode.implementation===d.implementation){n(h,s.sibling),s=i(s,d.children||[]),s.return=h,h=s;break e}else{n(h,s);break}else t(h,s);s=s.sibling}s=qi(d,h.mode,x),s.return=h,h=s}return a(h);case nt:return L=d._init,N(h,s,L(d._payload),x)}if(Cn(d))return p(h,s,d,x);if(xn(d))return _(h,s,d,x);_r(h,d)}return typeof d=="string"&&d!==""||typeof d=="number"?(d=""+d,s!==null&&s.tag===6?(n(h,s.sibling),s=i(s,d),s.return=h,h=s):(n(h,s),s=Xi(d,h.mode,x),s.return=h,h=s),a(h)):n(h,s)}return N}var on=vs(!0),bs=vs(!1),Xr=yt(null),qr=null,Yt=null,xa=null;function wa(){xa=Yt=qr=null}function ya(e){var t=Xr.current;R(Xr),e._currentValue=t}function Tl(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function tn(e,t){qr=e,xa=Yt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(ue=!0),e.firstContext=null)}function Te(e){var t=e._currentValue;if(xa!==e)if(e={context:e,memoizedValue:t,next:null},Yt===null){if(qr===null)throw Error(w(308));Yt=e,qr.dependencies={lanes:0,firstContext:e}}else Yt=Yt.next=e;return t}var Et=null;function _a(e){Et===null?Et=[e]:Et.push(e)}function ks(e,t,n,r){var i=t.interleaved;return i===null?(n.next=n,_a(t)):(n.next=i.next,i.next=n),t.interleaved=n,qe(e,r)}function qe(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var rt=!1;function va(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ss(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Ge(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function dt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,P&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,qe(e,n)}return i=r.interleaved,i===null?(t.next=t,_a(r)):(t.next=i.next,i.next=t),r.interleaved=t,qe(e,n)}function zr(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,aa(e,n)}}function No(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,l=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};l===null?i=l=a:l=l.next=a,n=n.next}while(n!==null);l===null?i=l=t:l=l.next=t}else i=l=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:l,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Jr(e,t,n,r){var i=e.updateQueue;rt=!1;var l=i.firstBaseUpdate,a=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var f=o,c=f.next;f.next=null,a===null?l=c:a.next=c,a=f;var m=e.alternate;m!==null&&(m=m.updateQueue,o=m.lastBaseUpdate,o!==a&&(o===null?m.firstBaseUpdate=c:o.next=c,m.lastBaseUpdate=f))}if(l!==null){var g=i.baseState;a=0,m=c=f=null,o=l;do{var u=o.lane,y=o.eventTime;if((r&u)===u){m!==null&&(m=m.next={eventTime:y,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var p=e,_=o;switch(u=t,y=n,_.tag){case 1:if(p=_.payload,typeof p=="function"){g=p.call(y,g,u);break e}g=p;break e;case 3:p.flags=p.flags&-65537|128;case 0:if(p=_.payload,u=typeof p=="function"?p.call(y,g,u):p,u==null)break e;g=Z({},g,u);break e;case 2:rt=!0}}o.callback!==null&&o.lane!==0&&(e.flags|=64,u=i.effects,u===null?i.effects=[o]:u.push(o))}else y={eventTime:y,lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},m===null?(c=m=y,f=g):m=m.next=y,a|=u;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;u=o,o=u.next,u.next=null,i.lastBaseUpdate=u,i.shared.pending=null}}while(!0);if(m===null&&(f=g),i.baseState=f,i.firstBaseUpdate=c,i.lastBaseUpdate=m,t=i.shared.interleaved,t!==null){i=t;do a|=i.lane,i=i.next;while(i!==t)}else l===null&&(i.shared.lanes=0);Pt|=a,e.lanes=a,e.memoizedState=g}}function zo(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],i=r.callback;if(i!==null){if(r.callback=null,r=n,typeof i!="function")throw Error(w(191,i));i.call(r)}}}var lr={},He=yt(lr),Gn=yt(lr),Kn=yt(lr);function Mt(e){if(e===lr)throw Error(w(174));return e}function ba(e,t){switch(F(Kn,t),F(Gn,e),F(He,lr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:sl(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=sl(t,e)}R(He),F(He,t)}function fn(){R(He),R(Gn),R(Kn)}function Ls(e){Mt(Kn.current);var t=Mt(He.current),n=sl(t,e.type);t!==n&&(F(Gn,e),F(He,n))}function ka(e){Gn.current===e&&(R(He),R(Gn))}var I=yt(0);function ei(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Vi=[];function Sa(){for(var e=0;e<Vi.length;e++)Vi[e]._workInProgressVersionPrimary=null;Vi.length=0}var Ar=et.ReactCurrentDispatcher,Qi=et.ReactCurrentBatchConfig,Ot=0,D=null,Y=null,q=null,ti=!1,Pn=!1,Xn=0,y2=0;function re(){throw Error(w(321))}function La(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!$e(e[n],t[n]))return!1;return!0}function Ca(e,t,n,r,i,l){if(Ot=l,D=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ar.current=e===null||e.memoizedState===null?k2:S2,e=n(r,i),Pn){l=0;do{if(Pn=!1,Xn=0,25<=l)throw Error(w(301));l+=1,q=Y=null,t.updateQueue=null,Ar.current=L2,e=n(r,i)}while(Pn)}if(Ar.current=ni,t=Y!==null&&Y.next!==null,Ot=0,q=Y=D=null,ti=!1,t)throw Error(w(300));return e}function Ea(){var e=Xn!==0;return Xn=0,e}function De(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return q===null?D.memoizedState=q=e:q=q.next=e,q}function Ne(){if(Y===null){var e=D.alternate;e=e!==null?e.memoizedState:null}else e=Y.next;var t=q===null?D.memoizedState:q.next;if(t!==null)q=t,Y=e;else{if(e===null)throw Error(w(310));Y=e,e={memoizedState:Y.memoizedState,baseState:Y.baseState,baseQueue:Y.baseQueue,queue:Y.queue,next:null},q===null?D.memoizedState=q=e:q=q.next=e}return q}function qn(e,t){return typeof t=="function"?t(e):t}function Wi(e){var t=Ne(),n=t.queue;if(n===null)throw Error(w(311));n.lastRenderedReducer=e;var r=Y,i=r.baseQueue,l=n.pending;if(l!==null){if(i!==null){var a=i.next;i.next=l.next,l.next=a}r.baseQueue=i=l,n.pending=null}if(i!==null){l=i.next,r=r.baseState;var o=a=null,f=null,c=l;do{var m=c.lane;if((Ot&m)===m)f!==null&&(f=f.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var g={lane:m,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};f===null?(o=f=g,a=r):f=f.next=g,D.lanes|=m,Pt|=m}c=c.next}while(c!==null&&c!==l);f===null?a=r:f.next=o,$e(r,t.memoizedState)||(ue=!0),t.memoizedState=r,t.baseState=a,t.baseQueue=f,n.lastRenderedState=r}if(e=n.interleaved,e!==null){i=e;do l=i.lane,D.lanes|=l,Pt|=l,i=i.next;while(i!==e)}else i===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Yi(e){var t=Ne(),n=t.queue;if(n===null)throw Error(w(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,l=t.memoizedState;if(i!==null){n.pending=null;var a=i=i.next;do l=e(l,a.action),a=a.next;while(a!==i);$e(l,t.memoizedState)||(ue=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),n.lastRenderedState=l}return[l,r]}function Cs(){}function Es(e,t){var n=D,r=Ne(),i=t(),l=!$e(r.memoizedState,i);if(l&&(r.memoizedState=i,ue=!0),r=r.queue,Ma(Ns.bind(null,n,r,e),[e]),r.getSnapshot!==t||l||q!==null&&q.memoizedState.tag&1){if(n.flags|=2048,Jn(9,Ts.bind(null,n,r,i,t),void 0,null),J===null)throw Error(w(349));Ot&30||Ms(n,t,i)}return i}function Ms(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=D.updateQueue,t===null?(t={lastEffect:null,stores:null},D.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Ts(e,t,n,r){t.value=n,t.getSnapshot=r,zs(t)&&As(e)}function Ns(e,t,n){return n(function(){zs(t)&&As(e)})}function zs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!$e(e,n)}catch{return!0}}function As(e){var t=qe(e,1);t!==null&&Re(t,e,1,-1)}function Ao(e){var t=De();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:qn,lastRenderedState:e},t.queue=e,e=e.dispatch=b2.bind(null,D,e),[t.memoizedState,e]}function Jn(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=D.updateQueue,t===null?(t={lastEffect:null,stores:null},D.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Os(){return Ne().memoizedState}function Or(e,t,n,r){var i=De();D.flags|=e,i.memoizedState=Jn(1|t,n,void 0,r===void 0?null:r)}function pi(e,t,n,r){var i=Ne();r=r===void 0?null:r;var l=void 0;if(Y!==null){var a=Y.memoizedState;if(l=a.destroy,r!==null&&La(r,a.deps)){i.memoizedState=Jn(t,n,l,r);return}}D.flags|=e,i.memoizedState=Jn(1|t,n,l,r)}function Oo(e,t){return Or(8390656,8,e,t)}function Ma(e,t){return pi(2048,8,e,t)}function Ps(e,t){return pi(4,2,e,t)}function js(e,t){return pi(4,4,e,t)}function Fs(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Bs(e,t,n){return n=n!=null?n.concat([e]):null,pi(4,4,Fs.bind(null,t,e),n)}function Ta(){}function Rs(e,t){var n=Ne();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&La(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function $s(e,t){var n=Ne();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&La(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Is(e,t,n){return Ot&21?($e(n,t)||(n=Vf(),D.lanes|=n,Pt|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,ue=!0),e.memoizedState=n)}function _2(e,t){var n=j;j=n!==0&&4>n?n:4,e(!0);var r=Qi.transition;Qi.transition={};try{e(!1),t()}finally{j=n,Qi.transition=r}}function Ds(){return Ne().memoizedState}function v2(e,t,n){var r=gt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Zs(e))Us(t,n);else if(n=ks(e,t,n,r),n!==null){var i=se();Re(n,e,r,i),Hs(n,t,r)}}function b2(e,t,n){var r=gt(e),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Zs(e))Us(t,i);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var a=t.lastRenderedState,o=l(a,n);if(i.hasEagerState=!0,i.eagerState=o,$e(o,a)){var f=t.interleaved;f===null?(i.next=i,_a(t)):(i.next=f.next,f.next=i),t.interleaved=i;return}}catch{}finally{}n=ks(e,t,i,r),n!==null&&(i=se(),Re(n,e,r,i),Hs(n,t,r))}}function Zs(e){var t=e.alternate;return e===D||t!==null&&t===D}function Us(e,t){Pn=ti=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Hs(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,aa(e,n)}}var ni={readContext:Te,useCallback:re,useContext:re,useEffect:re,useImperativeHandle:re,useInsertionEffect:re,useLayoutEffect:re,useMemo:re,useReducer:re,useRef:re,useState:re,useDebugValue:re,useDeferredValue:re,useTransition:re,useMutableSource:re,useSyncExternalStore:re,useId:re,unstable_isNewReconciler:!1},k2={readContext:Te,useCallback:function(e,t){return De().memoizedState=[e,t===void 0?null:t],e},useContext:Te,useEffect:Oo,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Or(4194308,4,Fs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Or(4194308,4,e,t)},useInsertionEffect:function(e,t){return Or(4,2,e,t)},useMemo:function(e,t){var n=De();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=De();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=v2.bind(null,D,e),[r.memoizedState,e]},useRef:function(e){var t=De();return e={current:e},t.memoizedState=e},useState:Ao,useDebugValue:Ta,useDeferredValue:function(e){return De().memoizedState=e},useTransition:function(){var e=Ao(!1),t=e[0];return e=_2.bind(null,e[1]),De().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=D,i=De();if($){if(n===void 0)throw Error(w(407));n=n()}else{if(n=t(),J===null)throw Error(w(349));Ot&30||Ms(r,t,n)}i.memoizedState=n;var l={value:n,getSnapshot:t};return i.queue=l,Oo(Ns.bind(null,r,l,e),[e]),r.flags|=2048,Jn(9,Ts.bind(null,r,l,n,t),void 0,null),n},useId:function(){var e=De(),t=J.identifierPrefix;if($){var n=Ye,r=We;n=(r&~(1<<32-Be(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Xn++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=y2++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},S2={readContext:Te,useCallback:Rs,useContext:Te,useEffect:Ma,useImperativeHandle:Bs,useInsertionEffect:Ps,useLayoutEffect:js,useMemo:$s,useReducer:Wi,useRef:Os,useState:function(){return Wi(qn)},useDebugValue:Ta,useDeferredValue:function(e){var t=Ne();return Is(t,Y.memoizedState,e)},useTransition:function(){var e=Wi(qn)[0],t=Ne().memoizedState;return[e,t]},useMutableSource:Cs,useSyncExternalStore:Es,useId:Ds,unstable_isNewReconciler:!1},L2={readContext:Te,useCallback:Rs,useContext:Te,useEffect:Ma,useImperativeHandle:Bs,useInsertionEffect:Ps,useLayoutEffect:js,useMemo:$s,useReducer:Yi,useRef:Os,useState:function(){return Yi(qn)},useDebugValue:Ta,useDeferredValue:function(e){var t=Ne();return Y===null?t.memoizedState=e:Is(t,Y.memoizedState,e)},useTransition:function(){var e=Yi(qn)[0],t=Ne().memoizedState;return[e,t]},useMutableSource:Cs,useSyncExternalStore:Es,useId:Ds,unstable_isNewReconciler:!1};function Pe(e,t){if(e&&e.defaultProps){t=Z({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Nl(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:Z({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var mi={isMounted:function(e){return(e=e._reactInternals)?Bt(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=se(),i=gt(e),l=Ge(r,i);l.payload=t,n!=null&&(l.callback=n),t=dt(e,l,i),t!==null&&(Re(t,e,i,r),zr(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=se(),i=gt(e),l=Ge(r,i);l.tag=1,l.payload=t,n!=null&&(l.callback=n),t=dt(e,l,i),t!==null&&(Re(t,e,i,r),zr(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=se(),r=gt(e),i=Ge(n,r);i.tag=2,t!=null&&(i.callback=t),t=dt(e,i,r),t!==null&&(Re(t,e,r,n),zr(t,e,r))}};function Po(e,t,n,r,i,l,a){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,l,a):t.prototype&&t.prototype.isPureReactComponent?!Vn(n,r)||!Vn(i,l):!0}function Vs(e,t,n){var r=!1,i=xt,l=t.contextType;return typeof l=="object"&&l!==null?l=Te(l):(i=pe(t)?zt:oe.current,r=t.contextTypes,l=(r=r!=null)?ln(e,i):xt),t=new t(n,l),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=mi,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=l),t}function jo(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&mi.enqueueReplaceState(t,t.state,null)}function zl(e,t,n,r){var i=e.stateNode;i.props=n,i.state=e.memoizedState,i.refs={},va(e);var l=t.contextType;typeof l=="object"&&l!==null?i.context=Te(l):(l=pe(t)?zt:oe.current,i.context=ln(e,l)),i.state=e.memoizedState,l=t.getDerivedStateFromProps,typeof l=="function"&&(Nl(e,t,l,n),i.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(t=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),t!==i.state&&mi.enqueueReplaceState(i,i.state,null),Jr(e,n,i,r),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function sn(e,t){try{var n="",r=t;do n+=Jc(r),r=r.return;while(r);var i=n}catch(l){i=`
Error generating stack: `+l.message+`
`+l.stack}return{value:e,source:t,stack:i,digest:null}}function Gi(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Al(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var C2=typeof WeakMap=="function"?WeakMap:Map;function Qs(e,t,n){n=Ge(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){ii||(ii=!0,Zl=r),Al(e,t)},n}function Ws(e,t,n){n=Ge(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var i=t.value;n.payload=function(){return r(i)},n.callback=function(){Al(e,t)}}var l=e.stateNode;return l!==null&&typeof l.componentDidCatch=="function"&&(n.callback=function(){Al(e,t),typeof r!="function"&&(ut===null?ut=new Set([this]):ut.add(this));var a=t.stack;this.componentDidCatch(t.value,{componentStack:a!==null?a:""})}),n}function Fo(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new C2;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(i.add(n),e=I2.bind(null,e,t,n),t.then(e,e))}function Bo(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Ro(e,t,n,r,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Ge(-1,1),t.tag=2,dt(n,t,1))),n.lanes|=1),e)}var E2=et.ReactCurrentOwner,ue=!1;function fe(e,t,n,r){t.child=e===null?bs(t,null,n,r):on(t,e.child,n,r)}function $o(e,t,n,r,i){n=n.render;var l=t.ref;return tn(t,i),r=Ca(e,t,n,r,l,i),n=Ea(),e!==null&&!ue?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Je(e,t,i)):($&&n&&ga(t),t.flags|=1,fe(e,t,r,i),t.child)}function Io(e,t,n,r,i){if(e===null){var l=n.type;return typeof l=="function"&&!Ba(l)&&l.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=l,Ys(e,t,l,r,i)):(e=Br(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,!(e.lanes&i)){var a=l.memoizedProps;if(n=n.compare,n=n!==null?n:Vn,n(a,r)&&e.ref===t.ref)return Je(e,t,i)}return t.flags|=1,e=pt(l,r),e.ref=t.ref,e.return=t,t.child=e}function Ys(e,t,n,r,i){if(e!==null){var l=e.memoizedProps;if(Vn(l,r)&&e.ref===t.ref)if(ue=!1,t.pendingProps=r=l,(e.lanes&i)!==0)e.flags&131072&&(ue=!0);else return t.lanes=e.lanes,Je(e,t,i)}return Ol(e,t,n,r,i)}function Gs(e,t,n){var r=t.pendingProps,i=r.children,l=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},F(Kt,ye),ye|=n;else{if(!(n&1073741824))return e=l!==null?l.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,F(Kt,ye),ye|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=l!==null?l.baseLanes:n,F(Kt,ye),ye|=r}else l!==null?(r=l.baseLanes|n,t.memoizedState=null):r=n,F(Kt,ye),ye|=r;return fe(e,t,i,n),t.child}function Ks(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Ol(e,t,n,r,i){var l=pe(n)?zt:oe.current;return l=ln(t,l),tn(t,i),n=Ca(e,t,n,r,l,i),r=Ea(),e!==null&&!ue?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Je(e,t,i)):($&&r&&ga(t),t.flags|=1,fe(e,t,n,i),t.child)}function Do(e,t,n,r,i){if(pe(n)){var l=!0;Yr(t)}else l=!1;if(tn(t,i),t.stateNode===null)Pr(e,t),Vs(t,n,r),zl(t,n,r,i),r=!0;else if(e===null){var a=t.stateNode,o=t.memoizedProps;a.props=o;var f=a.context,c=n.contextType;typeof c=="object"&&c!==null?c=Te(c):(c=pe(n)?zt:oe.current,c=ln(t,c));var m=n.getDerivedStateFromProps,g=typeof m=="function"||typeof a.getSnapshotBeforeUpdate=="function";g||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==r||f!==c)&&jo(t,a,r,c),rt=!1;var u=t.memoizedState;a.state=u,Jr(t,r,a,i),f=t.memoizedState,o!==r||u!==f||ge.current||rt?(typeof m=="function"&&(Nl(t,n,m,r),f=t.memoizedState),(o=rt||Po(t,n,o,r,u,f,c))?(g||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=f),a.props=r,a.state=f,a.context=c,r=o):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,Ss(e,t),o=t.memoizedProps,c=t.type===t.elementType?o:Pe(t.type,o),a.props=c,g=t.pendingProps,u=a.context,f=n.contextType,typeof f=="object"&&f!==null?f=Te(f):(f=pe(n)?zt:oe.current,f=ln(t,f));var y=n.getDerivedStateFromProps;(m=typeof y=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==g||u!==f)&&jo(t,a,r,f),rt=!1,u=t.memoizedState,a.state=u,Jr(t,r,a,i);var p=t.memoizedState;o!==g||u!==p||ge.current||rt?(typeof y=="function"&&(Nl(t,n,y,r),p=t.memoizedState),(c=rt||Po(t,n,c,r,u,p,f)||!1)?(m||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(r,p,f),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(r,p,f)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=f,r=c):(typeof a.componentDidUpdate!="function"||o===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),r=!1)}return Pl(e,t,n,r,l,i)}function Pl(e,t,n,r,i,l){Ks(e,t);var a=(t.flags&128)!==0;if(!r&&!a)return i&&Co(t,n,!1),Je(e,t,l);r=t.stateNode,E2.current=t;var o=a&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&a?(t.child=on(t,e.child,null,l),t.child=on(t,null,o,l)):fe(e,t,o,l),t.memoizedState=r.state,i&&Co(t,n,!0),t.child}function Xs(e){var t=e.stateNode;t.pendingContext?Lo(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Lo(e,t.context,!1),ba(e,t.containerInfo)}function Zo(e,t,n,r,i){return an(),ma(i),t.flags|=256,fe(e,t,n,r),t.child}var jl={dehydrated:null,treeContext:null,retryLane:0};function Fl(e){return{baseLanes:e,cachePool:null,transitions:null}}function qs(e,t,n){var r=t.pendingProps,i=I.current,l=!1,a=(t.flags&128)!==0,o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:(i&2)!==0),o?(l=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),F(I,i&1),e===null)return Ml(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(a=r.children,e=r.fallback,l?(r=t.mode,l=t.child,a={mode:"hidden",children:a},!(r&1)&&l!==null?(l.childLanes=0,l.pendingProps=a):l=yi(a,r,0,null),e=Nt(e,r,n,null),l.return=t,e.return=t,l.sibling=e,t.child=l,t.child.memoizedState=Fl(n),t.memoizedState=jl,e):Na(t,a));if(i=e.memoizedState,i!==null&&(o=i.dehydrated,o!==null))return M2(e,t,a,r,o,i,n);if(l){l=r.fallback,a=t.mode,i=e.child,o=i.sibling;var f={mode:"hidden",children:r.children};return!(a&1)&&t.child!==i?(r=t.child,r.childLanes=0,r.pendingProps=f,t.deletions=null):(r=pt(i,f),r.subtreeFlags=i.subtreeFlags&14680064),o!==null?l=pt(o,l):(l=Nt(l,a,n,null),l.flags|=2),l.return=t,r.return=t,r.sibling=l,t.child=r,r=l,l=t.child,a=e.child.memoizedState,a=a===null?Fl(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},l.memoizedState=a,l.childLanes=e.childLanes&~n,t.memoizedState=jl,r}return l=e.child,e=l.sibling,r=pt(l,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Na(e,t){return t=yi({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function vr(e,t,n,r){return r!==null&&ma(r),on(t,e.child,null,n),e=Na(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function M2(e,t,n,r,i,l,a){if(n)return t.flags&256?(t.flags&=-257,r=Gi(Error(w(422))),vr(e,t,a,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(l=r.fallback,i=t.mode,r=yi({mode:"visible",children:r.children},i,0,null),l=Nt(l,i,a,null),l.flags|=2,r.return=t,l.return=t,r.sibling=l,t.child=r,t.mode&1&&on(t,e.child,null,a),t.child.memoizedState=Fl(a),t.memoizedState=jl,l);if(!(t.mode&1))return vr(e,t,a,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var o=r.dgst;return r=o,l=Error(w(419)),r=Gi(l,r,void 0),vr(e,t,a,r)}if(o=(a&e.childLanes)!==0,ue||o){if(r=J,r!==null){switch(a&-a){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|a)?0:i,i!==0&&i!==l.retryLane&&(l.retryLane=i,qe(e,i),Re(r,e,i,-1))}return Fa(),r=Gi(Error(w(421))),vr(e,t,a,r)}return i.data==="$?"?(t.flags|=128,t.child=e.child,t=D2.bind(null,e),i._reactRetry=t,null):(e=l.treeContext,_e=ht(i.nextSibling),ve=t,$=!0,Fe=null,e!==null&&(Le[Ce++]=We,Le[Ce++]=Ye,Le[Ce++]=At,We=e.id,Ye=e.overflow,At=t),t=Na(t,r.children),t.flags|=4096,t)}function Uo(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Tl(e.return,t,n)}function Ki(e,t,n,r,i){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=r,l.tail=n,l.tailMode=i)}function Js(e,t,n){var r=t.pendingProps,i=r.revealOrder,l=r.tail;if(fe(e,t,r.children,n),r=I.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Uo(e,n,t);else if(e.tag===19)Uo(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(F(I,r),!(t.mode&1))t.memoizedState=null;else switch(i){case"forwards":for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&ei(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Ki(t,!1,i,n,l);break;case"backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&ei(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Ki(t,!0,n,null,l);break;case"together":Ki(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Pr(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Je(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Pt|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(w(153));if(t.child!==null){for(e=t.child,n=pt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=pt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function T2(e,t,n){switch(t.tag){case 3:Xs(t),an();break;case 5:Ls(t);break;case 1:pe(t.type)&&Yr(t);break;case 4:ba(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,i=t.memoizedProps.value;F(Xr,r._currentValue),r._currentValue=i;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(F(I,I.current&1),t.flags|=128,null):n&t.child.childLanes?qs(e,t,n):(F(I,I.current&1),e=Je(e,t,n),e!==null?e.sibling:null);F(I,I.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return Js(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),F(I,I.current),r)break;return null;case 22:case 23:return t.lanes=0,Gs(e,t,n)}return Je(e,t,n)}var ec,Bl,tc,nc;ec=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Bl=function(){};tc=function(e,t,n,r){var i=e.memoizedProps;if(i!==r){e=t.stateNode,Mt(He.current);var l=null;switch(n){case"input":i=ll(e,i),r=ll(e,r),l=[];break;case"select":i=Z({},i,{value:void 0}),r=Z({},r,{value:void 0}),l=[];break;case"textarea":i=fl(e,i),r=fl(e,r),l=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Qr)}cl(n,r);var a;n=null;for(c in i)if(!r.hasOwnProperty(c)&&i.hasOwnProperty(c)&&i[c]!=null)if(c==="style"){var o=i[c];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Rn.hasOwnProperty(c)?l||(l=[]):(l=l||[]).push(c,null));for(c in r){var f=r[c];if(o=i!=null?i[c]:void 0,r.hasOwnProperty(c)&&f!==o&&(f!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||f&&f.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in f)f.hasOwnProperty(a)&&o[a]!==f[a]&&(n||(n={}),n[a]=f[a])}else n||(l||(l=[]),l.push(c,n)),n=f;else c==="dangerouslySetInnerHTML"?(f=f?f.__html:void 0,o=o?o.__html:void 0,f!=null&&o!==f&&(l=l||[]).push(c,f)):c==="children"?typeof f!="string"&&typeof f!="number"||(l=l||[]).push(c,""+f):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Rn.hasOwnProperty(c)?(f!=null&&c==="onScroll"&&B("scroll",e),l||o===f||(l=[])):(l=l||[]).push(c,f))}n&&(l=l||[]).push("style",n);var c=l;(t.updateQueue=c)&&(t.flags|=4)}};nc=function(e,t,n,r){n!==r&&(t.flags|=4)};function kn(e,t){if(!$)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function ie(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function N2(e,t,n){var r=t.pendingProps;switch(pa(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ie(t),null;case 1:return pe(t.type)&&Wr(),ie(t),null;case 3:return r=t.stateNode,fn(),R(ge),R(oe),Sa(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(yr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Fe!==null&&(Vl(Fe),Fe=null))),Bl(e,t),ie(t),null;case 5:ka(t);var i=Mt(Kn.current);if(n=t.type,e!==null&&t.stateNode!=null)tc(e,t,n,r,i),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(w(166));return ie(t),null}if(e=Mt(He.current),yr(t)){r=t.stateNode,n=t.type;var l=t.memoizedProps;switch(r[Ze]=t,r[Yn]=l,e=(t.mode&1)!==0,n){case"dialog":B("cancel",r),B("close",r);break;case"iframe":case"object":case"embed":B("load",r);break;case"video":case"audio":for(i=0;i<Mn.length;i++)B(Mn[i],r);break;case"source":B("error",r);break;case"img":case"image":case"link":B("error",r),B("load",r);break;case"details":B("toggle",r);break;case"input":Xa(r,l),B("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!l.multiple},B("invalid",r);break;case"textarea":Ja(r,l),B("invalid",r)}cl(n,l),i=null;for(var a in l)if(l.hasOwnProperty(a)){var o=l[a];a==="children"?typeof o=="string"?r.textContent!==o&&(l.suppressHydrationWarning!==!0&&wr(r.textContent,o,e),i=["children",o]):typeof o=="number"&&r.textContent!==""+o&&(l.suppressHydrationWarning!==!0&&wr(r.textContent,o,e),i=["children",""+o]):Rn.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&B("scroll",r)}switch(n){case"input":cr(r),qa(r,l,!0);break;case"textarea":cr(r),eo(r);break;case"select":case"option":break;default:typeof l.onClick=="function"&&(r.onclick=Qr)}r=i,t.updateQueue=r,r!==null&&(t.flags|=4)}else{a=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Nf(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=a.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=a.createElement(n,{is:r.is}):(e=a.createElement(n),n==="select"&&(a=e,r.multiple?a.multiple=!0:r.size&&(a.size=r.size))):e=a.createElementNS(e,n),e[Ze]=t,e[Yn]=r,ec(e,t,!1,!1),t.stateNode=e;e:{switch(a=hl(n,r),n){case"dialog":B("cancel",e),B("close",e),i=r;break;case"iframe":case"object":case"embed":B("load",e),i=r;break;case"video":case"audio":for(i=0;i<Mn.length;i++)B(Mn[i],e);i=r;break;case"source":B("error",e),i=r;break;case"img":case"image":case"link":B("error",e),B("load",e),i=r;break;case"details":B("toggle",e),i=r;break;case"input":Xa(e,r),i=ll(e,r),B("invalid",e);break;case"option":i=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},i=Z({},r,{value:void 0}),B("invalid",e);break;case"textarea":Ja(e,r),i=fl(e,r),B("invalid",e);break;default:i=r}cl(n,i),o=i;for(l in o)if(o.hasOwnProperty(l)){var f=o[l];l==="style"?Of(e,f):l==="dangerouslySetInnerHTML"?(f=f?f.__html:void 0,f!=null&&zf(e,f)):l==="children"?typeof f=="string"?(n!=="textarea"||f!=="")&&$n(e,f):typeof f=="number"&&$n(e,""+f):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(Rn.hasOwnProperty(l)?f!=null&&l==="onScroll"&&B("scroll",e):f!=null&&ea(e,l,f,a))}switch(n){case"input":cr(e),qa(e,r,!1);break;case"textarea":cr(e),eo(e);break;case"option":r.value!=null&&e.setAttribute("value",""+mt(r.value));break;case"select":e.multiple=!!r.multiple,l=r.value,l!=null?Xt(e,!!r.multiple,l,!1):r.defaultValue!=null&&Xt(e,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=Qr)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return ie(t),null;case 6:if(e&&t.stateNode!=null)nc(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(w(166));if(n=Mt(Kn.current),Mt(He.current),yr(t)){if(r=t.stateNode,n=t.memoizedProps,r[Ze]=t,(l=r.nodeValue!==n)&&(e=ve,e!==null))switch(e.tag){case 3:wr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&wr(r.nodeValue,n,(e.mode&1)!==0)}l&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Ze]=t,t.stateNode=r}return ie(t),null;case 13:if(R(I),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if($&&_e!==null&&t.mode&1&&!(t.flags&128))_s(),an(),t.flags|=98560,l=!1;else if(l=yr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!l)throw Error(w(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(w(317));l[Ze]=t}else an(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ie(t),l=!1}else Fe!==null&&(Vl(Fe),Fe=null),l=!0;if(!l)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||I.current&1?G===0&&(G=3):Fa())),t.updateQueue!==null&&(t.flags|=4),ie(t),null);case 4:return fn(),Bl(e,t),e===null&&Qn(t.stateNode.containerInfo),ie(t),null;case 10:return ya(t.type._context),ie(t),null;case 17:return pe(t.type)&&Wr(),ie(t),null;case 19:if(R(I),l=t.memoizedState,l===null)return ie(t),null;if(r=(t.flags&128)!==0,a=l.rendering,a===null)if(r)kn(l,!1);else{if(G!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=ei(e),a!==null){for(t.flags|=128,kn(l,!1),r=a.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)l=n,e=r,l.flags&=14680066,a=l.alternate,a===null?(l.childLanes=0,l.lanes=e,l.child=null,l.subtreeFlags=0,l.memoizedProps=null,l.memoizedState=null,l.updateQueue=null,l.dependencies=null,l.stateNode=null):(l.childLanes=a.childLanes,l.lanes=a.lanes,l.child=a.child,l.subtreeFlags=0,l.deletions=null,l.memoizedProps=a.memoizedProps,l.memoizedState=a.memoizedState,l.updateQueue=a.updateQueue,l.type=a.type,e=a.dependencies,l.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return F(I,I.current&1|2),t.child}e=e.sibling}l.tail!==null&&Q()>cn&&(t.flags|=128,r=!0,kn(l,!1),t.lanes=4194304)}else{if(!r)if(e=ei(a),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),kn(l,!0),l.tail===null&&l.tailMode==="hidden"&&!a.alternate&&!$)return ie(t),null}else 2*Q()-l.renderingStartTime>cn&&n!==1073741824&&(t.flags|=128,r=!0,kn(l,!1),t.lanes=4194304);l.isBackwards?(a.sibling=t.child,t.child=a):(n=l.last,n!==null?n.sibling=a:t.child=a,l.last=a)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=Q(),t.sibling=null,n=I.current,F(I,r?n&1|2:n&1),t):(ie(t),null);case 22:case 23:return ja(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?ye&1073741824&&(ie(t),t.subtreeFlags&6&&(t.flags|=8192)):ie(t),null;case 24:return null;case 25:return null}throw Error(w(156,t.tag))}function z2(e,t){switch(pa(t),t.tag){case 1:return pe(t.type)&&Wr(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return fn(),R(ge),R(oe),Sa(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return ka(t),null;case 13:if(R(I),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(w(340));an()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return R(I),null;case 4:return fn(),null;case 10:return ya(t.type._context),null;case 22:case 23:return ja(),null;case 24:return null;default:return null}}var br=!1,ae=!1,A2=typeof WeakSet=="function"?WeakSet:Set,k=null;function Gt(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){U(e,t,r)}else n.current=null}function Rl(e,t,n){try{n()}catch(r){U(e,t,r)}}var Ho=!1;function O2(e,t){if(vl=Ur,e=os(),ua(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,l=r.focusNode;r=r.focusOffset;try{n.nodeType,l.nodeType}catch{n=null;break e}var a=0,o=-1,f=-1,c=0,m=0,g=e,u=null;t:for(;;){for(var y;g!==n||i!==0&&g.nodeType!==3||(o=a+i),g!==l||r!==0&&g.nodeType!==3||(f=a+r),g.nodeType===3&&(a+=g.nodeValue.length),(y=g.firstChild)!==null;)u=g,g=y;for(;;){if(g===e)break t;if(u===n&&++c===i&&(o=a),u===l&&++m===r&&(f=a),(y=g.nextSibling)!==null)break;g=u,u=g.parentNode}g=y}n=o===-1||f===-1?null:{start:o,end:f}}else n=null}n=n||{start:0,end:0}}else n=null;for(bl={focusedElem:e,selectionRange:n},Ur=!1,k=t;k!==null;)if(t=k,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,k=e;else for(;k!==null;){t=k;try{var p=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(p!==null){var _=p.memoizedProps,N=p.memoizedState,h=t.stateNode,s=h.getSnapshotBeforeUpdate(t.elementType===t.type?_:Pe(t.type,_),N);h.__reactInternalSnapshotBeforeUpdate=s}break;case 3:var d=t.stateNode.containerInfo;d.nodeType===1?d.textContent="":d.nodeType===9&&d.documentElement&&d.removeChild(d.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(w(163))}}catch(x){U(t,t.return,x)}if(e=t.sibling,e!==null){e.return=t.return,k=e;break}k=t.return}return p=Ho,Ho=!1,p}function jn(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var l=i.destroy;i.destroy=void 0,l!==void 0&&Rl(t,n,l)}i=i.next}while(i!==r)}}function xi(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function $l(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function rc(e){var t=e.alternate;t!==null&&(e.alternate=null,rc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ze],delete t[Yn],delete t[Ll],delete t[p2],delete t[m2])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function ic(e){return e.tag===5||e.tag===3||e.tag===4}function Vo(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||ic(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Il(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Qr));else if(r!==4&&(e=e.child,e!==null))for(Il(e,t,n),e=e.sibling;e!==null;)Il(e,t,n),e=e.sibling}function Dl(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Dl(e,t,n),e=e.sibling;e!==null;)Dl(e,t,n),e=e.sibling}var ee=null,je=!1;function tt(e,t,n){for(n=n.child;n!==null;)lc(e,t,n),n=n.sibling}function lc(e,t,n){if(Ue&&typeof Ue.onCommitFiberUnmount=="function")try{Ue.onCommitFiberUnmount(si,n)}catch{}switch(n.tag){case 5:ae||Gt(n,t);case 6:var r=ee,i=je;ee=null,tt(e,t,n),ee=r,je=i,ee!==null&&(je?(e=ee,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):ee.removeChild(n.stateNode));break;case 18:ee!==null&&(je?(e=ee,n=n.stateNode,e.nodeType===8?Ui(e.parentNode,n):e.nodeType===1&&Ui(e,n),Un(e)):Ui(ee,n.stateNode));break;case 4:r=ee,i=je,ee=n.stateNode.containerInfo,je=!0,tt(e,t,n),ee=r,je=i;break;case 0:case 11:case 14:case 15:if(!ae&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var l=i,a=l.destroy;l=l.tag,a!==void 0&&(l&2||l&4)&&Rl(n,t,a),i=i.next}while(i!==r)}tt(e,t,n);break;case 1:if(!ae&&(Gt(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(o){U(n,t,o)}tt(e,t,n);break;case 21:tt(e,t,n);break;case 22:n.mode&1?(ae=(r=ae)||n.memoizedState!==null,tt(e,t,n),ae=r):tt(e,t,n);break;default:tt(e,t,n)}}function Qo(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new A2),t.forEach(function(r){var i=Z2.bind(null,e,r);n.has(r)||(n.add(r),r.then(i,i))})}}function Ae(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];try{var l=e,a=t,o=a;e:for(;o!==null;){switch(o.tag){case 5:ee=o.stateNode,je=!1;break e;case 3:ee=o.stateNode.containerInfo,je=!0;break e;case 4:ee=o.stateNode.containerInfo,je=!0;break e}o=o.return}if(ee===null)throw Error(w(160));lc(l,a,i),ee=null,je=!1;var f=i.alternate;f!==null&&(f.return=null),i.return=null}catch(c){U(i,t,c)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)ac(t,e),t=t.sibling}function ac(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Ae(t,e),Ie(e),r&4){try{jn(3,e,e.return),xi(3,e)}catch(_){U(e,e.return,_)}try{jn(5,e,e.return)}catch(_){U(e,e.return,_)}}break;case 1:Ae(t,e),Ie(e),r&512&&n!==null&&Gt(n,n.return);break;case 5:if(Ae(t,e),Ie(e),r&512&&n!==null&&Gt(n,n.return),e.flags&32){var i=e.stateNode;try{$n(i,"")}catch(_){U(e,e.return,_)}}if(r&4&&(i=e.stateNode,i!=null)){var l=e.memoizedProps,a=n!==null?n.memoizedProps:l,o=e.type,f=e.updateQueue;if(e.updateQueue=null,f!==null)try{o==="input"&&l.type==="radio"&&l.name!=null&&Mf(i,l),hl(o,a);var c=hl(o,l);for(a=0;a<f.length;a+=2){var m=f[a],g=f[a+1];m==="style"?Of(i,g):m==="dangerouslySetInnerHTML"?zf(i,g):m==="children"?$n(i,g):ea(i,m,g,c)}switch(o){case"input":al(i,l);break;case"textarea":Tf(i,l);break;case"select":var u=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!l.multiple;var y=l.value;y!=null?Xt(i,!!l.multiple,y,!1):u!==!!l.multiple&&(l.defaultValue!=null?Xt(i,!!l.multiple,l.defaultValue,!0):Xt(i,!!l.multiple,l.multiple?[]:"",!1))}i[Yn]=l}catch(_){U(e,e.return,_)}}break;case 6:if(Ae(t,e),Ie(e),r&4){if(e.stateNode===null)throw Error(w(162));i=e.stateNode,l=e.memoizedProps;try{i.nodeValue=l}catch(_){U(e,e.return,_)}}break;case 3:if(Ae(t,e),Ie(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Un(t.containerInfo)}catch(_){U(e,e.return,_)}break;case 4:Ae(t,e),Ie(e);break;case 13:Ae(t,e),Ie(e),i=e.child,i.flags&8192&&(l=i.memoizedState!==null,i.stateNode.isHidden=l,!l||i.alternate!==null&&i.alternate.memoizedState!==null||(Oa=Q())),r&4&&Qo(e);break;case 22:if(m=n!==null&&n.memoizedState!==null,e.mode&1?(ae=(c=ae)||m,Ae(t,e),ae=c):Ae(t,e),Ie(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!m&&e.mode&1)for(k=e,m=e.child;m!==null;){for(g=k=m;k!==null;){switch(u=k,y=u.child,u.tag){case 0:case 11:case 14:case 15:jn(4,u,u.return);break;case 1:Gt(u,u.return);var p=u.stateNode;if(typeof p.componentWillUnmount=="function"){r=u,n=u.return;try{t=r,p.props=t.memoizedProps,p.state=t.memoizedState,p.componentWillUnmount()}catch(_){U(r,n,_)}}break;case 5:Gt(u,u.return);break;case 22:if(u.memoizedState!==null){Yo(g);continue}}y!==null?(y.return=u,k=y):Yo(g)}m=m.sibling}e:for(m=null,g=e;;){if(g.tag===5){if(m===null){m=g;try{i=g.stateNode,c?(l=i.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"):(o=g.stateNode,f=g.memoizedProps.style,a=f!=null&&f.hasOwnProperty("display")?f.display:null,o.style.display=Af("display",a))}catch(_){U(e,e.return,_)}}}else if(g.tag===6){if(m===null)try{g.stateNode.nodeValue=c?"":g.memoizedProps}catch(_){U(e,e.return,_)}}else if((g.tag!==22&&g.tag!==23||g.memoizedState===null||g===e)&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===e)break e;for(;g.sibling===null;){if(g.return===null||g.return===e)break e;m===g&&(m=null),g=g.return}m===g&&(m=null),g.sibling.return=g.return,g=g.sibling}}break;case 19:Ae(t,e),Ie(e),r&4&&Qo(e);break;case 21:break;default:Ae(t,e),Ie(e)}}function Ie(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(ic(n)){var r=n;break e}n=n.return}throw Error(w(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&($n(i,""),r.flags&=-33);var l=Vo(e);Dl(e,l,i);break;case 3:case 4:var a=r.stateNode.containerInfo,o=Vo(e);Il(e,o,a);break;default:throw Error(w(161))}}catch(f){U(e,e.return,f)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function P2(e,t,n){k=e,oc(e)}function oc(e,t,n){for(var r=(e.mode&1)!==0;k!==null;){var i=k,l=i.child;if(i.tag===22&&r){var a=i.memoizedState!==null||br;if(!a){var o=i.alternate,f=o!==null&&o.memoizedState!==null||ae;o=br;var c=ae;if(br=a,(ae=f)&&!c)for(k=i;k!==null;)a=k,f=a.child,a.tag===22&&a.memoizedState!==null?Go(i):f!==null?(f.return=a,k=f):Go(i);for(;l!==null;)k=l,oc(l),l=l.sibling;k=i,br=o,ae=c}Wo(e)}else i.subtreeFlags&8772&&l!==null?(l.return=i,k=l):Wo(e)}}function Wo(e){for(;k!==null;){var t=k;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:ae||xi(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!ae)if(n===null)r.componentDidMount();else{var i=t.elementType===t.type?n.memoizedProps:Pe(t.type,n.memoizedProps);r.componentDidUpdate(i,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var l=t.updateQueue;l!==null&&zo(t,l,r);break;case 3:var a=t.updateQueue;if(a!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}zo(t,a,n)}break;case 5:var o=t.stateNode;if(n===null&&t.flags&4){n=o;var f=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":f.autoFocus&&n.focus();break;case"img":f.src&&(n.src=f.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var c=t.alternate;if(c!==null){var m=c.memoizedState;if(m!==null){var g=m.dehydrated;g!==null&&Un(g)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(w(163))}ae||t.flags&512&&$l(t)}catch(u){U(t,t.return,u)}}if(t===e){k=null;break}if(n=t.sibling,n!==null){n.return=t.return,k=n;break}k=t.return}}function Yo(e){for(;k!==null;){var t=k;if(t===e){k=null;break}var n=t.sibling;if(n!==null){n.return=t.return,k=n;break}k=t.return}}function Go(e){for(;k!==null;){var t=k;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{xi(4,t)}catch(f){U(t,n,f)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var i=t.return;try{r.componentDidMount()}catch(f){U(t,i,f)}}var l=t.return;try{$l(t)}catch(f){U(t,l,f)}break;case 5:var a=t.return;try{$l(t)}catch(f){U(t,a,f)}}}catch(f){U(t,t.return,f)}if(t===e){k=null;break}var o=t.sibling;if(o!==null){o.return=t.return,k=o;break}k=t.return}}var j2=Math.ceil,ri=et.ReactCurrentDispatcher,za=et.ReactCurrentOwner,Me=et.ReactCurrentBatchConfig,P=0,J=null,W=null,te=0,ye=0,Kt=yt(0),G=0,er=null,Pt=0,wi=0,Aa=0,Fn=null,de=null,Oa=0,cn=1/0,Ve=null,ii=!1,Zl=null,ut=null,kr=!1,ot=null,li=0,Bn=0,Ul=null,jr=-1,Fr=0;function se(){return P&6?Q():jr!==-1?jr:jr=Q()}function gt(e){return e.mode&1?P&2&&te!==0?te&-te:w2.transition!==null?(Fr===0&&(Fr=Vf()),Fr):(e=j,e!==0||(e=window.event,e=e===void 0?16:qf(e.type)),e):1}function Re(e,t,n,r){if(50<Bn)throw Bn=0,Ul=null,Error(w(185));nr(e,n,r),(!(P&2)||e!==J)&&(e===J&&(!(P&2)&&(wi|=n),G===4&&lt(e,te)),me(e,r),n===1&&P===0&&!(t.mode&1)&&(cn=Q()+500,gi&&_t()))}function me(e,t){var n=e.callbackNode;wh(e,t);var r=Zr(e,e===J?te:0);if(r===0)n!==null&&ro(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&ro(n),t===1)e.tag===0?x2(Ko.bind(null,e)):xs(Ko.bind(null,e)),u2(function(){!(P&6)&&_t()}),n=null;else{switch(Qf(r)){case 1:n=la;break;case 4:n=Uf;break;case 16:n=Dr;break;case 536870912:n=Hf;break;default:n=Dr}n=pc(n,fc.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function fc(e,t){if(jr=-1,Fr=0,P&6)throw Error(w(327));var n=e.callbackNode;if(nn()&&e.callbackNode!==n)return null;var r=Zr(e,e===J?te:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=ai(e,r);else{t=r;var i=P;P|=2;var l=cc();(J!==e||te!==t)&&(Ve=null,cn=Q()+500,Tt(e,t));do try{R2();break}catch(o){sc(e,o)}while(!0);wa(),ri.current=l,P=i,W!==null?t=0:(J=null,te=0,t=G)}if(t!==0){if(t===2&&(i=ml(e),i!==0&&(r=i,t=Hl(e,i))),t===1)throw n=er,Tt(e,0),lt(e,r),me(e,Q()),n;if(t===6)lt(e,r);else{if(i=e.current.alternate,!(r&30)&&!F2(i)&&(t=ai(e,r),t===2&&(l=ml(e),l!==0&&(r=l,t=Hl(e,l))),t===1))throw n=er,Tt(e,0),lt(e,r),me(e,Q()),n;switch(e.finishedWork=i,e.finishedLanes=r,t){case 0:case 1:throw Error(w(345));case 2:Lt(e,de,Ve);break;case 3:if(lt(e,r),(r&130023424)===r&&(t=Oa+500-Q(),10<t)){if(Zr(e,0)!==0)break;if(i=e.suspendedLanes,(i&r)!==r){se(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=Sl(Lt.bind(null,e,de,Ve),t);break}Lt(e,de,Ve);break;case 4:if(lt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,i=-1;0<r;){var a=31-Be(r);l=1<<a,a=t[a],a>i&&(i=a),r&=~l}if(r=i,r=Q()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*j2(r/1960))-r,10<r){e.timeoutHandle=Sl(Lt.bind(null,e,de,Ve),r);break}Lt(e,de,Ve);break;case 5:Lt(e,de,Ve);break;default:throw Error(w(329))}}}return me(e,Q()),e.callbackNode===n?fc.bind(null,e):null}function Hl(e,t){var n=Fn;return e.current.memoizedState.isDehydrated&&(Tt(e,t).flags|=256),e=ai(e,t),e!==2&&(t=de,de=n,t!==null&&Vl(t)),e}function Vl(e){de===null?de=e:de.push.apply(de,e)}function F2(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var i=n[r],l=i.getSnapshot;i=i.value;try{if(!$e(l(),i))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function lt(e,t){for(t&=~Aa,t&=~wi,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Be(t),r=1<<n;e[n]=-1,t&=~r}}function Ko(e){if(P&6)throw Error(w(327));nn();var t=Zr(e,0);if(!(t&1))return me(e,Q()),null;var n=ai(e,t);if(e.tag!==0&&n===2){var r=ml(e);r!==0&&(t=r,n=Hl(e,r))}if(n===1)throw n=er,Tt(e,0),lt(e,t),me(e,Q()),n;if(n===6)throw Error(w(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Lt(e,de,Ve),me(e,Q()),null}function Pa(e,t){var n=P;P|=1;try{return e(t)}finally{P=n,P===0&&(cn=Q()+500,gi&&_t())}}function jt(e){ot!==null&&ot.tag===0&&!(P&6)&&nn();var t=P;P|=1;var n=Me.transition,r=j;try{if(Me.transition=null,j=1,e)return e()}finally{j=r,Me.transition=n,P=t,!(P&6)&&_t()}}function ja(){ye=Kt.current,R(Kt)}function Tt(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,d2(n)),W!==null)for(n=W.return;n!==null;){var r=n;switch(pa(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Wr();break;case 3:fn(),R(ge),R(oe),Sa();break;case 5:ka(r);break;case 4:fn();break;case 13:R(I);break;case 19:R(I);break;case 10:ya(r.type._context);break;case 22:case 23:ja()}n=n.return}if(J=e,W=e=pt(e.current,null),te=ye=t,G=0,er=null,Aa=wi=Pt=0,de=Fn=null,Et!==null){for(t=0;t<Et.length;t++)if(n=Et[t],r=n.interleaved,r!==null){n.interleaved=null;var i=r.next,l=n.pending;if(l!==null){var a=l.next;l.next=i,r.next=a}n.pending=r}Et=null}return e}function sc(e,t){do{var n=W;try{if(wa(),Ar.current=ni,ti){for(var r=D.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}ti=!1}if(Ot=0,q=Y=D=null,Pn=!1,Xn=0,za.current=null,n===null||n.return===null){G=1,er=t,W=null;break}e:{var l=e,a=n.return,o=n,f=t;if(t=te,o.flags|=32768,f!==null&&typeof f=="object"&&typeof f.then=="function"){var c=f,m=o,g=m.tag;if(!(m.mode&1)&&(g===0||g===11||g===15)){var u=m.alternate;u?(m.updateQueue=u.updateQueue,m.memoizedState=u.memoizedState,m.lanes=u.lanes):(m.updateQueue=null,m.memoizedState=null)}var y=Bo(a);if(y!==null){y.flags&=-257,Ro(y,a,o,l,t),y.mode&1&&Fo(l,c,t),t=y,f=c;var p=t.updateQueue;if(p===null){var _=new Set;_.add(f),t.updateQueue=_}else p.add(f);break e}else{if(!(t&1)){Fo(l,c,t),Fa();break e}f=Error(w(426))}}else if($&&o.mode&1){var N=Bo(a);if(N!==null){!(N.flags&65536)&&(N.flags|=256),Ro(N,a,o,l,t),ma(sn(f,o));break e}}l=f=sn(f,o),G!==4&&(G=2),Fn===null?Fn=[l]:Fn.push(l),l=a;do{switch(l.tag){case 3:l.flags|=65536,t&=-t,l.lanes|=t;var h=Qs(l,f,t);No(l,h);break e;case 1:o=f;var s=l.type,d=l.stateNode;if(!(l.flags&128)&&(typeof s.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(ut===null||!ut.has(d)))){l.flags|=65536,t&=-t,l.lanes|=t;var x=Ws(l,o,t);No(l,x);break e}}l=l.return}while(l!==null)}dc(n)}catch(b){t=b,W===n&&n!==null&&(W=n=n.return);continue}break}while(!0)}function cc(){var e=ri.current;return ri.current=ni,e===null?ni:e}function Fa(){(G===0||G===3||G===2)&&(G=4),J===null||!(Pt&268435455)&&!(wi&268435455)||lt(J,te)}function ai(e,t){var n=P;P|=2;var r=cc();(J!==e||te!==t)&&(Ve=null,Tt(e,t));do try{B2();break}catch(i){sc(e,i)}while(!0);if(wa(),P=n,ri.current=r,W!==null)throw Error(w(261));return J=null,te=0,G}function B2(){for(;W!==null;)hc(W)}function R2(){for(;W!==null&&!sh();)hc(W)}function hc(e){var t=gc(e.alternate,e,ye);e.memoizedProps=e.pendingProps,t===null?dc(e):W=t,za.current=null}function dc(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=z2(n,t),n!==null){n.flags&=32767,W=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{G=6,W=null;return}}else if(n=N2(n,t,ye),n!==null){W=n;return}if(t=t.sibling,t!==null){W=t;return}W=t=e}while(t!==null);G===0&&(G=5)}function Lt(e,t,n){var r=j,i=Me.transition;try{Me.transition=null,j=1,$2(e,t,n,r)}finally{Me.transition=i,j=r}return null}function $2(e,t,n,r){do nn();while(ot!==null);if(P&6)throw Error(w(327));n=e.finishedWork;var i=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(w(177));e.callbackNode=null,e.callbackPriority=0;var l=n.lanes|n.childLanes;if(yh(e,l),e===J&&(W=J=null,te=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||kr||(kr=!0,pc(Dr,function(){return nn(),null})),l=(n.flags&15990)!==0,n.subtreeFlags&15990||l){l=Me.transition,Me.transition=null;var a=j;j=1;var o=P;P|=4,za.current=null,O2(e,n),ac(n,e),l2(bl),Ur=!!vl,bl=vl=null,e.current=n,P2(n),ch(),P=o,j=a,Me.transition=l}else e.current=n;if(kr&&(kr=!1,ot=e,li=i),l=e.pendingLanes,l===0&&(ut=null),uh(n.stateNode),me(e,Q()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)i=t[n],r(i.value,{componentStack:i.stack,digest:i.digest});if(ii)throw ii=!1,e=Zl,Zl=null,e;return li&1&&e.tag!==0&&nn(),l=e.pendingLanes,l&1?e===Ul?Bn++:(Bn=0,Ul=e):Bn=0,_t(),null}function nn(){if(ot!==null){var e=Qf(li),t=Me.transition,n=j;try{if(Me.transition=null,j=16>e?16:e,ot===null)var r=!1;else{if(e=ot,ot=null,li=0,P&6)throw Error(w(331));var i=P;for(P|=4,k=e.current;k!==null;){var l=k,a=l.child;if(k.flags&16){var o=l.deletions;if(o!==null){for(var f=0;f<o.length;f++){var c=o[f];for(k=c;k!==null;){var m=k;switch(m.tag){case 0:case 11:case 15:jn(8,m,l)}var g=m.child;if(g!==null)g.return=m,k=g;else for(;k!==null;){m=k;var u=m.sibling,y=m.return;if(rc(m),m===c){k=null;break}if(u!==null){u.return=y,k=u;break}k=y}}}var p=l.alternate;if(p!==null){var _=p.child;if(_!==null){p.child=null;do{var N=_.sibling;_.sibling=null,_=N}while(_!==null)}}k=l}}if(l.subtreeFlags&2064&&a!==null)a.return=l,k=a;else e:for(;k!==null;){if(l=k,l.flags&2048)switch(l.tag){case 0:case 11:case 15:jn(9,l,l.return)}var h=l.sibling;if(h!==null){h.return=l.return,k=h;break e}k=l.return}}var s=e.current;for(k=s;k!==null;){a=k;var d=a.child;if(a.subtreeFlags&2064&&d!==null)d.return=a,k=d;else e:for(a=s;k!==null;){if(o=k,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:xi(9,o)}}catch(b){U(o,o.return,b)}if(o===a){k=null;break e}var x=o.sibling;if(x!==null){x.return=o.return,k=x;break e}k=o.return}}if(P=i,_t(),Ue&&typeof Ue.onPostCommitFiberRoot=="function")try{Ue.onPostCommitFiberRoot(si,e)}catch{}r=!0}return r}finally{j=n,Me.transition=t}}return!1}function Xo(e,t,n){t=sn(n,t),t=Qs(e,t,1),e=dt(e,t,1),t=se(),e!==null&&(nr(e,1,t),me(e,t))}function U(e,t,n){if(e.tag===3)Xo(e,e,n);else for(;t!==null;){if(t.tag===3){Xo(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ut===null||!ut.has(r))){e=sn(n,e),e=Ws(t,e,1),t=dt(t,e,1),e=se(),t!==null&&(nr(t,1,e),me(t,e));break}}t=t.return}}function I2(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=se(),e.pingedLanes|=e.suspendedLanes&n,J===e&&(te&n)===n&&(G===4||G===3&&(te&130023424)===te&&500>Q()-Oa?Tt(e,0):Aa|=n),me(e,t)}function uc(e,t){t===0&&(e.mode&1?(t=ur,ur<<=1,!(ur&130023424)&&(ur=4194304)):t=1);var n=se();e=qe(e,t),e!==null&&(nr(e,t,n),me(e,n))}function D2(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),uc(e,n)}function Z2(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(w(314))}r!==null&&r.delete(t),uc(e,n)}var gc;gc=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||ge.current)ue=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return ue=!1,T2(e,t,n);ue=!!(e.flags&131072)}else ue=!1,$&&t.flags&1048576&&ws(t,Kr,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Pr(e,t),e=t.pendingProps;var i=ln(t,oe.current);tn(t,n),i=Ca(null,t,r,e,i,n);var l=Ea();return t.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,pe(r)?(l=!0,Yr(t)):l=!1,t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,va(t),i.updater=mi,t.stateNode=i,i._reactInternals=t,zl(t,r,e,n),t=Pl(null,t,r,!0,l,n)):(t.tag=0,$&&l&&ga(t),fe(null,t,i,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Pr(e,t),e=t.pendingProps,i=r._init,r=i(r._payload),t.type=r,i=t.tag=H2(r),e=Pe(r,e),i){case 0:t=Ol(null,t,r,e,n);break e;case 1:t=Do(null,t,r,e,n);break e;case 11:t=$o(null,t,r,e,n);break e;case 14:t=Io(null,t,r,Pe(r.type,e),n);break e}throw Error(w(306,r,""))}return t;case 0:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Pe(r,i),Ol(e,t,r,i,n);case 1:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Pe(r,i),Do(e,t,r,i,n);case 3:e:{if(Xs(t),e===null)throw Error(w(387));r=t.pendingProps,l=t.memoizedState,i=l.element,Ss(e,t),Jr(t,r,null,n);var a=t.memoizedState;if(r=a.element,l.isDehydrated)if(l={element:r,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){i=sn(Error(w(423)),t),t=Zo(e,t,r,n,i);break e}else if(r!==i){i=sn(Error(w(424)),t),t=Zo(e,t,r,n,i);break e}else for(_e=ht(t.stateNode.containerInfo.firstChild),ve=t,$=!0,Fe=null,n=bs(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(an(),r===i){t=Je(e,t,n);break e}fe(e,t,r,n)}t=t.child}return t;case 5:return Ls(t),e===null&&Ml(t),r=t.type,i=t.pendingProps,l=e!==null?e.memoizedProps:null,a=i.children,kl(r,i)?a=null:l!==null&&kl(r,l)&&(t.flags|=32),Ks(e,t),fe(e,t,a,n),t.child;case 6:return e===null&&Ml(t),null;case 13:return qs(e,t,n);case 4:return ba(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=on(t,null,r,n):fe(e,t,r,n),t.child;case 11:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Pe(r,i),$o(e,t,r,i,n);case 7:return fe(e,t,t.pendingProps,n),t.child;case 8:return fe(e,t,t.pendingProps.children,n),t.child;case 12:return fe(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,i=t.pendingProps,l=t.memoizedProps,a=i.value,F(Xr,r._currentValue),r._currentValue=a,l!==null)if($e(l.value,a)){if(l.children===i.children&&!ge.current){t=Je(e,t,n);break e}}else for(l=t.child,l!==null&&(l.return=t);l!==null;){var o=l.dependencies;if(o!==null){a=l.child;for(var f=o.firstContext;f!==null;){if(f.context===r){if(l.tag===1){f=Ge(-1,n&-n),f.tag=2;var c=l.updateQueue;if(c!==null){c=c.shared;var m=c.pending;m===null?f.next=f:(f.next=m.next,m.next=f),c.pending=f}}l.lanes|=n,f=l.alternate,f!==null&&(f.lanes|=n),Tl(l.return,n,t),o.lanes|=n;break}f=f.next}}else if(l.tag===10)a=l.type===t.type?null:l.child;else if(l.tag===18){if(a=l.return,a===null)throw Error(w(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),Tl(a,n,t),a=l.sibling}else a=l.child;if(a!==null)a.return=l;else for(a=l;a!==null;){if(a===t){a=null;break}if(l=a.sibling,l!==null){l.return=a.return,a=l;break}a=a.return}l=a}fe(e,t,i.children,n),t=t.child}return t;case 9:return i=t.type,r=t.pendingProps.children,tn(t,n),i=Te(i),r=r(i),t.flags|=1,fe(e,t,r,n),t.child;case 14:return r=t.type,i=Pe(r,t.pendingProps),i=Pe(r.type,i),Io(e,t,r,i,n);case 15:return Ys(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Pe(r,i),Pr(e,t),t.tag=1,pe(r)?(e=!0,Yr(t)):e=!1,tn(t,n),Vs(t,r,i),zl(t,r,i,n),Pl(null,t,r,!0,e,n);case 19:return Js(e,t,n);case 22:return Gs(e,t,n)}throw Error(w(156,t.tag))};function pc(e,t){return Zf(e,t)}function U2(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ee(e,t,n,r){return new U2(e,t,n,r)}function Ba(e){return e=e.prototype,!(!e||!e.isReactComponent)}function H2(e){if(typeof e=="function")return Ba(e)?1:0;if(e!=null){if(e=e.$$typeof,e===na)return 11;if(e===ra)return 14}return 2}function pt(e,t){var n=e.alternate;return n===null?(n=Ee(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Br(e,t,n,r,i,l){var a=2;if(r=e,typeof e=="function")Ba(e)&&(a=1);else if(typeof e=="string")a=5;else e:switch(e){case It:return Nt(n.children,i,l,t);case ta:a=8,i|=8;break;case tl:return e=Ee(12,n,t,i|2),e.elementType=tl,e.lanes=l,e;case nl:return e=Ee(13,n,t,i),e.elementType=nl,e.lanes=l,e;case rl:return e=Ee(19,n,t,i),e.elementType=rl,e.lanes=l,e;case Lf:return yi(n,i,l,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case kf:a=10;break e;case Sf:a=9;break e;case na:a=11;break e;case ra:a=14;break e;case nt:a=16,r=null;break e}throw Error(w(130,e==null?e:typeof e,""))}return t=Ee(a,n,t,i),t.elementType=e,t.type=r,t.lanes=l,t}function Nt(e,t,n,r){return e=Ee(7,e,r,t),e.lanes=n,e}function yi(e,t,n,r){return e=Ee(22,e,r,t),e.elementType=Lf,e.lanes=n,e.stateNode={isHidden:!1},e}function Xi(e,t,n){return e=Ee(6,e,null,t),e.lanes=n,e}function qi(e,t,n){return t=Ee(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function V2(e,t,n,r,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ai(0),this.expirationTimes=Ai(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ai(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function Ra(e,t,n,r,i,l,a,o,f){return e=new V2(e,t,n,o,f),t===1?(t=1,l===!0&&(t|=8)):t=0,l=Ee(3,null,null,t),e.current=l,l.stateNode=e,l.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},va(l),e}function Q2(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:$t,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function mc(e){if(!e)return xt;e=e._reactInternals;e:{if(Bt(e)!==e||e.tag!==1)throw Error(w(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(pe(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(w(171))}if(e.tag===1){var n=e.type;if(pe(n))return ms(e,n,t)}return t}function xc(e,t,n,r,i,l,a,o,f){return e=Ra(n,r,!0,e,i,l,a,o,f),e.context=mc(null),n=e.current,r=se(),i=gt(n),l=Ge(r,i),l.callback=t??null,dt(n,l,i),e.current.lanes=i,nr(e,i,r),me(e,r),e}function _i(e,t,n,r){var i=t.current,l=se(),a=gt(i);return n=mc(n),t.context===null?t.context=n:t.pendingContext=n,t=Ge(l,a),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=dt(i,t,a),e!==null&&(Re(e,i,a,l),zr(e,i,a)),a}function oi(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function qo(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function $a(e,t){qo(e,t),(e=e.alternate)&&qo(e,t)}function W2(){return null}var wc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ia(e){this._internalRoot=e}vi.prototype.render=Ia.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(w(409));_i(e,t,null,null)};vi.prototype.unmount=Ia.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;jt(function(){_i(null,e,null,null)}),t[Xe]=null}};function vi(e){this._internalRoot=e}vi.prototype.unstable_scheduleHydration=function(e){if(e){var t=Gf();e={blockedOn:null,target:e,priority:t};for(var n=0;n<it.length&&t!==0&&t<it[n].priority;n++);it.splice(n,0,e),n===0&&Xf(e)}};function Da(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function bi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Jo(){}function Y2(e,t,n,r,i){if(i){if(typeof r=="function"){var l=r;r=function(){var c=oi(a);l.call(c)}}var a=xc(t,r,e,0,null,!1,!1,"",Jo);return e._reactRootContainer=a,e[Xe]=a.current,Qn(e.nodeType===8?e.parentNode:e),jt(),a}for(;i=e.lastChild;)e.removeChild(i);if(typeof r=="function"){var o=r;r=function(){var c=oi(f);o.call(c)}}var f=Ra(e,0,!1,null,null,!1,!1,"",Jo);return e._reactRootContainer=f,e[Xe]=f.current,Qn(e.nodeType===8?e.parentNode:e),jt(function(){_i(t,f,n,r)}),f}function ki(e,t,n,r,i){var l=n._reactRootContainer;if(l){var a=l;if(typeof i=="function"){var o=i;i=function(){var f=oi(a);o.call(f)}}_i(t,a,e,i)}else a=Y2(n,t,e,i,r);return oi(a)}Wf=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=En(t.pendingLanes);n!==0&&(aa(t,n|1),me(t,Q()),!(P&6)&&(cn=Q()+500,_t()))}break;case 13:jt(function(){var r=qe(e,1);if(r!==null){var i=se();Re(r,e,1,i)}}),$a(e,1)}};oa=function(e){if(e.tag===13){var t=qe(e,134217728);if(t!==null){var n=se();Re(t,e,134217728,n)}$a(e,134217728)}};Yf=function(e){if(e.tag===13){var t=gt(e),n=qe(e,t);if(n!==null){var r=se();Re(n,e,t,r)}$a(e,t)}};Gf=function(){return j};Kf=function(e,t){var n=j;try{return j=e,t()}finally{j=n}};ul=function(e,t,n){switch(t){case"input":if(al(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=ui(r);if(!i)throw Error(w(90));Ef(r),al(r,i)}}}break;case"textarea":Tf(e,n);break;case"select":t=n.value,t!=null&&Xt(e,!!n.multiple,t,!1)}};Ff=Pa;Bf=jt;var G2={usingClientEntryPoint:!1,Events:[ir,Ht,ui,Pf,jf,Pa]},Sn={findFiberByHostInstance:Ct,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},K2={bundleType:Sn.bundleType,version:Sn.version,rendererPackageName:Sn.rendererPackageName,rendererConfig:Sn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:et.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=If(e),e===null?null:e.stateNode},findFiberByHostInstance:Sn.findFiberByHostInstance||W2,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Sr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Sr.isDisabled&&Sr.supportsFiber)try{si=Sr.inject(K2),Ue=Sr}catch{}}ke.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=G2;ke.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Da(t))throw Error(w(200));return Q2(e,t,null,n)};ke.createRoot=function(e,t){if(!Da(e))throw Error(w(299));var n=!1,r="",i=wc;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=Ra(e,1,!1,null,null,n,!1,r,i),e[Xe]=t.current,Qn(e.nodeType===8?e.parentNode:e),new Ia(t)};ke.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(w(188)):(e=Object.keys(e).join(","),Error(w(268,e)));return e=If(t),e=e===null?null:e.stateNode,e};ke.flushSync=function(e){return jt(e)};ke.hydrate=function(e,t,n){if(!bi(t))throw Error(w(200));return ki(null,e,t,!0,n)};ke.hydrateRoot=function(e,t,n){if(!Da(e))throw Error(w(405));var r=n!=null&&n.hydratedSources||null,i=!1,l="",a=wc;if(n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),t=xc(t,null,e,1,n??null,i,!1,l,a),e[Xe]=t.current,Qn(e),r)for(e=0;e<r.length;e++)n=r[e],i=n._getVersion,i=i(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,i]:t.mutableSourceEagerHydrationData.push(n,i);return new vi(t)};ke.render=function(e,t,n){if(!bi(t))throw Error(w(200));return ki(null,e,t,!1,n)};ke.unmountComponentAtNode=function(e){if(!bi(e))throw Error(w(40));return e._reactRootContainer?(jt(function(){ki(null,null,e,!1,function(){e._reactRootContainer=null,e[Xe]=null})}),!0):!1};ke.unstable_batchedUpdates=Pa;ke.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!bi(n))throw Error(w(200));if(e==null||e._reactInternals===void 0)throw Error(w(38));return ki(e,t,n,!1,r)};ke.version="18.3.1-next-f1338f8080-20240426";function yc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(yc)}catch(e){console.error(e)}}yc(),yf.exports=ke;var X2=yf.exports,_c,ef=X2;_c=ef.createRoot,ef.hydrateRoot;const q2=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="64" height="64" viewBox="0 0 64 64">
  <!-- 벚꽃 한 송이 (꽃잎 끝이 살짝 갈라진 다섯 장) -->
  <defs>
    <path id="p" d="M0 -2 C-8 -8 -10 -19 -4.5 -25 L0 -21.5 L4.5 -25 C10 -19 8 -8 0 -2 Z"/>
  </defs>
  <g transform="translate(32 33)" stroke="#e27aa0" stroke-width="1.6" stroke-linejoin="round">
    <g fill="#ffd3e2">
      <use xlink:href="#p"/>
      <use xlink:href="#p" transform="rotate(72)"/>
      <use xlink:href="#p" transform="rotate(144)"/>
      <use xlink:href="#p" transform="rotate(216)"/>
      <use xlink:href="#p" transform="rotate(288)"/>
    </g>
  </g>
  <!-- 꽃잎 안쪽 진한 분홍 -->
  <g transform="translate(32 33)" fill="#f7a1c0" opacity=".8">
    <circle r="8"/>
  </g>
  <!-- 수술 -->
  <g transform="translate(32 33)" stroke="#d2557f" stroke-width="1.3" stroke-linecap="round">
    <path d="M0 0L0 -8M0 0L7.6 -2.5M0 0L4.7 6.5M0 0L-4.7 6.5M0 0L-7.6 -2.5"/>
  </g>
  <g transform="translate(32 33)" fill="#f4c542" stroke="#c9952a" stroke-width=".8">
    <circle cx="0" cy="-8.5" r="1.8"/>
    <circle cx="8.1" cy="-2.6" r="1.8"/>
    <circle cx="5" cy="6.9" r="1.8"/>
    <circle cx="-5" cy="6.9" r="1.8"/>
    <circle cx="-8.1" cy="-2.6" r="1.8"/>
  </g>
  <circle cx="32" cy="33" r="2.6" fill="#e2668f"/>
</svg>
`,J2=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="96" height="48" viewBox="0 0 96 48">
  <!-- 후원 카드 오른쪽 모서리용: branch.svg 좌우 반전 -->
  <defs>
    <path id="p" d="M0 -1 C-4 -4 -5 -9.5 -2.3 -12.5 L0 -10.7 L2.3 -12.5 C5 -9.5 4 -4 0 -1 Z"/>
    <g id="f">
      <g fill="#ffd3e2" stroke="#e27aa0" stroke-width="1" stroke-linejoin="round">
        <use xlink:href="#p"/>
        <use xlink:href="#p" transform="rotate(72)"/>
        <use xlink:href="#p" transform="rotate(144)"/>
        <use xlink:href="#p" transform="rotate(216)"/>
        <use xlink:href="#p" transform="rotate(288)"/>
      </g>
      <circle r="3.4" fill="#f7a1c0"/>
      <circle r="1.5" fill="#f4c542"/>
    </g>
  </defs>
  <g transform="translate(96 0) scale(-1 1)">
  <!-- 가지 -->
  <path d="M2 44 C22 40 38 34 56 24 C66 18 78 14 92 12" fill="none" stroke="#7a4a35" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M40 32 C44 24 46 18 52 12" fill="none" stroke="#7a4a35" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M70 17 C74 22 80 26 86 27" fill="none" stroke="#7a4a35" stroke-width="2" stroke-linecap="round"/>
  <!-- 잎 -->
  <g fill="#8cc98a" stroke="#4e9a52" stroke-width=".9">
    <path d="M28 38 C24 31 30 27 34 30 C35 34 32 37 28 38 Z"/>
    <path d="M62 21 C60 14 66 11 69 15 C69 19 66 21 62 21 Z"/>
  </g>
  <!-- 꽃 -->
  <use xlink:href="#f" transform="translate(52 12) scale(.95)"/>
  <use xlink:href="#f" transform="translate(18 40) scale(.8) rotate(20)"/>
  <use xlink:href="#f" transform="translate(86 27) scale(.75) rotate(-15)"/>
  <use xlink:href="#f" transform="translate(76 12) scale(.6) rotate(35)"/>
  <!-- 꽃봉오리 -->
  <g fill="#f08bb0" stroke="#d2557f" stroke-width=".8">
    <ellipse cx="40" cy="31" rx="2.6" ry="3.4" transform="rotate(-20 40 31)"/>
    <ellipse cx="92" cy="11" rx="2.2" ry="3" transform="rotate(60 92 11)"/>
  </g>
  </g>
</svg>
`,ed=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="96" height="48" viewBox="0 0 96 48">
  <!-- 후원 카드 모서리 장식: 꽃이 핀 벚나무 가지 -->
  <defs>
    <path id="p" d="M0 -1 C-4 -4 -5 -9.5 -2.3 -12.5 L0 -10.7 L2.3 -12.5 C5 -9.5 4 -4 0 -1 Z"/>
    <g id="f">
      <g fill="#ffd3e2" stroke="#e27aa0" stroke-width="1" stroke-linejoin="round">
        <use xlink:href="#p"/>
        <use xlink:href="#p" transform="rotate(72)"/>
        <use xlink:href="#p" transform="rotate(144)"/>
        <use xlink:href="#p" transform="rotate(216)"/>
        <use xlink:href="#p" transform="rotate(288)"/>
      </g>
      <circle r="3.4" fill="#f7a1c0"/>
      <circle r="1.5" fill="#f4c542"/>
    </g>
  </defs>
  <!-- 가지 -->
  <path d="M2 44 C22 40 38 34 56 24 C66 18 78 14 92 12" fill="none" stroke="#7a4a35" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M40 32 C44 24 46 18 52 12" fill="none" stroke="#7a4a35" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M70 17 C74 22 80 26 86 27" fill="none" stroke="#7a4a35" stroke-width="2" stroke-linecap="round"/>
  <!-- 잎 -->
  <g fill="#8cc98a" stroke="#4e9a52" stroke-width=".9">
    <path d="M28 38 C24 31 30 27 34 30 C35 34 32 37 28 38 Z"/>
    <path d="M62 21 C60 14 66 11 69 15 C69 19 66 21 62 21 Z"/>
  </g>
  <!-- 꽃 -->
  <use xlink:href="#f" transform="translate(52 12) scale(.95)"/>
  <use xlink:href="#f" transform="translate(18 40) scale(.8) rotate(20)"/>
  <use xlink:href="#f" transform="translate(86 27) scale(.75) rotate(-15)"/>
  <use xlink:href="#f" transform="translate(76 12) scale(.6) rotate(35)"/>
  <!-- 꽃봉오리 -->
  <g fill="#f08bb0" stroke="#d2557f" stroke-width=".8">
    <ellipse cx="40" cy="31" rx="2.6" ry="3.4" transform="rotate(-20 40 31)"/>
    <ellipse cx="92" cy="11" rx="2.2" ry="3" transform="rotate(60 92 11)"/>
  </g>
</svg>
`,td=`<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
  <!-- 후원 카드 바탕용 아주 연한 물방울 무늬 (타일) -->
  <g fill="#f08bb0" opacity=".13">
    <circle cx="10" cy="10" r="3.2"/>
    <circle cx="30" cy="30" r="3.2"/>
  </g>
  <g fill="#ffffff" opacity=".6">
    <circle cx="30" cy="10" r="1.6"/>
    <circle cx="10" cy="30" r="1.6"/>
  </g>
</svg>
`,nd=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="96" height="30" viewBox="0 0 96 30">
  <!-- 가로로 반복되는 꽃 가랜드 (구독 카드 위쪽) : 96px 마다 이어지도록 양 끝 높이를 맞춤 -->
  <defs>
    <path id="p" d="M0 -1 C-3.4 -3.6 -4.2 -8 -2 -10.6 L0 -9 L2 -10.6 C4.2 -8 3.4 -3.6 0 -1 Z"/>
    <g id="f">
      <g stroke-width="1" stroke-linejoin="round">
        <use xlink:href="#p"/>
        <use xlink:href="#p" transform="rotate(72)"/>
        <use xlink:href="#p" transform="rotate(144)"/>
        <use xlink:href="#p" transform="rotate(216)"/>
        <use xlink:href="#p" transform="rotate(288)"/>
      </g>
      <circle r="2.4" fill="#f4c542"/>
    </g>
  </defs>
  <path d="M0 4 Q24 16 48 4 Q72 16 96 4" fill="none" stroke="#8cc98a" stroke-width="2" stroke-linecap="round"/>
  <g fill="#8cc98a" stroke="#4e9a52" stroke-width=".8">
    <path d="M10 8 C7 4 11 1 13 4 C13 6 12 8 10 8 Z"/>
    <path d="M58 8 C55 4 59 1 61 4 C61 6 60 8 58 8 Z"/>
  </g>
  <use xlink:href="#f" transform="translate(24 14)" fill="#ffd3e2" stroke="#e27aa0"/>
  <use xlink:href="#f" transform="translate(72 14)" fill="#fff0c2" stroke="#e0a526"/>
  <use xlink:href="#f" transform="translate(40 9) scale(.6)" fill="#ffffff" stroke="#e27aa0"/>
  <use xlink:href="#f" transform="translate(88 9) scale(.6)" fill="#ffd3e2" stroke="#e27aa0"/>
</svg>
`,rd=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="64" height="64" viewBox="0 0 64 64">
  <!-- 구독 아이콘: 리본으로 묶은 벚꽃 꽃다발 -->
  <defs>
    <path id="p" d="M0 -1 C-4 -4 -4.9 -9.6 -2.4 -12.8 L0 -11 L2.4 -12.8 C4.9 -9.6 4 -4 0 -1 Z"/>
    <g id="f">
      <g stroke="#e27aa0" stroke-width="1.2" stroke-linejoin="round">
        <use xlink:href="#p"/>
        <use xlink:href="#p" transform="rotate(72)"/>
        <use xlink:href="#p" transform="rotate(144)"/>
        <use xlink:href="#p" transform="rotate(216)"/>
        <use xlink:href="#p" transform="rotate(288)"/>
      </g>
      <circle r="3.6" fill="#f7a1c0"/>
      <circle r="1.7" fill="#f4c542"/>
    </g>
  </defs>
  <ellipse cx="32" cy="60" rx="14" ry="2.6" fill="#000" opacity=".12"/>
  <!-- 줄기 -->
  <g stroke="#4e9a52" stroke-width="2.4" stroke-linecap="round">
    <path d="M32 58 L32 34"/>
    <path d="M30 58 L20 30"/>
    <path d="M34 58 L44 30"/>
  </g>
  <!-- 잎 -->
  <g fill="#8cc98a" stroke="#4e9a52" stroke-width="1">
    <path d="M24 38 C16 36 14 29 18 28 C22 30 24 34 24 38 Z"/>
    <path d="M40 38 C48 36 50 29 46 28 C42 30 40 34 40 38 Z"/>
  </g>
  <!-- 꽃 -->
  <use xlink:href="#f" transform="translate(19 24) rotate(-15)" fill="#ffd3e2"/>
  <use xlink:href="#f" transform="translate(45 24) rotate(20)" fill="#fff0f5"/>
  <use xlink:href="#f" transform="translate(32 16) scale(1.15)" fill="#ffc2d8"/>
  <!-- 리본 -->
  <path d="M32 46 C26 41 20 43 22 48 C24 51 29 49 32 46 Z" fill="#b48cff" stroke="#7d58c9" stroke-width="1.4" stroke-linejoin="round"/>
  <path d="M32 46 C38 41 44 43 42 48 C40 51 35 49 32 46 Z" fill="#b48cff" stroke="#7d58c9" stroke-width="1.4" stroke-linejoin="round"/>
  <path d="M30 47 L26 56 M34 47 L38 56" stroke="#7d58c9" stroke-width="2.2" stroke-linecap="round"/>
  <circle cx="32" cy="46.5" r="2.8" fill="#9b72e8" stroke="#7d58c9" stroke-width="1.2"/>
</svg>
`,id=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="64" height="64" viewBox="0 0 64 64">
  <!-- 후원 아이콘: 벚꽃 한 송이를 얹은 분홍 선물 상자 -->
  <defs>
    <path id="p" d="M0 -1 C-4.6 -4.6 -5.6 -11 -2.7 -14.6 L0 -12.6 L2.7 -14.6 C5.6 -11 4.6 -4.6 0 -1 Z"/>
  </defs>
  <ellipse cx="32" cy="59" rx="20" ry="3" fill="#000" opacity=".12"/>
  <rect x="10" y="30" width="44" height="27" rx="4" fill="#f7a1c0" stroke="#c44a7a" stroke-width="2"/>
  <rect x="10" y="30" width="44" height="6" fill="#ef86ad"/>
  <rect x="6" y="22" width="52" height="11" rx="3.5" fill="#ffb8d1" stroke="#c44a7a" stroke-width="2"/>
  <rect x="9" y="24" width="46" height="3" rx="1.5" fill="#fff" opacity=".5"/>
  <rect x="27" y="22" width="10" height="35" fill="#fff6fa" stroke="#e27aa0" stroke-width="1.6"/>
  <!-- 상자 위 벚꽃 -->
  <g transform="translate(32 15)">
    <g fill="#ffe4ee" stroke="#e27aa0" stroke-width="1.4" stroke-linejoin="round">
      <use xlink:href="#p"/>
      <use xlink:href="#p" transform="rotate(72)"/>
      <use xlink:href="#p" transform="rotate(144)"/>
      <use xlink:href="#p" transform="rotate(216)"/>
      <use xlink:href="#p" transform="rotate(288)"/>
    </g>
    <circle r="4.6" fill="#f7a1c0"/>
    <circle r="2.2" fill="#f4c542" stroke="#c9952a" stroke-width=".8"/>
  </g>
  <!-- 잎 -->
  <path d="M42 22 C46 16 53 16 54 19 C52 23 47 24 42 22 Z" fill="#8cc98a" stroke="#4e9a52" stroke-width="1.2"/>
  <!-- 반짝 -->
  <path d="M54 34 L55.2 37.5 L58.7 38.8 L55.2 40.1 L54 43.6 L52.8 40.1 L49.3 38.8 L52.8 37.5 Z" fill="#fff" opacity=".9"/>
  <circle cx="16" cy="46" r="1.6" fill="#fff" opacity=".6"/>
</svg>
`,ld=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="120" height="30" viewBox="0 0 120 30">
  <!-- 프레임 바닥: 소복이 쌓인 꽃잎과 풀 (가로로 이어지는 타일) -->
  <defs>
    <path id="p" d="M0 0 C-3 -2.4 -3.9 -6.6 -1.6 -9 L0 -7.6 L1.6 -9 C3.9 -6.6 3 -2.4 0 0 Z"/>
  </defs>
  <path d="M0 16 C20 10 40 12 60 16 C80 20 100 12 120 16 V30 H0 Z" fill="#a9d99a"/>
  <path d="M0 21 C25 17 45 19 65 22 C85 25 105 19 120 21 V30 H0 Z" fill="#8cc98a"/>
  <g fill="#ffc2d8" stroke="#e27aa0" stroke-width=".6">
    <use xlink:href="#p" transform="translate(12 20) rotate(80)"/>
    <use xlink:href="#p" transform="translate(30 17) rotate(-40)"/>
    <use xlink:href="#p" transform="translate(52 22) rotate(150)"/>
    <use xlink:href="#p" transform="translate(74 19) rotate(20)"/>
    <use xlink:href="#p" transform="translate(96 22) rotate(-110)"/>
    <use xlink:href="#p" transform="translate(112 18) rotate(60)"/>
  </g>
</svg>
`,ad=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="64" height="64" viewBox="0 0 64 64">
  <!-- 말풍선·구독 카드 배경용 아주 연한 흩날리는 꽃잎 (타일) -->
  <defs>
    <path id="p" d="M0 0 C-4 -3 -5 -9 -2 -12 L0 -10 L2 -12 C5 -9 4 -3 0 0 Z"/>
  </defs>
  <g fill="#f08bb0" opacity=".22">
    <use xlink:href="#p" transform="translate(14 20) rotate(-25)"/>
    <use xlink:href="#p" transform="translate(48 46) rotate(40) scale(.8)"/>
    <use xlink:href="#p" transform="translate(50 14) rotate(110) scale(.6)"/>
    <use xlink:href="#p" transform="translate(18 54) rotate(200) scale(.65)"/>
  </g>
  <g fill="#f08bb0" opacity=".18">
    <circle cx="34" cy="32" r="1.3"/>
    <circle cx="60" cy="32" r="1"/>
    <circle cx="4" cy="40" r="1"/>
  </g>
</svg>
`,od=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="120" height="120" viewBox="0 0 120 120">
  <!-- 프레임 배경: 멀리 흩날리는 작은 꽃잎 (위아래로 이어지는 타일) -->
  <defs>
    <path id="p" d="M0 0 C-3 -2.4 -3.9 -6.6 -1.6 -9 L0 -7.6 L1.6 -9 C3.9 -6.6 3 -2.4 0 0 Z"/>
  </defs>
  <g fill="#ffd3e2" opacity=".75">
    <use xlink:href="#p" transform="translate(14 16) rotate(20)"/>
    <use xlink:href="#p" transform="translate(80 10) rotate(-60)"/>
    <use xlink:href="#p" transform="translate(52 48) rotate(130)"/>
    <use xlink:href="#p" transform="translate(104 64) rotate(70)"/>
    <use xlink:href="#p" transform="translate(22 86) rotate(-120)"/>
    <use xlink:href="#p" transform="translate(70 104) rotate(200)"/>
  </g>
</svg>
`,fd=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="200" height="200" viewBox="0 0 200 200">
  <!-- 프레임 배경: 가까이 흩날리는 큰 꽃잎 (위아래로 이어지는 타일) -->
  <defs>
    <path id="p" d="M0 0 C-5 -4 -6.5 -11 -2.6 -15 L0 -12.6 L2.6 -15 C6.5 -11 5 -4 0 0 Z"/>
  </defs>
  <g stroke="#e27aa0" stroke-width=".8">
    <use xlink:href="#p" fill="#ffc2d8" transform="translate(30 30) rotate(-30)"/>
    <use xlink:href="#p" fill="#ffd9e6" transform="translate(150 70) rotate(50) scale(.85)"/>
    <use xlink:href="#p" fill="#ffb3cf" transform="translate(95 125) rotate(160) scale(1.05)"/>
    <use xlink:href="#p" fill="#ffd9e6" transform="translate(175 175) rotate(-80) scale(.75)"/>
    <use xlink:href="#p" fill="#ffc2d8" transform="translate(45 175) rotate(100) scale(.9)"/>
  </g>
</svg>
`,sd=`<svg xmlns="http://www.w3.org/2000/svg" width="72" height="48" viewBox="0 0 72 48">
  <!-- 호랑가시나무 잎 두 장 + 빨간 열매 세 개 (후원 카드 모서리 장식) -->
  <g stroke="#1d5a34" stroke-width="1.5" stroke-linejoin="round">
    <path fill="#2f8a4e" d="M36 30 C30 26 26 28 22 24 C20 27 16 26 14 23 C13 27 9 27 6 25 C8 29 6 32 3 33 C9 36 15 37 21 37 C27 37 32 34 36 30 Z"/>
    <path fill="#3aa35d" d="M36 30 C42 26 46 28 50 24 C52 27 56 26 58 23 C59 27 63 27 66 25 C64 29 66 32 69 33 C63 36 57 37 51 37 C45 37 40 34 36 30 Z"/>
  </g>
  <g fill="none" stroke="#a8e0b8" stroke-width="1.2" stroke-linecap="round" opacity=".8">
    <path d="M33 31 C24 33 15 33 8 31"/>
    <path d="M39 31 C48 33 57 33 64 31"/>
  </g>
  <g stroke="#8e1b25" stroke-width="1.2">
    <circle cx="30" cy="24" r="6" fill="#d6343f"/>
    <circle cx="42" cy="24" r="6" fill="#e2434d"/>
    <circle cx="36" cy="15" r="6" fill="#c92c37"/>
  </g>
  <g fill="#fff" opacity=".85">
    <circle cx="28" cy="22" r="1.8"/>
    <circle cx="40" cy="22" r="1.8"/>
    <circle cx="34" cy="13" r="1.8"/>
  </g>
</svg>
`,cd=`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <!-- 후원 아이콘: 금색 리본 선물 상자 -->
  <ellipse cx="32" cy="59" rx="20" ry="3" fill="#000" opacity=".12"/>
  <!-- 상자 몸통 -->
  <rect x="10" y="28" width="44" height="29" rx="4" fill="#d6343f" stroke="#8e1b25" stroke-width="2"/>
  <rect x="10" y="28" width="44" height="7" fill="#b8232f"/>
  <!-- 뚜껑 -->
  <rect x="6" y="20" width="52" height="11" rx="3.5" fill="#e2434d" stroke="#8e1b25" stroke-width="2"/>
  <rect x="9" y="22" width="46" height="3" rx="1.5" fill="#fff" opacity=".35"/>
  <!-- 세로 리본 -->
  <rect x="27" y="20" width="10" height="37" fill="#f4c542" stroke="#b98a12" stroke-width="1.6"/>
  <rect x="29" y="21" width="2.5" height="35" fill="#fff" opacity=".45"/>
  <!-- 나비 리본 -->
  <path d="M32 20 C24 8 12 9 14 16 C15 21 25 21 32 20 Z" fill="#f4c542" stroke="#b98a12" stroke-width="1.8" stroke-linejoin="round"/>
  <path d="M32 20 C40 8 52 9 50 16 C49 21 39 21 32 20 Z" fill="#f4c542" stroke="#b98a12" stroke-width="1.8" stroke-linejoin="round"/>
  <path d="M19 14 C22 13 26 15 29 18" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>
  <circle cx="32" cy="19.5" r="4.2" fill="#e8b22f" stroke="#b98a12" stroke-width="1.6"/>
  <!-- 반짝 -->
  <path d="M54 6 L55.4 10 L59.5 11.5 L55.4 13 L54 17 L52.6 13 L48.5 11.5 L52.6 10 Z" fill="#fff6c8" stroke="#e0a526" stroke-width="1"/>
  <circle cx="16" cy="44" r="1.6" fill="#fff" opacity=".5"/>
  <circle cx="46" cy="48" r="1.6" fill="#fff" opacity=".5"/>
</svg>
`,hd=`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <!-- 구독 아이콘: 별 달린 크리스마스 트리 -->
  <ellipse cx="32" cy="60" rx="18" ry="3" fill="#000" opacity=".12"/>
  <!-- 기둥 -->
  <rect x="27" y="49" width="10" height="9" rx="2" fill="#8a5a33" stroke="#5c3a1f" stroke-width="1.8"/>
  <!-- 트리 3단 -->
  <g stroke="#1d5a34" stroke-width="2" stroke-linejoin="round">
    <path d="M32 30 L52 51 H12 Z" fill="#2f8a4e"/>
    <path d="M32 20 L47 39 H17 Z" fill="#3aa35d"/>
    <path d="M32 11 L42 27 H22 Z" fill="#45b86a"/>
  </g>
  <!-- 눈 덮인 끝 -->
  <g fill="#fff" opacity=".9">
    <path d="M14 50 Q20 46 24 50 Q28 46 32 50 Q36 46 40 50 Q44 46 50 50 Z"/>
    <path d="M19 38 Q24 35 28 38 Q32 35 36 38 Q40 35 45 38 Z"/>
  </g>
  <!-- 오너먼트 -->
  <circle cx="25" cy="44" r="2.8" fill="#d6343f" stroke="#8e1b25" stroke-width="1"/>
  <circle cx="39" cy="45" r="2.8" fill="#f4c542" stroke="#b98a12" stroke-width="1"/>
  <circle cx="33" cy="33" r="2.6" fill="#6fb3e6" stroke="#3d7fb3" stroke-width="1"/>
  <circle cx="28" cy="25" r="2.2" fill="#f4c542" stroke="#b98a12" stroke-width="1"/>
  <circle cx="37" cy="23" r="2.2" fill="#d6343f" stroke="#8e1b25" stroke-width="1"/>
  <!-- 꼭대기 별 -->
  <path d="M32 1.5 L34.6 7.4 L41 8 L36.1 12.2 L37.6 18.5 L32 15.2 L26.4 18.5 L27.9 12.2 L23 8 L29.4 7.4 Z" fill="#f4c542" stroke="#b98a12" stroke-width="1.6" stroke-linejoin="round"/>
  <circle cx="30.6" cy="8.6" r="1.2" fill="#fff" opacity=".8"/>
</svg>
`,dd=`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="30" viewBox="0 0 96 30">
  <!-- 가로로 반복되는 반짝이 전구 줄 (구독 카드 위쪽) : 96px 마다 이어지도록 양 끝 높이를 맞춤 -->
  <path d="M0 4 Q24 16 48 4 Q72 16 96 4" fill="none" stroke="#2b5a3a" stroke-width="2" stroke-linecap="round"/>
  <g stroke="#2b5a3a" stroke-width="1.2">
    <rect x="21" y="8.5" width="6" height="4" rx="1" fill="#6b7d70"/>
    <rect x="69" y="8.5" width="6" height="4" rx="1" fill="#6b7d70"/>
  </g>
  <!-- 전구: 빨강 / 금색 -->
  <path d="M24 12 C19 15 19 22 24 26 C29 22 29 15 24 12 Z" fill="#e2434d" stroke="#9e1f2a" stroke-width="1.2"/>
  <path d="M72 12 C67 15 67 22 72 26 C77 22 77 15 72 12 Z" fill="#f4c542" stroke="#b98a12" stroke-width="1.2"/>
  <ellipse cx="22.3" cy="17" rx="1.3" ry="2.6" fill="#fff" opacity=".75"/>
  <ellipse cx="70.3" cy="17" rx="1.3" ry="2.6" fill="#fff" opacity=".75"/>
  <!-- 은은한 빛 번짐 -->
  <circle cx="24" cy="19" r="9" fill="#ff6b74" opacity=".12"/>
  <circle cx="72" cy="19" r="9" fill="#ffd866" opacity=".14"/>
</svg>
`,ud=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="120" height="60" viewBox="0 0 120 60">
  <!-- 프레임 바닥: 눈 쌓인 소나무 숲 (가로로 이어지는 타일) -->
  <defs>
    <g id="t">
      <path d="M0 -26 L9 -12 H5 L12 0 H-12 L-5 -12 H-9 Z" fill="#1f5a3a"/>
      <path d="M0 -26 L4 -20 C2 -19 -2 -19 -4 -20 Z M-5 -12 L5 -12 L7 -9 C3 -8 -3 -8 -7 -9 Z" fill="#ffffff" opacity=".9"/>
      <rect x="-1.5" y="0" width="3" height="4" fill="#4a3020"/>
    </g>
  </defs>
  <use xlink:href="#t" transform="translate(18 48) scale(1.05)"/>
  <use xlink:href="#t" transform="translate(44 50) scale(.75)"/>
  <use xlink:href="#t" transform="translate(76 47) scale(1.2)"/>
  <use xlink:href="#t" transform="translate(104 50) scale(.8)"/>
  <!-- 눈 언덕 -->
  <path d="M0 50 C20 44 40 46 60 50 C80 54 100 46 120 50 V60 H0 Z" fill="#eaf3fb"/>
  <path d="M0 54 C25 50 45 52 65 55 C85 58 105 52 120 54 V60 H0 Z" fill="#ffffff"/>
</svg>
`,gd=`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
  <!-- 후원 카드 바탕용 아주 연한 빨강·초록 체크 (타일). 글자를 방해하지 않게 투명도 낮게 -->
  <g opacity=".09">
    <rect x="0" y="8" width="48" height="10" fill="#d6343f"/>
    <rect x="8" y="0" width="10" height="48" fill="#d6343f"/>
    <rect x="0" y="32" width="48" height="4" fill="#2f7a4a"/>
    <rect x="32" y="0" width="4" height="48" fill="#2f7a4a"/>
  </g>
  <g opacity=".14" stroke="#e0a526" stroke-width="1">
    <path d="M0 24.5H48M24.5 0V48"/>
  </g>
</svg>
`,pd=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="64" height="64" viewBox="0 0 64 64">
  <!-- 말풍선 배경용 아주 연한 눈송이 반복 패턴 (타일) -->
  <defs>
    <g id="f" stroke="#8fbfe3" stroke-width="1.6" stroke-linecap="round" fill="none">
      <path d="M0 -7V7M-6.06 -3.5L6.06 3.5M-6.06 3.5L6.06 -3.5"/>
      <path d="M-2 -5.2L0 -3.4L2 -5.2M-2 5.2L0 3.4L2 5.2"/>
    </g>
  </defs>
  <g opacity=".28">
    <use xlink:href="#f" transform="translate(14 16)"/>
    <use xlink:href="#f" transform="translate(46 44) scale(.75) rotate(15)"/>
    <use xlink:href="#f" transform="translate(50 12) scale(.5)"/>
    <use xlink:href="#f" transform="translate(16 52) scale(.55) rotate(30)"/>
  </g>
  <g fill="#8fbfe3" opacity=".3">
    <circle cx="32" cy="30" r="1.4"/>
    <circle cx="60" cy="30" r="1"/>
    <circle cx="34" cy="58" r="1.2"/>
    <circle cx="4" cy="36" r="1"/>
  </g>
</svg>
`,md=`<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60">
  <!-- 카드·프레임 오른쪽 아래 황동 아르데코 모서리 (계단 꺾쇠 + 마름모) -->
  <g transform="rotate(180 30 30)">
  <g fill="none" stroke="#c9a063" stroke-width="2" stroke-linecap="square">
    <path d="M3 57 V3 H57"/>
    <path d="M9 44 V9 H44" stroke-width="1.2" opacity=".8"/>
    <path d="M15 30 V21 H21 V15 H30" stroke-width="1.6"/>
  </g>
  <path d="M15 9 L18 12 L15 15 L12 12 Z M9 15" fill="#c9a063"/>
  <g fill="#c9a063"><rect x="1" y="1" width="4" height="4"/><rect x="55" y="1" width="3" height="3"/><rect x="1" y="55" width="3" height="3"/></g>
</g>
</svg>
`,xd=`<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60">
  <!-- 카드·프레임 왼쪽 위 황동 아르데코 모서리 (계단 꺾쇠 + 마름모) -->
  <g fill="none" stroke="#c9a063" stroke-width="2" stroke-linecap="square">
    <path d="M3 57 V3 H57"/>
    <path d="M9 44 V9 H44" stroke-width="1.2" opacity=".8"/>
    <path d="M15 30 V21 H21 V15 H30" stroke-width="1.6"/>
  </g>
  <path d="M15 9 L18 12 L15 15 L12 12 Z M9 15" fill="#c9a063"/>
  <g fill="#c9a063"><rect x="1" y="1" width="4" height="4"/><rect x="55" y="1" width="3" height="3"/><rect x="1" y="55" width="3" height="3"/></g>
</svg>
`,wd=`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
  <!-- 프레임 배경: 천천히 내려오는 금가루 (위아래 이어지는 타일) -->
  <g fill="#f0d68c">
    <circle cx="30" cy="25" r="1.8" opacity=".8"/><circle cx="140" cy="60" r="1.3" opacity=".6"/>
    <circle cx="90" cy="120" r="2" opacity=".7"/><circle cx="180" cy="170" r="1.4" opacity=".7"/>
    <circle cx="55" cy="175" r="1.2" opacity=".5"/><circle cx="170" cy="110" r="1" opacity=".6"/>
    <path d="M110 30 L111 33 L114 34 L111 35 L110 38 L109 35 L106 34 L109 33 Z" opacity=".85"/>
    <path d="M20 100 L21 103 L24 104 L21 105 L20 108 L19 105 L16 104 L19 103 Z" opacity=".7"/>
  </g>
</svg>
`,yd=`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <!-- 후원 아이콘: 남색 리본이 달린 월계수 금메달 -->
  <defs>
    <radialGradient id="g" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#fff2c4"/><stop offset=".5" stop-color="#e6c06a"/><stop offset="1" stop-color="#a8792c"/></radialGradient>
  </defs>
  <path d="M20 2 H30 L34 20 H26 Z" fill="#1c2b4a"/>
  <path d="M44 2 H34 L30 20 H38 Z" fill="#2b4470"/>
  <circle cx="32" cy="39" r="21" fill="url(#g)" stroke="#8a6224" stroke-width="2"/>
  <circle cx="32" cy="39" r="15.5" fill="none" stroke="#8a6224" stroke-width="1.2" opacity=".7"/>
  <g fill="#8a6224" opacity=".85">
    <path d="M22 46 q-3 -6 0 -13 q2 6 0 13z"/><path d="M24.5 50 q-5 -3 -6 -9 q5 3 6 9z"/><path d="M23 39 q-4 -4 -3 -10 q4 4 3 10z"/>
    <path d="M42 46 q3 -6 0 -13 q-2 6 0 13z"/><path d="M39.5 50 q5 -3 6 -9 q-5 3 -6 9z"/><path d="M41 39 q4 -4 3 -10 q-4 4 -3 10z"/>
  </g>
  <path d="M32 31 L34.2 36.4 L40 36.8 L35.6 40.4 L37 46 L32 43 L27 46 L28.4 40.4 L24 36.8 L29.8 36.4 Z" fill="#fff6dc" stroke="#8a6224" stroke-width="1"/>
</svg>
`,_d=`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <!-- 구독 아이콘: 남색 방패에 황동 테두리와 별 (문장) -->
  <defs>
    <linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2d79a"/><stop offset="1" stop-color="#a8793a"/></linearGradient>
    <linearGradient id="n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b4470"/><stop offset="1" stop-color="#121e38"/></linearGradient>
  </defs>
  <path d="M32 4 L56 12 V30 C56 45 46 55 32 60 C18 55 8 45 8 30 V12 Z" fill="url(#b)"/>
  <path d="M32 9 L51 15.5 V30 C51 42 43 50.5 32 55 C21 50.5 13 42 13 30 V15.5 Z" fill="url(#n)"/>
  <path d="M13 26 H51" stroke="#c9a063" stroke-width="1.4" opacity=".6"/>
  <path d="M32 21 L35 29.2 L43.6 29.4 L36.8 34.6 L39.2 42.8 L32 38 L24.8 42.8 L27.2 34.6 L20.4 29.4 L29 29.2 Z" fill="url(#b)" stroke="#6e4f1c" stroke-width=".8"/>
</svg>
`,vd=`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
  <!-- 말풍선·카드·프레임 배경용 연한 금색 세로 줄무늬 (정장 핀스트라이프, 타일) -->
  <rect x="11.5" y="0" width="1" height="24" fill="#c9a063" opacity=".12"/>
</svg>
`,bd=`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="44" viewBox="0 0 24 44">
  <!-- 말풍선 아래 매달린 장식 줄: 왕관 -->
  <path d="M12 0 V20" stroke="#ffffff" stroke-width="1.6" stroke-dasharray="2 2.4" opacity=".9"/>
  <circle cx="12" cy="20" r="1.8" fill="#ffffff"/>
  <path d="M3 26 L7.5 31 L12 23 L16.5 31 L21 26 L19.5 38 H4.5 Z" fill="#ffe680" stroke="#ffffff" stroke-width="1.4" stroke-linejoin="round"/><circle cx="12" cy="33" r="1.8" fill="#ff8fbf"/>
</svg>
`,kd=`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="44" viewBox="0 0 24 44">
  <!-- 말풍선 아래 매달린 장식 줄: 물방울 -->
  <path d="M12 0 V20" stroke="#ffffff" stroke-width="1.6" stroke-dasharray="2 2.4" opacity=".9"/>
  <circle cx="12" cy="20" r="1.8" fill="#ffffff"/>
  <path d="M12 22 C16 28 19 31 19 35 C19 39 16 42 12 42 C8 42 5 39 5 35 C5 31 8 28 12 22 Z" fill="#b8f0e6" stroke="#ffffff" stroke-width="1.4"/><path d="M9 35 C9 33 10 32 11 31" stroke="#ffffff" stroke-width="1.4" fill="none" stroke-linecap="round"/>
</svg>
`,Sd=`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="44" viewBox="0 0 24 44">
  <!-- 말풍선 아래 매달린 장식 줄: 하트 -->
  <path d="M12 0 V20" stroke="#ffffff" stroke-width="1.6" stroke-dasharray="2 2.4" opacity=".9"/>
  <circle cx="12" cy="20" r="1.8" fill="#ffffff"/>
  <path d="M12 41 C4 35 1.5 31 1.5 27.5 C1.5 24 4 22 7 22 C9.2 22 11 23.3 12 25 C13 23.3 14.8 22 17 22 C20 22 22.5 24 22.5 27.5 C22.5 31 20 35 12 41 Z" fill="#ffb3d1" stroke="#ffffff" stroke-width="1.4" stroke-linejoin="round"/>
</svg>
`,Ld=`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="44" viewBox="0 0 24 44">
  <!-- 말풍선 아래 매달린 장식 줄: 별 -->
  <path d="M12 0 V20" stroke="#ffffff" stroke-width="1.6" stroke-dasharray="2 2.4" opacity=".9"/>
  <circle cx="12" cy="20" r="1.8" fill="#ffffff"/>
  <path d="M12 22 L14.6 28.6 L21.6 29 L16.2 33.4 L18 40.2 L12 36.4 L6 40.2 L7.8 33.4 L2.4 29 L9.4 28.6 Z" fill="#fff3a8" stroke="#ffffff" stroke-width="1.4" stroke-linejoin="round"/>
</svg>
`,Cd=`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="50" viewBox="0 0 160 50">
  <!-- 카드·프레임 바닥: 겹겹이 쌓인 구름 (가로 타일) -->
  <path d="M0 50 V26 C10 14 24 14 30 22 C36 8 58 8 64 22 C72 12 90 12 96 24 C104 10 126 10 132 22 C140 14 154 16 160 26 V50 Z" fill="#ffffff" opacity=".35"/>
  <path d="M0 50 V36 C12 26 26 28 32 34 C42 24 58 24 66 34 C76 26 92 26 100 35 C110 26 128 26 136 34 C144 28 156 30 160 36 V50 Z" fill="#ffffff" opacity=".55"/>
</svg>
`,Ed=`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="24" viewBox="0 0 80 24">
  <!-- 말풍선 아래쪽 안에 깔리는 몽글몽글 구름 띠 (가로 타일) -->
  <path d="M0 24 V14 C6 6 14 6 18 12 C22 4 34 3 38 12 C42 6 52 6 56 13 C60 5 72 5 76 12 C78 10 80 11 80 12 V24 Z" fill="#ffffff" opacity=".38"/>
  <path d="M0 24 V19 C8 13 16 14 20 18 C26 12 36 12 40 18 C46 13 56 13 60 18 C66 12 76 13 80 19 V24 Z" fill="#ffffff" opacity=".45"/>
</svg>
`,Md=`<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 72 72">
  <!-- 구독 아이콘: 하트가 그려진 연보라 줄무늬 열기구 (작은 구름 사이로 떠오름) -->
  <defs>
    <clipPath id="b"><path d="M36 4 C52 4 60 15 60 26 C60 38 46 46 42 52 H30 C26 46 12 38 12 26 C12 15 20 4 36 4 Z"/></clipPath>
  </defs>
  <g clip-path="url(#b)">
    <rect x="0" y="0" width="72" height="60" fill="#b9a8ff"/>
    <path d="M24 0 C18 20 22 40 30 56 H36 V0 Z" fill="#ffffff"/>
    <path d="M48 0 C54 20 50 40 42 56 H36 V0 Z" fill="#d9ceff"/>
    <rect x="0" y="0" width="72" height="16" fill="#ffffff" opacity=".18"/>
  </g>
  <path d="M36 4 C52 4 60 15 60 26 C60 38 46 46 42 52 H30 C26 46 12 38 12 26 C12 15 20 4 36 4 Z" fill="none" stroke="#7a63ec" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M36 32 c-5.6 -4.2 -7.6 -6.6 -7.6 -9.2 c0 -2.1 1.6 -3.6 3.6 -3.6 c1.7 0 3 .9 4 2.2 c1 -1.3 2.3 -2.2 4 -2.2 c2 0 3.6 1.5 3.6 3.6 c0 2.6 -2 5 -7.6 9.2 z" fill="#ff7fa8" stroke="#ffffff" stroke-width="1.6" paint-order="stroke"/>
  <path d="M30 52 L31 58 M42 52 L41 58" stroke="#7a63ec" stroke-width="1.6"/>
  <rect x="29" y="57" width="14" height="9" rx="2" fill="#f2c28a" stroke="#a8692e" stroke-width="1.8"/>
  <path d="M29.5 60.5 H42.5" stroke="#a8692e" stroke-width="1.2"/>
  <path d="M6 58 C2 58 1.5 53 5 52 C5 48 10 46 13 49 C15 45 21 46 21 50 C25 50 25 58 20 58 Z" fill="#ffffff" stroke="#9fcfff" stroke-width="1.8" stroke-linejoin="round"/>
  <path d="M54 66 C50.5 66 50 61.5 53 61 C53 57.5 57.5 56 60 58.5 C62 55 67 56 67 59.5 C70.5 59.5 70.5 66 66 66 Z" fill="#ffffff" stroke="#9fcfff" stroke-width="1.8" stroke-linejoin="round"/>
  <path d="M62 8 C62.6 12 63.6 13 67.6 13.6 C63.6 14.2 62.6 15.2 62 19.2 C61.4 15.2 60.4 14.2 56.4 13.6 C60.4 13 61.4 12 62 8 Z" fill="#fff3a8" stroke="#ffffff" stroke-width="1"/>
</svg>
`,Td=`<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 72 72">
  <!-- 후원 아이콘: 무지개를 등에 업은 웃는 구름이 하트 비를 뿌림 -->
  <g fill="none" stroke-linecap="round" stroke-width="4.2">
    <path d="M12 38 A24 24 0 0 1 60 38" stroke="#ff9fb8"/>
    <path d="M17 38 A19 19 0 0 1 55 38" stroke="#ffd86b"/>
    <path d="M22 38 A14 14 0 0 1 50 38" stroke="#8fe0c8"/>
  </g>
  <path d="M19 48 C10 48 8 38 15 35 C14 27 23 22 29 27 C32 18 46 17 49 26 C56 23 63 29 61 36 C67 38 66 48 58 48 Z" fill="#ffffff" stroke="#7fbcf5" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M20 34 C21 31 24 30 26 31" fill="none" stroke="#d6ecff" stroke-width="2.4" stroke-linecap="round"/>
  <g fill="#3f6fb8"><path d="M30 37 q2 -2.4 4 0" stroke="#3f6fb8" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M41 37 q2 -2.4 4 0" stroke="#3f6fb8" stroke-width="2" fill="none" stroke-linecap="round"/></g>
  <path d="M35 41 q2.5 2.4 5 0" fill="none" stroke="#3f6fb8" stroke-width="2" stroke-linecap="round"/>
  <g fill="#ffb3cf" opacity=".85"><ellipse cx="27.5" cy="41" rx="3" ry="1.8"/><ellipse cx="47.5" cy="41" rx="3" ry="1.8"/></g>
  <g fill="#ff7fa8" stroke="#ffffff" stroke-width="1.4" paint-order="stroke">
    <path d="M24 64 c-4 -3 -5.5 -4.8 -5.5 -6.6 c0 -1.5 1.2 -2.6 2.6 -2.6 c1.2 0 2.2 .7 2.9 1.6 c.7 -.9 1.7 -1.6 2.9 -1.6 c1.4 0 2.6 1.1 2.6 2.6 c0 1.8 -1.5 3.6 -5.5 6.6 z"/>
    <path d="M48 68 c-3.2 -2.4 -4.4 -3.8 -4.4 -5.3 c0 -1.2 1 -2.1 2.1 -2.1 c1 0 1.8 .6 2.3 1.3 c.5 -.7 1.3 -1.3 2.3 -1.3 c1.1 0 2.1 .9 2.1 2.1 c0 1.5 -1.2 2.9 -4.4 5.3 z"/>
  </g>
  <g fill="#8fd0ff"><path d="M36 54 c1.6 2.6 2.6 4 2.6 5.4 a2.6 2.6 0 0 1 -5.2 0 c0 -1.4 1 -2.8 2.6 -5.4 z"/></g>
  <path d="M62 10 C62.6 14 63.6 15 67.6 15.6 C63.6 16.2 62.6 17.2 62 21.2 C61.4 17.2 60.4 16.2 56.4 15.6 C60.4 15 61.4 14 62 10 Z" fill="#fff3a8" stroke="#ffffff" stroke-width="1"/>
</svg>
`,Nd=`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
  <!-- 스티커: 빛나는 초승달 -->
  <circle cx="24" cy="24" r="20" fill="#fff6c8" opacity=".25"/>
  <path d="M30 6 C18 8 11 18 13 29 C15 39 26 45 36 41 C27 40 20 33 20 23 C20 15 24 9 30 6 Z" fill="#fff3a8" stroke="#ffffff" stroke-width="2" stroke-linejoin="round"/>
  <path d="M38 10 L39 13 L42 14 L39 15 L38 18 L37 15 L34 14 L37 13 Z" fill="#ffffff"/>
</svg>
`,zd=`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="40" viewBox="0 0 64 40">
  <!-- 스티커: 작은 흰 구름 -->
  <path d="M14 36 C5 36 2 28 7 23 C5 15 14 10 20 14 C23 5 37 3 41 12 C47 8 56 12 55 20 C62 22 62 34 54 36 Z" fill="#ffffff" stroke="#9fcfff" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M15 22 C17 18 22 17 25 19" fill="none" stroke="#d4ecff" stroke-width="2.4" stroke-linecap="round"/>
  <g fill="#ffb3cf" opacity=".7"><ellipse cx="24" cy="28" rx="3" ry="1.8"/><ellipse cx="42" cy="28" rx="3" ry="1.8"/></g>
  <g fill="#5a8fd8"><circle cx="27" cy="24" r="1.6"/><circle cx="39" cy="24" r="1.6"/></g>
</svg>
`,Ad=`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
  <!-- 스티커: 빛나는 네 갈래 반짝이 -->
  <circle cx="24" cy="24" r="14" fill="#ffffff" opacity=".25"/>
  <path d="M24 2 C26 17 31 22 46 24 C31 26 26 31 24 46 C22 31 17 26 2 24 C17 22 22 17 24 2 Z" fill="#fffbe6" stroke="#ffffff" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M24 12 C25 21 27 23 34 24 C27 25 25 27 24 36 C23 27 21 25 14 24 C21 23 23 21 24 12 Z" fill="#ffe680"/>
</svg>
`,Od=`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
  <!-- 프레임 배경: 천천히 내려오는 반짝이 (위아래 이어지는 타일) -->
  <defs><path id="s" d="M0 -7 C.8 -1.5 1.5 -.8 7 0 C1.5 .8 .8 1.5 0 7 C-.8 1.5 -1.5 .8 -7 0 C-1.5 -.8 -.8 -1.5 0 -7 Z"/></defs>
  <g fill="#ffffff">
    <use href="#s" transform="translate(30 30)"/><use href="#s" transform="translate(150 70) scale(.7)"/>
    <use href="#s" transform="translate(95 130) scale(1.1)"/><use href="#s" transform="translate(175 175) scale(.6)"/>
  </g>
  <g fill="#fff3a8"><circle cx="70" cy="55" r="1.6"/><circle cx="20" cy="110" r="1.4"/><circle cx="125" cy="18" r="1.2"/><circle cx="55" cy="170" r="1.5"/></g>
</svg>
`,Pd=`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="50" viewBox="0 0 120 50" preserveAspectRatio="none">
  <!-- 후원 금액을 손으로 동그라미 친 빨간 펜 자국 -->
  <path d="M84 6 C60 1 22 4 9 14 C-2 23 6 40 34 45 C62 50 104 46 114 32 C122 20 106 8 76 7 C58 6 40 8 30 11" fill="none" stroke="#e5484d" stroke-width="3" stroke-linecap="round" opacity=".85"/>
</svg>
`,jd=`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
  <!-- 프레임 배경: 천천히 흐르는 볼펜 낙서 (하트·별·꽃·물결, 위아래 이어지는 타일) -->
  <g fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M40 46 C30 39 27 35 27 31 C27 28 29.5 26 32 26 C34 26 36 27 37 29 C38 27 40 26 42 26 C44.5 26 47 28 47 31 C47 35 44 39 40 46 Z" stroke="#ff8fa3" opacity=".7"/>
    <path d="M150 62 L153 70 L161 70.5 L155 75.5 L157 83.5 L150 79 L143 83.5 L145 75.5 L139 70.5 L147 70 Z" stroke="#f2c14e" opacity=".75"/>
    <g stroke="#7fcbb5" opacity=".75" transform="translate(95 140)"><circle r="3"/><path d="M0 -4 C-4 -12 4 -12 0 -4 M4 0 C12 -4 12 4 4 0 M0 4 C4 12 -4 12 0 4 M-4 0 C-12 4 -12 -4 -4 0"/></g>
    <path d="M150 170 q6 -6 12 0 t12 0 t12 0" stroke="#9cc3e6" opacity=".7"/>
    <path d="M20 120 l4 4 m0 -4 l-4 4" stroke="#f2c14e" opacity=".7"/>
    <circle cx="110" cy="20" r="2" fill="#ff8fa3" stroke="none" opacity=".6"/>
  </g>
</svg>
`,Fd=`<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
  <!-- 메모지 오른쪽 아래 접힌 귀퉁이 -->
  <path d="M40 0 V40 H0 Z" fill="#e9dcc0"/>
  <path d="M40 0 L0 40 H18 C26 34 34 24 40 16 Z" fill="#f6eedb"/>
  <path d="M40 0 L0 40" stroke="#cdb994" stroke-width="1.2"/>
</svg>
`,Bd=`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20">
  <!-- 말풍선 메모지 모눈 (타일) -->
  <path d="M0 .5 H20 M.5 0 V20" stroke="#9cc3e6" stroke-width="1" opacity=".38" fill="none"/>
</svg>
`,Rd=`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20">
  <!-- 구독 카드 분홍 모눈 (타일) -->
  <path d="M0 .5 H20 M.5 0 V20" stroke="#f0a7bb" stroke-width="1" opacity=".42" fill="none"/>
</svg>
`,$d=`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">\r
  <!-- 후원 아이콘: 하트가 붙은 민트색 다이어리 + 리본 책갈피 -->\r
  <rect x="14" y="8" width="38" height="48" rx="4" fill="#f6eedb" stroke="#7a5a3a" stroke-width="2"/>\r
  <rect x="10" y="6" width="38" height="48" rx="4" fill="#7fcbb5" stroke="#3f7f6d" stroke-width="2"/>\r
  <rect x="10" y="6" width="7" height="48" rx="3" fill="#5fb39c"/>\r
  <path d="M40 54 V62 L43 59 L46 62 V54" fill="#ff7f9e" stroke="#c0466a" stroke-width="1.4" stroke-linejoin="round"/>\r
  <rect x="21" y="14" width="22" height="12" rx="2" fill="#fffdf4" stroke="#3f7f6d" stroke-width="1.4"/>\r
  <path d="M32 47 C24 41.5 21 38 21 34.5 C21 31.8 23 30 25.5 30 C28 30 30.5 31.5 32 33.5 C33.5 31.5 36 30 38.5 30 C41 30 43 31.8 43 34.5 C43 38 40 41.5 32 47 Z" transform="translate(-3 0)" fill="#ff6f7d" stroke="#ffffff" stroke-width="2.2" paint-order="stroke"/>\r
</svg>\r
`,Id=`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <!-- 구독 아이콘: 하트 스티커로 봉한 분홍 편지 봉투 -->
  <rect x="6" y="16" width="52" height="36" rx="3" fill="#ffe3ea" stroke="#c0466a" stroke-width="2"/>
  <path d="M7 18 L32 37 L57 18" fill="#ffd0dc" stroke="#c0466a" stroke-width="2" stroke-linejoin="round"/>
  <path d="M7 50 L25 33 M57 50 L39 33" stroke="#e7a3b6" stroke-width="1.6"/>
  <path d="M32 46 C23 40 20 36.5 20 33 C20 30 22.5 28 25.5 28 C28 28 30.5 29.5 32 31.5 C33.5 29.5 36 28 38.5 28 C41.5 28 44 30 44 33 C44 36.5 41 40 32 46 Z" fill="#ff6f7d" stroke="#ffffff" stroke-width="2.4" paint-order="stroke"/>
</svg>
`,Dd=`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <!-- 카드 오른쪽 아래 빨간 고무도장 "THANKS" -->
  <g transform="rotate(-14 32 32)" fill="none" stroke="#e5484d" opacity=".75">
    <circle cx="32" cy="32" r="27" stroke-width="3"/>
    <circle cx="32" cy="32" r="21" stroke-width="1.4"/>
    <path d="M14 32 H50" stroke-width="1.4"/>
    <text x="32" y="28" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="10" fill="#e5484d" stroke="none" letter-spacing="1">THANKS</text>
    <path d="M26 40 l2 -4 2 4 -4 -2.6 h4 z M34 40 l2 -4 2 4 -4 -2.6 h4 z" fill="#e5484d" stroke="none"/>
  </g>
</svg>
`,Zd=`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="40" viewBox="0 0 48 40">
  <!-- 스티커: 분홍 리본 -->
  <g stroke="#ffffff" stroke-width="4" stroke-linejoin="round" paint-order="stroke" fill="#ff9fbf">
    <path d="M24 18 C16 6 4 6 5 16 C6 26 16 26 24 20 Z"/>
    <path d="M24 18 C32 6 44 6 43 16 C42 26 32 26 24 20 Z"/>
    <path d="M22 20 L14 36 L19 34 L21 38 L24 22 Z"/><path d="M26 20 L34 36 L29 34 L27 38 L24 22 Z"/>
  </g>
  <g fill="none" stroke="#b8466e" stroke-width="1.4" stroke-linejoin="round">
    <path d="M24 18 C16 6 4 6 5 16 C6 26 16 26 24 20 Z"/><path d="M24 18 C32 6 44 6 43 16 C42 26 32 26 24 20 Z"/>
  </g>
  <circle cx="24" cy="19" r="4" fill="#ff7fa8" stroke="#b8466e" stroke-width="1.4"/>
</svg>
`,Ud=`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="44" viewBox="0 0 48 44">
  <!-- 스티커: 흰 테두리 빨간 하트 -->
  <path d="M24 40 C10 30 4 23 4 15 C4 8 9 4 15 4 C19 4 22 6 24 9 C26 6 29 4 33 4 C39 4 44 8 44 15 C44 23 38 30 24 40 Z" fill="#ff6f7d" stroke="#ffffff" stroke-width="4" paint-order="stroke"/>
  <path d="M24 40 C10 30 4 23 4 15 C4 8 9 4 15 4 C19 4 22 6 24 9 C26 6 29 4 33 4 C39 4 44 8 44 15 C44 23 38 30 24 40 Z" fill="none" stroke="#b83444" stroke-width="1.6"/>
  <path d="M11 13 Q12 9 16 9" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/>
</svg>
`,Hd=`<svg xmlns="http://www.w3.org/2000/svg" width="40" height="48" viewBox="0 0 40 48">
  <!-- 스티커: 파란 압정 -->
  <path d="M20 30 L19 46 L21 46 Z" fill="#8a8f99"/>
  <ellipse cx="20" cy="30" rx="12" ry="4" fill="#4a7fd0"/>
  <path d="M13 28 L15 12 H25 L27 28 Z" fill="#6c9ce6"/>
  <ellipse cx="20" cy="11" rx="10" ry="6" fill="#8ab6f5" stroke="#4a7fd0" stroke-width="1.4"/>
  <ellipse cx="17" cy="9.5" rx="3.2" ry="1.6" fill="#ffffff" opacity=".7"/>
</svg>
`,Vd=`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
  <!-- 스티커: 흰 테두리 노란 별 -->
  <path d="M24 4 L29.6 17.2 L44 18.4 L33 27.8 L36.4 42 L24 34.4 L11.6 42 L15 27.8 L4 18.4 L18.4 17.2 Z" fill="#ffd45e" stroke="#ffffff" stroke-width="4" stroke-linejoin="round" paint-order="stroke"/>
  <path d="M24 4 L29.6 17.2 L44 18.4 L33 27.8 L36.4 42 L24 34.4 L11.6 42 L15 27.8 L4 18.4 L18.4 17.2 Z" fill="none" stroke="#8a6a2a" stroke-width="1.6" stroke-linejoin="round"/>
  <g fill="#8a6a2a"><circle cx="20" cy="24" r="1.6"/><circle cx="28" cy="24" r="1.6"/></g>
  <path d="M21 28.5 Q24 31 27 28.5" fill="none" stroke="#8a6a2a" stroke-width="1.4" stroke-linecap="round"/>
</svg>
`,Qd=`<svg xmlns="http://www.w3.org/2000/svg" width="100" height="24" viewBox="0 0 100 24">
  <!-- 마스킹 테이프: 하늘 체크 무늬 (양 끝이 찢긴 모양) -->
  <defs><clipPath id="c"><path d="M0 0 H100 L97 3 L100 6 L97 9 L100 12 L97 15 L100 18 L97 21 L100 24 H0 L3 21 L0 18 L3 15 L0 12 L3 9 L0 6 L3 3 Z"/></clipPath></defs>
  <g clip-path="url(#c)" opacity=".88"><rect width="100" height="24" fill="#a9c8ef"/><g fill="#ffffff" opacity=".4"><rect x="4" y="0" width="8" height="12"/><rect x="20" y="12" width="8" height="12"/><rect x="36" y="0" width="8" height="12"/><rect x="52" y="12" width="8" height="12"/><rect x="68" y="0" width="8" height="12"/><rect x="84" y="12" width="8" height="12"/></g><rect width="100" height="24" fill="#ffffff" opacity=".12"/></g>
</svg>
`,Wd=`<svg xmlns="http://www.w3.org/2000/svg" width="100" height="24" viewBox="0 0 100 24">
  <!-- 마스킹 테이프: 민트 물방울 무늬 (양 끝이 찢긴 모양) -->
  <defs><clipPath id="c"><path d="M0 0 H100 L97 3 L100 6 L97 9 L100 12 L97 15 L100 18 L97 21 L100 24 H0 L3 21 L0 18 L3 15 L0 12 L3 9 L0 6 L3 3 Z"/></clipPath></defs>
  <g clip-path="url(#c)" opacity=".88"><rect width="100" height="24" fill="#a8e0cf"/><g fill="#ffffff" opacity=".55"><circle cx="14" cy="7" r="2.2"/><circle cx="30" cy="17" r="2.2"/><circle cx="46" cy="7" r="2.2"/><circle cx="62" cy="17" r="2.2"/><circle cx="78" cy="7" r="2.2"/><circle cx="92" cy="17" r="2.2"/></g><rect width="100" height="24" fill="#ffffff" opacity=".12"/></g>
</svg>
`,Yd=`<svg xmlns="http://www.w3.org/2000/svg" width="100" height="24" viewBox="0 0 100 24">
  <!-- 마스킹 테이프: 분홍 사선 줄무늬 (양 끝이 찢긴 모양) -->
  <defs><clipPath id="c"><path d="M0 0 H100 L97 3 L100 6 L97 9 L100 12 L97 15 L100 18 L97 21 L100 24 H0 L3 21 L0 18 L3 15 L0 12 L3 9 L0 6 L3 3 Z"/></clipPath></defs>
  <g clip-path="url(#c)" opacity=".88"><rect width="100" height="24" fill="#f7b8c8"/><g stroke="#ffffff" stroke-width="3.2" opacity=".5"><path d="M6 26 L30 -2 M22 26 L46 -2 M38 26 L62 -2 M54 26 L78 -2 M70 26 L94 -2 M86 26 L110 -2"/></g><rect width="100" height="24" fill="#ffffff" opacity=".12"/></g>
</svg>
`,Gd=`<svg xmlns="http://www.w3.org/2000/svg" width="100" height="24" viewBox="0 0 100 24">
  <!-- 마스킹 테이프: 노랑 별 무늬 (양 끝이 찢긴 모양) -->
  <defs><clipPath id="c"><path d="M0 0 H100 L97 3 L100 6 L97 9 L100 12 L97 15 L100 18 L97 21 L100 24 H0 L3 21 L0 18 L3 15 L0 12 L3 9 L0 6 L3 3 Z"/></clipPath></defs>
  <g clip-path="url(#c)" opacity=".88"><rect width="100" height="24" fill="#f8dc86"/><g fill="#ffffff" opacity=".6"><path d="M14 6 l1.4 3 3.2.4-2.4 2.2.7 3.2-2.9-1.6-2.9 1.6.7-3.2-2.4-2.2 3.2-.4z"/><path d="M50 10 l1.4 3 3.2.4-2.4 2.2.7 3.2-2.9-1.6-2.9 1.6.7-3.2-2.4-2.2 3.2-.4z"/><path d="M84 5 l1.4 3 3.2.4-2.4 2.2.7 3.2-2.9-1.6-2.9 1.6.7-3.2-2.4-2.2 3.2-.4z"/></g><rect width="100" height="24" fill="#ffffff" opacity=".12"/></g>
</svg>
`,Kd=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="64" height="64" viewBox="0 0 64 64">
  <!-- 밝은 구독 카드 배경용 아주 연한 박쥐와 별 (타일) -->
  <defs>
    <path id="b" d="M0 -2 C2 -5 4 -5 5 -3 C7 -6 11 -6 14 -3 C12 -2 11 0 11 2 C9 0 7 0 6 2 C4 0 2 1 0 3 C-2 1 -4 0 -6 2 C-7 0 -9 0 -11 2 C-11 0 -12 -2 -14 -3 C-11 -6 -7 -6 -5 -3 C-4 -5 -2 -5 0 -2 Z M-1.6 -2.2 L-1.1 -4.8 L0 -3 L1.1 -4.8 L1.6 -2.2 Z"/>
    <path id="s" d="M0 -3 L.8 -.8 L3 0 L.8 .8 L0 3 L-.8 .8 L-3 0 L-.8 -.8 Z"/>
  </defs>
  <g fill="#7a3fd0" opacity=".12">
    <use xlink:href="#b" transform="translate(18 18) scale(.8) rotate(-10)"/>
    <use xlink:href="#b" transform="translate(48 46) scale(.55) rotate(12)"/>
  </g>
  <g fill="#f07a1a" opacity=".22">
    <use xlink:href="#s" transform="translate(50 14)"/>
    <use xlink:href="#s" transform="translate(14 50) scale(.7)"/>
    <circle cx="34" cy="30" r="1"/>
    <circle cx="4" cy="34" r=".8"/>
  </g>
</svg>
`,Xd=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="64" height="64" viewBox="0 0 64 64">
  <!-- 어두운 말풍선 배경용 아주 연한 박쥐와 별 (타일) -->
  <defs>
    <path id="b" d="M0 -2 C2 -5 4 -5 5 -3 C7 -6 11 -6 14 -3 C12 -2 11 0 11 2 C9 0 7 0 6 2 C4 0 2 1 0 3 C-2 1 -4 0 -6 2 C-7 0 -9 0 -11 2 C-11 0 -12 -2 -14 -3 C-11 -6 -7 -6 -5 -3 C-4 -5 -2 -5 0 -2 Z M-1.6 -2.2 L-1.1 -4.8 L0 -3 L1.1 -4.8 L1.6 -2.2 Z"/>
    <path id="s" d="M0 -3 L.8 -.8 L3 0 L.8 .8 L0 3 L-.8 .8 L-3 0 L-.8 -.8 Z"/>
  </defs>
  <g fill="#d8c4ff" opacity=".2">
    <use xlink:href="#b" transform="translate(18 18) scale(.8) rotate(-10)"/>
    <use xlink:href="#b" transform="translate(48 46) scale(.55) rotate(12)"/>
  </g>
  <g fill="#ffd9a8" opacity=".28">
    <use xlink:href="#s" transform="translate(50 14)"/>
    <use xlink:href="#s" transform="translate(14 50) scale(.7)"/>
    <circle cx="34" cy="30" r="1"/>
    <circle cx="4" cy="34" r=".8"/>
  </g>
</svg>
`,qd=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="96" height="30" viewBox="0 0 96 30">
  <!-- 가로로 반복되는 할로윈 깃발 줄 + 매달린 박쥐 (구독 카드 위쪽) : 96px 마다 이어지도록 양 끝 높이를 맞춤 -->
  <defs>
    <path id="b" d="M0 -2 C2 -5 4 -5 5 -3 C7 -6 11 -6 14 -3 C12 -2 11 0 11 2 C9 0 7 0 6 2 C4 0 2 1 0 3 C-2 1 -4 0 -6 2 C-7 0 -9 0 -11 2 C-11 0 -12 -2 -14 -3 C-11 -6 -7 -6 -5 -3 C-4 -5 -2 -5 0 -2 Z M-1.6 -2.2 L-1.1 -4.8 L0 -3 L1.1 -4.8 L1.6 -2.2 Z"/>
  </defs>
  <path d="M0 4 Q24 12 48 4 Q72 12 96 4" fill="none" stroke="#3d2352" stroke-width="1.8" stroke-linecap="round"/>
  <!-- 깃발 -->
  <g stroke-width="1.2" stroke-linejoin="round">
    <path d="M8 6 L18 9 L12 20 Z" fill="#ff8f2e" stroke="#a8480b"/>
    <path d="M30 9.2 L40 7.4 L36.5 19 Z" fill="#9b5de5" stroke="#5c2a9e"/>
    <path d="M56 6 L66 9 L60 20 Z" fill="#ff8f2e" stroke="#a8480b"/>
    <path d="M78 9.2 L88 7.4 L84.5 19 Z" fill="#9b5de5" stroke="#5c2a9e"/>
  </g>
  <!-- 매달린 박쥐 -->
  <path d="M24 8 L24 15 M72 8 L72 15" stroke="#3d2352" stroke-width="1"/>
  <g fill="#3d2352">
    <use xlink:href="#b" transform="translate(24 19) scale(.65) rotate(180)"/>
    <use xlink:href="#b" transform="translate(72 19) scale(.65) rotate(180)"/>
  </g>
  <g fill="#ffd23f">
    <circle cx="22.9" cy="20" r=".7"/><circle cx="25.1" cy="20" r=".7"/>
    <circle cx="70.9" cy="20" r=".7"/><circle cx="73.1" cy="20" r=".7"/>
  </g>
</svg>
`,Jd=`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="50" viewBox="0 0 120 50">
  <!-- 프레임 바닥: 묘비와 호박이 있는 언덕 실루엣 (가로로 이어지는 타일) -->
  <g fill="#3a2452" stroke="#6b4a8a" stroke-width="1">
    <path d="M14 42 V26 C14 20 26 20 26 26 V42 Z"/>
    <path d="M82 44 V30 C82 25 92 25 92 30 V44 Z"/>
    <path d="M54 40 V20 H57 V26 H63 V29 H57 V40 Z"/>
    <!-- 마른 나무 -->
    <path d="M104 44 C104 34 103 28 100 22 L102 21 C104 25 105 28 106 31 C108 26 111 23 114 22 L115 24 C111 26 108 30 107 36 L107 44 Z"/>
  </g>
  <path d="M0 40 C20 34 40 36 60 40 C80 44 100 36 120 40 V50 H0 Z" fill="#3a2452"/>
  <path d="M0 45 C25 41 45 43 65 46 C85 49 105 43 120 45 V50 H0 Z" fill="#2a1a3d"/>
  <!-- 작은 호박 -->
  <g transform="translate(38 41)">
    <ellipse cx="-3" cy="0" rx="4" ry="4.4" fill="#d9600f"/>
    <ellipse cx="3" cy="0" rx="4" ry="4.4" fill="#d9600f"/>
    <ellipse cx="0" cy="0" rx="4.4" ry="4.8" fill="#f07a1a"/>
    <path d="M-1.6 -1.2 L-.4 -1.2 L-1 -2.4 Z M.4 -1.2 L1.6 -1.2 L1 -2.4 Z M-2 1 Q0 3 2 1" fill="#ffd23f" stroke="#ffd23f" stroke-width=".4"/>
    <path d="M0 -4.6 L.6 -6.6" stroke="#4a5a20" stroke-width="1.2" stroke-linecap="round"/>
  </g>
</svg>
`,e0=`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <!-- 구독 아이콘: 손 흔드는 귀여운 유령 -->
  <ellipse cx="32" cy="60" rx="15" ry="2.6" fill="#000" opacity=".13"/>
  <!-- 보라 빛 번짐 -->
  <ellipse cx="32" cy="32" rx="24" ry="26" fill="#b98cff" opacity=".18"/>
  <!-- 팔 -->
  <path d="M15 34 C9 31 7 25 10 23 C13 24 15 28 17 30 Z" fill="#fff" stroke="#8a78b0" stroke-width="1.8" stroke-linejoin="round"/>
  <path d="M49 36 C55 36 58 40 56 43 C52 43 50 40 48 39 Z" fill="#fff" stroke="#8a78b0" stroke-width="1.8" stroke-linejoin="round"/>
  <!-- 몸 -->
  <path d="M15 54 L15 29 C15 15 23 7 32 7 C41 7 49 15 49 29 L49 54 L44 49.5 L38.5 54 L32 49.5 L25.5 54 L20 49.5 Z" fill="#ffffff" stroke="#8a78b0" stroke-width="2" stroke-linejoin="round"/>
  <path d="M21 15 C24 11 28 10 31 10" fill="none" stroke="#e8e0f7" stroke-width="2.4" stroke-linecap="round"/>
  <!-- 얼굴 -->
  <ellipse cx="25.5" cy="28" rx="3.2" ry="4.2" fill="#2a1d3a"/>
  <ellipse cx="38.5" cy="28" rx="3.2" ry="4.2" fill="#2a1d3a"/>
  <circle cx="26.6" cy="26.4" r="1.2" fill="#fff"/>
  <circle cx="39.6" cy="26.4" r="1.2" fill="#fff"/>
  <ellipse cx="32" cy="36" rx="3" ry="3.6" fill="#2a1d3a"/>
  <ellipse cx="32" cy="37.3" rx="1.8" ry="1.6" fill="#ff7aa8"/>
  <g fill="#ffb3cf" opacity=".8">
    <ellipse cx="21" cy="34" rx="3" ry="1.8"/>
    <ellipse cx="43" cy="34" rx="3" ry="1.8"/>
  </g>
</svg>
`,t0=`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <!-- 후원 아이콘: 웃는 잭오랜턴 호박 -->
  <ellipse cx="32" cy="60" rx="21" ry="3" fill="#000" opacity=".15"/>
  <!-- 줄기 -->
  <path d="M29.5 21 C29.5 15 31.5 10.5 36 8 L38.6 11.2 C35 13.2 34 16.5 34.4 21.5 Z" fill="#6f8f2e" stroke="#3f5a17" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M36 13 C41 10 46 12 46 16 C42 17 39 15 36 13 Z" fill="#8cbf3f" stroke="#3f5a17" stroke-width="1.2"/>
  <!-- 몸통 (겹친 타원) -->
  <g stroke="#a8480b" stroke-width="2">
    <ellipse cx="19" cy="39" rx="13" ry="17" fill="#f2761c"/>
    <ellipse cx="45" cy="39" rx="13" ry="17" fill="#f2761c"/>
    <ellipse cx="32" cy="38.5" rx="14.5" ry="18.5" fill="#ff8f2e"/>
  </g>
  <path d="M26 24 C24 30 24 46 26 54 M38 24 C40 30 40 46 38 54" fill="none" stroke="#d9600f" stroke-width="1.6" opacity=".8"/>
  <ellipse cx="26" cy="27" rx="4" ry="2" fill="#fff" opacity=".35" transform="rotate(-25 26 27)"/>
  <!-- 빛나는 얼굴 -->
  <g fill="#ffd23f" stroke="#8a3a08" stroke-width="1.4" stroke-linejoin="round">
    <path d="M18 34 L27 34 L22.5 26.5 Z"/>
    <path d="M37 34 L46 34 L41.5 26.5 Z"/>
    <path d="M30 39.5 L34 39.5 L32 36 Z"/>
    <path d="M16.5 43 Q32 57 47.5 43 L43.5 45.5 L40.5 42.5 L37 47 L32.5 43.5 L28 47 L24 42.5 L20.8 45.6 Z"/>
  </g>
  <g fill="#fff6c8" opacity=".85">
    <circle cx="22.4" cy="31.5" r="1.3"/>
    <circle cx="41.4" cy="31.5" r="1.3"/>
  </g>
</svg>
`,n0=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="200" height="200" viewBox="0 0 200 200">
  <!-- 프레임 배경: 가까이 떨어지는 단풍잎 (위아래로 이어지는 타일) -->
  <defs>
    <g id="l">
      <path d="M0 -9 L2.2 -3.4 L7.6 -5.6 L4.4 0 L8.8 2.2 L3.4 3.4 L3.4 8.6 L0 5.6 L-3.4 8.6 L-3.4 3.4 L-8.8 2.2 L-4.4 0 L-7.6 -5.6 L-2.2 -3.4 Z" stroke-width=".8" stroke-linejoin="round"/>
      <path d="M0 5.6 L0 12" stroke-width="1.2" stroke-linecap="round"/>
    </g>
  </defs>
  <use xlink:href="#l" fill="#f07a1a" stroke="#a8480b" transform="translate(30 30) rotate(-25) scale(1.8)"/>
  <use xlink:href="#l" fill="#e2443a" stroke="#8e1b25" transform="translate(150 70) rotate(40) scale(1.53)"/>
  <use xlink:href="#l" fill="#f4b03a" stroke="#a8730b" transform="translate(95 125) rotate(170) scale(1.89)"/>
  <use xlink:href="#l" fill="#f07a1a" stroke="#a8480b" transform="translate(175 178) rotate(-70) scale(1.35)"/>
  <use xlink:href="#l" fill="#c94a1a" stroke="#7a2a08" transform="translate(45 175) rotate(110) scale(1.62)"/>
</svg>
`,r0=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="120" height="100" viewBox="0 0 120 100">
  <!-- 프레임 오른쪽 위: 커다란 보름달 + 지나가는 박쥐 -->
  <defs>
    <path id="b" d="M0 -2 C2 -5 4 -5 5 -3 C7 -6 11 -6 14 -3 C12 -2 11 0 11 2 C9 0 7 0 6 2 C4 0 2 1 0 3 C-2 1 -4 0 -6 2 C-7 0 -9 0 -11 2 C-11 0 -12 -2 -14 -3 C-11 -6 -7 -6 -5 -3 C-4 -5 -2 -5 0 -2 Z M-1.6 -2.2 L-1.1 -4.8 L0 -3 L1.1 -4.8 L1.6 -2.2 Z"/>
  </defs>
  <circle cx="72" cy="44" r="38" fill="#ffe9a8" opacity=".18"/>
  <circle cx="72" cy="44" r="30" fill="#fff1c2"/>
  <g fill="#f0d98c" opacity=".7">
    <circle cx="62" cy="36" r="6"/>
    <circle cx="82" cy="52" r="4.5"/>
    <circle cx="78" cy="30" r="3"/>
    <circle cx="64" cy="58" r="3.4"/>
  </g>
  <g fill="#1a1026">
    <use xlink:href="#b" transform="translate(30 30) scale(1.1) rotate(-8)"/>
    <use xlink:href="#b" transform="translate(56 70) scale(.75) rotate(10)"/>
    <use xlink:href="#b" transform="translate(16 62) scale(.6) rotate(-14)"/>
  </g>
</svg>
`,i0=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="72" height="48" viewBox="0 0 72 48">
  <!-- 후원 카드 왼쪽 아래 장식: 호박 두 개 + 사탕 -->
  <defs>
    <g id="pk">
      <g stroke="#a8480b" stroke-width="1.4">
        <ellipse cx="-7" cy="0" rx="8" ry="10" fill="#f2761c"/>
        <ellipse cx="7" cy="0" rx="8" ry="10" fill="#f2761c"/>
        <ellipse cx="0" cy="0" rx="9" ry="11" fill="#ff8f2e"/>
      </g>
      <path d="M-1 -10 C-1 -14 1 -16 3 -17 L4.5 -15 C2.6 -14 2 -12 2 -10 Z" fill="#6f8f2e" stroke="#3f5a17" stroke-width="1"/>
      <ellipse cx="-4" cy="-5" rx="2.4" ry="1.2" fill="#fff" opacity=".35" transform="rotate(-25 -4 -5)"/>
    </g>
  </defs>
  <use xlink:href="#pk" transform="translate(20 34)"/>
  <use xlink:href="#pk" transform="translate(41 38) scale(.7)"/>
  <!-- 사탕 -->
  <g transform="translate(58 38) rotate(-20)">
    <path d="M-9 -3 L-5 0 L-9 3 Z M9 -3 L5 0 L9 3 Z" fill="#b98cff" stroke="#6a35b0" stroke-width="1"/>
    <circle r="5" fill="#9b5de5" stroke="#6a35b0" stroke-width="1.2"/>
    <path d="M-3 -3 Q0 0 -3 3 M1 -4.5 Q4 0 1 4.5" fill="none" stroke="#fff" stroke-width="1.2" opacity=".75"/>
  </g>
</svg>
`,l0=`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
  <!-- 프레임 배경: 멀리 반짝이는 작은 별가루 (위아래로 이어지는 타일) -->
  <g fill="#ffe7a8" opacity=".6">
    <circle cx="10" cy="12" r="1.2"/>
    <circle cx="45" cy="30" r=".9"/>
    <circle cx="80" cy="8" r="1.3"/>
    <circle cx="108" cy="40" r="1"/>
    <circle cx="25" cy="60" r="1.1"/>
    <circle cx="65" cy="72" r=".9"/>
    <circle cx="98" cy="88" r="1.2"/>
    <circle cx="12" cy="100" r=".9"/>
    <circle cx="52" cy="108" r="1.3"/>
  </g>
  <path d="M86 56 L87 59 L90 60 L87 61 L86 64 L85 61 L82 60 L85 59 Z" fill="#ffe7a8" opacity=".75"/>
</svg>
`,a0=`<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
  <!-- 후원 카드 바탕용 아주 연한 사탕 줄무늬 (사선 타일, 이어지게 그림) -->
  <g fill="#f07a1a" opacity=".1">
    <path d="M0 0 L10 0 L0 10 Z"/>
    <path d="M20 0 L30 0 L0 30 L0 20 Z"/>
    <path d="M40 0 L40 10 L10 40 L0 40 Z"/>
    <path d="M40 20 L40 30 L30 40 L20 40 Z"/>
  </g>
  <g fill="#9b5de5" opacity=".08">
    <path d="M10 0 L20 0 L0 20 L0 10 Z"/>
    <path d="M40 10 L40 20 L20 40 L10 40 Z"/>
  </g>
</svg>
`,o0=`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
  <!-- 말풍선 왼쪽 위 모서리 거미줄 -->
  <g fill="none" stroke="#ffffff" stroke-linecap="round" stroke-linejoin="round" opacity=".85">
    <g stroke-width="1.3">
      <path d="M0 0L48 0M0 0L46 17M0 0L38 38M0 0L17 46M0 0L0 48"/>
    </g>
    <g stroke-width="1.1">
      <path d="M14 0 Q12.6 2.8 13.8 5.1 Q10.8 7.6 11.6 11.6 Q7.6 10.8 5.1 13.8 Q2.8 12.6 0 14"/>
      <path d="M26 0 Q23.6 4.8 25.9 9.6 Q20 14 21.6 21.6 Q14 20 9.6 25.9 Q4.8 23.6 0 26"/>
      <path d="M38 0 Q34.8 7 37.6 13.9 Q28.8 20.2 31 31 Q20.2 28.8 13.9 37.6 Q7 34.8 0 38"/>
    </g>
  </g>
</svg>
`,f0=`<svg xmlns="http://www.w3.org/2000/svg" width="72" height="48" viewBox="0 0 72 48">
  <!-- 후원 카드 모서리 장식: 별자리 선 -->
  <path d="M6 40 L20 30 L34 34 L46 18 L62 12 M34 34 L40 44" fill="none" stroke="#b28cff" stroke-width="1.2" stroke-dasharray="2.5 2.5" opacity=".75"/>
  <g fill="#fff6d6">
    <circle cx="6" cy="40" r="2"/>
    <circle cx="20" cy="30" r="2.6"/>
    <circle cx="34" cy="34" r="2"/>
    <circle cx="40" cy="44" r="1.6"/>
    <circle cx="62" cy="12" r="2.2"/>
  </g>
  <path d="M46 12 L47.6 16.4 L52 18 L47.6 19.6 L46 24 L44.4 19.6 L40 18 L44.4 16.4 Z" fill="#ffd36b"/>
  <g fill="#ffd36b" opacity=".3">
    <circle cx="20" cy="30" r="5"/>
    <circle cx="46" cy="18" r="7"/>
  </g>
</svg>
`,s0=`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <!-- 후원 아이콘: 빛나는 금빛 초승달 + 별 -->
  <circle cx="30" cy="32" r="26" fill="#ffd36b" opacity=".12"/>
  <circle cx="30" cy="32" r="19" fill="#ffd36b" opacity=".12"/>
  <path d="M38 10 C26 10 16 20 16 32 C16 44 26 54 38 54 C42 54 45.5 53 48.5 51 C38 49.5 30.5 41.5 30.5 32 C30.5 22.5 38 14.5 48.5 13 C45.5 11 42 10 38 10 Z" fill="#ffd36b" stroke="#c99a2e" stroke-width="1.8" stroke-linejoin="round"/>
  <path d="M24 20 C21 24 20 28 20.5 33" fill="none" stroke="#fff3c4" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>
  <g fill="#c99a2e" opacity=".45">
    <circle cx="23" cy="38" r="2.4"/>
    <circle cx="27" cy="46" r="1.6"/>
  </g>
  <!-- 별 -->
  <path d="M50 22 L52 28 L58 30 L52 32 L50 38 L48 32 L42 30 L48 28 Z" fill="#fff6d6" stroke="#ffd36b" stroke-width="1.2" stroke-linejoin="round"/>
  <circle cx="55" cy="12" r="1.6" fill="#fff6d6"/>
  <circle cx="44" cy="44" r="1.2" fill="#fff6d6"/>
</svg>
`,c0=`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <!-- 구독 아이콘: 네온 하늘색으로 빛나는 별 -->
  <circle cx="32" cy="32" r="27" fill="#5ee7ff" opacity=".1"/>
  <circle cx="32" cy="32" r="19" fill="#5ee7ff" opacity=".14"/>
  <path d="M32 7 L38.6 23.4 L56 24.6 L42.6 35.8 L46.8 53 L32 43.6 L17.2 53 L21.4 35.8 L8 24.6 L25.4 23.4 Z" fill="#8ff0ff" stroke="#1fb6d6" stroke-width="2" stroke-linejoin="round"/>
  <path d="M32 15 L36.4 26 L32 39 L27.6 26 Z" fill="#e6fdff" opacity=".75"/>
  <path d="M15 27 L25.4 26.6 M49 27 L38.6 26.6" stroke="#e6fdff" stroke-width="1.4" stroke-linecap="round" opacity=".6"/>
  <g fill="#e6fdff">
    <path d="M54 8 L55 11 L58 12 L55 13 L54 16 L53 13 L50 12 L53 11 Z"/>
    <circle cx="10" cy="48" r="1.4"/>
  </g>
</svg>
`,h0=`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="40" viewBox="0 0 96 40" preserveAspectRatio="none">
  <!-- 구독 카드 아래쪽 네온 원근 격자 (가로로 이어지는 타일) -->
  <g fill="none" stroke="#5ee7ff" stroke-width="1" opacity=".45">
    <path d="M0 12 H96 M0 19 H96 M0 27 H96 M0 37 H96"/>
    <path d="M48 0 L48 40 M36 0 L24 40 M60 0 L72 40 M24 0 L0 40 M72 0 L96 40 M12 0 L-24 40 M84 0 L120 40"/>
  </g>
  <path d="M0 12 H96" stroke="#b28cff" stroke-width="1.6" opacity=".7"/>
</svg>
`,d0=`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="70" viewBox="0 0 160 70">
  <!-- 프레임 바닥: 불 켜진 창문이 있는 밤의 도시 실루엣 (가로로 이어지는 타일) -->
  <g fill="#0c0e24">
    <rect x="0" y="34" width="22" height="36"/>
    <rect x="24" y="18" width="18" height="52"/>
    <rect x="30" y="10" width="6" height="8"/>
    <rect x="44" y="40" width="20" height="30"/>
    <rect x="66" y="26" width="26" height="44"/>
    <rect x="94" y="44" width="16" height="26"/>
    <rect x="112" y="14" width="20" height="56"/>
    <path d="M118 14 L122 4 L126 14 Z"/>
    <rect x="134" y="36" width="26" height="34"/>
  </g>
  <g fill="#ffd36b" opacity=".85">
    <rect x="4" y="40" width="3" height="3"/><rect x="12" y="48" width="3" height="3"/>
    <rect x="28" y="24" width="3" height="3"/><rect x="34" y="36" width="3" height="3"/><rect x="28" y="50" width="3" height="3"/>
    <rect x="48" y="46" width="3" height="3"/><rect x="56" y="56" width="3" height="3"/>
    <rect x="70" y="32" width="3" height="3"/><rect x="78" y="40" width="3" height="3"/><rect x="84" y="52" width="3" height="3"/>
    <rect x="98" y="50" width="3" height="3"/>
    <rect x="116" y="22" width="3" height="3"/><rect x="124" y="34" width="3" height="3"/><rect x="116" y="48" width="3" height="3"/>
    <rect x="138" y="42" width="3" height="3"/><rect x="150" y="54" width="3" height="3"/>
  </g>
  <g fill="#5ee7ff" opacity=".7">
    <rect x="34" y="28" width="3" height="3"/><rect x="72" y="46" width="3" height="3"/><rect x="128" y="26" width="3" height="3"/>
  </g>
  <circle cx="122" cy="4" r="1.6" fill="#ff5fa2"/>
</svg>
`,u0=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="200" height="200" viewBox="0 0 200 200">
  <!-- 프레임 배경: 가까이 흐르는 반짝이 별 (위아래로 이어지는 타일) -->
  <defs>
    <path id="s" d="M0 -6 L1.4 -1.4 L6 0 L1.4 1.4 L0 6 L-1.4 1.4 L-6 0 L-1.4 -1.4 Z"/>
  </defs>
  <use xlink:href="#s" fill="#fff6d6" transform="translate(30 30)"/>
  <use xlink:href="#s" fill="#8ff0ff" transform="translate(150 70) scale(.8)"/>
  <use xlink:href="#s" fill="#d9c8ff" transform="translate(95 125) scale(1.1)"/>
  <use xlink:href="#s" fill="#fff6d6" transform="translate(175 175) scale(.7)"/>
  <g fill="#ffffff" opacity=".8">
    <circle cx="70" cy="50" r="1.6"/>
    <circle cx="120" cy="18" r="1.3"/>
    <circle cx="20" cy="100" r="1.5"/>
    <circle cx="188" cy="118" r="1.2"/>
    <circle cx="52" cy="170" r="1.6"/>
  </g>
</svg>
`,g0=`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <!-- 어두운 말풍선·카드 배경용 아주 연한 별 (타일) -->
  <g fill="#cdbdff" opacity=".28">
    <circle cx="8" cy="10" r="1"/>
    <circle cx="40" cy="6" r=".8"/>
    <circle cx="58" cy="28" r="1.1"/>
    <circle cx="22" cy="36" r=".7"/>
    <circle cx="46" cy="50" r=".9"/>
    <circle cx="10" cy="58" r=".8"/>
  </g>
  <g fill="#9ff3ff" opacity=".35">
    <path d="M30 18 L30.8 20.6 L33.4 21.4 L30.8 22.2 L30 24.8 L29.2 22.2 L26.6 21.4 L29.2 20.6 Z"/>
    <path d="M54 58 L54.5 59.6 L56.1 60.1 L54.5 60.6 L54 62.2 L53.5 60.6 L51.9 60.1 L53.5 59.6 Z"/>
  </g>
</svg>
`,p0=`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80">
  <!-- 카드 오른쪽 아래: 겹친 동심원 선 (색은 카드마다 다른 파일) -->
  <g fill="none" stroke="#8b5cf6" stroke-width="1.4">
    <circle cx="80" cy="80" r="22" opacity=".35"/>
    <circle cx="80" cy="80" r="36" opacity=".22"/>
    <circle cx="80" cy="80" r="50" opacity=".14"/>
    <circle cx="80" cy="80" r="64" opacity=".08"/>
  </g>
  <circle cx="58" cy="80" r="3" fill="#8b5cf6" opacity=".5" transform="rotate(-40 80 80)"/>
</svg>
`,m0=`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80">
  <!-- 카드 오른쪽 아래: 겹친 동심원 선 (색은 카드마다 다른 파일) -->
  <g fill="none" stroke="#4f5bff" stroke-width="1.4">
    <circle cx="80" cy="80" r="22" opacity=".35"/>
    <circle cx="80" cy="80" r="36" opacity=".22"/>
    <circle cx="80" cy="80" r="50" opacity=".14"/>
    <circle cx="80" cy="80" r="64" opacity=".08"/>
  </g>
  <circle cx="58" cy="80" r="3" fill="#4f5bff" opacity=".5" transform="rotate(-40 80 80)"/>
</svg>
`,x0=`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
  <!-- 프레임 배경: 천천히 흐르는 흐릿한 빛 동그라미 (위아래 이어지는 타일) -->
  <circle cx="40" cy="40" r="14" fill="#4f5bff" opacity=".1"/>
  <circle cx="150" cy="80" r="9" fill="#8b5cf6" opacity=".12"/>
  <circle cx="100" cy="150" r="18" fill="#12b5a5" opacity=".08"/>
  <circle cx="175" cy="185" r="6" fill="#4f5bff" opacity=".14"/>
  <circle cx="20" cy="130" r="4" fill="#8b5cf6" opacity=".16"/>
  <circle cx="90" cy="20" r="3" fill="#4f5bff" opacity=".2"/>
</svg>
`,w0=`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16">
  <!-- 말풍선·카드 배경용 아주 연한 점 격자 (타일) -->
  <circle cx="8" cy="8" r=".9" fill="#1a1f36" opacity=".09"/>
</svg>
`,y0=`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <!-- 구독 아이콘: 보라 인증 배지 + 체크 -->
  <defs>
    <linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b79bff"/><stop offset="1" stop-color="#7140f0"/></linearGradient>
  </defs>
  <path d="M32 4 L39 10 L48 9 L50 18 L58 23 L54 32 L58 41 L50 46 L48 55 L39 54 L32 60 L25 54 L16 55 L14 46 L6 41 L10 32 L6 23 L14 18 L16 9 L25 10 Z" fill="url(#a)"/>
  <circle cx="32" cy="32" r="17" fill="none" stroke="#ffffff" stroke-width="1.6" opacity=".45"/>
  <path d="M23 32.5 L29.5 39 L42 25.5" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`,_0=`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <!-- 후원 아이콘: 면이 나뉜 남색·파랑 보석 -->
  <defs>
    <linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fa0ff"/><stop offset="1" stop-color="#3b46e0"/></linearGradient>
  </defs>
  <path d="M18 10 H46 L58 24 L32 56 L6 24 Z" fill="url(#a)"/>
  <path d="M6 24 H58 M18 10 L24 24 L32 56 L40 24 L46 10 M24 24 L32 10 L40 24" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round" opacity=".7"/>
  <path d="M18 10 L24 24 H6 Z" fill="#ffffff" opacity=".35"/>
  <path d="M32 10 L40 24 H24 Z" fill="#ffffff" opacity=".2"/>
  <path d="M52 6 L53.2 9.8 L57 11 L53.2 12.2 L52 16 L50.8 12.2 L47 11 L50.8 9.8 Z" fill="#4f5bff"/>
</svg>
`,v0=`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="28" viewBox="0 0 32 28" shape-rendering="crispEdges">
  <!-- 후원 카드 오른쪽 아래: 쌓인 픽셀 동전 -->
  <rect x="8" y="0" width="2" height="2" fill="#3a2400"/><rect x="10" y="0" width="2" height="2" fill="#3a2400"/><rect x="12" y="0" width="2" height="2" fill="#3a2400"/><rect x="14" y="0" width="2" height="2" fill="#3a2400"/><rect x="16" y="0" width="2" height="2" fill="#3a2400"/><rect x="18" y="0" width="2" height="2" fill="#3a2400"/><rect x="4" y="2" width="2" height="2" fill="#3a2400"/><rect x="6" y="2" width="2" height="2" fill="#3a2400"/><rect x="8" y="2" width="2" height="2" fill="#ffd23f"/><rect x="10" y="2" width="2" height="2" fill="#ffd23f"/><rect x="12" y="2" width="2" height="2" fill="#ffd23f"/><rect x="14" y="2" width="2" height="2" fill="#ffd23f"/><rect x="16" y="2" width="2" height="2" fill="#ffd23f"/><rect x="18" y="2" width="2" height="2" fill="#ffd23f"/><rect x="20" y="2" width="2" height="2" fill="#3a2400"/><rect x="22" y="2" width="2" height="2" fill="#3a2400"/><rect x="2" y="4" width="2" height="2" fill="#3a2400"/><rect x="4" y="4" width="2" height="2" fill="#ffd23f"/><rect x="6" y="4" width="2" height="2" fill="#ffd23f"/><rect x="8" y="4" width="2" height="2" fill="#fff6c0"/><rect x="10" y="4" width="2" height="2" fill="#fff6c0"/><rect x="12" y="4" width="2" height="2" fill="#ffd23f"/><rect x="14" y="4" width="2" height="2" fill="#ffd23f"/><rect x="16" y="4" width="2" height="2" fill="#ffd23f"/><rect x="18" y="4" width="2" height="2" fill="#ffd23f"/><rect x="20" y="4" width="2" height="2" fill="#ffd23f"/><rect x="22" y="4" width="2" height="2" fill="#e09a1a"/><rect x="24" y="4" width="2" height="2" fill="#3a2400"/><rect x="4" y="6" width="2" height="2" fill="#3a2400"/><rect x="6" y="6" width="2" height="2" fill="#3a2400"/><rect x="8" y="6" width="2" height="2" fill="#e09a1a"/><rect x="10" y="6" width="2" height="2" fill="#e09a1a"/><rect x="12" y="6" width="2" height="2" fill="#e09a1a"/><rect x="14" y="6" width="2" height="2" fill="#e09a1a"/><rect x="16" y="6" width="2" height="2" fill="#e09a1a"/><rect x="18" y="6" width="2" height="2" fill="#e09a1a"/><rect x="20" y="6" width="2" height="2" fill="#3a2400"/><rect x="22" y="6" width="2" height="2" fill="#3a2400"/><rect x="2" y="8" width="2" height="2" fill="#3a2400"/><rect x="4" y="8" width="2" height="2" fill="#3a2400"/><rect x="6" y="8" width="2" height="2" fill="#3a2400"/><rect x="8" y="8" width="2" height="2" fill="#3a2400"/><rect x="10" y="8" width="2" height="2" fill="#3a2400"/><rect x="12" y="8" width="2" height="2" fill="#3a2400"/><rect x="14" y="8" width="2" height="2" fill="#3a2400"/><rect x="16" y="8" width="2" height="2" fill="#3a2400"/><rect x="18" y="8" width="2" height="2" fill="#3a2400"/><rect x="20" y="8" width="2" height="2" fill="#3a2400"/><rect x="22" y="8" width="2" height="2" fill="#3a2400"/><rect x="24" y="8" width="2" height="2" fill="#3a2400"/><rect x="0" y="10" width="2" height="2" fill="#3a2400"/><rect x="2" y="10" width="2" height="2" fill="#ffd23f"/><rect x="4" y="10" width="2" height="2" fill="#ffd23f"/><rect x="6" y="10" width="2" height="2" fill="#fff6c0"/><rect x="8" y="10" width="2" height="2" fill="#fff6c0"/><rect x="10" y="10" width="2" height="2" fill="#ffd23f"/><rect x="12" y="10" width="2" height="2" fill="#ffd23f"/><rect x="14" y="10" width="2" height="2" fill="#ffd23f"/><rect x="16" y="10" width="2" height="2" fill="#ffd23f"/><rect x="18" y="10" width="2" height="2" fill="#ffd23f"/><rect x="20" y="10" width="2" height="2" fill="#ffd23f"/><rect x="22" y="10" width="2" height="2" fill="#ffd23f"/><rect x="24" y="10" width="2" height="2" fill="#e09a1a"/><rect x="26" y="10" width="2" height="2" fill="#3a2400"/><rect x="2" y="12" width="2" height="2" fill="#3a2400"/><rect x="4" y="12" width="2" height="2" fill="#3a2400"/><rect x="6" y="12" width="2" height="2" fill="#e09a1a"/><rect x="8" y="12" width="2" height="2" fill="#e09a1a"/><rect x="10" y="12" width="2" height="2" fill="#e09a1a"/><rect x="12" y="12" width="2" height="2" fill="#e09a1a"/><rect x="14" y="12" width="2" height="2" fill="#e09a1a"/><rect x="16" y="12" width="2" height="2" fill="#e09a1a"/><rect x="18" y="12" width="2" height="2" fill="#e09a1a"/><rect x="20" y="12" width="2" height="2" fill="#e09a1a"/><rect x="22" y="12" width="2" height="2" fill="#3a2400"/><rect x="24" y="12" width="2" height="2" fill="#3a2400"/><rect x="0" y="14" width="2" height="2" fill="#3a2400"/><rect x="2" y="14" width="2" height="2" fill="#3a2400"/><rect x="4" y="14" width="2" height="2" fill="#3a2400"/><rect x="6" y="14" width="2" height="2" fill="#3a2400"/><rect x="8" y="14" width="2" height="2" fill="#3a2400"/><rect x="10" y="14" width="2" height="2" fill="#3a2400"/><rect x="12" y="14" width="2" height="2" fill="#3a2400"/><rect x="14" y="14" width="2" height="2" fill="#3a2400"/><rect x="16" y="14" width="2" height="2" fill="#3a2400"/><rect x="18" y="14" width="2" height="2" fill="#3a2400"/><rect x="20" y="14" width="2" height="2" fill="#3a2400"/><rect x="22" y="14" width="2" height="2" fill="#3a2400"/><rect x="24" y="14" width="2" height="2" fill="#3a2400"/><rect x="26" y="14" width="2" height="2" fill="#3a2400"/><rect x="0" y="16" width="2" height="2" fill="#3a2400"/><rect x="2" y="16" width="2" height="2" fill="#ffd23f"/><rect x="4" y="16" width="2" height="2" fill="#ffd23f"/><rect x="6" y="16" width="2" height="2" fill="#fff6c0"/><rect x="8" y="16" width="2" height="2" fill="#fff6c0"/><rect x="10" y="16" width="2" height="2" fill="#ffd23f"/><rect x="12" y="16" width="2" height="2" fill="#ffd23f"/><rect x="14" y="16" width="2" height="2" fill="#ffd23f"/><rect x="16" y="16" width="2" height="2" fill="#ffd23f"/><rect x="18" y="16" width="2" height="2" fill="#ffd23f"/><rect x="20" y="16" width="2" height="2" fill="#ffd23f"/><rect x="22" y="16" width="2" height="2" fill="#ffd23f"/><rect x="24" y="16" width="2" height="2" fill="#ffd23f"/><rect x="26" y="16" width="2" height="2" fill="#e09a1a"/><rect x="28" y="16" width="2" height="2" fill="#3a2400"/><rect x="2" y="18" width="2" height="2" fill="#3a2400"/><rect x="4" y="18" width="2" height="2" fill="#3a2400"/><rect x="6" y="18" width="2" height="2" fill="#e09a1a"/><rect x="8" y="18" width="2" height="2" fill="#e09a1a"/><rect x="10" y="18" width="2" height="2" fill="#e09a1a"/><rect x="12" y="18" width="2" height="2" fill="#e09a1a"/><rect x="14" y="18" width="2" height="2" fill="#e09a1a"/><rect x="16" y="18" width="2" height="2" fill="#e09a1a"/><rect x="18" y="18" width="2" height="2" fill="#e09a1a"/><rect x="20" y="18" width="2" height="2" fill="#e09a1a"/><rect x="22" y="18" width="2" height="2" fill="#e09a1a"/><rect x="24" y="18" width="2" height="2" fill="#e09a1a"/><rect x="26" y="18" width="2" height="2" fill="#e09a1a"/><rect x="28" y="18" width="2" height="2" fill="#3a2400"/><rect x="0" y="20" width="2" height="2" fill="#3a2400"/><rect x="2" y="20" width="2" height="2" fill="#3a2400"/><rect x="4" y="20" width="2" height="2" fill="#3a2400"/><rect x="6" y="20" width="2" height="2" fill="#3a2400"/><rect x="8" y="20" width="2" height="2" fill="#3a2400"/><rect x="10" y="20" width="2" height="2" fill="#3a2400"/><rect x="12" y="20" width="2" height="2" fill="#3a2400"/><rect x="14" y="20" width="2" height="2" fill="#3a2400"/><rect x="16" y="20" width="2" height="2" fill="#3a2400"/><rect x="18" y="20" width="2" height="2" fill="#3a2400"/><rect x="20" y="20" width="2" height="2" fill="#3a2400"/><rect x="22" y="20" width="2" height="2" fill="#3a2400"/><rect x="24" y="20" width="2" height="2" fill="#3a2400"/><rect x="26" y="20" width="2" height="2" fill="#3a2400"/><rect x="28" y="20" width="2" height="2" fill="#3a2400"/><rect x="0" y="22" width="2" height="2" fill="#3a2400"/><rect x="2" y="22" width="2" height="2" fill="#ffd23f"/><rect x="4" y="22" width="2" height="2" fill="#ffd23f"/><rect x="6" y="22" width="2" height="2" fill="#fff6c0"/><rect x="8" y="22" width="2" height="2" fill="#fff6c0"/><rect x="10" y="22" width="2" height="2" fill="#ffd23f"/><rect x="12" y="22" width="2" height="2" fill="#ffd23f"/><rect x="14" y="22" width="2" height="2" fill="#ffd23f"/><rect x="16" y="22" width="2" height="2" fill="#ffd23f"/><rect x="18" y="22" width="2" height="2" fill="#ffd23f"/><rect x="20" y="22" width="2" height="2" fill="#ffd23f"/><rect x="22" y="22" width="2" height="2" fill="#ffd23f"/><rect x="24" y="22" width="2" height="2" fill="#ffd23f"/><rect x="26" y="22" width="2" height="2" fill="#ffd23f"/><rect x="28" y="22" width="2" height="2" fill="#e09a1a"/><rect x="30" y="22" width="2" height="2" fill="#3a2400"/><rect x="2" y="24" width="2" height="2" fill="#3a2400"/><rect x="4" y="24" width="2" height="2" fill="#3a2400"/><rect x="6" y="24" width="2" height="2" fill="#e09a1a"/><rect x="8" y="24" width="2" height="2" fill="#e09a1a"/><rect x="10" y="24" width="2" height="2" fill="#e09a1a"/><rect x="12" y="24" width="2" height="2" fill="#e09a1a"/><rect x="14" y="24" width="2" height="2" fill="#e09a1a"/><rect x="16" y="24" width="2" height="2" fill="#e09a1a"/><rect x="18" y="24" width="2" height="2" fill="#e09a1a"/><rect x="20" y="24" width="2" height="2" fill="#e09a1a"/><rect x="22" y="24" width="2" height="2" fill="#e09a1a"/><rect x="24" y="24" width="2" height="2" fill="#e09a1a"/><rect x="26" y="24" width="2" height="2" fill="#e09a1a"/><rect x="28" y="24" width="2" height="2" fill="#e09a1a"/><rect x="30" y="24" width="2" height="2" fill="#3a2400"/><rect x="4" y="26" width="2" height="2" fill="#3a2400"/><rect x="6" y="26" width="2" height="2" fill="#3a2400"/><rect x="8" y="26" width="2" height="2" fill="#3a2400"/><rect x="10" y="26" width="2" height="2" fill="#3a2400"/><rect x="12" y="26" width="2" height="2" fill="#3a2400"/><rect x="14" y="26" width="2" height="2" fill="#3a2400"/><rect x="16" y="26" width="2" height="2" fill="#3a2400"/><rect x="18" y="26" width="2" height="2" fill="#3a2400"/><rect x="20" y="26" width="2" height="2" fill="#3a2400"/><rect x="22" y="26" width="2" height="2" fill="#3a2400"/><rect x="24" y="26" width="2" height="2" fill="#3a2400"/><rect x="26" y="26" width="2" height="2" fill="#3a2400"/><rect x="28" y="26" width="2" height="2" fill="#3a2400"/>
</svg>
`,b0=`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="40" viewBox="0 0 96 40" shape-rendering="crispEdges">
  <!-- 프레임 바닥: 픽셀 잔디·흙 블록 (가로 타일) -->
  <rect x="0" y="0" width="4" height="4" fill="#2fbf5f"/><rect x="4" y="0" width="4" height="4" fill="#2fbf5f"/><rect x="8" y="0" width="4" height="4" fill="#2fbf5f"/><rect x="12" y="0" width="4" height="4" fill="#2fbf5f"/><rect x="16" y="0" width="4" height="4" fill="#2fbf5f"/><rect x="20" y="0" width="4" height="4" fill="#2fbf5f"/><rect x="24" y="0" width="4" height="4" fill="#2fbf5f"/><rect x="28" y="0" width="4" height="4" fill="#2fbf5f"/><rect x="32" y="0" width="4" height="4" fill="#2fbf5f"/><rect x="36" y="0" width="4" height="4" fill="#2fbf5f"/><rect x="40" y="0" width="4" height="4" fill="#2fbf5f"/><rect x="44" y="0" width="4" height="4" fill="#2fbf5f"/><rect x="48" y="0" width="4" height="4" fill="#2fbf5f"/><rect x="52" y="0" width="4" height="4" fill="#2fbf5f"/><rect x="56" y="0" width="4" height="4" fill="#2fbf5f"/><rect x="60" y="0" width="4" height="4" fill="#2fbf5f"/><rect x="64" y="0" width="4" height="4" fill="#2fbf5f"/><rect x="68" y="0" width="4" height="4" fill="#2fbf5f"/><rect x="72" y="0" width="4" height="4" fill="#2fbf5f"/><rect x="76" y="0" width="4" height="4" fill="#2fbf5f"/><rect x="80" y="0" width="4" height="4" fill="#2fbf5f"/><rect x="84" y="0" width="4" height="4" fill="#2fbf5f"/><rect x="88" y="0" width="4" height="4" fill="#2fbf5f"/><rect x="92" y="0" width="4" height="4" fill="#2fbf5f"/><rect x="0" y="4" width="4" height="4" fill="#7dff9e"/><rect x="4" y="4" width="4" height="4" fill="#2fbf5f"/><rect x="8" y="4" width="4" height="4" fill="#7dff9e"/><rect x="12" y="4" width="4" height="4" fill="#2fbf5f"/><rect x="16" y="4" width="4" height="4" fill="#2fbf5f"/><rect x="20" y="4" width="4" height="4" fill="#7dff9e"/><rect x="24" y="4" width="4" height="4" fill="#2fbf5f"/><rect x="28" y="4" width="4" height="4" fill="#2fbf5f"/><rect x="32" y="4" width="4" height="4" fill="#2fbf5f"/><rect x="36" y="4" width="4" height="4" fill="#7dff9e"/><rect x="40" y="4" width="4" height="4" fill="#2fbf5f"/><rect x="44" y="4" width="4" height="4" fill="#2fbf5f"/><rect x="48" y="4" width="4" height="4" fill="#7dff9e"/><rect x="52" y="4" width="4" height="4" fill="#2fbf5f"/><rect x="56" y="4" width="4" height="4" fill="#7dff9e"/><rect x="60" y="4" width="4" height="4" fill="#2fbf5f"/><rect x="64" y="4" width="4" height="4" fill="#2fbf5f"/><rect x="68" y="4" width="4" height="4" fill="#2fbf5f"/><rect x="72" y="4" width="4" height="4" fill="#7dff9e"/><rect x="76" y="4" width="4" height="4" fill="#2fbf5f"/><rect x="80" y="4" width="4" height="4" fill="#7dff9e"/><rect x="84" y="4" width="4" height="4" fill="#2fbf5f"/><rect x="88" y="4" width="4" height="4" fill="#2fbf5f"/><rect x="92" y="4" width="4" height="4" fill="#7dff9e"/><rect x="0" y="8" width="4" height="4" fill="#5a3420"/><rect x="4" y="8" width="4" height="4" fill="#2fbf5f"/><rect x="8" y="8" width="4" height="4" fill="#5a3420"/><rect x="12" y="8" width="4" height="4" fill="#5a3420"/><rect x="16" y="8" width="4" height="4" fill="#5a3420"/><rect x="20" y="8" width="4" height="4" fill="#2fbf5f"/><rect x="24" y="8" width="4" height="4" fill="#5a3420"/><rect x="28" y="8" width="4" height="4" fill="#5a3420"/><rect x="32" y="8" width="4" height="4" fill="#5a3420"/><rect x="36" y="8" width="4" height="4" fill="#5a3420"/><rect x="40" y="8" width="4" height="4" fill="#5a3420"/><rect x="44" y="8" width="4" height="4" fill="#2fbf5f"/><rect x="48" y="8" width="4" height="4" fill="#5a3420"/><rect x="52" y="8" width="4" height="4" fill="#5a3420"/><rect x="56" y="8" width="4" height="4" fill="#5a3420"/><rect x="60" y="8" width="4" height="4" fill="#5a3420"/><rect x="64" y="8" width="4" height="4" fill="#2fbf5f"/><rect x="68" y="8" width="4" height="4" fill="#5a3420"/><rect x="72" y="8" width="4" height="4" fill="#5a3420"/><rect x="76" y="8" width="4" height="4" fill="#5a3420"/><rect x="80" y="8" width="4" height="4" fill="#5a3420"/><rect x="84" y="8" width="4" height="4" fill="#5a3420"/><rect x="88" y="8" width="4" height="4" fill="#2fbf5f"/><rect x="92" y="8" width="4" height="4" fill="#5a3420"/><rect x="0" y="12" width="4" height="4" fill="#5a3420"/><rect x="4" y="12" width="4" height="4" fill="#5a3420"/><rect x="8" y="12" width="4" height="4" fill="#5a3420"/><rect x="12" y="12" width="4" height="4" fill="#5a3420"/><rect x="16" y="12" width="4" height="4" fill="#5a3420"/><rect x="20" y="12" width="4" height="4" fill="#5a3420"/><rect x="24" y="12" width="4" height="4" fill="#3a2014"/><rect x="28" y="12" width="4" height="4" fill="#5a3420"/><rect x="32" y="12" width="4" height="4" fill="#5a3420"/><rect x="36" y="12" width="4" height="4" fill="#5a3420"/><rect x="40" y="12" width="4" height="4" fill="#5a3420"/><rect x="44" y="12" width="4" height="4" fill="#5a3420"/><rect x="48" y="12" width="4" height="4" fill="#5a3420"/><rect x="52" y="12" width="4" height="4" fill="#5a3420"/><rect x="56" y="12" width="4" height="4" fill="#5a3420"/><rect x="60" y="12" width="4" height="4" fill="#5a3420"/><rect x="64" y="12" width="4" height="4" fill="#5a3420"/><rect x="68" y="12" width="4" height="4" fill="#3a2014"/><rect x="72" y="12" width="4" height="4" fill="#5a3420"/><rect x="76" y="12" width="4" height="4" fill="#5a3420"/><rect x="80" y="12" width="4" height="4" fill="#5a3420"/><rect x="84" y="12" width="4" height="4" fill="#5a3420"/><rect x="88" y="12" width="4" height="4" fill="#5a3420"/><rect x="92" y="12" width="4" height="4" fill="#5a3420"/><rect x="0" y="16" width="4" height="4" fill="#5a3420"/><rect x="4" y="16" width="4" height="4" fill="#5a3420"/><rect x="8" y="16" width="4" height="4" fill="#7a4a2c"/><rect x="12" y="16" width="4" height="4" fill="#5a3420"/><rect x="16" y="16" width="4" height="4" fill="#5a3420"/><rect x="20" y="16" width="4" height="4" fill="#5a3420"/><rect x="24" y="16" width="4" height="4" fill="#5a3420"/><rect x="28" y="16" width="4" height="4" fill="#5a3420"/><rect x="32" y="16" width="4" height="4" fill="#5a3420"/><rect x="36" y="16" width="4" height="4" fill="#5a3420"/><rect x="40" y="16" width="4" height="4" fill="#5a3420"/><rect x="44" y="16" width="4" height="4" fill="#5a3420"/><rect x="48" y="16" width="4" height="4" fill="#7a4a2c"/><rect x="52" y="16" width="4" height="4" fill="#5a3420"/><rect x="56" y="16" width="4" height="4" fill="#5a3420"/><rect x="60" y="16" width="4" height="4" fill="#5a3420"/><rect x="64" y="16" width="4" height="4" fill="#5a3420"/><rect x="68" y="16" width="4" height="4" fill="#5a3420"/><rect x="72" y="16" width="4" height="4" fill="#5a3420"/><rect x="76" y="16" width="4" height="4" fill="#5a3420"/><rect x="80" y="16" width="4" height="4" fill="#5a3420"/><rect x="84" y="16" width="4" height="4" fill="#5a3420"/><rect x="88" y="16" width="4" height="4" fill="#7a4a2c"/><rect x="92" y="16" width="4" height="4" fill="#5a3420"/><rect x="0" y="20" width="4" height="4" fill="#5a3420"/><rect x="4" y="20" width="4" height="4" fill="#5a3420"/><rect x="8" y="20" width="4" height="4" fill="#5a3420"/><rect x="12" y="20" width="4" height="4" fill="#5a3420"/><rect x="16" y="20" width="4" height="4" fill="#5a3420"/><rect x="20" y="20" width="4" height="4" fill="#5a3420"/><rect x="24" y="20" width="4" height="4" fill="#5a3420"/><rect x="28" y="20" width="4" height="4" fill="#5a3420"/><rect x="32" y="20" width="4" height="4" fill="#5a3420"/><rect x="36" y="20" width="4" height="4" fill="#3a2014"/><rect x="40" y="20" width="4" height="4" fill="#5a3420"/><rect x="44" y="20" width="4" height="4" fill="#5a3420"/><rect x="48" y="20" width="4" height="4" fill="#5a3420"/><rect x="52" y="20" width="4" height="4" fill="#5a3420"/><rect x="56" y="20" width="4" height="4" fill="#5a3420"/><rect x="60" y="20" width="4" height="4" fill="#5a3420"/><rect x="64" y="20" width="4" height="4" fill="#5a3420"/><rect x="68" y="20" width="4" height="4" fill="#5a3420"/><rect x="72" y="20" width="4" height="4" fill="#5a3420"/><rect x="76" y="20" width="4" height="4" fill="#5a3420"/><rect x="80" y="20" width="4" height="4" fill="#5a3420"/><rect x="84" y="20" width="4" height="4" fill="#5a3420"/><rect x="88" y="20" width="4" height="4" fill="#5a3420"/><rect x="92" y="20" width="4" height="4" fill="#5a3420"/><rect x="0" y="24" width="4" height="4" fill="#5a3420"/><rect x="4" y="24" width="4" height="4" fill="#3a2014"/><rect x="8" y="24" width="4" height="4" fill="#5a3420"/><rect x="12" y="24" width="4" height="4" fill="#5a3420"/><rect x="16" y="24" width="4" height="4" fill="#5a3420"/><rect x="20" y="24" width="4" height="4" fill="#5a3420"/><rect x="24" y="24" width="4" height="4" fill="#5a3420"/><rect x="28" y="24" width="4" height="4" fill="#7a4a2c"/><rect x="32" y="24" width="4" height="4" fill="#5a3420"/><rect x="36" y="24" width="4" height="4" fill="#5a3420"/><rect x="40" y="24" width="4" height="4" fill="#5a3420"/><rect x="44" y="24" width="4" height="4" fill="#5a3420"/><rect x="48" y="24" width="4" height="4" fill="#5a3420"/><rect x="52" y="24" width="4" height="4" fill="#5a3420"/><rect x="56" y="24" width="4" height="4" fill="#5a3420"/><rect x="60" y="24" width="4" height="4" fill="#3a2014"/><rect x="64" y="24" width="4" height="4" fill="#5a3420"/><rect x="68" y="24" width="4" height="4" fill="#5a3420"/><rect x="72" y="24" width="4" height="4" fill="#5a3420"/><rect x="76" y="24" width="4" height="4" fill="#7a4a2c"/><rect x="80" y="24" width="4" height="4" fill="#5a3420"/><rect x="84" y="24" width="4" height="4" fill="#5a3420"/><rect x="88" y="24" width="4" height="4" fill="#5a3420"/><rect x="92" y="24" width="4" height="4" fill="#5a3420"/><rect x="0" y="28" width="4" height="4" fill="#5a3420"/><rect x="4" y="28" width="4" height="4" fill="#5a3420"/><rect x="8" y="28" width="4" height="4" fill="#5a3420"/><rect x="12" y="28" width="4" height="4" fill="#5a3420"/><rect x="16" y="28" width="4" height="4" fill="#5a3420"/><rect x="20" y="28" width="4" height="4" fill="#5a3420"/><rect x="24" y="28" width="4" height="4" fill="#5a3420"/><rect x="28" y="28" width="4" height="4" fill="#5a3420"/><rect x="32" y="28" width="4" height="4" fill="#5a3420"/><rect x="36" y="28" width="4" height="4" fill="#5a3420"/><rect x="40" y="28" width="4" height="4" fill="#5a3420"/><rect x="44" y="28" width="4" height="4" fill="#5a3420"/><rect x="48" y="28" width="4" height="4" fill="#3a2014"/><rect x="52" y="28" width="4" height="4" fill="#5a3420"/><rect x="56" y="28" width="4" height="4" fill="#5a3420"/><rect x="60" y="28" width="4" height="4" fill="#5a3420"/><rect x="64" y="28" width="4" height="4" fill="#5a3420"/><rect x="68" y="28" width="4" height="4" fill="#5a3420"/><rect x="72" y="28" width="4" height="4" fill="#5a3420"/><rect x="76" y="28" width="4" height="4" fill="#5a3420"/><rect x="80" y="28" width="4" height="4" fill="#5a3420"/><rect x="84" y="28" width="4" height="4" fill="#5a3420"/><rect x="88" y="28" width="4" height="4" fill="#5a3420"/><rect x="92" y="28" width="4" height="4" fill="#5a3420"/><rect x="0" y="32" width="4" height="4" fill="#5a3420"/><rect x="4" y="32" width="4" height="4" fill="#5a3420"/><rect x="8" y="32" width="4" height="4" fill="#5a3420"/><rect x="12" y="32" width="4" height="4" fill="#7a4a2c"/><rect x="16" y="32" width="4" height="4" fill="#5a3420"/><rect x="20" y="32" width="4" height="4" fill="#5a3420"/><rect x="24" y="32" width="4" height="4" fill="#5a3420"/><rect x="28" y="32" width="4" height="4" fill="#5a3420"/><rect x="32" y="32" width="4" height="4" fill="#3a2014"/><rect x="36" y="32" width="4" height="4" fill="#5a3420"/><rect x="40" y="32" width="4" height="4" fill="#5a3420"/><rect x="44" y="32" width="4" height="4" fill="#5a3420"/><rect x="48" y="32" width="4" height="4" fill="#5a3420"/><rect x="52" y="32" width="4" height="4" fill="#5a3420"/><rect x="56" y="32" width="4" height="4" fill="#5a3420"/><rect x="60" y="32" width="4" height="4" fill="#5a3420"/><rect x="64" y="32" width="4" height="4" fill="#5a3420"/><rect x="68" y="32" width="4" height="4" fill="#7a4a2c"/><rect x="72" y="32" width="4" height="4" fill="#5a3420"/><rect x="76" y="32" width="4" height="4" fill="#5a3420"/><rect x="80" y="32" width="4" height="4" fill="#5a3420"/><rect x="84" y="32" width="4" height="4" fill="#5a3420"/><rect x="88" y="32" width="4" height="4" fill="#5a3420"/><rect x="92" y="32" width="4" height="4" fill="#3a2014"/><rect x="0" y="36" width="4" height="4" fill="#5a3420"/><rect x="4" y="36" width="4" height="4" fill="#5a3420"/><rect x="8" y="36" width="4" height="4" fill="#5a3420"/><rect x="12" y="36" width="4" height="4" fill="#5a3420"/><rect x="16" y="36" width="4" height="4" fill="#5a3420"/><rect x="20" y="36" width="4" height="4" fill="#5a3420"/><rect x="24" y="36" width="4" height="4" fill="#5a3420"/><rect x="28" y="36" width="4" height="4" fill="#5a3420"/><rect x="32" y="36" width="4" height="4" fill="#5a3420"/><rect x="36" y="36" width="4" height="4" fill="#5a3420"/><rect x="40" y="36" width="4" height="4" fill="#5a3420"/><rect x="44" y="36" width="4" height="4" fill="#5a3420"/><rect x="48" y="36" width="4" height="4" fill="#5a3420"/><rect x="52" y="36" width="4" height="4" fill="#5a3420"/><rect x="56" y="36" width="4" height="4" fill="#5a3420"/><rect x="60" y="36" width="4" height="4" fill="#5a3420"/><rect x="64" y="36" width="4" height="4" fill="#5a3420"/><rect x="68" y="36" width="4" height="4" fill="#5a3420"/><rect x="72" y="36" width="4" height="4" fill="#5a3420"/><rect x="76" y="36" width="4" height="4" fill="#5a3420"/><rect x="80" y="36" width="4" height="4" fill="#5a3420"/><rect x="84" y="36" width="4" height="4" fill="#5a3420"/><rect x="88" y="36" width="4" height="4" fill="#5a3420"/><rect x="92" y="36" width="4" height="4" fill="#5a3420"/>
</svg>
`,k0=`<svg xmlns="http://www.w3.org/2000/svg" width="86" height="22" viewBox="0 0 86 22" shape-rendering="crispEdges">
  <!-- 구독 카드 왼쪽 아래: 픽셀 하트 3개 (체력바) -->
  <rect x="4" y="0" width="2" height="2" fill="#1a0610"/><rect x="6" y="0" width="2" height="2" fill="#1a0610"/><rect x="8" y="0" width="2" height="2" fill="#1a0610"/><rect x="16" y="0" width="2" height="2" fill="#1a0610"/><rect x="18" y="0" width="2" height="2" fill="#1a0610"/><rect x="20" y="0" width="2" height="2" fill="#1a0610"/><rect x="34" y="0" width="2" height="2" fill="#1a0610"/><rect x="36" y="0" width="2" height="2" fill="#1a0610"/><rect x="38" y="0" width="2" height="2" fill="#1a0610"/><rect x="46" y="0" width="2" height="2" fill="#1a0610"/><rect x="48" y="0" width="2" height="2" fill="#1a0610"/><rect x="50" y="0" width="2" height="2" fill="#1a0610"/><rect x="64" y="0" width="2" height="2" fill="#1a0610"/><rect x="66" y="0" width="2" height="2" fill="#1a0610"/><rect x="68" y="0" width="2" height="2" fill="#1a0610"/><rect x="76" y="0" width="2" height="2" fill="#1a0610"/><rect x="78" y="0" width="2" height="2" fill="#1a0610"/><rect x="80" y="0" width="2" height="2" fill="#1a0610"/><rect x="2" y="2" width="2" height="2" fill="#1a0610"/><rect x="4" y="2" width="2" height="2" fill="#ff4f8b"/><rect x="6" y="2" width="2" height="2" fill="#ff4f8b"/><rect x="8" y="2" width="2" height="2" fill="#ff4f8b"/><rect x="10" y="2" width="2" height="2" fill="#1a0610"/><rect x="14" y="2" width="2" height="2" fill="#1a0610"/><rect x="16" y="2" width="2" height="2" fill="#ff4f8b"/><rect x="18" y="2" width="2" height="2" fill="#ff4f8b"/><rect x="20" y="2" width="2" height="2" fill="#ff4f8b"/><rect x="22" y="2" width="2" height="2" fill="#1a0610"/><rect x="32" y="2" width="2" height="2" fill="#1a0610"/><rect x="34" y="2" width="2" height="2" fill="#ff4f8b"/><rect x="36" y="2" width="2" height="2" fill="#ff4f8b"/><rect x="38" y="2" width="2" height="2" fill="#ff4f8b"/><rect x="40" y="2" width="2" height="2" fill="#1a0610"/><rect x="44" y="2" width="2" height="2" fill="#1a0610"/><rect x="46" y="2" width="2" height="2" fill="#ff4f8b"/><rect x="48" y="2" width="2" height="2" fill="#ff4f8b"/><rect x="50" y="2" width="2" height="2" fill="#ff4f8b"/><rect x="52" y="2" width="2" height="2" fill="#1a0610"/><rect x="62" y="2" width="2" height="2" fill="#1a0610"/><rect x="64" y="2" width="2" height="2" fill="#ff4f8b"/><rect x="66" y="2" width="2" height="2" fill="#ff4f8b"/><rect x="68" y="2" width="2" height="2" fill="#ff4f8b"/><rect x="70" y="2" width="2" height="2" fill="#1a0610"/><rect x="74" y="2" width="2" height="2" fill="#1a0610"/><rect x="76" y="2" width="2" height="2" fill="#ff4f8b"/><rect x="78" y="2" width="2" height="2" fill="#ff4f8b"/><rect x="80" y="2" width="2" height="2" fill="#ff4f8b"/><rect x="82" y="2" width="2" height="2" fill="#1a0610"/><rect x="0" y="4" width="2" height="2" fill="#1a0610"/><rect x="2" y="4" width="2" height="2" fill="#ff4f8b"/><rect x="4" y="4" width="2" height="2" fill="#ffd0e0"/><rect x="6" y="4" width="2" height="2" fill="#ffd0e0"/><rect x="8" y="4" width="2" height="2" fill="#ff4f8b"/><rect x="10" y="4" width="2" height="2" fill="#ff4f8b"/><rect x="12" y="4" width="2" height="2" fill="#1a0610"/><rect x="14" y="4" width="2" height="2" fill="#ff4f8b"/><rect x="16" y="4" width="2" height="2" fill="#ff4f8b"/><rect x="18" y="4" width="2" height="2" fill="#ff4f8b"/><rect x="20" y="4" width="2" height="2" fill="#ff4f8b"/><rect x="22" y="4" width="2" height="2" fill="#ff4f8b"/><rect x="24" y="4" width="2" height="2" fill="#1a0610"/><rect x="30" y="4" width="2" height="2" fill="#1a0610"/><rect x="32" y="4" width="2" height="2" fill="#ff4f8b"/><rect x="34" y="4" width="2" height="2" fill="#ffd0e0"/><rect x="36" y="4" width="2" height="2" fill="#ffd0e0"/><rect x="38" y="4" width="2" height="2" fill="#ff4f8b"/><rect x="40" y="4" width="2" height="2" fill="#ff4f8b"/><rect x="42" y="4" width="2" height="2" fill="#1a0610"/><rect x="44" y="4" width="2" height="2" fill="#ff4f8b"/><rect x="46" y="4" width="2" height="2" fill="#ff4f8b"/><rect x="48" y="4" width="2" height="2" fill="#ff4f8b"/><rect x="50" y="4" width="2" height="2" fill="#ff4f8b"/><rect x="52" y="4" width="2" height="2" fill="#ff4f8b"/><rect x="54" y="4" width="2" height="2" fill="#1a0610"/><rect x="60" y="4" width="2" height="2" fill="#1a0610"/><rect x="62" y="4" width="2" height="2" fill="#ff4f8b"/><rect x="64" y="4" width="2" height="2" fill="#ffd0e0"/><rect x="66" y="4" width="2" height="2" fill="#ffd0e0"/><rect x="68" y="4" width="2" height="2" fill="#ff4f8b"/><rect x="70" y="4" width="2" height="2" fill="#ff4f8b"/><rect x="72" y="4" width="2" height="2" fill="#1a0610"/><rect x="74" y="4" width="2" height="2" fill="#ff4f8b"/><rect x="76" y="4" width="2" height="2" fill="#ff4f8b"/><rect x="78" y="4" width="2" height="2" fill="#ff4f8b"/><rect x="80" y="4" width="2" height="2" fill="#ff4f8b"/><rect x="82" y="4" width="2" height="2" fill="#ff4f8b"/><rect x="84" y="4" width="2" height="2" fill="#1a0610"/><rect x="0" y="6" width="2" height="2" fill="#1a0610"/><rect x="2" y="6" width="2" height="2" fill="#ff4f8b"/><rect x="4" y="6" width="2" height="2" fill="#ffd0e0"/><rect x="6" y="6" width="2" height="2" fill="#ff4f8b"/><rect x="8" y="6" width="2" height="2" fill="#ff4f8b"/><rect x="10" y="6" width="2" height="2" fill="#ff4f8b"/><rect x="12" y="6" width="2" height="2" fill="#ff4f8b"/><rect x="14" y="6" width="2" height="2" fill="#ff4f8b"/><rect x="16" y="6" width="2" height="2" fill="#ff4f8b"/><rect x="18" y="6" width="2" height="2" fill="#ff4f8b"/><rect x="20" y="6" width="2" height="2" fill="#ff4f8b"/><rect x="22" y="6" width="2" height="2" fill="#c02a62"/><rect x="24" y="6" width="2" height="2" fill="#1a0610"/><rect x="30" y="6" width="2" height="2" fill="#1a0610"/><rect x="32" y="6" width="2" height="2" fill="#ff4f8b"/><rect x="34" y="6" width="2" height="2" fill="#ffd0e0"/><rect x="36" y="6" width="2" height="2" fill="#ff4f8b"/><rect x="38" y="6" width="2" height="2" fill="#ff4f8b"/><rect x="40" y="6" width="2" height="2" fill="#ff4f8b"/><rect x="42" y="6" width="2" height="2" fill="#ff4f8b"/><rect x="44" y="6" width="2" height="2" fill="#ff4f8b"/><rect x="46" y="6" width="2" height="2" fill="#ff4f8b"/><rect x="48" y="6" width="2" height="2" fill="#ff4f8b"/><rect x="50" y="6" width="2" height="2" fill="#ff4f8b"/><rect x="52" y="6" width="2" height="2" fill="#c02a62"/><rect x="54" y="6" width="2" height="2" fill="#1a0610"/><rect x="60" y="6" width="2" height="2" fill="#1a0610"/><rect x="62" y="6" width="2" height="2" fill="#ff4f8b"/><rect x="64" y="6" width="2" height="2" fill="#ffd0e0"/><rect x="66" y="6" width="2" height="2" fill="#ff4f8b"/><rect x="68" y="6" width="2" height="2" fill="#ff4f8b"/><rect x="70" y="6" width="2" height="2" fill="#ff4f8b"/><rect x="72" y="6" width="2" height="2" fill="#ff4f8b"/><rect x="74" y="6" width="2" height="2" fill="#ff4f8b"/><rect x="76" y="6" width="2" height="2" fill="#ff4f8b"/><rect x="78" y="6" width="2" height="2" fill="#ff4f8b"/><rect x="80" y="6" width="2" height="2" fill="#ff4f8b"/><rect x="82" y="6" width="2" height="2" fill="#c02a62"/><rect x="84" y="6" width="2" height="2" fill="#1a0610"/><rect x="0" y="8" width="2" height="2" fill="#1a0610"/><rect x="2" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="4" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="6" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="8" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="10" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="12" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="14" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="16" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="18" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="20" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="22" y="8" width="2" height="2" fill="#c02a62"/><rect x="24" y="8" width="2" height="2" fill="#1a0610"/><rect x="30" y="8" width="2" height="2" fill="#1a0610"/><rect x="32" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="34" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="36" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="38" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="40" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="42" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="44" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="46" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="48" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="50" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="52" y="8" width="2" height="2" fill="#c02a62"/><rect x="54" y="8" width="2" height="2" fill="#1a0610"/><rect x="60" y="8" width="2" height="2" fill="#1a0610"/><rect x="62" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="64" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="66" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="68" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="70" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="72" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="74" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="76" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="78" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="80" y="8" width="2" height="2" fill="#ff4f8b"/><rect x="82" y="8" width="2" height="2" fill="#c02a62"/><rect x="84" y="8" width="2" height="2" fill="#1a0610"/><rect x="2" y="10" width="2" height="2" fill="#1a0610"/><rect x="4" y="10" width="2" height="2" fill="#ff4f8b"/><rect x="6" y="10" width="2" height="2" fill="#ff4f8b"/><rect x="8" y="10" width="2" height="2" fill="#ff4f8b"/><rect x="10" y="10" width="2" height="2" fill="#ff4f8b"/><rect x="12" y="10" width="2" height="2" fill="#ff4f8b"/><rect x="14" y="10" width="2" height="2" fill="#ff4f8b"/><rect x="16" y="10" width="2" height="2" fill="#ff4f8b"/><rect x="18" y="10" width="2" height="2" fill="#ff4f8b"/><rect x="20" y="10" width="2" height="2" fill="#c02a62"/><rect x="22" y="10" width="2" height="2" fill="#1a0610"/><rect x="32" y="10" width="2" height="2" fill="#1a0610"/><rect x="34" y="10" width="2" height="2" fill="#ff4f8b"/><rect x="36" y="10" width="2" height="2" fill="#ff4f8b"/><rect x="38" y="10" width="2" height="2" fill="#ff4f8b"/><rect x="40" y="10" width="2" height="2" fill="#ff4f8b"/><rect x="42" y="10" width="2" height="2" fill="#ff4f8b"/><rect x="44" y="10" width="2" height="2" fill="#ff4f8b"/><rect x="46" y="10" width="2" height="2" fill="#ff4f8b"/><rect x="48" y="10" width="2" height="2" fill="#ff4f8b"/><rect x="50" y="10" width="2" height="2" fill="#c02a62"/><rect x="52" y="10" width="2" height="2" fill="#1a0610"/><rect x="62" y="10" width="2" height="2" fill="#1a0610"/><rect x="64" y="10" width="2" height="2" fill="#ff4f8b"/><rect x="66" y="10" width="2" height="2" fill="#ff4f8b"/><rect x="68" y="10" width="2" height="2" fill="#ff4f8b"/><rect x="70" y="10" width="2" height="2" fill="#ff4f8b"/><rect x="72" y="10" width="2" height="2" fill="#ff4f8b"/><rect x="74" y="10" width="2" height="2" fill="#ff4f8b"/><rect x="76" y="10" width="2" height="2" fill="#ff4f8b"/><rect x="78" y="10" width="2" height="2" fill="#ff4f8b"/><rect x="80" y="10" width="2" height="2" fill="#c02a62"/><rect x="82" y="10" width="2" height="2" fill="#1a0610"/><rect x="4" y="12" width="2" height="2" fill="#1a0610"/><rect x="6" y="12" width="2" height="2" fill="#ff4f8b"/><rect x="8" y="12" width="2" height="2" fill="#ff4f8b"/><rect x="10" y="12" width="2" height="2" fill="#ff4f8b"/><rect x="12" y="12" width="2" height="2" fill="#ff4f8b"/><rect x="14" y="12" width="2" height="2" fill="#ff4f8b"/><rect x="16" y="12" width="2" height="2" fill="#ff4f8b"/><rect x="18" y="12" width="2" height="2" fill="#c02a62"/><rect x="20" y="12" width="2" height="2" fill="#1a0610"/><rect x="34" y="12" width="2" height="2" fill="#1a0610"/><rect x="36" y="12" width="2" height="2" fill="#ff4f8b"/><rect x="38" y="12" width="2" height="2" fill="#ff4f8b"/><rect x="40" y="12" width="2" height="2" fill="#ff4f8b"/><rect x="42" y="12" width="2" height="2" fill="#ff4f8b"/><rect x="44" y="12" width="2" height="2" fill="#ff4f8b"/><rect x="46" y="12" width="2" height="2" fill="#ff4f8b"/><rect x="48" y="12" width="2" height="2" fill="#c02a62"/><rect x="50" y="12" width="2" height="2" fill="#1a0610"/><rect x="64" y="12" width="2" height="2" fill="#1a0610"/><rect x="66" y="12" width="2" height="2" fill="#ff4f8b"/><rect x="68" y="12" width="2" height="2" fill="#ff4f8b"/><rect x="70" y="12" width="2" height="2" fill="#ff4f8b"/><rect x="72" y="12" width="2" height="2" fill="#ff4f8b"/><rect x="74" y="12" width="2" height="2" fill="#ff4f8b"/><rect x="76" y="12" width="2" height="2" fill="#ff4f8b"/><rect x="78" y="12" width="2" height="2" fill="#c02a62"/><rect x="80" y="12" width="2" height="2" fill="#1a0610"/><rect x="6" y="14" width="2" height="2" fill="#1a0610"/><rect x="8" y="14" width="2" height="2" fill="#ff4f8b"/><rect x="10" y="14" width="2" height="2" fill="#ff4f8b"/><rect x="12" y="14" width="2" height="2" fill="#ff4f8b"/><rect x="14" y="14" width="2" height="2" fill="#ff4f8b"/><rect x="16" y="14" width="2" height="2" fill="#c02a62"/><rect x="18" y="14" width="2" height="2" fill="#1a0610"/><rect x="36" y="14" width="2" height="2" fill="#1a0610"/><rect x="38" y="14" width="2" height="2" fill="#ff4f8b"/><rect x="40" y="14" width="2" height="2" fill="#ff4f8b"/><rect x="42" y="14" width="2" height="2" fill="#ff4f8b"/><rect x="44" y="14" width="2" height="2" fill="#ff4f8b"/><rect x="46" y="14" width="2" height="2" fill="#c02a62"/><rect x="48" y="14" width="2" height="2" fill="#1a0610"/><rect x="66" y="14" width="2" height="2" fill="#1a0610"/><rect x="68" y="14" width="2" height="2" fill="#ff4f8b"/><rect x="70" y="14" width="2" height="2" fill="#ff4f8b"/><rect x="72" y="14" width="2" height="2" fill="#ff4f8b"/><rect x="74" y="14" width="2" height="2" fill="#ff4f8b"/><rect x="76" y="14" width="2" height="2" fill="#c02a62"/><rect x="78" y="14" width="2" height="2" fill="#1a0610"/><rect x="8" y="16" width="2" height="2" fill="#1a0610"/><rect x="10" y="16" width="2" height="2" fill="#ff4f8b"/><rect x="12" y="16" width="2" height="2" fill="#ff4f8b"/><rect x="14" y="16" width="2" height="2" fill="#c02a62"/><rect x="16" y="16" width="2" height="2" fill="#1a0610"/><rect x="38" y="16" width="2" height="2" fill="#1a0610"/><rect x="40" y="16" width="2" height="2" fill="#ff4f8b"/><rect x="42" y="16" width="2" height="2" fill="#ff4f8b"/><rect x="44" y="16" width="2" height="2" fill="#c02a62"/><rect x="46" y="16" width="2" height="2" fill="#1a0610"/><rect x="68" y="16" width="2" height="2" fill="#1a0610"/><rect x="70" y="16" width="2" height="2" fill="#ff4f8b"/><rect x="72" y="16" width="2" height="2" fill="#ff4f8b"/><rect x="74" y="16" width="2" height="2" fill="#c02a62"/><rect x="76" y="16" width="2" height="2" fill="#1a0610"/><rect x="10" y="18" width="2" height="2" fill="#1a0610"/><rect x="12" y="18" width="2" height="2" fill="#c02a62"/><rect x="14" y="18" width="2" height="2" fill="#1a0610"/><rect x="40" y="18" width="2" height="2" fill="#1a0610"/><rect x="42" y="18" width="2" height="2" fill="#c02a62"/><rect x="44" y="18" width="2" height="2" fill="#1a0610"/><rect x="70" y="18" width="2" height="2" fill="#1a0610"/><rect x="72" y="18" width="2" height="2" fill="#c02a62"/><rect x="74" y="18" width="2" height="2" fill="#1a0610"/><rect x="12" y="20" width="2" height="2" fill="#1a0610"/><rect x="42" y="20" width="2" height="2" fill="#1a0610"/><rect x="72" y="20" width="2" height="2" fill="#1a0610"/>
</svg>
`,S0=`<svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 56 56" shape-rendering="crispEdges">
  <!-- 후원 아이콘: 픽셀 금화 -->
  <rect x="16" y="0" width="4" height="4" fill="#3a2400"/><rect x="20" y="0" width="4" height="4" fill="#3a2400"/><rect x="24" y="0" width="4" height="4" fill="#3a2400"/><rect x="28" y="0" width="4" height="4" fill="#3a2400"/><rect x="32" y="0" width="4" height="4" fill="#3a2400"/><rect x="36" y="0" width="4" height="4" fill="#3a2400"/><rect x="8" y="4" width="4" height="4" fill="#3a2400"/><rect x="12" y="4" width="4" height="4" fill="#3a2400"/><rect x="16" y="4" width="4" height="4" fill="#ffd23f"/><rect x="20" y="4" width="4" height="4" fill="#ffd23f"/><rect x="24" y="4" width="4" height="4" fill="#ffd23f"/><rect x="28" y="4" width="4" height="4" fill="#ffd23f"/><rect x="32" y="4" width="4" height="4" fill="#ffd23f"/><rect x="36" y="4" width="4" height="4" fill="#ffd23f"/><rect x="40" y="4" width="4" height="4" fill="#3a2400"/><rect x="44" y="4" width="4" height="4" fill="#3a2400"/><rect x="4" y="8" width="4" height="4" fill="#3a2400"/><rect x="8" y="8" width="4" height="4" fill="#ffd23f"/><rect x="12" y="8" width="4" height="4" fill="#ffd23f"/><rect x="16" y="8" width="4" height="4" fill="#fff6c0"/><rect x="20" y="8" width="4" height="4" fill="#fff6c0"/><rect x="24" y="8" width="4" height="4" fill="#ffd23f"/><rect x="28" y="8" width="4" height="4" fill="#ffd23f"/><rect x="32" y="8" width="4" height="4" fill="#ffd23f"/><rect x="36" y="8" width="4" height="4" fill="#ffd23f"/><rect x="40" y="8" width="4" height="4" fill="#ffd23f"/><rect x="44" y="8" width="4" height="4" fill="#e09a1a"/><rect x="48" y="8" width="4" height="4" fill="#3a2400"/><rect x="4" y="12" width="4" height="4" fill="#3a2400"/><rect x="8" y="12" width="4" height="4" fill="#ffd23f"/><rect x="12" y="12" width="4" height="4" fill="#fff6c0"/><rect x="16" y="12" width="4" height="4" fill="#ffd23f"/><rect x="20" y="12" width="4" height="4" fill="#ffd23f"/><rect x="24" y="12" width="4" height="4" fill="#e09a1a"/><rect x="28" y="12" width="4" height="4" fill="#e09a1a"/><rect x="32" y="12" width="4" height="4" fill="#ffd23f"/><rect x="36" y="12" width="4" height="4" fill="#ffd23f"/><rect x="40" y="12" width="4" height="4" fill="#ffd23f"/><rect x="44" y="12" width="4" height="4" fill="#e09a1a"/><rect x="48" y="12" width="4" height="4" fill="#3a2400"/><rect x="0" y="16" width="4" height="4" fill="#3a2400"/><rect x="4" y="16" width="4" height="4" fill="#ffd23f"/><rect x="8" y="16" width="4" height="4" fill="#ffd23f"/><rect x="12" y="16" width="4" height="4" fill="#fff6c0"/><rect x="16" y="16" width="4" height="4" fill="#ffd23f"/><rect x="20" y="16" width="4" height="4" fill="#ffd23f"/><rect x="24" y="16" width="4" height="4" fill="#e09a1a"/><rect x="28" y="16" width="4" height="4" fill="#fff6c0"/><rect x="32" y="16" width="4" height="4" fill="#ffd23f"/><rect x="36" y="16" width="4" height="4" fill="#ffd23f"/><rect x="40" y="16" width="4" height="4" fill="#ffd23f"/><rect x="44" y="16" width="4" height="4" fill="#ffd23f"/><rect x="48" y="16" width="4" height="4" fill="#e09a1a"/><rect x="52" y="16" width="4" height="4" fill="#3a2400"/><rect x="0" y="20" width="4" height="4" fill="#3a2400"/><rect x="4" y="20" width="4" height="4" fill="#ffd23f"/><rect x="8" y="20" width="4" height="4" fill="#fff6c0"/><rect x="12" y="20" width="4" height="4" fill="#ffd23f"/><rect x="16" y="20" width="4" height="4" fill="#ffd23f"/><rect x="20" y="20" width="4" height="4" fill="#ffd23f"/><rect x="24" y="20" width="4" height="4" fill="#e09a1a"/><rect x="28" y="20" width="4" height="4" fill="#fff6c0"/><rect x="32" y="20" width="4" height="4" fill="#ffd23f"/><rect x="36" y="20" width="4" height="4" fill="#ffd23f"/><rect x="40" y="20" width="4" height="4" fill="#ffd23f"/><rect x="44" y="20" width="4" height="4" fill="#ffd23f"/><rect x="48" y="20" width="4" height="4" fill="#e09a1a"/><rect x="52" y="20" width="4" height="4" fill="#3a2400"/><rect x="0" y="24" width="4" height="4" fill="#3a2400"/><rect x="4" y="24" width="4" height="4" fill="#ffd23f"/><rect x="8" y="24" width="4" height="4" fill="#fff6c0"/><rect x="12" y="24" width="4" height="4" fill="#ffd23f"/><rect x="16" y="24" width="4" height="4" fill="#ffd23f"/><rect x="20" y="24" width="4" height="4" fill="#ffd23f"/><rect x="24" y="24" width="4" height="4" fill="#e09a1a"/><rect x="28" y="24" width="4" height="4" fill="#fff6c0"/><rect x="32" y="24" width="4" height="4" fill="#ffd23f"/><rect x="36" y="24" width="4" height="4" fill="#ffd23f"/><rect x="40" y="24" width="4" height="4" fill="#ffd23f"/><rect x="44" y="24" width="4" height="4" fill="#ffd23f"/><rect x="48" y="24" width="4" height="4" fill="#e09a1a"/><rect x="52" y="24" width="4" height="4" fill="#3a2400"/><rect x="0" y="28" width="4" height="4" fill="#3a2400"/><rect x="4" y="28" width="4" height="4" fill="#ffd23f"/><rect x="8" y="28" width="4" height="4" fill="#fff6c0"/><rect x="12" y="28" width="4" height="4" fill="#ffd23f"/><rect x="16" y="28" width="4" height="4" fill="#ffd23f"/><rect x="20" y="28" width="4" height="4" fill="#ffd23f"/><rect x="24" y="28" width="4" height="4" fill="#e09a1a"/><rect x="28" y="28" width="4" height="4" fill="#fff6c0"/><rect x="32" y="28" width="4" height="4" fill="#ffd23f"/><rect x="36" y="28" width="4" height="4" fill="#ffd23f"/><rect x="40" y="28" width="4" height="4" fill="#ffd23f"/><rect x="44" y="28" width="4" height="4" fill="#ffd23f"/><rect x="48" y="28" width="4" height="4" fill="#e09a1a"/><rect x="52" y="28" width="4" height="4" fill="#3a2400"/><rect x="0" y="32" width="4" height="4" fill="#3a2400"/><rect x="4" y="32" width="4" height="4" fill="#ffd23f"/><rect x="8" y="32" width="4" height="4" fill="#fff6c0"/><rect x="12" y="32" width="4" height="4" fill="#ffd23f"/><rect x="16" y="32" width="4" height="4" fill="#ffd23f"/><rect x="20" y="32" width="4" height="4" fill="#ffd23f"/><rect x="24" y="32" width="4" height="4" fill="#e09a1a"/><rect x="28" y="32" width="4" height="4" fill="#fff6c0"/><rect x="32" y="32" width="4" height="4" fill="#ffd23f"/><rect x="36" y="32" width="4" height="4" fill="#ffd23f"/><rect x="40" y="32" width="4" height="4" fill="#ffd23f"/><rect x="44" y="32" width="4" height="4" fill="#ffd23f"/><rect x="48" y="32" width="4" height="4" fill="#e09a1a"/><rect x="52" y="32" width="4" height="4" fill="#3a2400"/><rect x="0" y="36" width="4" height="4" fill="#3a2400"/><rect x="4" y="36" width="4" height="4" fill="#ffd23f"/><rect x="8" y="36" width="4" height="4" fill="#ffd23f"/><rect x="12" y="36" width="4" height="4" fill="#ffd23f"/><rect x="16" y="36" width="4" height="4" fill="#ffd23f"/><rect x="20" y="36" width="4" height="4" fill="#ffd23f"/><rect x="24" y="36" width="4" height="4" fill="#e09a1a"/><rect x="28" y="36" width="4" height="4" fill="#fff6c0"/><rect x="32" y="36" width="4" height="4" fill="#ffd23f"/><rect x="36" y="36" width="4" height="4" fill="#ffd23f"/><rect x="40" y="36" width="4" height="4" fill="#ffd23f"/><rect x="44" y="36" width="4" height="4" fill="#ffd23f"/><rect x="48" y="36" width="4" height="4" fill="#e09a1a"/><rect x="52" y="36" width="4" height="4" fill="#3a2400"/><rect x="4" y="40" width="4" height="4" fill="#3a2400"/><rect x="8" y="40" width="4" height="4" fill="#ffd23f"/><rect x="12" y="40" width="4" height="4" fill="#ffd23f"/><rect x="16" y="40" width="4" height="4" fill="#ffd23f"/><rect x="20" y="40" width="4" height="4" fill="#ffd23f"/><rect x="24" y="40" width="4" height="4" fill="#e09a1a"/><rect x="28" y="40" width="4" height="4" fill="#e09a1a"/><rect x="32" y="40" width="4" height="4" fill="#ffd23f"/><rect x="36" y="40" width="4" height="4" fill="#ffd23f"/><rect x="40" y="40" width="4" height="4" fill="#ffd23f"/><rect x="44" y="40" width="4" height="4" fill="#e09a1a"/><rect x="48" y="40" width="4" height="4" fill="#3a2400"/><rect x="4" y="44" width="4" height="4" fill="#3a2400"/><rect x="8" y="44" width="4" height="4" fill="#ffd23f"/><rect x="12" y="44" width="4" height="4" fill="#ffd23f"/><rect x="16" y="44" width="4" height="4" fill="#ffd23f"/><rect x="20" y="44" width="4" height="4" fill="#ffd23f"/><rect x="24" y="44" width="4" height="4" fill="#ffd23f"/><rect x="28" y="44" width="4" height="4" fill="#ffd23f"/><rect x="32" y="44" width="4" height="4" fill="#ffd23f"/><rect x="36" y="44" width="4" height="4" fill="#ffd23f"/><rect x="40" y="44" width="4" height="4" fill="#e09a1a"/><rect x="44" y="44" width="4" height="4" fill="#e09a1a"/><rect x="48" y="44" width="4" height="4" fill="#3a2400"/><rect x="8" y="48" width="4" height="4" fill="#3a2400"/><rect x="12" y="48" width="4" height="4" fill="#3a2400"/><rect x="16" y="48" width="4" height="4" fill="#e09a1a"/><rect x="20" y="48" width="4" height="4" fill="#e09a1a"/><rect x="24" y="48" width="4" height="4" fill="#e09a1a"/><rect x="28" y="48" width="4" height="4" fill="#e09a1a"/><rect x="32" y="48" width="4" height="4" fill="#e09a1a"/><rect x="36" y="48" width="4" height="4" fill="#e09a1a"/><rect x="40" y="48" width="4" height="4" fill="#3a2400"/><rect x="44" y="48" width="4" height="4" fill="#3a2400"/><rect x="16" y="52" width="4" height="4" fill="#3a2400"/><rect x="20" y="52" width="4" height="4" fill="#3a2400"/><rect x="24" y="52" width="4" height="4" fill="#3a2400"/><rect x="28" y="52" width="4" height="4" fill="#3a2400"/><rect x="32" y="52" width="4" height="4" fill="#3a2400"/><rect x="36" y="52" width="4" height="4" fill="#3a2400"/>
</svg>
`,L0=`<svg xmlns="http://www.w3.org/2000/svg" width="52" height="44" viewBox="0 0 52 44" shape-rendering="crispEdges">
  <!-- 구독 아이콘: 픽셀 하트 -->
  <rect x="8" y="0" width="4" height="4" fill="#2a0a18"/><rect x="12" y="0" width="4" height="4" fill="#2a0a18"/><rect x="16" y="0" width="4" height="4" fill="#2a0a18"/><rect x="32" y="0" width="4" height="4" fill="#2a0a18"/><rect x="36" y="0" width="4" height="4" fill="#2a0a18"/><rect x="40" y="0" width="4" height="4" fill="#2a0a18"/><rect x="4" y="4" width="4" height="4" fill="#2a0a18"/><rect x="8" y="4" width="4" height="4" fill="#ff4f8b"/><rect x="12" y="4" width="4" height="4" fill="#ff4f8b"/><rect x="16" y="4" width="4" height="4" fill="#ff4f8b"/><rect x="20" y="4" width="4" height="4" fill="#2a0a18"/><rect x="28" y="4" width="4" height="4" fill="#2a0a18"/><rect x="32" y="4" width="4" height="4" fill="#ff4f8b"/><rect x="36" y="4" width="4" height="4" fill="#ff4f8b"/><rect x="40" y="4" width="4" height="4" fill="#ff4f8b"/><rect x="44" y="4" width="4" height="4" fill="#2a0a18"/><rect x="0" y="8" width="4" height="4" fill="#2a0a18"/><rect x="4" y="8" width="4" height="4" fill="#ff4f8b"/><rect x="8" y="8" width="4" height="4" fill="#ffd0e0"/><rect x="12" y="8" width="4" height="4" fill="#ffd0e0"/><rect x="16" y="8" width="4" height="4" fill="#ff4f8b"/><rect x="20" y="8" width="4" height="4" fill="#ff4f8b"/><rect x="24" y="8" width="4" height="4" fill="#2a0a18"/><rect x="28" y="8" width="4" height="4" fill="#ff4f8b"/><rect x="32" y="8" width="4" height="4" fill="#ff4f8b"/><rect x="36" y="8" width="4" height="4" fill="#ff4f8b"/><rect x="40" y="8" width="4" height="4" fill="#ff4f8b"/><rect x="44" y="8" width="4" height="4" fill="#ff4f8b"/><rect x="48" y="8" width="4" height="4" fill="#2a0a18"/><rect x="0" y="12" width="4" height="4" fill="#2a0a18"/><rect x="4" y="12" width="4" height="4" fill="#ff4f8b"/><rect x="8" y="12" width="4" height="4" fill="#ffd0e0"/><rect x="12" y="12" width="4" height="4" fill="#ff4f8b"/><rect x="16" y="12" width="4" height="4" fill="#ff4f8b"/><rect x="20" y="12" width="4" height="4" fill="#ff4f8b"/><rect x="24" y="12" width="4" height="4" fill="#ff4f8b"/><rect x="28" y="12" width="4" height="4" fill="#ff4f8b"/><rect x="32" y="12" width="4" height="4" fill="#ff4f8b"/><rect x="36" y="12" width="4" height="4" fill="#ff4f8b"/><rect x="40" y="12" width="4" height="4" fill="#ff4f8b"/><rect x="44" y="12" width="4" height="4" fill="#c02a62"/><rect x="48" y="12" width="4" height="4" fill="#2a0a18"/><rect x="0" y="16" width="4" height="4" fill="#2a0a18"/><rect x="4" y="16" width="4" height="4" fill="#ff4f8b"/><rect x="8" y="16" width="4" height="4" fill="#ff4f8b"/><rect x="12" y="16" width="4" height="4" fill="#ff4f8b"/><rect x="16" y="16" width="4" height="4" fill="#ff4f8b"/><rect x="20" y="16" width="4" height="4" fill="#ff4f8b"/><rect x="24" y="16" width="4" height="4" fill="#ff4f8b"/><rect x="28" y="16" width="4" height="4" fill="#ff4f8b"/><rect x="32" y="16" width="4" height="4" fill="#ff4f8b"/><rect x="36" y="16" width="4" height="4" fill="#ff4f8b"/><rect x="40" y="16" width="4" height="4" fill="#ff4f8b"/><rect x="44" y="16" width="4" height="4" fill="#c02a62"/><rect x="48" y="16" width="4" height="4" fill="#2a0a18"/><rect x="4" y="20" width="4" height="4" fill="#2a0a18"/><rect x="8" y="20" width="4" height="4" fill="#ff4f8b"/><rect x="12" y="20" width="4" height="4" fill="#ff4f8b"/><rect x="16" y="20" width="4" height="4" fill="#ff4f8b"/><rect x="20" y="20" width="4" height="4" fill="#ff4f8b"/><rect x="24" y="20" width="4" height="4" fill="#ff4f8b"/><rect x="28" y="20" width="4" height="4" fill="#ff4f8b"/><rect x="32" y="20" width="4" height="4" fill="#ff4f8b"/><rect x="36" y="20" width="4" height="4" fill="#ff4f8b"/><rect x="40" y="20" width="4" height="4" fill="#c02a62"/><rect x="44" y="20" width="4" height="4" fill="#2a0a18"/><rect x="8" y="24" width="4" height="4" fill="#2a0a18"/><rect x="12" y="24" width="4" height="4" fill="#ff4f8b"/><rect x="16" y="24" width="4" height="4" fill="#ff4f8b"/><rect x="20" y="24" width="4" height="4" fill="#ff4f8b"/><rect x="24" y="24" width="4" height="4" fill="#ff4f8b"/><rect x="28" y="24" width="4" height="4" fill="#ff4f8b"/><rect x="32" y="24" width="4" height="4" fill="#ff4f8b"/><rect x="36" y="24" width="4" height="4" fill="#c02a62"/><rect x="40" y="24" width="4" height="4" fill="#2a0a18"/><rect x="12" y="28" width="4" height="4" fill="#2a0a18"/><rect x="16" y="28" width="4" height="4" fill="#ff4f8b"/><rect x="20" y="28" width="4" height="4" fill="#ff4f8b"/><rect x="24" y="28" width="4" height="4" fill="#ff4f8b"/><rect x="28" y="28" width="4" height="4" fill="#ff4f8b"/><rect x="32" y="28" width="4" height="4" fill="#c02a62"/><rect x="36" y="28" width="4" height="4" fill="#2a0a18"/><rect x="16" y="32" width="4" height="4" fill="#2a0a18"/><rect x="20" y="32" width="4" height="4" fill="#ff4f8b"/><rect x="24" y="32" width="4" height="4" fill="#ff4f8b"/><rect x="28" y="32" width="4" height="4" fill="#c02a62"/><rect x="32" y="32" width="4" height="4" fill="#2a0a18"/><rect x="20" y="36" width="4" height="4" fill="#2a0a18"/><rect x="24" y="36" width="4" height="4" fill="#c02a62"/><rect x="28" y="36" width="4" height="4" fill="#2a0a18"/><rect x="24" y="40" width="4" height="4" fill="#2a0a18"/>
</svg>
`,C0=`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="44" viewBox="0 0 48 44" shape-rendering="crispEdges">
  <!-- 프레임 오른쪽 위: 픽셀 달 -->
  <rect x="12" y="0" width="4" height="4" fill="#7a6a30"/><rect x="16" y="0" width="4" height="4" fill="#7a6a30"/><rect x="20" y="0" width="4" height="4" fill="#7a6a30"/><rect x="24" y="0" width="4" height="4" fill="#7a6a30"/><rect x="28" y="0" width="4" height="4" fill="#7a6a30"/><rect x="32" y="0" width="4" height="4" fill="#7a6a30"/><rect x="8" y="4" width="4" height="4" fill="#7a6a30"/><rect x="12" y="4" width="4" height="4" fill="#fff1b0"/><rect x="16" y="4" width="4" height="4" fill="#fff1b0"/><rect x="20" y="4" width="4" height="4" fill="#fff1b0"/><rect x="24" y="4" width="4" height="4" fill="#fff1b0"/><rect x="28" y="4" width="4" height="4" fill="#fff1b0"/><rect x="32" y="4" width="4" height="4" fill="#fff1b0"/><rect x="36" y="4" width="4" height="4" fill="#7a6a30"/><rect x="4" y="8" width="4" height="4" fill="#7a6a30"/><rect x="8" y="8" width="4" height="4" fill="#fff1b0"/><rect x="12" y="8" width="4" height="4" fill="#fff1b0"/><rect x="16" y="8" width="4" height="4" fill="#ffffff"/><rect x="20" y="8" width="4" height="4" fill="#fff1b0"/><rect x="24" y="8" width="4" height="4" fill="#fff1b0"/><rect x="28" y="8" width="4" height="4" fill="#fff1b0"/><rect x="32" y="8" width="4" height="4" fill="#fff1b0"/><rect x="36" y="8" width="4" height="4" fill="#fff1b0"/><rect x="40" y="8" width="4" height="4" fill="#7a6a30"/><rect x="0" y="12" width="4" height="4" fill="#7a6a30"/><rect x="4" y="12" width="4" height="4" fill="#fff1b0"/><rect x="8" y="12" width="4" height="4" fill="#fff1b0"/><rect x="12" y="12" width="4" height="4" fill="#ffffff"/><rect x="16" y="12" width="4" height="4" fill="#fff1b0"/><rect x="20" y="12" width="4" height="4" fill="#fff1b0"/><rect x="24" y="12" width="4" height="4" fill="#fff1b0"/><rect x="28" y="12" width="4" height="4" fill="#fff1b0"/><rect x="32" y="12" width="4" height="4" fill="#e0c870"/><rect x="36" y="12" width="4" height="4" fill="#fff1b0"/><rect x="40" y="12" width="4" height="4" fill="#fff1b0"/><rect x="44" y="12" width="4" height="4" fill="#7a6a30"/><rect x="0" y="16" width="4" height="4" fill="#7a6a30"/><rect x="4" y="16" width="4" height="4" fill="#fff1b0"/><rect x="8" y="16" width="4" height="4" fill="#ffffff"/><rect x="12" y="16" width="4" height="4" fill="#fff1b0"/><rect x="16" y="16" width="4" height="4" fill="#fff1b0"/><rect x="20" y="16" width="4" height="4" fill="#fff1b0"/><rect x="24" y="16" width="4" height="4" fill="#fff1b0"/><rect x="28" y="16" width="4" height="4" fill="#e0c870"/><rect x="32" y="16" width="4" height="4" fill="#e0c870"/><rect x="36" y="16" width="4" height="4" fill="#e0c870"/><rect x="40" y="16" width="4" height="4" fill="#fff1b0"/><rect x="44" y="16" width="4" height="4" fill="#7a6a30"/><rect x="0" y="20" width="4" height="4" fill="#7a6a30"/><rect x="4" y="20" width="4" height="4" fill="#fff1b0"/><rect x="8" y="20" width="4" height="4" fill="#fff1b0"/><rect x="12" y="20" width="4" height="4" fill="#fff1b0"/><rect x="16" y="20" width="4" height="4" fill="#fff1b0"/><rect x="20" y="20" width="4" height="4" fill="#fff1b0"/><rect x="24" y="20" width="4" height="4" fill="#fff1b0"/><rect x="28" y="20" width="4" height="4" fill="#fff1b0"/><rect x="32" y="20" width="4" height="4" fill="#e0c870"/><rect x="36" y="20" width="4" height="4" fill="#fff1b0"/><rect x="40" y="20" width="4" height="4" fill="#fff1b0"/><rect x="44" y="20" width="4" height="4" fill="#7a6a30"/><rect x="0" y="24" width="4" height="4" fill="#7a6a30"/><rect x="4" y="24" width="4" height="4" fill="#fff1b0"/><rect x="8" y="24" width="4" height="4" fill="#fff1b0"/><rect x="12" y="24" width="4" height="4" fill="#e0c870"/><rect x="16" y="24" width="4" height="4" fill="#e0c870"/><rect x="20" y="24" width="4" height="4" fill="#fff1b0"/><rect x="24" y="24" width="4" height="4" fill="#fff1b0"/><rect x="28" y="24" width="4" height="4" fill="#fff1b0"/><rect x="32" y="24" width="4" height="4" fill="#fff1b0"/><rect x="36" y="24" width="4" height="4" fill="#fff1b0"/><rect x="40" y="24" width="4" height="4" fill="#fff1b0"/><rect x="44" y="24" width="4" height="4" fill="#7a6a30"/><rect x="0" y="28" width="4" height="4" fill="#7a6a30"/><rect x="4" y="28" width="4" height="4" fill="#fff1b0"/><rect x="8" y="28" width="4" height="4" fill="#fff1b0"/><rect x="12" y="28" width="4" height="4" fill="#e0c870"/><rect x="16" y="28" width="4" height="4" fill="#e0c870"/><rect x="20" y="28" width="4" height="4" fill="#fff1b0"/><rect x="24" y="28" width="4" height="4" fill="#fff1b0"/><rect x="28" y="28" width="4" height="4" fill="#fff1b0"/><rect x="32" y="28" width="4" height="4" fill="#fff1b0"/><rect x="36" y="28" width="4" height="4" fill="#fff1b0"/><rect x="40" y="28" width="4" height="4" fill="#fff1b0"/><rect x="44" y="28" width="4" height="4" fill="#7a6a30"/><rect x="4" y="32" width="4" height="4" fill="#7a6a30"/><rect x="8" y="32" width="4" height="4" fill="#fff1b0"/><rect x="12" y="32" width="4" height="4" fill="#fff1b0"/><rect x="16" y="32" width="4" height="4" fill="#fff1b0"/><rect x="20" y="32" width="4" height="4" fill="#fff1b0"/><rect x="24" y="32" width="4" height="4" fill="#fff1b0"/><rect x="28" y="32" width="4" height="4" fill="#fff1b0"/><rect x="32" y="32" width="4" height="4" fill="#fff1b0"/><rect x="36" y="32" width="4" height="4" fill="#fff1b0"/><rect x="40" y="32" width="4" height="4" fill="#7a6a30"/><rect x="8" y="36" width="4" height="4" fill="#7a6a30"/><rect x="12" y="36" width="4" height="4" fill="#fff1b0"/><rect x="16" y="36" width="4" height="4" fill="#fff1b0"/><rect x="20" y="36" width="4" height="4" fill="#fff1b0"/><rect x="24" y="36" width="4" height="4" fill="#fff1b0"/><rect x="28" y="36" width="4" height="4" fill="#fff1b0"/><rect x="32" y="36" width="4" height="4" fill="#fff1b0"/><rect x="36" y="36" width="4" height="4" fill="#7a6a30"/><rect x="12" y="40" width="4" height="4" fill="#7a6a30"/><rect x="16" y="40" width="4" height="4" fill="#7a6a30"/><rect x="20" y="40" width="4" height="4" fill="#7a6a30"/><rect x="24" y="40" width="4" height="4" fill="#7a6a30"/><rect x="28" y="40" width="4" height="4" fill="#7a6a30"/><rect x="32" y="40" width="4" height="4" fill="#7a6a30"/>
</svg>
`,E0=`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" shape-rendering="crispEdges">
  <!-- 말풍선·카드 배경용 연한 픽셀 별 (타일) -->
  <g opacity=".9"><path d="M10 8h2v4h4v2h-4v4h-2v-4h-4v-2h4z" fill="#39ff8844"/><rect x="44" y="8" width="2" height="2" fill="#ffffff33"/><path d="M56 30h2v4h4v2h-4v4h-2v-4h-4v-2h4z" fill="#ffd23f44"/><rect x="22" y="40" width="2" height="2" fill="#ffffff2e"/><path d="M36 50h2v4h4v2h-4v4h-2v-4h-4v-2h4z" fill="#ff5fa244"/><rect x="6" y="58" width="2" height="2" fill="#ffffff2e"/></g>
</svg>
`,M0=`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120" shape-rendering="crispEdges">
  <!-- 프레임 배경: 멀리 있는 작은 픽셀 별 (타일) -->
  <g opacity=".9"><rect x="12" y="20" width="2" height="2" fill="#ffffff99"/><rect x="70" y="8" width="2" height="2" fill="#ffffff77"/><rect x="100" y="50" width="2" height="2" fill="#ffffff99"/><rect x="40" y="70" width="2" height="2" fill="#ffffff77"/><rect x="88" y="100" width="2" height="2" fill="#ffffff99"/><rect x="16" y="108" width="2" height="2" fill="#ffffff66"/></g>
</svg>
`,T0=`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200" shape-rendering="crispEdges">
  <!-- 프레임 배경: 흐르는 픽셀 별 (위아래 이어지는 타일) -->
  <g opacity=".9"><path d="M30 26h2v4h4v2h-4v4h-2v-4h-4v-2h4z" fill="#ffffff"/><path d="M150 66h2v4h4v2h-4v4h-2v-4h-4v-2h4z" fill="#39ff88"/><path d="M95 121h2v4h4v2h-4v4h-2v-4h-4v-2h4z" fill="#ffd23f"/><path d="M175 171h2v4h4v2h-4v4h-2v-4h-4v-2h4z" fill="#ff5fa2"/><rect x="70" y="50" width="2" height="2" fill="#ffffff"/><rect x="120" y="18" width="2" height="2" fill="#4fc3ff"/><rect x="20" y="100" width="2" height="2" fill="#ffffff"/><rect x="188" y="118" width="2" height="2" fill="#ffffff"/><rect x="52" y="170" width="2" height="2" fill="#4fc3ff"/></g>
</svg>
`,N0=`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#3e8dff" stroke="#ffffff" stroke-width="2"/><path d="M12 17.5L7 11h3.2V6.5h3.6V11H17z" fill="#ffffff"/></svg>
`,z0=`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#ff4b5c" stroke="#ffffff" stroke-width="2"/><path d="M12 6.5l5 6.5h-3.2v4.5h-3.6V13H7z" fill="#ffffff"/></svg>
`,A0=`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="60" viewBox="0 0 120 60">
  <!-- 후원 카드 오른쪽 아래: 오르는 캔들 차트 + 이동평균선 -->
  <g stroke-linecap="round" stroke-width="2">
    <path d="M10 40v16M26 42v14M42 32v18M58 34v14M74 22v20M90 14v20M106 4v20" stroke="#ff8a95"/>
  </g>
  <g>
    <rect x="6" y="44" width="8" height="8" rx="1.5" fill="#ff4b5c"/>
    <rect x="22" y="45" width="8" height="7" rx="1.5" fill="#3e8dff"/>
    <rect x="38" y="35" width="8" height="11" rx="1.5" fill="#ff4b5c"/>
    <rect x="54" y="37" width="8" height="7" rx="1.5" fill="#3e8dff"/>
    <rect x="70" y="25" width="8" height="13" rx="1.5" fill="#ff4b5c"/>
    <rect x="86" y="17" width="8" height="12" rx="1.5" fill="#ff4b5c"/>
    <rect x="102" y="7" width="8" height="13" rx="1.5" fill="#ff4b5c"/>
  </g>
  <path d="M6 50C30 46 46 40 62 38s30-12 52-26" fill="none" stroke="#ffc94d" stroke-width="2" stroke-dasharray="1 4" stroke-linecap="round"/>
</svg>
`,O0=`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="80" viewBox="0 0 240 80">
  <!-- 프레임 바닥: 희미한 캔들 차트 (가로 반복, 끝과 처음 높이가 이어짐) -->
  <g opacity=".22" stroke-linecap="round" stroke-width="2">
    <path d="M10 46v26M34 40v26M58 48v24M82 34v28M106 28v26M130 36v24M154 26v26M178 18v26M202 24v24M226 30v26" stroke="#ffffff"/>
  </g>
  <g opacity=".3">
    <rect x="5" y="52" width="10" height="12" rx="2" fill="#3e8dff"/>
    <rect x="29" y="46" width="10" height="12" rx="2" fill="#ff4b5c"/>
    <rect x="53" y="54" width="10" height="10" rx="2" fill="#3e8dff"/>
    <rect x="77" y="40" width="10" height="14" rx="2" fill="#ff4b5c"/>
    <rect x="101" y="33" width="10" height="13" rx="2" fill="#ff4b5c"/>
    <rect x="125" y="41" width="10" height="11" rx="2" fill="#3e8dff"/>
    <rect x="149" y="31" width="10" height="13" rx="2" fill="#ff4b5c"/>
    <rect x="173" y="23" width="10" height="14" rx="2" fill="#ff4b5c"/>
    <rect x="197" y="29" width="10" height="12" rx="2" fill="#3e8dff"/>
    <rect x="221" y="36" width="10" height="12" rx="2" fill="#3e8dff"/>
  </g>
</svg>
`,P0=`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M0 .5H24M.5 0V24" stroke="#ffffff" stroke-opacity=".05" stroke-width="1" fill="none"/></svg>
`,j0=`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <!-- 후원 아이콘: 빨간 상승 차트 배지 -->
  <rect x="3" y="3" width="58" height="58" rx="15" fill="#ff4b5c"/>
  <rect x="3" y="3" width="58" height="29" rx="15" fill="#ffffff" opacity=".14"/>
  <rect x="3" y="3" width="58" height="58" rx="15" fill="none" stroke="#ffffff" stroke-width="3"/>
  <g fill="#ffffff">
    <rect x="13" y="38" width="7" height="12" rx="1.5"/>
    <rect x="25" y="31" width="7" height="19" rx="1.5"/>
    <rect x="37" y="24" width="7" height="26" rx="1.5"/>
  </g>
  <path d="M12 30l13-9 9 5 15-13" fill="none" stroke="#ffe27a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M42 11h9v9" fill="none" stroke="#ffe27a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
`,F0=`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <!-- 구독 아이콘: 금화 (장기 보유 배당) -->
  <ellipse cx="32" cy="36" rx="26" ry="24" fill="#b7861d"/>
  <circle cx="32" cy="31" r="26" fill="#ffc94d"/>
  <circle cx="32" cy="31" r="20" fill="none" stroke="#e0a42a" stroke-width="3"/>
  <path d="M19 21l5 18 8-13 8 13 5-18" fill="none" stroke="#9a6a10" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M17 31h30" stroke="#9a6a10" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M14 20a20 20 0 0 1 12-10" fill="none" stroke="#fff6d8" stroke-width="3" stroke-linecap="round" opacity=".8"/>
</svg>
`,B0=`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="40" viewBox="0 0 160 40" preserveAspectRatio="none">
  <!-- 구독 카드 바닥: 꾸준히 오르는 선 차트 (카드 너비로 늘림) -->
  <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc94d" stop-opacity=".38"/><stop offset="1" stop-color="#ffc94d" stop-opacity="0"/></linearGradient></defs>
  <path d="M0 34L20 30 36 33 56 24 72 27 92 18 110 21 130 12 146 15 160 8V40H0z" fill="url(#g)"/>
  <path d="M0 34L20 30 36 33 56 24 72 27 92 18 110 21 130 12 146 15 160 8" fill="none" stroke="#ffc94d" stroke-width="2" stroke-linejoin="round" opacity=".8"/>
</svg>
`,R0=`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="28" viewBox="0 0 64 28">
  <!-- 내리는 캔들 다섯 개 (하락 = 파랑) -->
  <g stroke-linecap="round" opacity=".55">
    <path d="M6 2v12M18 6v11M30 9v12M42 12v10M54 15v11" stroke="#8ab8ff" stroke-width="1.5"/>
  </g>
  <g opacity=".55">
    <rect x="3" y="4" width="6" height="8" rx="1" fill="#3e8dff"/>
    <rect x="15" y="8" width="6" height="6" rx="1" fill="#ff4b5c"/>
    <rect x="27" y="11" width="6" height="8" rx="1" fill="#3e8dff"/>
    <rect x="39" y="14" width="6" height="5" rx="1" fill="#3e8dff"/>
    <rect x="51" y="17" width="6" height="7" rx="1" fill="#3e8dff"/>
  </g>
</svg>
`,$0=`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="28" viewBox="0 0 64 28">
  <!-- 오르는 캔들 다섯 개 (상승 = 빨강) -->
  <g stroke-linecap="round" opacity=".55">
    <path d="M6 15v10M18 17v9M30 10v12M42 7v11M54 2v12" stroke="#ff8a95" stroke-width="1.5"/>
  </g>
  <g opacity=".55">
    <rect x="3" y="17" width="6" height="6" rx="1" fill="#3e8dff"/>
    <rect x="15" y="18" width="6" height="5" rx="1" fill="#ff4b5c"/>
    <rect x="27" y="12" width="6" height="8" rx="1" fill="#ff4b5c"/>
    <rect x="39" y="9" width="6" height="6" rx="1" fill="#3e8dff"/>
    <rect x="51" y="4" width="6" height="8" rx="1" fill="#ff4b5c"/>
  </g>
</svg>
`,I0=`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">
  <!-- 프레임 흐름 (먼 층): 희미한 점 -->
  <g fill="#ffffff" opacity=".16"><circle cx="14" cy="18" r="1.5"/><circle cx="70" cy="40" r="1.2"/><circle cx="40" cy="74" r="1.5"/><circle cx="86" cy="88" r="1"/></g>
</svg>
`,D0=`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160">
  <!-- 프레임 흐름 (가까운 층): 작은 상승·하락 삼각형이 천천히 내려옴 -->
  <g opacity=".35">
    <path d="M24 20l5 8h-10z" fill="#ff4b5c"/>
    <path d="M104 52l5-8h-10z" fill="#3e8dff"/>
    <path d="M60 96l5 8h-10z" fill="#ff4b5c"/>
    <path d="M136 120l5-8h-10z" fill="#3e8dff"/>
    <path d="M18 140l4 7h-8z" fill="#ff4b5c"/>
  </g>
</svg>
`,Z0=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="64" height="64" viewBox="0 0 64 64">
  <!-- 말풍선·구독 카드 배경용 아주 연한 눈송이 (타일) -->
  <defs>
    <g id="f" stroke="#6fa8dc" stroke-width="1.5" stroke-linecap="round" fill="none">
      <path d="M0 -7V7M-6.06 -3.5L6.06 3.5M-6.06 3.5L6.06 -3.5"/>
      <path d="M-2 -5.2L0 -3.4L2 -5.2M-2 5.2L0 3.4L2 5.2"/>
    </g>
  </defs>
  <g opacity=".22">
    <use xlink:href="#f" transform="translate(16 18)"/>
    <use xlink:href="#f" transform="translate(46 46) scale(.7) rotate(15)"/>
    <use xlink:href="#f" transform="translate(50 12) scale(.45)"/>
  </g>
  <g fill="#6fa8dc" opacity=".22">
    <circle cx="32" cy="30" r="1.3"/>
    <circle cx="8" cy="44" r="1.1"/>
    <circle cx="26" cy="58" r="1"/>
    <circle cx="60" cy="30" r="1"/>
  </g>
</svg>
`,U0=`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="48" viewBox="0 0 64 48">
  <!-- 후원 카드 오른쪽 아래 장식: 꿀이 흐르는 호떡 + 김 -->
  <ellipse cx="32" cy="44" rx="26" ry="3" fill="#000" opacity=".13"/>
  <g fill="none" stroke="#c9b8a6" stroke-width="2" stroke-linecap="round" opacity=".75">
    <path d="M24 13 C20 9 28 6 24 1"/>
    <path d="M38 13 C34 9 42 6 38 1"/>
  </g>
  <!-- 호떡 옆면 -->
  <ellipse cx="32" cy="32" rx="27" ry="11" fill="#b8661e" stroke="#6f3a10" stroke-width="2"/>
  <!-- 윗면 -->
  <ellipse cx="32" cy="29" rx="25" ry="9.5" fill="#e09a44"/>
  <ellipse cx="32" cy="28" rx="20" ry="6.5" fill="#eeb361"/>
  <!-- 갈색 설탕 꿀 -->
  <path d="M24 26 C28 22 38 22 41 26 C43 29 37 31 34 30 C33 34 31 35 30 31 C26 32 22 29 24 26 Z" fill="#8a3f10" stroke="#5c2808" stroke-width="1"/>
  <path d="M27 26 C30 24 35 24 37 25.5" fill="none" stroke="#e8a35a" stroke-width="1.3" stroke-linecap="round"/>
  <!-- 씨앗 -->
  <g fill="#fff1d1">
    <ellipse cx="29" cy="27.5" rx="1.2" ry=".7" transform="rotate(-20 29 27.5)"/>
    <ellipse cx="34" cy="26.5" rx="1.2" ry=".7" transform="rotate(15 34 26.5)"/>
    <ellipse cx="37" cy="28.2" rx="1.1" ry=".6"/>
  </g>
  <path d="M14 26 C18 22 24 21 28 21" fill="none" stroke="#fff3d6" stroke-width="2" stroke-linecap="round" opacity=".6"/>
</svg>
`,H0=`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="22" viewBox="0 0 48 22">
  <!-- 구독 카드 위쪽에 매달린 고드름 + 쌓인 눈 (가로로 이어지는 타일) -->
  <g fill="#e3f1fc" stroke="#8fbfe3" stroke-width="1" stroke-linejoin="round">
    <path d="M3 4 L6 18 L9 4 Z"/>
    <path d="M12 4 L14 11 L16 4 Z"/>
    <path d="M19 4 L22.5 21 L26 4 Z"/>
    <path d="M29 4 L31 12 L33 4 Z"/>
    <path d="M36 4 L39 16 L42 4 Z"/>
    <path d="M44 4 L46 9 L48 4 Z"/>
  </g>
  <g fill="#ffffff" opacity=".85">
    <path d="M6 6 L6.6 12 L7.2 6 Z"/>
    <path d="M22.4 6 L23 15 L23.6 6 Z"/>
    <path d="M39 6 L39.5 11 L40 6 Z"/>
  </g>
  <!-- 위에 쌓인 눈 -->
  <path d="M0 0 H48 V4 C44 6.5 40 6.5 36 5 C32 6.8 27 6.8 23 5 C19 6.8 14 6.5 11 5 C7 6.8 3 6.5 0 4 Z" fill="#ffffff"/>
</svg>
`,V0=`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <!-- 후원 아이콘: 갓 구운 붕어빵 (왼쪽을 보는 물고기 모양) + 김 -->
  <ellipse cx="34" cy="55" rx="22" ry="3" fill="#000" opacity=".13"/>
  <!-- 김 -->
  <g fill="none" stroke="#c9b8a6" stroke-width="2.2" stroke-linecap="round" opacity=".75">
    <path d="M26 15 C22 11 30 8 26 3"/>
    <path d="M36 14 C32 10 40 7 36 2"/>
  </g>
  <!-- 바삭한 테두리 (반죽 넘친 부분) -->
  <path d="M5 36 C9 21 28 16 41 22 C45 24 48 27 50 30 L60 21 C62 29 62 40 60 48 L50 39 C48 42 45 45 41 47 C28 53 9 50 5 36 Z" fill="#c9782a" stroke="#7a4416" stroke-width="2" stroke-linejoin="round"/>
  <!-- 몸통 -->
  <path d="M8 36 C12 24 28 20 40 25 C44 27 47 30 49 33 L57 26 C58 32 58 40 57 45 L49 39 C47 41 44 43 40 45 C28 50 12 47 8 36 Z" fill="#eca94f"/>
  <path d="M12 31 C18 24 30 23 38 27" fill="none" stroke="#fff2cf" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>
  <!-- 눈, 아가미, 지느러미 -->
  <circle cx="16" cy="33" r="2.6" fill="#5a2d0c"/>
  <circle cx="16.8" cy="32.2" r=".9" fill="#fff" opacity=".8"/>
  <path d="M23 27 Q19.5 36 23 45" fill="none" stroke="#a8601f" stroke-width="1.8" stroke-linecap="round"/>
  <path d="M30 45 Q34 50 38 46" fill="none" stroke="#a8601f" stroke-width="1.6" stroke-linecap="round"/>
  <!-- 비늘 -->
  <g fill="none" stroke="#b86b22" stroke-width="1.5" stroke-linecap="round">
    <path d="M27 31 q2.6 2.6 5.2 0 M33 31 q2.6 2.6 5.2 0 M39 33 q2.6 2.6 5.2 0"/>
    <path d="M27 37 q2.6 2.6 5.2 0 M33 37 q2.6 2.6 5.2 0 M39 38.5 q2.6 2.6 5.2 0"/>
  </g>
  <!-- 꼬리 줄무늬 -->
  <path d="M53 31 L55 38 M55.5 29 L56.5 41" stroke="#b86b22" stroke-width="1.4" stroke-linecap="round"/>
</svg>
`,Q0=`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <!-- 구독 아이콘: 김이 모락모락 나는 오뎅(어묵) 꼬치 두 개 -->
  <ellipse cx="32" cy="60" rx="16" ry="2.6" fill="#000" opacity=".13"/>
  <!-- 김 -->
  <g fill="none" stroke="#c9b8a6" stroke-width="2.2" stroke-linecap="round" opacity=".75">
    <path d="M25 10 C21 6 29 4 25 0"/>
    <path d="M39 10 C35 6 43 4 39 0"/>
  </g>
  <!-- 꼬치 -->
  <g stroke="#9a6a3a" stroke-width="2.6" stroke-linecap="round">
    <path d="M24 12 L22 61"/>
    <path d="M40 12 L42 61"/>
  </g>
  <!-- 주름 접힌 넓적 어묵 (왼쪽) -->
  <g stroke="#a86f2a" stroke-width="1.6" stroke-linejoin="round">
    <path d="M12 16 L35 14 L36 22 L13 24 Z" fill="#f2c879"/>
    <path d="M13 24 L36 22 L34 30 L11 32 Z" fill="#e8b862"/>
    <path d="M11 32 L34 30 L35 38 L12 40 Z" fill="#f2c879"/>
    <path d="M12 40 L35 38 L33 46 L10 48 Z" fill="#e8b862"/>
  </g>
  <!-- 둥근 어묵 (오른쪽) -->
  <g stroke="#a86f2a" stroke-width="1.6">
    <ellipse cx="41" cy="20" rx="9" ry="6" fill="#f5d08a"/>
    <ellipse cx="41.5" cy="31" rx="9" ry="6" fill="#ecc070"/>
    <ellipse cx="42" cy="42" rx="9" ry="6" fill="#f5d08a"/>
  </g>
  <g fill="#fff6dc" opacity=".7">
    <ellipse cx="38" cy="18.5" rx="3" ry="1.2"/>
    <ellipse cx="39" cy="40.5" rx="3" ry="1.2"/>
    <path d="M15 18 L26 17 L26 18.6 L15 19.6 Z"/>
  </g>
  <!-- 국물 방울 -->
  <path d="M33 52 C33 49 35 47 35 47 C35 47 37 49 37 52 C37 54 33 54 33 52 Z" fill="#e8a35a" opacity=".8"/>
</svg>
`,W0=`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="10" viewBox="0 0 24 10">
  <!-- 말풍선 위쪽 노르딕 니트 띠 (가로로 이어지는 타일) -->
  <rect width="24" height="10" fill="#d9534a"/>
  <path d="M0 6.5 L3 3.5 L6 6.5 L9 3.5 L12 6.5 L15 3.5 L18 6.5 L21 3.5 L24 6.5" fill="none" stroke="#fff6ef" stroke-width="1.6" stroke-linejoin="miter"/>
  <g fill="#fff6ef">
    <rect x="2.4" y=".9" width="1.2" height="1.2"/>
    <rect x="8.4" y=".9" width="1.2" height="1.2"/>
    <rect x="14.4" y=".9" width="1.2" height="1.2"/>
    <rect x="20.4" y=".9" width="1.2" height="1.2"/>
    <rect x="5.4" y="8" width="1.2" height="1.2"/>
    <rect x="11.4" y="8" width="1.2" height="1.2"/>
    <rect x="17.4" y="8" width="1.2" height="1.2"/>
    <rect x="23.4" y="8" width="1.2" height="1.2"/>
  </g>
</svg>
`,Y0=`<svg xmlns="http://www.w3.org/2000/svg" width="20" height="16" viewBox="0 0 20 16">
  <!-- 후원 카드 바탕용 아주 연한 니트 코 무늬 (V 모양 뜨개, 타일) -->
  <g fill="none" stroke="#d9534a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity=".14">
    <path d="M1 1 L5 7 L9 1"/>
    <path d="M11 1 L15 7 L19 1"/>
    <path d="M1 9 L5 15 L9 9"/>
    <path d="M11 9 L15 15 L19 9"/>
  </g>
</svg>
`,G0=`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
  <!-- 프레임 배경: 멀리 내리는 작은 눈 (위아래로 이어지는 타일) -->
  <g fill="#ffffff" opacity=".55">
    <circle cx="10" cy="12" r="1.4"/>
    <circle cx="45" cy="30" r="1.1"/>
    <circle cx="80" cy="8" r="1.5"/>
    <circle cx="108" cy="40" r="1.2"/>
    <circle cx="25" cy="60" r="1.3"/>
    <circle cx="65" cy="70" r="1"/>
    <circle cx="98" cy="88" r="1.4"/>
    <circle cx="12" cy="100" r="1.1"/>
    <circle cx="52" cy="108" r="1.5"/>
    <circle cx="86" cy="116" r="1"/>
  </g>
</svg>
`,K0=`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="44" viewBox="0 0 400 44" preserveAspectRatio="none">
  <!-- 프레임 맨 아래 소복이 쌓인 눈 언덕 -->
  <path d="M0 20 C40 8 80 10 120 18 C160 26 200 6 250 12 C300 18 330 26 370 16 C385 12 395 12 400 14 V44 H0 Z" fill="#eaf3fb"/>
  <path d="M0 28 C50 18 90 22 140 28 C190 34 230 18 280 22 C330 26 360 32 400 26 V44 H0 Z" fill="#ffffff"/>
  <path d="M30 16 C60 10 90 12 110 16 M260 13 C290 10 320 14 340 19" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>
</svg>
`,X0=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="200" height="200" viewBox="0 0 200 200">
  <!-- 프레임 배경: 가까이 내리는 큰 눈송이 (위아래로 이어지는 타일) -->
  <defs>
    <g id="f" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" fill="none">
      <path d="M0 -6V6M-5.2 -3L5.2 3M-5.2 3L5.2 -3"/>
    </g>
  </defs>
  <g opacity=".9">
    <use xlink:href="#f" transform="translate(30 20)"/>
    <use xlink:href="#f" transform="translate(150 60) scale(.8) rotate(20)"/>
    <use xlink:href="#f" transform="translate(90 120) scale(1.1) rotate(10)"/>
    <use xlink:href="#f" transform="translate(175 170) scale(.7)"/>
  </g>
  <g fill="#ffffff" opacity=".85">
    <circle cx="70" cy="45" r="3"/>
    <circle cx="120" cy="15" r="2.4"/>
    <circle cx="20" cy="95" r="2.8"/>
    <circle cx="190" cy="110" r="2.2"/>
    <circle cx="50" cy="165" r="3.2"/>
    <circle cx="130" cy="185" r="2.4"/>
    <circle cx="110" cy="75" r="2"/>
  </g>
</svg>
`,q0=`/* ---------- 공통 (위플랩 기본 스타일 초기화) ---------- */
.page_area.chat .chat_area .chat_box:not(.image) {
  padding: 0 !important;
  margin: 0 0 4px !important;
  background: none !important;
  border: 0 !important;
  font-size: var(--hds-size) !important;
}
.page_area.chat .chat_area .chat_box:not(.image) .inner_box {
  position: relative !important;
  display: inline-block !important;
  max-width: calc(100% - 28px) !important;
  font-family: var(--hds-font) !important;
  text-align: left !important;
}
.page_area.chat .chat_area .chat_box:not(.image) p.name {
  display: block !important;
  float: none !important;
  margin: 0 0 2px !important;
  padding: 0 !important;
  font-size: .78em !important;
  text-shadow: none !important;
  white-space: nowrap;
  /* 위플랩 '닉네임과 채팅 한 줄' 설정은 이름칸을 8em 으로 자르고(…) flex 로 줄임 → 닉네임 전체를 보여 줌.
     위플랩 기본 overflow:hidden 도 풀어서 이름칸 장식이 잘리지 않게 */
  flex: none !important;
  max-width: none !important;
  overflow: visible !important;
  text-overflow: clip !important;
}
/* 위플랩은 이름 줄을 flex 로 두고 배지(.icon_badge)를 display:block 으로 그림.
   이름 줄을 block 으로 바꿨으므로 배지·플랫폼 아이콘을 닉네임과 같은 줄에 둠.
   (위플랩 설정의 '배지 숨김'은 !important 라서 그대로 적용됨) */
.page_area.chat .chat_area .chat_box:not(.image) p.name .icon_badge,
.page_area.chat .chat_area .chat_box:not(.image) p.name .icon_platform {
  display: inline-block;
  margin-right: .25em;
  vertical-align: -.12em;
}
.page_area.chat .chat_area .chat_box:not(.image) p.name .nick {
  font-weight: normal !important;
  text-shadow: none !important;
  -webkit-text-stroke: 0 !important;
}
.page_area.chat .chat_area .chat_box:not(.image) p.name .id {
  display: none !important;
}
/* 입장 인사, 텍스트형 후원처럼 이름칸이 비어 있는 메시지 */
.page_area.chat .chat_area .chat_box:not(.image) p.name:empty {
  display: none !important;
}
.page_area.chat .chat_area .chat_box:not(.image) p.text {
  display: block !important;
  margin: 0 !important;
  padding: 0 !important;
  font-size: 1em !important;
  line-height: 1.35 !important;
  text-shadow: none !important;
  -webkit-text-stroke: 0 !important;
  word-break: break-all;
}
.page_area.chat .chat_area .chat_box:not(.image) .obj {
  display: block !important;
  position: absolute !important;
  width: auto !important;
  height: auto !important;
  background: none !important;
  pointer-events: none;
}`,v="#page_wrap .page_area.chat .chat_list .chat_box.image",J0=`/* ---------- 후원·구독 알림 (치지직 / SOOP) ---------- */
.page_area.chat {
  --dona-bg: #ffffff;
  --dona-line: #ffd166;
  --dona-bw: 3px;
  --dona-radius: .9em;
  --dona-shadow: 0 4px 0 rgba(0, 0, 0, .15);
  --dona-nick: #777777;
  --dona-text: #333333;
  --dona-accent: #ff7a00;
  --dona-deco: '🎁';
  --sub-bg: #ffffff;
  --sub-line: #b48cff;
  --sub-shadow: 0 4px 0 rgba(0, 0, 0, .15);
  --sub-accent: #8a5ad8;
  --sub-deco: '⭐';
  /* 카드 위 리본 문구 (테마가 바꿀 수 있음) */
  --dona-label: '💝 후원 감사합니다 💝';
  --sub-label: '🎉 구독 감사합니다 🎉';
  --dona-label-text: #ffffff;
}
${v} {
  margin: .9em 0 .5em !important;
  padding: 0 !important;
  background: none !important;
  border: 0 !important;
  font-size: var(--hds-size) !important;
}
/* 구독·후원은 항상 채팅창 가로 폭 100% */
${v} .inner_box {
  display: block !important;
  position: relative !important;
  width: 100% !important;
  min-width: 0 !important;
  max-width: none !important;
  box-sizing: border-box !important;
  margin: .4em 0 0 !important;
  padding: 0 !important;
  background: none !important;
  border: 0 !important;
  box-shadow: none !important;
  font-family: var(--hds-font) !important;
  text-align: left !important;
  animation: hds-dona-in .75s cubic-bezier(.34, 1.56, .64, 1) both;
}
/* 카드 위 가운데 리본: "후원 감사합니다" / "구독 감사합니다" */
${v} .inner_box::before {
  content: var(--dona-label);
  position: absolute;
  z-index: 2;
  top: 0;
  left: 50%;
  transform: translate(-50%, -55%);
  padding: .28em 1.1em .32em;
  background: linear-gradient(180deg, color-mix(in srgb, var(--dona-accent) 78%, #fff) 0%, var(--dona-accent) 100%);
  border: 2px solid #fff;
  border-radius: 99px;
  box-shadow: 0 3px 0 color-mix(in srgb, var(--dona-accent) 65%, #000), 0 6px 14px rgba(0, 0, 0, .18);
  color: var(--dona-label-text);
  font-size: .72em;
  font-weight: 800;
  letter-spacing: .04em;
  line-height: 1.2;
  white-space: nowrap;
  pointer-events: none;
}
/* 카드 왼쪽 위 반짝이 */
${v} .inner_box::after {
  content: '✦';
  position: absolute;
  z-index: 2;
  top: .55em;
  left: .7em;
  color: var(--dona-accent);
  font-size: 1em;
  line-height: 1;
  text-shadow: 1.4em 1.3em 0 color-mix(in srgb, var(--dona-accent) 55%, #fff);
  animation: hds-dona-twinkle 1.6s ease-in-out infinite;
  pointer-events: none;
}
${v}.subscribe .inner_box, ${v}.FOLLOW_ITEM .inner_box, ${v}.FOLLOW_ITEM_EFFECT .inner_box { --dona-label: var(--sub-label); }
/* 구독·후원 카드: 가운데 정렬, 위에서부터 이름 / 구독 개월·개수(금액) / 메시지 */
${v} .donation_box {
  display: flex !important;
  flex-direction: column !important;
  flex-wrap: nowrap !important;
  align-items: center !important;
  justify-content: center !important;
  gap: .2em !important;
  position: relative !important;
  box-sizing: border-box !important;
  width: 100% !important;
  margin: 0 !important;
  padding: 1.35em 1em 1.15em !important; /* 구독·후원은 중요해서 위아래 여유 넉넉히 (위는 리본 자리) */
  /* 빛 한 줄기가 지나가는 층 + 위→아래로 살짝 진해지는 바탕 */
  background:
    linear-gradient(110deg, transparent 42%, var(--dona-shine, rgba(255, 255, 255, .75)) 50%, transparent 58%) -150% 0 / 250% 100% no-repeat,
    radial-gradient(120% 90% at 50% 0%, var(--dona-hl, #fff) 0%, transparent 60%),
    linear-gradient(180deg, var(--dona-bg) 0%, color-mix(in srgb, var(--dona-bg) 82%, var(--dona-line)) 100%) !important;
  border: var(--dona-bw) solid var(--dona-line) !important;
  border-radius: var(--dona-radius) !important;
  /* 바깥 그림자 + 안쪽 점선 액자 느낌의 이중 테두리 */
  box-shadow:
    var(--dona-shadow),
    0 8px 22px color-mix(in srgb, var(--dona-line) 35%, transparent),
    inset 0 0 0 .28em var(--dona-ring, rgba(255, 255, 255, .7)),
    inset 0 0 0 .36em color-mix(in srgb, var(--dona-line) 45%, transparent) !important;
  animation: hds-dona-shine 3.2s ease-in-out .5s infinite;
  overflow: visible !important;
  text-align: center !important;
}
/* 테마 이미지 층: 테마가 --dona-pattern / --sub-pattern 에 background 값을 주면 바탕 위, 글자 아래에 깔림 */
${v} .donation_box { isolation: isolate !important; }
${v} .donation_box::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background: var(--dona-pattern, none);
  pointer-events: none;
}
${v} .donation_box::after {
  content: var(--dona-deco);
  position: absolute;
  top: -.7em;
  right: .4em; /* 카드가 가로 100%라 밖으로 나가면 잘리므로 안쪽에 */
  font-size: 1.15em;
  line-height: 1;
  animation: hds-dona-bob 1.6s ease-in-out infinite;
}
/* text_box·msg_box 를 풀어서 안의 줄을 order 로 다시 쌓음 (위플랩 HTML 은 그대로) */
${v} .text_box, ${v} .msg_box {
  display: contents !important;
}
${v} .text_box p, ${v} .msg_box p {
  order: 3; /* 기본: 메시지 줄 */
  max-width: 100%;
  margin: 0 !important;
  line-height: 1.35 !important;
  text-align: inherit !important;
  text-shadow: none !important;
  -webkit-text-stroke: 0 !important;
  word-break: break-all;
}
/* 1줄: 이름 */
${v} .text_box .nick {
  order: 1;
  display: block !important;
  font-size: 1.05em !important;
  font-weight: 800 !important;
  color: var(--dona-nick) !important;
}
${v} .text_box .nick::after {
  content: ' 님';
  font-size: .8em;
  font-weight: normal;
  opacity: .75;
}
/* 2줄: 구독 개월 / 별풍선 개수 / 치즈 금액 */
${v} .text_box p.val, ${v} .msg_box p.val, ${v} .donation_box.subscribe .text_box .msg {
  order: 2;
  font-size: 1.15em !important;
  opacity: 1;
}
${v} .text_box .msg, ${v} .text_box .val {
  font-weight: normal !important;
  color: var(--dona-text) !important;
}
/* 치즈 금액 줄은 통째로 크게.
   위플랩 기본은 금액을 반투명 검정 알약(rgba(0,0,0,.5))에 넣으므로 카드에서는 배경을 지움 */
${v} .msg_box p.val {
  font-size: 1.55em !important;
  background: transparent !important;
  padding: 0 !important;
  border-radius: 0 !important;
}
/* 숫자: 크고 굵게, 흰 테두리 + 아래 그림자로 도장처럼 */
${v} .text_box .val b, ${v} .text_box .msg .val, ${v} .msg_box .val {
  color: var(--dona-accent) !important;
  font-weight: 900 !important;
  text-shadow:
    2px 0 0 var(--dona-num-outline, #fff), -2px 0 0 var(--dona-num-outline, #fff),
    0 2px 0 var(--dona-num-outline, #fff), 0 -2px 0 var(--dona-num-outline, #fff),
    2px 2px 0 var(--dona-num-outline, #fff), -2px 2px 0 var(--dona-num-outline, #fff),
    2px -2px 0 var(--dona-num-outline, #fff), -2px -2px 0 var(--dona-num-outline, #fff),
    0 4px 0 color-mix(in srgb, var(--dona-accent) 35%, transparent) !important;
}
${v} .text_box .val b, ${v} .text_box .msg .val { font-size: 1.4em; margin: 0 .08em; }
/* 3줄: 후원·구독 메시지 */
${v} .text_box p.msg, ${v} .msg_box .msg {
  font-size: .88em !important;
  color: var(--dona-text) !important;
  opacity: .85;
}
/* 위플랩 기본은 치지직 후원 메시지 줄에 반투명 검정 띠(rgba(0,0,0,.3)), 구독 메시지에 회색 상자(#3e4144)를
   깔므로 카드에서는 배경을 지움 */
${v}.naver .donation_box .msg_box { background: transparent !important; }
${v}.naver .donation_box.subscribe .msg_box .msg {
  background: transparent !important;
  padding: 0 !important;
  border-radius: 0 !important;
}

/* SOOP: 맨 위 별풍선(구독) 이미지 */
${v}.afreeca .img_box {
  order: 0;
  flex: 0 0 auto !important;
  width: 3.4em !important;
  min-width: 0 !important;
  position: relative !important;
  filter: drop-shadow(0 3px 4px rgba(0, 0, 0, .18));
}
${v}.afreeca .img_box .img {
  width: 3.4em !important;
  height: 3.4em !important;
  margin: 0 !important;
  padding: 0 !important;
  background-size: contain !important;
  background-position: center !important;
  background-repeat: no-repeat !important;
}
${v}.afreeca .img_box .img .val { display: none !important; }
/* 테마 그림으로 별풍선·구독 이미지 교체: 테마가 --dona-img / --sub-img 를 정하면 플랫폼 이미지를 덮음.
   변수가 없으면 content 가 none 이 되어 플랫폼 기본 이미지가 그대로 보임 */
${v}.subscribe, ${v}.FOLLOW_ITEM, ${v}.FOLLOW_ITEM_EFFECT { --dona-img: var(--sub-img); --dona-pattern: var(--sub-pattern); }
${v}.afreeca .img_box .img { position: relative !important; }
${v}.afreeca .img_box .img::before {
  content: var(--dona-img, none);
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--dona-bg);
  font-size: 2.1em;
  line-height: 1;
  animation: hds-dona-bob 1.8s ease-in-out infinite;
}

/* 치지직 치즈: 금액 줄 */
${v}.naver .donation_box:not(.subscribe) .msg_box .val { white-space: nowrap; }
${v}.naver .donation_box .msg:empty { display: none !important; }

/* 치지직 10만 치즈 이상: 반짝반짝 */
${v} .donation_box.donation_100000, ${v} .donation_box.donation_1000000 {
  animation: hds-dona-glow 1.4s ease-in-out infinite;
}
${v} .donation_box.donation_100000 .msg_box .val, ${v} .donation_box.donation_1000000 .msg_box .val {
  font-size: 2em !important;
}

/* 별풍선 개수·후원 금액: 처음에 크게 확대됐다가 제자리로 */
${v} .text_box .val b, ${v} .text_box .msg .val, ${v} .msg_box .val {
  display: inline-block;
  transform-origin: center;
  animation: hds-dona-pop .9s cubic-bezier(.34, 1.56, .64, 1) .25s both;
}

@keyframes hds-dona-pop {
  0%   { transform: scale(1); }
  35%  { transform: scale(1.9); }
  65%  { transform: scale(.92); }
  100% { transform: scale(1); }
}
@keyframes hds-dona-in {
  0%   { opacity: 0; transform: scale(.3) rotate(-6deg); }
  55%  { opacity: 1; transform: scale(1.12) rotate(2deg); }
  78%  { transform: scale(.96) rotate(-1deg); }
  100% { opacity: 1; transform: scale(1) rotate(0); }
}
/* 카드 위로 빛 한 줄기가 지나감 (맨 앞 배경 층만 이동) */
@keyframes hds-dona-shine {
  0%       { background-position: -150% 0, 0 0, 0 0; }
  45%, 100% { background-position: 250% 0, 0 0, 0 0; }
}
@keyframes hds-dona-twinkle {
  0%, 100% { opacity: 1; transform: scale(1) rotate(0); }
  50%      { opacity: .35; transform: scale(.6) rotate(45deg); }
}
@keyframes hds-dona-bob {
  0%, 100% { transform: translateY(0) rotate(-8deg); }
  50%      { transform: translateY(-4px) rotate(8deg); }
}
@keyframes hds-dona-glow {
  0%, 100% { filter: brightness(1); }
  50%      { filter: brightness(1.1) drop-shadow(0 0 .45em var(--dona-accent)); }
}`,eu=`/* 구독 알림: 치지직 subscribe / SOOP FOLLOW_ITEM → 후원과 다른 색 */
${v}.subscribe, ${v}.FOLLOW_ITEM, ${v}.FOLLOW_ITEM_EFFECT {
  --dona-bg: var(--sub-bg);
  --dona-line: var(--sub-line);
  --dona-shadow: var(--sub-shadow);
  --dona-accent: var(--sub-accent);
  --dona-deco: var(--sub-deco);
}`,tu=/\.page_area\.chat \.chat_box\.(?:streamer|manager|subscribe|fan) \.inner_box\s*\{[^}]*\}\n?/g,nu=24,Oe={viewerNick:!0,streamerNick:!0,alignViewer:"left",alignStreamer:"left",frame:!1,deco:!0,roleDistinct:!0,alertCard:!0,alertAnim:!0},tf=".page_area.chat .chat_area .chat_box.chat:not(.streamer)",nf=".page_area.chat .chat_area .chat_box.chat.streamer";function ru(e){const t=[];e.viewerNick||t.push(`/* 시청자 닉네임 숨김 */
${tf} p.name .nick { display: none !important; }`),e.streamerNick||t.push(`/* 스트리머 닉네임 숨김 */
${nf} p.name .nick { display: none !important; }`);const n=(r,i,l)=>{t.push(`/* ${l} 정렬 */
${r} { text-align: ${i} !important; }`)};return n(tf,e.alignViewer,"시청자 채팅"),n(nf,e.alignStreamer,"스트리머 채팅"),e.frame&&t.push(`/* 채팅창 뒷배경, 전체 프레임 */
.page_area.chat .chat_wrap {
  box-sizing: border-box !important;
  height: 100%;
  padding: .7em .6em !important;
  background: var(--frame-bg) !important;
  border: 3px solid var(--frame-line) !important;
  border-radius: 1.2em !important;
  box-shadow: var(--frame-shadow) !important;
  overflow: hidden !important;
  position: relative !important;
  isolation: isolate !important;
}
/* 테마 움직이는 배경 층 (예: 내리는 눈). 테마가 --frame-fx 에
   타일 2장(1번 10em, 2번 6em 높이)을 주면 아래로 끝없이 흘러내림 */
.page_area.chat .chat_wrap::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background: var(--frame-fx, none);
  animation: hds-frame-fall var(--frame-fx-speed, 14s) linear infinite;
  pointer-events: none;
}
@keyframes hds-frame-fall {
  0%   { background-position: 0 0, 0 0; }
  100% { background-position: 0 10em, 0 6em; } /* 먼 눈은 더 천천히 */
}`),e.deco||t.push(`/* 채팅 장식, 애니메이션 없음 */
.page_area.chat .chat_area .chat_box:not(.image) .obj { display: none !important; }
.page_area.chat .chat_area .chat_box:not(.image) .inner_box { animation: none !important; }`),e.alertCard&&!e.alertAnim&&t.push(`/* 구독·후원 애니메이션 없음 */
${v} .inner_box, ${v} .donation_box, ${v} .donation_box::after, ${v} .val, ${v} .val b, ${v} .img, ${v} .img::before, ${v} .inner_box::after { animation: none !important; }`),t.length?`/* ---------- 옵션 ---------- */
${t.join(`
`)}`:""}const iu=Object.assign({"./assets/themes/cherry-blossom/blossom.svg":q2,"./assets/themes/cherry-blossom/branch-r.svg":J2,"./assets/themes/cherry-blossom/branch.svg":ed,"./assets/themes/cherry-blossom/dots.svg":td,"./assets/themes/cherry-blossom/garland.svg":nd,"./assets/themes/cherry-blossom/icon-bouquet.svg":rd,"./assets/themes/cherry-blossom/icon-gift.svg":id,"./assets/themes/cherry-blossom/petal-ground.svg":ld,"./assets/themes/cherry-blossom/petal-pattern.svg":ad,"./assets/themes/cherry-blossom/petals-far.svg":od,"./assets/themes/cherry-blossom/petals-near.svg":fd,"./assets/themes/christmas/holly.svg":sd,"./assets/themes/christmas/icon-gift.svg":cd,"./assets/themes/christmas/icon-tree.svg":hd,"./assets/themes/christmas/lights.svg":dd,"./assets/themes/christmas/pine-ground.svg":ud,"./assets/themes/christmas/plaid.svg":gd,"./assets/themes/christmas/snow-pattern.svg":pd,"./assets/themes/classic/corner-br.svg":md,"./assets/themes/classic/corner-tl.svg":xd,"./assets/themes/classic/gold-dust.svg":wd,"./assets/themes/classic/icon-medal.svg":yd,"./assets/themes/classic/icon-shield.svg":_d,"./assets/themes/classic/pinstripe.svg":vd,"./assets/themes/cloud/charm-crown.svg":bd,"./assets/themes/cloud/charm-drop.svg":kd,"./assets/themes/cloud/charm-heart.svg":Sd,"./assets/themes/cloud/charm-star.svg":Ld,"./assets/themes/cloud/cloud-bank.svg":Cd,"./assets/themes/cloud/cloud-wave.svg":Ed,"./assets/themes/cloud/icon-balloon.svg":Md,"./assets/themes/cloud/icon-rain-cloud.svg":Td,"./assets/themes/cloud/moon.svg":Nd,"./assets/themes/cloud/puff.svg":zd,"./assets/themes/cloud/sparkle.svg":Ad,"./assets/themes/cloud/sparkles-fx.svg":Od,"./assets/themes/diary/circle-doodle.svg":Pd,"./assets/themes/diary/doodles-fx.svg":jd,"./assets/themes/diary/fold.svg":Fd,"./assets/themes/diary/grid-paper.svg":Bd,"./assets/themes/diary/grid-pink.svg":Rd,"./assets/themes/diary/icon-diary.svg":$d,"./assets/themes/diary/icon-letter.svg":Id,"./assets/themes/diary/stamp.svg":Dd,"./assets/themes/diary/sticker-bow.svg":Zd,"./assets/themes/diary/sticker-heart.svg":Ud,"./assets/themes/diary/sticker-pin.svg":Hd,"./assets/themes/diary/sticker-star.svg":Vd,"./assets/themes/diary/washi-blue.svg":Qd,"./assets/themes/diary/washi-mint.svg":Wd,"./assets/themes/diary/washi-pink.svg":Yd,"./assets/themes/diary/washi-yellow.svg":Gd,"./assets/themes/halloween/bat-pattern-light.svg":Kd,"./assets/themes/halloween/bat-pattern.svg":Xd,"./assets/themes/halloween/bunting.svg":qd,"./assets/themes/halloween/graveyard-ground.svg":Jd,"./assets/themes/halloween/icon-ghost.svg":e0,"./assets/themes/halloween/icon-pumpkin.svg":t0,"./assets/themes/halloween/leaves-near.svg":n0,"./assets/themes/halloween/moon.svg":r0,"./assets/themes/halloween/pumpkins.svg":i0,"./assets/themes/halloween/stars-far.svg":l0,"./assets/themes/halloween/stripes.svg":a0,"./assets/themes/halloween/web.svg":o0,"./assets/themes/midnight/constellation.svg":f0,"./assets/themes/midnight/icon-moon.svg":s0,"./assets/themes/midnight/icon-star.svg":c0,"./assets/themes/midnight/neon-grid.svg":h0,"./assets/themes/midnight/skyline.svg":d0,"./assets/themes/midnight/stars-near.svg":u0,"./assets/themes/midnight/stars-pattern.svg":g0,"./assets/themes/modern/arcs-violet.svg":p0,"./assets/themes/modern/arcs.svg":m0,"./assets/themes/modern/bokeh.svg":x0,"./assets/themes/modern/dot-grid.svg":w0,"./assets/themes/modern/icon-badge.svg":y0,"./assets/themes/modern/icon-gem.svg":_0,"./assets/themes/retro-game/coin-stack.svg":v0,"./assets/themes/retro-game/ground.svg":b0,"./assets/themes/retro-game/hearts-bar.svg":k0,"./assets/themes/retro-game/icon-coin.svg":S0,"./assets/themes/retro-game/icon-heart.svg":L0,"./assets/themes/retro-game/moon.svg":C0,"./assets/themes/retro-game/pixel-stars.svg":E0,"./assets/themes/retro-game/stars-far.svg":M0,"./assets/themes/retro-game/stars-near.svg":T0,"./assets/themes/stock/arrow-down.svg":N0,"./assets/themes/stock/arrow-up.svg":z0,"./assets/themes/stock/candles-card.svg":A0,"./assets/themes/stock/frame-chart.svg":O0,"./assets/themes/stock/grid.svg":P0,"./assets/themes/stock/icon-chart.svg":j0,"./assets/themes/stock/icon-coin.svg":F0,"./assets/themes/stock/line-card.svg":B0,"./assets/themes/stock/spark-down.svg":R0,"./assets/themes/stock/spark-up.svg":$0,"./assets/themes/stock/ticker-far.svg":I0,"./assets/themes/stock/ticker-near.svg":D0,"./assets/themes/winter/flake-pattern.svg":Z0,"./assets/themes/winter/hotteok.svg":U0,"./assets/themes/winter/icicles.svg":H0,"./assets/themes/winter/icon-bungeoppang.svg":V0,"./assets/themes/winter/icon-eomuk.svg":Q0,"./assets/themes/winter/knit-band.svg":W0,"./assets/themes/winter/knit-pattern.svg":Y0,"./assets/themes/winter/snow-far.svg":G0,"./assets/themes/winter/snow-ground.svg":K0,"./assets/themes/winter/snow-near.svg":X0}),lu=/url\((['"]?)__ASSET__\/([^'")]+)\1\)/g;function au(e){const t=e.replace(/<!--[\s\S]*?-->/g,"").replace(/>\s+</g,"><").replace(/\s{2,}/g," ").trim();return`url("data:image/svg+xml,${encodeURIComponent(t)}")`}function ou(e){return e.replace(lu,(t,n,r)=>{const i=iu[`./assets/${r}`];return i?au(i):(console.warn(`[hodusi] 테마 이미지 없음: src/assets/${r}`),t)})}const fu=`/* 후원·구독 아이콘을 테마 그림으로 교체 */
${v}.subscribe, ${v}.FOLLOW_ITEM, ${v}.FOLLOW_ITEM_EFFECT { --dona-icon: var(--sub-icon); }
${v}.afreeca .img_box .img {
  background: var(--dona-icon) center / contain no-repeat !important;
  animation: hds-dona-bob 1.8s ease-in-out infinite;
}
${v}.afreeca .img_box .img::before { content: none !important; }
${v} .icon_chzzk {
  display: inline-block !important;
  width: 1.15em !important;
  height: 1.15em !important;
  margin-right: .2em !important;
  vertical-align: -.18em !important;
  background: var(--dona-icon) center / contain no-repeat !important;
}
${v} .icon_chzzk::before { content: none !important; }`;function su(e){let t="",n=0;for(;n<e.length;){const r=e.indexOf("{",n);if(r<0){t+=e.slice(n);break}let i=0,l=r;for(;l<e.length;l++)if(e[l]==="{")i++;else if(e[l]==="}"&&--i===0)break;const o=e.slice(n,r).replace(/\/\*[\s\S]*?\*\//g,"");(o.trim().startsWith("@")||!/\.chat_box\.image/.test(o))&&(t+=e.slice(n,l+1)),n=l+1}return t.replace(/\n{3,}/g,`

`).trim()}function cu(e,t,n,r=Oe){const i={...Oe,...r};let l=i.roleDistinct?e.css.trim():e.css.replace(tu,"").trim();i.alertCard||(l=su(l));const a=[];a.push(`/* =========================================================
   hodusi 채팅창 테마 : ${e.emoji} ${e.name}
   폰트 : ${t.name} (${t.license})  |  크기 : ${n}px
   위플랩 > 채팅창 > 테마 탭 > 테마 '기본' 선택
   > '커스텀 스타일 CSS 사용' 체크 > 전체 붙여넣기 > 설정 저장
   ========================================================= */`),t.importUrl&&a.push(`@import url('${t.importUrl}');`),t.fontFace&&a.push(t.fontFace),a.push(`.page_area.chat {
  --hds-font: ${t.family};
  --hds-size: ${n}px;
  --frame-bg: rgba(255, 255, 255, .35);
  --frame-line: rgba(255, 255, 255, .8);
  --frame-shadow: 0 8px 24px rgba(0, 0, 0, .2);
}`),a.push(q0),i.alertCard&&a.push(J0,eu),a.push(`/* ---------- 테마 : ${e.name} ---------- */
${l}`),i.alertCard&&/--dona-icon\s*:/.test(e.css)&&a.push(fu);const o=ru(i);return o&&a.push(o),ou(a.join(`

`)+`
`)}const hu=`/* 🔷 모던 : 군더더기 없는 흰 말풍선, 얇은 회색 선 + 역할 색 세로 막대, 은은한 그림자 */
.page_area.chat {
  /* 뒷배경·프레임 (옵션) : 밝은 회색 판 + 점 격자, 흐릿한 빛 동그라미가 천천히 흐름 */
  --frame-bg:
    url('__ASSET__/themes/modern/dot-grid.svg') 0 0 / 1em repeat,
    linear-gradient(160deg, rgba(250, 251, 255, .9) 0%, rgba(234, 237, 248, .86) 100%);
  --frame-line: rgba(255, 255, 255, .9); --frame-shadow: 0 0 0 1px rgba(26, 31, 54, .08), 0 18px 40px rgba(20, 22, 40, .22);
  --frame-fx: url('__ASSET__/themes/modern/bokeh.svg') 0 0 / 10em 10em repeat;
  --frame-fx-speed: 30s;
  /* 후원 카드 (흰 카드 + 남색 포인트) */
  --dona-bg: #ffffff; --dona-line: #4f5bff; --dona-bw: 2px; --dona-radius: .8em;
  --dona-shadow: 0 10px 28px rgba(20, 22, 40, .18); --dona-nick: #5b6075; --dona-text: #14161f;
  --dona-accent: #4f5bff; --dona-deco: '';
  /* 구독 카드 (보라 포인트) */
  --sub-bg: #ffffff; --sub-line: #8b5cf6; --sub-shadow: 0 10px 28px rgba(20, 22, 40, .18);
  --sub-accent: #8b5cf6; --sub-deco: '';
  --dona-hl: #f3f4ff; --dona-ring: rgba(255, 255, 255, 0);
  --dona-label-text: #ffffff;
  /* SOOP 별풍선·구독 이미지 대신 넣을 그림 (아이콘이 있으면 아이콘이 우선) */
  --dona-img: '💎'; --sub-img: '✔️';
  /* 후원·구독 아이콘 그림 (SOOP 별풍선·구독 이미지, 치지직 치즈 아이콘 자리) */
  --dona-icon: url('__ASSET__/themes/modern/icon-gem.svg');
  --sub-icon: url('__ASSET__/themes/modern/icon-badge.svg');
  /* 카드 위 리본 문구 */
  --dona-label: 'THANK YOU · 후원'; --sub-label: 'NEW SUB · 구독';
  /* 카드 이미지 층 : 오른쪽 아래 동심원 + 점 격자 */
  --dona-pattern:
    url('__ASSET__/themes/modern/arcs.svg') right bottom / 4.4em auto no-repeat,
    url('__ASSET__/themes/modern/dot-grid.svg') 0 0 / 1em repeat;
  --sub-pattern:
    url('__ASSET__/themes/modern/arcs-violet.svg') right bottom / 4.4em auto no-repeat,
    url('__ASSET__/themes/modern/dot-grid.svg') 0 0 / 1em repeat;
  /* 시청자 말풍선 (흰색 + 남색 막대) */
  --bubble-bg: rgba(255, 255, 255, .96);
  --bubble-line: #4f5bff;
  --nick: #4f5bff;
  --text: #14161f;
  --deco: '';
  --deco-color: #4f5bff;
}
.page_area.chat .chat_box.streamer .inner_box {
  --bubble-line: #ff5a5f; --nick: #e8454b; --deco: 'HOST';
}
.page_area.chat .chat_box.manager .inner_box {
  --bubble-line: #12b5a5; --nick: #0e9487; --deco: 'MOD';
}
.page_area.chat .chat_box.subscribe .inner_box {
  --bubble-line: #8b5cf6; --nick: #7444e6; --deco: 'SUB';
}

.page_area.chat .chat_area .chat_box:not(.image) .inner_box {
  margin: .45em 0 .2em .2em !important;
  padding: .5em .9em .55em 1.05em !important;
  background: var(--bubble-bg) !important;
  border: 1px solid rgba(26, 31, 54, .08) !important;
  border-radius: .7em !important;
  box-shadow: 0 1px 2px rgba(20, 22, 40, .06), 0 6px 18px rgba(20, 22, 40, .14) !important;
  animation: hds-modern-in .4s cubic-bezier(.22, 1, .36, 1) both;
}
/* 왼쪽 역할 색 세로 막대 */
.page_area.chat .chat_area .chat_box:not(.image) .inner_box::before {
  content: '' !important;
  position: absolute !important;
  left: .38em;
  top: .55em;
  bottom: .55em;
  width: 3px;
  border-radius: 3px;
  background: var(--bubble-line);
  pointer-events: none;
}
.page_area.chat .chat_area .chat_box:not(.image) p.name,
.page_area.chat .chat_area .chat_box:not(.image) p.name .nick {
  color: var(--nick) !important;
  font-weight: 700 !important;
  letter-spacing: -.01em;
}
.page_area.chat .chat_area .chat_box:not(.image) p.text {
  color: var(--text) !important;
  letter-spacing: -.01em;
}

/* 역할 태그 (HOST / MOD / SUB) : 오른쪽 위 작은 알약 */
.page_area.chat .chat_area .chat_box:not(.image) .obj {
  top: -.6em !important;
  right: .5em !important;
}
.page_area.chat .chat_area .chat_box:not(.image) .obj::before {
  content: var(--deco);
  display: inline-block;
  padding: .2em .55em .22em;
  border-radius: 99px;
  background: var(--bubble-line);
  color: #fff;
  font-size: .55em;
  font-weight: 800;
  letter-spacing: .08em;
  line-height: 1;
  box-shadow: 0 2px 6px color-mix(in srgb, var(--bubble-line) 45%, transparent);
}
/* 일반 시청자는 태그 없음 */
.page_area.chat .chat_area .chat_box.chat:not(.streamer):not(.manager):not(.subscribe) .obj::before {
  content: none;
}

/* 카드 리본을 각진 알약으로, 위아래 빛 없이 깔끔하게 */
#page_wrap .page_area.chat .chat_list .chat_box.image .inner_box::before {
  border: 0;
  border-radius: .4em;
  background: var(--dona-accent);
  box-shadow: 0 4px 12px color-mix(in srgb, var(--dona-accent) 45%, transparent);
  letter-spacing: .12em;
}

@keyframes hds-modern-in {
  0%   { opacity: 0; transform: translateY(8px); }
  100% { opacity: 1; transform: translateY(0); }
}
`,du=`/* 🏛️ 클래식 : 신사의 서재. 짙은 차콜 말풍선 + 황동 테두리, 정장 핀스트라이프, 아르데코 모서리, 굵은 명조체 */
.page_area.chat {
  /* 뒷배경·프레임 (옵션) : 짙은 차콜 판 + 핀스트라이프, 네 귀퉁이 황동 모서리, 금가루가 천천히 내려옴 */
  --frame-bg:
    url('__ASSET__/themes/classic/corner-tl.svg') left .4em top .4em / 3em no-repeat,
    url('__ASSET__/themes/classic/corner-br.svg') right .4em bottom .4em / 3em no-repeat,
    url('__ASSET__/themes/classic/pinstripe.svg') 0 0 / 1.2em repeat,
    radial-gradient(120% 70% at 50% 0%, rgba(44, 48, 58, .94) 0%, rgba(14, 16, 21, .96) 100%);
  --frame-line: #a8844c; --frame-shadow: 0 0 0 1px #4a3a1e, 0 0 0 5px rgba(14, 16, 21, .95), 0 0 0 6px #a8844c, 0 14px 34px rgba(0, 0, 0, .5);
  --frame-fx: url('__ASSET__/themes/classic/gold-dust.svg') 0 0 / 10em 10em repeat;
  --frame-fx-speed: 32s;
  /* 후원 카드 (옥스블러드 가죽 + 황동) */
  --dona-bg: #3a1417; --dona-line: #c9a063; --dona-bw: 2px; --dona-radius: .2em;
  --dona-shadow: 0 0 0 4px #1c090b, 0 0 0 5px #c9a063, 0 8px 0 5px #0e0405; --dona-nick: #e6c98e; --dona-text: #f1e8d6;
  --dona-accent: #e0b866; --dona-deco: '';
  /* 구독 카드 (짙은 남색 + 황동) */
  --sub-bg: #142039; --sub-line: #c9a063; --sub-shadow: 0 0 0 4px #090f1e, 0 0 0 5px #c9a063, 0 8px 0 5px #04070f;
  --sub-accent: #e0b866; --sub-deco: '';
  /* 어두운 카드용 공통 효과 색 */
  --dona-hl: rgba(224, 184, 102, .14); --dona-ring: rgba(255, 255, 255, 0);
  --dona-shine: rgba(255, 230, 170, .16); --dona-num-outline: #120607;
  --dona-label-text: #1e1408;
  /* SOOP 별풍선·구독 이미지 대신 넣을 그림 (아이콘이 있으면 아이콘이 우선) */
  --dona-img: '🏅'; --sub-img: '🛡️';
  /* 후원·구독 아이콘 그림 (SOOP 별풍선·구독 이미지, 치지직 치즈 아이콘 자리) */
  --dona-icon: url('__ASSET__/themes/classic/icon-medal.svg');
  --sub-icon: url('__ASSET__/themes/classic/icon-shield.svg');
  /* 카드 위 리본 문구 */
  --dona-label: '◆ 후원 감사합니다 ◆'; --sub-label: '◆ 구독 감사합니다 ◆';
  /* 카드 이미지 층 : 두 귀퉁이 황동 모서리 + 핀스트라이프 */
  --dona-pattern:
    url('__ASSET__/themes/classic/corner-tl.svg') left .35em top .35em / 2.2em no-repeat,
    url('__ASSET__/themes/classic/corner-br.svg') right .35em bottom .35em / 2.2em no-repeat,
    url('__ASSET__/themes/classic/pinstripe.svg') 0 0 / 1.2em repeat;
  --sub-pattern:
    url('__ASSET__/themes/classic/corner-tl.svg') left .35em top .35em / 2.2em no-repeat,
    url('__ASSET__/themes/classic/corner-br.svg') right .35em bottom .35em / 2.2em no-repeat,
    url('__ASSET__/themes/classic/pinstripe.svg') 0 0 / 1.2em repeat;
  /* 시청자 말풍선 (차콜 + 황동) */
  --bubble-bg: rgba(27, 31, 39, .95);
  --bubble-line: #a8844c;
  --nick: #dcb873;
  --text: #ece4d4;
  --deco: '◆';
  --deco-color: #c9a063;
}
.page_area.chat .chat_box.streamer .inner_box {
  --bubble-bg: rgba(52, 18, 21, .95); --bubble-line: #c9a063; --nick: #f0c27a; --deco: '♛'; --deco-color: #e0b866;
}
.page_area.chat .chat_box.manager .inner_box {
  --bubble-bg: rgba(18, 28, 48, .95); --bubble-line: #7d97c0; --nick: #a9c0e2; --deco: '♜'; --deco-color: #a9c0e2;
}
.page_area.chat .chat_box.subscribe .inner_box {
  --bubble-bg: rgba(20, 36, 28, .95); --bubble-line: #8aa67a; --nick: #b9d1a4; --deco: '★'; --deco-color: #c9a063;
}

.page_area.chat .chat_area .chat_box:not(.image) .inner_box {
  margin: .6em 0 .25em .3em !important;
  padding: .55em .95em .6em !important;
  background: url('__ASSET__/themes/classic/pinstripe.svg') 0 0 / 1.2em repeat, var(--bubble-bg) !important;
  border: 1.5px solid var(--bubble-line) !important;
  border-radius: .2em !important;
  /* 안쪽에 얇은 황동선이 한 번 더 도는 이중 테두리 */
  box-shadow:
    inset 0 0 0 3px var(--bubble-bg),
    inset 0 0 0 4px color-mix(in srgb, var(--bubble-line) 45%, transparent),
    0 4px 12px rgba(0, 0, 0, .45) !important;
  animation: hds-classic-in .5s ease-out both;
}
/* 왼쪽 위 황동 모서리 */
.page_area.chat .chat_area .chat_box:not(.image) .inner_box::before {
  content: '' !important;
  position: absolute !important;
  top: -.3em;
  left: -.3em;
  width: 1.2em;
  height: 1.2em;
  background: url('__ASSET__/themes/classic/corner-tl.svg') 0 0 / contain no-repeat;
  pointer-events: none;
}
.page_area.chat .chat_area .chat_box:not(.image) p.name,
.page_area.chat .chat_area .chat_box:not(.image) p.name .nick {
  color: var(--nick) !important;
  font-weight: 800 !important;
  letter-spacing: .02em;
}
.page_area.chat .chat_area .chat_box:not(.image) p.text {
  color: var(--text) !important;
  font-weight: 700 !important;
}

.page_area.chat .chat_area .chat_box:not(.image) .obj {
  top: -.65em !important;
  right: -.3em !important;
}
.page_area.chat .chat_area .chat_box:not(.image) .obj::before {
  content: var(--deco);
  color: var(--deco-color);
  font-size: 1.05em;
  line-height: 1;
  text-shadow: 0 1px 0 #000, 0 0 6px rgba(0, 0, 0, .6);
}

/* 카드 리본: 황동 명판 */
#page_wrap .page_area.chat .chat_list .chat_box.image .inner_box::before {
  border: 1px solid #f3dca4;
  border-radius: .15em;
  background: linear-gradient(180deg, #f0d594 0%, #c9a063 55%, #9c7636 100%);
  box-shadow: 0 0 0 1px #5a4218, 0 3px 8px rgba(0, 0, 0, .45);
  font-weight: 800;
  letter-spacing: .14em;
}

@keyframes hds-classic-in {
  0%   { opacity: 0; transform: translateY(6px); }
  100% { opacity: 1; transform: translateY(0); }
}
`,uu=`/* 🎄 크리스마스 : 눈 쌓인 크림색 말풍선 + 빨강 테두리, 초록 닉네임, 빙글 도는 눈송이 */
.page_area.chat {
  /* 뒷배경·프레임 (옵션) */
  --frame-bg:
    url('__ASSET__/themes/christmas/lights.svg') center .1em / 3.6em auto repeat-x,
    url('__ASSET__/themes/christmas/pine-ground.svg') left bottom / auto 3.2em repeat-x,
    radial-gradient(90% 50% at 50% 100%, rgba(255, 196, 110, .28) 0%, transparent 70%),
    linear-gradient(180deg, rgba(16, 40, 34, .86) 0%, rgba(28, 66, 52, .78) 100%);
  --frame-line: #d6343f; --frame-shadow: 0 6px 0 #8e1b25, 0 10px 26px rgba(10, 30, 20, .35);
  /* 내리는 눈 2겹 (겨울 테마 그림 재사용) */
  --frame-fx:
    url('__ASSET__/themes/winter/snow-near.svg') 0 0 / 10em 10em repeat,
    url('__ASSET__/themes/winter/snow-far.svg') 0 0 / 6em 6em repeat;
  --frame-fx-speed: 13s;
  /* 후원 (선물 상자 느낌) */
  --dona-bg: #fffaf2; --dona-line: #d6343f; --dona-bw: 3px; --dona-radius: 1em;
  --dona-shadow: 0 4px 0 #a8202b; --dona-nick: #2f7a4a; --dona-text: #4a2f2a; --dona-accent: #d6343f; --dona-deco: '🔔';
  /* 구독 (트리 초록) */
  --sub-bg: #f1f9f3; --sub-line: #2f9a55; --sub-shadow: 0 4px 0 #1f6e3c; --sub-accent: #1f7a43; --sub-deco: '❄';
  /* SOOP 별풍선·구독 이미지 대신 넣을 그림 (없으면 플랫폼 기본 이미지) */
  --dona-img: '🎁'; --sub-img: '🎄';
  /* 후원·구독 아이콘 그림 (SOOP 별풍선·구독 이미지, 치지직 치즈 아이콘 자리) */
  --dona-icon: url('__ASSET__/themes/christmas/icon-gift.svg');
  --sub-icon: url('__ASSET__/themes/christmas/icon-tree.svg');
  /* 카드 위 리본 문구 */
  --dona-label: '🎄 후원 감사합니다 🎄'; --sub-label: '🔔 구독 감사합니다 🔔';
  /* 카드 이미지 층 (__ASSET__/... 는 도구가 src/assets 의 SVG 를 CSS 안에 직접 넣어 줌) */
  --dona-pattern:
    url('__ASSET__/themes/christmas/holly.svg') left .35em bottom .3em / 2.7em auto no-repeat,
    url('__ASSET__/themes/christmas/holly.svg') right .35em bottom .3em / 2.7em auto no-repeat,
    url('__ASSET__/themes/christmas/plaid.svg') 0 0 / 2.6em repeat;
  --sub-pattern:
    url('__ASSET__/themes/christmas/lights.svg') center .25em / 3.6em auto repeat-x,
    url('__ASSET__/themes/christmas/snow-pattern.svg') 0 0 / 3.4em repeat;
  /* 시청자 말풍선 */
  --bubble-bg: #fffaf2;
  --bubble-line: #d6343f;
  --bubble-shadow: #a8202b;
  --nick: #2f7a4a;
  --text: #4a2f2a;
  --deco: '❄';
  --deco-color: #6fb3e6;
}
.page_area.chat .chat_box.streamer .inner_box {
  --bubble-bg: #fff6df; --bubble-line: #e0a526; --bubble-shadow: #b9831a; --nick: #c0392b; --deco: '🎅';
}
.page_area.chat .chat_box.manager .inner_box {
  --bubble-bg: #eef8f0; --bubble-line: #3d9a5d; --bubble-shadow: #2a7044; --nick: #2a7044; --deco: '🦌';
}
.page_area.chat .chat_box.subscribe .inner_box {
  --bubble-bg: #fff1f1; --bubble-line: #e86a74; --bubble-shadow: #c2414c; --nick: #c0392b; --deco: '🎁';
}

.page_area.chat .chat_area .chat_box:not(.image) .inner_box {
  margin: .8em 0 .2em .4em !important;
  padding: .5em .85em .5em !important;
  /* 연한 눈송이 무늬 + 말풍선 색 */
  background: url('__ASSET__/themes/christmas/snow-pattern.svg') 0 0 / 3.2em repeat, var(--bubble-bg) !important;
  border: 3px solid var(--bubble-line) !important;
  border-radius: 1em 1em 1em .3em !important;
  box-shadow: 0 4px 0 var(--bubble-shadow) !important;
  animation: hds-xmas-pop .5s cubic-bezier(.34, 1.56, .64, 1) both;
  transform-origin: left bottom;
}
/* 말풍선 위에 소복이 쌓인 눈 */
.page_area.chat .chat_area .chat_box:not(.image) .inner_box::before {
  content: '' !important;
  position: absolute !important;
  top: -.42em;
  left: .7em;
  right: 1.4em;
  height: .78em;
  background:
    radial-gradient(circle at 18% .42em, #fff .26em, transparent .27em),
    radial-gradient(circle at 46% .42em, #fff .2em, transparent .21em),
    radial-gradient(circle at 74% .42em, #fff .3em, transparent .31em),
    linear-gradient(#fff, #fff) top / 100% .46em no-repeat;
  border-radius: .5em .5em 0 0;
  filter: drop-shadow(0 1px 0 #c9dcea);
  pointer-events: none;
}
.page_area.chat .chat_area .chat_box:not(.image) p.name,
.page_area.chat .chat_area .chat_box:not(.image) p.name .nick { color: var(--nick) !important; }
.page_area.chat .chat_area .chat_box:not(.image) p.text { color: var(--text) !important; }

.page_area.chat .chat_area .chat_box:not(.image) .obj {
  top: -.8em !important;
  right: -.45em !important;
  animation: hds-xmas-swing 2.6s ease-in-out infinite;
}
.page_area.chat .chat_area .chat_box:not(.image) .obj::before {
  content: var(--deco);
  color: var(--deco-color);
  font-size: 1.05em;
  line-height: 1;
  text-shadow: 2px 2px 0 #fff, -2px 2px 0 #fff, 2px -2px 0 #fff, -2px -2px 0 #fff;
}
/* 시청자 눈송이는 천천히 빙글 */
.page_area.chat .chat_area .chat_box.chat:not(.streamer):not(.manager):not(.subscribe) .obj {
  animation: hds-xmas-spin 6s linear infinite;
}

@keyframes hds-xmas-pop {
  0%   { opacity: 0; transform: scale(.6) translateY(8px); }
  100% { opacity: 1; transform: scale(1) translateY(0); }
}
@keyframes hds-xmas-swing {
  0%, 100% { transform: translateY(0) rotate(-8deg); }
  50%      { transform: translateY(-3px) rotate(8deg); }
}
@keyframes hds-xmas-spin {
  0%   { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
`,gu=`/* 🌸 벚꽃 : 연분홍 말풍선 + 꽃잎 무늬, 말풍선 위 벚꽃 두 송이, 살랑이는 꽃잎 */
.page_area.chat {
  /* 뒷배경·프레임 (옵션) */
  --frame-bg:
    url('__ASSET__/themes/cherry-blossom/branch.svg') left -.4em top -.2em / 6em auto no-repeat,
    url('__ASSET__/themes/cherry-blossom/branch-r.svg') right -.4em top -.2em / 6em auto no-repeat,
    url('__ASSET__/themes/cherry-blossom/petal-ground.svg') left bottom / auto 1.6em repeat-x,
    linear-gradient(180deg, rgba(255, 196, 220, .78) 0%, rgba(236, 210, 245, .7) 100%);
  --frame-line: #fff; --frame-shadow: 0 6px 0 #ec6f9c, 0 10px 26px rgba(200, 80, 130, .3);
  /* 흩날리는 꽃잎 2겹 */
  --frame-fx:
    url('__ASSET__/themes/cherry-blossom/petals-near.svg') 0 0 / 10em 10em repeat,
    url('__ASSET__/themes/cherry-blossom/petals-far.svg') 0 0 / 6em 6em repeat;
  --frame-fx-speed: 16s;
  /* 후원 (벚꽃 분홍) */
  --dona-bg: #fff6fa; --dona-line: #ec6f9c; --dona-bw: 3px; --dona-radius: 1.1em;
  --dona-shadow: 0 4px 0 #c94d7c; --dona-nick: #c44a7a; --dona-text: #5a3b45; --dona-accent: #e2447c; --dona-deco: '🌸';
  /* 구독 (봄 새싹 연두) */
  --sub-bg: #f3fbf2; --sub-line: #6dbb78; --sub-shadow: 0 4px 0 #4a9457; --sub-accent: #3f9a52; --sub-deco: '🦋';
  /* SOOP 별풍선·구독 이미지 대신 넣을 그림 (아이콘이 있으면 아이콘이 우선) */
  --dona-img: '🌸'; --sub-img: '💐';
  /* 후원·구독 아이콘 그림 (SOOP 별풍선·구독 이미지, 치지직 치즈 아이콘 자리) */
  --dona-icon: url('__ASSET__/themes/cherry-blossom/icon-gift.svg');
  --sub-icon: url('__ASSET__/themes/cherry-blossom/icon-bouquet.svg');
  /* 카드 위 리본 문구 */
  --dona-label: '🌸 후원 감사합니다 🌸'; --sub-label: '🌱 구독 감사합니다 🌱';
  /* 카드 이미지 층 (__ASSET__/... 는 도구가 src/assets 의 SVG 를 CSS 안에 직접 넣어 줌) */
  --dona-pattern:
    url('__ASSET__/themes/cherry-blossom/branch.svg') left .3em bottom .25em / 3.6em auto no-repeat,
    url('__ASSET__/themes/cherry-blossom/branch-r.svg') right .3em bottom .25em / 3.6em auto no-repeat,
    url('__ASSET__/themes/cherry-blossom/dots.svg') 0 0 / 2.2em repeat;
  --sub-pattern:
    url('__ASSET__/themes/cherry-blossom/garland.svg') center .25em / 3.6em auto repeat-x,
    url('__ASSET__/themes/cherry-blossom/petal-pattern.svg') 0 0 / 3.4em repeat;
  /* 시청자 말풍선 */
  --bubble-bg: #fff6fa;
  --bubble-line: #f08bb0;
  --bubble-shadow: #d9658f;
  --nick: #c44a7a;
  --text: #5a3b45;
  --deco: '🌸';
  --deco-color: #f08bb0;
}
.page_area.chat .chat_box.streamer .inner_box {
  --bubble-bg: #fff8e6; --bubble-line: #f2b84b; --bubble-shadow: #c9902a; --nick: #c9812a; --deco: '👑';
}
.page_area.chat .chat_box.manager .inner_box {
  --bubble-bg: #f1faef; --bubble-line: #8cc98a; --bubble-shadow: #5ea25f; --nick: #3f8a47; --deco: '🍃';
}
.page_area.chat .chat_box.subscribe .inner_box {
  --bubble-bg: #f7f2ff; --bubble-line: #c3a6f2; --bubble-shadow: #9b7ad9; --nick: #8a5ad8; --deco: '🦋';
}

.page_area.chat .chat_area .chat_box:not(.image) .inner_box {
  margin: .8em 0 .2em .4em !important;
  padding: .5em .85em .5em !important;
  /* 연한 꽃잎 무늬 + 말풍선 색 */
  background: url('__ASSET__/themes/cherry-blossom/petal-pattern.svg') 0 0 / 3.2em repeat, var(--bubble-bg) !important;
  border: 3px solid var(--bubble-line) !important;
  border-radius: 1.2em 1.2em 1.2em .3em !important;
  box-shadow: 0 4px 0 var(--bubble-shadow) !important;
  animation: hds-sakura-pop .5s cubic-bezier(.34, 1.56, .64, 1) both;
  transform-origin: left bottom;
}
/* 말풍선 왼쪽 위에 핀 벚꽃 두 송이 */
.page_area.chat .chat_area .chat_box:not(.image) .inner_box::before {
  content: '' !important;
  position: absolute !important;
  top: -.75em;
  left: -.55em;
  width: 2.1em;
  height: 1.5em;
  background:
    url('__ASSET__/themes/cherry-blossom/blossom.svg') 0 0 / 1.45em no-repeat,
    url('__ASSET__/themes/cherry-blossom/blossom.svg') 1.05em .5em / 1em no-repeat;
  filter: drop-shadow(0 1px 0 rgba(201, 77, 124, .35));
  pointer-events: none;
}
.page_area.chat .chat_area .chat_box:not(.image) p.name,
.page_area.chat .chat_area .chat_box:not(.image) p.name .nick { color: var(--nick) !important; }
.page_area.chat .chat_area .chat_box:not(.image) p.text { color: var(--text) !important; }

.page_area.chat .chat_area .chat_box:not(.image) .obj {
  top: -.8em !important;
  right: -.45em !important;
  animation: hds-sakura-sway 2.8s ease-in-out infinite;
}
.page_area.chat .chat_area .chat_box:not(.image) .obj::before {
  content: var(--deco);
  color: var(--deco-color);
  font-size: 1.05em;
  line-height: 1;
  text-shadow: 2px 2px 0 #fff, -2px 2px 0 #fff, 2px -2px 0 #fff, -2px -2px 0 #fff;
}
/* 시청자 꽃잎은 바람에 날리듯 */
.page_area.chat .chat_area .chat_box.chat:not(.streamer):not(.manager):not(.subscribe) .obj {
  animation: hds-sakura-flutter 4.5s ease-in-out infinite;
}

@keyframes hds-sakura-pop {
  0%   { opacity: 0; transform: scale(.6) translateY(8px); }
  100% { opacity: 1; transform: scale(1) translateY(0); }
}
@keyframes hds-sakura-sway {
  0%, 100% { transform: translateY(0) rotate(-8deg); }
  50%      { transform: translateY(-3px) rotate(8deg); }
}
@keyframes hds-sakura-flutter {
  0%   { transform: translate(0, 0) rotate(0deg); }
  25%  { transform: translate(-3px, -3px) rotate(-25deg); }
  50%  { transform: translate(0, -5px) rotate(10deg); }
  75%  { transform: translate(3px, -2px) rotate(30deg); }
  100% { transform: translate(0, 0) rotate(0deg); }
}
`,pu=`/* 🎃 할로윈 : 밤하늘 보라 말풍선 + 주황 테두리, 모서리 거미줄, 펄럭이는 박쥐 */
.page_area.chat {
  /* 뒷배경·프레임 (옵션) */
  --frame-bg:
    url('__ASSET__/themes/halloween/moon.svg') right -.2em top .2em / 6.5em auto no-repeat,
    url('__ASSET__/themes/halloween/graveyard-ground.svg') left bottom / auto 3.6em repeat-x,
    radial-gradient(80% 40% at 80% 8%, rgba(255, 220, 140, .18) 0%, transparent 70%),
    linear-gradient(180deg, rgba(26, 14, 42, .92) 0%, rgba(52, 26, 66, .88) 100%);
  --frame-line: #f07a1a; --frame-shadow: 0 6px 0 #8a3a08, 0 0 22px rgba(240, 122, 26, .35);
  /* 떨어지는 단풍잎 + 별가루 */
  --frame-fx:
    url('__ASSET__/themes/halloween/leaves-near.svg') 0 0 / 10em 10em repeat,
    url('__ASSET__/themes/halloween/stars-far.svg') 0 0 / 6em 6em repeat;
  --frame-fx-speed: 15s;
  /* 후원 (호박 크림) : 카드는 밝게 해서 숫자가 잘 보이게 */
  --dona-bg: #fff4e6; --dona-line: #f07a1a; --dona-bw: 3px; --dona-radius: 1em;
  --dona-shadow: 0 4px 0 #a8480b; --dona-nick: #6b2fa8; --dona-text: #3d2352; --dona-accent: #e8640c; --dona-deco: '🍬';
  /* 구독 (마녀 보라) */
  --sub-bg: #f5eeff; --sub-line: #9b5de5; --sub-shadow: 0 4px 0 #6a35b0; --sub-accent: #7a3fd0; --sub-deco: '🦇';
  /* SOOP 별풍선·구독 이미지 대신 넣을 그림 (아이콘이 있으면 아이콘이 우선) */
  --dona-img: '🎃'; --sub-img: '👻';
  /* 후원·구독 아이콘 그림 (SOOP 별풍선·구독 이미지, 치지직 치즈 아이콘 자리) */
  --dona-icon: url('__ASSET__/themes/halloween/icon-pumpkin.svg');
  --sub-icon: url('__ASSET__/themes/halloween/icon-ghost.svg');
  /* 카드 위 리본 문구 */
  --dona-label: '🎃 후원 감사합니다 🎃'; --sub-label: '👻 구독 감사합니다 👻';
  /* 카드 이미지 층 (__ASSET__/... 는 도구가 src/assets 의 SVG 를 CSS 안에 직접 넣어 줌) */
  --dona-pattern:
    url('__ASSET__/themes/halloween/pumpkins.svg') left .3em bottom .2em / 3.4em auto no-repeat,
    url('__ASSET__/themes/halloween/icon-ghost.svg') right .5em bottom .25em / 2.1em auto no-repeat,
    url('__ASSET__/themes/halloween/stripes.svg') 0 0 / 2.4em repeat;
  --sub-pattern:
    url('__ASSET__/themes/halloween/bunting.svg') center .2em / 3.6em auto repeat-x,
    url('__ASSET__/themes/halloween/bat-pattern-light.svg') 0 0 / 3.4em repeat;
  /* 시청자 말풍선 (어두운 밤하늘) */
  --bubble-bg: #2b1d3d;
  --bubble-line: #f07a1a;
  --bubble-shadow: #8a3a08;
  --nick: #ffa64d;
  --text: #f7eeff;
  --deco: '🦇';
  --deco-color: #3d2352;
}
.page_area.chat .chat_box.streamer .inner_box {
  --bubble-bg: #33230f; --bubble-line: #ffc74a; --bubble-shadow: #a87a12; --nick: #ffd36b; --deco: '🧙';
}
.page_area.chat .chat_box.manager .inner_box {
  --bubble-bg: #142a20; --bubble-line: #5fd38a; --bubble-shadow: #2f8a52; --nick: #7fe3a3; --deco: '🕷️';
}
.page_area.chat .chat_box.subscribe .inner_box {
  --bubble-bg: #2a1840; --bubble-line: #c084fc; --bubble-shadow: #7a3fd0; --nick: #d8b4fe; --deco: '👻';
}

.page_area.chat .chat_area .chat_box:not(.image) .inner_box {
  margin: .8em 0 .2em .4em !important;
  padding: .5em .85em .5em !important;
  /* 연한 박쥐·별 무늬 + 말풍선 색 */
  background: url('__ASSET__/themes/halloween/bat-pattern.svg') 0 0 / 3.2em repeat, var(--bubble-bg) !important;
  border: 3px solid var(--bubble-line) !important;
  border-radius: 1em 1em 1em .3em !important;
  box-shadow: 0 4px 0 var(--bubble-shadow), 0 0 12px color-mix(in srgb, var(--bubble-line) 35%, transparent) !important;
  animation: hds-hallo-pop .5s cubic-bezier(.34, 1.56, .64, 1) both;
  transform-origin: left bottom;
}
/* 말풍선 왼쪽 위 모서리 거미줄 */
.page_area.chat .chat_area .chat_box:not(.image) .inner_box::before {
  content: '' !important;
  position: absolute !important;
  top: 0;
  left: 0;
  width: 1.7em;
  height: 1.7em;
  background: url('__ASSET__/themes/halloween/web.svg') 0 0 / contain no-repeat;
  border-top-left-radius: .9em;
  opacity: .55;
  pointer-events: none;
}
.page_area.chat .chat_area .chat_box:not(.image) p.name,
.page_area.chat .chat_area .chat_box:not(.image) p.name .nick { color: var(--nick) !important; }
.page_area.chat .chat_area .chat_box:not(.image) p.text { color: var(--text) !important; }

.page_area.chat .chat_area .chat_box:not(.image) .obj {
  top: -.8em !important;
  right: -.45em !important;
  animation: hds-hallo-bob 2.4s ease-in-out infinite;
}
.page_area.chat .chat_area .chat_box:not(.image) .obj::before {
  content: var(--deco);
  color: var(--deco-color);
  font-size: 1.05em;
  line-height: 1;
  text-shadow: 2px 2px 0 #fff, -2px 2px 0 #fff, 2px -2px 0 #fff, -2px -2px 0 #fff;
}
/* 시청자 박쥐는 파닥파닥 */
.page_area.chat .chat_area .chat_box.chat:not(.streamer):not(.manager):not(.subscribe) .obj {
  animation: hds-hallo-flap 1.1s ease-in-out infinite;
}

@keyframes hds-hallo-pop {
  0%   { opacity: 0; transform: scale(.6) translateY(8px); }
  100% { opacity: 1; transform: scale(1) translateY(0); }
}
@keyframes hds-hallo-bob {
  0%, 100% { transform: translateY(0) rotate(-8deg); }
  50%      { transform: translateY(-3px) rotate(8deg); }
}
@keyframes hds-hallo-flap {
  0%, 100% { transform: translateY(0) scaleX(1); }
  50%      { transform: translateY(-4px) scaleX(.7); }
}
`,mu=`/* ❄️ 겨울 : 눈 오는 날의 포근함. 얼음빛 말풍선 + 노르딕 니트 띠, 고드름, 눈송이.
   간식(붕어빵·호떡·오뎅)은 후원·구독 아이콘과 카드 한쪽에만 살짝 넣은 포인트 */
.page_area.chat {
  /* 뒷배경·프레임 (옵션) : 겨울 밤하늘 + 맨 아래 쌓인 눈, 그 위로 눈이 계속 내림 */
  --frame-bg:
    url('__ASSET__/themes/winter/snow-ground.svg') center bottom / 100% 2.4em no-repeat,
    radial-gradient(120% 60% at 50% 0%, rgba(120, 150, 205, .55) 0%, transparent 70%),
    linear-gradient(180deg, rgba(34, 48, 86, .82) 0%, rgba(62, 84, 132, .74) 100%);
  --frame-line: #e8f1fb; --frame-shadow: 0 6px 0 #8fa6c8, 0 10px 26px rgba(20, 30, 60, .35);
  /* 내리는 눈 2겹 (가까운 큰 눈 10em, 먼 작은 눈 6em 타일) */
  --frame-fx:
    url('__ASSET__/themes/winter/snow-near.svg') 0 0 / 10em 10em repeat,
    url('__ASSET__/themes/winter/snow-far.svg') 0 0 / 6em 6em repeat;
  --frame-fx-speed: 12s;
  /* 후원 (빨간 니트 스웨터) */
  --dona-bg: #fff6f3; --dona-line: #d9534a; --dona-bw: 3px; --dona-radius: 1em;
  --dona-shadow: 0 4px 0 #a33a32; --dona-nick: #a33a32; --dona-text: #3f2b2b; --dona-accent: #d0402f; --dona-deco: '❄';
  /* 구독 (얼음 하늘색) */
  --sub-bg: #f3f9ff; --sub-line: #6fa8dc; --sub-shadow: 0 4px 0 #3f78b0; --sub-accent: #2f6fae; --sub-deco: '☃️';
  /* SOOP 별풍선·구독 이미지 대신 넣을 그림 (아이콘이 있으면 아이콘이 우선) */
  --dona-img: '❄'; --sub-img: '☃️';
  /* 후원·구독 아이콘 = 간식 포인트 (SOOP 별풍선·구독 이미지, 치지직 치즈 아이콘 자리) */
  --dona-icon: url('__ASSET__/themes/winter/icon-bungeoppang.svg');
  --sub-icon: url('__ASSET__/themes/winter/icon-eomuk.svg');
  /* 카드 위 리본 문구 */
  --dona-label: '❄️ 후원 감사합니다 ❄️'; --sub-label: '☃️ 구독 감사합니다 ☃️';
  /* 카드 이미지 층 (__ASSET__/... 는 도구가 src/assets 의 SVG 를 CSS 안에 직접 넣어 줌) */
  --dona-pattern:
    url('__ASSET__/themes/winter/knit-band.svg') left top / auto .55em repeat-x,
    url('__ASSET__/themes/winter/hotteok.svg') right .35em bottom .25em / 2.5em auto no-repeat,
    url('__ASSET__/themes/winter/knit-pattern.svg') 0 0 / 1.4em repeat;
  --sub-pattern:
    url('__ASSET__/themes/winter/icicles.svg') center top / 3.2em auto repeat-x,
    url('__ASSET__/themes/winter/flake-pattern.svg') 0 0 / 3.4em repeat;
  /* 시청자 말풍선 (눈처럼 하얀 얼음빛) */
  --bubble-bg: #fbfdff;
  --bubble-line: #8fbfe3;
  --bubble-shadow: #5d8fbf;
  --nick: #2f6fae;
  --text: #2b3a4a;
  --deco: '❄';
  --deco-color: #6fa8dc;
}
.page_area.chat .chat_box.streamer .inner_box {
  --bubble-bg: #fff4f1; --bubble-line: #d9534a; --bubble-shadow: #a33a32; --nick: #c0392b; --deco: '🧣';
}
.page_area.chat .chat_box.manager .inner_box {
  --bubble-bg: #f1f8f2; --bubble-line: #6bb37a; --bubble-shadow: #3f8a4f; --nick: #3f8a4f; --deco: '🧤';
}
.page_area.chat .chat_box.subscribe .inner_box {
  --bubble-bg: #fff8ec; --bubble-line: #c9925a; --bubble-shadow: #9a5a22; --nick: #9a5a22; --deco: '☕';
}

.page_area.chat .chat_area .chat_box:not(.image) .inner_box {
  margin: .7em 0 .2em .4em !important;
  padding: .7em .85em .5em !important;
  /* 위쪽 노르딕 니트 띠 + 연한 눈송이 무늬 + 말풍선 색 */
  background:
    url('__ASSET__/themes/winter/knit-band.svg') left top / auto .42em repeat-x,
    url('__ASSET__/themes/winter/flake-pattern.svg') 0 0 / 3.2em repeat,
    var(--bubble-bg) !important;
  border: 3px solid var(--bubble-line) !important;
  border-radius: 1em 1em 1em .3em !important;
  box-shadow: 0 4px 0 var(--bubble-shadow) !important;
  animation: hds-winter-pop .5s cubic-bezier(.34, 1.56, .64, 1) both;
  transform-origin: left bottom;
}
.page_area.chat .chat_area .chat_box:not(.image) p.name,
.page_area.chat .chat_area .chat_box:not(.image) p.name .nick { color: var(--nick) !important; }
.page_area.chat .chat_area .chat_box:not(.image) p.text { color: var(--text) !important; }

.page_area.chat .chat_area .chat_box:not(.image) .obj {
  top: -.8em !important;
  right: -.45em !important;
  animation: hds-winter-sway 2.6s ease-in-out infinite;
}
.page_area.chat .chat_area .chat_box:not(.image) .obj::before {
  content: var(--deco);
  color: var(--deco-color);
  font-size: 1.05em;
  line-height: 1;
  text-shadow: 2px 2px 0 #fff, -2px 2px 0 #fff, 2px -2px 0 #fff, -2px -2px 0 #fff;
}
/* 시청자 눈송이는 천천히 빙글 */
.page_area.chat .chat_area .chat_box.chat:not(.streamer):not(.manager):not(.subscribe) .obj {
  animation: hds-winter-spin 6s linear infinite;
}

@keyframes hds-winter-pop {
  0%   { opacity: 0; transform: scale(.6) translateY(8px); }
  100% { opacity: 1; transform: scale(1) translateY(0); }
}
@keyframes hds-winter-sway {
  0%, 100% { transform: translateY(0) rotate(-8deg); }
  50%      { transform: translateY(-3px) rotate(8deg); }
}
@keyframes hds-winter-spin {
  0%   { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
`,xu=`/* 🌙 한밤 : 시크한 밤. 짙은 남색 유리 말풍선 + 네온 보라 테두리 빛, 모서리 네온 꺾쇠, 반짝이는 별 */
.page_area.chat {
  /* 뒷배경·프레임 (옵션) : 밤하늘 + 바닥 도시 야경, 별이 천천히 흐름 */
  --frame-bg:
    url('__ASSET__/themes/midnight/icon-moon.svg') right .3em top .3em / 3.4em auto no-repeat,
    url('__ASSET__/themes/midnight/skyline.svg') left bottom / auto 4em repeat-x,
    radial-gradient(90% 40% at 50% 100%, rgba(178, 140, 255, .3) 0%, transparent 70%),
    linear-gradient(180deg, rgba(8, 10, 28, .92) 0%, rgba(26, 22, 64, .88) 100%);
  --frame-line: #b28cff; --frame-shadow: 0 0 0 1px rgba(94, 231, 255, .35), 0 0 24px rgba(178, 140, 255, .55);
  --frame-fx:
    url('__ASSET__/themes/midnight/stars-near.svg') 0 0 / 10em 10em repeat,
    url('__ASSET__/themes/winter/snow-far.svg') 0 0 / 6em 6em repeat;
  --frame-fx-speed: 26s;
  /* 후원 카드 (어두운 카드 + 금빛 숫자) */
  --dona-bg: #1c1e44; --dona-line: #b28cff; --dona-bw: 2px; --dona-radius: .9em;
  --dona-shadow: 0 0 0 1px rgba(178, 140, 255, .4), 0 4px 0 #4a2f9e; --dona-nick: #d9c8ff; --dona-text: #e8eaff;
  --dona-accent: #ffd36b; --dona-deco: '✨';
  /* 구독 카드 (네온 하늘색) */
  --sub-bg: #10243e; --sub-line: #5ee7ff; --sub-shadow: 0 0 0 1px rgba(94, 231, 255, .4), 0 4px 0 #13708a;
  --sub-accent: #5ee7ff; --sub-deco: '💫';
  /* 어두운 카드용 공통 효과 색 (하이라이트·안쪽 테두리·빛 줄기·숫자 테두리) */
  --dona-hl: rgba(178, 140, 255, .28); --dona-ring: rgba(255, 255, 255, .06);
  --dona-shine: rgba(255, 255, 255, .18); --dona-num-outline: #0c0e24;
  --dona-label-text: #16123a;
  /* SOOP 별풍선·구독 이미지 대신 넣을 그림 (아이콘이 있으면 아이콘이 우선) */
  --dona-img: '🌙'; --sub-img: '⭐';
  /* 후원·구독 아이콘 그림 (SOOP 별풍선·구독 이미지, 치지직 치즈 아이콘 자리) */
  --dona-icon: url('__ASSET__/themes/midnight/icon-moon.svg');
  --sub-icon: url('__ASSET__/themes/midnight/icon-star.svg');
  /* 카드 위 리본 문구 */
  --dona-label: '🌙 후원 감사합니다 🌙'; --sub-label: '⭐ 구독 감사합니다 ⭐';
  /* 카드 이미지 층 (__ASSET__/... 는 도구가 src/assets 의 SVG 를 CSS 안에 직접 넣어 줌) */
  --dona-pattern:
    url('__ASSET__/themes/midnight/constellation.svg') right .4em bottom .3em / 3.4em auto no-repeat,
    url('__ASSET__/themes/midnight/stars-pattern.svg') 0 0 / 3.2em repeat;
  --sub-pattern:
    url('__ASSET__/themes/midnight/neon-grid.svg') left bottom / 4em 1.8em repeat-x,
    url('__ASSET__/themes/midnight/stars-pattern.svg') 0 0 / 3.2em repeat;
  /* 시청자 말풍선 (짙은 남색 유리 + 네온 보라) */
  --bubble-bg: rgba(22, 24, 56, .94);
  --bubble-line: #b28cff;
  --bubble-shadow: #4a2f9e;
  --nick: #c7b3ff;
  --text: #eef0ff;
  --deco: '✦';
  --deco-color: #b28cff;
}
.page_area.chat .chat_box.streamer .inner_box {
  --bubble-bg: rgba(44, 18, 48, .94); --bubble-line: #ff5fa2; --bubble-shadow: #9e2f66; --nick: #ff9cc8; --deco: '👑';
}
.page_area.chat .chat_box.manager .inner_box {
  --bubble-bg: rgba(14, 34, 52, .94); --bubble-line: #5ee7ff; --bubble-shadow: #13708a; --nick: #8ff0ff; --deco: '🛡️';
}
.page_area.chat .chat_box.subscribe .inner_box {
  --bubble-bg: rgba(44, 36, 18, .94); --bubble-line: #ffd36b; --bubble-shadow: #9e7a1f; --nick: #ffe08f; --deco: '⭐';
}

.page_area.chat .chat_area .chat_box:not(.image) .inner_box {
  margin: .7em 0 .2em .4em !important;
  padding: .5em .85em .5em !important;
  /* 연한 별 무늬 + 유리 남색 */
  background: url('__ASSET__/themes/midnight/stars-pattern.svg') 0 0 / 3.2em repeat, var(--bubble-bg) !important;
  border: 2px solid var(--bubble-line) !important;
  border-radius: .9em .9em .9em .25em !important;
  box-shadow:
    0 0 10px color-mix(in srgb, var(--bubble-line) 55%, transparent),
    inset 0 0 12px color-mix(in srgb, var(--bubble-line) 18%, transparent),
    0 3px 0 var(--bubble-shadow) !important;
  animation: hds-night-in .45s cubic-bezier(.22, 1, .36, 1) both;
  transform-origin: left bottom;
}
/* 왼쪽 위 네온 꺾쇠 */
.page_area.chat .chat_area .chat_box:not(.image) .inner_box::before {
  content: '' !important;
  position: absolute !important;
  top: -6px;
  left: -6px;
  width: .9em;
  height: .9em;
  border-top: 2px solid #5ee7ff;
  border-left: 2px solid #5ee7ff;
  border-top-left-radius: .5em;
  filter: drop-shadow(0 0 3px #5ee7ff);
  pointer-events: none;
}
.page_area.chat .chat_area .chat_box:not(.image) p.name,
.page_area.chat .chat_area .chat_box:not(.image) p.name .nick { color: var(--nick) !important; }
.page_area.chat .chat_area .chat_box:not(.image) p.text { color: var(--text) !important; }

.page_area.chat .chat_area .chat_box:not(.image) .obj {
  top: -.75em !important;
  right: -.4em !important;
  animation: hds-night-float 2.8s ease-in-out infinite;
}
.page_area.chat .chat_area .chat_box:not(.image) .obj::before {
  content: var(--deco);
  color: var(--deco-color);
  font-size: 1.05em;
  line-height: 1;
  text-shadow: 0 0 6px var(--deco-color), 0 0 2px #fff;
}
/* 시청자 별은 반짝반짝 */
.page_area.chat .chat_area .chat_box.chat:not(.streamer):not(.manager):not(.subscribe) .obj {
  animation: hds-night-twinkle 1.8s ease-in-out infinite;
}

@keyframes hds-night-in {
  0%   { opacity: 0; transform: translateX(-10px) scale(.96); filter: blur(2px); }
  100% { opacity: 1; transform: translateX(0) scale(1); filter: blur(0); }
}
@keyframes hds-night-float {
  0%, 100% { transform: translateY(0) rotate(-6deg); }
  50%      { transform: translateY(-3px) rotate(6deg); }
}
@keyframes hds-night-twinkle {
  0%, 100% { opacity: 1; transform: scale(1) rotate(0deg); }
  50%      { opacity: .45; transform: scale(.7) rotate(45deg); }
}
`,wu=`/* 👾 레트로 게임 : 검정 픽셀 말풍선 + 네온 초록 계단 테두리, 주사선, 깜빡이는 ▼ (대화창 느낌) */
.page_area.chat {
  /* 뒷배경·프레임 (옵션) : 픽셀 밤하늘 + 바닥 잔디 블록, 별이 위에서 아래로 흐름 (슈팅 게임 느낌) */
  --frame-bg:
    url('__ASSET__/themes/retro-game/moon.svg') right .4em top .4em / 2.6em auto no-repeat,
    url('__ASSET__/themes/retro-game/ground.svg') left bottom / auto 2.4em repeat-x,
    repeating-linear-gradient(0deg, rgba(255, 255, 255, .035) 0 1px, transparent 1px 4px),
    linear-gradient(180deg, rgba(6, 6, 20, .94) 0%, rgba(18, 14, 48, .9) 100%);
  --frame-line: #39ff88; --frame-shadow: 0 0 0 3px #000, 6px 6px 0 3px rgba(0, 0, 0, .55);
  --frame-fx:
    url('__ASSET__/themes/retro-game/stars-near.svg') 0 0 / 10em 10em repeat,
    url('__ASSET__/themes/retro-game/stars-far.svg') 0 0 / 6em 6em repeat;
  --frame-fx-speed: 10s;
  /* 후원 카드 (검정 카드 + 금화 숫자) */
  --dona-bg: #12121c; --dona-line: #ffd23f; --dona-bw: 3px; --dona-radius: 0;
  --dona-shadow: 6px 6px 0 #000; --dona-nick: #9dffbf; --dona-text: #f2fff4;
  --dona-accent: #ffd23f; --dona-deco: '★';
  /* 구독 카드 (네온 분홍) */
  --sub-bg: #1c0f22; --sub-line: #ff5fa2; --sub-shadow: 6px 6px 0 #000;
  --sub-accent: #ff5fa2; --sub-deco: '♥';
  /* 어두운 카드용 공통 효과 색 */
  --dona-hl: rgba(255, 255, 255, .07); --dona-ring: rgba(255, 255, 255, .05);
  --dona-shine: rgba(255, 255, 255, .14); --dona-num-outline: #000;
  --dona-label-text: #000;
  /* SOOP 별풍선·구독 이미지 대신 넣을 그림 (아이콘이 있으면 아이콘이 우선) */
  --dona-img: '🪙'; --sub-img: '💖';
  /* 후원·구독 아이콘 그림 (SOOP 별풍선·구독 이미지, 치지직 치즈 아이콘 자리) */
  --dona-icon: url('__ASSET__/themes/retro-game/icon-coin.svg');
  --sub-icon: url('__ASSET__/themes/retro-game/icon-heart.svg');
  /* 카드 위 리본 문구 */
  --dona-label: '★ 후원 감사합니다 ★'; --sub-label: '♥ 구독 감사합니다 ♥';
  /* 카드 이미지 층 : 주사선 + 픽셀 별, 후원은 쌓인 동전 / 구독은 하트 체력바 */
  --dona-pattern:
    url('__ASSET__/themes/retro-game/coin-stack.svg') right .45em bottom .4em / 1.9em auto no-repeat,
    repeating-linear-gradient(0deg, rgba(255, 255, 255, .04) 0 1px, transparent 1px 4px),
    url('__ASSET__/themes/retro-game/pixel-stars.svg') 0 0 / 3.2em repeat;
  --sub-pattern:
    url('__ASSET__/themes/retro-game/hearts-bar.svg') left .5em bottom .45em / 3.4em auto no-repeat,
    repeating-linear-gradient(0deg, rgba(255, 255, 255, .04) 0 1px, transparent 1px 4px),
    url('__ASSET__/themes/retro-game/pixel-stars.svg') 0 0 / 3.2em repeat;
  /* 시청자 말풍선 (검정 + 네온 초록) */
  --bubble-bg: #0d0d16;
  --bubble-line: #39ff88;
  --bubble-shadow: rgba(0, 0, 0, .6);
  --nick: #39ff88;
  --text: #ecffef;
  --deco: '★';
  --deco-color: #ffd23f;
}
.page_area.chat .chat_box.streamer .inner_box {
  --bubble-bg: #1a1606; --bubble-line: #ffd23f; --nick: #ffd23f; --deco: '👑';
}
.page_area.chat .chat_box.manager .inner_box {
  --bubble-bg: #071722; --bubble-line: #4fc3ff; --nick: #7fd6ff; --deco: '🛡️';
}
.page_area.chat .chat_box.subscribe .inner_box {
  --bubble-bg: #1c0a16; --bubble-line: #ff5fa2; --nick: #ff8fc0; --deco: '♥'; --deco-color: #ff5fa2;
}

.page_area.chat .chat_area .chat_box:not(.image) .inner_box {
  margin: .75em .4em .35em .55em !important;
  padding: .45em .9em .5em !important;
  /* 주사선 + 연한 픽셀 별 + 검정 바탕 */
  background:
    repeating-linear-gradient(0deg, rgba(255, 255, 255, .035) 0 1px, transparent 1px 4px),
    url('__ASSET__/themes/retro-game/pixel-stars.svg') 0 0 / 3.2em repeat,
    var(--bubble-bg) !important;
  border: 0 !important;
  border-radius: 0 !important;
  /* 모서리가 한 칸씩 깎인 픽셀 테두리 + 아래 오른쪽 픽셀 그림자 */
  box-shadow:
    0 -3px 0 0 var(--bubble-line),
    0 3px 0 0 var(--bubble-line),
    -3px 0 0 0 var(--bubble-line),
    3px 0 0 0 var(--bubble-line),
    6px 6px 0 0 var(--bubble-shadow) !important;
  animation: hds-retro-in .32s steps(4, end) both;
  transform-origin: left bottom;
}
/* 오른쪽 아래 깜빡이는 ▼ (게임 대화창의 "다음" 표시) */
.page_area.chat .chat_area .chat_box:not(.image) .inner_box::before {
  content: '▼' !important;
  position: absolute !important;
  right: .3em;
  bottom: .05em;
  color: var(--bubble-line);
  font-size: .5em;
  line-height: 1;
  animation: hds-retro-blink 1s steps(1, end) infinite;
  pointer-events: none;
}
.page_area.chat .chat_area .chat_box:not(.image) p.name,
.page_area.chat .chat_area .chat_box:not(.image) p.name .nick {
  color: var(--nick) !important;
  text-shadow: 2px 2px 0 #000 !important;
}
.page_area.chat .chat_area .chat_box:not(.image) p.text {
  color: var(--text) !important;
  text-shadow: 1px 1px 0 #000 !important;
}

.page_area.chat .chat_area .chat_box:not(.image) .obj {
  top: -.8em !important;
  right: -.5em !important;
  animation: hds-retro-hop 1s steps(2, end) infinite;
}
.page_area.chat .chat_area .chat_box:not(.image) .obj::before {
  content: var(--deco);
  color: var(--deco-color);
  font-size: 1em;
  line-height: 1;
  text-shadow: 2px 2px 0 #000;
}

/* 카드도 픽셀 느낌: 리본을 각진 라벨로 */
#page_wrap .page_area.chat .chat_list .chat_box.image .inner_box::before {
  border: 2px solid #000;
  border-radius: 0;
  background: var(--dona-accent);
  box-shadow: 3px 3px 0 #000;
}
/* 카드 오른쪽 위 ★ / ♥ 는 이모지가 아니라 글자라 색을 직접 줌 */
#page_wrap .page_area.chat .chat_list .chat_box.image .donation_box::after {
  color: var(--dona-accent);
  text-shadow: 2px 2px 0 #000;
}

@keyframes hds-retro-in {
  0%   { opacity: 0; transform: scale(.6); }
  100% { opacity: 1; transform: scale(1); }
}
@keyframes hds-retro-blink {
  0%, 100% { opacity: 1; }
  50%      { opacity: 0; }
}
@keyframes hds-retro-hop {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-3px); }
}
`,yu=`/* ☁️ 구름 : 빛나는 하늘색 유리 말풍선 + 안쪽 아래 몽글 구름, 위에 흰 닉네임 알약,\r
   주변에 반짝이·구름·달 스티커(줄마다 배치가 바뀜), 아래로 매달린 장식 줄 */\r
.page_area.chat {\r
  /* 뒷배경·프레임 (옵션) : 해질녘 하늘 + 설계도 같은 옅은 격자, 바닥 구름, 반짝이가 천천히 내려옴 */\r
  --frame-bg:\r
    url('__ASSET__/themes/cloud/cloud-bank.svg') left bottom / auto 3.2em repeat-x,\r
    url('__ASSET__/themes/cloud/moon.svg') right .5em top .5em / 2.4em no-repeat,\r
    linear-gradient(rgba(255, 255, 255, .07) 1px, transparent 1px) 0 0 / 1.6em 1.6em,\r
    linear-gradient(90deg, rgba(255, 255, 255, .07) 1px, transparent 1px) 0 0 / 1.6em 1.6em,\r
    linear-gradient(180deg, rgba(24, 52, 120, .9) 0%, rgba(70, 120, 210, .86) 70%, rgba(170, 160, 240, .86) 100%);\r
  --frame-line: rgba(255, 255, 255, .85); --frame-shadow: 0 0 0 1px rgba(120, 190, 255, .6), 0 0 26px rgba(120, 190, 255, .6);\r
  --frame-fx: url('__ASSET__/themes/cloud/sparkles-fx.svg') 0 0 / 10em 10em repeat;\r
  --frame-fx-speed: 24s;\r
  /* 후원 카드 (빛나는 하늘색 유리) */\r
  --dona-bg: #4592f2; --dona-line: #ffffff; --dona-bw: 2.5px; --dona-radius: 1.1em;\r
  --dona-shadow: 0 0 0 3px rgba(120, 190, 255, .55), 0 0 22px rgba(140, 200, 255, .95); --dona-nick: #ffffff; --dona-text: #f2f8ff;\r
  --dona-accent: #ffffff; --dona-deco: '';\r
  /* 구독 카드 (빛나는 연보라 유리) */\r
  --sub-bg: #8270ee; --sub-line: #ffffff; --sub-shadow: 0 0 0 3px rgba(180, 165, 255, .55), 0 0 22px rgba(200, 185, 255, .95);\r
  --sub-accent: #ffffff; --sub-deco: '';\r
  --dona-hl: rgba(255, 255, 255, .22); --dona-ring: rgba(255, 255, 255, .18);\r
  --dona-shine: rgba(255, 255, 255, .35); --dona-num-outline: #3d86e8;\r
  --dona-label-text: #3d86e8;\r
  /* SOOP 별풍선·구독 이미지 대신 넣을 그림 (아이콘이 있으면 아이콘이 우선) */\r
  --dona-img: '🌈'; --sub-img: '🎈';\r
  /* 후원·구독 아이콘 그림 (SOOP 별풍선·구독 이미지, 치지직 치즈 아이콘 자리) : 하트 비 내리는 무지개 구름 / 열기구 */\r
  --dona-icon: url('__ASSET__/themes/cloud/icon-rain-cloud.svg');\r
  --sub-icon: url('__ASSET__/themes/cloud/icon-balloon.svg');\r
  /* 카드 위 리본 문구 */\r
  --dona-label: '☁ 후원 감사합니다 ☁'; --sub-label: '★ 구독 감사합니다 ★';\r
  /* 카드 이미지 층 : 반짝이·구름·달 스티커 + 바닥 구름 + 비스듬한 빛줄기 */\r
  --dona-pattern:\r
    url('__ASSET__/themes/cloud/sparkle.svg') left .5em top .5em / 1.5em no-repeat,\r
    url('__ASSET__/themes/cloud/moon.svg') right .7em top .6em / 1.2em no-repeat,\r
    url('__ASSET__/themes/cloud/puff.svg') right .6em bottom .5em / 1.9em auto no-repeat,\r
    url('__ASSET__/themes/cloud/cloud-bank.svg') left bottom / auto 1.5em repeat-x,\r
    repeating-linear-gradient(115deg, transparent 0 2.2em, rgba(255, 255, 255, .12) 2.2em 3.4em);\r
  --sub-pattern:\r
    url('__ASSET__/themes/cloud/moon.svg') left .5em top .5em / 1.5em no-repeat,\r
    url('__ASSET__/themes/cloud/sparkle.svg') right .7em top .6em / 1.1em no-repeat,\r
    url('__ASSET__/themes/cloud/puff.svg') right .6em bottom .5em / 1.9em auto no-repeat,\r
    url('__ASSET__/themes/cloud/cloud-bank.svg') left bottom / auto 1.5em repeat-x,\r
    repeating-linear-gradient(115deg, transparent 0 2.2em, rgba(255, 255, 255, .12) 2.2em 3.4em);\r
  /* 시청자 말풍선 (하늘색) */\r
  --g1: #8fd0ff;\r
  --g2: #3f8ff0;\r
  --glow: rgba(120, 190, 255, .85);\r
  --nick: #3a8ef0;\r
  --text: #ffffff;\r
  --charm: url('__ASSET__/themes/cloud/charm-star.svg');\r
}\r
.page_area.chat .chat_box.streamer .inner_box {\r
  --g1: #ffc2e0; --g2: #f06aa8; --glow: rgba(255, 150, 200, .85); --nick: #e8559a; --charm: url('__ASSET__/themes/cloud/charm-crown.svg');\r
}\r
.page_area.chat .chat_box.manager .inner_box {\r
  --g1: #a6f0e2; --g2: #2fb5a0; --glow: rgba(120, 230, 210, .85); --nick: #1f9e8a; --charm: url('__ASSET__/themes/cloud/charm-drop.svg');\r
}\r
.page_area.chat .chat_box.subscribe .inner_box {\r
  --g1: #d6ccff; --g2: #8b78f0; --glow: rgba(185, 170, 255, .85); --nick: #7a63ec; --charm: url('__ASSET__/themes/cloud/charm-heart.svg');\r
}\r
\r
/* 말풍선 : 빛나는 유리 */\r
.page_area.chat .chat_area .chat_box:not(.image) .inner_box {\r
  margin: 1.15em 1.1em .7em 1em !important;\r
  padding: .7em 1em .6em !important;\r
  min-width: 5.5em;\r
  isolation: isolate;\r
  background:\r
    linear-gradient(180deg, rgba(255, 255, 255, .45) 0%, rgba(255, 255, 255, 0) 45%),\r
    linear-gradient(180deg, var(--g1) 0%, var(--g2) 100%) !important;\r
  border: 2px solid #ffffff !important;\r
  border-radius: .95em !important;\r
  box-shadow:\r
    0 0 0 2px color-mix(in srgb, var(--g2) 45%, transparent),\r
    0 0 14px var(--glow),\r
    0 0 30px color-mix(in srgb, var(--glow) 55%, transparent),\r
    inset 0 0 10px rgba(255, 255, 255, .55) !important;\r
  animation: hds-cloud-in .55s cubic-bezier(.34, 1.56, .64, 1) both;\r
  transform-origin: left bottom;\r
}\r
/* 말풍선 안쪽 : 바닥 구름 + 비스듬한 빛줄기 (글자 아래) */\r
.page_area.chat .chat_area .chat_box:not(.image) .inner_box::before {\r
  content: '' !important;\r
  position: absolute !important;\r
  inset: 0;\r
  z-index: -1;\r
  border-radius: inherit;\r
  background:\r
    url('__ASSET__/themes/cloud/cloud-wave.svg') left bottom / 3.4em 1em repeat-x,\r
    linear-gradient(115deg, transparent 18%, rgba(255, 255, 255, .28) 18% 26%, transparent 26% 30%, rgba(255, 255, 255, .18) 30% 33%, transparent 33%);\r
  pointer-events: none;\r
}\r
/* 말풍선 둘레 스티커 (홀수 줄) */\r
.page_area.chat .chat_area .chat_box:not(.image) .inner_box::after {\r
  content: '';\r
  position: absolute;\r
  inset: -.95em -.9em -.7em -.85em;\r
  background:\r
    url('__ASSET__/themes/cloud/sparkle.svg') left top / 1.7em no-repeat,\r
    url('__ASSET__/themes/cloud/sparkle.svg') left .1em bottom .1em / .7em no-repeat,\r
    url('__ASSET__/themes/cloud/moon.svg') right .2em top .15em / 1em no-repeat,\r
    url('__ASSET__/themes/cloud/puff.svg') right bottom / 1.7em auto no-repeat;\r
  filter: drop-shadow(0 0 4px rgba(255, 255, 255, .8));\r
  animation: hds-cloud-float 3.2s ease-in-out infinite;\r
  pointer-events: none;\r
}\r
/* 짝수 줄은 배치를 바꿔서 단조롭지 않게 */\r
.page_area.chat .chat_area .chat_box.even_1:not(.image) .inner_box::after {\r
  background:\r
    url('__ASSET__/themes/cloud/moon.svg') left top / 1.5em no-repeat,\r
    url('__ASSET__/themes/cloud/puff.svg') left bottom / 1.4em auto no-repeat,\r
    url('__ASSET__/themes/cloud/sparkle.svg') right top / .8em no-repeat,\r
    url('__ASSET__/themes/cloud/sparkle.svg') right bottom / 1.3em no-repeat;\r
  animation-delay: -1.6s;\r
}\r
/* 닉네임 : 말풍선 위에 걸친 흰 알약 */\r
.page_area.chat .chat_area .chat_box:not(.image) p.name {\r
  position: absolute !important;\r
  top: -.95em;\r
  left: 1.2em;\r
  margin: 0 !important;\r
  padding: .22em .8em .24em !important;\r
  background: linear-gradient(180deg, #ffffff 0%, #eef6ff 100%);\r
  border: 1.5px solid color-mix(in srgb, var(--g1) 70%, #fff);\r
  border-radius: 99px;\r
  box-shadow: 0 0 8px var(--glow), 0 2px 0 color-mix(in srgb, var(--g2) 35%, transparent);\r
  font-size: .68em !important;\r
  line-height: 1.2;\r
}\r
.page_area.chat .chat_area .chat_box:not(.image) p.name .nick {\r
  color: var(--nick) !important;\r
  font-weight: 800 !important;\r
}\r
.page_area.chat .chat_area .chat_box:not(.image) p.text {\r
  color: var(--text) !important;\r
  font-weight: 700;\r
  text-shadow: 0 1px 2px color-mix(in srgb, var(--g2) 80%, #000) !important;\r
}\r
/* 아래로 매달린 장식 줄 (역할마다 별·왕관·물방울·하트) */\r
.page_area.chat .chat_area .chat_box:not(.image) .obj {\r
  top: calc(100% - .1em) !important;\r
  left: 1.6em !important;\r
  transform-origin: top center;\r
  animation: hds-cloud-swing 2.6s ease-in-out infinite;\r
}\r
.page_area.chat .chat_area .chat_box:not(.image) .obj::before {\r
  content: '';\r
  display: block;\r
  width: .75em;\r
  height: 1.4em;\r
  background: var(--charm) center top / contain no-repeat;\r
  filter: drop-shadow(0 0 3px rgba(255, 255, 255, .9));\r
}\r
/* 일반 시청자는 짝수 줄에만 장식 줄 (너무 빽빽하지 않게) */\r
.page_area.chat .chat_area .chat_box.chat.even_1:not(.streamer):not(.manager):not(.subscribe) .obj { display: none !important; }\r
\r
/* 카드 리본 : 흰 알약 + 하늘빛 글자 */\r
#page_wrap .page_area.chat .chat_list .chat_box.image .inner_box::before {\r
  border: 1.5px solid #cfe6ff;\r
  background: linear-gradient(180deg, #ffffff 0%, #eaf4ff 100%);\r
  box-shadow: 0 0 10px rgba(140, 200, 255, .9), 0 2px 0 rgba(60, 130, 230, .35);\r
}\r
#page_wrap .page_area.chat .chat_list .chat_box.image.subscribe .inner_box::before { color: #7a63ec; }\r
/* 카드 안 글자는 흰색 + 파란 그림자 */\r
#page_wrap .page_area.chat .chat_list .chat_box.image .donation_box {\r
  text-shadow: 0 1px 0 rgba(20, 60, 150, .45), 0 0 6px rgba(20, 60, 150, .45);\r
}\r
\r
/* 아이콘을 크게 + 진한 하늘색 그림자로 또렷하게 */\r
#page_wrap .page_area.chat .chat_list .chat_box.image.afreeca .img_box,\r
#page_wrap .page_area.chat .chat_list .chat_box.image.afreeca .img_box .img {\r
  width: 4.6em !important;\r
  height: 4.6em !important;\r
}\r
#page_wrap .page_area.chat .chat_list .chat_box.image.afreeca .img_box {\r
  filter: drop-shadow(0 2px 3px rgba(25, 60, 150, .5)) drop-shadow(0 0 8px rgba(255, 255, 255, .7));\r
}\r
#page_wrap .page_area.chat .chat_list .chat_box.image .icon_chzzk {\r
  width: 1.5em !important;\r
  height: 1.5em !important;\r
  filter: drop-shadow(0 1px 2px rgba(25, 60, 150, .55));\r
}\r
\r
@keyframes hds-cloud-in {\r
  0%   { opacity: 0; transform: translateY(10px) scale(.85); }\r
  100% { opacity: 1; transform: translateY(0) scale(1); }\r
}\r
@keyframes hds-cloud-float {\r
  0%, 100% { transform: translateY(0); }\r
  50%      { transform: translateY(-3px); }\r
}\r
@keyframes hds-cloud-swing {\r
  0%, 100% { transform: rotate(-8deg); }\r
  50%      { transform: rotate(8deg); }\r
}\r
`,_u=`/* 📒 다이어리 : 다꾸 감성. 모눈 메모지 말풍선 + 마스킹 테이프, 접힌 귀퉁이, 겹친 종이,\r
   역할 스티커, 형광펜 닉네임. 후원은 구멍 뚫린 줄 노트 + 빨간 펜 동그라미 + 고무도장 */\r
.page_area.chat {\r
  /* 뒷배경·프레임 (옵션) : 크라프트 종이 + 점 모눈, 네 귀퉁이 테이프, 볼펜 낙서가 천천히 흐름 */\r
  --frame-bg:\r
    url('__ASSET__/themes/diary/washi-mint.svg') left -.6em top .5em / 4.5em 1.1em no-repeat,\r
    url('__ASSET__/themes/diary/washi-pink.svg') right -.6em bottom .6em / 4.5em 1.1em no-repeat,\r
    radial-gradient(circle, rgba(120, 90, 50, .22) 1px, transparent 1.4px) 0 0 / 1.2em 1.2em,\r
    linear-gradient(180deg, rgba(226, 204, 166, .94) 0%, rgba(214, 188, 146, .94) 100%);\r
  --frame-line: #fffaf0; --frame-shadow: 0 0 0 1px #c4a77a, 0 12px 30px rgba(60, 40, 20, .35);\r
  --frame-fx: url('__ASSET__/themes/diary/doodles-fx.svg') 0 0 / 10em 10em repeat;\r
  --frame-fx-speed: 34s;\r
  /* 후원 카드 (줄 노트 한 장) */\r
  --dona-bg: #fffdf6; --dona-line: #e6d6b4; --dona-bw: 1px; --dona-radius: .25em;\r
  --dona-shadow: 5px 5px 0 -1px #f3e7cc, 5px 5px 0 0 #d8c39a, 0 10px 20px rgba(60, 40, 20, .28); --dona-nick: #3f7f6d; --dona-text: #4a3a2a;\r
  --dona-accent: #e5484d; --dona-deco: '';\r
  /* 구독 카드 (분홍 모눈 메모지) */\r
  --sub-bg: #fff4f6; --sub-line: #f0c7d2; --sub-shadow: 5px 5px 0 -1px #ffe3ea, 5px 5px 0 0 #e7a3b6, 0 10px 20px rgba(60, 40, 20, .28);\r
  --sub-accent: #e2577f; --sub-deco: '';\r
  --dona-hl: rgba(255, 255, 255, 0); --dona-ring: rgba(255, 255, 255, 0);\r
  --dona-shine: rgba(255, 255, 255, .5);\r
  --dona-label-text: #4a3a2a;\r
  /* SOOP 별풍선·구독 이미지 대신 넣을 그림 (아이콘이 있으면 아이콘이 우선) */\r
  --dona-img: '📒'; --sub-img: '💌';\r
  /* 후원·구독 아이콘 그림 (SOOP 별풍선·구독 이미지, 치지직 치즈 아이콘 자리) */\r
  --dona-icon: url('__ASSET__/themes/diary/icon-diary.svg');\r
  --sub-icon: url('__ASSET__/themes/diary/icon-letter.svg');\r
  /* 카드 위 리본 문구 (마스킹 테이프 위에 적힘) */\r
  --dona-label: '오늘의 후원 ♡'; --sub-label: '오늘의 구독 ♡';\r
  /* 줄 노트 : 왼쪽 펀치 구멍 + 빨간 여백선 + 파란 줄, 오른쪽 아래 고무도장 */\r
  --dona-pattern:\r
    url('__ASSET__/themes/diary/stamp.svg') right .5em bottom .4em / 2.6em no-repeat,\r
    radial-gradient(circle at .75em 50%, #d9c7a2 .26em, transparent .3em) 0 .4em / 1.5em 1.5em repeat-y,\r
    linear-gradient(90deg, transparent 1.55em, rgba(229, 72, 77, .45) 1.55em 1.65em, transparent 1.65em),\r
    repeating-linear-gradient(180deg, transparent 0 1.42em, rgba(120, 170, 220, .35) 1.42em 1.5em);\r
  /* 분홍 모눈 + 오른쪽 아래 하트 스티커 */\r
  --sub-pattern:\r
    url('__ASSET__/themes/diary/sticker-heart.svg') right .6em bottom .5em / 2em no-repeat,\r
    url('__ASSET__/themes/diary/sticker-star.svg') left .6em bottom .5em / 1.5em no-repeat,\r
    url('__ASSET__/themes/diary/grid-pink.svg') 0 0 / 1em repeat;\r
  /* 시청자 메모지 */\r
  --paper: #fffdf6;\r
  --paper-back: #f3e7cc;\r
  --paper-edge: #d8c39a;\r
  --nick: #3f7f6d;\r
  --marker: rgba(127, 203, 181, .5);\r
  --text: #4a3a2a;\r
  --tape: url('__ASSET__/themes/diary/washi-mint.svg');\r
  --sticker: url('__ASSET__/themes/diary/sticker-star.svg');\r
}\r
.page_area.chat .chat_box.streamer .inner_box {\r
  --paper: #fff6f8; --paper-back: #ffe3ea; --paper-edge: #e7a3b6; --nick: #c0466a; --marker: rgba(255, 159, 191, .5);\r
  --tape: url('__ASSET__/themes/diary/washi-pink.svg'); --sticker: url('__ASSET__/themes/diary/sticker-bow.svg');\r
}\r
.page_area.chat .chat_box.manager .inner_box {\r
  --paper: #f7fbff; --paper-back: #e1ecfa; --paper-edge: #a9c8ef; --nick: #3a6db8; --marker: rgba(169, 200, 239, .6);\r
  --tape: url('__ASSET__/themes/diary/washi-blue.svg'); --sticker: url('__ASSET__/themes/diary/sticker-pin.svg');\r
}\r
.page_area.chat .chat_box.subscribe .inner_box {\r
  --paper: #fffbee; --paper-back: #fbefc4; --paper-edge: #e5c56a; --nick: #a8791a; --marker: rgba(248, 220, 134, .7);\r
  --tape: url('__ASSET__/themes/diary/washi-yellow.svg'); --sticker: url('__ASSET__/themes/diary/sticker-heart.svg');\r
}\r
\r
/* 말풍선 : 모눈 메모지 (뒤에 한 장 더 겹침), 줄마다 살짝 기울어짐 */\r
.page_area.chat .chat_area .chat_box:not(.image) .inner_box {\r
  margin: .75em 1em .45em .5em !important;\r
  padding: .55em 1.5em .55em .9em !important;\r
  isolation: isolate;\r
  background:\r
    url('__ASSET__/themes/diary/fold.svg') right bottom / .9em no-repeat,\r
    url('__ASSET__/themes/diary/grid-paper.svg') 0 0 / .9em repeat,\r
    var(--paper) !important;\r
  border: 0 !important;\r
  border-radius: .15em !important;\r
  box-shadow:\r
    4px 4px 0 -1px var(--paper-back),\r
    4px 4px 0 0 var(--paper-edge),\r
    0 0 0 1px color-mix(in srgb, var(--paper-edge) 60%, transparent),\r
    0 6px 12px rgba(40, 25, 10, .28) !important;\r
  transform: rotate(-.8deg);\r
  animation: hds-diary-in .5s cubic-bezier(.34, 1.56, .64, 1) both;\r
  transform-origin: left top;\r
}\r
.page_area.chat .chat_area .chat_box.even_1:not(.image) .inner_box {\r
  transform: rotate(.7deg);\r
  animation-name: hds-diary-in-r;\r
}\r
/* 위쪽 마스킹 테이프 (왼쪽 위에 비스듬히) */\r
.page_area.chat .chat_area .chat_box:not(.image) .inner_box::before {\r
  content: '' !important;\r
  position: absolute !important;\r
  top: -.5em;\r
  left: -.55em;\r
  width: 2.8em;\r
  height: .8em;\r
  background: var(--tape) center / 100% 100% no-repeat;\r
  transform: rotate(-24deg);\r
  pointer-events: none;\r
}\r
.page_area.chat .chat_area .chat_box.even_1:not(.image) .inner_box::before {\r
  left: auto;\r
  right: 1.6em;\r
  top: -.45em;\r
  transform: rotate(6deg);\r
}\r
/* 닉네임 : 형광펜 밑줄 */\r
.page_area.chat .chat_area .chat_box:not(.image) p.name .nick {\r
  color: var(--nick) !important;\r
  background: linear-gradient(transparent 55%, var(--marker) 55%, var(--marker) 92%, transparent 92%);\r
  padding: 0 .15em;\r
}\r
.page_area.chat .chat_area .chat_box:not(.image) p.text { color: var(--text) !important; }\r
/* 역할 스티커 (오른쪽 위) */\r
.page_area.chat .chat_area .chat_box:not(.image) .obj {\r
  top: -.65em !important;\r
  right: -.75em !important;\r
  animation: hds-diary-wiggle 3s ease-in-out infinite;\r
}\r
.page_area.chat .chat_area .chat_box:not(.image) .obj::before {\r
  content: '';\r
  display: block;\r
  width: 1.35em;\r
  height: 1.35em;\r
  background: var(--sticker) center / contain no-repeat;\r
  filter: drop-shadow(0 1px 1px rgba(40, 25, 10, .35));\r
}\r
/* 일반 시청자는 짝수 줄에만 별 스티커 */\r
.page_area.chat .chat_area .chat_box.chat.even_1:not(.streamer):not(.manager):not(.subscribe) .obj { display: none !important; }\r
\r
/* ---------- 후원·구독 카드 ---------- */\r
/* 리본 → 비스듬히 붙인 마스킹 테이프 */\r
#page_wrap .page_area.chat .chat_list .chat_box.image .inner_box::before {\r
  padding: .38em 1.6em .4em;\r
  background: url('__ASSET__/themes/diary/washi-mint.svg') center / 100% 100% no-repeat;\r
  border: 0;\r
  border-radius: 0;\r
  box-shadow: none;\r
  transform: translate(-50%, -50%) rotate(-3deg);\r
  font-weight: 700;\r
  letter-spacing: .02em;\r
  filter: drop-shadow(0 1px 1px rgba(40, 25, 10, .25));\r
}\r
#page_wrap .page_area.chat .chat_list .chat_box.image.subscribe .inner_box::before,\r
#page_wrap .page_area.chat .chat_list .chat_box.image.FOLLOW_ITEM .inner_box::before,\r
#page_wrap .page_area.chat .chat_list .chat_box.image.FOLLOW_ITEM_EFFECT .inner_box::before {\r
  background-image: url('__ASSET__/themes/diary/washi-pink.svg');\r
  transform: translate(-50%, -50%) rotate(2.5deg);\r
}\r
/* 카드 왼쪽 위 반짝이 대신 노란 별 스티커 */\r
#page_wrap .page_area.chat .chat_list .chat_box.image .inner_box::after {\r
  content: '';\r
  top: -.75em;\r
  left: .5em;\r
  width: 1.7em;\r
  height: 1.7em;\r
  animation: hds-diary-wiggle 3s ease-in-out infinite;\r
  background: url('__ASSET__/themes/diary/sticker-star.svg') center / contain no-repeat;\r
  text-shadow: none;\r
  filter: drop-shadow(0 1px 1px rgba(40, 25, 10, .35));\r
}\r
#page_wrap .page_area.chat .chat_list .chat_box.image.subscribe .inner_box::after,\r
#page_wrap .page_area.chat .chat_list .chat_box.image.FOLLOW_ITEM .inner_box::after,\r
#page_wrap .page_area.chat .chat_list .chat_box.image.FOLLOW_ITEM_EFFECT .inner_box::after {\r
  background-image: url('__ASSET__/themes/diary/sticker-bow.svg');\r
}\r
/* 줄 노트라 위아래 여유를 줄에 맞추고, 왼쪽 펀치 구멍만큼 비움 */\r
#page_wrap .page_area.chat .chat_list .chat_box.image .donation_box {\r
  padding-left: 2.1em !important;\r
}\r
#page_wrap .page_area.chat .chat_list .chat_box.image.subscribe .donation_box {\r
  padding-left: 1em !important;\r
}\r
/* 금액·개수 : 빨간 펜으로 동그라미 */\r
#page_wrap .page_area.chat .chat_list .chat_box.image .text_box .val b,\r
#page_wrap .page_area.chat .chat_list .chat_box.image .msg_box .val {\r
  display: inline-block;\r
  padding: .05em .45em .1em;\r
  background: url('__ASSET__/themes/diary/circle-doodle.svg') center / 100% 100% no-repeat;\r
}\r
\r
@keyframes hds-diary-in {\r
  0%   { opacity: 0; transform: translateY(-10px) rotate(-6deg) scale(.92); }\r
  100% { opacity: 1; transform: translateY(0) rotate(-.8deg) scale(1); }\r
}\r
@keyframes hds-diary-in-r {\r
  0%   { opacity: 0; transform: translateY(-10px) rotate(6deg) scale(.92); }\r
  100% { opacity: 1; transform: translateY(0) rotate(.7deg) scale(1); }\r
}\r
@keyframes hds-diary-wiggle {\r
  0%, 100% { transform: rotate(-8deg); }\r
  50%      { transform: rotate(8deg); }\r
}\r
`,vu=`/* 📈 주식 : 증권사 매매 화면. 어두운 시세 카드 말풍선에 상승(빨강)·하락(파랑) 등락률 칩, 작은 캔들 차트.
   우리나라 증시 표기대로 오르면 빨강, 내리면 파랑. */
.page_area.chat {
  /* 뒷배경·프레임 (옵션) : 어두운 차트 화면 + 바닥 캔들 차트, 등락 삼각형이 천천히 흐름 */
  --frame-bg:
    url('__ASSET__/themes/stock/frame-chart.svg') left bottom / auto 5em repeat-x,
    url('__ASSET__/themes/stock/grid.svg') 0 0 / 1.5em repeat,
    linear-gradient(180deg, rgba(10, 14, 24, .93) 0%, rgba(17, 24, 40, .9) 100%);
  --frame-line: #2b3650; --frame-shadow: 0 0 0 1px rgba(255, 75, 92, .25), 0 10px 30px rgba(0, 0, 0, .5);
  --frame-fx:
    url('__ASSET__/themes/stock/ticker-near.svg') 0 0 / 10em 10em repeat,
    url('__ASSET__/themes/stock/ticker-far.svg') 0 0 / 6em 6em repeat;
  --frame-fx-speed: 30s;
  /* 후원 카드 : 체결 알림 (빨간 상승) */
  --dona-bg: #151c2c; --dona-line: #ff4b5c; --dona-bw: 2px; --dona-radius: .7em;
  --dona-shadow: 0 0 0 1px rgba(255, 75, 92, .35), 0 4px 0 #8c1f2a; --dona-nick: #c9d3e6; --dona-text: #f2f5fb;
  --dona-accent: #ff4b5c; --dona-deco: '📈';
  /* 구독 카드 : 장기 보유 (금색 배당) */
  --sub-bg: #1b1a14; --sub-line: #ffc94d; --sub-shadow: 0 0 0 1px rgba(255, 201, 77, .35), 0 4px 0 #8a6416;
  --sub-accent: #ffc94d; --sub-deco: '💰';
  /* 어두운 카드용 공통 효과 색 */
  --dona-hl: rgba(255, 255, 255, .07); --dona-ring: rgba(255, 255, 255, .05);
  --dona-shine: rgba(255, 255, 255, .14); --dona-num-outline: #0a0e18;
  --dona-label-text: #ffffff;
  /* SOOP 별풍선·구독 이미지 / 치지직 치즈 아이콘 자리 */
  --dona-img: '📈'; --sub-img: '💰';
  --dona-icon: url('__ASSET__/themes/stock/icon-chart.svg');
  --sub-icon: url('__ASSET__/themes/stock/icon-coin.svg');
  /* 카드 위 리본 문구 */
  --dona-label: '▲ 후원 체결 ▲'; --sub-label: '◆ 장기 보유 감사합니다 ◆';
  /* 카드 이미지 층 */
  --dona-pattern:
    url('__ASSET__/themes/stock/candles-card.svg') right .5em bottom .4em / 5em auto no-repeat,
    url('__ASSET__/themes/stock/grid.svg') 0 0 / 1.2em repeat;
  --sub-pattern:
    url('__ASSET__/themes/stock/line-card.svg') left bottom / 100% 2.2em no-repeat,
    url('__ASSET__/themes/stock/grid.svg') 0 0 / 1.2em repeat;
  /* 시청자 말풍선 : 등락에 따라 색이 바뀜 (아래 color_N) */
  --trend: #ff4b5c;
  --chip: '▲ 2.41%';
  --spark: url('__ASSET__/themes/stock/spark-up.svg');
  --arrow: url('__ASSET__/themes/stock/arrow-up.svg');
  --nick: #c9d3e6;
  --text: #f2f5fb;
}

/* 시청자 등락 : 위플랩이 채팅마다 color_0 ~ color_8 을 차례로 붙이므로 칩이 돌아가며 바뀜 */
.page_area.chat .chat_box.color_1 .inner_box, .page_area.chat .chat_box.color_3 .inner_box,
.page_area.chat .chat_box.color_5 .inner_box, .page_area.chat .chat_box.color_7 .inner_box {
  --trend: #3e8dff;
  --spark: url('__ASSET__/themes/stock/spark-down.svg');
  --arrow: url('__ASSET__/themes/stock/arrow-down.svg');
}
.page_area.chat .chat_box.color_0 .inner_box { --chip: '▲ 2.41%'; }
.page_area.chat .chat_box.color_1 .inner_box { --chip: '▼ 1.07%'; }
.page_area.chat .chat_box.color_2 .inner_box { --chip: '▲ 12.80%'; }
.page_area.chat .chat_box.color_3 .inner_box { --chip: '▼ 3.55%'; }
.page_area.chat .chat_box.color_4 .inner_box { --chip: '▲ 0.62%'; }
.page_area.chat .chat_box.color_5 .inner_box { --chip: '▼ 0.38%'; }
.page_area.chat .chat_box.color_6 .inner_box { --chip: '▲ 상한가'; }
.page_area.chat .chat_box.color_7 .inner_box { --chip: '▼ 5.12%'; }
.page_area.chat .chat_box.color_8 .inner_box { --chip: '▲ 7.77%'; }

/* 등급별 (뒤에 있어서 위 등락보다 우선) */
.page_area.chat .chat_box.streamer .inner_box {
  --trend: #ffc94d; --chip: '👑 대장주'; --nick: #ffe08f; --spark: url('__ASSET__/themes/stock/spark-up.svg'); --arrow: url('__ASSET__/themes/stock/icon-coin.svg');
}
.page_area.chat .chat_box.manager .inner_box {
  --trend: #2ed3b7; --chip: '🛡️ 운영'; --nick: #8ff0df; --spark: url('__ASSET__/themes/stock/spark-up.svg'); --arrow: url('__ASSET__/themes/stock/arrow-up.svg');
}
.page_area.chat .chat_box.subscribe .inner_box {
  --trend: #a78bfa; --chip: '💎 우량주'; --nick: #d4c6ff; --spark: url('__ASSET__/themes/stock/spark-up.svg'); --arrow: url('__ASSET__/themes/stock/arrow-up.svg');
}

/* 말풍선 : 어두운 시세 카드, 왼쪽에 등락 색 막대, 오른쪽 아래 작은 캔들 */
.page_area.chat .chat_area .chat_box:not(.image) .inner_box {
  margin: .85em 0 .2em .5em !important;
  padding: .5em 1em .55em .95em !important;
  min-width: 7em;
  background:
    var(--spark) right .55em bottom .4em / 2.6em auto no-repeat,
    url('__ASSET__/themes/stock/grid.svg') 0 0 / 1.2em repeat,
    linear-gradient(180deg, #1a2236 0%, #111827 100%) !important;
  border: 1px solid #2b3650 !important;
  border-left: .3em solid var(--trend) !important;
  border-radius: .55em !important;
  box-shadow:
    0 0 0 1px rgba(0, 0, 0, .35),
    0 3px 0 #070a12,
    0 8px 18px rgba(0, 0, 0, .35),
    inset 0 1px 0 rgba(255, 255, 255, .06) !important;
  animation: hds-stock-in .4s cubic-bezier(.22, 1, .36, 1) both;
  transform-origin: left center;
}
/* 등락률 칩 : 말풍선 위 테두리 오른쪽에 걸침, 들어올 때 한 번 깜빡 (시세 갱신처럼) */
.page_area.chat .chat_area .chat_box:not(.image) .inner_box::after {
  content: var(--chip);
  position: absolute;
  top: -.85em;
  right: .7em;
  padding: .18em .55em .16em;
  background: var(--trend);
  border: 1.5px solid #0b0f1a;
  border-radius: .4em;
  color: #ffffff;
  font-size: .6em;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: .02em;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  box-shadow: 0 2px 0 rgba(0, 0, 0, .4);
  animation: hds-stock-tick .9s ease-out .15s both;
  pointer-events: none;
}
.page_area.chat .chat_area .chat_box:not(.image) p.name,
.page_area.chat .chat_area .chat_box:not(.image) p.name .nick { color: var(--nick) !important; }
.page_area.chat .chat_area .chat_box:not(.image) p.name .nick { font-weight: 700 !important; letter-spacing: .01em; }
.page_area.chat .chat_area .chat_box:not(.image) p.text {
  color: var(--text) !important;
  font-weight: 500;
  padding-right: 2.4em !important; /* 오른쪽 아래 캔들과 겹치지 않게 */
}

/* 장식 : 왼쪽 위 등락 화살표 동그라미 (스트리머는 금화) */
.page_area.chat .chat_area .chat_box:not(.image) .obj {
  top: -.6em !important;
  left: -.6em !important;
  animation: hds-stock-bob 2.4s ease-in-out infinite;
}
.page_area.chat .chat_area .chat_box:not(.image) .obj::before {
  content: '';
  display: block;
  width: 1.15em;
  height: 1.15em;
  background: var(--arrow) center / contain no-repeat;
  filter: drop-shadow(0 2px 0 rgba(0, 0, 0, .45));
}

/* 후원 카드 숫자 : 체결가처럼 고정폭 숫자 */
#page_wrap .page_area.chat .chat_list .chat_box.image .val b,
#page_wrap .page_area.chat .chat_list .chat_box.image .msg_box .val { font-variant-numeric: tabular-nums; }

@keyframes hds-stock-in {
  0%   { opacity: 0; transform: translateX(-12px); }
  100% { opacity: 1; transform: translateX(0); }
}
@keyframes hds-stock-tick {
  0%   { opacity: 0; transform: translateY(4px) scale(.8); }
  35%  { opacity: 1; transform: translateY(0) scale(1.12); filter: brightness(1.6); }
  100% { opacity: 1; transform: translateY(0) scale(1); filter: brightness(1); }
}
@keyframes hds-stock-bob {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-3px); }
}
`,rf=[{id:"modern",name:"모던",emoji:"🔷",description:"흰 말풍선에 역할 색 세로 막대, 깔끔한 그림자",fontId:"suit",swatch:["#ffffff","#4f5bff","#8b5cf6"],css:hu},{id:"classic",name:"클래식",emoji:"🏛️",description:"차콜 말풍선에 황동 테두리, 핀스트라이프와 아르데코 모서리, 옥스블러드·남색 카드",fontId:"nanum-myeongjo",swatch:["#1b1f27","#c9a063","#3a1417"],css:du},{id:"midnight",name:"한밤",emoji:"🌙",description:"짙은 남색 유리 말풍선에 네온 빛, 별과 도시 야경",fontId:"pretendard",swatch:["#16183a","#b28cff","#5ee7ff"],css:xu},{id:"retro-game",name:"레트로 게임",emoji:"👾",description:"검정 픽셀 말풍선에 네온 초록 계단 테두리, 금화와 하트",fontId:"galmuri",swatch:["#0d0d16","#39ff88","#ff5fa2"],css:wu},{id:"cloud",name:"구름",emoji:"☁️",description:"빛나는 하늘색 유리 말풍선에 닉네임 알약, 반짝이·구름·달 스티커와 매달린 장식",fontId:"gmarket-sans",swatch:["#8fd0ff","#3f8ff0","#ffffff"],css:yu},{id:"diary",name:"다이어리",emoji:"📒",description:"모눈 메모지 말풍선에 마스킹 테이프와 스티커, 줄 노트 후원 카드에 빨간 펜 동그라미",fontId:"yeon-sung",swatch:["#fffdf6","#7fcbb5","#ff9fbf"],css:_u},{id:"stock",name:"주식",emoji:"📈",description:"어두운 시세 카드 말풍선에 상승(빨강)·하락(파랑) 등락률 칩과 캔들 차트, 체결 알림 후원 카드",fontId:"spoqa",swatch:["#111827","#ff4b5c","#3e8dff"],css:vu},{id:"christmas",name:"크리스마스",emoji:"🎄",description:"겨울 · 눈송이와 반짝이 전구",fontId:"jua",swatch:["#fffaf2","#2f7a4a","#d6343f"],css:uu},{id:"cherry-blossom",name:"벚꽃",emoji:"🌸",description:"봄 · 흩날리는 꽃잎",fontId:"binggrae",swatch:["#fff6fa","#ffd3e2","#ec6f9c"],css:gu},{id:"winter",name:"겨울",emoji:"❄️",description:"겨울 · 니트와 고드름, 간식(붕어빵·호떡·오뎅) 포인트",fontId:"cafe24-ssurround",swatch:["#fbfdff","#8fbfe3","#d9534a"],css:mu},{id:"halloween",name:"할로윈",emoji:"🎃",description:"가을 · 호박과 박쥐",fontId:"maplestory",swatch:["#2b1d3d","#f07a1a","#9b5de5"],css:pu}],bu=e=>rf.find(t=>t.id===e)??rf[0],X=e=>`https://fonts.googleapis.com/css2?family=${e}&display=swap`,ku="https://cdn.jsdelivr.net/gh/projectnoonnu",xe=(e,t)=>`@font-face {
  font-family: '${e}';
  src: url('${ku}/${t}') format('woff');
  font-weight: normal;
  font-style: normal;
  font-display: swap;
}`,Ji="글자가 작게 그려지는 폰트라 크기를 키워 쓰세요.",lf=[{id:"freesentation",name:"프리젠테이션 (위플랩 기본)",group:"깔끔한 고딕",family:"'Freesentation', sans-serif",license:"OFL",previewUrl:"https://cdn.jsdelivr.net/gh/fonts-archive/Freesentation/Freesentation.css",note:"위플랩에 원래 들어 있는 폰트라 CSS에 따로 불러오지 않아요."},{id:"pretendard",name:"프리텐다드",group:"깔끔한 고딕",family:"'Pretendard', sans-serif",license:"OFL",importUrl:"https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"},{id:"suit",name:"수트 (SUIT)",group:"깔끔한 고딕",family:"'SUIT', sans-serif",license:"OFL",importUrl:"https://cdn.jsdelivr.net/gh/sun-typeface/SUIT@2/fonts/static/woff2/SUIT.css"},{id:"spoqa",name:"스포카 한 산스 Neo",group:"깔끔한 고딕",family:"'Spoqa Han Sans Neo', sans-serif",license:"OFL",importUrl:"https://spoqa.github.io/spoqa-han-sans/css/SpoqaHanSansNeo.css"},{id:"noto-sans-kr",name:"본고딕 (Noto Sans KR)",group:"깔끔한 고딕",family:"'Noto Sans KR', sans-serif",license:"OFL",importUrl:X("Noto+Sans+KR:wght@400;700")},{id:"nanum-gothic",name:"나눔고딕",group:"깔끔한 고딕",family:"'Nanum Gothic', sans-serif",license:"OFL",importUrl:X("Nanum+Gothic")},{id:"gowun-dodum",name:"고운돋움",group:"깔끔한 고딕",family:"'Gowun Dodum', sans-serif",license:"OFL",importUrl:X("Gowun+Dodum")},{id:"nexon-lv1",name:"넥슨 Lv1 고딕",group:"깔끔한 고딕",family:"'NexonLv1Gothic', sans-serif",license:"무료(상업 가능)",fontFace:xe("NexonLv1Gothic","noonfonts_20-04@2.1/NEXON%20Lv1%20Gothic%20OTF.woff")},{id:"s-core-dream",name:"에스코어드림",group:"깔끔한 고딕",family:"'S-CoreDream', sans-serif",license:"OFL",fontFace:xe("S-CoreDream","noonfonts_six@1.2/S-CoreDream-5Medium.woff")},{id:"gmarket-sans",name:"G마켓 산스",group:"깔끔한 고딕",family:"'GmarketSans', sans-serif",license:"무료(상업 가능)",fontFace:xe("GmarketSans","noonfonts_2001@1.1/GmarketSansMedium.woff")},{id:"jua",name:"배민 주아",group:"둥글고 귀여운",family:"'Jua', sans-serif",license:"OFL",importUrl:X("Jua")},{id:"nanum-square-round",name:"나눔스퀘어라운드",group:"둥글고 귀여운",family:"'NanumSquareRound', sans-serif",license:"OFL",fontFace:xe("NanumSquareRound","noonfonts_two@1.0/NanumSquareRound.woff")},{id:"cafe24-ssurround",name:"카페24 써라운드",group:"둥글고 귀여운",family:"'Cafe24Ssurround', sans-serif",license:"무료(상업 가능)",fontFace:xe("Cafe24Ssurround","noonfonts_2105_2@1.0/Cafe24Ssurround.woff")},{id:"maplestory",name:"메이플스토리",group:"둥글고 귀여운",family:"'Maplestory', sans-serif",license:"무료(상업 가능)",fontFace:xe("Maplestory","noonfonts_20-04@2.1/MaplestoryOTFBold.woff")},{id:"one-mobile-pop",name:"ONE 모바일 POP",group:"둥글고 귀여운",family:"'ONE-Mobile-POP', sans-serif",license:"무료(상업 가능)",fontFace:xe("ONE-Mobile-POP","noonfonts_2105_2@1.0/ONE-Mobile-POP.woff")},{id:"tmon-monsori",name:"티몬 몬소리",group:"둥글고 귀여운",family:"'TmonMonsori', sans-serif",license:"무료(상업 가능)",fontFace:xe("TmonMonsori","noonfonts_two@1.0/TmonMonsori.woff")},{id:"binggrae",name:"빙그레체 Bold",group:"둥글고 귀여운",family:"'Binggrae-Bold', sans-serif",license:"무료(상업 가능)",fontFace:xe("Binggrae-Bold","noonfonts_one@1.0/Binggrae-Bold.woff")},{id:"sunflower",name:"해바라기",group:"둥글고 귀여운",family:"'Sunflower', sans-serif",license:"OFL",importUrl:X("Sunflower:wght@500")},{id:"dongle",name:"동글",group:"둥글고 귀여운",family:"'Dongle', sans-serif",license:"OFL",importUrl:X("Dongle"),note:Ji},{id:"do-hyeon",name:"배민 도현",group:"굵은 제목체",family:"'Do Hyeon', sans-serif",license:"OFL",importUrl:X("Do+Hyeon")},{id:"black-han-sans",name:"검은고딕",group:"굵은 제목체",family:"'Black Han Sans', sans-serif",license:"OFL",importUrl:X("Black+Han+Sans")},{id:"jalnan",name:"여기어때 잘난체",group:"굵은 제목체",family:"'Jalnan', sans-serif",license:"무료(상업 가능)",fontFace:xe("Jalnan","noonfonts_four@1.2/JalnanOTF00.woff")},{id:"sb-aggro",name:"SB 어그로",group:"굵은 제목체",family:"'SBAggro', sans-serif",license:"무료(상업 가능)",fontFace:xe("SBAggro","noonfonts_2108@1.1/SBAggroB.woff")},{id:"gaegu",name:"개구",group:"손글씨",family:"'Gaegu', cursive",license:"OFL",importUrl:X("Gaegu")},{id:"gamja-flower",name:"감자꽃",group:"손글씨",family:"'Gamja Flower', cursive",license:"OFL",importUrl:X("Gamja+Flower")},{id:"hi-melody",name:"하이멜로디",group:"손글씨",family:"'Hi Melody', cursive",license:"OFL",importUrl:X("Hi+Melody")},{id:"poor-story",name:"서툰이야기",group:"손글씨",family:"'Poor Story', cursive",license:"OFL",importUrl:X("Poor+Story")},{id:"single-day",name:"싱글데이",group:"손글씨",family:"'Single Day', cursive",license:"OFL",importUrl:X("Single+Day")},{id:"yeon-sung",name:"배민 연성",group:"손글씨",family:"'Yeon Sung', cursive",license:"OFL",importUrl:X("Yeon+Sung")},{id:"kirang-haerang",name:"배민 기랑해랑",group:"손글씨",family:"'BMKIRANGHAERANG', cursive",license:"무료(상업 가능)",fontFace:xe("BMKIRANGHAERANG","noonfonts_one@1.0/BMKIRANGHAERANG.woff")},{id:"cute-font",name:"귀여운폰트",group:"손글씨",family:"'Cute Font', cursive",license:"OFL",importUrl:X("Cute+Font"),note:Ji},{id:"nanum-pen",name:"나눔손글씨 펜",group:"손글씨",family:"'Nanum Pen Script', cursive",license:"OFL",importUrl:X("Nanum+Pen+Script"),note:Ji},{id:"gowun-batang",name:"고운바탕",group:"명조",family:"'Gowun Batang', serif",license:"OFL",importUrl:X("Gowun+Batang")},{id:"nanum-myeongjo",name:"나눔명조 (굵게)",group:"명조",family:"'Nanum Myeongjo', serif",license:"OFL",importUrl:X("Nanum+Myeongjo:wght@700;800")},{id:"galmuri",name:"갈무리11",group:"픽셀",family:"'Galmuri11', monospace",license:"OFL",importUrl:"https://cdn.jsdelivr.net/npm/galmuri@2.40.3/dist/galmuri.css"},{id:"neodgm",name:"Neo둥근모",group:"픽셀",family:"'NeoDunggeunmo', monospace",license:"OFL",importUrl:"https://cdn.jsdelivr.net/gh/neodgm/neodgm-webfont@1.530/neodgm/style.css"},{id:"dunggeunmo",name:"둥근모꼴",group:"픽셀",family:"'DungGeunMo', monospace",license:"OFL",fontFace:xe("DungGeunMo","noonfonts_six@1.2/DungGeunMo.woff")}],Su=e=>lf.find(t=>t.id===e)??lf[0],Lu=["fan","subscribe","manager","streamer"],Cu={afreeca:{donation:"SENDBALLOON",subscribe:"FOLLOW_ITEM"},naver:{donation:"chzzk",subscribe:"subscribe"}},vc=["구름빵","말랑콩떡","새벽세시","치즈볼","토끼발","감자튀김왕","오늘도출근","고양이집사","딸기라떼","잠못드는밤","호두과자","초코칩","민트초코파","귤까먹는중","방구석탐험가","레몬사탕","꿀떡","야식러버","노래방18번","퇴근하고싶다"],bc=["찐팬1호","호두시지킴이","매일출석"],kc=["딸기러버","구독3개월차","별사탕"],Eu=["매니저냥","채팅청소부"],Mu="호두시",Lr=["안녕하세요~ 오늘도 왔어요!","ㅋㅋㅋㅋㅋㅋㅋ","ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ","방금 그거 진짜 귀여웠다","오늘 방송 몇 시까지 해요?","와 컨트롤 미쳤다","ㄷㄷㄷㄷ","배고파지는 방송이네요","다들 물 마시세요!","오늘 채팅창 너무 예쁘다","이번 판 이기면 노래 불러주세요~~ 제발 한 번만요 진짜로요","ㄱㄱㄱ","굿굿","하이요","저 왔어요 ㅎㅎ","이거 무슨 게임이에요?","오 대박","헐 실화냐","아 그거 왼쪽으로 가야 돼요!!","목소리 너무 좋다","오늘 컨디션 좋아 보이세요","잠깐 밥 먹고 올게요","방송 알림 보고 바로 달려옴","?","!!!!","그렇죠~","ㅠㅠㅠㅠ 아깝다","다음 판 가보자고","여기 처음 왔는데 분위기 좋네요","배경음악 제목 뭐예요?","귀여워ㅠㅠ","오늘도 수고하셨습니다"],Tu=["채팅 예쁘게 써주세요~ 😊","공지: 오늘 방송은 11시까지 예정입니다","도배는 자제 부탁드려요!"],Nu=["다들 와줘서 고마워요!","잠깐만요 물 좀 마시고 올게요","오늘은 끝까지 가봅시다!!"],zu=["오늘 방송 너무 재밌어요! 맛있는 거 사 드세요~","노래 한 곡 부탁드립니다 🎵","이번 판 무조건 이긴다!!","항상 응원해요 💕","방송 켜줘서 고마워요","","","야식비 보탭니다 ㅋㅋ"],Au=["앞으로도 쭉 함께해요!","","구독 기념 인사 박습니다 🙇",""],le=e=>e[Math.floor(Math.random()*e.length)];let Ou=0;const Za=()=>++Ou;function Ua(){const e=Math.random(),t=le(["naver","afreeca"]);let n,r,i;return e<.04?(n=Mu,r="streamer",i=le(Nu)):e<.1?(n=le(Eu),r="manager",i=le(Tu.concat(Lr))):e<.22?(n=le(kc),r="subscribe",i=le(Lr)):e<.34?(n=le(bc),r="fan",i=le(Lr)):(n=le(vc),r="",i=le(Lr)),{kind:"chat",key:Za(),name:n,role:r,platform:t,text:i}}function Pu(e){const t=Math.random();return le(e==="afreeca"?t<.7?[10,30,50,100]:t<.95?[300,500,1e3]:[5e3,1e4]:t<.6?[1e3,2e3,3e3,5e3]:t<.9?[1e4,2e4,3e4]:[5e4,1e5,1e6])}function Ql(e,t,n,r,i){const l=r??(t==="subscribe"?le([1,2,3,6,12,24]):Pu(e));return{kind:"alert",key:Za(),alert:t,platform:e,subtype:Cu[e][t],name:n??le(vc.concat(bc,kc)),value:l,msg:i??le(t==="subscribe"?Au:zu)}}function Sc(){const e=le(["naver","afreeca"]);return Ql(e,Math.random()<.7?"donation":"subscribe")}const af=e=>e.toLocaleString("ko-KR");function ju(e){return e>=1e6?"donation_1000000":e>=1e5?"donation_100000":e>=1e4?"donation_10000":""}function Fu({m:e}){const t=e.alert==="subscribe";if(e.platform==="afreeca"){const n=t?"구독":"별풍선",r=t?"개월":"개";return M.jsxs("div",{className:"donation_box ",children:[M.jsx("div",{className:"img_box",children:M.jsx("div",{className:"img"})}),M.jsxs("div",{className:"text_box",children:[M.jsx("p",{className:"nick",children:e.name}),M.jsxs("p",{className:"val",children:[n," ",M.jsx("b",{children:af(e.value)}),r]})]})]})}return t?M.jsxs("div",{className:`donation_box ${e.subtype} `,children:[M.jsxs("div",{className:"text_box",children:[M.jsx("p",{className:"nick",children:e.name}),M.jsxs("p",{className:"msg",children:[M.jsxs("span",{className:"val",children:[e.value,"개월"]})," 구독 중이에요🎉"]})]}),e.msg?M.jsx("div",{className:"msg_box",children:M.jsx("p",{className:"msg",children:e.msg})}):null]}):M.jsxs("div",{className:`donation_box ${e.subtype} ${ju(e.value)} `,children:[M.jsxs("div",{className:"text_box",children:[M.jsxs("p",{className:"nick",children:[e.name," "]}),M.jsx("p",{className:"msg",children:e.msg})]}),M.jsx("div",{className:"msg_box",children:M.jsxs("p",{className:"val",children:[M.jsx("span",{className:"icon_chzzk"}),af(e.value)]})})]})}function Bu({m:e}){return M.jsx("div",{"data-platform":e.platform,className:`chat_box ${e.platform}  even_${e.key%2} color_${e.key%9} image ${e.subtype} fadeIn animated`,children:M.jsx("div",{className:"inner_box",children:M.jsx(Fu,{m:e})})})}const Ru=""+new URL("game_bg-D1L2gkuc.png",import.meta.url).href,hn=new URLSearchParams(location.search),kt=(e,t)=>hn.has(e)?hn.get(e)==="1":t,of=(e,t)=>{const n=hn.get(e);return n==="left"||n==="center"||n==="right"?n:t},$u={viewerNick:kt("vn",Oe.viewerNick),streamerNick:kt("sn",Oe.streamerNick),alignViewer:of("av",Oe.alignViewer),alignStreamer:of("as",Oe.alignStreamer),frame:kt("fr",Oe.frame),deco:kt("de",Oe.deco),roleDistinct:kt("ro",Oe.roleDistinct),alertCard:kt("ac",Oe.alertCard),alertAnim:kt("aa",Oe.alertAnim)},Iu=Math.max(12,Math.min(32,Number(hn.get("size"))||nu)),Wl=hn.get("bg"),Du=Wl!=="none"&&Wl!=="clear";Wl==="clear"&&document.documentElement.classList.add("lv-clear");const Zu=280;function Uu(){return Math.random()<.16?Sc():Ua()}function Hu(){const e=[];for(let t=0;t<9;t++)e.push(Ua());return e.splice(3,0,Ql("afreeca","donation",void 0,100)),e.splice(8,0,Ql("naver","subscribe",void 0,6,"앞으로도 쭉 함께해요!")),e}function Vu(){var y;const[e,t]=we.useState(hn.get("theme")??"cloud"),[n,r]=we.useState($u),[i,l]=we.useState(Hu),a=we.useRef(null),o=we.useRef(((y=i[i.length-1])==null?void 0:y.key)??0),f=bu(e),c=Su(f.fontId),m=we.useMemo(()=>cu(f,c,Iu,n),[f,c,n]),g=p=>l(_=>[..._,p].slice(-40));we.useEffect(()=>{let p=document.getElementById("hds-theme");p||(p=document.createElement("style"),p.id="hds-theme",document.head.appendChild(p)),p.textContent=m},[m]);const u=c.previewUrl??c.importUrl;return we.useEffect(()=>{const p=_=>{const N=_.data;!N||N.type!=="HDS_PREVIEW"||(typeof N.theme=="string"&&t(N.theme),N.opts&&typeof N.opts=="object"&&r(h=>({...h,...N.opts})),N.hint==="alert"&&g(Sc()),N.hint==="streamer"&&g({kind:"chat",key:Za(),name:"호두시",role:"streamer",platform:"naver",text:"다들 와줘서 고마워요!"}),N.hint==="chat"&&g(Ua()))};return window.addEventListener("message",p),window.parent!==window&&window.parent.postMessage({type:"HDS_READY"},"*"),()=>window.removeEventListener("message",p)},[]),we.useEffect(()=>{let p=0;const _=()=>{document.hidden||g(Uu()),p=window.setTimeout(_,900+Math.random()*1500)};return p=window.setTimeout(_,1200),()=>window.clearTimeout(p)},[]),we.useLayoutEffect(()=>{var x;const p=a.current;if(!p)return;const _=o.current;o.current=((x=i[i.length-1])==null?void 0:x.key)??0;const N=i.findIndex(b=>b.key>_);if(N<0)return;const h=p.children[N];if(!h)return;const s=new DOMMatrixReadOnly(getComputedStyle(p).transform).m42,d=p.offsetHeight-h.offsetTop+s;p.style.transition="none",p.style.transform=`translateY(${d}px)`,p.offsetHeight,p.style.transition=`transform ${Zu}ms cubic-bezier(.2, .8, .25, 1)`,p.style.transform="translateY(0)"},[i]),M.jsxs("div",{className:"lv-stage",style:Du?{backgroundImage:`url(${Ru})`}:void 0,children:[u?M.jsx("link",{rel:"stylesheet",href:u}):null,M.jsx("div",{id:"page_wrap",className:"chat",children:M.jsx("div",{className:"page_area chat item_chat_theme_normal",children:M.jsx("div",{className:"chat_wrap",children:M.jsx("div",{className:"chat_area",children:M.jsx("div",{className:"chat_list",ref:a,children:i.map(p=>p.kind==="alert"?M.jsx(Bu,{m:p},p.key):M.jsx("div",{"data-platform":p.platform,"data-name":p.name,className:`chat_box ${p.platform} chat ${p.role} even_${p.key%2} color_${p.key%9} fadeIn animated`,children:M.jsxs("div",{className:"inner_box",children:[M.jsx("div",{className:"obj"}),M.jsxs("p",{className:"name",children:[Lu.includes(p.role)&&M.jsx("span",{className:`icon_badge ${p.platform} ${p.role}`}),M.jsxs("span",{className:"nick",children:[p.name,M.jsxs("span",{className:"id",children:["(",p.name,")"]})]})]}),M.jsx("p",{className:"text",children:p.text})]})},p.key))})})})})})]})}_c(document.getElementById("root")).render(M.jsx(we.StrictMode,{children:M.jsx(Vu,{})}));
