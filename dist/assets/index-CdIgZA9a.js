var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,n)=>{let r=Object.setPrototypeOf({},null);for(var i in e)t(r,i,{get:e[i],enumerable:!0});return n&1||t(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)},c=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},l=(n,r,o)=>(o=n==null?{}:e(i(n)),c(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var u=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.iterator,p={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},m=Object.assign,h={};function g(e,t,n){this.props=e,this.context=t,this.refs=h,this.updater=n||p}g.prototype.isReactComponent={},g.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},g.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function _(){}_.prototype=g.prototype;function v(e,t,n){this.props=e,this.context=t,this.refs=h,this.updater=n||p}var y=v.prototype=new _;y.constructor=v,m(y,g.prototype),y.isPureReactComponent=!0;var b=Array.isArray,x={H:null,A:null,T:null,S:null,V:null},S=Object.prototype.hasOwnProperty;function C(e,n,r,i,a,o){return r=o.ref,{$$typeof:t,type:e,key:n,ref:r===void 0?null:r,props:o}}function w(e){return typeof e==`object`&&!!e&&e.$$typeof===t}var T=/\/+/g;function E(e,t){return typeof e==`object`&&e&&e.key!=null?function(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}(``+e.key):t.toString(36)}function D(){}function ee(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(D,D):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function O(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,O(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+E(e,0):a,b(o)?(i=``,c!=null&&(i=c.replace(T,`$&/`)+`/`),O(o,r,i,``,function(e){return e})):o!=null&&(w(o)&&(o=function(e,t){return C(e.type,t,void 0,void 0,void 0,e.props)}(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(T,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(b(e))for(var u=0;u<e.length;u++)a=e[u],s=l+E(a,u),c+=O(a,r,i,s,o);else if(typeof(u=function(e){return typeof e!=`object`||!e?null:typeof(e=f&&e[f]||e[`@@iterator`])==`function`?e:null}(e))==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+E(a,u++),c+=O(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return O(ee(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function k(e,t,n){if(e==null)return e;var r=[],i=0;return O(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function A(e){if(e._status===-1){var t=e._result;(t=t()).then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var te=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function ne(){}e.Children={map:k,forEach:function(e,t,n){k(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return k(e,function(){t++}),t},toArray:function(e){return k(e,function(e){return e})||[]},only:function(e){if(!w(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}},e.Component=g,e.Fragment=r,e.Profiler=a,e.PureComponent=v,e.StrictMode=i,e.Suspense=l,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=x,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return x.H.useMemoCache(e)}},e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=m({},e.props),i=e.key,a=void 0;if(t!=null)for(o in t.ref!==void 0&&(a=void 0),t.key!==void 0&&(i=``+t.key),t)!S.call(t,o)||o===`key`||o===`__self`||o===`__source`||o===`ref`&&t.ref===void 0||(r[o]=t[o]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];r.children=s}return C(e.type,i,void 0,void 0,a,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)S.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps)i[r]===void 0&&(i[r]=o[r]);return C(e,a,void 0,void 0,null,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=w,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:A}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=x.T,n={};x.T=n;try{var r=e(),i=x.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(ne,te)}catch(e){te(e)}finally{x.T=t}},e.unstable_useCacheRefresh=function(){return x.H.useCacheRefresh()},e.use=function(e){return x.H.use(e)},e.useActionState=function(e,t,n){return x.H.useActionState(e,t,n)},e.useCallback=function(e,t){return x.H.useCallback(e,t)},e.useContext=function(e){return x.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return x.H.useDeferredValue(e,t)},e.useEffect=function(e,t,n){var r=x.H;if(typeof n==`function`)throw Error(`useEffect CRUD overload is not enabled in this build of React.`);return r.useEffect(e,t)},e.useId=function(){return x.H.useId()},e.useImperativeHandle=function(e,t,n){return x.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return x.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return x.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return x.H.useMemo(e,t)},e.useOptimistic=function(e,t){return x.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return x.H.useReducer(e,t,n)},e.useRef=function(e){return x.H.useRef(e)},e.useState=function(e){return x.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return x.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return x.H.useTransition()},e.version=`19.1.0`})),d=o(((e,t)=>{t.exports=u()})),f=o((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,ee());else{var t=n(l);t!==null&&A(x,t.startTime-e)}}}var S=!1,C=-1,w=5,T=-1;function E(){return g?!0:!(e.unstable_now()-T<w)}function D(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&E());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&A(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ee():S=!1}}}var ee;if(typeof y==`function`)ee=function(){y(D)};else if(typeof MessageChannel<`u`){var O=new MessageChannel,k=O.port2;O.port1.onmessage=D,ee=function(){k.postMessage(null)}}else ee=function(){_(D,0)};function A(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,A(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,ee()))),r},e.unstable_shouldYield=E,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),p=o(((e,t)=>{t.exports=f()})),m=o((e=>{var t=d();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function s(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return function(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}(e,t,null,r)},e.flushSync=function(e){var t=o.T,n=i.p;try{if(o.T=null,i.p=2,e)return e()}finally{o.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=s(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=s(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=s(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=s(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return o.H.useFormState(e,t,n)},e.useFormStatus=function(){return o.H.useHostTransitionStatus()},e.version=`19.1.0`})),h=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=m()})),g=o((e=>{var t=p(),n=d(),r=h();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do(t=e).flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function o(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function s(e){if(a(e)!==e)throw Error(i(188))}function c(e){var t=e.alternate;if(!t){if((t=a(e))===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var c=o.alternate;if(c===null){if((r=o.return)!==null){n=r;continue}break}if(o.child===c.child){for(c=o.child;c;){if(c===n)return s(o),e;if(c===r)return s(o),t;c=c.sibling}throw Error(i(188))}if(n.return!==r.return)n=o,r=c;else{for(var l=!1,u=o.child;u;){if(u===n){l=!0,n=o,r=c;break}if(u===r){l=!0,r=o,n=c;break}u=u.sibling}if(!l){for(u=c.child;u;){if(u===n){l=!0,n=c,r=o;break}if(u===r){l=!0,r=c,n=o;break}u=u.sibling}if(!l)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function l(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if((t=l(e))!==null)return t;e=e.sibling}return null}var u=Object.assign,f=Symbol.for(`react.element`),m=Symbol.for(`react.transitional.element`),g=Symbol.for(`react.portal`),_=Symbol.for(`react.fragment`),v=Symbol.for(`react.strict_mode`),y=Symbol.for(`react.profiler`),b=Symbol.for(`react.provider`),x=Symbol.for(`react.consumer`),S=Symbol.for(`react.context`),C=Symbol.for(`react.forward_ref`),w=Symbol.for(`react.suspense`),T=Symbol.for(`react.suspense_list`),E=Symbol.for(`react.memo`),D=Symbol.for(`react.lazy`),ee=Symbol.for(`react.activity`),O=Symbol.for(`react.memo_cache_sentinel`),k=Symbol.iterator;function A(e){return typeof e!=`object`||!e?null:typeof(e=k&&e[k]||e[`@@iterator`])==`function`?e:null}var te=Symbol.for(`react.client.reference`);function ne(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===te?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case _:return`Fragment`;case y:return`Profiler`;case v:return`StrictMode`;case w:return`Suspense`;case T:return`SuspenseList`;case ee:return`Activity`}if(typeof e==`object`)switch(e.$$typeof){case g:return`Portal`;case S:return(e.displayName||`Context`)+`.Provider`;case x:return(e._context.displayName||`Context`)+`.Consumer`;case C:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``)===``?`ForwardRef`:`ForwardRef(`+e+`)`;case E:return(t=e.displayName||null)===null?ne(e.type)||`Memo`:t;case D:t=e._payload,e=e._init;try{return ne(e(t))}catch{}}return null}var j=Array.isArray,M=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,N=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,re={pending:!1,data:null,method:null,action:null},P=[],ie=-1;function ae(e){return{current:e}}function F(e){0>ie||(e.current=P[ie],P[ie]=null,ie--)}function I(e,t){ie++,P[ie]=e.current,e.current=t}var oe=ae(null),se=ae(null),ce=ae(null),le=ae(null);function ue(e,t){switch(I(ce,t),I(se,e),I(oe,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?C2(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=C2(t),e=w2(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}F(oe),I(oe,e)}function de(){F(oe),F(se),F(ce)}function fe(e){e.memoizedState!==null&&I(le,e);var t=oe.current,n=w2(t,e.type);t!==n&&(I(se,e),I(oe,n))}function pe(e){se.current===e&&(F(oe),F(se)),le.current===e&&(F(le),b3._currentValue=re)}var me=Object.prototype.hasOwnProperty,he=t.unstable_scheduleCallback,ge=t.unstable_cancelCallback,_e=t.unstable_shouldYield,ve=t.unstable_requestPaint,ye=t.unstable_now,be=t.unstable_getCurrentPriorityLevel,xe=t.unstable_ImmediatePriority,Se=t.unstable_UserBlockingPriority,Ce=t.unstable_NormalPriority,we=t.unstable_LowPriority,Te=t.unstable_IdlePriority,Ee=t.log,et=t.unstable_setDisableYieldValue,tt=null,nt=null;function rt(e){if(typeof Ee==`function`&&et(e),nt&&typeof nt.setStrictMode==`function`)try{nt.setStrictMode(tt,e)}catch{}}var it=Math.clz32?Math.clz32:function(e){return(e>>>=0)==0?32:31-(at(e)/ot|0)|0},at=Math.log,ot=Math.LN2,st=256,ct=4194304;function lt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function ut(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a)===0?o===0?n||(n=r&~e)!==0&&(i=lt(n)):i=lt(o):i=lt(s):(r=s&~a)===0?(o&=s)===0?n||(n=s&~e)!==0&&(i=lt(n)):i=lt(o):i=lt(r),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function dt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ft(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function pt(){var e=st;return!((st<<=1)&4194048)&&(st=256),e}function mt(){var e=ct;return!((ct<<=1)&62914560)&&(ct=4194304),e}function ht(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function gt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function _t(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-it(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&vt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function vt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-it(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&4194090}function yt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-it(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function bt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function xt(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function St(){var e=N.p;return e===0?(e=window.event)===void 0?32:s6(e.type):e}function Ct(e,t){var n=N.p;try{return N.p=e,t()}finally{N.p=n}}var wt=Math.random().toString(36).slice(2),Tt=`__reactFiber$`+wt,Et=`__reactProps$`+wt,en=`__reactContainer$`+wt,tn=`__reactEvents$`+wt,nn=`__reactListeners$`+wt,rn=`__reactHandles$`+wt,an=`__reactResources$`+wt,on=`__reactMarker$`+wt;function sn(e){delete e[Tt],delete e[Et],delete e[tn],delete e[nn],delete e[rn]}function cn(e){var t=e[Tt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[en]||n[Tt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=m4(e);e!==null;){if(n=e[Tt])return n;e=m4(e)}return t}e=n,n=e.parentNode}return null}function ln(e){if(e=e[Tt]||e[en]){var t=e.tag;if(t===5||t===6||t===13||t===26||t===27||t===3)return e}return null}function un(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function dn(e){var t=e[an];return t||=e[an]={hoistableStyles:new Map,hoistableScripts:new Map}}function fn(e){e[on]=!0}var pn=new Set,mn={};function hn(e,t){gn(e,t),gn(e+`Capture`,t)}function gn(e,t){for(mn[e]=t,e=0;e<t.length;e++)pn.add(t[e])}var _n=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),vn={},yn={};function bn(e){return me.call(yn,e)?!0:me.call(vn,e)?!1:_n.test(e)?yn[e]=!0:(vn[e]=!0,!1)}function xn(e,t,n){if(bn(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,``+n)}}}function Sn(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,``+n)}}function Cn(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,``+r)}}var wn,Tn;function En(e){if(wn===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);wn=t&&t[1]||``,Tn=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+wn+e+Tn}var er=!1;function tr(e,t){if(!e||er)return``;er=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}e.call(n.prototype)}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{er=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?En(n):``}function nr(e){switch(e.tag){case 26:case 27:case 5:return En(e.type);case 16:return En(`Lazy`);case 13:return En(`Suspense`);case 19:return En(`SuspenseList`);case 0:case 15:return tr(e.type,!1);case 11:return tr(e.type.render,!1);case 1:return tr(e.type,!0);case 31:return En(`Activity`);default:return``}}function rr(e){try{var t=``;do t+=nr(e),e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}function ir(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function ar(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function or(e){var t=ar(e)?`checked`:`value`,n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=``+e[t];if(!e.hasOwnProperty(t)&&n!==void 0&&typeof n.get==`function`&&typeof n.set==`function`){var i=n.get,a=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){r=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(e){r=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function sr(e){e._valueTracker||=or(e)}function cr(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=ar(e)?e.checked?`true`:`false`:e.value),(e=r)!==n&&(t.setValue(e),!0)}function lr(e){if((e||=typeof document<`u`?document:void 0)===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}var ur=/[\n"\\]/g;function dr(e){return e.replace(ur,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function fr(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+ir(t)):e.value!==``+ir(t)&&(e.value=``+ir(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):mr(e,o,ir(n)):mr(e,o,ir(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+ir(s):e.removeAttribute(`name`)}function pr(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null))return;n=n==null?``:``+ir(n),t=t==null?n:``+ir(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o)}function mr(e,t,n){t===`number`&&lr(e.ownerDocument)===e||e.defaultValue===``+n||(e.defaultValue=``+n)}function hr(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+ir(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function gr(e,t,n){t!=null&&((t=``+ir(t))!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+ir(n)}function _r(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(j(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}t=n??=``}n=ir(t),e.defaultValue=n,(r=e.textContent)===n&&r!==``&&r!==null&&(e.value=r)}function vr(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var yr=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function br(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||yr.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function xr(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&br(e,a,r)}else for(var o in t)t.hasOwnProperty(o)&&br(e,o,t[o])}function Sr(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var Cr=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),wr=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Tr(e){return wr.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}var Er=null;function ei(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ti=null,ni=null;function ri(e){var t=ln(e);if(t&&(e=t.stateNode)){var n=e[Et]||null;switch(e=t.stateNode,t.type){case`input`:if(fr(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+dr(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[Et]||null;if(!a)throw Error(i(90));fr(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)(r=n[t]).form===e.form&&cr(r)}break;case`textarea`:gr(e,n.value,n.defaultValue);break;case`select`:(t=n.value)!=null&&hr(e,!!n.multiple,t,!1)}}}var ii=!1;function ai(e,t,n){if(ii)return e(t,n);ii=!0;try{return e(t)}finally{if(ii=!1,(ti!==null||ni!==null)&&(iv(),ti&&(t=ti,e=ni,ni=ti=null,ri(t),e)))for(t=0;t<e.length;t++)ri(e[t])}}function oi(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Et]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var si=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,ci=!1;if(si)try{var li={};Object.defineProperty(li,"passive",{get:function(){ci=!0}}),window.addEventListener(`test`,li,li),window.removeEventListener(`test`,li,li)}catch{ci=!1}var ui=null,di=null,fi=null;function pi(){if(fi)return fi;var e,t=di,n=t.length,r,i=`value`in ui?ui.value:ui.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return fi=i.slice(e,1<r?1-r:void 0)}function mi(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode)===0&&t===13&&(e=13):e=t,e===10&&(e=13),32<=e||e===13?e:0}function hi(){return!0}function gi(){return!1}function _i(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?hi:gi,this.isPropagationStopped=gi,this}return u(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=hi)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=hi)},persist:function(){},isPersistent:hi}),t}var vi={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},L=_i(vi),yi=u({},vi,{view:0,detail:0}),bi=_i(yi),xi,Si,Ci,wi=u({},yi,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ca,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Ci&&(Ci&&e.type===`mousemove`?(xi=e.screenX-Ci.screenX,Si=e.screenY-Ci.screenY):Si=xi=0,Ci=e),xi)},movementY:function(e){return`movementY`in e?e.movementY:Si}}),Ti=_i(wi),Ei=_i(u({},wi,{dataTransfer:0})),ea=_i(u({},yi,{relatedTarget:0})),ta=_i(u({},vi,{animationName:0,elapsedTime:0,pseudoElement:0})),na=_i(u({},vi,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),ra=_i(u({},vi,{data:0})),ia={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},aa={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},oa={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function sa(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=oa[e])?!!t[e]:!1}function ca(){return sa}var la=_i(u({},yi,{key:function(e){if(e.key){var t=ia[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=mi(e))===13?`Enter`:String.fromCharCode(e):e.type===`keydown`||e.type===`keyup`?aa[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ca,charCode:function(e){return e.type===`keypress`?mi(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?mi(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),ua=_i(u({},wi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),da=_i(u({},yi,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ca})),fa=_i(u({},vi,{propertyName:0,elapsedTime:0,pseudoElement:0})),pa=_i(u({},wi,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),ma=_i(u({},vi,{newState:0,oldState:0})),ha=[9,13,27,32],ga=si&&`CompositionEvent`in window,_a=null;si&&`documentMode`in document&&(_a=document.documentMode);var va=si&&`TextEvent`in window&&!_a,ya=si&&(!ga||_a&&8<_a&&11>=_a),ba=` `,xa=!1;function Sa(e,t){switch(e){case`keyup`:return ha.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Ca(e){return typeof(e=e.detail)==`object`&&`data`in e?e.data:null}var wa=!1;function Ta(e,t){switch(e){case`compositionend`:return Ca(t);case`keypress`:return t.which===32?(xa=!0,ba):null;case`textInput`:return(e=t.data)===ba&&xa?null:e;default:return null}}function Ea(e,t){if(wa)return e===`compositionend`||!ga&&Sa(e,t)?(e=pi(),fi=di=ui=null,wa=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return ya&&t.locale!==`ko`?null:t.data;default:return null}}var eo={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function to(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!eo[e.type]:t===`textarea`}function no(e,t,n,r){ti?ni?ni.push(r):ni=[r]:ti=r,t=c2(t,`onChange`),0<t.length&&(n=new L(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var ro=null,io=null;function ao(e){t2(e,0)}function oo(e){if(cr(un(e)))return e}function so(e,t){if(e===`change`)return t}var co=!1;if(si){var lo;if(si){var uo=`oninput`in document;if(!uo){var fo=document.createElement(`div`);fo.setAttribute(`oninput`,`return;`),uo=typeof fo.oninput==`function`}lo=uo}else lo=!1;co=lo&&(!document.documentMode||9<document.documentMode)}function po(){ro&&(ro.detachEvent(`onpropertychange`,mo),io=ro=null)}function mo(e){if(e.propertyName===`value`&&oo(io)){var t=[];no(t,io,e,ei(e)),ai(ao,t)}}function ho(e,t,n){e===`focusin`?(po(),ro=t,io=n,ro.attachEvent(`onpropertychange`,mo)):e===`focusout`&&po()}function go(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return oo(io)}function _o(e,t){if(e===`click`)return oo(t)}function vo(e,t){if(e===`input`||e===`change`)return oo(t)}var yo=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t};function bo(e,t){if(yo(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!me.call(t,i)||!yo(e[i],t[i]))return!1}return!0}function xo(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function So(e,t){var n=xo(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=xo(n)}}function Co(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Co(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function wo(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=lr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=lr(e.document)}return t}function To(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Eo=si&&`documentMode`in document&&11>=document.documentMode,es=null,ts=null,ns=null,rs=!1;function is(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;rs||es==null||es!==lr(r)||(r=es,`selectionStart`in r&&To(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ns&&bo(ns,r)||(ns=r,r=c2(ts,`onSelect`),0<r.length&&(t=new L(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=es)))}function as(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var os={animationend:as(`Animation`,`AnimationEnd`),animationiteration:as(`Animation`,`AnimationIteration`),animationstart:as(`Animation`,`AnimationStart`),transitionrun:as(`Transition`,`TransitionRun`),transitionstart:as(`Transition`,`TransitionStart`),transitioncancel:as(`Transition`,`TransitionCancel`),transitionend:as(`Transition`,`TransitionEnd`)},ss={},cs={};si&&(cs=document.createElement(`div`).style,`AnimationEvent`in window||(delete os.animationend.animation,delete os.animationiteration.animation,delete os.animationstart.animation),`TransitionEvent`in window||delete os.transitionend.transition);function ls(e){if(ss[e])return ss[e];if(!os[e])return e;var t=os[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in cs)return ss[e]=t[n];return e}var us=ls(`animationend`),ds=ls(`animationiteration`),fs=ls(`animationstart`),ps=ls(`transitionrun`),ms=ls(`transitionstart`),hs=ls(`transitioncancel`),gs=ls(`transitionend`),_s=new Map,vs=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);vs.push(`scrollEnd`);function ys(e,t){_s.set(e,t),hn(t,[e])}var bs=new WeakMap;function xs(e,t){if(typeof e==`object`&&e){var n=bs.get(e);return n===void 0?(t={value:e,source:t,stack:rr(t)},bs.set(e,t),t):n}return{value:e,source:t,stack:rr(t)}}var Ss=[],Cs=0,ws=0;function Ts(){for(var e=Cs,t=ws=Cs=0;t<e;){var n=Ss[t];Ss[t++]=null;var r=Ss[t];Ss[t++]=null;var i=Ss[t];Ss[t++]=null;var a=Ss[t];if(Ss[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&nc(n,i,a)}}function Es(e,t,n,r){Ss[Cs++]=e,Ss[Cs++]=t,Ss[Cs++]=n,Ss[Cs++]=r,ws|=r,e.lanes|=r,(e=e.alternate)!==null&&(e.lanes|=r)}function ec(e,t,n,r){return Es(e,t,n,r),rc(e)}function tc(e,t){return Es(e,null,null,t),rc(e)}function nc(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,(r=a.alternate)!==null&&(r.childLanes|=n),a.tag===22&&((e=a.stateNode)===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-it(n),e=a.hiddenUpdates,(r=e[i])===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function rc(e){if(50<S0)throw S0=0,C0=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ic={};function ac(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function oc(e,t,n,r){return new ac(e,t,n,r)}function sc(e){return!(!(e=e.prototype)||!e.isReactComponent)}function cc(e,t){var n=e.alternate;return n===null?(n=oc(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function lc(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function uc(e,t,n,r,a,o){var s=0;if(r=e,typeof e==`function`)sc(e)&&(s=1);else if(typeof e==`string`)s=u3(e,n,oe.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(e){case ee:return e=oc(31,n,t,a),e.elementType=ee,e.lanes=o,e;case _:return dc(n.children,a,o,t);case v:s=8,a|=24;break;case y:return e=oc(12,n,t,a|2),e.elementType=y,e.lanes=o,e;case w:return e=oc(13,n,t,a),e.elementType=w,e.lanes=o,e;case T:return e=oc(19,n,t,a),e.elementType=T,e.lanes=o,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case b:case S:s=10;break e;case x:s=9;break e;case C:s=11;break e;case E:s=14;break e;case D:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=oc(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function dc(e,t,n,r){return e=oc(7,e,r,t),e.lanes=n,e}function fc(e,t,n){return e=oc(6,e,null,t),e.lanes=n,e}function pc(e,t,n){return t=oc(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var mc=[],hc=0,gc=null,_c=0,vc=[],yc=0,bc=null,xc=1,R=``;function Sc(e,t){mc[hc++]=_c,mc[hc++]=gc,gc=e,_c=t}function Cc(e,t,n){vc[yc++]=xc,vc[yc++]=R,vc[yc++]=bc,bc=e;var r=xc;e=R;var i=32-it(r)-1;r&=~(1<<i),n+=1;var a=32-it(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,xc=1<<32-it(t)+i|n<<i|r,R=a+e}else xc=1<<a|n<<i|r,R=e}function z(e){e.return!==null&&(Sc(e,1),Cc(e,1,0))}function B(e){for(;e===gc;)gc=mc[--hc],mc[hc]=null,_c=mc[--hc],mc[hc]=null;for(;e===bc;)bc=vc[--yc],vc[yc]=null,R=vc[--yc],vc[yc]=null,xc=vc[--yc],vc[yc]=null}var V=null,wc=null,Tc=!1,Ec=null,el=!1,tl=Error(i(519));function nl(e){throw cl(xs(Error(i(418,``)),e)),tl}function rl(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Tt]=e,t[Et]=r,n){case`dialog`:$(`cancel`,t),$(`close`,t);break;case`iframe`:case`object`:case`embed`:$(`load`,t);break;case`video`:case`audio`:for(n=0;n<Ey.length;n++)$(Ey[n],t);break;case`source`:$(`error`,t);break;case`img`:case`image`:case`link`:$(`error`,t),$(`load`,t);break;case`details`:$(`toggle`,t);break;case`input`:$(`invalid`,t),pr(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0),sr(t);break;case`select`:$(`invalid`,t);break;case`textarea`:$(`invalid`,t),_r(t,r.value,r.defaultValue,r.children),sr(t)}typeof(n=r.children)!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||m2(t.textContent,n)?(r.popover!=null&&($(`beforetoggle`,t),$(`toggle`,t)),r.onScroll!=null&&$(`scroll`,t),r.onScrollEnd!=null&&$(`scrollend`,t),r.onClick!=null&&(t.onclick=h2),t=!0):t=!1,t||nl(e)}function il(e){for(V=e.return;V;)switch(V.tag){case 5:case 13:el=!1;return;case 27:case 3:el=!0;return;default:V=V.return}}function al(e){if(e!==V)return!1;if(!Tc)return il(e),Tc=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||T2(e.type,e.memoizedProps)),n=!n),n&&wc&&nl(e),il(e),t===13){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){if((n=e.data)===`/$`){if(t===0){wc=f4(e.nextSibling);break e}t--}else n!==`$`&&n!==`$!`&&n!==`$?`||t++}e=e.nextSibling}wc=null}}else t===27?(t=wc,a4(e.type)?(e=p4,p4=null,wc=e):wc=t):wc=V?f4(e.stateNode.nextSibling):null;return!0}function ol(){wc=V=null,Tc=!1}function sl(){var e=Ec;return e!==null&&(l0===null?l0=e:l0.push.apply(l0,e),Ec=null),e}function cl(e){Ec===null?Ec=[e]:Ec.push(e)}var ll=ae(null),ul=null,dl=null;function fl(e,t,n){I(ll,t._currentValue),t._currentValue=n}function pl(e){e._currentValue=ll.current,F(ll)}function ml(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function hl(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,(c=o.alternate)!==null&&(c.lanes|=n),ml(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if((s=a.return)===null)throw Error(i(341));s.lanes|=n,(o=s.alternate)!==null&&(o.lanes|=n),ml(s,n,e),s=null}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if((a=s.sibling)!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function gl(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if((s=s.memoizedProps)!==null){var c=a.type;yo(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===le.current){if((s=a.alternate)===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[b3]:e.push(b3))}a=a.return}e!==null&&hl(t,e,n,r),t.flags|=262144}function _l(e){for(e=e.firstContext;e!==null;){if(!yo(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function vl(e){ul=e,dl=null,(e=e.dependencies)!==null&&(e.firstContext=null)}function yl(e){return xl(ul,e)}function bl(e,t){return ul===null&&vl(e),xl(e,t)}function xl(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},dl===null){if(e===null)throw Error(i(308));dl=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else dl=dl.next=t;return n}var Sl=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Cl=t.unstable_scheduleCallback,wl=t.unstable_NormalPriority,Tl={$$typeof:S,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function El(){return{controller:new Sl,data:new Map,refCount:0}}function eu(e){e.refCount--,e.refCount===0&&Cl(wl,function(){e.controller.abort()})}var tu=null,nu=0,ru=0,iu=null;function au(e,t){if(tu===null){var n=tu=[];nu=0,ru=by(),iu={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return nu++,t.then(ou,ou),t}function ou(){if(--nu===0&&tu!==null){iu!==null&&(iu.status=`fulfilled`);var e=tu;tu=null,ru=0,iu=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function su(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var cu=M.S;M.S=function(e,t){typeof t==`object`&&t&&typeof t.then==`function`&&au(e,t),cu!==null&&cu(e,t)};var lu=ae(null);function uu(){var e=lu.current;return e===null?Y.pooledCache:e}function du(e,t){t===null?I(lu,lu.current):I(lu,t.pool)}function fu(){var e=uu();return e===null?null:{parent:Tl._currentValue,pool:e}}var pu=Error(i(460)),mu=Error(i(474)),hu=Error(i(542)),gu={then:function(){}};function _u(e){return(e=e.status)===`fulfilled`||e===`rejected`}function vu(){}function yu(e,t,n){switch((n=e[n])===void 0?e.push(t):n!==t&&(t.then(vu,vu),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Su(e),e;default:if(typeof t.status==`string`)t.then(vu,vu);else{if((e=Y)!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Su(e),e}throw bu=t,pu}}var bu=null;function xu(){if(bu===null)throw Error(i(459));var e=bu;return bu=null,e}function Su(e){if(e===pu||e===hu)throw Error(i(483))}var Cu=!1;function wu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Tu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Eu(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ed(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,J&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=rc(e),nc(e,null,n),t}return Es(e,r,t,n),rc(e)}function td(e,t,n){if((t=t.updateQueue)!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,yt(e,n)}}function nd(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if((n=n.firstBaseUpdate)!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else(e=n.lastBaseUpdate)===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var rd=!1;function id(){if(rd){var e=iu;if(e!==null)throw e}}function ad(e,t,n,r){rd=!1;var i=e.updateQueue;Cu=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var d=e.alternate;d!==null&&(d=d.updateQueue,(s=d.lastBaseUpdate)!==o&&(s===null?d.firstBaseUpdate=l:s.next=l,d.lastBaseUpdate=c))}if(a!==null){var f=i.baseState;o=0,d=l=c=null,s=a;do{var p=s.lane&-536870913,m=p!==s.lane;if(m?(Z&p)===p:(r&p)===p){p!==0&&p===ru&&(rd=!0),d!==null&&(d=d.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var h=e,g=s;p=t;var _=n;switch(g.tag){case 1:if(typeof(h=g.payload)==`function`){f=h.call(_,f,p);break e}f=h;break e;case 3:h.flags=h.flags&-65537|128;case 0:if(h=g.payload,(p=typeof h==`function`?h.call(_,f,p):h)==null)break e;f=u({},f,p);break e;case 2:Cu=!0}}(p=s.callback)!==null&&(e.flags|=64,m&&(e.flags|=8192),(m=i.callbacks)===null?i.callbacks=[p]:m.push(p))}else m={lane:p,tag:s.tag,payload:s.payload,callback:s.callback,next:null},d===null?(l=d=m,c=f):d=d.next=m,o|=p;if((s=s.next)===null){if((s=i.shared.pending)===null)break;m=s,s=m.next,m.next=null,i.lastBaseUpdate=m,i.shared.pending=null}}while(1);d===null&&(c=f),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=d,a===null&&(i.shared.lanes=0),r0|=o,e.lanes=o,e.memoizedState=f}}function od(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function sd(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)od(n[e],t)}var cd=ae(null),ld=ae(0);function ud(e,t){e=t0,I(ld,e),I(cd,t),t0=e|t.baseLanes}function dd(){I(ld,t0),I(cd,cd.current)}function fd(){t0=ld.current,F(cd),F(ld)}var pd=0,H=null,md=null,U=null,hd=!1,gd=!1,_d=!1,vd=0,yd=0,bd=null,xd=0;function Sd(){throw Error(i(321))}function Cd(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!yo(e[n],t[n]))return!1;return!0}function wd(e,t,n,r,i,a){return pd=a,H=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,M.H=e===null||e.memoizedState===null?pm:mm,_d=!1,a=n(r,i),_d=!1,gd&&(a=Ed(t,n,r,i)),Td(e),a}function Td(e){M.H=fm;var t=md!==null&&md.next!==null;if(pd=0,U=md=H=null,hd=!1,yd=0,bd=null,t)throw Error(i(300));e===null||xh||(e=e.dependencies)!==null&&_l(e)&&(xh=!0)}function Ed(e,t,n,r){H=e;var a=0;do{if(gd&&(bd=null),yd=0,gd=!1,25<=a)throw Error(i(301));if(a+=1,U=md=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}M.H=hm,o=t(n,r)}while(gd);return o}function ef(){var e=M.H,t=e.useState()[0];return t=typeof t.then==`function`?cf(t):t,e=e.useState()[0],(md===null?null:md.memoizedState)!==e&&(H.flags|=1024),t}function tf(){var e=vd!==0;return vd=0,e}function nf(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function rf(e){if(hd){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}hd=!1}pd=0,U=md=H=null,gd=!1,yd=vd=0,bd=null}function af(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return U===null?H.memoizedState=U=e:U=U.next=e,U}function of(){if(md===null){var e=H.alternate;e=e===null?null:e.memoizedState}else e=md.next;var t=U===null?H.memoizedState:U.next;if(t!==null)U=t,md=e;else{if(e===null)throw H.alternate===null?Error(i(467)):Error(i(310));md=e,e={memoizedState:md.memoizedState,baseState:md.baseState,baseQueue:md.baseQueue,queue:md.queue,next:null},U===null?H.memoizedState=U=e:U=U.next=e}return U}function sf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function cf(e){var t=yd;return yd+=1,bd===null&&(bd=[]),e=yu(bd,e,t),t=H,(U===null?t.memoizedState:U.next)===null&&(t=t.alternate,M.H=t===null||t.memoizedState===null?pm:mm),e}function lf(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return cf(e);if(e.$$typeof===S)return yl(e)}throw Error(i(438,String(e)))}function uf(e){var t=null,n=H.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=H.alternate;r!==null&&(r=r.updateQueue)!==null&&(r=r.memoCache)!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})}if(t??={data:[],index:0},n===null&&(n=sf(),H.updateQueue=n),n.memoCache=t,(n=t.data[t.index])===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=O;return t.index++,n}function df(e,t){return typeof t==`function`?t(e):t}function ff(e){return pf(of(),md,e)}function pf(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(pd&f)===f:(Z&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===ru&&(d=!0);else if((pd&p)===p){u=u.next,p===ru&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,H.lanes|=p,r0|=p;f=u.action,_d&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,H.lanes|=f,r0|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!yo(o,e.memoizedState)&&(xh=!0,d&&(n=iu)!==null))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function mf(e){var t=of(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);yo(o,t.memoizedState)||(xh=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function hf(e,t,n){var r=H,a=of(),o=Tc;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!yo((md||a).memoizedState,n);if(s&&(a.memoizedState=n,xh=!0),a=a.queue,dp(2048,8,vf.bind(null,r,a,e),[e]),a.getSnapshot!==t||s||U!==null&&U.memoizedState.tag&1){if(r.flags|=2048,sp(9,cp(),_f.bind(null,r,a,n,t),null),Y===null)throw Error(i(349));o||pd&124||gf(r,t,n)}return n}function gf(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},(t=H.updateQueue)===null?(t=sf(),H.updateQueue=t,t.stores=[e]):(n=t.stores)===null?t.stores=[e]:n.push(e)}function _f(e,t,n,r){t.value=n,t.getSnapshot=r,yf(t)&&bf(e)}function vf(e,t,n){return n(function(){yf(t)&&bf(e)})}function yf(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!yo(e,n)}catch{return!0}}function bf(e){var t=tc(e,2);t!==null&&E0(t,e,2)}function xf(e){var t=af();if(typeof e==`function`){var n=e;if(e=n(),_d){rt(!0);try{n()}finally{rt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:df,lastRenderedState:e},t}function W(e,t,n,r){return e.baseState=n,pf(e,md,typeof r==`function`?r:df)}function Sf(e,t,n,r,a){if(lm(e))throw Error(i(485));if((e=t.action)!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};M.T===null?o.isTransition=!1:n(!0),r(o),(n=t.pending)===null?(o.next=t.pending=o,Cf(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Cf(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=M.T,o={};M.T=o;try{var s=n(i,r),c=M.S;c!==null&&c(o,s),wf(e,t,s)}catch(n){Ef(e,t,n)}finally{M.T=a}}else try{a=n(i,r),wf(e,t,a)}catch(n){Ef(e,t,n)}}function wf(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Tf(e,t,n)},function(n){return Ef(e,t,n)}):Tf(e,t,n)}function Tf(e,t,n){t.status=`fulfilled`,t.value=n,ep(t),e.state=n,(t=e.pending)!==null&&((n=t.next)===t?e.pending=null:(n=n.next,t.next=n,Cf(e,n)))}function Ef(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,ep(t),t=t.next;while(t!==r)}e.action=null}function ep(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function tp(e,t){return t}function np(e,t){if(Tc){var n=Y.formState;if(n!==null){e:{var r=H;if(Tc){if(wc){t:{for(var i=wc,a=el;i.nodeType!==8;)if(!a||(i=f4(i.nextSibling))===null){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){wc=f4(i.nextSibling),r=i.data===`F!`;break e}}nl(r)}r=!1}r&&(t=n[0])}}return n=af(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:tp,lastRenderedState:t},n.queue=r,n=om.bind(null,H,r),r.dispatch=n,r=xf(!1),a=cm.bind(null,H,!1,r.queue),r=af(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Sf.bind(null,H,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function rp(e){return ip(of(),md,e)}function ip(e,t,n){if(t=pf(e,t,tp)[0],e=ff(df)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=cf(t)}catch(e){throw e===pu?hu:e}else r=t;t=of();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(H.flags|=2048,sp(9,cp(),ap.bind(null,i,n),null)),[r,a,e]}function ap(e,t){e.action=t}function op(e){var t=of(),n=md;if(n!==null)return ip(t,n,e);of(),t=t.memoizedState,n=of();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function sp(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},(t=H.updateQueue)===null&&(t=sf(),H.updateQueue=t),(n=t.lastEffect)===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function cp(){return{destroy:void 0,resource:void 0}}function lp(){return of().memoizedState}function up(e,t,n,r){var i=af();r=r===void 0?null:r,H.flags|=e,i.memoizedState=sp(1|t,cp(),n,r)}function dp(e,t,n,r){var i=of();r=r===void 0?null:r;var a=i.memoizedState.inst;md!==null&&r!==null&&Cd(r,md.memoizedState.deps)?i.memoizedState=sp(t,a,n,r):(H.flags|=e,i.memoizedState=sp(1|t,a,n,r))}function fp(e,t){up(8390656,8,e,t)}function pp(e,t){dp(2048,8,e,t)}function mp(e,t){return dp(4,2,e,t)}function hp(e,t){return dp(4,4,e,t)}function gp(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function _p(e,t,n){n=n==null?null:n.concat([e]),dp(4,4,gp.bind(null,t,e),n)}function vp(){}function yp(e,t){var n=of();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Cd(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function bp(e,t){var n=of();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Cd(t,r[1]))return r[0];if(r=e(),_d){rt(!0);try{e()}finally{rt(!1)}}return n.memoizedState=[r,t],r}function xp(e,t,n){return n===void 0||pd&0x40000000?e.memoizedState=t:(e.memoizedState=n,e=T0(),H.lanes|=e,r0|=e,n)}function Sp(e,t,n,r){return yo(n,t)?n:cd.current===null?pd&42?(e=T0(),H.lanes|=e,r0|=e,t):(xh=!0,e.memoizedState=n):(e=xp(e,n,r),yo(e,t)||(xh=!0),e)}function Cp(e,t,n,r,i){var a=N.p;N.p=a!==0&&8>a?a:8;var o=M.T,s={};M.T=s,cm(e,!1,t,n);try{var c=i(),l=M.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?sm(e,t,su(c,r),w0(e)):sm(e,t,r,w0(e))}catch(n){sm(e,t,{then:function(){},status:`rejected`,reason:n},w0())}finally{N.p=a,M.T=o}}function wp(){}function Tp(e,t,n,r){if(e.tag!==5)throw Error(i(476));Cp(e,Ep(e).queue,t,re,n===null?wp:function(){return em(e),n(r)})}function Ep(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:re,baseState:re,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:df,lastRenderedState:re},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:df,lastRenderedState:n},next:null},e.memoizedState=t,(e=e.alternate)!==null&&(e.memoizedState=t),t}function em(e){sm(e,Ep(e).next.queue,{},w0())}function tm(){return yl(b3)}function nm(){return of().memoizedState}function rm(){return of().memoizedState}function im(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=w0();e=Eu(n);var r=ed(t,e,n);r!==null&&(E0(r,t,n),td(r,t,n)),t={cache:El()},e.payload=t;return}t=t.return}}function am(e,t,n){var r=w0();n={lane:r,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null},lm(e)?um(t,n):(n=ec(e,t,n,r))!==null&&(E0(n,e,r),dm(n,t,r))}function om(e,t,n){sm(e,t,n,w0())}function sm(e,t,n,r){var i={lane:r,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null};if(lm(e))um(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer)!==null)try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,yo(s,o))return Es(e,t,i,0),Y===null&&Ts(),!1}catch{}if((n=ec(e,t,i,r))!==null)return E0(n,e,r),dm(n,t,r),!0}return!1}function cm(e,t,n,r){if(r={lane:2,revertLane:by(),action:r,hasEagerState:!1,eagerState:null,next:null},lm(e)){if(t)throw Error(i(479))}else(t=ec(e,n,r,2))!==null&&E0(t,e,2)}function lm(e){var t=e.alternate;return e===H||t!==null&&t===H}function um(e,t){gd=hd=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function dm(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,yt(e,n)}}var fm={readContext:yl,use:lf,useCallback:Sd,useContext:Sd,useEffect:Sd,useImperativeHandle:Sd,useLayoutEffect:Sd,useInsertionEffect:Sd,useMemo:Sd,useReducer:Sd,useRef:Sd,useState:Sd,useDebugValue:Sd,useDeferredValue:Sd,useTransition:Sd,useSyncExternalStore:Sd,useId:Sd,useHostTransitionStatus:Sd,useFormState:Sd,useActionState:Sd,useOptimistic:Sd,useMemoCache:Sd,useCacheRefresh:Sd},pm={readContext:yl,use:lf,useCallback:function(e,t){return af().memoizedState=[e,t===void 0?null:t],e},useContext:yl,useEffect:fp,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),up(4194308,4,gp.bind(null,t,e),n)},useLayoutEffect:function(e,t){return up(4194308,4,e,t)},useInsertionEffect:function(e,t){up(4,2,e,t)},useMemo:function(e,t){var n=af();t=t===void 0?null:t;var r=e();if(_d){rt(!0);try{e()}finally{rt(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=af();if(n!==void 0){var i=n(t);if(_d){rt(!0);try{n(t)}finally{rt(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=am.bind(null,H,e),[r.memoizedState,e]},useRef:function(e){var t=af();return e={current:e},t.memoizedState=e},useState:function(e){e=xf(e);var t=e.queue,n=om.bind(null,H,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:vp,useDeferredValue:function(e,t){return xp(af(),e,t)},useTransition:function(){var e=xf(!1);return e=Cp.bind(null,H,e.queue,!0,!1),af().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=H,a=af();if(Tc){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),Y===null)throw Error(i(349));Z&124||gf(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,fp(vf.bind(null,r,o,e),[e]),r.flags|=2048,sp(9,cp(),_f.bind(null,r,o,n,t),null),n},useId:function(){var e=af(),t=Y.identifierPrefix;if(Tc){var n=R,r=xc;n=(r&~(1<<32-it(r)-1)).toString(32)+n,t=`«`+t+`R`+n,n=vd++,0<n&&(t+=`H`+n.toString(32)),t+=`»`}else n=xd++,t=`«`+t+`r`+n.toString(32)+`»`;return e.memoizedState=t},useHostTransitionStatus:tm,useFormState:np,useActionState:np,useOptimistic:function(e){var t=af();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=cm.bind(null,H,!0,n),n.dispatch=t,[e,t]},useMemoCache:uf,useCacheRefresh:function(){return af().memoizedState=im.bind(null,H)}},mm={readContext:yl,use:lf,useCallback:yp,useContext:yl,useEffect:pp,useImperativeHandle:_p,useInsertionEffect:mp,useLayoutEffect:hp,useMemo:bp,useReducer:ff,useRef:lp,useState:function(){return ff(df)},useDebugValue:vp,useDeferredValue:function(e,t){return Sp(of(),md.memoizedState,e,t)},useTransition:function(){var e=ff(df)[0],t=of().memoizedState;return[typeof e==`boolean`?e:cf(e),t]},useSyncExternalStore:hf,useId:nm,useHostTransitionStatus:tm,useFormState:rp,useActionState:rp,useOptimistic:function(e,t){return W(of(),md,e,t)},useMemoCache:uf,useCacheRefresh:rm},hm={readContext:yl,use:lf,useCallback:yp,useContext:yl,useEffect:pp,useImperativeHandle:_p,useInsertionEffect:mp,useLayoutEffect:hp,useMemo:bp,useReducer:mf,useRef:lp,useState:function(){return mf(df)},useDebugValue:vp,useDeferredValue:function(e,t){var n=of();return md===null?xp(n,e,t):Sp(n,md.memoizedState,e,t)},useTransition:function(){var e=mf(df)[0],t=of().memoizedState;return[typeof e==`boolean`?e:cf(e),t]},useSyncExternalStore:hf,useId:nm,useHostTransitionStatus:tm,useFormState:op,useActionState:op,useOptimistic:function(e,t){var n=of();return md===null?(n.baseState=e,[e,n.queue.dispatch]):W(n,md,e,t)},useMemoCache:uf,useCacheRefresh:rm},gm=null,_m=0;function vm(e){var t=_m;return _m+=1,gm===null&&(gm=[]),yu(gm,e,t)}function ym(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function bm(e,t){throw t.$$typeof===f?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function xm(e){return(0,e._init)(e._payload)}function Sm(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=cc(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate)===null||(r=r.index)<n?(t.flags|=67108866,n):r:(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=67108866),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=fc(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===_?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===D&&xm(i)===t.type)?(t=a(t,n.props),ym(t,n),t.return=e,t):(t=uc(n.type,n.key,n.props,null,e.mode,r),ym(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=pc(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=dc(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=fc(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case m:return n=uc(t.type,t.key,t.props,null,e.mode,n),ym(n,t),n.return=e,n;case g:return t=pc(t,e.mode,n),t.return=e,t;case D:return t=(0,t._init)(t._payload),f(e,t,n)}if(j(t)||A(t))return t=dc(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,vm(t),n);if(t.$$typeof===S)return f(e,bl(e,t),n);bm(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case m:return n.key===i?l(e,t,n,r):null;case g:return n.key===i?u(e,t,n,r):null;case D:return i=n._init,n=i(n._payload),p(e,t,n,r)}if(j(n)||A(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,vm(n),r);if(n.$$typeof===S)return p(e,t,bl(e,n),r);bm(e,n)}return null}function h(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case m:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case g:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case D:return r=(0,r._init)(r._payload),h(e,t,n,r,i)}if(j(r)||A(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return h(e,t,n,vm(r),i);if(r.$$typeof===S)return h(e,t,n,bl(t,r),i);bm(t,r)}return null}function v(i,a,s,c){for(var l=null,u=null,d=a,m=a=0,g=null;d!==null&&m<s.length;m++){d.index>m?(g=d,d=null):g=d.sibling;var _=p(i,d,s[m],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,m),u===null?l=_:u.sibling=_,u=_,d=g}if(m===s.length)return n(i,d),Tc&&Sc(i,m),l;if(d===null){for(;m<s.length;m++)(d=f(i,s[m],c))!==null&&(a=o(d,a,m),u===null?l=d:u.sibling=d,u=d);return Tc&&Sc(i,m),l}for(d=r(d);m<s.length;m++)(g=h(d,i,m,s[m],c))!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?m:g.key),a=o(g,a,m),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),Tc&&Sc(i,m),l}function y(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,m=s,g=s=0,_=null,v=c.next();m!==null&&!v.done;g++,v=c.next()){m.index>g?(_=m,m=null):_=m.sibling;var y=p(a,m,v.value,l);if(y===null){m===null&&(m=_);break}e&&m&&y.alternate===null&&t(a,m),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,m=_}if(v.done)return n(a,m),Tc&&Sc(a,g),u;if(m===null){for(;!v.done;g++,v=c.next())(v=f(a,v.value,l))!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return Tc&&Sc(a,g),u}for(m=r(m);!v.done;g++,v=c.next())(v=h(m,a,g,v.value,l))!==null&&(e&&v.alternate!==null&&m.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&m.forEach(function(e){return t(a,e)}),Tc&&Sc(a,g),u}function b(e,r,o,c){if(typeof o==`object`&&o&&o.type===_&&o.key===null&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case m:e:{for(var l=o.key;r!==null;){if(r.key===l){if((l=o.type)===_){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===D&&xm(l)===r.type){n(e,r.sibling),c=a(r,o.props),ym(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===_?(c=dc(o.props.children,e.mode,c,o.key),c.return=e,e=c):(c=uc(o.type,o.key,o.props,null,e.mode,c),ym(c,o),c.return=e,e=c)}return s(e);case g:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=pc(o,e.mode,c),c.return=e,e=c}return s(e);case D:return l=o._init,o=l(o._payload),b(e,r,o,c)}if(j(o))return v(e,r,o,c);if(A(o)){if(typeof(l=A(o))!=`function`)throw Error(i(150));return o=l.call(o),y(e,r,o,c)}if(typeof o.then==`function`)return b(e,r,vm(o),c);if(o.$$typeof===S)return b(e,r,bl(e,o),c);bm(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=fc(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{_m=0;var i=b(e,t,n,r);return gm=null,i}catch(t){if(t===pu||t===hu)throw t;var a=oc(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Cm=Sm(!0),wm=Sm(!1),Tm=ae(null),Em=null;function eh(e){var t=e.alternate;I(rh,rh.current&1),I(Tm,e),Em===null&&(t===null||cd.current!==null||t.memoizedState!==null)&&(Em=e)}function th(e){if(e.tag===22){if(I(rh,rh.current),I(Tm,e),Em===null){var t=e.alternate;t!==null&&t.memoizedState!==null&&(Em=e)}}else G(e)}function G(){I(rh,rh.current),I(Tm,Tm.current)}function nh(e){F(Tm),Em===e&&(Em=null),F(rh)}var rh=ae(0);function ih(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&((n=n.dehydrated)===null||n.data===`$?`||u4(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function ah(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:u({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var oh={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=w0(),i=Eu(r);i.payload=t,n!=null&&(i.callback=n),(t=ed(e,i,r))!==null&&(E0(t,e,r),td(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=w0(),i=Eu(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),(t=ed(e,i,r))!==null&&(E0(t,e,r),td(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=w0(),r=Eu(n);r.tag=2,t!=null&&(r.callback=t),(t=ed(e,r,n))!==null&&(E0(t,e,n),td(t,e,n))}};function sh(e,t,n,r,i,a,o){return typeof(e=e.stateNode).shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!bo(n,r)||!bo(i,a):!0}function ch(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&oh.enqueueReplaceState(t,t.state,null)}function lh(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=u({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}var uh=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function dh(e){uh(e)}function fh(e){console.error(e)}function ph(e){uh(e)}function mh(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function hh(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function gh(e,t,n){return n=Eu(n),n.tag=3,n.payload={element:null},n.callback=function(){mh(e,t)},n}function _h(e){return e=Eu(e),e.tag=3,e}function vh(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){hh(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){hh(t,n,r),typeof i!=`function`&&(m0===null?m0=new Set([this]):m0.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function yh(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if((t=n.alternate)!==null&&gl(t,n,a,!0),(n=Tm.current)!==null){switch(n.tag){case 13:return Em===null?uv():n.alternate===null&&n0===0&&(n0=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===gu?n.flags|=16384:((t=n.updateQueue)===null?n.updateQueue=new Set([r]):t.add(r),ny(e,r,a)),!1;case 22:return n.flags|=65536,r===gu?n.flags|=16384:((t=n.updateQueue)===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue)===null?t.retryQueue=new Set([r]):n.add(r),ny(e,r,a)),!1}throw Error(i(435,n.tag))}return ny(e,r,a),uv(),!1}if(Tc)return(t=Tm.current)===null?(r!==tl&&(t=Error(i(423),{cause:r}),cl(xs(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=xs(r,n),a=gh(e.stateNode,r,a),nd(e,a),n0!==4&&(n0=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==tl&&(e=Error(i(422),{cause:r}),cl(xs(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=xs(o,n),c0===null?c0=[o]:c0.push(o),n0!==4&&(n0=2),t===null)return!0;r=xs(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=gh(n.stateNode,r,e),nd(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(m0===null||!m0.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=_h(a),vh(a,e,n,r),nd(n,a),!1}n=n.return}while(n!==null);return!1}var bh=Error(i(461)),xh=!1;function Sh(e,t,n,r){t.child=e===null?wm(t,null,n,r):Cm(t,e.child,n,r)}function Ch(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return vl(t),r=wd(e,t,n,o,a,i),s=tf(),e!==null&&!xh?(nf(e,t,i),gg(e,t,i)):(Tc&&s&&z(t),t.flags|=1,Sh(e,t,r,i),t.child)}function wh(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!sc(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Th(e,t,a,r,i)):(e=uc(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!_g(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?bo:n,n(o,r)&&e.ref===t.ref)return gg(e,t,i)}return t.flags|=1,e=cc(a,r),e.ref=t.ref,e.return=t,t.child=e}function Th(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(bo(a,r)&&e.ref===t.ref){if(xh=!1,t.pendingProps=r=a,_g(e,i))e.flags&131072&&(xh=!0);else return t.lanes=e.lanes,gg(e,t,i)}}return ng(e,t,n,r,i)}function Eh(e,t,n){var r=t.pendingProps,i=r.children,a=e===null?null:e.memoizedState;if(r.mode===`hidden`){if(t.flags&128){if(r=a===null?n:a.baseLanes|n,e!==null){for(i=t.child=e.child,a=0;i!==null;)a=a|i.lanes|i.childLanes,i=i.sibling;t.childLanes=a&~r}else t.childLanes=0,t.child=null;return eg(e,t,r,n)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&du(t,a===null?null:a.cachePool),a===null?dd():ud(t,a),th(t);else return t.lanes=t.childLanes=536870912,eg(e,t,a===null?n:a.baseLanes|n,n)}else a===null?(e!==null&&du(t,null),dd(),G(t)):(du(t,a.cachePool),ud(t,a),G(t),t.memoizedState=null);return Sh(e,t,i,n),t.child}function eg(e,t,n,r){var i=uu();return i=i===null?null:{parent:Tl._currentValue,pool:i},t.memoizedState={baseLanes:n,cachePool:i},e!==null&&du(t,null),dd(),th(t),e!==null&&gl(e,t,r,!0),null}function tg(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function ng(e,t,n,r,i){return vl(t),n=wd(e,t,n,r,void 0,i),r=tf(),e!==null&&!xh?(nf(e,t,i),gg(e,t,i)):(Tc&&r&&z(t),t.flags|=1,Sh(e,t,n,i),t.child)}function rg(e,t,n,r,i,a){return vl(t),t.updateQueue=null,n=Ed(t,r,n,i),Td(e),r=tf(),e!==null&&!xh?(nf(e,t,a),gg(e,t,a)):(Tc&&r&&z(t),t.flags|=1,Sh(e,t,n,a),t.child)}function ig(e,t,n,r,i){if(vl(t),t.stateNode===null){var a=ic,o=n.contextType;typeof o==`object`&&o&&(a=yl(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=oh,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},wu(t),o=n.contextType,a.context=typeof o==`object`&&o?yl(o):ic,a.state=t.memoizedState,typeof(o=n.getDerivedStateFromProps)==`function`&&(ah(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&oh.enqueueReplaceState(a,a.state,null),ad(t,r,a,i),id(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=lh(n,s);a.props=c;var l=a.context,u=n.contextType;o=ic,typeof u==`object`&&u&&(o=yl(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&ch(t,a,r,o),Cu=!1;var f=t.memoizedState;a.state=f,ad(t,r,a,i),id(),l=t.memoizedState,s||f!==l||Cu?(typeof d==`function`&&(ah(t,n,d,r),l=t.memoizedState),(c=Cu||sh(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,Tu(e,t),o=t.memoizedProps,u=lh(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=ic,typeof l==`object`&&l&&(c=yl(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&ch(t,a,r,c),Cu=!1,f=t.memoizedState,a.state=f,ad(t,r,a,i),id();var p=t.memoizedState;o!==d||f!==p||Cu||e!==null&&e.dependencies!==null&&_l(e.dependencies)?(typeof s==`function`&&(ah(t,n,s,r),p=t.memoizedState),(u=Cu||sh(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&_l(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,tg(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Cm(t,e.child,null,i),t.child=Cm(t,null,n,i)):Sh(e,t,n,i),t.memoizedState=a.state,e=t.child):e=gg(e,t,i),e}function ag(e,t,n,r){return ol(),t.flags|=256,Sh(e,t,n,r),t.child}var og={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function sg(e){return{baseLanes:e,cachePool:fu()}}function cg(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=o0),e}function lg(e,t,n){var r=t.pendingProps,a=!1,o=!!(t.flags&128),s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:!!(rh.current&2)),s&&(a=!0,t.flags&=-129),s=!!(t.flags&32),t.flags&=-33,e===null){if(Tc){if(a?eh(t):G(t),Tc){var c=wc,l;if(l=c){e:{for(l=c,c=el;l.nodeType!==8;)if(!c||(l=f4(l.nextSibling))===null){c=null;break e}c=l}c===null?l=!1:(t.memoizedState={dehydrated:c,treeContext:bc===null?null:{id:xc,overflow:R},retryLane:536870912,hydrationErrors:null},l=oc(18,null,null,0),l.stateNode=c,l.return=t,t.child=l,V=t,wc=null,l=!0)}l||nl(t)}if((c=t.memoizedState)!==null&&(c=c.dehydrated)!==null)return u4(c)?t.lanes=32:t.lanes=536870912,null;nh(t)}return c=r.children,r=r.fallback,a?(G(t),a=t.mode,c=dg({mode:`hidden`,children:c},a),r=dc(r,a,n,null),c.return=t,r.return=t,c.sibling=r,t.child=c,a=t.child,a.memoizedState=sg(n),a.childLanes=cg(e,s,n),t.memoizedState=og,r):(eh(t),ug(t,c))}if((l=e.memoizedState)!==null&&(c=l.dehydrated)!==null){if(o)t.flags&256?(eh(t),t.flags&=-257,t=fg(e,t,n)):t.memoizedState===null?(G(t),a=r.fallback,c=t.mode,r=dg({mode:`visible`,children:r.children},c),a=dc(a,c,n,null),a.flags|=2,r.return=t,a.return=t,r.sibling=a,t.child=r,Cm(t,e.child,null,n),r=t.child,r.memoizedState=sg(n),r.childLanes=cg(e,s,n),t.memoizedState=og,t=a):(G(t),t.child=e.child,t.flags|=128,t=null);else if(eh(t),u4(c)){if(s=c.nextSibling&&c.nextSibling.dataset)var u=s.dgst;s=u,r=Error(i(419)),r.stack=``,r.digest=s,cl({value:r,source:null,stack:null}),t=fg(e,t,n)}else if(xh||gl(e,t,n,!1),s=(n&e.childLanes)!==0,xh||s){if((s=Y)!==null&&(r=n&-n,r=r&42?1:bt(r),(r=(r&(s.suspendedLanes|n))===0?r:0)!==0&&r!==l.retryLane))throw l.retryLane=r,tc(e,r),E0(s,e,r),bh;c.data===`$?`||uv(),t=fg(e,t,n)}else c.data===`$?`?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,wc=f4(c.nextSibling),V=t,Tc=!0,Ec=null,el=!1,e!==null&&(vc[yc++]=xc,vc[yc++]=R,vc[yc++]=bc,xc=e.id,R=e.overflow,bc=t),t=ug(t,r.children),t.flags|=4096);return t}return a?(G(t),a=r.fallback,c=t.mode,l=e.child,u=l.sibling,r=cc(l,{mode:`hidden`,children:r.children}),r.subtreeFlags=l.subtreeFlags&65011712,u===null?(a=dc(a,c,n,null),a.flags|=2):a=cc(u,a),a.return=t,r.return=t,r.sibling=a,t.child=r,r=a,a=t.child,(c=e.child.memoizedState)===null?c=sg(n):((l=c.cachePool)===null?l=fu():(u=Tl._currentValue,l=l.parent===u?l:{parent:u,pool:u}),c={baseLanes:c.baseLanes|n,cachePool:l}),a.memoizedState=c,a.childLanes=cg(e,s,n),t.memoizedState=og,r):(eh(t),n=e.child,e=n.sibling,n=cc(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&((s=t.deletions)===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function ug(e,t){return t=dg({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function dg(e,t){return e=oc(22,e,null,t),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function fg(e,t,n){return Cm(t,e.child,null,n),e=ug(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function pg(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ml(e.return,t,n)}function mg(e,t,n,r,i){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=r,a.tail=n,a.tailMode=i)}function hg(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;if(Sh(e,t,r.children,n),(r=rh.current)&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&pg(e,n,t);else if(e.tag===19)pg(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}switch(I(rh,r),i){case`forwards`:for(n=t.child,i=null;n!==null;)(e=n.alternate)!==null&&ih(e)===null&&(i=n),n=n.sibling;(n=i)===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),mg(t,!1,i,n,a);break;case`backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if((e=i.alternate)!==null&&ih(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}mg(t,!0,n,null,a);break;case`together`:mg(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function gg(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),r0|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(gl(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=cc(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=cc(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function _g(e,t){return(e.lanes&t)!==0||!!((e=e.dependencies)!==null&&_l(e))}function vg(e,t,n){switch(t.tag){case 3:ue(t,t.stateNode.containerInfo),fl(t,Tl,e.memoizedState.cache),ol();break;case 27:case 5:fe(t);break;case 4:ue(t,t.stateNode.containerInfo);break;case 10:fl(t,t.type,t.memoizedProps.value);break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(eh(t),(e=gg(e,t,n))===null?null:e.sibling):lg(e,t,n):(eh(t),t.flags|=128,null);eh(t);break;case 19:var i=!!(e.flags&128);if(r=(n&t.childLanes)!==0,r||=(gl(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return hg(e,t,n);t.flags|=128}if((i=t.memoizedState)!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),I(rh,rh.current),r)break;return null;case 22:case 23:return t.lanes=0,Eh(e,t,n);case 24:fl(t,Tl,e.memoizedState.cache)}return gg(e,t,n)}function yg(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)xh=!0;else{if(!_g(e,n)&&!(t.flags&128))return xh=!1,vg(e,t,n);xh=!!(e.flags&131072)}}else xh=!1,Tc&&t.flags&1048576&&Cc(t,_c,t.index);switch(t.lanes=0,t.tag){case 16:e:{e=t.pendingProps;var r=t.elementType,a=r._init;if(r=a(r._payload),t.type=r,typeof r==`function`)sc(r)?(e=lh(r,e),t.tag=1,t=ig(null,t,r,e,n)):(t.tag=0,t=ng(null,t,r,e,n));else{if(r!=null){if((a=r.$$typeof)===C){t.tag=11,t=Ch(null,t,r,e,n);break e}if(a===E){t.tag=14,t=wh(null,t,r,e,n);break e}}throw t=ne(r)||r,Error(i(306,t,``))}}return t;case 0:return ng(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=lh(r,t.pendingProps),ig(e,t,r,a,n);case 3:e:{if(ue(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,Tu(e,t),ad(t,r,null,n);var s=t.memoizedState;if(r=s.cache,fl(t,Tl,r),r!==o.cache&&hl(t,[Tl],n,!0),id(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=ag(e,t,r,n);break e}if(r!==a){a=xs(Error(i(424)),t),cl(a),t=ag(e,t,r,n);break e}for(e=(e=t.stateNode.containerInfo).nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,wc=f4(e.firstChild),V=t,Tc=!0,Ec=null,el=!0,n=wm(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(ol(),r===a){t=gg(e,t,n);break e}Sh(e,t,r,n)}t=t.child}return t;case 26:return tg(e,t),e===null?(n=C4(t.type,null,t.pendingProps,null))?t.memoizedState=n:Tc||(n=t.type,e=t.pendingProps,r=S2(ce.current).createElement(n),r[Tt]=t,r[Et]=e,v2(r,n,e),fn(r),t.stateNode=r):t.memoizedState=C4(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return fe(t),e===null&&Tc&&(r=t.stateNode=h4(t.type,t.pendingProps,ce.current),V=t,el=!0,a=wc,a4(t.type)?(p4=a,wc=f4(r.firstChild)):wc=a),Sh(e,t,t.pendingProps.children,n),tg(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Tc&&((a=r=wc)&&((r=c4(r,t.type,t.pendingProps,el))===null?a=!1:(t.stateNode=r,V=t,wc=f4(r.firstChild),el=!1,a=!0)),a||nl(t)),fe(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,T2(a,o)?r=null:s!==null&&T2(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=wd(e,t,ef,null,null,n),b3._currentValue=a),tg(e,t),Sh(e,t,r,n),t.child;case 6:return e===null&&Tc&&((e=n=wc)&&((n=l4(n,t.pendingProps,el))===null?e=!1:(t.stateNode=n,V=t,wc=null,e=!0)),e||nl(t)),null;case 13:return lg(e,t,n);case 4:return ue(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Cm(t,null,r,n):Sh(e,t,r,n),t.child;case 11:return Ch(e,t,t.type,t.pendingProps,n);case 7:return Sh(e,t,t.pendingProps,n),t.child;case 8:case 12:return Sh(e,t,t.pendingProps.children,n),t.child;case 10:return r=t.pendingProps,fl(t,t.type,r.value),Sh(e,t,r.children,n),t.child;case 9:return a=t.type._context,r=t.pendingProps.children,vl(t),a=yl(a),r=r(a),t.flags|=1,Sh(e,t,r,n),t.child;case 14:return wh(e,t,t.type,t.pendingProps,n);case 15:return Th(e,t,t.type,t.pendingProps,n);case 19:return hg(e,t,n);case 31:return r=t.pendingProps,n=t.mode,r={mode:r.mode,children:r.children},e===null?(n=dg(r,n),n.ref=t.ref,t.child=n,n.return=t,t=n):(n=cc(e.child,r),n.ref=t.ref,t.child=n,n.return=t,t=n),t;case 22:return Eh(e,t,n);case 24:return vl(t),r=yl(Tl),e===null?((a=uu())===null&&(a=Y,o=El(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},wu(t),fl(t,Tl,a)):((e.lanes&n)!==0&&(Tu(e,t),ad(t,null,null,n),id()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,fl(t,Tl,r),r!==a.cache&&hl(t,[Tl],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),fl(t,Tl,r))),Sh(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function bg(e){e.flags|=4}function xg(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!d3(t)){if((t=Tm.current)!==null&&((Z&4194048)===Z?Em!==null:(Z&62914560)!==Z&&!(Z&536870912)||t!==Em))throw bu=gu,mu;e.flags|=8192}}function Sg(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:mt(),e.lanes|=t,s0|=t)}function Cg(e,t){if(!Tc)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function wg(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&65011712,r|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Tg(e,t,n){var r=t.pendingProps;switch(B(t),t.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return wg(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),pl(Tl),de(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(al(t)?bg(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,sl())),wg(t),null;case 26:return n=t.memoizedState,e===null?(bg(t),n===null?(wg(t),t.flags&=-16777217):(wg(t),xg(t,n))):n?n===e.memoizedState?(wg(t),t.flags&=-16777217):(bg(t),wg(t),xg(t,n)):(e.memoizedProps!==r&&bg(t),wg(t),t.flags&=-16777217),null;case 27:pe(t),n=ce.current;var a=t.type;if(e!==null&&t.stateNode!=null)e.memoizedProps!==r&&bg(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return wg(t),null}e=oe.current,al(t)?rl(t,e):(e=h4(a,r,n),t.stateNode=e,bg(t))}return wg(t),null;case 5:if(pe(t),n=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&bg(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return wg(t),null}if(e=oe.current,al(t))rl(t,e);else{switch(a=S2(ce.current),e){case 1:e=a.createElementNS(`http://www.w3.org/2000/svg`,n);break;case 2:e=a.createElementNS(`http://www.w3.org/1998/Math/MathML`,n);break;default:switch(n){case`svg`:e=a.createElementNS(`http://www.w3.org/2000/svg`,n);break;case`math`:e=a.createElementNS(`http://www.w3.org/1998/Math/MathML`,n);break;case`script`:e=a.createElement(`div`),e.innerHTML=`<script><\/script>`,e=e.removeChild(e.firstChild);break;case`select`:e=typeof r.is==`string`?a.createElement(`select`,{is:r.is}):a.createElement(`select`),r.multiple?e.multiple=!0:r.size&&(e.size=r.size);break;default:e=typeof r.is==`string`?a.createElement(n,{is:r.is}):a.createElement(n)}}e[Tt]=t,e[Et]=r;e:for(a=t.child;a!==null;){if(a.tag===5||a.tag===6)e.appendChild(a.stateNode);else if(a.tag!==4&&a.tag!==27&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===t)break;for(;a.sibling===null;){if(a.return===null||a.return===t)break e;a=a.return}a.sibling.return=a.return,a=a.sibling}switch(t.stateNode=e,v2(e,n,r),n){case`button`:case`input`:case`select`:case`textarea`:e=!!r.autoFocus;break;case`img`:e=!0;break;default:e=!1}e&&bg(t)}}return wg(t),t.flags&=-16777217,null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&bg(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=ce.current,al(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,(a=V)!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[Tt]=t,(e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||m2(e.nodeValue,n)))||nl(t)}else e=S2(e).createTextNode(r),e[Tt]=t,t.stateNode=e}return wg(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=al(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,!(a=a===null?null:a.dehydrated))throw Error(i(317));a[Tt]=t}else ol(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;wg(t),a=!1}else a=sl(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(nh(t),t):(nh(t),null)}if(nh(t),t.flags&128)return t.lanes=n,t;if(n=r!==null,e=e!==null&&e.memoizedState!==null,n){r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool);var o=null;r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)}return n!==e&&n&&(t.child.flags|=8192),Sg(t,t.updateQueue),wg(t),null;case 4:return de(),e===null&&i2(t.stateNode.containerInfo),wg(t),null;case 10:return pl(t.type),wg(t),null;case 19:if(F(rh),(a=t.memoizedState)===null)return wg(t),null;if(r=!!(t.flags&128),(o=a.rendering)===null){if(r)Cg(a,!1);else{if(n0!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if((o=ih(e))!==null){for(t.flags|=128,Cg(a,!1),e=o.updateQueue,t.updateQueue=e,Sg(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)lc(n,e),n=n.sibling;return I(rh,rh.current&1|2),t.child}e=e.sibling}a.tail!==null&&ye()>f0&&(t.flags|=128,r=!0,Cg(a,!1),t.lanes=4194304)}}else{if(!r){if((e=ih(o))!==null){if(t.flags|=128,r=!0,e=e.updateQueue,t.updateQueue=e,Sg(t,e),Cg(a,!0),a.tail===null&&a.tailMode===`hidden`&&!o.alternate&&!Tc)return wg(t),null}else 2*ye()-a.renderingStartTime>f0&&n!==536870912&&(t.flags|=128,r=!0,Cg(a,!1),t.lanes=4194304)}a.isBackwards?(o.sibling=t.child,t.child=o):((e=a.last)===null?t.child=o:e.sibling=o,a.last=o)}return a.tail===null?(wg(t),null):(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=ye(),t.sibling=null,e=rh.current,I(rh,r?e&1|2:e&1),t);case 22:case 23:return nh(t),fd(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(wg(t),t.subtreeFlags&6&&(t.flags|=8192)):wg(t),(n=t.updateQueue)!==null&&Sg(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&F(lu),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),pl(Tl),wg(t),null;case 25:case 30:return null}throw Error(i(156,t.tag))}function Eg(e,t){switch(B(t),t.tag){case 1:return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 3:return pl(Tl),de(),(e=t.flags)&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return pe(t),null;case 13:if(nh(t),(e=t.memoizedState)!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));ol()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 19:return F(rh),null;case 4:return de(),null;case 10:return pl(t.type),null;case 22:case 23:return nh(t),fd(),e!==null&&F(lu),(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 24:return pl(Tl),null;default:return null}}function e_(e,t){switch(B(t),t.tag){case 3:pl(Tl),de();break;case 26:case 27:case 5:pe(t);break;case 4:de();break;case 13:nh(t);break;case 19:F(rh);break;case 10:pl(t.type);break;case 22:case 23:nh(t),fd(),e!==null&&F(lu);break;case 24:pl(Tl)}}function t_(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){ty(t,t.return,e)}}function n_(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){ty(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){ty(t,t.return,e)}}function r_(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{sd(t,n)}catch(t){ty(e,e.return,t)}}}function i_(e,t,n){n.props=lh(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){ty(e,t,n)}}function a_(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){ty(e,t,n)}}function o_(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){ty(e,t,n)}finally{e.refCleanup=null,(e=e.alternate)!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){ty(e,t,n)}else n.current=null}}function s_(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){ty(e,e.return,t)}}function c_(e,t,n){try{var r=e.stateNode;y2(r,e.type,n,t),r[Et]=t}catch(t){ty(e,e.return,t)}}function l_(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&a4(e.type)||e.tag===4}function u_(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||l_(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&a4(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function d_(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(e,t):((t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).appendChild(e),(n=n._reactRootContainer)!=null||t.onclick!==null||(t.onclick=h2));else if(r!==4&&(r===27&&a4(e.type)&&(n=e.stateNode,t=null),(e=e.child)!==null))for(d_(e,t,n),e=e.sibling;e!==null;)d_(e,t,n),e=e.sibling}function f_(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(r===27&&a4(e.type)&&(n=e.stateNode),(e=e.child)!==null))for(f_(e,t,n),e=e.sibling;e!==null;)f_(e,t,n),e=e.sibling}function p_(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);v2(t,r,n),t[Tt]=e,t[Et]=n}catch(t){ty(e,e.return,t)}}var m_=!1,h_=!1,g_=!1,__=typeof WeakSet==`function`?WeakSet:Set,v_=null;function y_(e,t){if(e=e.containerInfo,b2=e6,e=wo(e),To(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==n||a!==0&&f.nodeType!==3||(c=s+a),f!==o||r!==0&&f.nodeType!==3||(l=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===n&&++u===a&&(c=s),p===o&&++d===r&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(x2={focusedElem:e,selectionRange:n},e6=!1,v_=t;v_!==null;)if(t=v_,e=t.child,t.subtreeFlags&1024&&e!==null)e.return=t,v_=e;else for(;v_!==null;){switch(t=v_,o=t.alternate,e=t.flags,t.tag){case 0:case 11:case 15:break;case 1:if(e&1024&&o!==null){e=void 0,n=t,a=o.memoizedProps,o=o.memoizedState,r=n.stateNode;try{var h=lh(n.type,a,n.elementType===n.type);e=r.getSnapshotBeforeUpdate(h,o),r.__reactInternalSnapshotBeforeUpdate=e}catch(e){ty(n,n.return,e)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,(n=e.nodeType)===9)s4(e);else if(n===1)switch(e.nodeName){case`HEAD`:case`HTML`:case`BODY`:s4(e);break;default:e.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(i(163))}if((e=t.sibling)!==null){e.return=t.return,v_=e;break}v_=t.return}}function b_(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:o1(e,n),r&4&&t_(5,n);break;case 1:if(o1(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){ty(n,n.return,e)}else{var i=lh(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){ty(n,n.return,e)}}}r&64&&r_(n),r&512&&a_(n,n.return);break;case 3:if(o1(e,n),r&64&&(e=n.updateQueue)!==null){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{sd(e,t)}catch(e){ty(n,n.return,e)}}break;case 27:t===null&&r&4&&p_(n);case 26:case 5:o1(e,n),t===null&&r&4&&s_(n),r&512&&a_(n,n.return);break;case 12:o1(e,n);break;case 13:o1(e,n),r&4&&T_(e,n),r&64&&(e=n.memoizedState)!==null&&(e=e.dehydrated)!==null&&(n=ay.bind(null,n),d4(e,n));break;case 22:if(!(r=n.memoizedState!==null||m_)){t=t!==null&&t.memoizedState!==null||h_,i=m_;var a=h_;m_=r,(h_=t)&&!a?c1(e,n,!!(n.subtreeFlags&8772)):o1(e,n),m_=i,h_=a}break;case 30:break;default:o1(e,n)}}function x_(e){var t=e.alternate;t!==null&&(e.alternate=null,x_(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode)!==null&&sn(t),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var S_=null,K=!1;function C_(e,t,n){for(n=n.child;n!==null;)w_(e,t,n),n=n.sibling}function w_(e,t,n){if(nt&&typeof nt.onCommitFiberUnmount==`function`)try{nt.onCommitFiberUnmount(tt,n)}catch{}switch(n.tag){case 26:h_||o_(n,t),C_(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode).parentNode.removeChild(n);break;case 27:h_||o_(n,t);var r=S_,i=K;a4(n.type)&&(S_=n.stateNode,K=!1),C_(e,t,n),g4(n.stateNode),S_=r,K=i;break;case 5:h_||o_(n,t);case 6:if(r=S_,i=K,S_=null,C_(e,t,n),S_=r,K=i,S_!==null){if(K)try{(S_.nodeType===9?S_.body:S_.nodeName===`HTML`?S_.ownerDocument.body:S_).removeChild(n.stateNode)}catch(e){ty(n,t,e)}else try{S_.removeChild(n.stateNode)}catch(e){ty(n,t,e)}}break;case 18:S_!==null&&(K?(e=S_,o4(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),E6(e)):o4(S_,n.stateNode));break;case 4:r=S_,i=K,S_=n.stateNode.containerInfo,K=!0,C_(e,t,n),S_=r,K=i;break;case 0:case 11:case 14:case 15:h_||n_(2,n,t),h_||n_(4,n,t),C_(e,t,n);break;case 1:h_||(o_(n,t),typeof(r=n.stateNode).componentWillUnmount==`function`&&i_(n,t,r)),C_(e,t,n);break;case 21:C_(e,t,n);break;case 22:h_=(r=h_)||n.memoizedState!==null,C_(e,t,n),h_=r;break;default:C_(e,t,n)}}function T_(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null&&(e=e.dehydrated)!==null)try{E6(e)}catch(e){ty(t,t.return,e)}}function E_(e){switch(e.tag){case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new __),t;case 22:return e=e.stateNode,(t=e._retryCache)===null&&(t=e._retryCache=new __),t;default:throw Error(i(435,e.tag))}}function e1(e,t){var n=E_(e);t.forEach(function(t){var r=oy.bind(null,e,t);n.has(t)||(n.add(t),t.then(r,r))})}function t1(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r],o=e,s=t,c=s;e:for(;c!==null;){switch(c.tag){case 27:if(a4(c.type)){S_=c.stateNode,K=!1;break e}break;case 5:S_=c.stateNode,K=!1;break e;case 3:case 4:S_=c.stateNode.containerInfo,K=!0;break e}c=c.return}if(S_===null)throw Error(i(160));w_(o,s,a),S_=null,K=!1,(o=a.alternate)!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13878)for(t=t.child;t!==null;)r1(t,e),t=t.sibling}var n1=null;function r1(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:t1(t,e),i1(e),r&4&&(n_(3,e,e.return),t_(3,e),n_(5,e,e.return));break;case 1:t1(t,e),i1(e),r&512&&(h_||n===null||o_(n,n.return)),r&64&&m_&&(e=e.updateQueue)!==null&&(r=e.callbacks)!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?r:n.concat(r));break;case 26:var a=n1;if(t1(t,e),i1(e),r&512&&(h_||n===null||o_(n,n.return)),r&4){var o=n===null?null:n.memoizedState;if(r=e.memoizedState,n===null){if(r===null){if(e.stateNode===null){e:{r=e.type,n=e.memoizedProps,a=a.ownerDocument||a;t:switch(r){case`title`:(!(o=a.getElementsByTagName(`title`)[0])||o[on]||o[Tt]||o.namespaceURI===`http://www.w3.org/2000/svg`||o.hasAttribute(`itemprop`))&&(o=a.createElement(r),a.head.insertBefore(o,a.querySelector(`head > title`))),v2(o,r,n),o[Tt]=e,fn(o),r=o;break e;case`link`:var s=c3(`link`,`href`,a).get(r+(n.href||``));if(s){for(var c=0;c<s.length;c++)if((o=s[c]).getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&o.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&o.getAttribute(`title`)===(n.title==null?null:n.title)&&o.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(c,1);break t}}o=a.createElement(r),v2(o,r,n),a.head.appendChild(o);break;case`meta`:if(s=c3(`meta`,`content`,a).get(r+(n.content||``))){for(c=0;c<s.length;c++)if((o=s[c]).getAttribute(`content`)===(n.content==null?null:``+n.content)&&o.getAttribute(`name`)===(n.name==null?null:n.name)&&o.getAttribute(`property`)===(n.property==null?null:n.property)&&o.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){s.splice(c,1);break t}}o=a.createElement(r),v2(o,r,n),a.head.appendChild(o);break;default:throw Error(i(468,r))}o[Tt]=e,fn(o),r=o}e.stateNode=r}else l3(a,e.type,e.stateNode)}else e.stateNode=r3(a,r,e.memoizedProps)}else o===r?r===null&&e.stateNode!==null&&c_(e,e.memoizedProps,n.memoizedProps):(o===null?n.stateNode!==null&&(n=n.stateNode).parentNode.removeChild(n):o.count--,r===null?l3(a,e.type,e.stateNode):r3(a,r,e.memoizedProps))}break;case 27:t1(t,e),i1(e),r&512&&(h_||n===null||o_(n,n.return)),n!==null&&r&4&&c_(e,e.memoizedProps,n.memoizedProps);break;case 5:if(t1(t,e),i1(e),r&512&&(h_||n===null||o_(n,n.return)),e.flags&32){a=e.stateNode;try{vr(a,``)}catch(t){ty(e,e.return,t)}}r&4&&e.stateNode!=null&&(a=e.memoizedProps,c_(e,a,n===null?a:n.memoizedProps)),r&1024&&(g_=!0);break;case 6:if(t1(t,e),i1(e),r&4){if(e.stateNode===null)throw Error(i(162));r=e.memoizedProps,n=e.stateNode;try{n.nodeValue=r}catch(t){ty(e,e.return,t)}}break;case 3:if(s3=null,a=n1,n1=y4(t.containerInfo),t1(t,e),n1=a,i1(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{E6(t.containerInfo)}catch(t){ty(e,e.return,t)}g_&&(g_=!1,a1(e));break;case 4:r=n1,n1=y4(e.stateNode.containerInfo),t1(t,e),i1(e),n1=r;break;case 12:t1(t,e),i1(e);break;case 13:t1(t,e),i1(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(d0=ye()),r&4&&(r=e.updateQueue)!==null&&(e.updateQueue=null,e1(e,r));break;case 22:a=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=m_,d=h_;if(m_=u||a,h_=d||l,t1(t,e),h_=d,m_=u,i1(e),r&8192)e:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(n===null||l||m_||h_||s1(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(o=l.stateNode,a)typeof(s=o.style).setProperty==`function`?s.setProperty(`display`,`none`,`important`):s.display=`none`;else{c=l.stateNode;var f=l.memoizedProps.style,p=f!=null&&f.hasOwnProperty(`display`)?f.display:null;c.style.display=p==null||typeof p==`boolean`?``:(``+p).trim()}}catch(e){ty(l,l.return,e)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=a?``:l.memoizedProps}catch(e){ty(l,l.return,e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(r=e.updateQueue)!==null&&(n=r.retryQueue)!==null&&(r.retryQueue=null,e1(e,n));break;case 19:t1(t,e),i1(e),r&4&&(r=e.updateQueue)!==null&&(e.updateQueue=null,e1(e,r));break;case 30:case 21:break;default:t1(t,e),i1(e)}}function i1(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(l_(r)){n=r;break}r=r.return}if(n==null)throw Error(i(160));switch(n.tag){case 27:var a=n.stateNode;f_(e,u_(e),a);break;case 5:var o=n.stateNode;n.flags&32&&(vr(o,``),n.flags&=-33),f_(e,u_(e),o);break;case 3:case 4:var s=n.stateNode.containerInfo;d_(e,u_(e),s);break;default:throw Error(i(161))}}catch(t){ty(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function a1(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;a1(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function o1(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)b_(e,t.alternate,t),t=t.sibling}function s1(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:n_(4,t,t.return),s1(t);break;case 1:o_(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==`function`&&i_(t,t.return,n),s1(t);break;case 27:g4(t.stateNode);case 26:case 5:o_(t,t.return),s1(t);break;case 22:t.memoizedState===null&&s1(t);break;default:s1(t)}e=e.sibling}}function c1(e,t,n){for(n&&=!!(t.subtreeFlags&8772),t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags;switch(a.tag){case 0:case 11:case 15:c1(i,a,n),t_(4,a);break;case 1:if(c1(i,a,n),r=a,typeof(i=r.stateNode).componentDidMount==`function`)try{i.componentDidMount()}catch(e){ty(r,r.return,e)}if(r=a,(i=r.updateQueue)!==null){var s=r.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)od(c[i],s)}catch(e){ty(r,r.return,e)}}n&&o&64&&r_(a),a_(a,a.return);break;case 27:p_(a);case 26:case 5:c1(i,a,n),n&&r===null&&o&4&&s_(a),a_(a,a.return);break;case 12:c1(i,a,n);break;case 13:c1(i,a,n),n&&o&4&&T_(i,a);break;case 22:a.memoizedState===null&&c1(i,a,n),a_(a,a.return);break;case 30:break;default:c1(i,a,n)}t=t.sibling}}function l1(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&eu(n))}function u1(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,e!=null&&eu(e))}function d1(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)f1(e,t,n,r),t=t.sibling}function f1(e,t,n,r){var i=t.flags;switch(t.tag){case 0:case 11:case 15:d1(e,t,n,r),i&2048&&t_(9,t);break;case 1:d1(e,t,n,r);break;case 3:d1(e,t,n,r),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,e!=null&&eu(e)));break;case 12:if(i&2048){d1(e,t,n,r),e=t.stateNode;try{var a=t.memoizedProps,o=a.id,s=a.onPostCommit;typeof s==`function`&&s(o,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){ty(t,t.return,e)}}else d1(e,t,n,r);break;case 13:d1(e,t,n,r);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState===null?a._visibility&2?d1(e,t,n,r):(a._visibility|=2,p1(e,t,n,r,!!(t.subtreeFlags&10256))):a._visibility&2?d1(e,t,n,r):m1(e,t),i&2048&&l1(o,t);break;case 24:d1(e,t,n,r),i&2048&&u1(t.alternate,t);break;default:d1(e,t,n,r)}}function p1(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256),t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:p1(a,o,s,c,i),t_(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,p1(a,o,s,c,i)):u._visibility&2?p1(a,o,s,c,i):m1(a,o),i&&l&2048&&l1(o.alternate,o);break;case 24:p1(a,o,s,c,i),i&&l&2048&&u1(o.alternate,o);break;default:p1(a,o,s,c,i)}t=t.sibling}}function m1(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:m1(n,r),i&2048&&l1(r.alternate,r);break;case 24:m1(n,r),i&2048&&u1(r.alternate,r);break;default:m1(n,r)}t=t.sibling}}var h1=8192;function g1(e){if(e.subtreeFlags&h1)for(e=e.child;e!==null;)_1(e),e=e.sibling}function _1(e){switch(e.tag){case 26:g1(e),e.flags&h1&&e.memoizedState!==null&&m3(n1,e.memoizedState,e.memoizedProps);break;case 5:g1(e);break;case 3:case 4:var t=n1;n1=y4(e.stateNode.containerInfo),g1(e),n1=t;break;case 22:e.memoizedState===null&&((t=e.alternate)!==null&&t.memoizedState!==null?(t=h1,h1=16777216,g1(e),h1=t):g1(e));break;default:g1(e)}}function v1(e){var t=e.alternate;if(t!==null&&(e=t.child)!==null){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function y1(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];v_=r,S1(r,e)}v1(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)b1(e),e=e.sibling}function b1(e){switch(e.tag){case 0:case 11:case 15:y1(e),e.flags&2048&&n_(9,e,e.return);break;case 3:case 12:y1(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,x1(e)):y1(e);break;default:y1(e)}}function x1(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];v_=r,S1(r,e)}v1(e)}for(e=e.child;e!==null;){switch((t=e).tag){case 0:case 11:case 15:n_(8,t,t.return),x1(t);break;case 22:(n=t.stateNode)._visibility&2&&(n._visibility&=-3,x1(t));break;default:x1(t)}e=e.sibling}}function S1(e,t){for(;v_!==null;){var n=v_;switch(n.tag){case 0:case 11:case 15:n_(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:eu(n.memoizedState.cache)}if((r=n.child)!==null)r.return=n,v_=r;else for(n=e;v_!==null;){r=v_;var i=r.sibling,a=r.return;if(x_(r),r===n){v_=null;break}if(i!==null){i.return=a,v_=i;break}v_=a}}}var C1={getCacheForType:function(e){var t=yl(Tl),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n}},q=typeof WeakMap==`function`?WeakMap:Map,J=0,Y=null,X=null,Z=0,Q=0,w1=null,T1=!1,E1=!1,e0=!1,t0=0,n0=0,r0=0,i0=0,a0=0,o0=0,s0=0,c0=null,l0=null,u0=!1,d0=0,f0=1/0,p0=null,m0=null,h0=0,g0=null,_0=null,v0=0,y0=0,b0=null,x0=null,S0=0,C0=null;function w0(){if(J&2&&Z!==0)return Z&-Z;if(M.T!==null){var e=ru;return e===0?by():e}return St()}function T0(){o0===0&&(o0=!(Z&536870912)||Tc?pt():536870912);var e=Tm.current;return e!==null&&(e.flags|=32),o0}function E0(e,t,n){(e===Y&&(Q===2||Q===9)||e.cancelPendingCommit!==null)&&(ov(e,0),rv(e,Z,o0,!1)),gt(e,n),J&2&&e===Y||(e===Y&&(!(J&2)&&(i0|=n),n0===4&&rv(e,Z,o0,!1)),py(e))}function ev(e,t,n){if(J&6)throw Error(i(327));var r=!n&&!(t&124)&&(t&e.expiredLanes)===0||dt(e,t),a=r?pv(e,t):dv(e,t,!0),o=r;do{if(a===0){E1&&!r&&rv(e,t,0,!1);break}if(n=e.current.alternate,o&&!nv(n))a=dv(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=c0;var l=c.current.memoizedState.isDehydrated;if(l&&(ov(c,s).flags|=256),(s=dv(c,s,!1))!==2){if(e0&&!l){c.errorRecoveryDisabledLanes|=o,i0|=o,a=4;break e}o=l0,l0=a,o!==null&&(l0===null?l0=o:l0.push.apply(l0,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){ov(e,0),rv(e,t,0,!0);break}e:{switch(r=e,o=a){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t)break;case 6:rv(r,t,o0,!T1);break e;case 2:l0=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=d0+300-ye(),10<a)){if(rv(r,t,o0,!T1),ut(r,0,!0)!==0)break e;r.timeoutHandle=e4(tv.bind(null,r,n,l0,p0,u0,t,o0,i0,s0,T1,o,2,-0,0),a);break e}tv(r,n,l0,p0,u0,t,o0,i0,s0,T1,o,0,-0,0)}break}}while(1);py(e)}function tv(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1,((d=t.subtreeFlags)&8192||(d&16785408)==16785408)&&(f3={stylesheets:null,count:0,unsuspend:p3},_1(t),(d=h3())!==null)?(e.cancelPendingCommit=d(bv.bind(null,e,t,a,n,r,i,o,s,c,u,1,f,p)),rv(e,a,o,!l)):bv(e,t,a,n,r,i,o,s,c)}function nv(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue)!==null&&(n=n.stores)!==null)for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!yo(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function rv(e,t,n,r){t&=~a0,t&=~i0,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-it(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&vt(e,n,t)}function iv(){return J&6?!0:(my(0,!1),!1)}function av(){if(X!==null){if(Q===0)var e=X.return;else e=X,dl=ul=null,rf(e),gm=null,_m=0,e=X;for(;e!==null;)e_(e.alternate,e),e=e.return;X=null}}function ov(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,t4(n)),(n=e.cancelPendingCommit)!==null&&(e.cancelPendingCommit=null,n()),av(),Y=e,X=n=cc(e.current,null),Z=t,Q=0,w1=null,T1=!1,E1=dt(e,t),e0=!1,s0=o0=a0=i0=r0=n0=0,l0=c0=null,u0=!1,t&8&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var i=31-it(r),a=1<<i;t|=e[i],r&=~a}return t0=t,Ts(),n}function sv(e,t){H=null,M.H=fm,t===pu||t===hu?(t=xu(),Q=3):t===mu?(t=xu(),Q=4):Q=t===bh?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,w1=t,X===null&&(n0=1,mh(e,xs(t,e.current)))}function cv(){var e=M.H;return M.H=fm,e===null?fm:e}function lv(){var e=M.A;return M.A=C1,e}function uv(){n0=4,T1||(Z&4194048)!==Z&&Tm.current!==null||(E1=!0),!(r0&0x7ffffff)&&!(i0&0x7ffffff)||Y===null||rv(Y,Z,o0,!1)}function dv(e,t,n){var r=J;J|=2;var i=cv(),a=lv();(Y!==e||Z!==t)&&(p0=null,ov(e,t)),t=!1;var o=n0;e:do try{if(Q!==0&&X!==null){var s=X,c=w1;switch(Q){case 8:av(),o=6;break e;case 3:case 2:case 9:case 6:Tm.current===null&&(t=!0);var l=Q;if(Q=0,w1=null,_v(e,s,c,l),n&&E1){o=0;break e}break;default:l=Q,Q=0,w1=null,_v(e,s,c,l)}}fv(),o=n0;break}catch(t){sv(e,t)}while(1);return t&&e.shellSuspendCounter++,dl=ul=null,J=r,M.H=i,M.A=a,X===null&&(Y=null,Z=0,Ts()),o}function fv(){for(;X!==null;)hv(X)}function pv(e,t){var n=J;J|=2;var r=cv(),a=lv();Y!==e||Z!==t?(p0=null,f0=ye()+500,ov(e,t)):E1=dt(e,t);e:do try{if(Q!==0&&X!==null){t=X;var o=w1;t:switch(Q){case 1:Q=0,w1=null,_v(e,t,o,1);break;case 2:case 9:if(_u(o)){Q=0,w1=null,gv(t);break}t=function(){Q!==2&&Q!==9||Y!==e||(Q=7),py(e)},o.then(t,t);break e;case 3:Q=7;break e;case 4:Q=5;break e;case 7:_u(o)?(Q=0,w1=null,gv(t)):(Q=0,w1=null,_v(e,t,o,7));break;case 5:var s=null;switch(X.tag){case 26:s=X.memoizedState;case 5:case 27:var c=X;if(!s||d3(s)){Q=0,w1=null;var l=c.sibling;if(l!==null)X=l;else{var u=c.return;u===null?X=null:(X=u,vv(u))}break t}}Q=0,w1=null,_v(e,t,o,5);break;case 6:Q=0,w1=null,_v(e,t,o,6);break;case 8:av(),n0=6;break e;default:throw Error(i(462))}}mv();break}catch(t){sv(e,t)}while(1);return dl=ul=null,M.H=r,M.A=a,J=n,X===null?(Y=null,Z=0,Ts(),n0):0}function mv(){for(;X!==null&&!_e();)hv(X)}function hv(e){var t=yg(e.alternate,e,t0);e.memoizedProps=e.pendingProps,t===null?vv(e):X=t}function gv(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=rg(n,t,t.pendingProps,t.type,void 0,Z);break;case 11:t=rg(n,t,t.pendingProps,t.type.render,t.ref,Z);break;case 5:rf(t);default:e_(n,t),t=X=lc(t,t0),t=yg(n,t,t0)}e.memoizedProps=e.pendingProps,t===null?vv(e):X=t}function _v(e,t,n,r){dl=ul=null,rf(t),gm=null,_m=0;var i=t.return;try{if(yh(e,i,t,n,Z)){n0=1,mh(e,xs(n,e.current)),X=null;return}}catch(t){if(i!==null)throw X=i,t;n0=1,mh(e,xs(n,e.current)),X=null;return}t.flags&32768?(Tc||r===1?e=!0:E1||Z&536870912?e=!1:(T1=e=!0,(r===2||r===9||r===3||r===6)&&(r=Tm.current)!==null&&r.tag===13&&(r.flags|=16384)),yv(t,e)):vv(t)}function vv(e){var t=e;do{if(t.flags&32768){yv(t,T1);return}e=t.return;var n=Tg(t.alternate,t,t0);if(n!==null){X=n;return}if((t=t.sibling)!==null){X=t;return}X=t=e}while(t!==null);n0===0&&(n0=5)}function yv(e,t){do{var n=Eg(e.alternate,e);if(n!==null){n.flags&=32767,X=n;return}if((n=e.return)!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling)!==null){X=e;return}X=e=n}while(e!==null);n0=6,X=null}function bv(e,t,n,r,a,o,s,c,l){e.cancelPendingCommit=null;do Tv();while(h0!==0);if(J&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));if(o=t.lanes|t.childLanes,o|=ws,_t(e,n,o,s,c,l),e===Y&&(X=Y=null,Z=0),_0=t,g0=e,v0=n,y0=o,b0=a,x0=r,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,function(e,t){return he(e,t)}(Ce,function(){return Ev(!0),null})):(e.callbackNode=null,e.callbackPriority=0),r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=M.T,M.T=null,a=N.p,N.p=2,s=J,J|=4;try{y_(e,t,n)}finally{J=s,N.p=a,M.T=r}}h0=1,xv(),Sv(),Cv()}}function xv(){if(h0===1){h0=0;var e=g0,t=_0,n=!!(t.flags&13878);if(t.subtreeFlags&13878||n){n=M.T,M.T=null;var r=N.p;N.p=2;var i=J;J|=4;try{r1(t,e);var a=x2,o=wo(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(o!==s&&s&&s.ownerDocument&&Co(s.ownerDocument.documentElement,s)){if(c!==null&&To(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=So(s,h),v=So(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}e6=!!b2,x2=b2=null}finally{J=i,N.p=r,M.T=n}}e.current=t,h0=2}}function Sv(){if(h0===2){h0=0;var e=g0,t=_0,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=M.T,M.T=null;var r=N.p;N.p=2;var i=J;J|=4;try{b_(e,t.alternate,t)}finally{J=i,N.p=r,M.T=n}}h0=3}}function Cv(){if(h0===4||h0===3){h0=0,ve();var e=g0,t=_0,n=v0,r=x0;t.subtreeFlags&10256||t.flags&10256?h0=5:(h0=0,_0=g0=null,wv(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(m0=null),xt(n),t=t.stateNode,nt&&typeof nt.onCommitFiberRoot==`function`)try{nt.onCommitFiberRoot(tt,t,void 0,(t.current.flags&128)==128)}catch{}if(r!==null){t=M.T,i=N.p,N.p=2,M.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];a(s.value,{componentStack:s.stack})}}finally{M.T=t,N.p=i}}v0&3&&Tv(),py(e),i=e.pendingLanes,n&4194090&&i&42?e===C0?S0++:(S0=0,C0=e):S0=0,my(0,!1)}}function wv(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache)!=null&&(e.pooledCache=null,eu(t))}function Tv(e){return xv(),Sv(),Cv(),Ev(e)}function Ev(){if(h0!==5)return!1;var e=g0,t=y0;y0=0;var n=xt(v0),r=M.T,a=N.p;try{N.p=32>n?32:n,M.T=null,n=b0,b0=null;var o=g0,s=v0;if(h0=0,_0=g0=null,v0=0,J&6)throw Error(i(331));var c=J;if(J|=4,b1(o.current),f1(o,o.current,s,n),J=c,my(0,!1),nt&&typeof nt.onPostCommitFiberRoot==`function`)try{nt.onPostCommitFiberRoot(tt,o)}catch{}return!0}finally{N.p=a,M.T=r,wv(e,t)}}function ey(e,t,n){t=xs(n,t),t=gh(e.stateNode,t,2),(e=ed(e,t,2))!==null&&(gt(e,2),py(e))}function ty(e,t,n){if(e.tag===3)ey(e,e,n);else for(;t!==null;){if(t.tag===3){ey(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(m0===null||!m0.has(r))){e=xs(n,e),n=_h(2),(r=ed(t,n,2))!==null&&(vh(n,r,t,e),gt(r,2),py(r));break}}t=t.return}}function ny(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new q;var i=new Set;r.set(t,i)}else(i=r.get(t))===void 0&&(i=new Set,r.set(t,i));i.has(n)||(e0=!0,i.add(n),e=ry.bind(null,e,t,n),t.then(e,e))}function ry(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Y===e&&(Z&n)===n&&(n0===4||n0===3&&(Z&62914560)===Z&&300>ye()-d0?!(J&2)&&ov(e,0):a0|=n,s0===Z&&(s0=0)),py(e)}function iy(e,t){t===0&&(t=mt()),(e=tc(e,t))!==null&&(gt(e,t),py(e))}function ay(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),iy(e,n)}function oy(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),iy(e,n)}var sy=null,cy=null,ly=!1,uy=!1,dy=!1,fy=0;function py(e){e!==cy&&e.next===null&&(cy===null?sy=cy=e:cy=cy.next=e),uy=!0,ly||(ly=!0,r4(function(){J&6?he(xe,hy):gy()}))}function my(e,t){if(!dy&&uy){dy=!0;do for(var n=!1,r=sy;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-it(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,yy(r,a))}else a=Z,!((a=ut(r,r===Y?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1))&3)||dt(r,a)||(n=!0,yy(r,a))}r=r.next}while(n);dy=!1}}function hy(){gy()}function gy(){uy=ly=!1;var e=0;fy!==0&&(function(){var e=window.event;return e&&e.type===`popstate`?e!==E2&&(E2=e,!0):(E2=null,!1)}()&&(e=fy),fy=0);for(var t=ye(),n=null,r=sy;r!==null;){var i=r.next,a=_y(r,t);a===0?(r.next=null,n===null?sy=i:n.next=i,i===null&&(cy=n)):(n=r,(e!==0||a&3)&&(uy=!0)),r=i}my(e,!1)}function _y(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-it(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=ft(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=Y,n=Z,n=ut(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Q===2||Q===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&ge(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||dt(e,n)){if((t=n&-n)===e.callbackPriority)return t;switch(r!==null&&ge(r),xt(n)){case 2:case 8:n=Se;break;case 32:n=Ce;break;case 268435456:n=Te;break;default:n=Ce}return r=vy.bind(null,e),n=he(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&ge(r),e.callbackPriority=2,e.callbackNode=null,2}function vy(e,t){if(h0!==0&&h0!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Tv(!0)&&e.callbackNode!==n)return null;var r=Z;return(r=ut(e,e===Y?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1))===0?null:(ev(e,r,t),_y(e,ye()),e.callbackNode!=null&&e.callbackNode===n?vy.bind(null,e):null)}function yy(e,t){if(Tv())return null;ev(e,t,!0)}function by(){return fy===0&&(fy=pt()),fy}function xy(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:Tr(``+e)}function Sy(e,t){var n=t.ownerDocument.createElement(`input`);return n.name=t.name,n.value=t.value,e.id&&n.setAttribute(`form`,e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function Cy(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=xy((i[Et]||null).action),o=r.submitter;o&&(t=(t=o[Et]||null)?xy(t.formAction):o.getAttribute(`formAction`))!==null&&(a=t,o=null);var s=new L(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(fy!==0){var e=o?Sy(i,o):new FormData(i);Tp(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=o?Sy(i,o):new FormData(i),Tp(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var wy=0;wy<vs.length;wy++){var Ty=vs[wy];ys(Ty.toLowerCase(),`on`+(Ty[0].toUpperCase()+Ty.slice(1)))}ys(us,`onAnimationEnd`),ys(ds,`onAnimationIteration`),ys(fs,`onAnimationStart`),ys(`dblclick`,`onDoubleClick`),ys(`focusin`,`onFocus`),ys(`focusout`,`onBlur`),ys(ps,`onTransitionRun`),ys(ms,`onTransitionStart`),ys(hs,`onTransitionCancel`),ys(gs,`onTransitionEnd`),gn(`onMouseEnter`,[`mouseout`,`mouseover`]),gn(`onMouseLeave`,[`mouseout`,`mouseover`]),gn(`onPointerEnter`,[`pointerout`,`pointerover`]),gn(`onPointerLeave`,[`pointerout`,`pointerover`]),hn(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),hn(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),hn(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),hn(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),hn(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),hn(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var Ey=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),e2=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(Ey));function t2(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){uh(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){uh(e)}i.currentTarget=null,a=c}}}}function $(e,t){var n=t[tn];n===void 0&&(n=t[tn]=new Set);var r=e+`__bubble`;n.has(r)||(a2(t,e,2,!1),n.add(r))}function n2(e,t,n){var r=0;t&&(r|=4),a2(n,e,r,t)}var r2=`_reactListening`+Math.random().toString(36).slice(2);function i2(e){if(!e[r2]){e[r2]=!0,pn.forEach(function(t){t!==`selectionchange`&&(e2.has(t)||n2(t,!1,e),n2(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[r2]||(t[r2]=!0,n2(`selectionchange`,!1,t))}}function a2(e,t,n,r){switch(s6(t)){case 2:var i=t6;break;case 8:i=n6;break;default:i=r6}n=i.bind(null,t,n,e),i=void 0,!ci||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function o2(e,t,n,r,i){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if((s=cn(c))===null)return;if((l=s.tag)===5||l===6||l===26||l===27){r=o=s;continue e}c=c.parentNode}}r=r.return}ai(function(){var r=o,i=ei(n),s=[];e:{var c=_s.get(e);if(c!==void 0){var l=L,u=e;switch(e){case`keypress`:if(mi(n)===0)break e;case`keydown`:case`keyup`:l=la;break;case`focusin`:u=`focus`,l=ea;break;case`focusout`:u=`blur`,l=ea;break;case`beforeblur`:case`afterblur`:l=ea;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Ti;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Ei;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=da;break;case us:case ds:case fs:l=ta;break;case gs:l=fa;break;case`scroll`:case`scrollend`:l=bi;break;case`wheel`:l=pa;break;case`copy`:case`cut`:case`paste`:l=na;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=ua;break;case`toggle`:case`beforetoggle`:l=ma}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,(g=g.tag)!==5&&g!==26&&g!==27||h===null||p===null||(g=oi(m,p))!=null&&d.push(s2(m,g,h)),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(c=e===`mouseover`||e===`pointerover`,l=e===`mouseout`||e===`pointerout`,c&&n!==Er&&(u=n.relatedTarget||n.fromElement)&&(cn(u)||u[en]))break e;if((l||c)&&(c=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,l?(u=n.relatedTarget||n.toElement,l=r,(u=u?cn(u):null)!==null&&(f=a(u),d=u.tag,u!==f||d!==5&&d!==27&&d!==6)&&(u=null)):(l=null,u=r),l!==u)){if(d=Ti,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=ua,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=l==null?c:un(l),h=u==null?c:un(u),c=new d(g,m+`leave`,l,n,i),c.target=f,c.relatedTarget=h,g=null,cn(i)===r&&(d=new d(p,m+`enter`,u,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,l&&u)t:{for(d=l,p=u,m=0,h=d;h;h=l2(h))m++;for(h=0,g=p;g;g=l2(g))h++;for(;0<m-h;)d=l2(d),m--;for(;0<h-m;)p=l2(p),h--;for(;m--;){if(d===p||p!==null&&d===p.alternate)break t;d=l2(d),p=l2(p)}d=null}else d=null;l!==null&&u2(s,c,l,d,!1),u!==null&&f!==null&&u2(s,f,u,d,!0)}}e:{if(c=r?un(r):window,(l=c.nodeName&&c.nodeName.toLowerCase())===`select`||l===`input`&&c.type===`file`)var _=so;else if(to(c)){if(co)_=vo;else{_=go;var v=ho}}else!(l=c.nodeName)||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&Sr(r.elementType)&&(_=so):_=_o;if(_&&=_(e,r)){no(s,_,n,i);break e}v&&v(e,c,r),e===`focusout`&&r&&c.type===`number`&&r.memoizedProps.value!=null&&mr(c,`number`,c.value)}switch(v=r?un(r):window,e){case`focusin`:(to(v)||v.contentEditable===`true`)&&(es=v,ts=r,ns=null);break;case`focusout`:ns=ts=es=null;break;case`mousedown`:rs=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:rs=!1,is(s,n,i);break;case`selectionchange`:if(Eo)break;case`keydown`:case`keyup`:is(s,n,i)}var y;if(ga)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else wa?Sa(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(ya&&n.locale!==`ko`&&(wa||b!==`onCompositionStart`?b===`onCompositionEnd`&&wa&&(y=pi()):(ui=i,di=`value`in ui?ui.value:ui.textContent,wa=!0)),v=c2(r,b),0<v.length&&(b=new ra(b,e,null,n,i),s.push({event:b,listeners:v}),(y||(y=Ca(n))!==null)&&(b.data=y))),(y=va?Ta(e,n):Ea(e,n))&&(b=c2(r,`onBeforeInput`),0<b.length&&(v=new ra(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),Cy(s,e,r,n,i)}t2(s,t)})}function s2(e,t,n){return{instance:e,listener:t,currentTarget:n}}function c2(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if((i=i.tag)!==5&&i!==26&&i!==27||a===null||((i=oi(e,n))!=null&&r.unshift(s2(e,i,a)),(i=oi(e,t))!=null&&r.push(s2(e,i,a))),e.tag===3)return r;e=e.return}return[]}function l2(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function u2(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=oi(n,a))!=null&&o.unshift(s2(n,l,c)):i||(l=oi(n,a))!=null&&o.push(s2(n,l,c))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var d2=/\r\n?/g,f2=/\u0000|\uFFFD/g;function p2(e){return(typeof e==`string`?e:``+e).replace(d2,`
`).replace(f2,``)}function m2(e,t){return t=p2(t),p2(e)===t}function h2(){}function g2(e,t,n,r,a,o){switch(n){case`children`:typeof r==`string`?t===`body`||t===`textarea`&&r===``||vr(e,r):(typeof r==`number`||typeof r==`bigint`)&&t!==`body`&&vr(e,``+r);break;case`className`:Sn(e,`class`,r);break;case`tabIndex`:Sn(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Sn(e,n,r);break;case`style`:xr(e,r,o);break;case`data`:if(t!==`object`){Sn(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Tr(``+r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&g2(e,t,`name`,a.name,a,null),g2(e,t,`formEncType`,a.formEncType,a,null),g2(e,t,`formMethod`,a.formMethod,a,null),g2(e,t,`formTarget`,a.formTarget,a,null)):(g2(e,t,`encType`,a.encType,a,null),g2(e,t,`method`,a.method,a,null),g2(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Tr(``+r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=h2);break;case`onScroll`:r!=null&&$(`scroll`,e);break;case`onScrollEnd`:r!=null&&$(`scrollend`,e);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=Tr(``+r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``+r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:$(`beforetoggle`,e),$(`toggle`,e),xn(e,`popover`,r);break;case`xlinkActuate`:Cn(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Cn(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Cn(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Cn(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Cn(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Cn(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Cn(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Cn(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Cn(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:xn(e,`is`,r);break;case`innerText`:case`textContent`:break;default:(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)&&(n=Cr.get(n)||n,xn(e,n,r))}}function _2(e,t,n,r,a,o){switch(n){case`style`:xr(e,r,o);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`children`:typeof r==`string`?vr(e,r):(typeof r==`number`||typeof r==`bigint`)&&vr(e,``+r);break;case`onScroll`:r!=null&&$(`scroll`,e);break;case`onScrollEnd`:r!=null&&$(`scrollend`,e);break;case`onClick`:r!=null&&(e.onclick=h2);break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:break;default:if(!mn.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),t=n.slice(2,a?n.length-7:void 0),o=e[Et]||null,typeof(o=o==null?null:o[n])==`function`&&e.removeEventListener(t,o,a),typeof r==`function`)){typeof o!=`function`&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,r,a);break e}n in e?e[n]=r:!0===r?e.setAttribute(n,``):xn(e,n,r)}}}function v2(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:$(`error`,e),$(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:g2(e,t,o,s,n,null)}}a&&g2(e,t,`srcSet`,n.srcSet,n,null),r&&g2(e,t,`src`,n.src,n,null);return;case`input`:$(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:g2(e,t,r,d,n,null)}}pr(e,o,c,l,u,s,a,!1),sr(e);return;case`select`:for(a in $(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a])!=null)switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:g2(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&hr(e,!!r,n,!0):hr(e,!!r,t,!1);return;case`textarea`:for(s in $(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s])!=null)switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:g2(e,t,s,c,n,null)}_r(e,r,a,o),sr(e);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l])!=null&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:g2(e,t,l,r,n,null));return;case`dialog`:$(`beforetoggle`,e),$(`toggle`,e),$(`cancel`,e),$(`close`,e);break;case`iframe`:case`object`:$(`load`,e);break;case`video`:case`audio`:for(r=0;r<Ey.length;r++)$(Ey[r],e);break;case`image`:$(`error`,e),$(`load`,e);break;case`details`:$(`toggle`,e);break;case`embed`:case`source`:case`link`:$(`error`,e),$(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u])!=null)switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:g2(e,t,u,r,n,null)}return;default:if(Sr(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d])!==void 0&&_2(e,t,d,r,n,void 0);return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c])!=null&&g2(e,t,c,r,n,null)}function y2(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||g2(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:o=m;break;case`name`:a=m;break;case`checked`:u=m;break;case`defaultChecked`:d=m;break;case`value`:s=m;break;case`defaultValue`:c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&g2(e,t,p,m,r,f)}}fr(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||g2(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:p=o;break;case`defaultValue`:c=o;break;case`multiple`:s=o;default:o!==l&&g2(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?hr(e,!!n,n?[]:``,!1):hr(e,!!n,t,!0)):hr(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:g2(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:p=a;break;case`defaultValue`:m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&g2(e,t,s,a,r,o)}gr(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:g2(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`:g2(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&g2(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:g2(e,t,u,p,r,m)}return;default:if(Sr(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&_2(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||_2(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&g2(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||g2(e,t,f,p,r,m)}var b2=null,x2=null;function S2(e){return e.nodeType===9?e:e.ownerDocument}function C2(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function w2(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function T2(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var E2=null,e4=typeof setTimeout==`function`?setTimeout:void 0,t4=typeof clearTimeout==`function`?clearTimeout:void 0,n4=typeof Promise==`function`?Promise:void 0,r4=typeof queueMicrotask==`function`?queueMicrotask:n4===void 0?e4:function(e){return n4.resolve(null).then(e).catch(i4)};function i4(e){setTimeout(function(){throw e})}function a4(e){return e===`head`}function o4(e,t){var n=t,r=0,i=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8){if((n=a.data)===`/$`){if(0<r&&8>r){n=r;var o=e.ownerDocument;if(n&1&&g4(o.documentElement),n&2&&g4(o.body),n&4)for(n=o.head,g4(n),o=n.firstChild;o;){var s=o.nextSibling,c=o.nodeName;o[on]||c===`SCRIPT`||c===`STYLE`||c===`LINK`&&o.rel.toLowerCase()===`stylesheet`||n.removeChild(o),o=s}}if(i===0){e.removeChild(a),E6(t);return}i--}else n===`$`||n===`$?`||n===`$!`?i++:r=n.charCodeAt(0)-48}else r=0;n=a}while(n);E6(t)}function s4(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:s4(n),sn(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function c4(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[on])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if((a=e.getAttribute(`rel`))===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(((a=e.getAttribute(`src`))!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if((e=f4(e.nextSibling))===null)break}return null}function l4(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=f4(e.nextSibling))===null)return null;return e}function u4(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState===`complete`}function d4(e,t){var n=e.ownerDocument;if(e.data!==`$?`||n.readyState===`complete`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function f4(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if((t=e.data)===`$`||t===`$!`||t===`$?`||t===`F!`||t===`F`)break;if(t===`/$`)return null}}return e}var p4=null;function m4(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`){if(t===0)return e;t--}else n===`/$`&&t++}e=e.previousSibling}return null}function h4(e,t,n){switch(t=S2(n),e){case`html`:if(!(e=t.documentElement))throw Error(i(452));return e;case`head`:if(!(e=t.head))throw Error(i(453));return e;case`body`:if(!(e=t.body))throw Error(i(454));return e;default:throw Error(i(451))}}function g4(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);sn(e)}var _4=new Map,v4=new Set;function y4(e){return typeof e.getRootNode==`function`?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var b4=N.d;N.d={f:function(){var e=b4.f(),t=iv();return e||t},r:function(e){var t=ln(e);t!==null&&t.tag===5&&t.type===`form`?em(t):b4.r(e)},D:function(e){b4.D(e),S4(`dns-prefetch`,e,null)},C:function(e,t){b4.C(e,t),S4(`preconnect`,e,t)},L:function(e,t,n){b4.L(e,t,n);var r=x4;if(r&&e&&t){var i=`link[rel="preload"][as="`+dr(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+dr(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+dr(n.imageSizes)+`"]`)):i+=`[href="`+dr(e)+`"]`;var a=i;switch(t){case`style`:a=w4(e);break;case`script`:a=t3(e)}_4.has(a)||(e=u({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),_4.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(T4(a))||t===`script`&&r.querySelector(n3(a))||(t=r.createElement(`link`),v2(t,`link`,e),fn(t),r.head.appendChild(t)))}},m:function(e,t){b4.m(e,t);var n=x4;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+dr(r)+`"][href="`+dr(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=t3(e)}if(!_4.has(a)&&(e=u({rel:`modulepreload`,href:e},t),_4.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(n3(a)))return}r=n.createElement(`link`),v2(r,`link`,e),fn(r),n.head.appendChild(r)}}},X:function(e,t){b4.X(e,t);var n=x4;if(n&&e){var r=dn(n).hoistableScripts,i=t3(e),a=r.get(i);a||((a=n.querySelector(n3(i)))||(e=u({src:e,async:!0},t),(t=_4.get(i))&&o3(e,t),a=n.createElement(`script`),fn(a),v2(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}},S:function(e,t,n){b4.S(e,t,n);var r=x4;if(r&&e){var i=dn(r).hoistableStyles,a=w4(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(T4(a)))s.loading=5;else{e=u({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=_4.get(a))&&a3(e,n);var c=o=r.createElement(`link`);fn(c),v2(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,i3(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}},M:function(e,t){b4.M(e,t);var n=x4;if(n&&e){var r=dn(n).hoistableScripts,i=t3(e),a=r.get(i);a||((a=n.querySelector(n3(i)))||(e=u({src:e,async:!0,type:`module`},t),(t=_4.get(i))&&o3(e,t),a=n.createElement(`script`),fn(a),v2(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}};var x4=typeof document>`u`?null:document;function S4(e,t,n){var r=x4;if(r&&typeof t==`string`&&t){var i=dr(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),v4.has(i)||(v4.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),v2(t,`link`,e),fn(t),r.head.appendChild(t)))}}function C4(e,t,n,r){var a=(a=ce.current)?y4(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(t=w4(n.href),n=dn(a).hoistableStyles,(r=n.get(t))||(r={type:`style`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=w4(n.href);var o=dn(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(T4(e)))&&!o._p&&(s.instance=o,s.state.loading=5),_4.has(e)||(n={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},_4.set(e,n),o||e3(a,e,n,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,typeof(n=n.src)==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(t=t3(n),n=dn(a).hoistableScripts,(r=n.get(t))||(r={type:`script`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function w4(e){return`href="`+dr(e)+`"`}function T4(e){return`link[rel="stylesheet"][`+e+`]`}function E4(e){return u({},e,{"data-precedence":e.precedence,precedence:null})}function e3(e,t,n,r){e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)?r.loading=1:(t=e.createElement(`link`),r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2}),v2(t,`link`,n),fn(t),e.head.appendChild(t))}function t3(e){return`[src="`+dr(e)+`"]`}function n3(e){return`script[async]`+e}function r3(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+dr(n.href)+`"]`);if(r)return t.instance=r,fn(r),r;var a=u({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),fn(r),v2(r,`style`,a),i3(r,n.precedence,e),t.instance=r;case`stylesheet`:a=w4(n.href);var o=e.querySelector(T4(a));if(o)return t.state.loading|=4,t.instance=o,fn(o),o;r=E4(n),(a=_4.get(a))&&a3(r,a),o=(e.ownerDocument||e).createElement(`link`),fn(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),v2(o,`link`,r),t.state.loading|=4,i3(o,n.precedence,e),t.instance=o;case`script`:return o=t3(n.src),(a=e.querySelector(n3(o)))?(t.instance=a,fn(a),a):(r=n,(a=_4.get(o))&&(r=u({},n),o3(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),fn(a),v2(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,i3(r,n.precedence,e));return t.instance}function i3(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n).insertBefore(e,t.firstChild)}function a3(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function o3(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var s3=null;function c3(e,t,n){if(s3===null){var r=new Map,i=s3=new Map;i.set(n,r)}else i=s3,(r=i.get(n))||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[on]||a[Tt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function l3(e,t,n){(e=e.ownerDocument||e).head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function u3(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function d3(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}var f3=null;function p3(){}function m3(e,t,n){if(f3===null)throw Error(i(475));var r=f3;if(t.type===`stylesheet`&&(typeof n.media!=`string`||!1!==matchMedia(n.media).matches)&&!(t.state.loading&4)){if(t.instance===null){var a=w4(n.href),o=e.querySelector(T4(a));if(o){typeof(e=o._p)==`object`&&e&&typeof e.then==`function`&&(r.count++,r=g3.bind(r),e.then(r,r)),t.state.loading|=4,t.instance=o,fn(o);return}o=e.ownerDocument||e,n=E4(n),(a=_4.get(a))&&a3(n,a),o=o.createElement(`link`),fn(o);var s=o;s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),v2(o,`link`,n),t.instance=o}r.stylesheets===null&&(r.stylesheets=new Map),r.stylesheets.set(t,e),(e=t.state.preload)&&!(t.state.loading&3)&&(r.count++,t=g3.bind(r),e.addEventListener(`load`,t),e.addEventListener(`error`,t))}}function h3(){if(f3===null)throw Error(i(475));var e=f3;return e.stylesheets&&e.count===0&&v3(e,e.stylesheets),0<e.count?function(t){var n=setTimeout(function(){if(e.stylesheets&&v3(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(n)}}:null}function g3(){if(this.count--,this.count===0){if(this.stylesheets)v3(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var _3=null;function v3(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,_3=new Map,t.forEach(y3,e),_3=null,g3.call(e))}function y3(e,t){if(!(t.state.loading&4)){var n=_3.get(e);if(n)var r=n.get(null);else{n=new Map,_3.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),(a=n.get(o)||r)===r&&n.set(null,i),n.set(o,i),this.count++,r=g3.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e).insertBefore(i,e.firstChild),t.state.loading|=4}}var b3={$$typeof:S,Provider:null,Consumer:null,_currentValue:re,_currentValue2:re,_threadCount:0};function x3(e,t,n,r,i,a,o,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ht(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ht(0),this.hiddenUpdates=ht(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.incompleteTransitions=new Map}function S3(e,t,n,r,i,a,o,s,c,l,u,d){return e=new x3(e,t,n,o,s,c,l,d),t=1,!0===a&&(t|=24),a=oc(3,null,null,t),e.current=a,a.stateNode=e,t=El(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},wu(a),e}function C3(e,t,n,r,i,a){i=function(e){return e?e=ic:ic}(i),r.context===null?r.context=i:r.pendingContext=i,r=Eu(t),r.payload={element:n},(a=a===void 0?null:a)!==null&&(r.callback=a),(n=ed(e,r,t))!==null&&(E0(n,e,t),td(n,e,t))}function w3(e,t){if((e=e.memoizedState)!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function T3(e,t){w3(e,t),(e=e.alternate)&&w3(e,t)}function E3(e){if(e.tag===13){var t=tc(e,67108864);t!==null&&E0(t,e,67108864),T3(e,67108864)}}var e6=!0;function t6(e,t,n,r){var i=M.T;M.T=null;var a=N.p;try{N.p=2,r6(e,t,n,r)}finally{N.p=a,M.T=i}}function n6(e,t,n,r){var i=M.T;M.T=null;var a=N.p;try{N.p=8,r6(e,t,n,r)}finally{N.p=a,M.T=i}}function r6(e,t,n,r){if(e6){var i=i6(r);if(i===null)o2(e,t,r,a6,n),g6(e,r);else if(v6(i,e,t,n,r))r.stopPropagation();else if(g6(e,r),t&4&&-1<h6.indexOf(e)){for(;i!==null;){var a=ln(i);if(a!==null)switch(a.tag){case 3:if((a=a.stateNode).current.memoizedState.isDehydrated){var o=lt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-it(o);s.entanglements[1]|=c,o&=~c}py(a),!(J&6)&&(f0=ye()+500,my(0,!1))}}break;case 13:(s=tc(a,2))!==null&&E0(s,a,2),iv(),T3(a,2)}if((a=i6(r))===null&&o2(e,t,r,a6,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else o2(e,t,r,null,n)}}function i6(e){return e=ei(e),o6(e)}var a6=null;function o6(e){if(a6=null,(e=cn(e))!==null){var t=a(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if((e=o(t))!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return a6=e,null}function s6(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(be()){case xe:return 2;case Se:return 8;case Ce:case we:return 32;case Te:return 268435456;default:return 32}default:return 32}}var c6=!1,l6=null,u6=null,d6=null,f6=new Map,p6=new Map,m6=[],h6=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function g6(e,t){switch(e){case`focusin`:case`focusout`:l6=null;break;case`dragenter`:case`dragleave`:u6=null;break;case`mouseover`:case`mouseout`:d6=null;break;case`pointerover`:case`pointerout`:f6.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:p6.delete(t.pointerId)}}function _6(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=ln(t))!==null&&E3(t),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function v6(e,t,n,r,i){switch(t){case`focusin`:return l6=_6(l6,e,t,n,r,i),!0;case`dragenter`:return u6=_6(u6,e,t,n,r,i),!0;case`mouseover`:return d6=_6(d6,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return f6.set(a,_6(f6.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,p6.set(a,_6(p6.get(a)||null,e,t,n,r,i)),!0}return!1}function y6(e){var t=cn(e.target);if(t!==null){var n=a(t);if(n!==null){if((t=n.tag)===13){if((t=o(n))!==null){e.blockedOn=t,Ct(e.priority,function(){if(n.tag===13){var e=w0();e=bt(e);var t=tc(n,e);t!==null&&E0(t,n,e),T3(n,e)}});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function b6(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=i6(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Er=r,n.target.dispatchEvent(r),Er=null}else return(t=ln(n))!==null&&E3(t),e.blockedOn=n,!1;t.shift()}return!0}function x6(e,t,n){b6(e)&&n.delete(t)}function S6(){c6=!1,l6!==null&&b6(l6)&&(l6=null),u6!==null&&b6(u6)&&(u6=null),d6!==null&&b6(d6)&&(d6=null),f6.forEach(x6),p6.forEach(x6)}function C6(e,n){e.blockedOn===n&&(e.blockedOn=null,c6||(c6=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,S6)))}var w6=null;function T6(e){w6!==e&&(w6=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){w6===e&&(w6=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(o6(r||n)===null)continue;break}var a=ln(n);a!==null&&(e.splice(t,3),t-=3,Tp(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function E6(e){function t(t){return C6(t,e)}l6!==null&&C6(l6,e),u6!==null&&C6(u6,e),d6!==null&&C6(d6,e),f6.forEach(t),p6.forEach(t);for(var n=0;n<m6.length;n++){var r=m6[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<m6.length&&(n=m6[0]).blockedOn===null;)y6(n),n.blockedOn===null&&m6.shift();if((n=(e.ownerDocument||e).$$reactFormReplay)!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Et]||null;if(typeof a==`function`)o||T6(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Et]||null)s=o.formAction;else if(o6(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),T6(n)}}}function eb(e){this._internalRoot=e}tb.prototype.render=eb.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));C3(t.current,w0(),e,t,null,null)},tb.prototype.unmount=eb.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;C3(e.current,2,null,e,null,null),iv(),t[en]=null}};function tb(e){this._internalRoot=e}tb.prototype.unstable_scheduleHydration=function(e){if(e){var t=St();e={blockedOn:null,target:e,priority:t};for(var n=0;n<m6.length&&t!==0&&t<m6[n].priority;n++);m6.splice(n,0,e),n===0&&y6(e)}};var nb=n.version;if(nb!==`19.1.0`)throw Error(i(527,nb,`19.1.0`));N.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=c(t),e=e===null?null:l(e),e=e===null?null:e.stateNode};var rb={bundleType:0,version:`19.1.0`,rendererPackageName:`react-dom`,currentDispatcherRef:M,reconcilerVersion:`19.1.0`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var ib=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ib.isDisabled&&ib.supportsFiber)try{tt=ib.inject(rb),nt=ib}catch{}}e.createRoot=function(e,t){if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(i(299));var n=!1,r=``,a=dh,o=fh,s=ph,c=null;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError),t.unstable_transitionCallbacks!==void 0&&(c=t.unstable_transitionCallbacks)),t=S3(e,1,!1,null,null,n,r,a,o,s,c,null),e[en]=t.current,i2(e),new eb(t)}})),_=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=g()})),v=l(d(),1),y=l(d()),b=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,x=/^[\\/]{2}/;function S(e,t){return t+e.replace(/\\/g,`/`)}var C=`popstate`;function w(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function T(e={}){return te(function(e,t){let n=t.state?.masked,{pathname:r,search:i,hash:a}=n||e.location;return O(``,{pathname:r,search:i,hash:a},t.state&&t.state.usr||null,t.state&&t.state.key||`default`,n?{pathname:e.location.pathname,search:e.location.search,hash:e.location.hash}:void 0)},function(e,t){return typeof t==`string`?t:k(t)},null,e)}function E(e,t){if(e===!1||e==null)throw Error(t)}function D(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function ee(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function O(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?A(t):t,state:n,key:t&&t.key||r||Math.random().toString(36).substring(2,10),mask:i}}function k({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function A(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function te(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:p.location,delta:t})}function f(e){return ne(i,e)}let p={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(C,d),c=e,()=>{i.removeEventListener(C,d),c=null}},createHref(e){return t(i,e)},createURL:f,encodeLocation(e){let t=f(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:function(e,t){s=`PUSH`;let r=w(e)?e:O(p.location,e,t);n&&n(r,e),l=u()+1;let d=ee(r,l),f=p.createHref(r.mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:p.location,delta:1})},replace:function(e,t){s=`REPLACE`;let r=w(e)?e:O(p.location,e,t);n&&n(r,e),l=u();let i=ee(r,l),d=p.createHref(r.mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:p.location,delta:0})},go(e){return o.go(e)}};return p}function ne(e,t,n=!1){let r=`http://localhost`;e&&(r=e.location.origin===`null`?e.location.href:e.location.origin),E(r,`No window.location.(origin|href) available to create URL`);let i=typeof t==`string`?t:k(t);return i=i.replace(/ $/,`%20`),!n&&x.test(i)&&(i=r+i),new URL(i,r)}var j=new URL(`http://localhost`);function M(e){if(e.createURL)return e.createURL(`/`);try{return new URL(e.createHref(`/`),j)}catch{return j}}function N(e,t){return e.origin===t.origin&&(e.origin!==`null`||e.protocol===t.protocol&&e.host===t.host)}var re=/^\/\/[^\\/]/;function P(e){return re.test(e.replace(/[\t\n\r]/g,``))}function ie(e,t){if(e.startsWith(`//`))return P(e);let n=t.protocol.toLowerCase();if(!e.toLowerCase().startsWith(n))return!1;let r=e.slice(n.length);return t.host===``||r.startsWith(`//`)&&P(r)}function ae(e){let t=e.replace(/[\t\n\r]/g,``),n=0,r;for(;t.charCodeAt(n)<=32;)n++;if(t=t.slice(n),b.test(t)){try{r=new URL(e,j)}catch{return}if(!ie(e,r))throw Error(`External navigation is not allowed`)}}function F(e,t,n,r){let i=null;try{i=e==null?null:new URL(e,n)}catch{}let a=new URL(t,n),o=i!=null&&!N(i,n),s=!N(a,n);if(r===`reject`){if(o||s)throw Error(`External navigation is not allowed`)}else if(s&&(i==null||!ie(e,i)||!N(i,a)))throw Error(`External navigation is not allowed`)}function I(e,t,n=`/`){return oe(e,t,n,!1)}function oe(e,t,n,r,i){let a=Te((typeof t==`string`?A(t):t).pathname||`/`,n);if(a==null)return null;let o=i??function(e){let t=se(e);return t.sort((e,t)=>e.score===t.score?_e(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score),t}(e),s=null,c=function(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return D(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}(a);for(let e=0;s==null&&e<o.length;++e)s=ve(o[e],c,r);return s}function se(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;E(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=at([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(E(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),se(e.children,t,u,l,o)),(e.path!=null||e.index)&&t.push({path:l,score:ge(l,e.index),routesMeta:u.map((e,t)=>{let[n,r]=we(e.relativePath,e.caseSensitive,t===u.length-1);return{...e,matcher:n,compiledParams:r}})})};return e.forEach((e,t)=>{if(be(e,n),e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of ce(e.path))a(e,t,!0,n)}),t}function ce(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=ce(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}var le=/^:[\w-]+$/,ue=3,de=2,fe=1,pe=10,me=-2,he=e=>e===`*`;function ge(e,t){let n=e.split(`/`),r=n.length;return n.some(he)&&(r+=me),t&&(r+=de),n.filter(e=>!he(e)).reduce((e,t)=>e+(le.test(t)?ue:t===``?fe:pe),r)}function _e(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function ve(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u={path:s.relativePath,caseSensitive:s.caseSensitive,end:c},d=s.matcher&&s.compiledParams?Ce(u,l,s.matcher,s.compiledParams):Se(u,l),f=s.route;if(!d&&c&&n&&!r[r.length-1].route.index&&(d=Se({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!d)return null;Object.assign(i,d.params),o.push({params:i,pathname:at([a,d.pathname]),pathnameBase:st(at([a,d.pathnameBase])),route:f}),d.pathnameBase!==`/`&&(a=at([a,d.pathnameBase]))}return o}var ye=12;function be(e,t){let n=xe(e.path);for(let e of t)n+=xe(e.route.path);E(n<=ye,`Route path ${JSON.stringify(e.path)} exceeds the limit of ${ye} optional segments, counting its parent routes.`)}function xe(e){return e?e.split(`?`).length-1:0}function Se(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let{path:n}=e;if(xe(n)>ye)throw Error(`Path pattern ${JSON.stringify(n)} exceeds the limit of ${ye} optional segments.`);let[r,i]=we(n,e.caseSensitive,e.end);return Ce(e,t,r,i)}function Ce(e,t,n,r){let i=t.match(n);if(!i)return null;let a=i[0],o=ot(a,1),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=ot(a.slice(0,a.length-e.length),1)}let i=s[r];return e[t]=n&&!i?void 0:(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function we(e,t=!1,n=!0){D(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function Te(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}function Ee(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?A(e):e,a;return n?(n=it(n),a=n.startsWith(`/`)||n.startsWith(`\\`)?et(n.substring(1),`/`):et(n,t)):a=t,{pathname:a,search:ct(r),hash:lt(i)}}function et(e,t){let n=ot(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function tt(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function nt(e){let t=e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function rt(e,t,n,r=!1){let i;typeof e==`string`?i=A(e):(i={...e},E(!i.pathname||!i.pathname.includes(`?`),tt(`?`,`pathname`,`search`,i)),E(!i.pathname||!i.pathname.includes(`#`),tt(`#`,`pathname`,`hash`,i)),E(!i.search||!i.search.includes(`#`),tt(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=Ee(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var it=e=>e.replace(/[\\/]{2,}/g,`/`),at=e=>it(e.join(`/`));function ot(e,t=0){let n=e.length;for(;n>t&&e.charCodeAt(n-1)===47;)n--;return n===e.length?e:e.slice(0,n)}var st=e=>ot(e).replace(/^\/*/,`/`),ct=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,lt=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,ut=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}},dt=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function ft(e,t){let n=e;if(typeof n!=`string`||!b.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(dt)try{let e=new URL(window.location.href),r=x.test(n)?new URL(S(n,e.protocol)):new URL(n),a=Te(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{D(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var pt=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(pt);var mt=[`GET`,...pt];new Set(mt);var ht=[`about:`,`blob:`,`chrome:`,`chrome-untrusted:`,`content:`,`data:`,`devtools:`,`file:`,`filesystem:`,`javascript:`],gt=v.createContext(null);gt.displayName=`DataRouter`;var _t=v.createContext(null);_t.displayName=`DataRouterState`;var vt=v.createContext(!1),yt=v.createContext({isTransitioning:!1});yt.displayName=`ViewTransition`;var bt=v.createContext(new Map);bt.displayName=`Fetchers`;var xt=v.createContext(null);xt.displayName=`Await`;var St=v.createContext(null);St.displayName=`Navigation`;var Ct=v.createContext(null);Ct.displayName=`Location`;var wt=v.createContext({outlet:null,matches:[],isDataRoute:!1});wt.displayName=`Route`;var Tt=v.createContext(null);Tt.displayName=`RouteError`;var Et=`REACT_ROUTER_ERROR`,en=`REDIRECT`,tn=`ROUTE_ERROR_RESPONSE`;function nn(e){if(e.startsWith(`${Et}:${en}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function rn(e){if(e.startsWith(`${Et}:${tn}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new ut(t.status,t.statusText,t.data)}catch{}}function an(e,{relative:t}={}){E(on(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=v.useContext(St),{hash:i,pathname:a,search:o}=fn(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:at([n,a])),r.createHref({pathname:s,search:o,hash:i})}function on(){return v.useContext(Ct)!=null}function sn(){return E(on(),`useLocation() may be used only in the context of a <Router> component.`),v.useContext(Ct).location}var cn=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function ln(e){v.useContext(St).static||v.useLayoutEffect(e)}function un(){let{isDataRoute:e}=v.useContext(wt);return e?Sn():dn()}function dn(){E(on(),`useNavigate() may be used only in the context of a <Router> component.`);let e=v.useContext(gt),{basename:t,navigator:n}=v.useContext(St),{matches:r}=v.useContext(wt),{pathname:i}=sn(),a=JSON.stringify(nt(r)),o=v.useRef(!1);return ln(()=>{o.current=!0}),v.useCallback((r,s={})=>{if(D(o.current,cn),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=rt(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:at([t,c.pathname])),F(typeof r==`string`?r:k(r),n.createHref(c),M(n),`reject`),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}v.createContext(null);function fn(e,{relative:t}={}){let{matches:n}=v.useContext(wt),{pathname:r}=sn(),i=JSON.stringify(nt(n));return v.useMemo(()=>rt(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function pn(e,t,n){E(on(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=v.useContext(St),{matches:i}=v.useContext(wt),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;wn(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=sn(),d;if(t){let e=typeof t==`string`?A(t):t;E(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=n&&n.state.matches.length?n.state.matches.map(e=>Object.assign(e,{route:n.manifest[e.route.id]||e.route})):I(e,{pathname:p});D(l||m!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),D(m==null||m[m.length-1].route.element!==void 0||m[m.length-1].route.Component!==void 0||m[m.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let h=yn(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:at([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:at([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&h?v.createElement(Ct.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,mask:void 0,...d},navigationType:`POP`}},h):h}var mn=v.createElement(function(){let e=function(){let e=v.useContext(Tt),t=function(e){let t=v.useContext(_t);return E(t,bn(e)),t}(`useRouteError`),n=xn(`useRouteError`);return e===void 0?t.errors?.[n]:e}(),t=e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=v.createElement(v.Fragment,null,v.createElement(`p`,null,`💿 Hey developer 👋`),v.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,v.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,v.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),v.createElement(v.Fragment,null,v.createElement(`h2`,null,`Unexpected Application Error!`),v.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?v.createElement(`pre`,{style:i},n):null,o)},null),hn=class extends v.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=rn(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:v.createElement(wt.Provider,{value:this.props.routeContext},v.createElement(Tt.Provider,{value:e,children:this.props.component}));return this.context?v.createElement(_n,{error:e},t):t}};hn.contextType=vt;var gn=new WeakMap;function _n({children:e,error:t}){let{basename:n,navigator:r}=v.useContext(St);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=nn(t.digest);if(e){let i=gn.get(t);if(i)throw i;let a=ft(e.location,n),o=a.absoluteURL||a.to;if(F(e.location,o,M(r),`allow-explicit`),function(e){try{return ht.includes(new URL(e).protocol)}catch{return!1}}(o))throw Error(`Invalid redirect location`);if(dt&&!gn.get(t)){if(a.isExternal||e.reloadDocument)window.location.href=o;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(a.to,{replace:e.replace}));throw gn.set(t,n),n}}return v.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${o}`})}}return e}function vn({routeContext:e,match:t,children:n}){let r=v.useContext(gt);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),v.createElement(wt.Provider,{value:e},n)}function yn(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);E(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},pattern:function(e){return at(e.map(e=>e.route.path).filter(Boolean))||`/`}(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,p=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||mn,o&&(s<0&&c===0?(wn(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,p=null):s===c&&(d=!0,p=n.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,c+1)),h=()=>{let t;return t=u?f:d?p:n.route.Component?v.createElement(n.route.Component,null):n.route.element?n.route.element:e,v.createElement(vn,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?v.createElement(hn,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:l}):h()},null)}function bn(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function xn(e){let t=function(e){let t=v.useContext(wt);return E(t,bn(e)),t}(e),n=t.matches[t.matches.length-1];return E(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function Sn(){let{router:e}=function(e){let t=v.useContext(gt);return E(t,bn(e)),t}(`useNavigate`),t=xn(`useNavigate`),n=v.useRef(!1);return ln(()=>{n.current=!0}),v.useCallback(async(r,i={})=>{D(n.current,cn),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var Cn={};function wn(e,t,n){!t&&!Cn[e]&&(Cn[e]=!0,D(!1,n))}v.memo(function({routes:e,manifest:t,future:n,state:r,isStatic:i,onError:a}){return pn(e,void 0,{manifest:t,state:r,isStatic:i,onError:a,future:n})});function Tn(e){E(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function En({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,useTransitions:o}){E(!on(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=v.useMemo(()=>({basename:s,navigator:i,static:a,useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=A(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:p=`default`,mask:m}=n,h=v.useMemo(()=>{let e=Te(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:p,mask:m},navigationType:r}},[s,l,u,d,f,p,r,m]);return D(h!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),h==null?null:v.createElement(St.Provider,{value:c},v.createElement(Ct.Provider,{children:t,value:h}))}function er({children:e,location:t}){return function(e,t){return pn(e,t)}(tr(e),t)}v.Component;function tr(e,t=[]){let n=[];return v.Children.forEach(e,(e,r)=>{if(!v.isValidElement(e))return;let i=[...t,r];if(e.type===v.Fragment){n.push.apply(n,tr(e.props.children,i));return}E(e.type===Tn,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),E(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=tr(e.props.children,i)),n.push(a)}),n}var nr=`get`,rr=`application/x-www-form-urlencoded`;function ir(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}function ar(e=``){return new URLSearchParams(typeof e==`string`||Array.isArray(e)||e instanceof URLSearchParams?e:Object.keys(e).reduce((t,n)=>{let r=e[n];return t.concat(Array.isArray(r)?r.map(e=>[n,e]):[[n,r]])},[]))}function or(e,t){let n=ar(e);return t&&t.forEach((e,r)=>{n.has(r)||t.getAll(r).forEach(e=>{n.append(r,e)})}),n}var sr=null;function cr(){if(sr===null)try{new FormData(document.createElement(`form`),0),sr=!1}catch{sr=!0}return sr}var lr=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function ur(e){return e!=null&&!lr.has(e)?(D(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${rr}"`),null):e}function dr(e,t){let n,r,i,a,o;if(ir(e)&&e.tagName.toLowerCase()===`form`){let o=e.getAttribute(`action`);r=o?Te(o,t):null,n=e.getAttribute(`method`)||nr,i=ur(e.getAttribute(`enctype`))||rr,a=new FormData(e)}else if(ir(e)&&e.tagName.toLowerCase()===`button`||ir(e)&&e.tagName.toLowerCase()===`input`&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?Te(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||nr,i=ur(e.getAttribute(`formenctype`))||ur(o.getAttribute(`enctype`))||rr,a=new FormData(o,e),!cr()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if(ir(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=nr,r=null,i=rr,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);function fr(e,t){if(e===!1||e==null)throw Error(t)}function pr(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return i.pathname=n?i.pathname.endsWith(`/`)?`${i.pathname}_.${r}`:`${i.pathname}.${r}`:i.pathname===`/`?`_root.${r}`:t&&Te(i.pathname,t)===`/`?`${ot(t)}/_root.${r}`:`${ot(i.pathname)}.${r}`,i}async function mr(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function hr(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function gr(e,t,n){return br((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await mr(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(hr).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function _r(e,t,n,r,i,a){let o=(e,t)=>!n[t]||e.route.id!==n[t].route.id,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function vr(e,t,{includeHydrateFallback:n}={}){return function(e){return[...new Set(e)]}(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function yr(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function br(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&(i==null||typeof i.page!=`string`)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(yr(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function xr(){let e=v.useContext(gt);return fr(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}var Sr=v.createContext(void 0);Sr.displayName=`FrameworkContext`;function Cr(){let e=v.useContext(Sr);return fr(e,`You must render this element inside a <HydratedRouter> element`),e}function wr(e,t){let n=v.useContext(Sr),[r,i]=v.useState(!1),[a,o]=v.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=v.useRef(null);v.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),v.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let p=()=>{i(!0)},m=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:Tr(s,p),onBlur:Tr(c,m),onMouseEnter:Tr(l,p),onMouseLeave:Tr(u,m),onTouchStart:Tr(d,p)}]:[a,f,{}]:[!1,f,{}]}function Tr(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function Er({page:e,...t}){let n=v.useContext(vt),{nonce:r}=Cr(),{router:i}=xr(),a=v.useMemo(()=>I(i.routes,e,i.basename),[i.routes,e,i.basename]);return a?(t.nonce==null&&r&&(t={...t,nonce:r}),n?v.createElement(ti,{page:e,matches:a,...t}):v.createElement(ni,{page:e,matches:a,...t})):null}function ei(e){let{manifest:t,routeModules:n}=Cr(),[r,i]=v.useState([]);return v.useEffect(()=>{let r=!1;return gr(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function ti({page:e,matches:t,...n}){let r=sn(),{future:i}=Cr(),{basename:a}=xr(),o=v.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=pr(e,a,i.v8_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.v8_trailingSlashAwareDataRequests,e,r,t]);return v.createElement(v.Fragment,null,o.map(e=>v.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function ni({page:e,matches:t,...n}){let r=sn(),{future:i,manifest:a,routeModules:o}=Cr(),{basename:s}=xr(),{loaderData:c,matches:l}=function(){let e=v.useContext(_t);return fr(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}(),u=v.useMemo(()=>_r(e,t,l,a,r,`data`),[e,t,l,a,r]),d=v.useMemo(()=>_r(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=v.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];t&&t.hasLoader&&(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=pr(e,s,i.v8_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.v8_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),p=v.useMemo(()=>vr(d,a),[d,a]),m=ei(d);return v.createElement(v.Fragment,null,f.map(e=>v.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),p.map(e=>v.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),m.map(({key:e,link:t})=>v.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function ri(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}v.Component;var ii=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{ii&&(window.__reactRouterVersion=`7.18.8`)}catch{}var ai=v.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m){let{basename:h,navigator:g,useTransitions:_}=v.useContext(St),y=typeof l==`string`&&b.test(l),x=ft(l,h);l=x.to;let S=an(l,{relative:r}),C=sn(),w=null;if(o){let e=rt(o,[],C.mask?C.mask.pathname:`/`,!0);h!==`/`&&(e.pathname=e.pathname===`/`?h:at([h,e.pathname])),w=g.createHref(e)}let[T,E,D]=wr(n,p),ee=li(l,{replace:a,mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,defaultShouldRevalidate:f,useTransitions:_}),O=!(x.isExternal||i),k=(O?w:void 0)||x.absoluteURL||S;ae(k);let A=v.createElement(`a`,{...p,...D,href:k,onClick:O?function(t){e&&e(t),t.defaultPrevented||ee(t)}:e,ref:ri(m,E),target:c,"data-discover":!y&&t===`render`?`true`:void 0});return T&&!y?v.createElement(v.Fragment,null,A,v.createElement(Er,{page:S})):A});ai.displayName=`Link`;var oi=v.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=fn(a,{relative:c.relative}),d=sn(),f=v.useContext(_t),{navigator:p,basename:m}=v.useContext(St),h=f!=null&&hi(u)&&o===!0,g=p.encodeLocation?p.encodeLocation(u).pathname:u.pathname,_=d.pathname,y=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(_=_.toLowerCase(),y=y?y.toLowerCase():null,g=g.toLowerCase()),y&&m&&(y=Te(y,m)||y);let b=g!==`/`&&g.endsWith(`/`)?g.length-1:g.length,x=_===g||!r&&_.startsWith(g)&&_.charAt(b)===`/`,S=y!=null&&(y===g||!r&&y.startsWith(g)&&y.charAt(g.length)===`/`),C={isActive:x,isPending:S,isTransitioning:h},w=x?e:void 0,T;T=typeof n==`function`?n(C):[n,x?`active`:null,S?`pending`:null,h?`transitioning`:null].filter(Boolean).join(` `);let E=typeof i==`function`?i(C):i;return v.createElement(ai,{...c,"aria-current":w,className:T,ref:l,style:E,to:a,viewTransition:o},typeof s==`function`?s(C):s)});oi.displayName=`NavLink`;var si=v.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=nr,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m)=>{let{useTransitions:h}=v.useContext(St),g=pi(),_=mi(s,{relative:l}),y=o.toLowerCase()===`get`?`get`:`post`,x=typeof s==`string`&&b.test(s);return v.createElement(`form`,{ref:m,method:y,action:_,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,p=()=>g(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f});h&&n!==!1?v.startTransition(()=>p()):p()},...p,"data-discover":!x&&e===`render`?`true`:void 0})});si.displayName=`Form`;function ci(e){let t=v.useContext(gt);return E(t,function(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}(e)),t}function li(e,{target:t,replace:n,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c,useTransitions:l}={}){let u=un(),d=sn(),f=fn(e,{relative:o});return v.useCallback(p=>{if(function(e,t){return e.button===0&&(!t||t===`_self`)&&!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}(p,t)){p.preventDefault();let t=n===void 0?k(d)===k(f):n,m=()=>u(e,{replace:t,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c});l?v.startTransition(()=>m()):m()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}function ui(e){D(typeof URLSearchParams<`u`,"You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");let t=v.useRef(ar(e)),n=v.useRef(!1),r=sn(),i=v.useMemo(()=>or(r.search,n.current?null:t.current),[r.search]),a=un();return[i,v.useCallback((e,t)=>{let r=ar(typeof e==`function`?e(new URLSearchParams(i)):e);n.current=!0,a(`?`+r,t)},[a,i])]}var di=0,fi=()=>`__${String(++di)}__`;function pi(){let{router:e}=ci(`useSubmit`),{basename:t}=v.useContext(St),n=xn(`useRouteId`),r=e.fetch,i=e.navigate;return v.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=dr(e,t);if(a.navigate===!1){let e=a.fetcherKey||fi();await r(e,n,a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync})}else await i(a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function mi(e,{relative:t}={}){let{basename:n}=v.useContext(St),r=v.useContext(wt);E(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={...fn(e||`.`,{relative:t})},o=sn();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:at([n,a.pathname]));let s=k(a);return ae(s),s}function hi(e,{relative:t}={}){let n=v.useContext(yt);E(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=ci(`useViewTransitionState`),i=fn(e,{relative:t});if(!n.isTransitioning)return!1;let a=Te(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=Te(n.nextLocation.pathname,r)||n.nextLocation.pathname;return Se(i.pathname,o)!=null||Se(i.pathname,a)!=null}var gi=v.createContext(!1),_i=()=>v.useContext(gi);gi.Provider;var vi=o((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=Symbol.for(`react.fragment`),e.jsx=n,e.jsxs=n})),L=o(((e,t)=>{t.exports=vi()}))(),yi=v.createContext(void 0),bi=e=>{let t=v.useContext(yi);if(e)return e;if(!t)throw Error(`No QueryClient set, use QueryClientProvider to set one`);return t},xi=({client:e,children:t})=>(v.useEffect(()=>(e.mount(),()=>{e.unmount()}),[e]),L.jsx(yi.Provider,{value:e,children:t})),Si=v.createContext(function(){let e=!1;return{clearReset:()=>{e=!1},reset:()=>{e=!0},isReset:()=>e}}()),Ci=()=>v.useContext(Si),wi=class{constructor(){this.listeners=new Set,this.subscribe=this.subscribe.bind(this)}subscribe(e){return this.listeners.add(e),this.onSubscribe(),()=>{this.listeners.delete(e),this.onUnsubscribe()}}hasListeners(){return this.listeners.size>0}onSubscribe(){}onUnsubscribe(){}},Ti=new class extends wi{#e;#t;#n;constructor(){super(),this.#n=e=>{if(typeof window<`u`&&window.addEventListener){let t=()=>e();return window.addEventListener(`visibilitychange`,t,!1),()=>{window.removeEventListener(`visibilitychange`,t)}}}}onSubscribe(){this.#t||this.setEventListener(this.#n)}onUnsubscribe(){this.hasListeners()||(this.#t?.(),this.#t=void 0)}setEventListener(e){this.#n=e,this.#t?.(),this.#t=e(e=>{typeof e==`boolean`?this.setFocused(e):this.onFocus()})}setFocused(e){this.#e!==e&&(this.#e=e,this.onFocus())}onFocus(){let e=this.isFocused();this.listeners.forEach(t=>{t(e)})}isFocused(){return typeof this.#e==`boolean`?this.#e:globalThis.document?.visibilityState!==`hidden`}},Ei={setTimeout:(e,t)=>setTimeout(e,t),clearTimeout:e=>clearTimeout(e),setInterval:(e,t)=>setInterval(e,t),clearInterval:e=>clearInterval(e)},ea=new class{#e=Ei;setTimeoutProvider(e){this.#e=e}setTimeout(e,t){return this.#e.setTimeout(e,t)}clearTimeout(e){this.#e.clearTimeout(e)}setInterval(e,t){return this.#e.setInterval(e,t)}clearInterval(e){this.#e.clearInterval(e)}},ta=typeof window>`u`||`Deno`in globalThis;function na(){}function ra(e,t){return typeof e==`function`?e(t):e}function ia(e){return typeof e==`number`&&e>=0&&e!==1/0}function aa(e,t){return Math.max(e+(t||0)-Date.now(),0)}function oa(e,t){return typeof e==`function`?e(t):e}function sa(e,t){let{type:n=`all`,exact:r,fetchStatus:i,predicate:a,queryKey:o,stale:s}=e;if(o){if(r){if(t.queryHash!==la(o,t.options))return!1}else if(!da(t.queryKey,o))return!1}if(n!==`all`){let e=t.isActive();if(n===`active`&&!e||n===`inactive`&&e)return!1}return!(typeof s==`boolean`&&t.isStale()!==s||i&&i!==t.state.fetchStatus||a&&!a(t))}function ca(e,t){let{exact:n,status:r,predicate:i,mutationKey:a}=e;if(a){if(!t.options.mutationKey)return!1;if(n){if(ua(t.options.mutationKey)!==ua(a))return!1}else if(!da(t.options.mutationKey,a))return!1}return!(r&&t.state.status!==r||i&&!i(t))}function la(e,t){return(t?.queryKeyHashFn||ua)(e)}function ua(e){return JSON.stringify(e,(e,t)=>ga(t)?Object.keys(t).sort().reduce((e,n)=>(e[n]=t[n],e),{}):t)}function da(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(e&&t&&typeof e==`object`&&typeof t==`object`){if(Array.isArray(e)!==Array.isArray(t))return!1;if(Array.isArray(e)&&Array.isArray(t)){if(t.length>e.length)return!1;for(let n=0;n<t.length;n++)if(!da(e[n],t[n]))return!1;return!0}let n=Object.keys(t);for(let r of n)if(!da(e[r],t[r]))return!1;return!0}return!1}var fa=Object.prototype.hasOwnProperty;function pa(e,t,n=0){if(e===t)return e;if(n>500)return t;let r=ha(e)&&ha(t);if(!r&&!(ga(e)&&ga(t)))return t;let i=(r?e:Object.keys(e)).length,a=r?t:Object.keys(t),o=a.length,s=r?Array(o):{},c=0;for(let l=0;l<o;l++){let o=r?l:a[l],u=e[o],d=t[o];if(u===d){s[o]=u,(r?l<i:fa.call(e,o))&&c++;continue}if(u===null||d===null||typeof u!=`object`||typeof d!=`object`){s[o]=d;continue}let f=pa(u,d,n+1);s[o]=f,f===u&&c++}return i===o&&c===i?e:s}function ma(e,t){if(!t||Object.keys(e).length!==Object.keys(t).length)return!1;for(let n of Object.keys(e))if(!fa.call(t,n)||e[n]!==t[n])return!1;return!0}function ha(e){return Array.isArray(e)&&e.length===Object.keys(e).length}function ga(e){if(!_a(e))return!1;let t=Object.getPrototypeOf(e),n=t?.constructor;if(n===void 0)return!0;if(typeof n!=`function`)return!1;let r=n.prototype;return!(!_a(r)||!r.hasOwnProperty(`isPrototypeOf`)||t!==Object.prototype)}function _a(e){return Object.prototype.toString.call(e)===`[object Object]`}function va(e,t,n){return typeof n.structuralSharing==`function`?n.structuralSharing(e,t):n.structuralSharing===!1?t:pa(e,t)}function ya(e,t,n,r){let i=r?[t,...e]:[...e,t];return n&&i.length>n?r?i.slice(0,n):i.slice(-n):i}var ba=Symbol();function xa(e,t){return!e.queryFn&&t?.initialPromise?()=>t.initialPromise:!e.queryFn||e.queryFn===ba?()=>Promise.reject(Error(`Missing queryFn: '${e.queryHash}'`)):e.queryFn}function Sa(e,t){return typeof e==`function`?e(...t):!!e}var Ca=Symbol();function wa(e,t,n,r){let i=!1,a;return Object.defineProperties(e,{[Ca]:{value:r},signal:{enumerable:!0,get:()=>(a??=t(),i||(i=!0,a.aborted?n():a.addEventListener(`abort`,n,{once:!0})),a)}}),e}var Ta=()=>ta,Ea=()=>Ta();function eo(e){return{onFetch:(t,n)=>{let r=t.options,i=t.fetchOptions?.meta?.fetchMore?.direction,a=t.state.data?.pages||[],o=t.state.data?.pageParams||[],s={pages:[],pageParams:[]},c=0,l=async()=>{let n=!1,l=t,u=e=>{wa(e,()=>t.signal,()=>n=!0,l[Ca])},d=xa(t.options,t.fetchOptions),f=async(e,r,i)=>{if(n)return Promise.reject(t.signal.reason);if(r==null&&e.pages.length)return Promise.resolve(e);let a=(()=>{let e={client:t.client,queryKey:t.queryKey,pageParam:r,direction:i?`backward`:`forward`,meta:t.options.meta};return u(e),e})(),o=await d(a),{maxPages:s}=t.options;return{pages:ya(e.pages,o,s,i),pageParams:ya(e.pageParams,r,s,i)}};if(i&&a.length){let e=i===`backward`,t=e?no:to,n={pages:a,pageParams:o};s=await f(n,t(r,n),e)}else{let t=e??a.length;do{let e=c===0?o[0]===void 0?r.initialPageParam:o[0]:to(r,s);if(c>0&&e==null)break;s=await f(s,e),c++}while(c<t)}return s};t.fetchFn=t.options.persister?()=>t.options.persister?.(l,{client:t.client,queryKey:t.queryKey,meta:t.options.meta,signal:t.signal},n):l}}}function to(e,{pages:t,pageParams:n}){let r=t.length-1;return t.length>0?e.getNextPageParam(t[r],t,n[r],n):void 0}function no(e,{pages:t,pageParams:n}){return t.length>0?e.getPreviousPageParam?.(t[0],t,n[0],n):void 0}var ro=function(e){setTimeout(e,0)},io=function(){let e=[],t=0,n=e=>{e()},r=e=>{e()},i=ro,a=r=>{t?e.push(r):i(()=>{n(r)})},o=()=>{let t=e;e=[],t.length&&i(()=>{r(()=>{t.forEach(e=>{n(e)})})})};return{batch:e=>{let n;t++;try{n=e()}finally{--t||o()}return n},batchCalls:e=>(...t)=>{a(()=>{e(...t)})},schedule:a,setNotifyFunction:e=>{n=e},setBatchNotifyFunction:e=>{r=e},setScheduler:e=>{i=e}}}(),ao=class{#e;destroy(){this.clearGcTimeout()}scheduleGc(){this.clearGcTimeout(),ia(this.gcTime)&&(this.#e=ea.setTimeout(()=>{this.optionalRemove()},this.gcTime))}updateGcTime(e){this.gcTime=Math.max(this.gcTime||0,e??(Ea()?1/0:3e5))}clearGcTimeout(){this.#e!==void 0&&(ea.clearTimeout(this.#e),this.#e=void 0)}},oo=new class extends wi{#e=!0;#t;#n;constructor(){super(),this.#n=e=>{if(typeof window<`u`&&window.addEventListener){let t=()=>e(!0),n=()=>e(!1);return window.addEventListener(`online`,t,!1),window.addEventListener(`offline`,n,!1),()=>{window.removeEventListener(`online`,t),window.removeEventListener(`offline`,n)}}}}onSubscribe(){this.#t||this.setEventListener(this.#n)}onUnsubscribe(){this.hasListeners()||(this.#t?.(),this.#t=void 0)}setEventListener(e){this.#n=e,this.#t?.(),this.#t=e(this.setOnline.bind(this))}setOnline(e){this.#e!==e&&(this.#e=e,this.listeners.forEach(t=>{t(e)}))}isOnline(){return this.#e}};function so(e){return Math.min(1e3*2**e,3e4)}function co(e){return(e??`online`)!==`online`||oo.isOnline()}var lo=class extends Error{constructor(e){super(`CancelledError`),this.revert=e?.revert,this.silent=e?.silent}};function uo(e){let t=!1,n=0,r,i=`pending`,a,o,s=new Promise((e,t)=>{a=e,o=t});s.catch(na);let c=()=>i!==`pending`,l=t=>{if(!c()){let n=new lo(t);h(n),e.onCancel?.(n)}},u=()=>{t=!0},d=()=>{t=!1},f=()=>Ti.isFocused()&&(e.networkMode===`always`||oo.isOnline())&&e.canRun(),p=()=>co(e.networkMode)&&e.canRun(),m=e=>{c()||(r?.(),i=`resolved`,a(e))},h=e=>{c()||(r?.(),i=`rejected`,o(e))},g=t=>new Promise(n=>{r=e=>{(c()||t())&&n(e)},e.onPause?.()}).then(()=>{r=void 0,c()||e.onContinue?.()}),_=()=>{if(c())return;let r,i=n===0?e.initialPromise:void 0;try{r=i??e.fn()}catch(e){r=Promise.reject(e)}Promise.resolve(r).then(m).catch(r=>{if(c())return;let i=e.retry??(Ea()?0:3),a=e.retryDelay??so,o=typeof a==`function`?a(n,r):a,s=i===!0||typeof i==`number`&&n<i||typeof i==`function`&&i(n,r);t||!s?h(r):(n++,e.onFail?.(n,r),function(e){return new Promise(t=>{ea.setTimeout(t,e)})}(o).then(()=>c()||f()?void 0:g(f)).then(()=>{t?h(r):_()}))})};return{promise:s,status:()=>i,cancel:l,continue:()=>(r?.(),s),cancelRetry:u,continueRetry:d,canStart:p,start:()=>(p()?_():g(p).then(_),s)}}var fo=class extends ao{#e;#t;#n;#r;#i;#a;#o;#s;#c;constructor(e){super(),this.#c=!1,this.#s=e.defaultOptions,this.setOptions(e.options),this.observers=[],this.#i=e.client,this.#r=this.#i.getQueryCache(),this.queryKey=e.queryKey,this.queryHash=e.queryHash,this.#t=ho(this.options),this.state=e.state??this.#t,this.scheduleGc()}get meta(){return this.options.meta}get queryType(){return this.#e}get promise(){return this.#a?.promise}setOptions(e){if(this.options={...this.#s,...e},e?._type&&(this.#e=e._type),this.updateGcTime(this.options.gcTime),this.state&&this.state.data===void 0){let e=ho(this.options);e.data!==void 0&&(this.setState(mo(e.data,e.dataUpdatedAt)),this.#t=e)}}optionalRemove(){!this.observers.length&&this.state.fetchStatus===`idle`&&this.#r.remove(this)}setData(e,t){let n=va(this.state.data,e,this.options);return this.#u({data:n,type:`success`,dataUpdatedAt:t?.updatedAt,manual:t?.manual}),n}setState(e){this.#u({type:`setState`,state:e})}cancel(e){let t=this.#a?.promise;return this.#a?.cancel(e),t?t.then(na).catch(na):Promise.resolve()}destroy(){this.cancel({silent:!0}),super.destroy()}get resetState(){return this.#t}reset(){this.destroy(),this.setState(this.resetState)}isActive(){return this.observers.some(e=>oa(e.options.enabled,this)!==!1)}isDisabled(){return this.getObserversCount()>0?!this.isActive():this.options.queryFn===ba||!this.isFetched()}isFetched(){return this.state.dataUpdateCount+this.state.errorUpdateCount>0}isStatic(){return this.state.data!==void 0&&this.getObserversCount()>0&&this.observers.some(e=>oa(e.options.staleTime,this)===`static`)}isStale(){return this.getObserversCount()>0?this.observers.some(e=>e.getCurrentResult().isStale):this.state.data===void 0||this.state.isInvalidated}isStaleByTime(e=0){return this.state.data===void 0?!0:e===`static`?!1:this.state.isInvalidated?!0:!aa(this.state.dataUpdatedAt,e)}onFocus(){this.observers.find(e=>e.shouldFetchOnWindowFocus())?.refetch({cancelRefetch:!1}),this.#a?.continue()}onOnline(){this.observers.find(e=>e.shouldFetchOnReconnect())?.refetch({cancelRefetch:!1}),this.#a?.continue()}addObserver(e){this.observers.includes(e)||(this.observers.push(e),this.clearGcTimeout(),this.#r.notify({type:`observerAdded`,query:this,observer:e}))}removeObserver(e){let t=this.observers.indexOf(e);t!==-1&&(this.observers.splice(t,1),this.observers.length||(this.#a&&(this.#c||this.state.fetchStatus===`paused`&&this.state.status===`pending`?this.#a.cancel({revert:!0}):this.#a.cancelRetry()),this.#l()),this.#r.notify({type:`observerRemoved`,query:this,observer:e}))}getObserversCount(){return this.observers.length}invalidate(){this.state.isInvalidated||this.#u({type:`invalidate`})}async fetch(e,t){if(this.state.fetchStatus!==`idle`&&this.#a?.status()!==`rejected`){if(this.state.data!==void 0&&t?.cancelRefetch)this.cancel({silent:!0});else if(this.#a&&this.#o)return this.#a.continueRetry(),this.#o}if(e&&this.setOptions(e),!this.options.queryFn){let e=this.observers.find(e=>e.options.queryFn);e&&this.setOptions(e.options)}let n=new AbortController,r=e=>{Object.defineProperties(e,{[Ca]:{value:n.signal,enumerable:!0},signal:{enumerable:!0,get:()=>(this.#c=!0,n.signal)}})},i=()=>{let e=xa(this.options,t),n=(()=>{let e={client:this.#i,queryKey:this.queryKey,meta:this.meta};return r(e),e})();return this.#c=!1,this.options.persister?this.options.persister(e,n,this):e(n)},a=(()=>{let e={fetchOptions:t,options:this.options,queryKey:this.queryKey,client:this.#i,state:this.state,fetchFn:i};return r(e),e})();(this.#e===`infinite`?eo(this.options.pages):this.options.behavior)?.onFetch(a,this),this.#n=this.state,(this.state.fetchStatus===`idle`||this.state.fetchMeta!==a.fetchOptions?.meta)&&this.#u({type:`fetch`,meta:a.fetchOptions?.meta});let o=this.#a=uo({initialPromise:t?.initialPromise,fn:a.fetchFn,onCancel:e=>{e instanceof lo&&e.revert&&this.setState({...this.#n,fetchStatus:`idle`}),n.abort()},onFail:(e,t)=>{this.#u({type:`failed`,failureCount:e,error:t})},onPause:()=>{this.#u({type:`pause`})},onContinue:()=>{this.#u({type:`continue`})},retry:a.options.retry,retryDelay:a.options.retryDelay,networkMode:a.options.networkMode,canRun:()=>!0}),s=(async()=>{try{let e=await o.promise;if(e===void 0)throw Error(`${this.queryHash} data is undefined`);return this.setData(e),this.#r.config.onSuccess?.(e,this),this.#r.config.onSettled?.(e,this.state.error,this),e}catch(e){if(e instanceof lo){if(e.silent){if(this.#a!==o&&this.#o)return this.#o;throw e}if(e.revert){if(this.state.data===void 0)throw e;return this.state.data}}throw this.#u({type:`error`,error:e}),this.#r.config.onError?.(e,this),this.#r.config.onSettled?.(this.state.data,e,this),e}finally{this.#a===o&&(this.#a=void 0,this.#o=void 0),this.#l()}})();return this.#o=s,o.start(),s}#l(){this.#r.get(this.queryHash)===this&&this.scheduleGc()}#u(e){let t=t=>{switch(e.type){case`failed`:return{...t,fetchFailureCount:e.failureCount,fetchFailureReason:e.error};case`pause`:return{...t,fetchStatus:`paused`};case`continue`:return{...t,fetchStatus:`fetching`};case`fetch`:return{...t,...po(t.data,this.options),fetchMeta:e.meta??null};case`success`:{let n={...t,...mo(e.data,e.dataUpdatedAt),dataUpdateCount:t.dataUpdateCount+1,...!e.manual&&{fetchStatus:`idle`,fetchFailureCount:0,fetchFailureReason:null}};return this.#n=e.manual?n:void 0,n}case`error`:{let n=e.error;return{...t,error:n,errorUpdateCount:t.errorUpdateCount+1,errorUpdatedAt:Date.now(),fetchFailureCount:t.fetchFailureCount+1,fetchFailureReason:n,fetchStatus:`idle`,status:`error`,isInvalidated:!0}}case`invalidate`:return{...t,isInvalidated:!0};case`setState`:return{...t,...e.state}}};this.state=t(this.state),io.batch(()=>{this.observers.slice().forEach(e=>{e.onQueryUpdate()}),this.#r.notify({query:this,type:`updated`,action:e})})}};function po(e,t){return{fetchFailureCount:0,fetchFailureReason:null,fetchStatus:co(t.networkMode)?`fetching`:`paused`,...e===void 0&&{error:null,status:`pending`}}}function mo(e,t){return{data:e,dataUpdatedAt:t??Date.now(),error:null,isInvalidated:!1,status:`success`}}function ho(e){let t=typeof e.initialData==`function`?e.initialData():e.initialData,n=t!==void 0,r=n?typeof e.initialDataUpdatedAt==`function`?e.initialDataUpdatedAt():e.initialDataUpdatedAt:0;return{data:t,dataUpdateCount:0,dataUpdatedAt:n?r??Date.now():0,error:null,errorUpdateCount:0,errorUpdatedAt:0,fetchFailureCount:0,fetchFailureReason:null,fetchMeta:null,isInvalidated:!1,status:n?`success`:`pending`,fetchStatus:`idle`}}var go=class extends wi{#e;#t=void 0;#n=void 0;#r=void 0;#i;#a;#o;#s;#c;#l;#u;#d;#f;#p=new Set;constructor(e,t){super(),this.options=t,this.#e=e,this.#a=null,this.bindMethods(),this.setOptions(t)}bindMethods(){this.refetch=this.refetch.bind(this)}onSubscribe(){this.listeners.size===1&&(this.#t.addObserver(this),_o(this.#t,this.options)?this.#m():this.updateResult(),this.#y())}onUnsubscribe(){this.hasListeners()||this.destroy()}shouldFetchOnReconnect(){return vo(this.#t,this.options,this.options.refetchOnReconnect)}shouldFetchOnWindowFocus(){return vo(this.#t,this.options,this.options.refetchOnWindowFocus)}destroy(){this.listeners=new Set,this.#b(),this.#x(),this.#t.removeObserver(this)}setOptions(e){let t=this.options,n=this.#t;if(this.options=this.#e.defaultQueryOptions(e),this.options.enabled!==void 0&&typeof this.options.enabled!=`boolean`&&typeof this.options.enabled!=`function`&&typeof oa(this.options.enabled,this.#t)!=`boolean`)throw Error(`Expected enabled to be a boolean or a callback that returns a boolean`);this.#S(),this.#t.setOptions(this.options),t._defaulted&&!ma(this.options,t)&&this.#e.getQueryCache().notify({type:`observerOptionsUpdated`,query:this.#t,observer:this});let r=this.hasListeners();r&&yo(this.#t,n,this.options,t)&&this.#m(),this.updateResult(),r&&(this.#t!==n||oa(this.options.enabled,this.#t)!==oa(t.enabled,this.#t)||oa(this.options.staleTime,this.#t)!==oa(t.staleTime,this.#t))&&this.#g();let i=this.#_();r&&(this.#t!==n||oa(this.options.enabled,this.#t)!==oa(t.enabled,this.#t)||i!==this.#f)&&this.#v(i)}getOptimisticResult(e){let t=this.#e.getQueryCache().build(this.#e,e),n=this.createResult(t,e);return ma(this.getCurrentResult(),n)||(this.#r=n,this.#i=e),n}getCurrentResult(){return this.#r}trackResult(e,t){return new Proxy(e,{get:(e,n)=>(this.trackProp(n),t?.(n),Reflect.get(e,n))})}trackProp(e){this.#p.add(e)}getCurrentQuery(){return this.#t}refetch({...e}={}){return this.fetch({...e})}fetchOptimistic(e){let t=this.#e.defaultQueryOptions(e),n=this.#e.getQueryCache().build(this.#e,t),r=()=>{},i,a=new Promise(e=>{i=e,r=this.#e.getQueryCache().subscribe(i=>{i.type===`updated`&&i.query.queryHash===n.queryHash&&n.state.data!==void 0&&(r(),e(this.createResult(n,t)))})});return Promise.race([n.fetch(t).then(()=>{let e=this.createResult(n,t);return i?.(e),e}).finally(()=>{r()}),a])}fetch(e){return this.#m({...e,cancelRefetch:e.cancelRefetch??!0}).then(()=>(this.updateResult(),this.#r))}#m(e){this.#S();let t=this.#t.fetch(this.options,e);return e?.throwOnError||(t=t.catch(na)),t}#h(e){return!Ea()&&oa(this.options.enabled,this.#t)!==!1&&ia(e)}#g(){this.#b();let e=oa(this.options.staleTime,this.#t);if(this.#r.isStale||!this.#h(e))return;let t=aa(this.#r.dataUpdatedAt,e)+1;this.#u=ea.setTimeout(()=>{this.#r.isStale||this.updateResult()},t)}#_(){return oa(this.options.refetchInterval,this.#t)??!1}#v(e){this.#x(),this.#f=e,this.#f!==0&&this.#h(this.#f)&&(this.#d=ea.setInterval(()=>{(this.options.refetchIntervalInBackground||Ti.isFocused())&&this.#m()},this.#f))}#y(){this.#g(),this.#v(this.#_())}#b(){this.#u!==void 0&&(ea.clearTimeout(this.#u),this.#u=void 0)}#x(){this.#d!==void 0&&(ea.clearInterval(this.#d),this.#d=void 0)}createResult(e,t){let n=this.#t,r=this.options,i=this.#r,a=this.#i,o=e===n?this.#n:e.state,{state:s}=e,c={...s},l=!1,u;if(t._optimisticResults){let i=this.hasListeners(),a=!i&&_o(e,t),o=i&&yo(e,n,t,r);(a||o)&&(c={...c,...po(s.data,e.options)}),t._optimisticResults===`isRestoring`&&(c.fetchStatus=`idle`)}let{error:d,errorUpdatedAt:f,status:p}=c;u=c.data;let m=!1;if(t.placeholderData!==void 0&&u===void 0&&p===`pending`){let e,n=i?.isPlaceholderData&&t.placeholderData===a?.placeholderData;n?(e=i.data,m=!0):e=typeof t.placeholderData==`function`?t.placeholderData(this.#l?.state.data,this.#l):t.placeholderData,(n||e!==void 0)&&(p=`success`,u=va(t.select&&!m?this.#s:i?.data,e,t),l=!0)}if(t.select&&u!==void 0&&!m){if(u===this.#s&&t.select===this.#o)u=this.#c;else try{this.#o=t.select,this.#s=u,u=t.select(u),u=va(i?.data,u,t),this.#c=u,this.#a=null}catch(e){this.#a=e}}else u===void 0&&(this.#s=void 0,this.#a=null);this.#a&&(d=this.#a,u=this.#c,f=i?.error===d?i.errorUpdatedAt:Date.now(),p=`error`,l=!1);let h=c.fetchStatus===`fetching`,g=p===`pending`,_=p===`error`,v=g&&h,y=u!==void 0;return{status:p,fetchStatus:c.fetchStatus,isPending:g,isSuccess:p===`success`,isError:_,isInitialLoading:v,isLoading:v,data:u,dataUpdatedAt:c.dataUpdatedAt,error:d,errorUpdatedAt:f,failureCount:c.fetchFailureCount,failureReason:c.fetchFailureReason,errorUpdateCount:c.errorUpdateCount,isFetched:e.isFetched(),isFetchedAfterMount:c.dataUpdateCount>o.dataUpdateCount||c.errorUpdateCount>o.errorUpdateCount,isFetching:h,isRefetching:h&&!g,isLoadingError:_&&!y,isPaused:c.fetchStatus===`paused`,isPlaceholderData:l,isRefetchError:_&&y,isStale:bo(e,t),refetch:this.refetch,isEnabled:oa(t.enabled,e)!==!1}}updateResult(){let e=this.#r,t=this.createResult(this.#t,this.options);if(this.#i=this.options,this.#t.state.data!==void 0&&(this.#l=this.#t),ma(t,e))return;this.#r=t;let n=(()=>{if(!e)return!0;let{notifyOnChangeProps:t}=this.options,n=typeof t==`function`?t():t;if(n===`all`||!n&&!this.#p.size||this.options.throwOnError&&this.#r.error!==e.error)return!0;for(let t of n??this.#p)if(this.#r[t]!==e[t])return!0;return!1})();io.batch(()=>{n&&this.listeners.forEach(e=>{e(this.#r)}),this.#e.getQueryCache().notify({query:this.#t,type:`observerResultsUpdated`})})}#S(){let e=this.#e.getQueryCache().build(this.#e,this.options);if(e===this.#t)return;let t=this.#t;this.#t=e,this.#n=e.state,this.hasListeners()&&(t?.removeObserver(this),e.addObserver(this))}onQueryUpdate(){this.updateResult(),this.hasListeners()&&this.#y()}};function _o(e,t){return function(e,t){return oa(t.enabled,e)!==!1&&e.state.data===void 0&&(e.state.status!==`error`||oa(t.retryOnMount,e)!==!1)}(e,t)||e.state.data!==void 0&&vo(e,t,t.refetchOnMount)}function vo(e,t,n){if(oa(t.enabled,e)!==!1&&oa(t.staleTime,e)!==`static`){let r=oa(n,e);return r===`always`||r!==!1&&bo(e,t)}return!1}function yo(e,t,n,r){return(e!==t||oa(r.enabled,e)===!1)&&(!n.suspense||e.state.status!==`error`)&&bo(e,n)}function bo(e,t){return oa(t.enabled,e)!==!1&&e.isStaleByTime(oa(t.staleTime,e))}var xo=class extends ao{#e;#t;#n;#r;constructor(e){super(),this.#e=e.client,this.mutationId=e.mutationId,this.#n=e.mutationCache,this.#t=[],this.state=e.state||So(),this.setOptions(e.options),this.scheduleGc()}setOptions(e){this.options=e,this.updateGcTime(this.options.gcTime)}get meta(){return this.options.meta}addObserver(e){this.#t.includes(e)||(this.#t.push(e),this.clearGcTimeout(),this.#n.notify({type:`observerAdded`,mutation:this,observer:e}))}removeObserver(e){this.#t=this.#t.filter(t=>t!==e),this.#n.has(this)&&this.scheduleGc(),this.#n.notify({type:`observerRemoved`,mutation:this,observer:e})}optionalRemove(){this.#t.length||(this.state.status===`pending`?this.scheduleGc():this.#n.remove(this))}continue(){return this.#r?.continue()??(this.state.status===`pending`?this.execute(this.state.variables):Promise.resolve())}async execute(e){let t=()=>{this.#i({type:`continue`})},n={client:this.#e,meta:this.options.meta,mutationKey:this.options.mutationKey},r=this.#r=uo({fn:()=>this.options.mutationFn?this.options.mutationFn(e,n):Promise.reject(Error(`No mutationFn found`)),onFail:(e,t)=>{this.#i({type:`failed`,failureCount:e,error:t})},onPause:()=>{this.#i({type:`pause`})},onContinue:t,retry:this.options.retry??0,retryDelay:this.options.retryDelay,networkMode:this.options.networkMode,canRun:()=>this.#n.canRun(this)}),i=this.state.status===`pending`,a=!r.canStart();try{if(i)t();else{this.#i({type:`pending`,variables:e,isPaused:a}),this.#n.config.onMutate&&await this.#n.config.onMutate(e,this,n);let t=await this.options.onMutate?.(e,n);t!==this.state.context&&this.#i({type:`pending`,context:t,variables:e,isPaused:a})}this.state.isPaused&&r.canStart()&&t();let o=await r.start();return await this.#n.config.onSuccess?.(o,e,this.state.context,this,n),await this.options.onSuccess?.(o,e,this.state.context,n),await this.#n.config.onSettled?.(o,null,this.state.variables,this.state.context,this,n),await this.options.onSettled?.(o,null,e,this.state.context,n),this.#i({type:`success`,data:o}),o}catch(t){try{await this.#n.config.onError?.(t,e,this.state.context,this,n)}catch(e){Promise.reject(e)}try{await this.options.onError?.(t,e,this.state.context,n)}catch(e){Promise.reject(e)}try{await this.#n.config.onSettled?.(void 0,t,this.state.variables,this.state.context,this,n)}catch(e){Promise.reject(e)}try{await this.options.onSettled?.(void 0,t,e,this.state.context,n)}catch(e){Promise.reject(e)}throw this.#i({type:`error`,error:t}),t}finally{this.#r===r&&(this.#r=void 0),this.#n.runNext(this)}}#i(e){let t=t=>{switch(e.type){case`failed`:return{...t,failureCount:e.failureCount,failureReason:e.error};case`pause`:return{...t,isPaused:!0};case`continue`:return{...t,isPaused:!1};case`pending`:return{...t,context:e.context,data:void 0,failureCount:0,failureReason:null,error:null,isPaused:e.isPaused,status:`pending`,variables:e.variables,submittedAt:Date.now()};case`success`:return{...t,data:e.data,failureCount:0,failureReason:null,error:null,status:`success`,isPaused:!1};case`error`:return{...t,data:void 0,error:e.error,failureCount:t.failureCount+1,failureReason:e.error,isPaused:!1,status:`error`}}};this.state=t(this.state),io.batch(()=>{this.#t.forEach(t=>{t.onMutationUpdate(e)}),this.#n.notify({mutation:this,type:`updated`,action:e})})}};function So(){return{context:void 0,data:void 0,error:null,failureCount:0,failureReason:null,isPaused:!1,status:`idle`,variables:void 0,submittedAt:0}}var Co=class extends wi{#e;#t;#n;constructor(e={}){super(),this.config=e,this.#e=new Set,this.#t=new Map,this.#n=0}build(e,t,n){let r=new xo({client:e,mutationCache:this,mutationId:++this.#n,options:e.defaultMutationOptions(t),state:n});return this.add(r),r}add(e){this.#e.add(e);let t=wo(e);if(typeof t==`string`){let n=this.#t.get(t);n?n.push(e):this.#t.set(t,[e])}this.notify({type:`added`,mutation:e})}remove(e){if(this.#e.delete(e)){e.destroy();let t=wo(e);if(typeof t==`string`){let n=this.#t.get(t);if(n){if(n.length>1){let t=n.indexOf(e);t!==-1&&n.splice(t,1)}else n[0]===e&&this.#t.delete(t)}}}this.notify({type:`removed`,mutation:e})}has(e){return this.#e.has(e)}canRun(e){let t=wo(e);if(typeof t==`string`){let n=this.#t.get(t)?.find(e=>e.state.status===`pending`);return!n||n===e}return!0}runNext(e){let t=wo(e);return typeof t==`string`?(this.#t.get(t)?.find(t=>t!==e&&t.state.isPaused))?.continue()??Promise.resolve():Promise.resolve()}clear(){io.batch(()=>{let e=this.getAll();this.#e.clear(),this.#t.clear(),e.forEach(e=>e.destroy()),e.forEach(e=>{this.notify({type:`removed`,mutation:e})})})}getAll(){return Array.from(this.#e)}find(e){let t={exact:!0,...e};return this.getAll().find(e=>ca(t,e))}findAll(e={}){return this.getAll().filter(t=>ca(e,t))}notify(e){io.batch(()=>{this.listeners.forEach(t=>{t(e)})})}resumePausedMutations(){let e=this.getAll().filter(e=>e.state.isPaused);return io.batch(()=>Promise.all(e.map(e=>e.continue().catch(na))))}};function wo(e){return e.options.scope?.id}var To=class extends wi{#e;#t=void 0;#n;#r;constructor(e,t){super(),this.#e=e,this.setOptions(t),this.bindMethods(),this.#i()}bindMethods(){this.mutate=this.mutate.bind(this),this.reset=this.reset.bind(this)}setOptions(e){let t=this.options;this.options=this.#e.defaultMutationOptions(e),t&&!ma(this.options,t)&&this.#e.getMutationCache().notify({type:`observerOptionsUpdated`,mutation:this.#n,observer:this}),t?.mutationKey&&this.options.mutationKey&&ua(t.mutationKey)!==ua(this.options.mutationKey)?this.reset():this.#n?.state.status===`pending`&&this.#n.setOptions(this.options)}onSubscribe(){this.listeners.size===1&&this.#n&&(this.#n.addObserver(this),this.#i())}onUnsubscribe(){this.hasListeners()||this.#n?.removeObserver(this)}onMutationUpdate(e){this.#i(),this.#a(e)}getCurrentResult(){return this.#t}reset(){this.#n?.removeObserver(this),this.#n=void 0,this.#i(),this.#a()}mutate(e,t){return this.#r=t,this.#n?.removeObserver(this),this.#n=this.#e.getMutationCache().build(this.#e,this.options),this.#n.addObserver(this),this.#n.execute(e)}#i(){let e=this.#n?.state??So();this.#t={...e,isPending:e.status===`pending`,isSuccess:e.status===`success`,isError:e.status===`error`,isIdle:e.status===`idle`,mutate:this.mutate,reset:this.reset}}#a(e){io.batch(()=>{let t=this.#r;if(t&&this.hasListeners()){let n=this.#t.variables,r=this.#t.context,i={client:this.#e,meta:this.options.meta,mutationKey:this.options.mutationKey};if(e?.type===`success`){try{t.onSuccess?.(e.data,n,r,i)}catch(e){Promise.reject(e)}try{t.onSettled?.(e.data,null,n,r,i)}catch(e){Promise.reject(e)}}else if(e?.type===`error`){try{t.onError?.(e.error,n,r,i)}catch(e){Promise.reject(e)}try{t.onSettled?.(void 0,e.error,n,r,i)}catch(e){Promise.reject(e)}}}this.listeners.forEach(e=>{e(this.#t)})})}},Eo=class extends wi{#e;constructor(e={}){super(),this.config=e,this.#e=new Map}build(e,t,n){let r=t.queryKey,i=t.queryHash??la(r,t),a=this.get(i);return a||(a=new fo({client:e,queryKey:r,queryHash:i,options:e.defaultQueryOptions(t),state:n,defaultOptions:e.getQueryDefaults(r)}),this.add(a)),a}add(e){this.#e.has(e.queryHash)||(this.#e.set(e.queryHash,e),this.notify({type:`added`,query:e}))}remove(e){this.#e.get(e.queryHash)===e&&(e.destroy(),this.#e.delete(e.queryHash),this.notify({type:`removed`,query:e}))}clear(){io.batch(()=>{this.getAll().forEach(e=>{this.remove(e)})})}get(e){return this.#e.get(e)}getAll(){return[...this.#e.values()]}find(e){let t={exact:!0,...e};return this.getAll().find(e=>sa(t,e))}findAll(e={}){let t=this.getAll();return Object.keys(e).length>0?t.filter(t=>sa(e,t)):t}notify(e){io.batch(()=>{this.listeners.forEach(t=>{t(e)})})}onFocus(){io.batch(()=>{this.getAll().forEach(e=>{e.onFocus()})})}onOnline(){io.batch(()=>{this.getAll().forEach(e=>{e.onOnline()})})}},es=class{#e;#t;#n;#r;#i;#a;#o;#s;constructor(e={}){this.#e=e.queryCache||new Eo,this.#t=e.mutationCache||new Co,this.#n=e.defaultOptions||{},this.#r=new Map,this.#i=new Map,this.#a=0}mount(){this.#a++,this.#a===1&&(this.#o=Ti.subscribe(async e=>{e&&(await this.resumePausedMutations(),this.#e.onFocus())}),this.#s=oo.subscribe(async e=>{e&&(await this.resumePausedMutations(),this.#e.onOnline())}))}unmount(){this.#a--,this.#a===0&&(this.#o?.(),this.#o=void 0,this.#s?.(),this.#s=void 0)}isFetching(e){return this.#e.findAll({...e,fetchStatus:`fetching`}).length}isMutating(e){return this.#t.findAll({...e,status:`pending`}).length}getQueryData(e){let t=this.defaultQueryOptions({queryKey:e});return this.#e.get(t.queryHash)?.state.data}ensureQueryData(e){let t=this.defaultQueryOptions(e),n=this.#e.build(this,t),r=n.state.data;return r===void 0?this.fetchQuery(e):(e.revalidateIfStale&&n.isStaleByTime(oa(t.staleTime,n))&&this.prefetchQuery(t),Promise.resolve(r))}getQueriesData(e){return this.#e.findAll(e).map(({queryKey:e,state:t})=>[e,t.data])}setQueryData(e,t,n){let r=this.defaultQueryOptions({queryKey:e}),i=ra(t,this.#e.get(r.queryHash)?.state.data);if(i!==void 0)return this.#e.build(this,r).setData(i,{...n,manual:!0})}setQueriesData(e,t,n){return io.batch(()=>this.#e.findAll(e).map(({queryKey:e})=>[e,this.setQueryData(e,t,n)]))}getQueryState(e){let t=this.defaultQueryOptions({queryKey:e});return this.#e.get(t.queryHash)?.state}removeQueries(e){let t=this.#e;io.batch(()=>{t.findAll(e).forEach(e=>{t.remove(e)})})}resetQueries(e,t){let n=this.#e;return io.batch(()=>{let r=n.findAll(e),i=new Set(r);return r.forEach(e=>{e.reset()}),this.refetchQueries({type:`active`,predicate:e=>i.has(e)},t)})}cancelQueries(e,t={}){let n={revert:!0,...t},r=io.batch(()=>this.#e.findAll(e).map(e=>e.cancel(n)));return Promise.all(r).then(na).catch(na)}invalidateQueries(e,t={}){return io.batch(()=>(this.#e.findAll(e).forEach(e=>{e.invalidate()}),e?.refetchType===`none`?Promise.resolve():this.refetchQueries({...e,type:e?.refetchType??e?.type??`active`},t)))}refetchQueries(e,t={}){let n={...t,cancelRefetch:t.cancelRefetch??!0},r=io.batch(()=>this.#e.findAll(e).filter(e=>!e.isDisabled()&&!e.isStatic()).map(e=>{let t=e.fetch(void 0,n),r=e.state.fetchStatus===`paused`;return(!n.throwOnError||r)&&(t=t.catch(na)),r?Promise.resolve():t}));return Promise.all(r).then(na)}async query(e){let t=this.defaultQueryOptions(e);t.retry===void 0&&(t.retry=!1);let n=this.#e.build(this,t),r=n.isStaleByTime(oa(t.staleTime,n))?await n.fetch(t):n.state.data,i=t.select;return i?i(r):r}fetchQuery(e){let t=this.defaultQueryOptions(e);t.retry===void 0&&(t.retry=!1);let n=this.#e.build(this,t);return n.isStaleByTime(oa(t.staleTime,n))?n.fetch(t):Promise.resolve(n.state.data)}prefetchQuery(e){return this.fetchQuery(e).then(na).catch(na)}infiniteQuery(e){return e._type=`infinite`,this.query(e)}fetchInfiniteQuery(e){return e._type=`infinite`,this.fetchQuery(e)}prefetchInfiniteQuery(e){return this.fetchInfiniteQuery(e).then(na).catch(na)}ensureInfiniteQueryData(e){return e._type=`infinite`,this.ensureQueryData(e)}resumePausedMutations(){return oo.isOnline()?this.#t.resumePausedMutations():Promise.resolve()}getQueryCache(){return this.#e}getMutationCache(){return this.#t}getDefaultOptions(){return this.#n}setDefaultOptions(e){this.#n=e}setQueryDefaults(e,t){this.#r.set(ua(e),{queryKey:e,defaultOptions:t})}getQueryDefaults(e){let t=[...this.#r.values()],n={};return t.forEach(t=>{da(e,t.queryKey)&&Object.assign(n,t.defaultOptions)}),n}setMutationDefaults(e,t){this.#i.set(ua(e),{mutationKey:e,defaultOptions:t})}getMutationDefaults(e){let t=[...this.#i.values()],n={};return t.forEach(t=>{da(e,t.mutationKey)&&Object.assign(n,t.defaultOptions)}),n}defaultQueryOptions(e){if(e._defaulted)return e;let t={...this.#n.queries,...this.getQueryDefaults(e.queryKey),...e,_defaulted:!0};return t.queryHash||=la(t.queryKey,t),t.refetchOnReconnect===void 0&&(t.refetchOnReconnect=t.networkMode!==`always`),t.throwOnError===void 0&&(t.throwOnError=!!t.suspense),!t.networkMode&&t.persister&&(t.networkMode=`offlineFirst`),t.queryFn===ba&&(t.enabled=!1),t}defaultMutationOptions(e){return e?._defaulted?e:{...this.#n.mutations,...e?.mutationKey&&this.getMutationDefaults(e.mutationKey),...e,_defaulted:!0}}clear(){this.#e.clear(),this.#t.clear()}},ts=(e,t,n)=>{let r=n?.state.status===`error`&&typeof e.throwOnError==`function`?Sa(e.throwOnError,[n.state.error,n]):e.throwOnError;(e.suspense||r)&&(t.isReset()||(e.retryOnMount=!1))},ns=e=>{v.useEffect(()=>{e.clearReset()},[e])},rs=({result:e,errorResetBoundary:t,throwOnError:n,query:r,suspense:i})=>e.isError&&!t.isReset()&&!e.isFetching&&r&&(i&&e.data===void 0||Sa(n,[e.error,r])),is=e=>{if(e.suspense){let t=1e3,n=e=>e===`static`?e:Math.max(e??t,t),r=e.staleTime;e.staleTime=typeof r==`function`?(...e)=>n(r(...e)):n(r),typeof e.gcTime==`number`&&(e.gcTime=Math.max(e.gcTime,t))}},as=(e,t)=>e?.suspense&&t.isPending,os=(e,t,n)=>t.fetchOptimistic(e).catch(()=>{n.clearReset()});function ss(e,t,n){let r=_i(),i=Ci(),a=bi(n),o=a.defaultQueryOptions(e),s=a.getQueryCache().get(o.queryHash),c=e.subscribed!==!1;o._optimisticResults=r?`isRestoring`:c?`optimistic`:void 0,is(o),ts(o,i,s),ns(i);let[l]=v.useState(()=>new t(a,o)),u=l.getOptimisticResult(o);v.useEffect(()=>{l.setOptions(o)},[o,l]);let d=!r&&c;if(v.useSyncExternalStore(v.useCallback(e=>{let t=d?l.subscribe(io.batchCalls(e)):na;return l.updateResult(),t},[l,d]),()=>l.getCurrentResult(),()=>l.getCurrentResult()),as(o,u))throw os(o,l,i);if(rs({result:u,errorResetBoundary:i,throwOnError:o.throwOnError,query:s,suspense:o.suspense}))throw u.error;return o.notifyOnChangeProps?u:l.trackResult(u)}function cs(e,t){let n=bi(t),[r]=v.useState(()=>new To(n,e));v.useEffect(()=>{r.setOptions(e)},[r,e]);let i=v.useSyncExternalStore(v.useCallback(e=>r.subscribe(io.batchCalls(e)),[r]),()=>r.getCurrentResult(),()=>r.getCurrentResult()),a=v.useCallback((...e)=>{r.mutate(e[0],e[1]).catch(na)},[r]);if(i.error&&Sa(r.options.throwOnError,[i.error]))throw i.error;return{...i,mutate:a,mutateAsync:i.mutate}}var ls=_(),us=l(h(),1),ds=e=>{switch(e){case`success`:return ms;case`info`:return gs;case`warning`:return hs;case`error`:return _s;default:return null}},fs=Array(12).fill(0),ps=({visible:e,className:t})=>v.createElement(`div`,{className:[`sonner-loading-wrapper`,t].filter(Boolean).join(` `),"data-visible":e},v.createElement(`div`,{className:`sonner-spinner`},fs.map((e,t)=>v.createElement(`div`,{className:`sonner-loading-bar`,key:`spinner-bar-${t}`})))),ms=v.createElement(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 20 20`,fill:`currentColor`,height:`20`,width:`20`,"aria-hidden":`true`},v.createElement(`path`,{fillRule:`evenodd`,d:`M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z`,clipRule:`evenodd`})),hs=v.createElement(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`currentColor`,height:`20`,width:`20`,"aria-hidden":`true`},v.createElement(`path`,{fillRule:`evenodd`,d:`M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z`,clipRule:`evenodd`})),gs=v.createElement(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 20 20`,fill:`currentColor`,height:`20`,width:`20`,"aria-hidden":`true`},v.createElement(`path`,{fillRule:`evenodd`,d:`M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z`,clipRule:`evenodd`})),_s=v.createElement(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 20 20`,fill:`currentColor`,height:`20`,width:`20`,"aria-hidden":`true`},v.createElement(`path`,{fillRule:`evenodd`,d:`M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z`,clipRule:`evenodd`})),vs=v.createElement(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`12`,height:`12`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`},v.createElement(`line`,{x1:`18`,y1:`6`,x2:`6`,y2:`18`}),v.createElement(`line`,{x1:`6`,y1:`6`,x2:`18`,y2:`18`})),ys=()=>{let[e,t]=v.useState(document.hidden);return v.useEffect(()=>{let e=()=>{t(document.hidden)};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),e},bs=1,xs=100,Ss=e=>typeof e?.id==`number`||e?.id?.length>0?e.id:bs++,Cs=new class{constructor(){this.subscribe=e=>(this.subscribers.push(e),this.getActiveToasts().forEach(t=>e(t)),()=>{let t=this.subscribers.indexOf(e);this.subscribers.splice(t,1)}),this.publish=e=>{this.subscribers.forEach(t=>t(e))},this.addToast=e=>{this.publish(e),this.toasts=[...this.toasts,e],this.trimHistory()},this.trimHistory=()=>{let e=this.toasts.length-xs;e<=0||(this.toasts=this.toasts.filter(t=>e>0&&this.dismissedToasts.has(t.id)?(this.dismissedToasts.delete(t.id),e--,!1):!0))},this.create=e=>{let{message:t,...n}=e,r=Ss(e),i=this.pendingDismissals.get(r);i!==void 0&&(cancelAnimationFrame(i),this.pendingDismissals.delete(r),this.dismissedToasts.delete(r));let a=this.dismissedToasts.has(r),o=e.dismissible===void 0||e.dismissible;return a&&(this.dismissedToasts.delete(r),this.toasts=this.toasts.filter(e=>e.id!==r)),!a&&this.toasts.find(e=>e.id===r)?this.toasts=this.toasts.map(n=>n.id===r?(this.publish({...n,...e,id:r,title:t}),{...n,...e,id:r,dismissible:o,title:t}):n):this.addToast({title:t,...n,dismissible:o,id:r}),r},this.dismiss=e=>{if(e==null)return this.getActiveToasts().forEach(e=>{this.dismissedToasts.add(e.id),this.subscribers.forEach(t=>t({id:e.id,dismiss:!0}))}),e;this.dismissedToasts.add(e);let t=this.pendingDismissals.get(e);return t!==void 0&&cancelAnimationFrame(t),this.pendingDismissals.set(e,requestAnimationFrame(()=>{this.pendingDismissals.delete(e),this.subscribers.forEach(t=>t({id:e,dismiss:!0}))})),e},this.message=(e,t)=>this.create({...t,message:e,type:void 0}),this.error=(e,t)=>this.create({...t,message:e,type:`error`}),this.success=(e,t)=>this.create({...t,type:`success`,message:e}),this.info=(e,t)=>this.create({...t,type:`info`,message:e}),this.warning=(e,t)=>this.create({...t,type:`warning`,message:e}),this.loading=(e,t)=>this.create({...t,type:`loading`,message:e}),this.promise=(e,t)=>{if(!t)return;let n;t.loading!==void 0&&(n=this.create({...t,promise:e,type:`loading`,message:t.loading,description:typeof t.description==`function`?void 0:t.description}));let r=Promise.resolve(e instanceof Function?e():e),i=n!==void 0,a,o=r.then(async e=>{if(a=[`resolve`,e],v.isValidElement(e))i=!1,this.create({id:n,type:`default`,message:e});else if(Ts(e)&&!e.ok){i=!1;let r=typeof t.error==`function`?await t.error(`HTTP error! status: ${e.status}`):t.error,a=typeof t.description==`function`?await t.description(`HTTP error! status: ${e.status}`):t.description,o=typeof r==`object`&&!v.isValidElement(r)?r:{message:r};this.create({id:n,type:`error`,description:a,...o})}else if(e instanceof Error){i=!1;let r=typeof t.error==`function`?await t.error(e):t.error,a=typeof t.description==`function`?await t.description(e):t.description,o=typeof r==`object`&&!v.isValidElement(r)?r:{message:r};this.create({id:n,type:`error`,description:a,...o})}else if(t.success!==void 0){i=!1;let r=typeof t.success==`function`?await t.success(e):t.success,a=typeof t.description==`function`?await t.description(e):t.description,o=typeof r==`object`&&!v.isValidElement(r)?r:{message:r};this.create({id:n,type:`success`,description:a,...o})}}).catch(async e=>{if(a=[`reject`,e],t.error!==void 0){i=!1;let r=typeof t.error==`function`?await t.error(e):t.error,a=typeof t.description==`function`?await t.description(e):t.description,o=typeof r==`object`&&!v.isValidElement(r)?r:{message:r};this.create({id:n,type:`error`,description:a,...o})}}).finally(()=>{i&&(this.dismiss(n),n=void 0),t.finally==null||t.finally.call(t)}),s=()=>new Promise((e,t)=>o.then(()=>a[0]===`reject`?t(a[1]):e(a[1])).catch(t));return typeof n!=`string`&&typeof n!=`number`?{unwrap:s}:Object.assign(n,{unwrap:s})},this.custom=(e,t)=>{let n=Ss(t);return this.create({...t,jsx:e(n),id:n,type:void 0}),n},this.getActiveToasts=()=>this.toasts.filter(e=>!this.dismissedToasts.has(e.id)),this.subscribers=[],this.toasts=[],this.dismissedToasts=new Set,this.pendingDismissals=new Map}},ws=(e,t)=>Cs.message(e,t),Ts=e=>e&&typeof e==`object`&&`ok`in e&&typeof e.ok==`boolean`&&`status`in e&&typeof e.status==`number`,Es=Object.assign(ws,{success:Cs.success,info:Cs.info,warning:Cs.warning,error:Cs.error,custom:Cs.custom,message:Cs.message,promise:Cs.promise,dismiss:Cs.dismiss,loading:Cs.loading},{getHistory:()=>Cs.toasts,getToasts:()=>Cs.getActiveToasts()});(function(e){if(typeof document>`u`)return;let t=document.head||document.getElementsByTagName(`head`)[0],n=document.createElement(`style`);n.type=`text/css`,t.appendChild(n),n.styleSheet?n.styleSheet.cssText=e:n.appendChild(document.createTextNode(e))})(`[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px;flex:1;min-width:0}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--normal-text);background:var(--normal-bg);border:1px solid var(--normal-border);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{-webkit-user-select:none;user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}`);function ec(e){return e.label!==void 0}var tc=3,nc=`24px`,rc=`16px`,ic=4e3,ac=356,oc=14,sc=45,cc=200;function lc(...e){return e.filter(Boolean).join(` `)}var uc=e=>{let{invert:t,toast:n,unstyled:r,interacting:i,setHeights:a,visibleToasts:o,heights:s,index:c,toasts:l,expanded:u,removeToast:d,defaultRichColors:f,closeButton:p,style:m,cancelButtonStyle:h,actionButtonStyle:g,className:_=``,descriptionClassName:y=``,duration:b,position:x,gap:S,expandByDefault:C,classNames:w,icons:T,closeButtonAriaLabel:E=`Close toast`}=e,[D,ee]=v.useState(null),[O,k]=v.useState(null),[A,te]=v.useState(!1),[ne,j]=v.useState(!1),[M,N]=v.useState(!1),[re,P]=v.useState(!1),[ie,ae]=v.useState(!1),[F,I]=v.useState(0),[oe,se]=v.useState(0),ce=v.useRef(n.duration||b||ic),le=v.useRef(null),ue=v.useRef(null),de=c===0,fe=c+1<=o,pe=n.type,me=pe??`default`,he=n.dismissible!==!1,ge=n.className||``,_e=n.descriptionClassName||``,ve=v.useMemo(()=>s.findIndex(e=>e.toastId===n.id)||0,[s,n.id]),ye=v.useMemo(()=>n.closeButton??p,[n.closeButton,p]),be=v.useMemo(()=>n.duration||b||ic,[n.duration,b]),xe=v.useRef(0),Se=v.useRef(0),Ce=v.useRef(0),we=v.useRef(null),[Te,Ee]=x.split(`-`),et=v.useMemo(()=>s.reduce((e,t,n)=>n>=ve?e:e+t.height,0),[s,ve]),tt=ys(),nt=v.useMemo(()=>e.swipeDirections??function(e){let[t,n]=e.split(`-`),r=[];return t&&r.push(t),n&&r.push(n),r}(x),[e.swipeDirections,x]),rt=n.invert||t,it=pe===`loading`;Se.current=v.useMemo(()=>ve*S+et,[ve,et]),v.useEffect(()=>{ce.current=be},[be]),v.useEffect(()=>{te(!0)},[]),v.useEffect(()=>{let e=ue.current;if(e){let t=e.getBoundingClientRect().height;return se(t),a(e=>[{toastId:n.id,height:t,position:n.position},...e]),()=>a(e=>e.filter(e=>e.toastId!==n.id))}},[a,n.id]),v.useLayoutEffect(()=>{if(!A)return;let e=ue.current,t=e.style.height;e.style.height=`auto`;let r=e.getBoundingClientRect().height;e.style.height=t,se(r),a(e=>e.find(e=>e.toastId===n.id)?e.map(e=>e.toastId===n.id?{...e,height:r}:e):[{toastId:n.id,height:r,position:n.position},...e])},[A,n.title,n.description,a,n.id,n.jsx,n.action,n.cancel]);let at=v.useCallback(()=>{j(!0),I(Se.current),a(e=>e.filter(e=>e.toastId!==n.id)),setTimeout(()=>{d(n)},cc)},[n,d,a,Se]);v.useEffect(()=>{if(n.promise&&pe===`loading`||n.duration===1/0||n.type===`loading`)return;let e;return u||i||tt?(()=>{if(Ce.current<xe.current){let e=new Date().getTime()-xe.current;ce.current-=e}Ce.current=new Date().getTime()})():ce.current!==1/0&&(xe.current=new Date().getTime(),e=setTimeout(()=>{n.onAutoClose==null||n.onAutoClose.call(n,n),at()},ce.current)),()=>clearTimeout(e)},[u,i,n,pe,tt,at]),v.useEffect(()=>{n.delete&&(at(),n.onDismiss==null||n.onDismiss.call(n,n))},[at,n.delete]);function ot(){return T?.loading?v.createElement(`div`,{className:lc(w?.loader,n?.classNames?.loader,`sonner-loader`),"data-visible":pe===`loading`},T.loading):v.createElement(ps,{className:lc(w?.loader,n?.classNames?.loader),visible:pe===`loading`})}let st=n.icon||T?.[pe]||ds(pe);return v.createElement(`li`,{tabIndex:0,ref:ue,className:lc(_,ge,w?.toast,n?.classNames?.toast,w?.[me],n?.classNames?.[me]),"data-sonner-toast":``,"data-rich-colors":n.richColors??f,"data-styled":!(n.jsx||n.unstyled||r),"data-mounted":A,"data-promise":!!n.promise,"data-swiped":ie,"data-removed":ne,"data-visible":fe,"data-y-position":Te,"data-x-position":Ee,"data-index":c,"data-front":de,"data-swiping":M,"data-dismissible":he,"data-type":pe,"data-invert":rt,"data-swipe-out":re,"data-swipe-direction":O,"data-expanded":!!(u||C&&A),"data-testid":n.testId,style:{"--index":c,"--toasts-before":c,"--z-index":l.length-c,"--offset":`${ne?F:Se.current}px`,"--initial-height":C?`auto`:`${oe}px`,...m,...n.style},onDragEnd:()=>{N(!1),ee(null),we.current=null},onPointerDown:e=>{e.button!==2&&!it&&he&&(le.current=new Date,I(Se.current),e.target.setPointerCapture(e.pointerId),e.target.tagName!==`BUTTON`&&(N(!0),we.current={x:e.clientX,y:e.clientY}))},onPointerUp:()=>{if(re||!he)return;we.current=null;let e=Number(ue.current?.style.getPropertyValue(`--swipe-amount-x`).replace(`px`,``)||0),t=Number(ue.current?.style.getPropertyValue(`--swipe-amount-y`).replace(`px`,``)||0),r=new Date().getTime()-le.current?.getTime(),i=D===`x`?e:t,a=Math.abs(i)/r;if((D===`x`?nt.includes(e>0?`right`:`left`):nt.includes(t>0?`bottom`:`top`))&&(Math.abs(i)>=sc||a>.11))I(Se.current),n.onDismiss==null||n.onDismiss.call(n,n),k(D===`x`?e>0?`right`:`left`:t>0?`down`:`up`),at(),P(!0);else{var o,s;(o=ue.current)==null||o.style.setProperty(`--swipe-amount-x`,`0px`),(s=ue.current)==null||s.style.setProperty(`--swipe-amount-y`,`0px`),ae(!1),N(!1),ee(null)}},onPointerMove:e=>{var t,n;if(!we.current||!he||window.getSelection()?.toString().length>0)return;let r=e.clientY-we.current.y,i=e.clientX-we.current.x;!D&&(Math.abs(i)>1||Math.abs(r)>1)&&ee(Math.abs(i)>Math.abs(r)?`x`:`y`);let a={x:0,y:0},o=e=>1/(1.5+Math.abs(e)/20);if(D===`y`){if(nt.includes(`top`)||nt.includes(`bottom`)){if(nt.includes(`top`)&&r<0||nt.includes(`bottom`)&&r>0)a.y=r;else{let e=r*o(r);a.y=Math.abs(e)<Math.abs(r)?e:r}}}else if(D===`x`&&(nt.includes(`left`)||nt.includes(`right`))){if(nt.includes(`left`)&&i<0||nt.includes(`right`)&&i>0)a.x=i;else{let e=i*o(i);a.x=Math.abs(e)<Math.abs(i)?e:i}}(Math.abs(a.x)>0||Math.abs(a.y)>0)&&ae(!0),(t=ue.current)==null||t.style.setProperty(`--swipe-amount-x`,`${a.x}px`),(n=ue.current)==null||n.style.setProperty(`--swipe-amount-y`,`${a.y}px`)}},ye&&!n.jsx&&pe!==`loading`?v.createElement(`button`,{"aria-label":E,"data-disabled":it,"data-close-button":!0,onClick:it||!he?()=>{}:()=>{at(),n.onDismiss==null||n.onDismiss.call(n,n)},className:lc(w?.closeButton,n?.classNames?.closeButton)},T?.close??vs):null,(pe||n.icon||n.promise)&&n.icon!==null&&(T?.[pe]!==null||n.icon)?v.createElement(`div`,{"data-icon":``,className:lc(w?.icon,n?.classNames?.icon)},pe===`loading`?n.icon||ot():n.promise?ot():null,pe===`loading`?null:st):null,v.createElement(`div`,{"data-content":``,className:lc(w?.content,n?.classNames?.content)},v.createElement(`div`,{"data-title":``,className:lc(w?.title,n?.classNames?.title)},n.jsx?n.jsx:typeof n.title==`function`?n.title():n.title),n.description?v.createElement(`div`,{"data-description":``,className:lc(y,_e,w?.description,n?.classNames?.description)},typeof n.description==`function`?n.description():n.description):null),v.isValidElement(n.cancel)?n.cancel:n.cancel&&ec(n.cancel)?v.createElement(`button`,{"data-button":!0,"data-cancel":!0,style:n.cancelButtonStyle||h,onClick:e=>{ec(n.cancel)&&he&&(n.cancel.onClick==null||n.cancel.onClick.call(n.cancel,e),at())},className:lc(w?.cancelButton,n?.classNames?.cancelButton)},n.cancel.label):null,v.isValidElement(n.action)?n.action:n.action&&ec(n.action)?v.createElement(`button`,{"data-button":!0,"data-action":!0,style:n.actionButtonStyle||g,onClick:e=>{ec(n.action)&&(n.action.onClick==null||n.action.onClick.call(n.action,e),e.defaultPrevented||at())},className:lc(w?.actionButton,n?.classNames?.actionButton)},n.action.label):null)};function dc(){if(typeof window>`u`||typeof document>`u`)return`ltr`;let e=document.documentElement.getAttribute(`dir`);return e===`auto`||!e?window.getComputedStyle(document.documentElement).direction:e}function fc(e,t){let n={};return[e,t].forEach((e,t)=>{let r=t===1,i=r?`--mobile-offset`:`--offset`,a=r?rc:nc;function o(e){[`top`,`right`,`bottom`,`left`].forEach(t=>{n[`${i}-${t}`]=typeof e==`number`?`${e}px`:e})}typeof e==`number`||typeof e==`string`?o(e):typeof e==`object`?[`top`,`right`,`bottom`,`left`].forEach(t=>{e[t]===void 0?n[`${i}-${t}`]=a:n[`${i}-${t}`]=typeof e[t]==`number`?`${e[t]}px`:e[t]}):o(a)}),n}var pc=v.forwardRef(function(e,t){let{id:n,invert:r,position:i=`bottom-right`,hotkey:a=[`altKey`,`KeyT`],expand:o,closeButton:s,className:c,offset:l,mobileOffset:u,theme:d=`light`,richColors:f,duration:p,style:m,visibleToasts:h=tc,toastOptions:g,dir:_=dc(),gap:y=oc,icons:b,customAriaLabel:x,containerAriaLabel:S=`Notifications`}=e,[C,w]=v.useState([]),T=v.useMemo(()=>n?C.filter(e=>e.toasterId===n):C.filter(e=>!e.toasterId),[C,n]),E=v.useMemo(()=>Array.from(new Set([i].concat(T.filter(e=>e.position).map(e=>e.position)))),[T,i]),[D,ee]=v.useState([]),[O,k]=v.useState(!1),[A,te]=v.useState(!1),[ne,j]=v.useState(d===`system`?typeof window<`u`&&window.matchMedia&&window.matchMedia(`(prefers-color-scheme: dark)`).matches?`dark`:`light`:d),M=v.useRef(null),N=a.join(`+`).replace(/Key/g,``).replace(/Digit/g,``),re=v.useRef(null),P=v.useRef(!1),ie=v.useCallback(e=>{w(t=>(t.find(t=>t.id===e.id)?.delete||Cs.dismiss(e.id),t.filter(({id:t})=>t!==e.id)))},[]);return v.useEffect(()=>Cs.subscribe(e=>{e.dismiss?requestAnimationFrame(()=>{w(t=>t.map(t=>t.id===e.id?{...t,delete:!0}:t))}):setTimeout(()=>{us.flushSync(()=>{w(t=>{let n=t.findIndex(t=>t.id===e.id);return n===-1?[e,...t]:[...t.slice(0,n),{...t[n],...e},...t.slice(n+1)]})})})}),[]),v.useEffect(()=>{if(d!==`system`){j(d);return}if(d===`system`&&(window.matchMedia&&window.matchMedia(`(prefers-color-scheme: dark)`).matches?j(`dark`):j(`light`)),typeof window>`u`)return;let e=window.matchMedia(`(prefers-color-scheme: dark)`);try{e.addEventListener(`change`,({matches:e})=>{j(e?`dark`:`light`)})}catch{e.addListener(({matches:e})=>{try{j(e?`dark`:`light`)}catch(e){console.error(e)}})}},[d]),v.useEffect(()=>{C.length<=1&&k(!1)},[C]),v.useEffect(()=>{let e=e=>{if(a.length>0&&a.every(t=>e[t]||e.code===t)){var t;k(!0),(t=M.current)==null||t.focus()}e.code===`Escape`&&(document.activeElement===M.current||M.current?.contains(document.activeElement))&&k(!1)};return document.addEventListener(`keydown`,e),()=>document.removeEventListener(`keydown`,e)},[a]),v.useEffect(()=>{if(M.current)return()=>{re.current&&(re.current.focus({preventScroll:!0}),re.current=null,P.current=!1)}},[M.current]),v.createElement(`section`,{ref:t,"aria-label":x??`${S} ${N}`,tabIndex:-1,"aria-live":`polite`,"aria-relevant":`additions text`,"aria-atomic":`false`,suppressHydrationWarning:!0,"data-react-aria-top-layer":!0},E.map((t,n)=>{let[i,a]=t.split(`-`);return T.length?v.createElement(`ol`,{key:t,dir:_===`auto`?dc():_,tabIndex:-1,ref:M,className:c,"data-sonner-toaster":!0,"data-sonner-theme":ne,"data-y-position":i,"data-x-position":a,style:{"--front-toast-height":`${D[0]?.height||0}px`,"--width":`${ac}px`,"--gap":`${y}px`,...m,...fc(l,u)},onBlur:e=>{P.current&&!e.currentTarget.contains(e.relatedTarget)&&(P.current=!1,re.current&&=(re.current.focus({preventScroll:!0}),null))},onFocus:e=>{e.target instanceof HTMLElement&&e.target.dataset.dismissible===`false`||P.current||(P.current=!0,re.current=e.relatedTarget)},onMouseEnter:()=>k(!0),onMouseMove:()=>k(!0),onMouseLeave:()=>{A||k(!1)},onDragEnd:()=>k(!1),onPointerDown:e=>{e.target instanceof HTMLElement&&e.target.dataset.dismissible===`false`||te(!0)},onPointerUp:()=>te(!1)},T.filter(e=>!e.position&&n===0||e.position===t).map((n,i)=>v.createElement(uc,{key:n.id,icons:b,index:i,toast:n,defaultRichColors:f,duration:g?.duration??p,className:g?.className,descriptionClassName:g?.descriptionClassName,invert:r,visibleToasts:h,closeButton:g?.closeButton??s,interacting:A,position:t,style:g?.style,unstyled:g?.unstyled,classNames:g?.classNames,cancelButtonStyle:g?.cancelButtonStyle,actionButtonStyle:g?.actionButtonStyle,closeButtonAriaLabel:g?.closeButtonAriaLabel,removeToast:ie,toasts:T.filter(e=>e.position==n.position),heights:D.filter(e=>e.position==n.position),setHeights:ee,expandByDefault:o,gap:y,expanded:O,swipeDirections:e.swipeDirections}))):null}))}),mc=y.createContext(void 0);function hc({children:e}){let[t,n]=y.useState(!1);return L.jsx(mc.Provider,{value:{sidebarCollapsed:t,setSidebarCollapsed:n},children:e})}function gc(){return new es({defaultOptions:{queries:{staleTime:3e4,retry:1,refetchOnWindowFocus:!1}}})}var _c;function vc({children:e}){let t=typeof window>`u`?gc():_c||=gc();return L.jsx(xi,{client:t,children:L.jsxs(hc,{children:[e,L.jsx(pc,{theme:`dark`,richColors:!0,position:`top-right`,toastOptions:{style:{background:`rgba(15, 23, 42, 0.92)`,backdropFilter:`blur(12px)`,border:`1px solid rgba(255, 255, 255, 0.16)`,color:`#f8fafc`,borderRadius:`14px`,padding:`14px 16px`,fontSize:`13px`,fontWeight:500,boxShadow:`0 20px 25px -5px rgba(0, 0, 0, 0.5)`}}})]})})}function yc(){let e=un();return y.useMemo(()=>({push:t=>e(t),replace:t=>e(t,{replace:!0}),back:()=>e(-1),forward:()=>e(1),refresh:()=>window.location.reload(),prefetch:()=>{}}),[e])}function bc(){let{pathname:e}=sn();return e}function xc(){let[e]=ui();return e}function R({href:e,children:t,...n}){return L.jsx(ai,{to:e,...n,children:t})}var Sc=class{constructor(){if(this.listeners=new Set,this.hydrated=!1,this.state=this.getInitialState(),typeof window<`u`){try{localStorage.removeItem(`shopsavy_retail_store_v2`)}catch{}this.hydrateFromDatabase()}}async hydrateFromDatabase(){try{let e=await fetch(`/api/store`,{cache:`no-store`});if(!e.ok)return;let t=await e.json();t?.success&&t.data&&(this.state={...this.getInitialState(),...t.data,currentStaffId:t.data.staff?.[0]?.id||`staff_1`})}catch(e){console.warn(`Failed to hydrate store from PostgreSQL:`,e)}finally{this.hydrated=!0,this.notify()}}async syncToDatabase(e,t){if(typeof window<`u`)try{await fetch(`/api/store`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({action:e,payload:t})})}catch(t){console.error(`Failed to sync ${e} to PostgreSQL:`,t)}}getInitialState(){return{settings:{shopName:`ShopSavy SuperMart`,tagline:``,ownerName:``,phone:``,email:``,gstin:``,address:``,currency:`₹`,currencyCode:`INR`,timezone:`Asia/Kolkata`,invoicePrefix:`INV-`,defaultTaxRate:5,taxInclusive:!0,receiptFooter:`Thank you for shopping with us!`,upiId:``,allowNegativeStock:!1,defaultReorderThreshold:10,expiryWarningDays:7,activeStoreId:`default_store`,stores:[]},staff:[],currentStaffId:`staff_1`,categories:[],suppliers:[],customers:[],products:[],batches:[],purchaseOrders:[],sales:[],stockMovements:[],expenses:[],udharTransactions:[],supplierTransactions:[],activityLogs:[],parkedSales:[],soundEnabled:!0}}saveState(){this.notify()}subscribe(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}notify(){for(let e of this.listeners)e(this.state)}getState(){return this.state}playBeep(){if(this.state.soundEnabled&&typeof window<`u`)try{let e=new(window.AudioContext||window.webkitAudioContext),t=e.createOscillator(),n=e.createGain();t.connect(n),n.connect(e.destination),t.type=`sine`,t.frequency.setValueAtTime(880,e.currentTime),n.gain.setValueAtTime(.1,e.currentTime),n.gain.exponentialRampToValueAtTime(.01,e.currentTime+.1),t.start(),t.stop(e.currentTime+.1)}catch{}}playSuccessChime(){if(this.state.soundEnabled&&typeof window<`u`)try{let e=new(window.AudioContext||window.webkitAudioContext);[523.25,659.25,783.99,1046.5].forEach((t,n)=>{let r=e.createOscillator(),i=e.createGain();r.connect(i),i.connect(e.destination),r.type=`triangle`,r.frequency.setValueAtTime(t,e.currentTime+n*.08),i.gain.setValueAtTime(.15,e.currentTime+n*.08),i.gain.exponentialRampToValueAtTime(.001,e.currentTime+n*.08+.25),r.start(e.currentTime+n*.08),r.stop(e.currentTime+n*.08+.25)})}catch{}}toggleSound(){this.state.soundEnabled=!this.state.soundEnabled,this.saveState()}getCurrentStaff(){return this.state.staff.find(e=>e.id===this.state.currentStaffId)||this.state.staff[0]}setCurrentStaff(e){this.state.currentStaffId=e;let t=this.getCurrentStaff();this.logActivity(`STAFF_SWITCH`,`Switched active user to ${t.name} (${t.role})`),this.saveState()}can(e){let t=this.getCurrentStaff()?.role||`CASHIER`;return t===`OWNER`||({VIEW_COST_PRICE:[`OWNER`,`MANAGER`,`ACCOUNTANT`],VIEW_PROFIT:[`OWNER`,`MANAGER`,`ACCOUNTANT`],DELETE_SALE:[`OWNER`],DELETE_PRODUCT:[`OWNER`,`MANAGER`],EDIT_PRICES:[`OWNER`,`MANAGER`],PERFORM_STOCK_COUNT:[`OWNER`,`MANAGER`,`INVENTORY_MANAGER`],CREATE_PO:[`OWNER`,`MANAGER`,`INVENTORY_MANAGER`],MANAGE_STAFF:[`OWNER`],MANAGE_SETTINGS:[`OWNER`],VIEW_REPORTS:[`OWNER`,`MANAGER`,`ACCOUNTANT`],RECORD_EXPENSES:[`OWNER`,`MANAGER`,`ACCOUNTANT`],PROCESS_POS:[`OWNER`,`MANAGER`,`CASHIER`,`INVENTORY_MANAGER`,`ACCOUNTANT`],MANAGE_CUSTOMERS:[`OWNER`,`MANAGER`,`CASHIER`,`ACCOUNTANT`]}[e]||[]).includes(t)}logActivity(e,t){let n=this.getCurrentStaff(),r={id:`act_${Date.now()}_${Math.random().toString(36).substr(2,4)}`,timestamp:new Date().toISOString(),actor:n.name,role:n.role,action:e,details:t};this.state.activityLogs=[r,...this.state.activityLogs.slice(0,199)]}recordStockMovement({productId:e,productName:t,sku:n,type:r,quantityDelta:i,previousStock:a,newStock:o,reference:s=``,reason:c=``,storeId:l=null}){let u=this.getCurrentStaff(),d={id:`mov_${Date.now()}_${Math.random().toString(36).substr(2,4)}`,date:new Date().toISOString(),productId:e,productName:t,sku:n,type:r,quantityDelta:i,previousStock:a,newStock:o,reference:s,reason:c,staffName:u.name,storeId:l||this.state.settings.activeStoreId};return this.state.stockMovements=[d,...this.state.stockMovements],d}addProduct(e){let t={id:`prod_${Date.now()}_${Math.random().toString(36).substr(2,4)}`,sku:e.sku||`SKU-${Date.now().toString().slice(-4)}`,barcode:e.barcode||`${Math.floor(1e12+Math.random()*9e12)}`,name:e.name,category:e.category||`cat_staples`,brand:e.brand||`General`,description:e.description||``,image:e.image||`https://images.unsplash.com/photo-1542838132-92c53300491e?w=300&auto=format&fit=crop&q=60`,purchasePrice:Number(e.purchasePrice)||0,sellingPrice:Number(e.sellingPrice)||0,mrp:Number(e.mrp)||Number(e.sellingPrice)||0,taxRate:Number(e.taxRate)||0,stock:Number(e.stock)||0,minStock:Number(e.minStock)||this.state.settings.defaultReorderThreshold,reorderQuantity:Number(e.reorderQuantity)||20,unit:e.unit||`pcs`,supplierId:e.supplierId||``,location:e.location||`General Shelf`,hasVariants:!!e.hasVariants,variants:e.variants||[],hasBatches:!!e.hasBatches,status:Number(e.stock)<=0?`OUT_OF_STOCK`:Number(e.stock)<=(Number(e.minStock)||10)?`LOW_STOCK`:`IN_STOCK`,avgDailySales:5,storeStocks:{[this.state.settings.activeStoreId]:Number(e.stock)||0}};return this.state.products=[t,...this.state.products],t.stock>0&&this.recordStockMovement({productId:t.id,productName:t.name,sku:t.sku,type:`MANUAL_ADJUSTMENT`,quantityDelta:t.stock,previousStock:0,newStock:t.stock,reason:`Initial product creation stock`}),this.logActivity(`PRODUCT_CREATED`,`Added new product ${t.name} (SKU: ${t.sku}, Stock: ${t.stock})`),this.saveState(),this.syncToDatabase(`ADD_PRODUCT`,t),t}updateProduct(e,t){let n=this.state.products.findIndex(t=>t.id===e);if(n===-1)return null;let r=this.state.products[n],i=r.stock,a=t.stock===void 0?i:Number(t.stock);a!==i&&this.recordStockMovement({productId:r.id,productName:t.name||r.name,sku:t.sku||r.sku,type:`MANUAL_ADJUSTMENT`,quantityDelta:a-i,previousStock:i,newStock:a,reason:t.stockAdjustmentReason||`Manual stock adjustment in product details`});let o={...r,...t,stock:a,status:a<=0?`OUT_OF_STOCK`:a<=(t.minStock??r.minStock)?`LOW_STOCK`:`IN_STOCK`};return this.state.products[n]=o,this.logActivity(`PRODUCT_UPDATED`,`Updated product ${o.name} (Price: ₹${o.sellingPrice}, Stock: ${o.stock})`),this.saveState(),this.syncToDatabase(`UPDATE_PRODUCT`,{id:e,...t,stock:a,status:o.status}),o}deleteProduct(e){let t=this.state.products.find(t=>t.id===e);return t?(this.state.products=this.state.products.filter(t=>t.id!==e),this.logActivity(`PRODUCT_DELETED`,`Deleted product ${t.name} (SKU: ${t.sku})`),this.saveState(),this.syncToDatabase(`DELETE_PRODUCT`,{id:e}),!0):!1}completeSale({customerId:e=null,customerName:t=`Walk-in Customer`,customerPhone:n=``,items:r,subtotal:i,discountTotal:a=0,taxTotal:o=0,grandTotal:s,paymentMethod:c=`CASH`,notes:l=``}){let u=this.getCurrentStaff(),d=`${this.state.settings.invoicePrefix}${Math.floor(1e4+Math.random()*9e4)}`,f=`sale_${Date.now()}`;for(let e of r){let t=this.state.products.findIndex(t=>t.id===e.productId);if(t!==-1){let n=this.state.products[t],r=n.stock,i=Math.max(0,r-e.quantity),a=n.variants;e.variantId&&Array.isArray(a)&&(a=a.map(t=>t.id===e.variantId?{...t,stock:Math.max(0,(t.stock||0)-e.quantity)}:t)),this.state.products[t]={...n,stock:i,variants:a,status:i<=0?`OUT_OF_STOCK`:i<=n.minStock?`LOW_STOCK`:`IN_STOCK`},this.recordStockMovement({productId:n.id,productName:e.productName||n.name,sku:e.sku||n.sku,type:`SALE`,quantityDelta:-e.quantity,previousStock:r,newStock:i,reference:d,reason:`Sold via POS (${c})`})}}if(e){let t=this.state.customers.findIndex(t=>t.id===e);if(t!==-1){let e=this.state.customers[t],n=Math.floor(s/100),r=e.outstandingBalance;if(c===`CREDIT`){r+=s;let t={id:`udh_${Date.now()}`,customerId:e.id,customerName:e.name,date:new Date().toISOString(),type:`CREDIT_PURCHASE`,amount:s,balanceAfter:r,reference:d,notes:`Purchase on credit (Bill #${d})`};this.state.udharTransactions=[t,...this.state.udharTransactions]}this.state.customers[t]={...e,totalPurchases:(e.totalPurchases||0)+s,orderCount:(e.orderCount||0)+1,loyaltyPoints:(e.loyaltyPoints||0)+n,outstandingBalance:r,lastPurchaseDate:new Date().toISOString()}}}let p={id:f,invoiceNumber:d,customerId:e,customerName:t,customerPhone:n,cashierName:u.name,cashierId:u.id,date:new Date().toISOString(),items:r,subtotal:i,discountTotal:a,taxTotal:o,grandTotal:s,paymentMethod:c,paymentStatus:c===`CREDIT`?`PENDING_UDHAR`:`PAID`,storeId:this.state.settings.activeStoreId,status:`COMPLETED`,notes:l};return this.state.sales=[p,...this.state.sales],this.logActivity(`INVOICE_CREATED`,`Completed sale #${d} for ₹${s} (${c}) to ${t}`),this.playSuccessChime(),this.saveState(),this.syncToDatabase(`CREATE_SALE`,p),p}parkSale(e){let t={id:`park_${Date.now()}`,timestamp:new Date().toISOString(),customerName:e.customerName||`Walk-in`,customerId:e.customerId||null,items:e.items||[],subtotal:e.subtotal||0,grandTotal:e.grandTotal||0};return this.state.parkedSales=[t,...this.state.parkedSales],this.logActivity(`SALE_HELD`,`Parked cart for ${t.customerName} (${t.items.length} items)`),this.saveState(),t}resumeParkedSale(e){let t=this.state.parkedSales.find(t=>t.id===e);return t?(this.state.parkedSales=this.state.parkedSales.filter(t=>t.id!==e),this.logActivity(`SALE_RESUMED`,`Resumed parked cart for ${t.customerName}`),this.saveState(),t):null}deleteParkedSale(e){this.state.parkedSales=this.state.parkedSales.filter(t=>t.id!==e),this.saveState()}processReturn({invoiceNumber:e,items:t,refundTotal:n,refundMethod:r=`CASH`,notes:i=``}){this.getCurrentStaff();for(let n of t)if(n.returnToStock){let t=this.state.products.findIndex(e=>e.id===n.productId);if(t!==-1){let r=this.state.products[t],i=r.stock,a=i+n.quantity;this.state.products[t]={...r,stock:a,status:a<=0?`OUT_OF_STOCK`:a<=r.minStock?`LOW_STOCK`:`IN_STOCK`},this.recordStockMovement({productId:r.id,productName:r.name,sku:r.sku,type:`SALE_RETURN`,quantityDelta:n.quantity,previousStock:i,newStock:a,reference:e,reason:`Return refund: ${n.reason||`Customer Return`}`})}}let a=this.state.sales.findIndex(t=>t.invoiceNumber===e);a!==-1&&(this.state.sales[a]={...this.state.sales[a],status:`REFUNDED`,refundNotes:i,refundedAt:new Date().toISOString(),refundTotal:n}),this.logActivity(`REFUND_PROCESSED`,`Processed refund for ${e} (₹${n} via ${r})`),this.saveState()}applyStockCountAdjustment({counts:e,notes:t=``}){this.getCurrentStaff();let n=`count_${Date.now()}`;for(let r of e)if(r.difference!==0){let e=this.state.products.findIndex(e=>e.id===r.productId);if(e!==-1){let i=this.state.products[e],a=i.stock,o=Math.max(0,r.physicalCount),s=r.reason===`Damaged`?`DAMAGE`:r.reason===`Missing`?`LOSS`:r.reason===`Expired`?`EXPIRED`:`STOCK_COUNT`;this.state.products[e]={...i,stock:o,status:o<=0?`OUT_OF_STOCK`:o<=i.minStock?`LOW_STOCK`:`IN_STOCK`},this.recordStockMovement({productId:i.id,productName:i.name,sku:i.sku,type:s,quantityDelta:r.difference,previousStock:a,newStock:o,reference:n,reason:`Physical Count: ${r.reason} (${t})`})}}this.logActivity(`STOCK_COUNT`,`Applied physical stock count adjustment for ${e.length} products`),this.saveState()}createPurchaseOrder(e){let t=`PO-${new Date().getFullYear()}-${Math.floor(1e3+Math.random()*9e3)}`,n={id:`po_${Date.now()}`,poNumber:t,supplierId:e.supplierId,supplierName:e.supplierName,expectedDate:e.expectedDate||new Date(Date.now()+2592e5).toISOString().split(`T`)[0],orderDate:new Date().toISOString().split(`T`)[0],status:`ORDERED`,items:e.items||[],subtotal:e.subtotal||0,tax:e.tax||0,grandTotal:e.grandTotal||0,notes:e.notes||``,storeId:this.state.settings.activeStoreId,createdAt:new Date().toISOString()};return this.state.purchaseOrders=[n,...this.state.purchaseOrders],this.logActivity(`PO_CREATED`,`Created PO #${t} for ${n.supplierName} (₹${n.grandTotal})`),this.saveState(),n}receivePurchaseOrder(e,t){let n=this.state.purchaseOrders.findIndex(t=>t.id===e);if(n===-1)return!1;let r=this.state.purchaseOrders[n],i=0;for(let e of t){let t=Number(e.receivedQuantity)||0;if(t>0){let n=this.state.products.findIndex(t=>t.id===e.productId);if(n!==-1){let a=this.state.products[n],o=a.stock,s=o+t;this.state.products[n]={...a,stock:s,status:s<=0?`OUT_OF_STOCK`:s<=a.minStock?`LOW_STOCK`:`IN_STOCK`},this.recordStockMovement({productId:a.id,productName:a.name,sku:a.sku,type:`PURCHASE`,quantityDelta:t,previousStock:o,newStock:s,reference:r.poNumber,reason:`Goods receipt from ${r.supplierName}`}),i+=t*(e.costPrice||a.purchasePrice)}}}let a=this.state.suppliers.findIndex(e=>e.id===r.supplierId);if(a!==-1){let e=this.state.suppliers[a],t=(e.outstandingBalance||0)+i;this.state.suppliers[a]={...e,outstandingBalance:t};let n={id:`sup_tx_${Date.now()}`,supplierId:e.id,supplierName:e.name,date:new Date().toISOString(),type:`PURCHASE_BILL`,amount:i,balanceAfter:t,reference:r.poNumber,notes:`Received items against ${r.poNumber}`};this.state.supplierTransactions=[n,...this.state.supplierTransactions]}return this.state.purchaseOrders[n]={...r,status:`RECEIVED`,receivedAt:new Date().toISOString(),items:t},this.logActivity(`PO_RECEIVED`,`Received goods for PO #${r.poNumber} from ${r.supplierName} (₹${i})`),this.playSuccessChime(),this.saveState(),!0}addCustomer(e){let t={id:`cust_${Date.now()}`,name:e.name,phone:e.phone||``,email:e.email||``,address:e.address||``,outstandingBalance:Number(e.openingBalance)||0,creditLimit:Number(e.creditLimit)||5e3,loyaltyPoints:0,totalPurchases:0,orderCount:0,lastPurchaseDate:null,notes:e.notes||``,createdAt:new Date().toISOString()};return this.state.customers=[t,...this.state.customers],t.outstandingBalance>0&&(this.state.udharTransactions=[{id:`udh_${Date.now()}`,customerId:t.id,customerName:t.name,date:new Date().toISOString(),type:`OPENING_BALANCE`,amount:t.outstandingBalance,balanceAfter:t.outstandingBalance,reference:`OPENING`,notes:`Initial balance upon customer creation`},...this.state.udharTransactions]),this.logActivity(`CUSTOMER_CREATED`,`Added customer ${t.name} (${t.phone})`),this.saveState(),this.syncToDatabase(`ADD_CUSTOMER`,t),t}recordUdharPayment(e,t,n=`CASH`,r=``){let i=this.state.customers.findIndex(t=>t.id===e);if(i===-1)return!1;let a=this.state.customers[i],o=a.outstandingBalance,s=Math.max(0,o-Number(t));this.state.customers[i]={...a,outstandingBalance:s};let c={id:`udh_${Date.now()}`,customerId:a.id,customerName:a.name,date:new Date().toISOString(),type:`PAYMENT_RECEIVED`,amount:-Number(t),balanceAfter:s,reference:`REC-${Date.now().toString().slice(-4)}`,notes:`${n} payment received: ${r}`};return this.state.udharTransactions=[c,...this.state.udharTransactions],this.logActivity(`UDHAR_PAYMENT`,`Received Udhar payment of ₹${t} (${n}) from ${a.name}. Balance: ₹${s}`),this.playSuccessChime(),this.saveState(),!0}addSupplier(e){let t={id:`sup_${Date.now()}`,name:e.name,contactPerson:e.contactPerson||``,phone:e.phone||``,email:e.email||``,gstin:e.gstin||``,address:e.address||``,paymentTerms:e.paymentTerms||`Net 15`,outstandingBalance:Number(e.openingBalance)||0,categoriesSupplied:e.categoriesSupplied||[],rating:4.8,createdAt:new Date().toISOString()};return this.state.suppliers=[t,...this.state.suppliers],this.logActivity(`SUPPLIER_CREATED`,`Added supplier ${t.name}`),this.saveState(),this.syncToDatabase(`ADD_SUPPLIER`,t),t}recordSupplierPayment(e,t,n=`Bank Transfer`,r=``){let i=this.state.suppliers.findIndex(t=>t.id===e);if(i===-1)return!1;let a=this.state.suppliers[i],o=a.outstandingBalance,s=Math.max(0,o-Number(t));this.state.suppliers[i]={...a,outstandingBalance:s};let c={id:`sup_tx_${Date.now()}`,supplierId:a.id,supplierName:a.name,date:new Date().toISOString(),type:`PAYMENT_MADE`,amount:-Number(t),balanceAfter:s,reference:`PMT-${Date.now().toString().slice(-4)}`,notes:`${n} payment: ${r}`};return this.state.supplierTransactions=[c,...this.state.supplierTransactions],this.logActivity(`SUPPLIER_PAYMENT`,`Paid ₹${t} to ${a.name} via ${n}. Balance: ₹${s}`),this.saveState(),!0}addExpense(e){let t={id:`exp_${Date.now()}`,category:e.category||`Miscellaneous`,amount:Number(e.amount)||0,date:e.date||new Date().toISOString().split(`T`)[0],paymentMode:e.paymentMode||`Cash`,paidTo:e.paidTo||``,description:e.description||``,storeId:this.state.settings.activeStoreId};return this.state.expenses=[t,...this.state.expenses],this.logActivity(`EXPENSE_ADDED`,`Recorded expense: ₹${t.amount} for ${t.category} (${t.description})`),this.saveState(),this.syncToDatabase(`ADD_EXPENSE`,t),t}deleteExpense(e){this.state.expenses=this.state.expenses.filter(t=>t.id!==e),this.saveState()}updateSettings(e){this.state.settings={...this.state.settings,...e},this.logActivity(`SETTINGS_UPDATED`,`Updated shop settings`),this.saveState()}setActiveStore(e){this.state.settings.activeStoreId=e,this.saveState()}exportBackupJSON(){let e=`data:text/json;charset=utf-8,`+encodeURIComponent(JSON.stringify(this.state,null,2)),t=document.createElement(`a`);t.setAttribute(`href`,e),t.setAttribute(`download`,`shopsavy_backup_${new Date().toISOString().split(`T`)[0]}.json`),document.body.appendChild(t),t.click(),t.remove()}importBackupJSON(e){try{let t=JSON.parse(e);if(t.products&&t.settings)return this.state=t,this.saveState(),!0}catch(e){console.error(`Invalid backup JSON file:`,e)}return!1}resetToDemoData(){this.state=this.getInitialState(),this.saveState()}},Cc=null;function z(){return Cc||=new Sc}function B({size:e=20,color:t=`currentColor`,className:n=``,children:r,...i}){return L.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:e,height:e,viewBox:`0 0 24 24`,fill:`none`,stroke:t,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:n,...i,children:r})}var V={Dashboard:e=>L.jsxs(B,{...e,children:[L.jsx(`rect`,{width:`7`,height:`9`,x:`3`,y:`3`,rx:`1`}),L.jsx(`rect`,{width:`7`,height:`5`,x:`14`,y:`3`,rx:`1`}),L.jsx(`rect`,{width:`7`,height:`9`,x:`14`,y:`12`,rx:`1`}),L.jsx(`rect`,{width:`7`,height:`5`,x:`3`,y:`16`,rx:`1`})]}),POS:e=>L.jsxs(B,{...e,children:[L.jsx(`rect`,{width:`18`,height:`14`,x:`3`,y:`3`,rx:`2`}),L.jsx(`line`,{x1:`3`,x2:`21`,y1:`9`,y2:`9`}),L.jsx(`line`,{x1:`7`,x2:`7.01`,y1:`14`,y2:`14`,strokeWidth:`3`}),L.jsx(`line`,{x1:`12`,x2:`12.01`,y1:`14`,y2:`14`,strokeWidth:`3`}),L.jsx(`line`,{x1:`17`,x2:`17.01`,y1:`14`,y2:`14`,strokeWidth:`3`}),L.jsx(`path`,{d:`M7 21h10`}),L.jsx(`path`,{d:`M12 17v4`})]}),ShoppingCart:e=>L.jsxs(B,{...e,children:[L.jsx(`circle`,{cx:`8`,cy:`21`,r:`1`}),L.jsx(`circle`,{cx:`19`,cy:`21`,r:`1`}),L.jsx(`path`,{d:`M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12`})]}),Package:e=>L.jsxs(B,{...e,children:[L.jsx(`path`,{d:`m7.5 4.27 9 5.15`}),L.jsx(`path`,{d:`M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z`}),L.jsx(`path`,{d:`m3.3 7 8.7 5 8.7-5`}),L.jsx(`path`,{d:`M12 22V12`})]}),Barcode:e=>L.jsxs(B,{...e,children:[L.jsx(`path`,{d:`M3 5v14`}),L.jsx(`path`,{d:`M8 5v14`}),L.jsx(`path`,{d:`M12 5v14`}),L.jsx(`path`,{d:`M17 5v14`}),L.jsx(`path`,{d:`M21 5v14`})]}),Layers:e=>L.jsxs(B,{...e,children:[L.jsx(`polygon`,{points:`12 2 2 7 12 12 22 7 12 2`}),L.jsx(`polyline`,{points:`2 17 12 22 22 17`}),L.jsx(`polyline`,{points:`2 12 12 17 22 12`})]}),FileText:e=>L.jsxs(B,{...e,children:[L.jsx(`path`,{d:`M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z`}),L.jsx(`path`,{d:`M14 2v4a2 2 0 0 0 2 2h4`}),L.jsx(`path`,{d:`M10 9H8`}),L.jsx(`path`,{d:`M16 13H8`}),L.jsx(`path`,{d:`M16 17H8`})]}),Users:e=>L.jsxs(B,{...e,children:[L.jsx(`path`,{d:`M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`}),L.jsx(`circle`,{cx:`9`,cy:`7`,r:`4`}),L.jsx(`path`,{d:`M22 21v-2a4 4 0 0 0-3-3.87`}),L.jsx(`path`,{d:`M16 3.13a4 4 0 0 1 0 7.75`})]}),Truck:e=>L.jsxs(B,{...e,children:[L.jsx(`path`,{d:`M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2`}),L.jsx(`path`,{d:`M15 18H9`}),L.jsx(`path`,{d:`M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14v10Z`}),L.jsx(`circle`,{cx:`17`,cy:`18`,r:`2`}),L.jsx(`circle`,{cx:`7`,cy:`18`,r:`2`})]}),DollarSign:e=>L.jsxs(B,{...e,children:[L.jsx(`line`,{x1:`12`,x2:`12`,y1:`2`,y2:`22`}),L.jsx(`path`,{d:`M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6`})]}),TrendingUp:e=>L.jsxs(B,{...e,children:[L.jsx(`polyline`,{points:`22 7 13.5 15.5 8.5 10.5 2 17`}),L.jsx(`polyline`,{points:`16 7 22 7 22 13`})]}),AlertTriangle:e=>L.jsxs(B,{...e,children:[L.jsx(`path`,{d:`m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z`}),L.jsx(`line`,{x1:`12`,x2:`12`,y1:`9`,y2:`13`}),L.jsx(`line`,{x1:`12`,x2:`12.01`,y1:`17`,y2:`17`})]}),Printer:e=>L.jsxs(B,{...e,children:[L.jsx(`path`,{d:`M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2`}),L.jsx(`path`,{d:`M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6`}),L.jsx(`rect`,{width:`12`,height:`8`,x:`6`,y:`14`,rx:`1`})]}),QrCode:e=>L.jsxs(B,{...e,children:[L.jsx(`rect`,{width:`5`,height:`5`,x:`3`,y:`3`,rx:`1`}),L.jsx(`rect`,{width:`5`,height:`5`,x:`16`,y:`3`,rx:`1`}),L.jsx(`rect`,{width:`5`,height:`5`,x:`3`,y:`16`,rx:`1`}),L.jsx(`path`,{d:`M21 16h-3a2 2 0 0 0-2 2v3`}),L.jsx(`path`,{d:`M21 21v.01`}),L.jsx(`path`,{d:`M12 7v3a2 2 0 0 1-2 2H7`}),L.jsx(`path`,{d:`M3 12h.01`}),L.jsx(`path`,{d:`M12 3h.01`}),L.jsx(`path`,{d:`M12 16v.01`}),L.jsx(`path`,{d:`M16 12h1`}),L.jsx(`path`,{d:`M21 12v.01`}),L.jsx(`path`,{d:`M12 21v-1`})]}),Settings:e=>L.jsxs(B,{...e,children:[L.jsx(`path`,{d:`M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z`}),L.jsx(`circle`,{cx:`12`,cy:`12`,r:`3`})]}),ShieldCheck:e=>L.jsxs(B,{...e,children:[L.jsx(`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`}),L.jsx(`path`,{d:`m9 12 2 2 4-4`})]}),Clock:e=>L.jsxs(B,{...e,children:[L.jsx(`circle`,{cx:`12`,cy:`12`,r:`10`}),L.jsx(`polyline`,{points:`12 6 12 12 16 14`})]}),ArrowDownUp:e=>L.jsxs(B,{...e,children:[L.jsx(`path`,{d:`m3 16 4 4 4-4`}),L.jsx(`path`,{d:`M7 20V4`}),L.jsx(`path`,{d:`m21 8-4-4-4 4`}),L.jsx(`path`,{d:`M17 4v16`})]}),Search:e=>L.jsxs(B,{...e,children:[L.jsx(`circle`,{cx:`11`,cy:`11`,r:`8`}),L.jsx(`path`,{d:`m21 21-4.3-4.3`})]}),Plus:e=>L.jsxs(B,{...e,children:[L.jsx(`path`,{d:`M5 12h14`}),L.jsx(`path`,{d:`M12 5v14`})]}),Trash2:e=>L.jsxs(B,{...e,children:[L.jsx(`path`,{d:`M3 6h18`}),L.jsx(`path`,{d:`M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6`}),L.jsx(`path`,{d:`M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2`}),L.jsx(`line`,{x1:`10`,x2:`10`,y1:`11`,y2:`17`}),L.jsx(`line`,{x1:`14`,x2:`14`,y1:`11`,y2:`17`})]}),Edit3:e=>L.jsxs(B,{...e,children:[L.jsx(`path`,{d:`M12 20h9`}),L.jsx(`path`,{d:`M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z`})]}),CheckCircle:e=>L.jsxs(B,{...e,children:[L.jsx(`path`,{d:`M22 11.08V12a10 10 0 1 1-5.93-9.14`}),L.jsx(`path`,{d:`m9 11 3 3L22 4`})]}),X:e=>L.jsxs(B,{...e,children:[L.jsx(`path`,{d:`M18 6 6 18`}),L.jsx(`path`,{d:`m6 6 12 12`})]}),Camera:e=>L.jsxs(B,{...e,children:[L.jsx(`path`,{d:`M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z`}),L.jsx(`circle`,{cx:`12`,cy:`13`,r:`3`})]}),RotateCcw:e=>L.jsxs(B,{...e,children:[L.jsx(`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`}),L.jsx(`path`,{d:`M3 3v5h5`})]}),Send:e=>L.jsxs(B,{...e,children:[L.jsx(`path`,{d:`m22 2-7 20-4-9-9-4Z`}),L.jsx(`path`,{d:`M22 2 11 13`})]}),HelpCircle:e=>L.jsxs(B,{...e,children:[L.jsx(`circle`,{cx:`12`,cy:`12`,r:`10`}),L.jsx(`path`,{d:`M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3`}),L.jsx(`path`,{d:`M12 17h.01`})]}),Store:e=>L.jsxs(B,{...e,children:[L.jsx(`path`,{d:`m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7`}),L.jsx(`path`,{d:`M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8`}),L.jsx(`path`,{d:`M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4`}),L.jsx(`path`,{d:`M2 7h20`}),L.jsx(`path`,{d:`M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7`})]}),Download:e=>L.jsxs(B,{...e,children:[L.jsx(`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`}),L.jsx(`polyline`,{points:`7 10 12 15 17 10`}),L.jsx(`line`,{x1:`12`,x2:`12`,y1:`15`,y2:`3`})]}),Upload:e=>L.jsxs(B,{...e,children:[L.jsx(`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`}),L.jsx(`polyline`,{points:`17 8 12 3 7 8`}),L.jsx(`line`,{x1:`12`,x2:`12`,y1:`3`,y2:`15`})]}),CreditCard:e=>L.jsxs(B,{...e,children:[L.jsx(`rect`,{width:`20`,height:`14`,x:`2`,y:`5`,rx:`2`}),L.jsx(`line`,{x1:`2`,x2:`22`,y1:`10`,y2:`10`})]}),Share2:e=>L.jsxs(B,{...e,children:[L.jsx(`circle`,{cx:`18`,cy:`5`,r:`3`}),L.jsx(`circle`,{cx:`6`,cy:`12`,r:`3`}),L.jsx(`circle`,{cx:`18`,cy:`19`,r:`3`}),L.jsx(`line`,{x1:`8.59`,x2:`15.42`,y1:`13.51`,y2:`17.49`}),L.jsx(`line`,{x1:`15.41`,x2:`8.59`,y1:`6.51`,y2:`10.49`})]}),PauseCircle:e=>L.jsxs(B,{...e,children:[L.jsx(`circle`,{cx:`12`,cy:`12`,r:`10`}),L.jsx(`line`,{x1:`10`,x2:`10`,y1:`15`,y2:`9`}),L.jsx(`line`,{x1:`14`,x2:`14`,y1:`15`,y2:`9`})]}),PlayCircle:e=>L.jsxs(B,{...e,children:[L.jsx(`circle`,{cx:`12`,cy:`12`,r:`10`}),L.jsx(`polygon`,{points:`10 8 16 12 10 16 10 8`})]}),Calendar:e=>L.jsxs(B,{...e,children:[L.jsx(`path`,{d:`M8 2v4`}),L.jsx(`path`,{d:`M16 2v4`}),L.jsx(`rect`,{width:`18`,height:`18`,x:`3`,y:`4`,rx:`2`}),L.jsx(`path`,{d:`M3 10h18`})]}),Volume2:e=>L.jsxs(B,{...e,children:[L.jsx(`polygon`,{points:`11 5 6 9 2 9 2 15 6 15 11 19 11 5`}),L.jsx(`path`,{d:`M15.54 8.46a5 5 0 0 1 0 7.07`}),L.jsx(`path`,{d:`M19.07 4.93a10 10 0 0 1 0 14.14`})]}),VolumeX:e=>L.jsxs(B,{...e,children:[L.jsx(`polygon`,{points:`11 5 6 9 2 9 2 15 6 15 11 19 11 5`}),L.jsx(`line`,{x1:`22`,x2:`16`,y1:`9`,y2:`15`}),L.jsx(`line`,{x1:`16`,x2:`22`,y1:`9`,y2:`15`})]}),Menu:e=>L.jsxs(B,{...e,children:[L.jsx(`line`,{x1:`4`,x2:`20`,y1:`12`,y2:`12`}),L.jsx(`line`,{x1:`4`,x2:`20`,y1:`6`,y2:`6`}),L.jsx(`line`,{x1:`4`,x2:`20`,y1:`18`,y2:`18`})]}),Sparkles:e=>L.jsx(B,{...e,children:L.jsx(`path`,{d:`m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z`})}),Sun:e=>L.jsxs(B,{...e,children:[L.jsx(`circle`,{cx:`12`,cy:`12`,r:`4`}),L.jsx(`path`,{d:`M12 2v2`}),L.jsx(`path`,{d:`M12 20v2`}),L.jsx(`path`,{d:`m4.93 4.93 1.41 1.41`}),L.jsx(`path`,{d:`m17.66 17.66 1.41 1.41`}),L.jsx(`path`,{d:`M2 12h2`}),L.jsx(`path`,{d:`M20 12h2`}),L.jsx(`path`,{d:`m6.34 17.66-1.41 1.41`}),L.jsx(`path`,{d:`m19.07 4.93-1.41 1.41`})]}),Moon:e=>L.jsx(B,{...e,children:L.jsx(`path`,{d:`M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z`})}),Logo:({size:e=24,className:t=``})=>L.jsxs(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 64 64`,width:e,height:e,className:t,children:[L.jsx(`rect`,{width:`64`,height:`64`,rx:`14`,fill:`url(#icn-grad)`}),L.jsx(`defs`,{children:L.jsxs(`linearGradient`,{id:`icn-grad`,x1:`0%`,y1:`0%`,x2:`100%`,y2:`100%`,children:[L.jsx(`stop`,{offset:`0%`,stopColor:`#4F46E5`}),L.jsx(`stop`,{offset:`60%`,stopColor:`#7C3AED`}),L.jsx(`stop`,{offset:`100%`,stopColor:`#06B6D4`})]})}),L.jsx(`path`,{d:`M26 21 C26 15, 38 15, 38 21`,fill:`none`,stroke:`#FFFFFF`,strokeWidth:`4`,strokeLinecap:`round`}),L.jsx(`path`,{d:`M19 23 L45 23 L42 49 C41.8 51, 40 52, 38 52 L26 52 C24 52, 22.2 51, 22 49 Z`,fill:`#FFFFFF`}),L.jsx(`path`,{d:`M34 27 L27 37 L33 37 L30 47 L38 35 L32 35 Z`,fill:`#4F46E5`})]}),LogOut:e=>L.jsxs(B,{...e,children:[L.jsx(`path`,{d:`M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4`}),L.jsx(`polyline`,{points:`16 17 21 12 16 7`}),L.jsx(`line`,{x1:`21`,x2:`9`,y1:`12`,y2:`12`})]}),LogIn:e=>L.jsxs(B,{...e,children:[L.jsx(`path`,{d:`M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4`}),L.jsx(`polyline`,{points:`10 17 15 12 10 7`}),L.jsx(`line`,{x1:`15`,x2:`3`,y1:`12`,y2:`12`})]}),Grid:e=>L.jsxs(B,{...e,children:[L.jsx(`rect`,{width:`7`,height:`7`,x:`3`,y:`3`,rx:`1`}),L.jsx(`rect`,{width:`7`,height:`7`,x:`14`,y:`3`,rx:`1`}),L.jsx(`rect`,{width:`7`,height:`7`,x:`14`,y:`14`,rx:`1`}),L.jsx(`rect`,{width:`7`,height:`7`,x:`3`,y:`14`,rx:`1`})]}),List:e=>L.jsxs(B,{...e,children:[L.jsx(`line`,{x1:`8`,x2:`21`,y1:`6`,y2:`6`}),L.jsx(`line`,{x1:`8`,x2:`21`,y1:`12`,y2:`12`}),L.jsx(`line`,{x1:`8`,x2:`21`,y1:`18`,y2:`18`}),L.jsx(`line`,{x1:`3`,x2:`3.01`,y1:`6`,y2:`6`}),L.jsx(`line`,{x1:`3`,x2:`3.01`,y1:`12`,y2:`12`}),L.jsx(`line`,{x1:`3`,x2:`3.01`,y1:`18`,y2:`18`})]}),Eye:e=>L.jsxs(B,{...e,children:[L.jsx(`path`,{d:`M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z`}),L.jsx(`circle`,{cx:`12`,cy:`12`,r:`3`})]}),MoreVertical:e=>L.jsxs(B,{...e,children:[L.jsx(`circle`,{cx:`12`,cy:`12`,r:`1`}),L.jsx(`circle`,{cx:`12`,cy:`5`,r:`1`}),L.jsx(`circle`,{cx:`12`,cy:`19`,r:`1`})]}),Filter:e=>L.jsx(B,{...e,children:L.jsx(`polygon`,{points:`22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3`})}),Image:e=>L.jsxs(B,{...e,children:[L.jsx(`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,ry:`2`}),L.jsx(`circle`,{cx:`9`,cy:`9`,r:`2`}),L.jsx(`path`,{d:`m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21`})]}),Phone:e=>L.jsx(B,{...e,children:L.jsx(`path`,{d:`M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z`})}),Lock:e=>L.jsxs(B,{...e,children:[L.jsx(`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`}),L.jsx(`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`})]}),Spinner:({size:e=20,color:t=`#4F46E5`})=>L.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:e,height:e,viewBox:`0 0 24 24`,fill:`none`,stroke:t,strokeWidth:`2.5`,strokeLinecap:`round`,strokeLinejoin:`round`,style:{animation:`spin 0.7s linear infinite`},children:L.jsx(`path`,{d:`M21 12a9 9 0 1 1-6.219-8.56`})})};function wc({products:e=[],sales:t=[],customers:n=[],suppliers:r=[],onClose:i}){let[a,o]=y.useState(``),[s,c]=y.useState(0),l=yc(),u=y.useRef(null);y.useEffect(()=>{u.current?.focus()},[]);let d=a.toLowerCase().trim(),f=d?e.filter(e=>e.name.toLowerCase().includes(d)||e.sku.toLowerCase().includes(d)||e.barcode&&e.barcode.includes(d)).slice(0,4):[],p=d?t.filter(e=>e.invoiceNumber.toLowerCase().includes(d)||e.customerName&&e.customerName.toLowerCase().includes(d)).slice(0,3):[],m=d?n.filter(e=>e.name.toLowerCase().includes(d)||e.phone&&e.phone.includes(d)).slice(0,3):[],h=d?r.filter(e=>e.name.toLowerCase().includes(d)||e.contactPerson&&e.contactPerson.toLowerCase().includes(d)).slice(0,3):[],g=[...f.map(e=>({type:`Product`,title:e.name,sub:`SKU: ${e.sku} • Stock: ${e.stock} • ₹${e.sellingPrice}`,icon:L.jsx(V.Package,{size:16,color:`#4F46E5`}),url:`/products`})),...p.map(e=>({type:`Invoice`,title:`#${e.invoiceNumber} - ₹${e.grandTotal}`,sub:`${e.customerName} • ${e.paymentMethod} • ${new Date(e.date).toLocaleDateString()}`,icon:L.jsx(V.FileText,{size:16,color:`#10B981`}),url:`/sales`})),...m.map(e=>({type:`Customer`,title:e.name,sub:`Phone: ${e.phone} • Udhar: ₹${e.outstandingBalance}`,icon:L.jsx(V.Users,{size:16,color:`#F59E0B`}),url:`/customers`})),...h.map(e=>({type:`Supplier`,title:e.name,sub:`Contact: ${e.contactPerson} • Due: ₹${e.outstandingBalance}`,icon:L.jsx(V.Truck,{size:16,color:`#8B5CF6`}),url:`/purchasing/suppliers`}))],_=e=>{e.key===`ArrowDown`?(e.preventDefault(),c(e=>(e+1)%Math.max(1,g.length))):e.key===`ArrowUp`?(e.preventDefault(),c(e=>(e-1+g.length)%Math.max(1,g.length))):e.key===`Enter`?(e.preventDefault(),g[s]&&(l.push(g[s].url),i())):e.key===`Escape`&&i()},v=e=>{l.push(e.url),i()};return L.jsxs(`div`,{className:`search-overlay`,onClick:i,children:[L.jsxs(`div`,{className:`search-modal`,onClick:e=>e.stopPropagation(),children:[L.jsxs(`div`,{className:`search-input-wrapper`,children:[L.jsx(V.Search,{size:20,color:`#64748B`}),L.jsx(`input`,{ref:u,type:`text`,placeholder:`Search products, invoices, customers, suppliers... (Ctrl+K)`,value:a,onChange:e=>{o(e.target.value),c(0)},onKeyDown:_,className:`search-input`}),L.jsx(`span`,{className:`kbd-shortcut`,children:`ESC to close`})]}),L.jsx(`div`,{className:`search-results-list`,children:a.trim()===``?L.jsxs(`div`,{className:`quick-links`,children:[L.jsx(`span`,{className:`section-label`,children:`Quick Jump`}),L.jsxs(`div`,{className:`quick-grid`,children:[L.jsxs(`button`,{onClick:()=>{l.push(`/pos`),i()},className:`quick-card`,children:[L.jsx(V.POS,{size:18,color:`#4F46E5`}),L.jsx(`span`,{children:`Open POS Checkout (F2)`})]}),L.jsxs(`button`,{onClick:()=>{l.push(`/products`),i()},className:`quick-card`,children:[L.jsx(V.Package,{size:18,color:`#10B981`}),L.jsx(`span`,{children:`Manage Products`})]}),L.jsxs(`button`,{onClick:()=>{l.push(`/inventory/ledger`),i()},className:`quick-card`,children:[L.jsx(V.Layers,{size:18,color:`#F59E0B`}),L.jsx(`span`,{children:`Stock Ledger`})]}),L.jsxs(`button`,{onClick:()=>{l.push(`/customers`),i()},className:`quick-card`,children:[L.jsx(V.Users,{size:18,color:`#EC4899`}),L.jsx(`span`,{children:`Customers & Udhar`})]})]})]}):g.length===0?L.jsxs(`div`,{className:`no-results`,children:[L.jsx(V.Search,{size:32,color:`#94A3B8`}),L.jsxs(`p`,{children:[`No results found for “`,a,`”`]})]}):g.map((e,t)=>L.jsxs(`div`,{className:`result-row ${t===s?`selected`:``}`,onClick:()=>v(e),onMouseEnter:()=>c(t),children:[L.jsx(`div`,{className:`result-icon`,children:e.icon}),L.jsxs(`div`,{className:`result-details`,children:[L.jsxs(`div`,{className:`result-top`,children:[L.jsx(`span`,{className:`result-title`,children:e.title}),L.jsx(`span`,{className:`result-badge`,children:e.type})]}),L.jsx(`span`,{className:`result-sub`,children:e.sub})]})]},t))})]}),L.jsx(`style`,{jsx:!0,children:`
        .search-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding-top: 80px;
          z-index: 9999;
        }

        .search-modal {
          background: #ffffff;
          border-radius: 12px;
          width: 100%;
          max-width: 580px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          overflow: hidden;
          border: 1px solid #e2e8f0;
        }

        .search-input-wrapper {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px 20px;
          border-bottom: 1px solid #e2e8f0;
          background: #f8fafc;
        }

        .search-input {
          flex: 1;
          border: none;
          outline: none;
          font-size: 15px;
          color: #0f172a;
          background: transparent;
        }

        .kbd-shortcut {
          font-size: 11px;
          color: #94a3b8;
          background: #ffffff;
          padding: 3px 6px;
          border-radius: 4px;
          border: 1px solid #e2e8f0;
        }

        .search-results-list {
          max-height: 380px;
          overflow-y: auto;
          padding: 8px;
        }

        .quick-links {
          padding: 12px 14px;
        }

        .section-label {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          color: #64748b;
          letter-spacing: 0.5px;
          margin-bottom: 10px;
          display: block;
        }

        .quick-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
        }

        .quick-card {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 500;
          color: #1e293b;
          cursor: pointer;
          transition: all 0.15s;
          text-align: left;
        }

        .quick-card:hover {
          background: #f1f5f9;
          border-color: #cbd5e1;
        }

        .result-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 14px;
          border-radius: 8px;
          cursor: pointer;
          transition: background 0.1s;
        }

        .result-row.selected {
          background: #eef2ff;
        }

        .result-icon {
          width: 32px;
          height: 32px;
          border-radius: 6px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .result-details {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .result-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .result-title {
          font-size: 14px;
          font-weight: 600;
          color: #0f172a;
        }

        .result-badge {
          font-size: 10px;
          font-weight: 700;
          text-transform: uppercase;
          padding: 2px 6px;
          background: #f1f5f9;
          border-radius: 4px;
          color: #475569;
        }

        .result-sub {
          font-size: 12px;
          color: #64748b;
        }

        .no-results {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
          color: #64748b;
          font-size: 13px;
          gap: 10px;
        }

        /* Dark Theme Overrides */
        :global([data-theme="dark"]) .search-modal {
          background: #111827;
          border-color: #374151;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);
        }

        :global([data-theme="dark"]) .search-input-wrapper {
          background: #090d16;
          border-bottom-color: #1f2937;
        }

        :global([data-theme="dark"]) .search-input {
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .search-input::placeholder {
          color: #64748b;
        }

        :global([data-theme="dark"]) .kbd-shortcut {
          background: #1e293b;
          border-color: #374151;
          color: #94a3b8;
        }

        :global([data-theme="dark"]) .section-label {
          color: #94a3b8;
        }

        :global([data-theme="dark"]) .quick-card {
          background: #1e293b;
          border-color: #374151;
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .quick-card:hover {
          background: #334155;
          border-color: #6366f1;
        }

        :global([data-theme="dark"]) .result-row:hover,
        :global([data-theme="dark"]) .result-row.selected {
          background: #1e293b;
        }

        :global([data-theme="dark"]) .result-icon {
          background: #111827;
          border-color: #374151;
        }

        :global([data-theme="dark"]) .result-title {
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .result-badge {
          background: #1e293b;
          color: #cbd5e1;
        }

        :global([data-theme="dark"]) .result-sub {
          color: #94a3b8;
        }
      `})]})}function Tc({onScan:e,onClose:t}){let[n,r]=y.useState(``),[i,a]=y.useState(!1),[o,s]=y.useState(null),c=y.useRef(null),l=y.useRef(null);y.useEffect(()=>{let e=!0;return async function(){try{if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia){let t=await navigator.mediaDevices.getUserMedia({video:{facingMode:`environment`}});e&&(l.current=t,c.current&&(c.current.srcObject=t,a(!0)))}else s(`Camera access not supported in this browser.`)}catch(e){console.warn(`Camera access error:`,e),s(`Camera permission denied or camera not found. Please use manual barcode entry.`)}}(),()=>{e=!1,l.current&&l.current.getTracks().forEach(e=>e.stop())}},[]);let u=r=>{r.preventDefault(),n.trim()&&(e(n.trim()),t())},d=n=>{e(n),t()};return L.jsxs(`div`,{className:`scanner-overlay`,onClick:t,children:[L.jsxs(`div`,{className:`scanner-modal`,onClick:e=>e.stopPropagation(),children:[L.jsxs(`div`,{className:`scanner-header`,children:[L.jsxs(`div`,{className:`scanner-title`,children:[L.jsx(V.Barcode,{size:20,color:`#4F46E5`}),L.jsx(`span`,{children:`Scan Product Barcode / SKU`})]}),L.jsx(`button`,{className:`btn-close`,onClick:t,children:L.jsx(V.X,{size:18})})]}),L.jsxs(`div`,{className:`scanner-body`,children:[L.jsxs(`div`,{className:`viewfinder-container`,children:[i?L.jsx(`video`,{ref:c,autoPlay:!0,playsInline:!0,muted:!0,className:`scanner-video`}):L.jsxs(`div`,{className:`camera-placeholder`,children:[L.jsx(V.Camera,{size:44,color:`#94A3B8`}),L.jsx(`p`,{children:o||`Initializing device camera...`})]}),L.jsxs(`div`,{className:`laser-overlay`,children:[L.jsx(`div`,{className:`target-corners`}),L.jsx(`div`,{className:`laser-line`})]})]}),L.jsx(`p`,{className:`scanner-tip`,children:`Align barcode within the target box. Compatible with handheld USB scanners & phone cameras.`}),L.jsxs(`div`,{className:`quick-barcodes`,children:[L.jsx(`span`,{className:`quick-label`,children:`Demo Scan:`}),L.jsx(`button`,{type:`button`,onClick:()=>d(`8901764012211`),className:`quick-btn`,children:`Coke (8901764012211)`}),L.jsx(`button`,{type:`button`,onClick:()=>d(`8901058852331`),className:`quick-btn`,children:`Maggi (8901058852331)`}),L.jsx(`button`,{type:`button`,onClick:()=>d(`8907881023901`),className:`quick-btn`,children:`Nike T-Shirt`})]}),L.jsx(`form`,{onSubmit:u,className:`manual-form`,children:L.jsxs(`div`,{className:`input-group`,children:[L.jsx(V.Barcode,{size:18,color:`#64748B`}),L.jsx(`input`,{type:`text`,placeholder:`Or type Barcode / SKU manually...`,value:n,onChange:e=>r(e.target.value),autoFocus:!0,className:`manual-input`}),L.jsx(`button`,{type:`submit`,className:`manual-submit-btn`,children:`Add to Sale`})]})})]})]}),L.jsx(`style`,{jsx:!0,children:`
        .scanner-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.65);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 16px;
        }

        .scanner-modal {
          background: #ffffff;
          border-radius: 14px;
          max-width: 480px;
          width: 100%;
          overflow: hidden;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        }

        .scanner-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          background: #f8fafc;
          border-bottom: 1px solid #e2e8f0;
        }

        .scanner-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 600;
          color: #0f172a;
          font-size: 15px;
        }

        .btn-close {
          background: transparent;
          border: none;
          color: #64748b;
          cursor: pointer;
          padding: 4px;
          border-radius: 6px;
        }

        .btn-close:hover {
          background: #e2e8f0;
        }

        .scanner-body {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .viewfinder-container {
          position: relative;
          width: 100%;
          height: 220px;
          background: #0f172a;
          border-radius: 10px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .scanner-video {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .camera-placeholder {
          color: #94a3b8;
          text-align: center;
          padding: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          font-size: 13px;
        }

        .laser-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .target-corners {
          width: 70%;
          height: 60%;
          border: 2px dashed rgba(255, 255, 255, 0.7);
          border-radius: 8px;
          box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.3);
        }

        .laser-line {
          position: absolute;
          width: 68%;
          height: 2px;
          background: #ef4444;
          box-shadow: 0 0 8px #ef4444;
          animation: scanAnim 2s infinite ease-in-out;
        }

        @keyframes scanAnim {
          0% { transform: translateY(-40px); }
          50% { transform: translateY(40px); }
          100% { transform: translateY(-40px); }
        }

        .scanner-tip {
          font-size: 12px;
          color: #64748b;
          text-align: center;
          margin: 0;
        }

        .quick-barcodes {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-wrap: wrap;
          background: #f1f5f9;
          padding: 8px 12px;
          border-radius: 8px;
        }

        .quick-label {
          font-size: 11px;
          font-weight: 600;
          color: #475569;
        }

        .quick-btn {
          background: #ffffff;
          border: 1px solid #cbd5e1;
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 500;
          color: #1e293b;
          cursor: pointer;
          transition: all 0.15s;
        }

        .quick-btn:hover {
          border-color: #4f46e5;
          color: #4f46e5;
          background: #eef2ff;
        }

        .manual-form {
          margin-top: 4px;
        }

        .input-group {
          display: flex;
          align-items: center;
          gap: 10px;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          padding: 8px 12px;
          background: #ffffff;
          transition: border-color 0.15s;
        }

        .input-group:focus-within {
          border-color: #4f46e5;
          box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
        }

        .manual-input {
          flex: 1;
          border: none;
          outline: none;
          font-size: 14px;
          color: #0f172a;
        }

        .manual-submit-btn {
          background: #4f46e5;
          color: #ffffff;
          border: none;
          padding: 6px 14px;
          border-radius: 6px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
        }

        .manual-submit-btn:hover {
          background: #4338ca;
        }

        /* Dark Theme Overrides */
        :global([data-theme="dark"]) .scanner-modal {
          background: #111827;
          border-color: #374151;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);
        }

        :global([data-theme="dark"]) .scanner-header {
          background: #090d16;
          border-bottom-color: #1f2937;
        }

        :global([data-theme="dark"]) .scanner-title {
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .btn-close {
          color: #94a3b8;
        }

        :global([data-theme="dark"]) .btn-close:hover {
          background: #1e293b;
          color: #ffffff;
        }

        :global([data-theme="dark"]) .input-group {
          background: #1e293b;
          border-color: #374151;
        }

        :global([data-theme="dark"]) .manual-input {
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .quick-btn {
          background: #1e293b;
          border-color: #374151;
          color: #cbd5e1;
        }

        :global([data-theme="dark"]) .quick-btn:hover {
          background: #312e81;
          color: #ffffff;
          border-color: #6366f1;
        }
      `})]})}function Ec(e,t){return function(){return e.apply(t,arguments)}}var{toString:el}=Object.prototype,{getPrototypeOf:tl}=Object,{iterator:nl,toStringTag:rl}=Symbol,il=(({hasOwnProperty:e})=>(t,n)=>e.call(t,n))(Object.prototype),al=e=>typeof e==`string`&&(e===`__proto__`||e===`constructor`||e===`prototype`),ol=(e,t,n)=>e===Object.prototype||!n&&t===null,sl=e=>{if(!Object.isExtensible(e))return!1;let t=Object.getOwnPropertyNames(e);return Object.getOwnPropertySymbols&&t.push(...Object.getOwnPropertySymbols(e)),t.every(t=>{if(al(t))return!1;let n=Object.getOwnPropertyDescriptor(e,t);return!!n&&n.configurable&&n.writable===!0})},cl=(e,t)=>{let n=e,r=[];for(;n!=null;){if(r.indexOf(n)!==-1)return!1;r.push(n);let i=tl(n);if(ol(n,i,n===e))return!1;if(il(n,t))return!0;n=i}return!1},ll=(e,t)=>e!=null&&cl(e,t)?e[t]:void 0,ul=e=>{if(e==null||typeof e!=`object`&&typeof e!=`function`)return e;let t=tl(e);if(t===null&&sl(e))return e;let n=Object.create(null),r=Object.create(null),i=[],a=e;for(;a!=null&&i.indexOf(a)===-1;){i.push(a);let o=a===e?t:tl(a);if(ol(a,o,a===e))break;let s=Object.getOwnPropertyNames(a);Object.getOwnPropertySymbols&&s.push(...Object.getOwnPropertySymbols(a));for(let t of s)al(t)||il(r,t)||(n[t]=e[t],r[t]=!0);a=o}return n},dl=(e=>t=>{let n=el.call(t);return e[n]||(e[n]=n.slice(8,-1).toLowerCase())})(Object.create(null)),fl=e=>(e=e.toLowerCase(),t=>dl(t)===e),pl=e=>t=>typeof t===e,{isArray:ml}=Array,hl=pl(`undefined`);function gl(e){return e!==null&&!hl(e)&&e.constructor!==null&&!hl(e.constructor)&&yl(e.constructor.isBuffer)&&e.constructor.isBuffer(e)}var _l=fl(`ArrayBuffer`),vl=pl(`string`),yl=pl(`function`),bl=pl(`number`),xl=e=>typeof e==`object`&&!!e,Sl=e=>e===!0||e===!1,Cl=e=>{if(!xl(e))return!1;let t=tl(e);return(t===null||t===Object.prototype||tl(t)===null)&&(ol(e,t,!0)||!il(e,rl)&&!il(e,nl))},wl=e=>{if(!xl(e)||gl(e))return!1;try{return Object.keys(e).length===0&&Object.getPrototypeOf(e)===Object.prototype}catch{return!1}},Tl=fl(`Date`),El=fl(`File`),eu=e=>!!(e&&e.uri!==void 0),tu=e=>e&&e.getParts!==void 0,nu=fl(`Blob`),ru=fl(`FileList`),iu=fl(`Set`),au=e=>xl(e)&&yl(e.pipe),ou=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{},su=ou.FormData===void 0?void 0:ou.FormData,cu=e=>{if(!e)return!1;if(su&&e instanceof su)return!0;let t=tl(e);if(!t||t===Object.prototype||!yl(e.append))return!1;let n=dl(e);return n===`formdata`||n===`object`&&yl(e.toString)&&e.toString()===`[object FormData]`},lu=fl(`URLSearchParams`),[uu,du,fu,pu]=[`ReadableStream`,`Request`,`Response`,`Headers`].map(fl),mu=e=>e.trim?e.trim():e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,``);function hu(e,t,{allOwnKeys:n=!1}={}){if(e==null)return;let r,i;if(typeof e!=`object`&&(e=[e]),ml(e))for(r=0,i=e.length;r<i;r++)t.call(null,e[r],r,e);else{if(gl(e))return;let i=n?Object.getOwnPropertyNames(e):Object.keys(e),a=i.length,o;for(r=0;r<a;r++)o=i[r],t.call(null,e[o],o,e)}}var gu=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:global,_u=e=>!hl(e)&&e!==gu;function vu(...e){let{caseless:t,skipUndefined:n}=_u(this)&&this||{},r={},i=t?Object.create(null):null,a=(e,t)=>{if(t===`__proto__`||t===`constructor`||t===`prototype`)return;let a=t;if(i&&typeof t==`string`){let e=t.toLowerCase(),n=i[e];n!==void 0&&il(r,n)?a=n:i[e]=t}let o=il(r,a)?r[a]:void 0;Cl(o)&&Cl(e)?r[a]=vu(o,e):Cl(e)?r[a]=vu({},e):ml(e)?r[a]=e.slice():n&&hl(e)||(r[a]=e)};for(let t=0,n=e.length;t<n;t++){let n=e[t];if(!n||gl(n)||(hu(n,a),typeof n!=`object`||ml(n)||!Object.getOwnPropertySymbols))continue;let r=Object.getOwnPropertySymbols(n);for(let e=0;e<r.length;e++){let t=r[e];rd.call(n,t)&&a(n[t],t)}}return r}var yu=(e,t,n,{allOwnKeys:r}={})=>(hu(t,(t,r)=>{n&&yl(t)?Object.defineProperty(e,r,{__proto__:null,value:Ec(t,n),writable:!0,enumerable:!0,configurable:!0}):Object.defineProperty(e,r,{__proto__:null,value:t,writable:!0,enumerable:!0,configurable:!0})},{allOwnKeys:r}),e),bu=e=>(e.charCodeAt(0)===65279&&(e=e.slice(1)),e),xu=(e,t,n,r)=>{e.prototype=Object.create(t.prototype,r),Object.defineProperty(e.prototype,"constructor",{__proto__:null,value:e,writable:!0,enumerable:!1,configurable:!0}),Object.defineProperty(e,"super",{__proto__:null,value:t.prototype}),n&&Object.assign(e.prototype,n)},Su=(e,t,n,r)=>{let i,a,o,s={};if(t||={},e==null)return t;do{for(i=Object.getOwnPropertyNames(e),a=i.length;a-->0;)o=i[a],r&&!r(o,e,t)||s[o]||(t[o]=e[o],s[o]=!0);e=n!==!1&&tl(e)}while(e&&(!n||n(e,t))&&e!==Object.prototype);return t},Cu=(e,t,n)=>{e=String(e),(n===void 0||n>e.length)&&(n=e.length),n-=t.length;let r=e.indexOf(t,n);return r!==-1&&r===n},wu=e=>{if(!e)return null;if(ml(e))return e;let t=e.length;if(!Number.isSafeInteger(t)||t<0||t>0xffffffff)return null;let n=new Set,r=new Set,i=e;for(;i!=null&&n.size<t;){if(r.has(i))return null;r.add(i);let a=tl(i);if(ol(i,a,i===e))break;Object.getOwnPropertyNames(i).forEach(e=>{let r=+e;Number.isInteger(r)&&r>=0&&r<t&&String(r)===e&&il(i,e)&&n.add(r)}),i=a}if(n.size!==t)return null;let a=Array(t);for(;t-->0;)a[t]=e[t];return a},Tu=(e=>t=>e&&t instanceof e)(typeof Uint8Array<`u`&&tl(Uint8Array)),Eu=(e,t)=>{let n=(e&&e[nl]).call(e),r;for(;(r=n.next())&&!r.done;){let n=r.value;t.call(e,n[0],n[1])}},ed=(e,t)=>{let n,r=[];for(;(n=e.exec(t))!==null;)r.push(n);return r},td=fl(`HTMLFormElement`),nd=e=>e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(e,t,n){return t.toUpperCase()+n}),{propertyIsEnumerable:rd}=Object.prototype,id=fl(`RegExp`),ad=(e,t)=>{let n=Object.getOwnPropertyDescriptors(e),r={};hu(n,(n,i)=>{let a;(a=t(n,i,e))!==!1&&(r[i]=a||n)}),Object.defineProperties(e,r)},od=e=>{ad(e,(t,n)=>{if(yl(e)&&[`arguments`,`caller`,`callee`].includes(n))return!1;yl(e[n])&&(t.enumerable=!1,`writable`in t?t.writable=!1:t.set||=()=>{throw Error(`Can not rewrite read-only method '`+n+`'`)})})},sd=(e,t)=>{let n={},r=e=>{e.forEach(e=>{n[e]=!0})};return ml(e)?r(e):r(String(e).split(t)),n},cd=()=>{},ld=(e,t)=>e!=null&&Number.isFinite(e=+e)?e:t,ud=e=>{let t=new WeakSet,n=e=>{if(xl(e)){if(t.has(e))return;if(gl(e))return e;if(!(`toJSON`in e)){t.add(e);let r;if(iu(e)){r=[];for(let t of e){let e=n(t);!hl(e)&&r.push(e)}}else r=ml(e)?[]:{},hu(e,(e,t)=>{let i=n(e);!hl(i)&&(r[t]=i)});return t.delete(e),r}}return e};return n(e)},dd=fl(`AsyncFunction`),fd=e=>e&&(xl(e)||yl(e))&&yl(e.then)&&yl(e.catch),pd=((e,t)=>e?setImmediate:t?((e,t)=>(gu.addEventListener(`message`,({source:n,data:r})=>{n===gu&&r===e&&t.length&&t.shift()()},!1),n=>{t.push(n),gu.postMessage(e,`*`)}))(`axios@${Math.random()}`,[]):e=>setTimeout(e))(typeof setImmediate==`function`,yl(gu.postMessage)),H=typeof queueMicrotask<`u`?queueMicrotask.bind(gu):typeof process<`u`&&process.nextTick||pd,md=e=>e!=null&&yl(e[nl]),U={isArray:ml,isArrayBuffer:_l,isBuffer:gl,isFormData:cu,isArrayBufferView:function(e){return typeof ArrayBuffer<`u`&&ArrayBuffer.isView?ArrayBuffer.isView(e):e&&e.buffer&&_l(e.buffer)},isString:vl,isNumber:bl,isBoolean:Sl,isObject:xl,isPlainObject:Cl,isEmptyObject:wl,isReadableStream:uu,isRequest:du,isResponse:fu,isHeaders:pu,isUndefined:hl,isDate:Tl,isFile:El,isReactNativeBlob:eu,isReactNative:tu,isBlob:nu,isRegExp:id,isFunction:yl,isStream:au,isURLSearchParams:lu,isTypedArray:Tu,isFileList:ru,forEach:hu,merge:vu,extend:yu,trim:mu,stripBOM:bu,inherits:xu,toFlatObject:Su,kindOf:dl,kindOfTest:fl,endsWith:Cu,toArray:wu,forEachEntry:Eu,matchAll:ed,isHTMLForm:td,hasOwnProperty:il,hasOwnProp:il,hasOwnInPrototypeChain:cl,getSafeProp:ll,toSafeFlatObject:ul,reduceDescriptors:ad,freezeMethods:od,toObjectSet:sd,toCamelCase:nd,noop:cd,toFiniteNumber:ld,findKey:function(e,t){if(gl(e))return null;t=t.toLowerCase();let n=Object.keys(e),r=n.length,i;for(;r-->0;)if(i=n[r],t===i.toLowerCase())return i;return null},global:gu,isContextDefined:_u,isSpecCompliantForm:function(e){return!!(e&&yl(e.append)&&e[rl]===`FormData`&&e[nl])},toJSONObject:ud,isAsyncFn:dd,isThenable:fd,setImmediate:pd,asap:H,isIterable:md,isSafeIterable:e=>e!=null&&cl(e,nl)&&md(e)},hd=U.toObjectSet([`age`,`authorization`,`content-length`,`content-type`,`etag`,`expires`,`from`,`host`,`if-modified-since`,`if-unmodified-since`,`last-modified`,`location`,`max-forwards`,`proxy-authorization`,`referer`,`retry-after`,`user-agent`]),gd=e=>{let t=Object.create(null),n,r,i;return e&&e.split(`
`).forEach(function(e){i=e.indexOf(`:`),n=e.substring(0,i).trim().toLowerCase(),r=e.substring(i+1).trim();let a=U.hasOwnProp(t,n);!n||a&&U.hasOwnProp(hd,n)||(n===`set-cookie`?a?t[n].push(r):t[n]=[r]:t[n]=a?t[n]+`, `+r:r)}),t};function _d(e){let t=0,n=e.length;for(;t<n;){let n=e.charCodeAt(t);if(n!==9&&n!==32)break;t+=1}for(;n>t;){let t=e.charCodeAt(n-1);if(t!==9&&t!==32)break;--n}return t===0&&n===e.length?e:e.slice(t,n)}var vd=RegExp(`[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+`,`g`),yd=RegExp(`[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+`,`g`);function bd(e,t){return U.isArray(e)?e.map(e=>bd(e,t)):_d(String(e).replace(t,``))}var xd=e=>bd(e,vd),Sd=e=>bd(e,yd);function Cd(e){let t=Object.create(null);return U.forEach(e.toJSON(),(e,n)=>{t[n]=Sd(e)}),t}var wd=Symbol(`internals`);function Td(e){return e&&String(e).trim().toLowerCase()}function Ed(e){return e===!1||e==null?e:U.isArray(e)?e.map(Ed):xd(String(e))}function ef(e){let t=Object.create(null),n=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g,r;for(;r=n.exec(e);)t[r[1]]=r[2];return t}var tf=/^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;function nf(e){let t=0,n=e.length;for(;t<n;){let n=e.charCodeAt(t);if(n!==9&&n!==32)break;t+=1}for(;n>t;){let t=e.charCodeAt(n-1);if(t!==9&&t!==32)break;--n}return t===0&&n===e.length?e:e.slice(t,n)}function rf(e){let t=e.length-1;if(t<1||e.charCodeAt(0)!==34||e.charCodeAt(t)!==34)return e;let n=``;for(let r=1;r<t;r++){let i=e.charCodeAt(r);if(i===34||i===92&&(r+=1)>=t)return e;n+=e[r]}return n}function af(e){let t=Object.create(null),n=String(e),r=0,i=!1,a=!1;function o(e){let i=nf(n.slice(r,e)),a=i.indexOf(`=`);if(a<1)return;let o=nf(i.slice(0,a));if(!tf.test(o))return;let s=o.toLowerCase();if(s===`__proto__`||s===`constructor`||s===`prototype`)return;let c=nf(i.slice(a+1));t[s]=rf(c)}for(let e=0;e<n.length;e++){let t=n.charCodeAt(e);i?a?a=!1:t===92?a=!0:t===34&&(i=!1):t===34?i=!0:(t===44||t===59)&&(o(e),r=e+1)}return o(n.length),t}var of=e=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim()),sf=`__Proto__`,cf=e=>e===`__proto__`?sf:e;function lf(e,t,n,r,i){if(U.isFunction(r))return r.call(e,t,n);if(i&&(t=n),U.isString(t)){if(U.isString(r))return t.indexOf(r)!==-1;if(U.isRegExp(r))return r.test(t)}}function uf(e){return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(e,t,n)=>t.toUpperCase()+n)}function df(e,t){let n=U.toCamelCase(` `+t);[`get`,`set`,`has`].forEach(r=>{Object.defineProperty(e,r+n,{__proto__:null,value:function(e,n,i){return this[r].call(this,t,e,n,i)},configurable:!0})})}var ff=class{constructor(e){e&&this.set(e)}set(e,t,n){let r=this;function i(e,t,n){let i=Td(t);if(!i)return;let a=U.findKey(r,i);(!a||r[a]===void 0||n===!0||n===void 0&&r[a]!==!1)&&(r[cf(a||t)]=Ed(e))}let a=(e,t)=>U.forEach(e,(e,n)=>i(e,n,t));if(U.isPlainObject(e)||e instanceof this.constructor)a(e,t);else if(U.isString(e)&&(e=e.trim())&&!of(e))a(gd(e),t);else if(U.isObject(e)&&U.isSafeIterable(e)){let n=Object.create(null),r,i;for(let t of e){if(!U.isArray(t))throw TypeError(`Object iterator must return a key-value pair`);i=t[0],U.hasOwnProp(n,i)?(r=n[i],n[i]=U.isArray(r)?[...r,t[1]]:[r,t[1]]):n[i]=t[1]}a(n,t)}else e!=null&&i(t,e,n);return this}get(e,t){if(e=Td(e)){let n=U.findKey(this,e);if(n){let e=this[n];if(!t)return e;if(t===!0)return ef(e);if(U.isFunction(t))return t.call(this,e,n);if(U.isRegExp(t))return t.exec(e);throw TypeError(`parser must be boolean|regexp|function`)}}}has(e,t){if(e=Td(e)){let n=U.findKey(this,e);return!(!n||this[n]===void 0||t&&!lf(this,this[n],n,t))}return!1}delete(e,t){let n=this,r=!1;function i(e){if(e=Td(e)){let i=U.findKey(n,e);i&&(!t||lf(n,n[i],i,t))&&(delete n[i],r=!0)}}return U.isArray(e)?e.forEach(i):i(e),r}clear(e){let t=Object.keys(this),n=t.length,r=!1;for(;n--;){let i=t[n];(!e||lf(this,this[i],i,e,!0))&&(delete this[i],r=!0)}return r}normalize(e){let t=this,n=Object.create(null);return U.forEach(this,(r,i)=>{let a=U.findKey(n,i);if(a){t[a]=Ed(r),delete t[i];return}let o=cf(e?uf(i):String(i).trim());o!==i&&delete t[i],t[o]=Ed(r),n[o]=!0}),this}concat(...e){return this.constructor.concat(this,...e)}toJSON(e){let t=Object.create(null);return U.forEach(this,(n,r)=>{n!=null&&n!==!1&&(t[r]=e&&U.isArray(n)?n.join(`, `):n)}),t}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([e,t])=>e+`: `+t).join(`
`)}getSetCookie(){let e=this.get(`set-cookie`);return U.isArray(e)?e:e==null||e===!1?[]:[e]}get[Symbol.toStringTag](){return`AxiosHeaders`}static from(e){return e instanceof this?e:new this(e)}static parseParameters(e){return af(e)}static concat(e,...t){let n=new this(e);return t.forEach(e=>n.set(e)),n}static accessor(e){let t=(this[wd]=this[wd]={accessors:{}}).accessors,n=this.prototype;function r(e){let r=Td(e);t[r]||(df(n,e),t[r]=!0)}return U.isArray(e)?e.forEach(r):r(e),this}};ff.accessor([`Content-Type`,`Content-Length`,`Content-Encoding`,`Accept`,`Accept-Encoding`,`User-Agent`,`Authorization`]),U.reduceDescriptors(ff.prototype,({value:e},t)=>{let n=t[0].toUpperCase()+t.slice(1);return{get:()=>e,set(e){this[n]=e}}}),U.freezeMethods(ff);var pf=`[REDACTED ****]`;function mf(e){if(U.hasOwnProp(e,`toJSON`))return!0;let t=Object.getPrototypeOf(e);for(;t&&t!==Object.prototype;){if(U.hasOwnProp(t,`toJSON`))return!0;t=Object.getPrototypeOf(t)}return!1}function hf(e,t){let n=new Set(t.map(e=>String(e).toLowerCase())),r=[],i=e=>{if(typeof e!=`object`||!e||U.isBuffer(e))return e;if(r.indexOf(e)!==-1)return;e instanceof ff&&(e=e.toJSON()),r.push(e);let t;if(U.isArray(e))t=[],e.forEach((e,n)=>{let r=i(e);U.isUndefined(r)||(t[n]=r)});else{if(!U.isPlainObject(e)&&mf(e))return r.pop(),e;t=Object.create(null);for(let[r,a]of Object.entries(e)){let e=n.has(r.toLowerCase())?pf:i(a);U.isUndefined(e)||(t[r]=e)}}return r.pop(),t};return i(e)}function gf(e){try{return String(e)}catch{return``}}function _f(e){return e.errors.map(e=>{try{return e&&e.message?gf(e.message):gf(e)}catch{return``}}).filter(Boolean).join(`; `)||e.name||`AggregateError`}var vf=`
Caused by: `,yf=Symbol(`causeStack`);function bf(e,t){let n=U.hasOwnProp(e,yf)&&e[yf];return n&&t.endsWith(n)?t.length-n.length:-1}function xf(e,t){try{let n=t&&t.stack;if(typeof n!=`string`||!n)return;let r=e.stack;if(typeof r!=`string`||!r)return;let i=vf+n;e.stack=r+i,Object.defineProperty(e,yf,{__proto__:null,value:i})}catch{}}var W=class e extends Error{static from(t,n,r,i,a,o){let s=t.message;!s&&U.isArray(t.errors)&&t.errors.length&&(s=_f(t));let c=new e(s,n||t.code,r,i,a);return Object.defineProperty(c,"cause",{__proto__:null,value:t,writable:!0,enumerable:!1,configurable:!0}),c.name=t.name,xf(c,t),t.status!=null&&c.status==null&&(c.status=t.status),o&&Object.assign(c,o),c}constructor(e,t,n,r,i){super(e),Object.defineProperty(this,"message",{__proto__:null,value:e,enumerable:!0,writable:!0,configurable:!0}),this.name=`AxiosError`,this.isAxiosError=!0,t&&(this.code=t),n&&(this.config=n),r&&(this.request=r),i&&(this.response=i,this.status=i.status)}toJSON(){let e=this.config,t=e&&U.hasOwnProp(e,`redact`)?e.redact:void 0,n=U.isArray(t)&&t.length>0?hf(e,t):U.toJSONObject(e);return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:n,code:this.code,status:this.status}}};W.ERR_BAD_OPTION_VALUE=`ERR_BAD_OPTION_VALUE`,W.ERR_BAD_OPTION=`ERR_BAD_OPTION`,W.ECONNABORTED=`ECONNABORTED`,W.ETIMEDOUT=`ETIMEDOUT`,W.ECONNREFUSED=`ECONNREFUSED`,W.ERR_NETWORK=`ERR_NETWORK`,W.ERR_FR_TOO_MANY_REDIRECTS=`ERR_FR_TOO_MANY_REDIRECTS`,W.ERR_DEPRECATED=`ERR_DEPRECATED`,W.ERR_BAD_RESPONSE=`ERR_BAD_RESPONSE`,W.ERR_BAD_REQUEST=`ERR_BAD_REQUEST`,W.ERR_CANCELED=`ERR_CANCELED`,W.ERR_NOT_SUPPORT=`ERR_NOT_SUPPORT`,W.ERR_INVALID_URL=`ERR_INVALID_URL`,W.ERR_FORM_DATA_DEPTH_EXCEEDED=`ERR_FORM_DATA_DEPTH_EXCEEDED`;function Sf(e){return U.isPlainObject(e)||U.isArray(e)}function Cf(e){return U.endsWith(e,`[]`)?e.slice(0,-2):e}function wf(e,t,n){return e?e.concat(t).map(function(e,t){return e=Cf(e),!n&&t?`[`+e+`]`:e}).join(n?`.`:``):t}var Tf=U.toFlatObject(U,{},null,function(e){return/^is[A-Z]/.test(e)});function Ef(e,t,n){if(!U.isObject(e))throw TypeError(`target must be an object`);t||=new FormData;let r=(e,t)=>{let r=U.getSafeProp(n,e);return U.isUndefined(r)?t:r},i=r(`metaTokens`,!0),a=r(`visitor`)||h,o=r(`dots`,!1),s=r(`indexes`,!1),c=r(`Blob`)||typeof Blob<`u`&&Blob,l=r(`maxDepth`,100),u=c&&U.isSpecCompliantForm(t),d=[];if(!U.isFunction(a))throw TypeError(`visitor must be a function`);function f(e){if(e===null)return``;if(U.isDate(e))return e.toISOString();if(U.isBoolean(e))return e.toString();if(!u&&U.isBlob(e))throw new W(`Blob is not supported. Use a Buffer instead.`);if(U.isArrayBuffer(e)||U.isTypedArray(e)){if(u&&typeof c==`function`)return new c([e]);throw new W(`Blob is not supported. Use a Buffer instead.`,W.ERR_NOT_SUPPORT)}return e}function p(e){if(e>l)throw new W(`Object is too deeply nested (`+e+` levels). Max depth: `+l,W.ERR_FORM_DATA_DEPTH_EXCEEDED)}function m(e,t){if(l===1/0)return JSON.stringify(e);let n=[];return JSON.stringify(e,function(e,r){if(!U.isObject(r))return r;for(;n.length&&n[n.length-1]!==this;)n.pop();return n.push(r),p(t+n.length-1),r})}function h(e,n,r){let a=e;if(U.isReactNative(t)&&U.isReactNativeBlob(e))return t.append(wf(r,n,o),f(e)),!1;if(e&&!r&&typeof e==`object`){if(U.endsWith(n,`{}`))n=i?n:n.slice(0,-2),e=m(e,1);else if(U.isArray(e)&&function(e){return U.isArray(e)&&!e.some(Sf)}(e)||(U.isFileList(e)||U.endsWith(n,`[]`))&&(a=U.toArray(e)))return n=Cf(n),a.forEach(function(e,r){!(U.isUndefined(e)||e===null)&&t.append(s===!0?wf([n],r,o):s===null?n:n+`[]`,f(e))}),!1}return Sf(e)?!0:(t.append(wf(r,n,o),f(e)),!1)}let g=Object.assign(Tf,{defaultVisitor:h,convertValue:f,isVisitable:Sf});function _(e,n,r=0){if(!U.isUndefined(e)){if(p(r),d.indexOf(e)!==-1)throw Error(`Circular reference detected in `+n.join(`.`));d.push(e),U.forEach(e,function(e,i){(!(U.isUndefined(e)||e===null)&&a.call(t,e,U.isString(i)?i.trim():i,n,g))===!0&&_(e,n?n.concat(i):[i],r+1)}),d.pop()}}if(!U.isObject(e))throw TypeError(`data must be an object`);return _(e),t}function ep(e){let t={"!":`%21`,"'":`%27`,"(":`%28`,")":`%29`,"~":`%7E`,"%20":`+`};return encodeURIComponent(e).replace(/[!'()~]|%20/g,function(e){return t[e]})}function tp(e,t){this._pairs=[],e&&Ef(e,this,t)}var np=tp.prototype;np.append=function(e,t){this._pairs.push([e,t])},np.toString=function(e){let t=e?t=>e.call(this,t,ep):ep;return this._pairs.map(function(e){return t(e[0])+`=`+t(e[1])},``).join(`&`)};function rp(e){return encodeURIComponent(e).replace(/%3A/gi,`:`).replace(/%24/g,`$`).replace(/%2C/gi,`,`).replace(/%20/g,`+`)}function ip(e,t,n){if(!t)return e;e||=``;let r=U.isFunction(n)?{serialize:n}:n,i=U.getSafeProp(r,`encode`)||rp,a=U.getSafeProp(r,`serialize`),o;if(o=a?a(t,r):U.isURLSearchParams(t)?t.toString():new tp(t,r).toString(i)){let t=e.indexOf(`#`);t!==-1&&(e=e.slice(0,t)),e+=(e.indexOf(`?`)===-1?`?`:`&`)+o}return e}var ap=Symbol(`internals`);function op(e){return e?e.length:0}function sp(e){if(e)for(;e.length&&e[e.length-1]===null;)e.pop()}function cp(e){return typeof e==`string`&&e!==``&&String(Number(e))===e?Number(e):e}function lp(e,t){let n=e.handlers,r=op(n);n===t.handlersRef?r!==t.handlersLength&&(r?t.handlerEntries.forEach(function(e,r){n[e.index]!==e.handler&&t.handlerEntries.delete(r)}):t.handlerEntries.clear()):(t.handlersRef=n,t.handlerEntries.clear()),t.handlersLength=r}var up=class{constructor(){this.handlers=[],this[ap]={handlersRef:this.handlers,handlersLength:this.handlers.length,handlerEntries:new Map,iterationDepth:0,nextId:0}}use(e,t,n){let r={fulfilled:e,rejected:t,synchronous:n&&U.hasOwnInPrototypeChain(n,`synchronous`)?n.synchronous:!1,runWhen:n&&U.hasOwnInPrototypeChain(n,`runWhen`)?n.runWhen:null},i=this[ap];this.handlers??=[],lp(this,i);let a=i.nextId++;return this.handlers.push(r),i.handlerEntries.set(a,{handler:r,index:this.handlers.length-1}),i.handlersLength=this.handlers.length,a}eject(e){let t=this[ap];lp(this,t);let n=cp(e),r=t.handlerEntries.get(n);if(r){if(t.handlerEntries.delete(n),this.handlers[r.index]!==r.handler)return;this.handlers[r.index]=null,t.iterationDepth||(sp(this.handlers),t.handlersLength=this.handlers.length)}}clear(){this.handlers&&(this.handlers=[],lp(this,this[ap]))}forEach(e){let t=this[ap];lp(this,t),t.iterationDepth++;try{U.forEach(this.handlers,function(t){t!==null&&e(t)})}finally{--t.iterationDepth||(lp(this,t),sp(this.handlers),t.handlersLength=op(this.handlers))}}},dp={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1,legacyInterceptorReqResOrdering:!0,advertiseZstdAcceptEncoding:!1,validateStatusUndefinedResolves:!0,encodeBasicAuthUsername:!1},fp={isBrowser:!0,classes:{URLSearchParams:typeof URLSearchParams<`u`?URLSearchParams:tp,FormData:typeof FormData<`u`?FormData:null,Blob:typeof Blob<`u`?Blob:null},protocols:[`http`,`https`,`file`,`blob`,`url`,`data`]},pp=s({hasBrowserEnv:()=>mp,hasStandardBrowserEnv:()=>gp,hasStandardBrowserWebWorkerEnv:()=>_p,navigator:()=>hp,origin:()=>vp}),mp=typeof window<`u`&&typeof document<`u`,hp=typeof navigator==`object`&&navigator||void 0,gp=mp&&(!hp||[`ReactNative`,`NativeScript`,`NS`].indexOf(hp.product)<0),_p=typeof WorkerGlobalScope<`u`&&self instanceof WorkerGlobalScope&&typeof self.importScripts==`function`,vp=mp&&window.location.href||`http://localhost`,yp={...pp,...fp},bp=100;function xp(e){if(e>bp)throw new W(`FormData field is too deeply nested (`+e+` levels). Max depth: `+bp,W.ERR_FORM_DATA_DEPTH_EXCEEDED)}function Sp(e){let t=[],n=/[^.[\]]+|\[([^.[\]]*)]/g,r;for(;(r=n.exec(e))!==null;)xp(t.length),t.push(r[0]===`[]`?``:r[1]||r[0]);return t}function Cp(e){let t={},n=Object.keys(e),r,i=n.length,a;for(r=0;r<i;r++)a=n[r],t[a]=e[a];return t}function wp(e){if(!U.isArray(e))return e;let t=Object.keys(e);return t.length!==e.length||t.some((e,t)=>e!==String(t))?Cp(e):e}function Tp(e){let t=[e];for(;t.length;){let e=t.pop();Object.keys(e).forEach(n=>{let r=e[n]=wp(e[n]);(U.isArray(r)||U.isPlainObject(r))&&t.push(r)})}return e}function Ep(e){function t(e,n,r,i){xp(i);let a=e[i++];if(a===`__proto__`)return!0;let o=Number.isFinite(+a),s=i>=e.length;return a=!a&&U.isArray(r)?r.length:a,s?(U.hasOwnProp(r,a)?(r[a]=wp(r[a]),r[a]=U.isArray(r[a])?r[a].concat(n):[r[a],n]):r[a]=n,!o):(U.hasOwnProp(r,a)&&U.isObject(r[a])||(r[a]=[]),t(e,n,r[a],i)&&U.isArray(r[a])&&(r[a]=Cp(r[a])),!o)}if(U.isFormData(e)&&U.isFunction(e.entries)){let n={};return U.forEachEntry(e,(e,r)=>{t(Sp(e),r,n,0)}),Tp(n)}return null}var em=Object.freeze([`get`,`delete`,`head`,`options`,`post`,`put`,`patch`,`purge`,`link`,`unlink`,`query`]),tm=(e,t)=>e!=null&&U.hasOwnProp(e,t)?e[t]:void 0;function nm(e,t,n){if(U.isString(e))try{return(t||JSON.parse)(e),U.trim(e)}catch(e){if(e.name!==`SyntaxError`)throw e}return(n||JSON.stringify)(e)}var rm={transitional:dp,adapter:[`xhr`,`http`,`fetch`],transformRequest:[function(e,t){let n=t.getContentType()||``,r=n.indexOf(`application/json`)>-1,i=U.isObject(e),a;if(i&&U.isHTMLForm(e)&&(e=new FormData(e)),U.isFormData(e))return r?JSON.stringify(Ep(e)):e;if(U.isArrayBuffer(e)||U.isBuffer(e)||U.isStream(e)||U.isFile(e)||U.isBlob(e)||U.isReadableStream(e))return e;if(U.isArrayBufferView(e))return e.buffer;if(U.isURLSearchParams(e))return t.setContentType(`application/x-www-form-urlencoded;charset=utf-8`,!1),e.toString();if(i){let t=tm(this,`formSerializer`);if(n.indexOf(`application/x-www-form-urlencoded`)>-1)return function(e,t){return Ef(e,new yp.classes.URLSearchParams,{visitor:function(e,t,n,r){return yp.isNode&&U.isBuffer(e)?(this.append(t,e.toString(`base64`)),!1):r.defaultVisitor.apply(this,arguments)},...t})}(e,t).toString();if((a=U.isFileList(e))||n.indexOf(`multipart/form-data`)>-1){let n=tm(this,`env`),r=n&&n.FormData;return Ef(a?{"files[]":e}:e,r&&new r,t)}}return i||r?(t.setContentType(`application/json`,!1),nm(e)):e}],transformResponse:[function(e){let t=tm(this,`transitional`)||rm.transitional,n=t&&t.forcedJSONParsing,r=tm(this,`responseType`),i=r===`json`;if(U.isResponse(e)||U.isReadableStream(e))return e;if(e&&U.isString(e)&&(n&&!r||i)){let n=!(t&&t.silentJSONParsing)&&i;try{return JSON.parse(e,tm(this,`parseReviver`))}catch(e){if(n)throw e.name===`SyntaxError`?W.from(e,W.ERR_BAD_RESPONSE,this,null,tm(this,`response`)):e}}return e}],timeout:0,xsrfCookieName:`XSRF-TOKEN`,xsrfHeaderName:`X-XSRF-TOKEN`,maxContentLength:-1,maxBodyLength:-1,env:{FormData:yp.classes.FormData,Blob:yp.classes.Blob},validateStatus:function(e){return e>=200&&e<300},headers:{common:{Accept:`application/json, text/plain, */*`,"Content-Type":void 0}}};U.forEach(em,e=>{rm.headers[e]={}});function im(e,t){let n=this||rm,r=t||n,i=ff.from(r.headers),a=r.data;return U.forEach(e,function(e){a=e.call(n,a,i.normalize(),t?t.status:void 0)}),i.normalize(),a}function am(e){return!!(e&&e.__CANCEL__)}var om=class extends W{constructor(e,t,n){super(e??`canceled`,W.ERR_CANCELED,t,n),this.name=`CanceledError`,this.__CANCEL__=!0}};function sm(e,t,n){let r=n.config.validateStatus;!n.status||!r||r(n.status)?e(n):t(new W(`Request failed with status code `+n.status,n.status>=400&&n.status<500?W.ERR_BAD_REQUEST:W.ERR_BAD_RESPONSE,n.config,n.request,n))}var cm=/[\t\n\r]/g;function lm(e){if(typeof e!=`string`)return e;let t=0;for(;t<e.length&&e.charCodeAt(t)<=32;)t++;return e.slice(t).replace(cm,``)}function um(e){let t=/^([-+\w]{1,25}):(?:\/\/)?/.exec(e);return t&&t[1].toLowerCase()||``}var dm=e=>{try{return decodeURIComponent(e)}catch{return e}},fm=yp.hasStandardBrowserEnv?{write(e,t,n,r,i,a,o){if(typeof document>`u`)return;let s=[`${e}=${encodeURIComponent(t)}`];U.isNumber(n)&&s.push(`expires=${new Date(n).toUTCString()}`),U.isString(r)&&s.push(`path=${r}`),U.isString(i)&&s.push(`domain=${i}`),a===!0&&s.push(`secure`),U.isString(o)&&s.push(`SameSite=${o}`),document.cookie=s.join(`; `)},read(e){if(typeof document>`u`)return null;let t=document.cookie;if(!t)return null;let n=t.split(`;`);for(let t=0;t<n.length;t++){let r=n[t].replace(/^\s+/,``),i=r.indexOf(`=`);if(i!==-1&&r.slice(0,i)===e)return dm(r.slice(i+1))}return null},async readAsync(e){try{let t=typeof window<`u`&&window.cookieStore;if(t&&U.isFunction(t.get)){let n=await t.get(e);return n?dm(n.value):null}}catch{}return this.read(e)},remove(e){this.write(e,``,Date.now()-864e5,`/`)}}:{write(){},read(){return null},async readAsync(){return null},remove(){}};function pm(e,t){e||=10;let n=Array(e),r=Array(e),i=0,a=0,o;return t=t===void 0?1e3:t,function(s){let c=Date.now(),l=r[a];o||=c,n[i]=s,r[i]=c;let u=a,d=0;for(;u!==i;)d+=n[u++],u%=e;if((i=(i+1)%e)===a&&(a=(a+1)%e),c-o<t)return;let f=l&&c-l;return f?Math.round(d*1e3/f):void 0}}function mm(e,t){let n=0,r=1e3/t,i,a,o=(t,r=Date.now())=>{n=r,i=null,a&&=(clearTimeout(a),null),e(...t)};return[(...e)=>{let t=Date.now(),s=t-n;s>=r?o(e,t):(i=e,a||=setTimeout(()=>{a=null,o(i)},r-s))},()=>i&&o(i),(...e)=>o(e)]}var hm=(e,t,n=3)=>{let r=0,i=pm(50,250);return mm(n=>{if(!n||!U.isNumber(n.loaded))return;let a=n.loaded,o=n.lengthComputable?n.total:void 0,s=Math.max(0,o==null?a:Math.min(a,o)),c=Math.max(0,s-r),l=i(c);r=Math.max(r,s),e({loaded:s,total:o,progress:o?s/o:void 0,bytes:c,rate:l||void 0,estimated:l&&o?(o-s)/l:void 0,event:n,lengthComputable:o!=null,[t?`download`:`upload`]:!0})},n)},gm=(e,t)=>{let n=e!=null;return[r=>t[0]({lengthComputable:n,total:e,loaded:r}),t[1]]},_m=(e,t=U.asap)=>(...n)=>t(()=>e(...n)),vm=yp.hasStandardBrowserEnv?(e=>t=>(t=new URL(t,document.baseURI||yp.origin),e.protocol===t.protocol&&e.host===t.host&&e.port===t.port))(new URL(yp.origin)):()=>!0;function ym(e,t){if(!t)return e;let n=e.length;for(;n>0&&e.charCodeAt(n-1)===47;)n--;return n===0?`/`+t.replace(/^[/\\\t\n\r]+/,``):e.slice(0,n)+`/`+t.replace(/^\/+/,``)}var bm=/^https?:(?!\/\/)/i;function xm(e,t){if(typeof e==`string`){let n=lm(e);if(bm.test(n))throw new W(`Invalid URL ${JSON.stringify(function(e){var t;let n=e.replace(/^(https?:\/{0,2})[^/?#]*@/i,`$1${pf}@`),r=n.indexOf(`#`),i=(r===-1?n:n.slice(0,r)).replace(/([?&][^=&#]*=)[^&#]*/g,`$1${pf}`);return r===-1?i:`${i}#${(t=n.slice(r+1))&&t.replace(/(^|&)([^=&]*=)?[^&]+/g,(e,t,n=``)=>`${t}${n}${pf}`)}`}(n))}: missing "//" after protocol`,W.ERR_INVALID_URL,t)}}function Sm(e,t,n,r){xm(t,r);let i=!(typeof t==`string`&&/^([a-z][a-z\d+\-.]*:)?\/\//i.test(t));return e&&(i||n===!1)?(xm(e,r),ym(e,t)):t}function Cm(e){let t=[{value:e}],n=new WeakSet,r=new WeakSet;for(;t.length;){let{value:e,done:i}=t.pop();if(!U.isPlainObject(e)&&!U.isArray(e))continue;if(i){n.delete(e);continue}if(n.has(e))throw new W(`Circular reference detected in params`,W.ERR_BAD_OPTION_VALUE);if(r.has(e))continue;r.add(e),n.add(e),t.push({value:e,done:!0});let a=Object.keys(e);Object.getOwnPropertySymbols&&Object.getOwnPropertyDescriptor&&Object.getOwnPropertySymbols(e).forEach(t=>{let n=Object.getOwnPropertyDescriptor(e,t);n&&n.enumerable&&a.push(t)}),a.forEach(n=>{if(n===`__proto__`||n===`constructor`||n===`prototype`){let r=Object.getOwnPropertyDescriptor(e,n);r&&U.hasOwnProp(r,`value`)&&t.push({value:r.value})}else t.push({value:e[n]})})}}var wm=e=>e instanceof ff?{...e}:e,Tm=e=>Object.getOwnPropertySymbols&&Object.getOwnPropertyDescriptor?Object.keys(e).concat(Object.getOwnPropertySymbols(e).filter(t=>{let n=Object.getOwnPropertyDescriptor(e,t);return n&&n.enumerable})):Object.keys(e);function Em(e,t,n,r){return U.isPlainObject(e)&&U.isPlainObject(t)?U.merge.call({caseless:r},e,t):U.isPlainObject(t)?U.merge({},t):U.isArray(t)?t.slice():t}function eh(e,t,n,r){if(!U.isUndefined(t))return Em(e,t,n,r);if(!U.isUndefined(e))return Em(void 0,e,n,r)}function th(e,t){if(!U.isUndefined(t))return Em(void 0,t)}function G(e,t){if(!U.isUndefined(t))return Em(void 0,t);if(!U.isUndefined(e))return Em(void 0,e)}function nh(e,t,n){let r=U.hasOwnProp(t,`transitional`)?t.transitional:void 0;if(!U.isUndefined(r)){if(U.isPlainObject(r)){if(U.hasOwnProp(r,n))return r[n]}else return}let i=U.hasOwnProp(e,`transitional`)?e.transitional:void 0;if(U.isPlainObject(i)&&U.hasOwnProp(i,n))return i[n]}function rh(e,t,n,r,i){if(U.hasOwnProp(i,n))return Em(e,t);if(U.hasOwnProp(r,n))return Em(void 0,e)}var ih=Object.freeze({__proto__:null,value:Object.prototype.hasOwnProperty,enumerable:!1,writable:!0,configurable:!0}),ah={url:th,method:th,data:th,baseURL:G,transformRequest:G,transformResponse:G,params:function(e,t){let n=[],r=new WeakMap,i={};function a(e,t){if(!U.isPlainObject(t))return U.isArray(t)?t.slice():t;let a=U.isPlainObject(e)?e:i,o=r.get(t);if(o||(o=new WeakMap,r.set(t,o)),o.has(a))return o.get(a);let s={};return o.set(a,s),n.push({base:a,source:t,result:s}),s}let o=U.isUndefined(t)?a(void 0,e):a(e,t);for(;n.length;){let{base:e,source:t,result:r}=n.pop(),i=new Set(Tm(e)),o=new Set(Tm(t));new Set([...i,...o]).forEach(n=>{if(n===`__proto__`||n===`constructor`||n===`prototype`)return;let s=o.has(n),c=s?t[n]:void 0,l=(!s||U.isPlainObject(c))&&i.has(n)?e[n]:void 0;r[n]=s?a(l,c):a(void 0,l)})}return Cm(o),o},paramsSerializer:G,timeout:G,timeoutErrorMessage:G,withCredentials:G,withXSRFToken:G,adapter:G,responseType:G,xsrfCookieName:G,xsrfHeaderName:G,onUploadProgress:G,onDownloadProgress:G,decompress:G,maxContentLength:G,maxBodyLength:G,beforeRedirect:G,transport:G,httpAgent:G,httpsAgent:G,cancelToken:G,socketPath:G,allowedSocketPaths:G,responseEncoding:G,validateStatus:rh,headers:function(e,t,n){return eh(wm(e),wm(t),n,!0)}};function oh(e,t){e||={},t||={};let n=Object.create(null);Object.defineProperty(n,"hasOwnProperty",ih);let r=Tm({...e,...t});for(let i=0,a=r.length;i<a;i++){let a=r[i];if(a===`__proto__`||a===`constructor`||a===`prototype`)continue;let o=U.hasOwnProp(ah,a)?ah[a]:eh,s=U.hasOwnProp(e,a)?e[a]:void 0,c=U.hasOwnProp(t,a)?t[a]:void 0,l=o===rh?o(s,c,a,e,t):o(s,c,a);U.isUndefined(l)&&o!==rh||(n[a]=l)}return U.hasOwnProp(t,`validateStatus`)&&U.isUndefined(t.validateStatus)&&nh(e,t,`validateStatusUndefinedResolves`)===!1&&(U.hasOwnProp(e,`validateStatus`)?n.validateStatus=Em(void 0,e.validateStatus):delete n.validateStatus),n}var sh=[`content-type`,`content-length`],ch=e=>encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi,(e,t)=>String.fromCharCode(parseInt(t,16))),lh=e=>fm.read(e);function uh(e,t=lh){let n=oh({},e),r=e=>U.hasOwnProp(n,e)?n[e]:void 0,i=r(`data`),a=r(`withXSRFToken`),o=r(`xsrfHeaderName`),s=r(`xsrfCookieName`),c=r(`headers`),l=r(`auth`),u=r(`baseURL`),d=r(`allowAbsoluteUrls`),f=r(`url`);if(n.headers=c=ff.from(c),n.url=ip(Sm(u,f,d,n),r(`params`),r(`paramsSerializer`)),l){let t=U.getSafeProp(l,`username`)||``,n=U.getSafeProp(l,`password`)||``,i=r(`transitional`),a=i&&U.hasOwnProp(i,`encodeBasicAuthUsername`)&&i.encodeBasicAuthUsername===!0;try{c.set(`Authorization`,`Basic `+btoa((a?ch(t):t)+`:`+(n?ch(n):``)))}catch(t){throw W.from(t,W.ERR_BAD_OPTION_VALUE,e)}}if(U.isFormData(i)){let e=U.getSafeProp(i,`getHeaders`);yp.hasStandardBrowserEnv||yp.hasStandardBrowserWebWorkerEnv||U.isReactNative(i)?c.setContentType(void 0):U.isFunction(e)&&function(e,t,n){n===`content-only`?Object.entries(t||{}).forEach(([t,n])=>{sh.includes(t.toLowerCase())&&e.set(t,n)}):e.set(t)}(c,e.call(i),r(`formDataHeaderPolicy`))}if(yp.hasStandardBrowserEnv&&(U.isFunction(a)&&(a=a(n)),a===!0||a==null&&vm(n.url))){let e=o&&s&&t(s);e&&c.set(o,e)}return n}var dh=typeof XMLHttpRequest<`u`&&function(e){return new Promise(function(t,n){let r;try{let e=yp.hasStandardBrowserEnv&&typeof window<`u`&&window.cookieStore;r=e&&U.isFunction(e.get)}catch{}let i,a=uh(e,r?e=>(i=e,null):void 0),o=a.data,s=ff.from(a.headers).normalize(),{responseType:c,onUploadProgress:l,onDownloadProgress:u}=a,d,f,p,m,h,g,_;function v(){clearTimeout(f);try{h&&h()}catch(e){setTimeout(()=>{throw e})}try{g&&g()}catch(e){setTimeout(()=>{throw e})}y&&(m&&y.removeEventListener(`progress`,m),y.upload&&(p&&y.upload.removeEventListener(`progress`,p),h&&y.upload.removeEventListener(`loadend`,h))),a.cancelToken&&a.cancelToken.unsubscribe(d),a.signal&&a.signal.removeEventListener(`abort`,d)}let y=new XMLHttpRequest;y.open(a.method.toUpperCase(),a.url,!0),y.timeout=a.timeout;function b(r){if(!y)return;if(y.status===0&&(um(lm(a.url))||um(yp.origin))!==`file`&&!(y.responseURL&&y.responseURL.startsWith(`file:`))){n(new W(`Request aborted`,W.ECONNABORTED,e,y)),v(),y=null;return}try{r?_&&_(r):g&&g()}catch(e){setTimeout(()=>{throw e})}if(!y)return;let i=ff.from(`getAllResponseHeaders`in y&&y.getAllResponseHeaders());sm(function(e){t(e),v()},function(e){n(e),v()},{data:!c||c===`text`||c===`json`?y.responseText:y.response,status:y.status,statusText:y.statusText,headers:i,config:e,request:y}),y=null}if(`onloadend`in y?y.onloadend=b:y.onreadystatechange=function(){y&&y.readyState===4&&(y.status!==0||y.responseURL&&y.responseURL.startsWith(`file:`))&&setTimeout(b)},y.onabort=function(){y&&=(n(new W(`Request aborted`,W.ECONNABORTED,e,y)),v(),null)},y.onerror=function(t){let r=new W(t&&t.message?t.message:`Network Error`,W.ERR_NETWORK,e,y);r.event=t||null,n(r),v(),y=null},y.ontimeout=function(){if(!y)return;let t=a.timeout?`timeout of `+a.timeout+`ms exceeded`:`timeout exceeded`,r=a.transitional||dp;a.timeoutErrorMessage&&(t=a.timeoutErrorMessage),n(new W(t,r.clarifyTimeoutError?W.ETIMEDOUT:W.ECONNABORTED,e,y)),v(),y=null},o===void 0&&s.setContentType(null),U.isUndefined(a.withCredentials)||(y.withCredentials=!!a.withCredentials),c&&c!==`json`&&(y.responseType=a.responseType),u&&([m,g,_]=hm(u,!0),y.addEventListener(`progress`,m)),l&&y.upload&&([p,h]=hm(l),y.upload.addEventListener(`progress`,p),y.upload.addEventListener(`loadend`,h)),a.cancelToken||a.signal){if(d=t=>{if(!y)return;n(!t||t.type?new om(null,e,y):t);let r=y;v(),y=null,r.abort()},a.cancelToken&&a.cancelToken.subscribe(d),!y)return;a.signal&&(a.signal.aborted?d():a.signal.addEventListener(`abort`,d))}if(!y)return;let x=um(a.url);if(x&&!yp.protocols.includes(x)){n(new W(`Unsupported protocol `+x+`:`,W.ERR_BAD_REQUEST,e)),v();return}let S=()=>{y&&(`setRequestHeader`in y&&U.forEach(Cd(s),function(e,t){y.setRequestHeader(t,e)}),y.send(o||null))};if(i){let t=typeof performance<`u`&&U.isFunction(performance.now)?()=>performance.now():Date.now,r=y.timeout>0?t()+Number(y.timeout):void 0,o=()=>{if(!y)return;let e=y;e.ontimeout(),e.abort()};if(r!==void 0){let e=()=>{let n=r-t();n>0?f=setTimeout(e,Math.min(n,0x7fffffff)):o()};e()}fm.readAsync(i).then(e=>{if(y){if(r!==void 0&&t()>=r)o();else{if(e){let t=U.hasOwnProp(a,`xsrfHeaderName`)&&a.xsrfHeaderName;s.set(t,e)}S()}}}).catch(t=>{y&&=(n(W.from(t,null,e,y)),v(),null)})}else S()})},fh=(e,t)=>{if(e=e?e.filter(Boolean):[],!t&&!e.length)return;let n=new AbortController,r=!1,i=function(e){if(!r){r=!0,o();let t=e instanceof Error?e:this.reason;n.abort(t instanceof W?t:new om(t instanceof Error?t.message:t))}},a=t&&setTimeout(()=>{a=null,i(new W(`timeout of ${t}ms exceeded`,W.ETIMEDOUT))},t),o=()=>{e&&=(a&&clearTimeout(a),a=null,e.forEach(e=>{let t=U.getSafeProp(e,`unsubscribe`);U.isFunction(t)?t.call(e,i):e.removeEventListener(`abort`,i)}),null)};e.forEach(e=>{r||(e.aborted?i.call(e):e.addEventListener(`abort`,i,{once:!0}))});let{signal:s}=n;return s.unsubscribe=()=>U.asap(o),s},ph=function*(e,t){let n=e.byteLength;if(!t||n<t){yield e;return}let r=0,i;for(;r<n;)i=r+t,yield e.slice(r,i),r=i},mh=async function*(e,t){for await(let n of hh(e))yield*ph(n,t)},hh=async function*(e){if(e[Symbol.asyncIterator]){yield*e;return}let t=e.getReader();try{for(;;){let{done:e,value:n}=await t.read();if(e)break;yield n}}finally{await t.cancel()}},gh=(e,t,n,r)=>{let i=mh(e,t),a=0,o,s=e=>{o||(o=!0,r&&r(e))};return new ReadableStream({async pull(e){try{let{done:t,value:r}=await i.next();if(t){s(),e.close();return}let o=r.byteLength;n&&n(a+=o),e.enqueue(new Uint8Array(r))}catch(e){throw i.return().catch(()=>{}),s(e),e}},cancel(e){return s(e),i.return()}},{highWaterMark:2})},_h=`\r
`,vh=e=>String(e).replace(/\r\n|\r|\n/g,_h),yh=e=>String(e).replace(/[\r\n"]/g,e=>e===`\r`?`%0D`:e===`
`?`%0A`:`%22`),bh=(e,t)=>{let n=0;for(let r=0;r<e.length;r++){let i=e.charCodeAt(r);t&&(i===13||i===10)?(i===13&&e.charCodeAt(r+1)===10&&r++,n+=2):i<128?n++:i<2048?n+=2:i>=55296&&i<=56319&&e.charCodeAt(r+1)>=56320&&e.charCodeAt(r+1)<=57343?(n+=4,r++):n+=3}return n},xh=class extends TypeError{constructor(e,t){super(e),this.name=`FormDataError`,this.reason=t}};function Sh(e,t,n,r,i){if(!U.isFunction(t))throw new xh(`Blob is not supported`,`blob`);if(!U.isString(i)||!/^[A-Za-z0-9'()+_,./:=? -]{1,70}$/.test(i)||/ $/.test(i))throw new xh(`Invalid multipart boundary`,`boundary`);let a=`--`+i+`--\r
`,o=a.length,s=[],c=e=>{if(o+e>n)throw r()};c(0);for(let[t,n]of e){let e=U.isString(n),r=e?bh(n,!0):n.size;if(!Number.isFinite(r)||r<0)throw new xh(`Unsupported FormData part size`,`part`);c(r+bh(t,!0)+(!e&&n.name?bh(n.name,!1):0)+(!e&&n.type?bh(n.type,!1):0));let a=`--`+i+`\r
Content-Disposition: form-data; name="`+yh(vh(t))+`"`;e||(a+=`; filename="`+yh(U.isString(n.name)?n.name:`blob`)+`"\r
Content-Type: `+String(n.type||`application/octet-stream`).replace(/[\r\n]/g,``)),a+=`\r
\r
`;let l=bh(a,!1)+r+2;c(l),o+=l,s.push({header:a,value:n,isString:e})}let l=[];for(let e of s)l.push(e.header,e.isString?vh(e.value):e.value,_h);return l.push(a),new t(l,{type:`multipart/form-data; boundary=`+i})}function Ch(e,t,n,r,i){if(!U.isFunction(t))throw new W(`Blob is not supported`,W.ERR_NOT_SUPPORT);if(i===void 0){if(U.isFunction(yp.generateString))i=`axios-`+yp.generateString(36,`0123456789abcdef`);else{let e=U.global.crypto;if(!e||!U.isFunction(e.getRandomValues))throw new W(`Random byte generation is not supported`,W.ERR_NOT_SUPPORT);let t=new Uint8Array(18);e.getRandomValues(t),i=`axios-`+Array.from(t,e=>(`0`+e.toString(16)).slice(-2)).join(``)}}try{return Sh(e,t,n,r,i)}catch(e){if(e instanceof xh){let t=e.reason===`boundary`?W.ERR_BAD_OPTION_VALUE:W.ERR_BAD_REQUEST;throw new W(e.message,t)}throw e}}var wh=e=>e>=48&&e<=57||e>=65&&e<=70||e>=97&&e<=102,Th=(e,t,n)=>t+2<n&&wh(e.charCodeAt(t+1))&&wh(e.charCodeAt(t+2)),Eh=e=>e<=57?e-48:(e&223)-55,eg=e=>e>=65&&e<=90||e>=97&&e<=122||e>=48&&e<=57||e===43||e===47||e===45||e===95,tg=e=>e===9||e===10||e===12||e===13||e===32,ng=e=>{let t=Math.floor(e/4),n=e%4;return t*3+(n===2?1:n===3?2:0)},rg=e=>{let t=e.length,n=0;return t>0&&e.charCodeAt(t-1)===61&&(n++,t>1&&e.charCodeAt(t-2)===61&&n++),Math.floor((t-n)*3/4)},ig=e=>{let t=e.length,n=0,r=0,i=!1;for(let a=0;a<t;a++){let o=e.charCodeAt(a);o===37&&Th(e,a,t)&&(o=Eh(e.charCodeAt(a+1))*16+Eh(e.charCodeAt(a+2)),a+=2),tg(o)||(o===61?r++:!eg(o)||r>0?i=!0:n++)}return i||r>2||r>0&&(n+r)%4!=0||n%4==1?rg(e):ng(n)},ag=(e,t,n)=>{if(!e||typeof e!=`string`||!/^data:/i.test(e))return 0;let r=e.indexOf(`,`);if(r<0)return 0;let i=e.slice(5,r),a=e.slice(r+1);if(n.test(i))return t(a);let o=0;for(let e=0,t=a.length;e<t;e++){let n=a.charCodeAt(e);if(n===37&&Th(a,e,t))o+=1,e+=2;else if(n<128)o+=1;else if(n<2048)o+=2;else if(n>=55296&&n<=56319&&e+1<t){let t=a.charCodeAt(e+1);t>=56320&&t<=57343?(o+=4,e++):o+=3}else o+=3}return o};function og(e){let t=typeof e==`string`?e.indexOf(`#`):-1;return ag(t===-1?e:e.slice(0,t),ig,/; *base64[\t\n\f\r ]*$/i)}var sg=`1.22.0`,cg=65536,lg={cache:`default`,redirect:`follow`,referrer:`about:client`,referrerPolicy:``,mode:`cors`,integrity:``,keepalive:!1,priority:`auto`,window:null},{isFunction:ug}=U,dg=e=>encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi,(e,t)=>String.fromCharCode(parseInt(t,16))),fg=e=>{if(!U.isString(e))return e;try{return decodeURIComponent(e)}catch{return e}},pg=(e,...t)=>{try{return!!e(...t)}catch{return!1}},mg=e=>{try{if(e!==null&&(typeof e==`object`||typeof e==`function`)){let t=e.then;ug(t)&&t.call(e,void 0,U.noop)}}catch{}},hg=e=>{if(e!=null)try{let t=e.cancel;ug(t)&&mg(t.call(e))}catch{}},gg=e=>{let t=e.indexOf(`://`),n=e;return t!==-1&&(n=n.slice(t+3)),n.includes(`@`)||n.includes(`:`)},_g=e=>{let t=U.global!==void 0&&U.global!==null?U.global:globalThis,{ReadableStream:n,TextEncoder:r}=t;e=U.merge.call({skipUndefined:!0},{Request:t.Request,Response:t.Response,Blob:t.Blob},e);let i=U.hasOwnProp(e,`fetch`)?e.fetch:void 0,{Request:a,Response:o,Blob:s}=e,c=i?ug(i):typeof fetch==`function`,l=ug(a),u=ug(o);if(!c)return!1;let d=c&&ug(n),f=c&&(typeof r==`function`?(e=>t=>e.encode(t))(new r):async e=>new Uint8Array(await new a(e).arrayBuffer())),p=l&&d&&pg(()=>{let e=!1,t=new a(yp.origin,{body:new n,method:`POST`,get duplex(){return e=!0,`half`}}),r=t.headers.has(`Content-Type`);return t.body!=null&&mg(t.body.cancel()),e&&!r}),m=u&&d&&pg(()=>{let e=new o(``).body;try{return U.isReadableStream(e)}finally{hg(e)}}),h=Object.assign(Object.create(null),lg);l&&!pg(()=>new a(yp.origin,h))&&(delete h.cache,pg(()=>new a(yp.origin,h))||(h.cache=lg.cache));let g={stream:m&&(e=>e.body)};c&&[`text`,`arrayBuffer`,`blob`,`formData`,`stream`].forEach(e=>{!g[e]&&(g[e]=(t,n)=>{let r=t&&t[e];if(r)return r.call(t);throw new W(`Response type '${e}' is not supported`,W.ERR_NOT_SUPPORT,n)})});let _=async e=>{if(e==null)return 0;if(U.isBlob(e))return e.size;if(U.isArrayBufferView(e)||U.isArrayBuffer(e))return e.byteLength;if(U.isURLSearchParams(e)&&(e+=``),U.isString(e))return(await f(e)).byteLength},v=async(e,t)=>U.toFiniteNumber(e.getContentLength())??_(t);return async e=>{let{url:t,method:n,data:c,signal:u,cancelToken:f,timeout:y,onDownloadProgress:b,onUploadProgress:x,responseType:S,headers:C,withCredentials:w=`same-origin`,fetchOptions:T,maxContentLength:E,maxBodyLength:D,maxRedirects:ee}=uh(e),O=U.isNumber(E)&&E>-1,k=U.isNumber(D)&&D>-1,A=t=>U.hasOwnProp(e,t)?e[t]:void 0,te=i||fetch;S=S?(S+``).toLowerCase():`text`;let ne=fh([u,f&&f.toAbortSignal()],y),j=null,M=ne&&ne.unsubscribe&&(()=>{ne.unsubscribe()}),N,re=null,P=null,ie=()=>new W(`Request body larger than maxBodyLength limit`,W.ERR_BAD_REQUEST,e,j);try{let i,u=A(`auth`),f;if(u&&(i={username:U.getSafeProp(u,`username`)||``,password:U.getSafeProp(u,`password`)||``}),gg(t)&&(f=new URL(t,yp.origin),!i&&(f.username||f.password)&&(i={username:fg(f.username),password:fg(f.password)}),f.username||f.password)&&(f.username=``,f.password=``,t=f.href),i&&(C.delete(`authorization`),C.set(`Authorization`,`Basic `+btoa(dg((i.username||``)+`:`+(i.password||``))))),O&&f&&f.protocol===`data:`&&og(f.href)>E)throw new W(`maxContentLength size of `+E+` exceeded`,W.ERR_BAD_RESPONSE,e,j);let y=U.isSpecCompliantForm(c)&&ff.from(A(`headers`)).getContentType(),ae;if(U.isString(y)&&/^multipart\/form-data(?:\s*;|$)/i.test(y.trim())){let e=ff.parseParameters(y);U.hasOwnProp(e,`boundary`)&&(ae=e.boundary)}if(U.isSpecCompliantForm(c)&&n!==`get`&&n!==`head`&&(k||x&&p||ae!==void 0)&&(c=Ch(c,s,k?D:1/0,ie,ae),C.setContentType(ae===void 0?c.type:y),N=c.size),k&&n!==`get`&&n!==`head`){let e=await _(c);if(typeof e==`number`&&isFinite(e)&&(N=e,e>D))throw ie()}let F=k&&(U.isReadableStream(c)||U.isStream(c)),I=(e,t,n)=>gh(e,cg,e=>{if(k&&e>D)throw re=ie();t&&t(e)},n);if(p&&n!==`get`&&n!==`head`&&(x||F)){if((N??=await v(C,c))!==0||F){let e=new a(t,{method:`POST`,body:c,duplex:`half`}),n;if(U.isFormData(c)&&(n=e.headers.get(`content-type`))&&C.setContentType(n),e.body){let[t,n]=x&&gm(N,hm(_m(x)))||[];c=I(e.body,t,n)}}}else if(F&&!l&&d&&n!==`get`&&n!==`head`)c=I(c);else if(F&&l&&!p&&n!==`get`&&n!==`head`)throw new W(`Stream request bodies are not supported by the current fetch implementation`,W.ERR_NOT_SUPPORT,e,j);U.isString(w)||(w=w?`include`:`omit`);let oe=l&&`credentials`in a.prototype;if(U.isFormData(c)){let e=C.getContentType();e&&/^multipart\/form-data/i.test(e)&&!/boundary=/i.test(e)&&C.delete(`content-type`)}C.set(`User-Agent`,`axios/`+sg,!1);let se=T==null?T:Object.assign(Object.create(null),T);se&&(delete se.body,delete se.headers,delete se.method,delete se.signal,delete se.duplex,delete se.credentials);let ce=Object.assign(Object.create(null),se,{signal:ne,method:n.toUpperCase(),headers:Cd(C.normalize()),body:c,duplex:`half`,credentials:oe?w:void 0});l&&(U.forEach(h,(e,t)=>{ce[t]===void 0&&(ce[t]=e)}),ce.signal===void 0&&(ce.signal=null),ce.body===void 0&&(ce.body=null)),ee===0&&(ce.redirect=`manual`,se&&(se.redirect=`manual`)),j=l&&new a(t,ce);let le=await(l?te(j,se):te(t,ce)),ue=ff.from(le.headers);if(O){let t=U.toFiniteNumber(ue.getContentLength());if(t!=null&&t>E)throw new W(`maxContentLength size of `+E+` exceeded`,W.ERR_BAD_RESPONSE,e,j)}let de=m&&(S===`stream`||S===`response`);if(m&&le.body&&(b||O||de&&M)){let t={};[`status`,`statusText`,`headers`].forEach(e=>{t[e]=le[e]});let n=U.toFiniteNumber(ue.getContentLength()),[r,i]=b&&gm(n,hm(_m(b),!0))||[];le=new o(gh(le.body,cg,t=>{if(O&&t>E)throw P=new W(`maxContentLength size of `+E+` exceeded`,W.ERR_BAD_RESPONSE,e,j);r&&r(t)},()=>{i&&i(),M&&M()}),t)}S||=`text`;let fe=await g[U.findKey(g,S)||`text`](le,e);if(O&&!m&&!de){let t;if(fe!=null&&(typeof fe.byteLength==`number`?t=fe.byteLength:typeof fe.size==`number`?t=fe.size:typeof fe==`string`&&(t=typeof r==`function`?new r().encode(fe).byteLength:fe.length)),typeof t==`number`&&t>E)throw new W(`maxContentLength size of `+E+` exceeded`,W.ERR_BAD_RESPONSE,e,j)}return!de&&M&&M(),await new Promise((t,n)=>{sm(t,n,{data:fe,headers:ff.from(le.headers),status:le.status,statusText:le.statusText,config:e,request:j})})}catch(t){if(M&&M(),ne&&ne.aborted&&ne.reason instanceof W){let n=ne.reason;throw n.config=e,j&&(n.request=j),t!==n&&Object.defineProperty(n,"cause",{__proto__:null,value:t,writable:!0,enumerable:!1,configurable:!0}),n}if(re)throw j&&!re.request&&(re.request=j),re;if(P)throw P;if(t instanceof W)throw j&&!t.request&&(t.request=j),t;if(t&&t.name===`TypeError`&&/Load failed|fetch/i.test(t.message)){let n=new W(`Network Error`,W.ERR_NETWORK,e,j,t&&t.response);throw Object.defineProperty(n,"cause",{__proto__:null,value:t.cause||t,writable:!0,enumerable:!1,configurable:!0}),n}throw W.from(t,t&&t.code,e,j,t&&t.response)}}},vg=new Map,yg=new WeakSet,bg=e=>{let t=_g(e);return t&&yg.add(t),t},xg=e=>yg.has(e),Sg=e=>{let t=Object.create(null),n=e&&U.hasOwnProp(e,`env`)&&e.env;[`fetch`,`Request`,`Response`,`Blob`].forEach(e=>{n&&U.hasOwnProp(n,e)&&(t[e]=n[e])});let{fetch:r,Request:i,Response:a,Blob:o}=t,s=[i,a,r,o],c=s.length,l,u,d=vg;for(;c--;)l=s[c],(u=d.get(l))===void 0&&d.set(l,u=c?new Map:bg(t)),d=u;return u};Sg();var Cg={http:null,xhr:dh,fetch:{get:Sg}};U.forEach(Cg,(e,t)=>{if(e){try{Object.defineProperty(e,"name",{__proto__:null,value:t})}catch{}Object.defineProperty(e,"adapterName",{__proto__:null,value:t})}});var wg=e=>`- ${e}`,Tg=e=>U.isFunction(e)||e===null||e===!1,Eg={getAdapter:function(e,t){e=U.isArray(e)?e:[e];let{length:n}=e,r,i,a={};for(let o=0;o<n;o++){r=e[o];let n;if(i=r,!Tg(r)&&(i=Cg[(n=String(r)).toLowerCase()])===void 0)throw new W(`Unknown adapter '${n}'`);if(i&&(U.isFunction(i)||(i=i.get(t))))break;a[n||`#`+o]=i}if(!i){let e=Object.entries(a).map(([e,t])=>`adapter ${e} `+(t===!1?`is not supported by the environment`:`is not available in the build`));throw new W(`There is no suitable adapter to dispatch the request `+(n?e.length>1?`since :
`+e.map(wg).join(`
`):` `+wg(e[0]):`as no adapter specified`),W.ERR_NOT_SUPPORT)}return i},isBuiltinAdapter:function(e){return!!e&&(e===Cg.xhr||e===Cg.http||xg(e))},adapters:Cg};function e_(e,t){let n=U.getSafeProp(e,`url`);if(n!=null||U.getSafeProp(e,`baseURL`))return;let r=t(),i=Eg.adapters.http;if(!(i&&r===i&&U.getSafeProp(e,`socketPath`))&&Eg.isBuiltinAdapter(r))throw new W(`Invalid URL: url cannot be ${n===null?`null`:`undefined`} when baseURL is not set`,W.ERR_INVALID_URL,e)}function t_(e){if(e.cancelToken&&e.cancelToken.throwIfRequested(),e.signal&&e.signal.aborted)throw new om(null,e)}function n_(e,t){return Math.max(0,Math.round(e()-t))}function r_(e){let t=U.toSafeFlatObject(e);t_(t),t.headers=ff.from(U.getSafeProp(t,`headers`)),t.data=im.call(t,t.transformRequest),[`post`,`put`,`patch`].indexOf(t.method)!==-1&&t.headers.setContentType(`application/x-www-form-urlencoded`,!1);let n=Eg.getAdapter(t.adapter||rm.adapter,t);e_(t,()=>n);let r=typeof performance<`u`&&U.isFunction(performance.now)?()=>performance.now():Date.now,i=r();return n(t).then(function(e){t_(t),e.duration=n_(r,i),t.response=e;try{e.data=im.call(t,t.transformResponse,e)}finally{delete t.response}return e.headers=ff.from(e.headers),e},function(e){if(!am(e)&&(t_(t),e&&e.response)){e.response.duration=n_(r,i),t.response=e.response;try{e.response.data=im.call(t,t.transformResponse,e.response)}finally{delete t.response}e.response.headers=ff.from(e.response.headers)}return Promise.reject(e)})}var i_={};[`object`,`boolean`,`number`,`function`,`string`,`symbol`].forEach((e,t)=>{i_[e]=function(n){return typeof n===e||`a`+(t<1?`n `:` `)+e}});var a_={};i_.transitional=function(e,t,n){function r(e,t){return`[Axios v`+sg+`] Transitional option '`+e+`'`+t+(n?`. `+n:``)}return(n,i,a)=>{if(e===!1)throw new W(r(i,` has been removed`+(t?` in `+t:``)),W.ERR_DEPRECATED);return t&&!a_[i]&&(a_[i]=!0,console.warn(r(i,` has been deprecated since v`+t+` and will be removed in the near future`))),!e||e(n,i,a)}},i_.spelling=function(e){return(t,n)=>(console.warn(`${n} is likely a misspelling of ${e}`),!0)};var o_={assertOptions:function(e,t,n){if(typeof e!=`object`||!e)throw new W(`options must be an object`,W.ERR_BAD_OPTION_VALUE);let r=Object.keys(e),i=r.length;for(;i-->0;){let a=r[i],o=Object.prototype.hasOwnProperty.call(t,a)?t[a]:void 0;if(o){let t=e[a],n=t===void 0||o(t,a,e);if(n!==!0)throw new W(`option `+a+` must be `+n,W.ERR_BAD_OPTION_VALUE)}else if(n!==!0)throw new W(`Unknown option `+a,W.ERR_BAD_OPTION)}},validators:i_},s_=o_.validators,c_=e=>{if(e==null||U.isPlainObject(e)||e instanceof ff)return!0;try{return U.isObject(e)&&U.getSafeProp(e,Symbol.toStringTag)===`AxiosHeaders`&&[`toJSON`,`set`,`get`,`has`,`delete`,`clear`,`normalize`,`concat`,`toString`,Symbol.iterator].every(t=>U.isFunction(U.getSafeProp(e,t)))}catch{return!1}},l_=class{constructor(e){this.defaults=e||{},this.interceptors={request:new up,response:new up}}async request(e,t){try{return await this._request(e,t)}catch(e){if(e instanceof Error)try{let t={};Error.captureStackTrace?Error.captureStackTrace(t):t=Error();let n=t.stack,r=``;if(typeof n==`string`){let e=n.indexOf(`
`);r=e===-1?``:n.slice(e+1)}if(!e.stack)e.stack=r;else if(r){let t=r.indexOf(`
`),n=t===-1?-1:r.indexOf(`
`,t+1),i=n===-1?r:r.slice(n+1),a=String(e.stack),o=bf(e,a),s=o===-1?a:a.slice(0,o),c=o===-1?``:a.slice(o);s.endsWith(i)||(e.stack=s+`
`+r+c)}}catch{}throw e}}_request(e,t){typeof e==`string`?(t||={},t.url=e):t=e||{},t=oh(this.defaults,t);let{transitional:n,paramsSerializer:r,headers:i}=t;n!==void 0&&o_.assertOptions(n,{silentJSONParsing:s_.transitional(s_.boolean),forcedJSONParsing:s_.transitional(s_.boolean),clarifyTimeoutError:s_.transitional(s_.boolean),legacyInterceptorReqResOrdering:s_.transitional(s_.boolean),advertiseZstdAcceptEncoding:s_.transitional(s_.boolean),validateStatusUndefinedResolves:s_.transitional(s_.boolean),encodeBasicAuthUsername:s_.transitional(s_.boolean)},!1),r!=null&&(U.isFunction(r)?t.paramsSerializer={serialize:r}:o_.assertOptions(r,{encode:s_.function,serialize:s_.function},!0)),t.allowAbsoluteUrls!==void 0||(U.hasOwnProp(this.defaults,`allowAbsoluteUrls`)&&this.defaults.allowAbsoluteUrls!==void 0?t.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:t.allowAbsoluteUrls=!0),o_.assertOptions(t,{baseUrl:s_.spelling(`baseURL`),withXsrfToken:s_.spelling(`withXSRFToken`)},!0),t.method=(U.getSafeProp(t,`method`)||U.getSafeProp(this.defaults,`method`)||`get`).toLowerCase();let a=U.getSafeProp(i,`common`),o=U.getSafeProp(i,t.method),s=i&&U.merge(c_(a)?a:void 0,c_(o)?o:void 0);i&&U.forEach(em.concat(`common`),e=>{c_(U.getSafeProp(i,e))&&delete i[e]}),t.headers=ff.concat(s,i);let c=[],l=!0;this.interceptors.request.forEach(function(e){if(typeof e.runWhen==`function`&&e.runWhen(t)===!1)return;l&&=e.synchronous;let n=t.transitional||dp;n&&n.legacyInterceptorReqResOrdering?c.unshift(e.fulfilled,e.rejected):c.push(e.fulfilled,e.rejected)});let u=[];this.interceptors.response.forEach(function(e){u.push(e.fulfilled,e.rejected)});let d,f=0,p;if(!l){let e=[r_.bind(this),void 0];for(e.unshift(...c),e.push(...u),p=e.length,d=Promise.resolve(t);f<p;)d=d.then(e[f++],e[f++]);return d}p=c.length;let m=t;for(;f<p;){let e=c[f++],t=c[f++];try{m=e?e(m):m}catch(e){if(!t){d=Promise.reject(e);break}try{let n=t.call(this,e);U.isThenable(n)&&(d=Promise.resolve(n).then(()=>r_.call(this,m)))}catch(e){d=Promise.reject(e)}break}}if(!d)try{d=r_.call(this,m)}catch(e){d=Promise.reject(e)}for(f=0,p=u.length;f<p;)d=d.then(u[f++],u[f++]);return d}getUri(e){return e=oh(this.defaults,e),e_(e,()=>Eg.getAdapter(e.adapter||rm.adapter,e)),ip(Sm(e.baseURL,e.url,e.allowAbsoluteUrls,e),e.params,e.paramsSerializer)}};U.forEach([`delete`,`get`,`head`,`options`],function(e){l_.prototype[e]=async function(t,n){return this.request(oh(n||{},{method:e,url:t,data:n&&U.hasOwnProp(n,`data`)?n.data:void 0}))}}),U.forEach([`post`,`put`,`patch`,`query`],function(e){function t(t){return async function(n,r,i){return this.request(oh(i||{},{method:e,headers:t?{"Content-Type":`multipart/form-data`}:{},url:n,data:r}))}}l_.prototype[e]=t(),e!==`query`&&(l_.prototype[e+`Form`]=t(!0))});var u_=class e{constructor(e){if(typeof e!=`function`)throw TypeError(`executor must be a function.`);let t;this.promise=new Promise(function(e){t=e});let n=this;this.promise.then(e=>{if(!n._listeners)return;let t=n._listeners.length;for(;t-->0;)n._listeners[t](e);n._listeners=null}),this.promise.then=e=>{let t,r=new Promise(e=>{n.subscribe(e),t=e}).then(e);return r.cancel=function(){n.unsubscribe(t)},r},e(function(e,r,i){n.reason||(n.reason=new om(e,r,i),t(n.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(e){this.reason?e(this.reason):this._listeners?this._listeners.push(e):this._listeners=[e]}unsubscribe(e){if(!this._listeners)return;let t=this._listeners.indexOf(e);t!==-1&&this._listeners.splice(t,1)}toAbortSignal(){let e=new AbortController,t=t=>{e.abort(t)};return this.subscribe(t),e.signal.unsubscribe=()=>this.unsubscribe(t),e.signal}static source(){let t;return{token:new e(function(e){t=e}),cancel:t}}},d_={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,ContentTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,UnprocessableContent:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511,WebServerReturnsAnUnknownError:520,WebServerIsDown:521,ConnectionTimedOut:522,OriginIsUnreachable:523,TimeoutOccurred:524,SslHandshakeFailed:525,InvalidSslCertificate:526};Object.entries(d_).forEach(([e,t])=>{d_[t]===void 0&&(d_[t]=e)});function f_(e){let t=new l_(e),n=Ec(l_.prototype.request,t);return U.extend(n,l_.prototype,t,{allOwnKeys:!0}),U.extend(n,t,null,{allOwnKeys:!0}),n.create=function(t){return f_(oh(e,t))},n}var p_=f_(rm);p_.Axios=l_,p_.CanceledError=om,p_.CancelToken=u_,p_.isCancel=am,p_.VERSION=sg,p_.toFormData=Ef,p_.AxiosError=W,p_.Cancel=p_.CanceledError,p_.all=function(e){return Promise.all(e)},p_.spread=function(e){return function(t){return e.apply(null,t)}},p_.isAxiosError=function(e){return U.isObject(e)&&e.isAxiosError===!0},p_.mergeConfig=oh,p_.AxiosHeaders=ff,p_.formToJSON=e=>Ep(U.isHTMLForm(e)?new FormData(e):e),p_.getAdapter=Eg.getAdapter,p_.HttpStatusCode=d_,p_.default=p_;var m_={appName:`ShopSavy Retail OS`,apiBaseUrl:`http://localhost:9001`},h_=p_.create({baseURL:m_.apiBaseUrl,withCredentials:!0,headers:{"Content-Type":`application/json`}}),g_=!1,__=null;async function v_(){try{return await p_.post(`${m_.apiBaseUrl}/shop/auth/refresh`,{},{withCredentials:!0}),!0}catch{return!1}}h_.interceptors.response.use(e=>e,async e=>{let t=e.config;return e.response?.status===401&&t&&!t._retry&&!t.url?.includes(`/shop/auth/login`)&&!t.url?.includes(`/shop/auth/refresh`)&&(t._retry=!0,g_||(g_=!0,__=v_().finally(()=>{g_=!1})),await __)?h_(t):Promise.reject(e)});function y_(){return function(e,t){return ss(e,go,t)}({queryKey:[`auth`,`me`],queryFn:async()=>{let{data:e}=await h_.get(`/shop/auth/session`);return e},retry:!1})}function b_(){let e=bi();return cs({mutationFn:async e=>{let{data:t}=await h_.post(`/shop/auth/login`,e);return t},onSuccess:()=>{e.invalidateQueries({queryKey:[`auth`,`me`]}),e.invalidateQueries({queryKey:[`store`]})}})}function x_(){let e=bi();return cs({mutationFn:async e=>{let{data:t}=await h_.post(`/shop/auth/logout`,e??{});return t},onSuccess:()=>{e.clear()}})}function S_(){let e=bi();return cs({mutationFn:async e=>{let{data:t}=await h_.post(`/api/auth/staff-login`,e);return t},onSuccess:()=>{e.invalidateQueries({queryKey:[`auth`,`me`]}),e.invalidateQueries({queryKey:[`store`]})}})}var K={navbar:`_navbar_oxesn_5`,navLeft:`_navLeft_oxesn_31`,logoLink:`_logoLink_oxesn_43`,logoBadge:`_logoBadge_oxesn_57`,logoText:`_logoText_oxesn_79`,appName:`_appName_oxesn_89`,appSub:`_appSub_oxesn_105`,storeSelectorWrapper:`_storeSelectorWrapper_oxesn_121`,storeButton:`_storeButton_oxesn_129`,storeIndicator:`_storeIndicator_oxesn_169`,storeName:`_storeName_oxesn_179`,arrowIcon:`_arrowIcon_oxesn_193`,dropdownMenu:`_dropdownMenu_oxesn_203`,dropdownHeader:`_dropdownHeader_oxesn_229`,dropdownItem:`_dropdownItem_oxesn_247`,activeItem:`_activeItem_oxesn_283`,itemTitle:`_itemTitle_oxesn_295`,itemBadge:`_itemBadge_oxesn_305`,navCenter:`_navCenter_oxesn_321`,globalSearchBtn:`_globalSearchBtn_oxesn_333`,searchPlaceholder:`_searchPlaceholder_oxesn_371`,kbdKey:`_kbdKey_oxesn_391`,navRight:`_navRight_oxesn_411`,posQuickBtn:`_posQuickBtn_oxesn_423`,posActive:`_posActive_oxesn_463`,iconBtn:`_iconBtn_oxesn_471`,alertWrapper:`_alertWrapper_oxesn_509`,alertBadge:`_alertBadge_oxesn_517`,alertsDropdown:`_alertsDropdown_oxesn_551`,alertsHeader:`_alertsHeader_oxesn_575`,linkSmall:`_linkSmall_oxesn_597`,alertsList:`_alertsList_oxesn_611`,alertItem:`_alertItem_oxesn_623`,alertDot:`_alertDot_oxesn_649`,alertInfo:`_alertInfo_oxesn_657`,alertProdName:`_alertProdName_oxesn_665`,alertProdStock:`_alertProdStock_oxesn_677`,restockBtn:`_restockBtn_oxesn_687`,emptyAlert:`_emptyAlert_oxesn_709`,roleWrapper:`_roleWrapper_oxesn_723`,userProfileBtn:`_userProfileBtn_oxesn_731`,userAvatar:`_userAvatar_oxesn_765`,userMeta:`_userMeta_oxesn_773`,userName:`_userName_oxesn_785`,userRoleBadge:`_userRoleBadge_oxesn_799`,roleDropdown:`_roleDropdown_oxesn_813`,roleItem:`_roleItem_oxesn_839`,activeRoleItem:`_activeRoleItem_oxesn_875`,roleAvatar:`_roleAvatar_oxesn_883`,roleItemMeta:`_roleItemMeta_oxesn_891`,roleItemName:`_roleItemName_oxesn_901`,roleItemTag:`_roleItemTag_oxesn_913`,roleFooter:`_roleFooter_oxesn_925`,staffLink:`_staffLink_oxesn_939`,roleHeader:`_roleHeader_oxesn_1089`,itemSub:`_itemSub_oxesn_1139`,activeStoreItem:`_activeStoreItem_oxesn_1173`};function C_(){let e=yc(),t=bc(),{data:n}=y_(),r=x_(),i=n?.user,[a,o]=y.useState(null),[s,c]=y.useState(!1),[l,u]=y.useState(!1),[d,f]=y.useState(!1),[p,m]=y.useState(!1),[h,g]=y.useState(!1),[_,v]=y.useState(`light`);y.useEffect(()=>{let t=localStorage.getItem(`shopsavy_theme`)||`light`;v(t),document.documentElement.setAttribute(`data-theme`,t);let n=z();o(n.getState());let r=n.subscribe(e=>{o({...e})}),i=e=>{e.target.closest(`.${K.storeSelectorWrapper}`)||m(!1),e.target.closest(`.${K.alertWrapper}`)||g(!1),e.target.closest(`.${K.roleWrapper}`)||f(!1)},a=t=>{t.key===`Escape`&&(m(!1),g(!1),f(!1),c(!1),u(!1)),(t.ctrlKey&&t.key===`k`||t.key===`/`&&document.activeElement.tagName!==`INPUT`&&document.activeElement.tagName!==`TEXTAREA`)&&(t.preventDefault(),c(!0)),t.key===`F2`&&(t.preventDefault(),e.push(`/pos`))};return document.addEventListener(`click`,i),window.addEventListener(`keydown`,a),()=>{r(),document.removeEventListener(`click`,i),window.removeEventListener(`keydown`,a)}},[e]);let b=()=>{let e=_===`light`?`dark`:`light`;v(e),localStorage.setItem(`shopsavy_theme`,e),document.documentElement.setAttribute(`data-theme`,e)};if(!a)return null;let x=z().getCurrentStaff(),S=a.settings;S.stores?.find(e=>e.id===S.activeStoreId)||S.stores?.[0];let C=a.products.filter(e=>e.stock<=(e.minStock||10));return L.jsxs(L.Fragment,{children:[L.jsxs(`header`,{className:K.navbar,children:[L.jsx(`div`,{className:K.navLeft,children:L.jsxs(R,{href:`/`,className:K.logoLink,children:[L.jsx(`div`,{className:K.logoBadge,children:L.jsxs(`svg`,{viewBox:`0 0 64 64`,width:`22`,height:`22`,children:[L.jsx(`path`,{d:`M26 21 C26 15, 38 15, 38 21`,fill:`none`,stroke:`#FFFFFF`,strokeWidth:`4.5`,strokeLinecap:`round`}),L.jsx(`path`,{d:`M19 23 L45 23 L42 49 C41.8 51, 40 52, 38 52 L26 52 C24 52, 22.2 51, 22 49 Z`,fill:`#FFFFFF`}),L.jsx(`path`,{d:`M34 27 L27 37 L33 37 L30 47 L38 35 L32 35 Z`,fill:`#4F46E5`})]})}),L.jsxs(`div`,{className:K.logoText,children:[L.jsx(`span`,{className:K.appName,children:`ShopSavy`}),L.jsx(`span`,{className:K.appSub,children:`Retail OS`})]})]})}),L.jsx(`div`,{className:K.navCenter,children:L.jsxs(`button`,{className:K.globalSearchBtn,onClick:()=>c(!0),children:[L.jsx(V.Search,{size:16,color:`#64748B`}),L.jsx(`span`,{className:K.searchPlaceholder,children:`Search products, bills, customers, suppliers...`}),L.jsx(`span`,{className:K.kbdKey,children:`Ctrl K`})]})}),L.jsxs(`div`,{className:K.navRight,children:[L.jsxs(R,{href:`/pos`,className:`${K.posQuickBtn} ${t===`/pos`?K.posActive:``}`,children:[L.jsx(V.POS,{size:16}),L.jsx(`span`,{children:`POS (F2)`})]}),L.jsx(`button`,{className:K.iconBtn,onClick:b,title:_===`light`?`Switch to Dark Mode`:`Switch to Light Mode`,"aria-label":`Toggle Theme`,children:_===`light`?L.jsx(V.Moon,{size:18,color:`#475569`}):L.jsx(V.Sun,{size:18,color:`#FBBF24`})}),L.jsx(`button`,{className:K.iconBtn,onClick:()=>u(!0),title:`Scan Barcode / Camera`,children:L.jsx(V.Camera,{size:18,color:`#475569`})}),L.jsxs(`div`,{className:K.alertWrapper,children:[L.jsxs(`button`,{className:K.iconBtn,onClick:()=>{g(!h),f(!1),m(!1)},title:`Stock Alerts`,children:[L.jsx(V.AlertTriangle,{size:18,color:C.length>0?`#F59E0B`:`#64748B`}),C.length>0&&L.jsx(`span`,{className:K.alertBadge,children:C.length})]}),h&&L.jsxs(`div`,{className:K.alertsDropdown,children:[L.jsxs(`div`,{className:K.alertsHeader,children:[L.jsxs(`span`,{children:[`Stock Alerts (`,C.length,`)`]}),L.jsx(R,{href:`/inventory/stock-count`,onClick:()=>g(!1),className:K.linkSmall,children:`Reconcile`})]}),L.jsx(`div`,{className:K.alertsList,children:C.length===0?L.jsx(`div`,{className:K.emptyAlert,children:`All products adequately stocked!`}):C.map(e=>L.jsxs(`div`,{className:K.alertItem,children:[L.jsx(`div`,{className:K.alertDot,children:`🔴`}),L.jsxs(`div`,{className:K.alertInfo,children:[L.jsx(`div`,{className:K.alertProdName,children:e.name}),L.jsxs(`div`,{className:K.alertProdStock,children:[`Only `,L.jsxs(`strong`,{children:[e.stock,` left`]}),` (Min: `,e.minStock,`)`]})]}),L.jsx(R,{href:`/purchasing/orders`,onClick:()=>g(!1),className:K.restockBtn,children:`PO`})]},e.id))})]})]}),L.jsxs(`div`,{className:K.roleWrapper,children:[L.jsxs(`button`,{className:K.userProfileBtn,onClick:()=>{f(!d),m(!1),g(!1)},children:[L.jsx(`span`,{className:`flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white`,children:(i?.name||x?.name||`A`).charAt(0).toUpperCase()}),L.jsxs(`div`,{className:K.userMeta,children:[L.jsx(`span`,{className:K.userName,children:(i?.name||x?.name||`Admin`).split(` `)[0]}),L.jsx(`span`,{className:K.userRoleBadge,children:i?.role||x?.role||`OWNER`})]}),L.jsx(`span`,{className:K.arrowIcon,children:`▾`})]}),d&&L.jsxs(`div`,{className:K.roleDropdown,style:{minWidth:`260px`,maxWidth:`300px`},children:[L.jsx(`div`,{className:K.dropdownHeader,children:`Signed In Account`}),L.jsxs(`div`,{className:K.roleItem,children:[L.jsx(`span`,{className:`flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white shrink-0`,children:(i?.name||x?.name||`A`).charAt(0).toUpperCase()}),L.jsxs(`div`,{className:`${K.roleItemMeta} min-w-0 flex-1`,children:[L.jsx(`span`,{className:`${K.roleItemName} truncate block`,children:i?.name||x?.name||`Admin`}),L.jsx(`span`,{className:`${K.roleItemTag} truncate block`,title:i?.email||i?.role||`OWNER`,children:i?.email||i?.role||`OWNER`})]})]}),L.jsxs(`div`,{className:K.roleFooter,children:[L.jsx(R,{href:`/manage/staff`,onClick:()=>f(!1),className:K.staffLink,children:`Manage Staff & Permissions →`}),L.jsx(`button`,{type:`button`,onClick:async()=>{await r.mutateAsync(),f(!1),e.push(`/login`),e.refresh()},className:`mt-2 w-full rounded-md bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer`,children:`Sign Out`})]})]})]})]})]}),s&&L.jsx(wc,{products:a.products,sales:a.sales,customers:a.customers,suppliers:a.suppliers,onClose:()=>c(!1)}),l&&L.jsx(Tc,{onScan:t=>{e.push(`/pos?scan=${encodeURIComponent(t)}`)},onClose:()=>u(!1)})]})}var w_={OWNER:[`*`],MANAGER:[`/`,`/pos`,`/sales`,`/customers`,`/products`,`/inventory/ledger`,`/inventory/stock-count`,`/inventory/batches`,`/inventory/transfers`,`/purchasing/suppliers`,`/purchasing/orders`,`/finance/expenses`,`/finance/reports`,`/manage/activity`,`/guide`,`/report`],CASHIER:[`/pos`,`/sales`,`/customers`,`/guide`,`/report`],INVENTORY_MANAGER:[`/`,`/products`,`/inventory/ledger`,`/inventory/stock-count`,`/inventory/batches`,`/inventory/transfers`,`/purchasing/suppliers`,`/purchasing/orders`,`/guide`,`/report`],ACCOUNTANT:[`/`,`/sales`,`/customers`,`/purchasing/orders`,`/finance/expenses`,`/finance/reports`,`/guide`,`/report`]},T_={sideMenu:`_sideMenu_17zm4_5`,navScrollArea:`_navScrollArea_17zm4_29`,sectionBlock:`_sectionBlock_17zm4_41`,sectionHeader:`_sectionHeader_17zm4_49`,navList:`_navList_17zm4_65`,navLink:`_navLink_17zm4_83`,activeLink:`_activeLink_17zm4_119`,linkIcon:`_linkIcon_17zm4_131`,linkLabel:`_linkLabel_17zm4_157`,badge:`_badge_17zm4_171`,badgeHotkey:`_badgeHotkey_17zm4_185`,badgeWarning:`_badgeWarning_17zm4_197`,sideFooter:`_sideFooter_17zm4_207`,footerStoreInfo:`_footerStoreInfo_17zm4_219`,footerOnlineDot:`_footerOnlineDot_17zm4_231`,footerText:`_footerText_17zm4_247`,footerStoreTitle:`_footerStoreTitle_17zm4_257`,footerVersion:`_footerVersion_17zm4_277`};function E_(){let e=bc(),{data:t}=y_(),n=t?.user?.role||`OWNER`,[r,i]=y.useState(null);y.useEffect(()=>{let e=z();return i(e.getState()),e.subscribe(e=>i({...e}))},[]);let a=r?.products?.filter(e=>e.stock<=(e.minStock||10))?.length||0,o=[{title:`OVERVIEW`,items:[{href:`/`,label:`Dashboard`,icon:L.jsx(V.Dashboard,{size:18})}]},{title:`SELL`,items:[{href:`/pos`,label:`POS Billing`,icon:L.jsx(V.POS,{size:18}),badge:`F2`,badgeType:`hotkey`},{href:`/sales`,label:`Sales & Invoices`,icon:L.jsx(V.FileText,{size:18})},{href:`/customers`,label:`Customers & Udhar`,icon:L.jsx(V.Users,{size:18})}]},{title:`INVENTORY`,items:[{href:`/products`,label:`Products & Stock`,icon:L.jsx(V.Package,{size:18})},{href:`/inventory/ledger`,label:`Stock Ledger`,icon:L.jsx(V.Layers,{size:18})},{href:`/inventory/stock-count`,label:`Stock Counts`,icon:L.jsx(V.ArrowDownUp,{size:18}),badge:a>0?`${a}`:null,badgeType:`warning`},{href:`/inventory/batches`,label:`Batches & Expiry`,icon:L.jsx(V.Clock,{size:18})},{href:`/inventory/transfers`,label:`Store Transfers`,icon:L.jsx(V.Truck,{size:18})}]},{title:`PURCHASING`,items:[{href:`/purchasing/suppliers`,label:`Suppliers`,icon:L.jsx(V.Store,{size:18})},{href:`/purchasing/orders`,label:`Purchase Orders`,icon:L.jsx(V.ShoppingCart,{size:18})}]},{title:`FINANCE`,items:[{href:`/finance/expenses`,label:`Expenses`,icon:L.jsx(V.DollarSign,{size:18})},{href:`/finance/reports`,label:`Business Reports`,icon:L.jsx(V.TrendingUp,{size:18})}]},{title:`MANAGE`,items:[{href:`/manage/staff`,label:`Staff & Permissions`,icon:L.jsx(V.ShieldCheck,{size:18})},{href:`/manage/activity`,label:`Activity Audit Log`,icon:L.jsx(V.Clock,{size:18})},{href:`/manage/settings`,label:`Settings`,icon:L.jsx(V.Settings,{size:18})}]},{title:`SUPPORT`,items:[{href:`/guide`,label:`Guide & Shortcuts`,icon:L.jsx(V.Sparkles,{size:18})},{href:`/report`,label:`Help & Support`,icon:L.jsx(V.HelpCircle,{size:18})}]}].map(e=>({...e,items:e.items.filter(e=>function(e,t){let n=w_[e||`OWNER`];return!n||n.includes(`*`)?!0:n.includes(t)}(n,e.href))})).filter(e=>e.items.length>0);return L.jsxs(`aside`,{className:T_.sideMenu,children:[L.jsx(`div`,{className:T_.navScrollArea,children:o.map((t,n)=>L.jsxs(`div`,{className:T_.sectionBlock,children:[L.jsx(`div`,{className:T_.sectionHeader,children:t.title}),L.jsx(`ul`,{className:T_.navList,children:t.items.map(t=>{let n=e===t.href;return L.jsx(`li`,{children:L.jsxs(R,{href:t.href,className:`${T_.navLink} ${n?T_.activeLink:``}`,children:[L.jsx(`span`,{className:T_.linkIcon,children:t.icon}),L.jsx(`span`,{className:T_.linkLabel,children:t.label}),t.badge&&L.jsx(`span`,{className:`${T_.badge} ${t.badgeType===`warning`?T_.badgeWarning:T_.badgeHotkey}`,children:t.badge})]})},t.href)})})]},n))}),L.jsx(`div`,{className:T_.sideFooter,children:L.jsxs(`div`,{className:T_.footerStoreInfo,children:[L.jsx(`div`,{className:T_.footerOnlineDot}),L.jsxs(`div`,{className:T_.footerText,children:[L.jsx(`span`,{className:T_.footerStoreTitle,children:r?.settings?.shopName||`ShopSavy`}),L.jsx(`span`,{className:T_.footerVersion,children:`v2.0 • Local/Cloud Sync`})]})]})})]})}function e1(){let e=bc(),[t,n]=y.useState(!1),r=[{href:`/`,label:`Home`,icon:L.jsx(V.Dashboard,{size:20})},{href:`/products`,label:`Products`,icon:L.jsx(V.Package,{size:20})},{href:`/pos`,label:`POS`,icon:L.jsx(V.POS,{size:24}),isCenter:!0},{href:`/sales`,label:`Sales`,icon:L.jsx(V.FileText,{size:20})}];return L.jsxs(L.Fragment,{children:[L.jsxs(`nav`,{className:`mobile-bottom-nav`,children:[r.map(t=>{let n=e===t.href;return t.isCenter?L.jsxs(R,{href:t.href,className:`center-pos-btn ${n?`active`:``}`,children:[L.jsx(`div`,{className:`center-icon-circle`,children:t.icon}),L.jsx(`span`,{className:`pos-label`,children:t.label})]},t.href):L.jsxs(R,{href:t.href,className:`nav-tab ${n?`active`:``}`,children:[t.icon,L.jsx(`span`,{children:t.label})]},t.href)}),L.jsxs(`button`,{className:`nav-tab ${t?`active`:``}`,onClick:()=>n(!t),children:[L.jsx(V.Menu,{size:20}),L.jsx(`span`,{children:`More`})]})]}),t&&L.jsx(`div`,{className:`drawer-overlay`,onClick:()=>n(!1),children:L.jsxs(`div`,{className:`drawer-sheet`,onClick:e=>e.stopPropagation(),children:[L.jsxs(`div`,{className:`drawer-header`,children:[L.jsx(`span`,{className:`drawer-title`,children:`ShopSavy Menu`}),L.jsx(`button`,{className:`btn-close`,onClick:()=>n(!1),children:L.jsx(V.X,{size:20})})]}),L.jsxs(`div`,{className:`drawer-grid`,children:[L.jsxs(R,{href:`/customers`,onClick:()=>n(!1),className:`drawer-link`,children:[L.jsx(V.Users,{size:20,color:`#EC4899`}),L.jsx(`span`,{children:`Customers & Udhar`})]}),L.jsxs(R,{href:`/purchasing/suppliers`,onClick:()=>n(!1),className:`drawer-link`,children:[L.jsx(V.Store,{size:20,color:`#3B82F6`}),L.jsx(`span`,{children:`Suppliers`})]}),L.jsxs(R,{href:`/purchasing/orders`,onClick:()=>n(!1),className:`drawer-link`,children:[L.jsx(V.ShoppingCart,{size:20,color:`#10B981`}),L.jsx(`span`,{children:`Purchase Orders`})]}),L.jsxs(R,{href:`/inventory/ledger`,onClick:()=>n(!1),className:`drawer-link`,children:[L.jsx(V.Layers,{size:20,color:`#F59E0B`}),L.jsx(`span`,{children:`Stock Ledger`})]}),L.jsxs(R,{href:`/inventory/stock-count`,onClick:()=>n(!1),className:`drawer-link`,children:[L.jsx(V.ArrowDownUp,{size:20,color:`#8B5CF6`}),L.jsx(`span`,{children:`Stock Counts`})]}),L.jsxs(R,{href:`/inventory/batches`,onClick:()=>n(!1),className:`drawer-link`,children:[L.jsx(V.Clock,{size:20,color:`#06B6D4`}),L.jsx(`span`,{children:`Batches & Expiry`})]}),L.jsxs(R,{href:`/finance/expenses`,onClick:()=>n(!1),className:`drawer-link`,children:[L.jsx(V.DollarSign,{size:20,color:`#EF4444`}),L.jsx(`span`,{children:`Expenses`})]}),L.jsxs(R,{href:`/finance/reports`,onClick:()=>n(!1),className:`drawer-link`,children:[L.jsx(V.TrendingUp,{size:20,color:`#10B981`}),L.jsx(`span`,{children:`Reports`})]}),L.jsxs(R,{href:`/manage/settings`,onClick:()=>n(!1),className:`drawer-link`,children:[L.jsx(V.Settings,{size:20,color:`#475569`}),L.jsx(`span`,{children:`Settings`})]}),L.jsxs(R,{href:`/guide`,onClick:()=>n(!1),className:`drawer-link`,children:[L.jsx(V.Sparkles,{size:20,color:`#6366F1`}),L.jsx(`span`,{children:`User Guide`})]})]})]})}),L.jsx(`style`,{jsx:!0,children:`
        .mobile-bottom-nav {
          display: none;
        }

        @media (max-width: 900px) {
          .mobile-bottom-nav {
            display: flex;
            align-items: center;
            justify-content: space-around;
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            height: 62px;
            background: #ffffff;
            border-top: 1px solid #e2e8f0;
            box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
            z-index: 90;
            padding: 0 6px;
          }

          .nav-tab {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 3px;
            background: transparent;
            border: none;
            color: #64748b;
            font-size: 10px;
            font-weight: 600;
            text-decoration: none;
            cursor: pointer;
            padding: 6px 12px;
            border-radius: 8px;
            transition: all 0.15s;
          }

          .nav-tab.active {
            color: #4f46e5;
          }

          .center-pos-btn {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-decoration: none;
            margin-top: -20px;
          }

          .center-icon-circle {
            width: 48px;
            height: 48px;
            border-radius: 24px;
            background: linear-gradient(135deg, #4f46e5 0%, #3730a3 100%);
            color: #ffffff;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 12px rgba(79, 70, 229, 0.4);
            border: 3px solid #ffffff;
          }

          .pos-label {
            font-size: 10px;
            font-weight: 700;
            color: #4f46e5;
            margin-top: 2px;
          }

          .drawer-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(15, 23, 42, 0.6);
            backdrop-filter: blur(4px);
            z-index: 999;
            display: flex;
            align-items: flex-end;
          }

          .drawer-sheet {
            background: #ffffff;
            width: 100%;
            border-top-left-radius: 20px;
            border-top-right-radius: 20px;
            padding: 20px 16px 30px;
            box-shadow: 0 -10px 25px rgba(0, 0, 0, 0.15);
            max-height: 80vh;
            overflow-y: auto;
          }

          .drawer-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 16px;
            padding-bottom: 10px;
            border-bottom: 1px solid #f1f5f9;
          }

          .drawer-title {
            font-size: 16px;
            font-weight: 700;
            color: #0f172a;
          }

          .btn-close {
            background: transparent;
            border: none;
            color: #64748b;
            cursor: pointer;
          }

          .drawer-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }

          .drawer-link {
            display: flex;
            align-items: center;
            gap: 10px;
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            padding: 12px;
            border-radius: 10px;
            text-decoration: none;
            font-size: 13px;
            font-weight: 600;
            color: #1e293b;
          }

          .drawer-link:active {
            background: #e2e8f0;
          }

          :global([data-theme="dark"]) .mobile-bottom-nav {
            background: #111827;
            border-top-color: #1f2937;
          }

          :global([data-theme="dark"]) .nav-tab {
            color: #94a3b8;
          }

          :global([data-theme="dark"]) .nav-tab.active {
            color: #818cf8;
          }

          :global([data-theme="dark"]) .center-icon-circle {
            border-color: #111827;
          }

          :global([data-theme="dark"]) .pos-label {
            color: #818cf8;
          }

          :global([data-theme="dark"]) .drawer-sheet {
            background: #111827;
            border: 1px solid #1f2937;
          }

          :global([data-theme="dark"]) .drawer-header {
            border-bottom-color: #1f2937;
          }

          :global([data-theme="dark"]) .drawer-title {
            color: #f8fafc;
          }

          :global([data-theme="dark"]) .btn-close {
            color: #94a3b8;
          }

          :global([data-theme="dark"]) .drawer-link {
            background: #1e293b;
            border-color: #374151;
            color: #f8fafc;
          }
        }
      `})]})}function t1(){let e=bc(),t=xc(),[n,r]=y.useState(!1),[i,a]=y.useState(0);return y.useEffect(()=>{r(!0),a(30);let e=setTimeout(()=>a(75),100),t=setTimeout(()=>{a(100),setTimeout(()=>{r(!1),a(0)},250)},200);return()=>{clearTimeout(e),clearTimeout(t)}},[e,t]),y.useEffect(()=>{let e=e=>{let t=e.target.closest(`a`);t&&t.href&&t.href.startsWith(window.location.origin)&&!t.target&&!t.download&&t.pathname!==window.location.pathname&&(r(!0),a(40))};return document.addEventListener(`click`,e),()=>document.removeEventListener(`click`,e)},[]),!n&&i===0?null:L.jsxs(`div`,{className:`top-progress-container`,children:[L.jsx(`div`,{className:`top-progress-bar`,style:{width:`${i}%`,opacity:i===100?0:1}}),L.jsx(`div`,{className:`top-progress-glow`,style:{left:`${i}%`}}),L.jsx(`style`,{jsx:!0,children:`
        .top-progress-container {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          z-index: 99999;
          pointer-events: none;
        }

        .top-progress-bar {
          height: 100%;
          background: linear-gradient(90deg, #4f46e5, #7c3aed, #06b6d4, #10b981);
          transition: width 0.2s ease, opacity 0.25s ease 0.1s;
          box-shadow: 0 0 10px rgba(79, 70, 229, 0.7);
        }

        .top-progress-glow {
          position: absolute;
          top: 0;
          width: 80px;
          height: 100%;
          background: rgba(255, 255, 255, 0.8);
          filter: blur(3px);
          transform: translateX(-100%);
        }
      `})]})}function n1(){return L.jsx(y.Suspense,{fallback:null,children:L.jsx(t1,{})})}function r1({label:e=`Loading ShopSavy...`}){return L.jsxs(`div`,{className:`fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-slate-950/30 backdrop-blur-xs`,children:[L.jsxs(`div`,{className:`relative flex h-16 w-16 items-center justify-center`,children:[L.jsx(`div`,{className:`absolute inset-0 rounded-full border-4 border-indigo-200/40 border-t-indigo-600 animate-spin`}),L.jsx(`div`,{className:`flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-white font-bold text-base shadow-lg shadow-indigo-600/30`,children:`S`})]}),L.jsx(`p`,{className:`text-sm font-semibold text-white drop-shadow-sm`,children:e})]})}function i1({children:e}){let t=yc(),{data:n,isLoading:r,isError:i}=y_();return y.useEffect(()=>{r||!i&&n?.success||t.replace(`/login`)},[r,i,n,t]),r?L.jsx(`div`,{className:`min-h-screen flex items-center justify-center bg-slate-950`,children:L.jsx(`div`,{className:`h-10 w-10 rounded-full border-4 border-indigo-500/30 border-t-indigo-400 animate-spin`})}):n?.success?L.jsx(L.Fragment,{children:e}):null}function a1({children:e}){let t=bc(),[n,r]=y.useState(!1);return y.useEffect(()=>{let e=localStorage.getItem(`shopsavy_theme`)||`light`;document.documentElement.setAttribute(`data-theme`,e);let t=z();return r(t.hydrated),t.subscribe(()=>{r(t.hydrated)})},[]),t===`/welcome`||t===`/login`||t===`/signup`||t===`/forgot-password`||t===`/swagger`?L.jsxs(L.Fragment,{children:[L.jsx(n1,{}),e]}):L.jsxs(i1,{children:[L.jsx(n1,{}),L.jsx(C_,{}),L.jsxs(`main`,{className:`app-shell-main`,children:[L.jsx(E_,{}),L.jsx(`div`,{className:`page-container`,children:n?e:L.jsx(r1,{label:`Loading ShopSavy...`})})]}),L.jsx(e1,{})]})}function o1(){let e=un();return L.jsxs(`div`,{className:`flex min-h-[75vh] flex-col items-center justify-center px-4 text-center`,children:[L.jsx(`p`,{className:`text-sm font-semibold uppercase tracking-widest text-indigo-400`,children:`404 Error`}),L.jsx(`h1`,{className:`mt-2 text-3xl font-bold text-white sm:text-4xl`,children:`Page not found`}),L.jsx(`p`,{className:`mt-2 max-w-md text-sm text-slate-400`,children:`Sorry, the page you are looking for does not exist or has been moved.`}),L.jsxs(`div`,{className:`mt-6 flex items-center gap-3`,children:[L.jsx(`button`,{type:`button`,onClick:()=>e(-1),className:`rounded-xl border border-white/15 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-white/10 transition`,children:`Go Back`}),L.jsx(`button`,{type:`button`,onClick:()=>e(`/`),className:`rounded-xl bg-indigo-500 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-400 transition`,children:`Go to Dashboard`})]})]})}function s1({sale:e,settings:t,onClose:n}){let r=y.useRef(null);if(!e)return null;let i=t?.shopName||`ShopSavy SuperMart`,a=t?.address||`Commercial Complex, M.P. Nagar, Bhopal`,o=t?.phone||`+91 98765 43210`,s=t?.gstin||`23AABCU9603R1ZM`,c=t?.currency||`₹`,l=t?.receiptFooter||`Thank you for your visit!`;return L.jsxs(`div`,{className:`receipt-overlay`,onClick:n,children:[L.jsxs(`div`,{className:`receipt-container`,onClick:e=>e.stopPropagation(),children:[L.jsxs(`div`,{className:`receipt-actions no-print`,children:[L.jsxs(`div`,{className:`action-title`,children:[L.jsx(V.Printer,{size:20,color:`#4F46E5`}),L.jsx(`span`,{children:`Sale Receipt Generated`})]}),L.jsxs(`div`,{className:`action-buttons`,children:[L.jsxs(`button`,{className:`btn-print`,onClick:()=>{window.print()},autoFocus:!0,children:[L.jsx(V.Printer,{size:16}),` Print Slip`]}),L.jsxs(`button`,{className:`btn-whatsapp`,onClick:()=>{let t=[`*🧾 ${i} - Invoice ${e.invoiceNumber}*`,`Date: ${new Date(e.date).toLocaleString(`en-IN`)}`,`Customer: ${e.customerName||`Walk-in`}`,`────────────────────────`,...e.items.map(e=>`${e.productName} x ${e.quantity} = ${c}${e.total}`),`────────────────────────`,`Subtotal: ${c}${e.subtotal}`,e.discountTotal>0?`Discount: -${c}${e.discountTotal}`:null,`Tax / GST: ${c}${e.taxTotal}`,`*TOTAL PAID: ${c}${e.grandTotal}* (${e.paymentMethod})`,`────────────────────────`,`${l}`].filter(Boolean),n=encodeURIComponent(t.join(`
`)),r=(e.customerPhone||``).replace(/\D/g,``),a=r?`https://wa.me/91${r}?text=${n}`:`https://wa.me/?text=${n}`;window.open(a,`_blank`)},children:[L.jsx(V.Share2,{size:16}),` WhatsApp`]}),L.jsx(`button`,{className:`btn-close`,onClick:n,children:L.jsx(V.X,{size:18})})]})]}),L.jsxs(`div`,{className:`thermal-slip`,ref:r,children:[L.jsxs(`div`,{className:`slip-header`,children:[L.jsx(`h2`,{className:`shop-title`,children:i}),L.jsx(`p`,{className:`shop-sub`,children:t?.tagline}),L.jsx(`p`,{className:`shop-info`,children:a}),L.jsxs(`p`,{className:`shop-info`,children:[`Phone: `,o]}),L.jsxs(`p`,{className:`shop-info`,children:[L.jsx(`strong`,{children:`GSTIN:`}),` `,s]})]}),L.jsx(`div`,{className:`slip-divider`,children:`================================`}),L.jsxs(`div`,{className:`slip-meta`,children:[L.jsxs(`div`,{children:[L.jsxs(`span`,{children:[L.jsx(`strong`,{children:`Invoice:`}),` #`,e.invoiceNumber]}),L.jsxs(`span`,{style:{float:`right`},children:[L.jsx(`strong`,{children:`Pay:`}),` `,e.paymentMethod]})]}),L.jsxs(`div`,{children:[L.jsxs(`span`,{children:[L.jsx(`strong`,{children:`Date:`}),` `,new Date(e.date).toLocaleDateString(`en-IN`)]}),L.jsxs(`span`,{style:{float:`right`},children:[L.jsx(`strong`,{children:`Time:`}),` `,new Date(e.date).toLocaleTimeString(`en-IN`,{hour:`2-digit`,minute:`2-digit`})]})]}),L.jsxs(`div`,{children:[L.jsxs(`span`,{children:[L.jsx(`strong`,{children:`Customer:`}),` `,e.customerName||`Walk-in`]}),e.customerPhone&&L.jsx(`span`,{style:{float:`right`},children:e.customerPhone})]}),L.jsx(`div`,{children:L.jsxs(`span`,{children:[L.jsx(`strong`,{children:`Cashier:`}),` `,e.cashierName||`Aman`]})})]}),L.jsx(`div`,{className:`slip-divider`,children:`--------------------------------`}),L.jsxs(`table`,{className:`slip-items`,children:[L.jsx(`thead`,{children:L.jsxs(`tr`,{children:[L.jsx(`th`,{style:{textAlign:`left`},children:`ITEM`}),L.jsx(`th`,{style:{textAlign:`center`},children:`QTY`}),L.jsx(`th`,{style:{textAlign:`right`},children:`PRICE`}),L.jsx(`th`,{style:{textAlign:`right`},children:`AMT`})]})}),L.jsx(`tbody`,{children:e.items.map((e,t)=>L.jsxs(`tr`,{children:[L.jsxs(`td`,{className:`item-name`,children:[e.productName,e.discount>0&&L.jsxs(`span`,{className:`item-disc`,children:[` (-₹`,e.discount,`)`]})]}),L.jsx(`td`,{style:{textAlign:`center`},children:e.quantity}),L.jsxs(`td`,{style:{textAlign:`right`},children:[c,e.unitPrice]}),L.jsxs(`td`,{style:{textAlign:`right`},children:[c,e.total]})]},t))})]}),L.jsx(`div`,{className:`slip-divider`,children:`--------------------------------`}),L.jsxs(`div`,{className:`slip-summary`,children:[L.jsxs(`div`,{className:`sum-row`,children:[L.jsx(`span`,{children:`Items Total / Subtotal:`}),L.jsxs(`span`,{children:[c,e.subtotal.toFixed(2)]})]}),e.discountTotal>0&&L.jsxs(`div`,{className:`sum-row text-success`,children:[L.jsx(`span`,{children:`Discount:`}),L.jsxs(`span`,{children:[`-`,c,e.discountTotal.toFixed(2)]})]}),L.jsxs(`div`,{className:`sum-row`,children:[L.jsx(`span`,{children:`GST / Taxes:`}),L.jsxs(`span`,{children:[c,e.taxTotal.toFixed(2)]})]}),L.jsx(`div`,{className:`slip-divider`,children:`================================`}),L.jsxs(`div`,{className:`sum-row grand-total`,children:[L.jsx(`span`,{children:`NET PAYABLE:`}),L.jsxs(`span`,{children:[c,e.grandTotal.toFixed(2)]})]}),L.jsxs(`div`,{className:`sum-row`,children:[L.jsx(`span`,{children:`Payment Mode:`}),L.jsxs(`span`,{children:[e.paymentMethod,` (PAID)`]})]})]}),L.jsx(`div`,{className:`slip-divider`,children:`--------------------------------`}),L.jsxs(`div`,{className:`slip-barcode-area`,children:[L.jsx(`div`,{className:`barcode-mock`,children:`||| | |||| | ||| |||| | || | ||| |||| |`}),L.jsxs(`p`,{className:`barcode-num`,children:[`*`,e.invoiceNumber,`*`]})]}),L.jsxs(`div`,{className:`slip-footer`,children:[L.jsx(`p`,{className:`footer-msg`,children:l}),L.jsx(`p`,{className:`powered-by`,children:`Powered by ShopSavy Retail OS`})]})]})]}),L.jsx(`style`,{jsx:!0,children:`
        .receipt-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 16px;
        }

        .receipt-container {
          background: #ffffff;
          border-radius: 12px;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
          max-height: 90vh;
          overflow-y: auto;
          width: 100%;
          max-width: 440px;
          display: flex;
          flex-direction: column;
        }

        .receipt-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 18px;
          border-bottom: 1px solid #e2e8f0;
          background: #f8fafc;
          border-top-left-radius: 12px;
          border-top-right-radius: 12px;
        }

        .action-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 600;
          color: #1e293b;
          font-size: 14px;
        }

        .action-buttons {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .btn-print {
          display: flex;
          align-items: center;
          gap: 6px;
          background: #4f46e5;
          color: #ffffff;
          border: none;
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.15s;
        }

        .btn-print:hover {
          background: #4338ca;
        }

        .btn-whatsapp {
          display: flex;
          align-items: center;
          gap: 6px;
          background: #10b981;
          color: #ffffff;
          border: none;
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
        }

        .btn-whatsapp:hover {
          background: #059669;
        }

        .btn-close {
          background: transparent;
          border: none;
          color: #64748b;
          cursor: pointer;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 6px;
        }

        .btn-close:hover {
          background: #e2e8f0;
          color: #0f172a;
        }

        /* Dark Theme Overrides */
        :global([data-theme="dark"]) .receipt-actions {
          background: #090d16;
          border-bottom-color: #1f2937;
        }

        :global([data-theme="dark"]) .action-title {
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .btn-close {
          color: #94a3b8;
        }

        :global([data-theme="dark"]) .btn-close:hover {
          background: #1e293b;
          color: #ffffff;
        }

        .thermal-slip {
          padding: 24px 28px;
          font-family: 'Courier New', Courier, monospace;
          color: #111827;
          background: #ffffff;
          font-size: 13px;
          line-height: 1.4;
        }

        .slip-header {
          text-align: center;
        }

        .shop-title {
          font-size: 18px;
          font-weight: 800;
          margin: 0;
          color: #000000;
        }

        .shop-sub {
          font-size: 11px;
          margin: 2px 0 4px;
          color: #4b5563;
        }

        .shop-info {
          font-size: 11px;
          margin: 2px 0;
          color: #374151;
        }

        .slip-divider {
          text-align: center;
          letter-spacing: 1px;
          font-weight: 600;
          margin: 8px 0;
          color: #4b5563;
          user-select: none;
        }

        .slip-meta {
          font-size: 12px;
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .slip-items {
          width: 100%;
          border-collapse: collapse;
          font-size: 12px;
          margin: 6px 0;
        }

        .slip-items th {
          border-bottom: 1px dashed #6b7280;
          padding: 4px 2px;
          font-size: 11px;
          font-weight: bold;
        }

        .slip-items td {
          padding: 4px 2px;
          vertical-align: top;
        }

        .item-name {
          max-width: 140px;
          word-break: break-word;
        }

        .item-disc {
          color: #059669;
          font-size: 10px;
        }

        .slip-summary {
          font-size: 12px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .sum-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .grand-total {
          font-size: 15px;
          font-weight: 800;
          color: #000000;
          margin: 4px 0;
        }

        .slip-barcode-area {
          text-align: center;
          margin-top: 12px;
        }

        .barcode-mock {
          font-size: 18px;
          letter-spacing: 3px;
          font-weight: bold;
        }

        .barcode-num {
          font-size: 10px;
          margin: 2px 0 0;
          color: #4b5563;
        }

        .slip-footer {
          text-align: center;
          margin-top: 14px;
          font-size: 11px;
        }

        .footer-msg {
          margin: 0 0 4px;
          font-style: italic;
        }

        .powered-by {
          font-size: 9px;
          color: #6b7280;
          margin: 0;
          text-transform: uppercase;
        }

        @media print {
          .no-print {
            display: none !important;
          }
          body * {
            visibility: hidden;
          }
          .receipt-overlay {
            position: absolute;
            left: 0;
            top: 0;
            background: transparent;
            padding: 0;
            display: block;
          }
          .receipt-container {
            box-shadow: none;
            max-width: 100%;
            border-radius: 0;
          }
          .thermal-slip, .thermal-slip * {
            visibility: visible;
          }
          .thermal-slip {
            position: absolute;
            left: 0;
            top: 0;
            width: 80mm;
            padding: 4mm;
          }
        }
      `})]})}function c1(){yc();let[e,t]=y.useState(null),[n,r]=y.useState(null),[i,a]=y.useState(`Good day`);if(y.useEffect(()=>{let e=z();t(e.getState());let n=e.subscribe(e=>t({...e})),r=new Date().getHours();return a(r<12?`Good morning`:r<17?`Good afternoon`:`Good evening`),n},[]),!e)return L.jsxs(`div`,{style:{padding:`40px`,textAlign:`center`,color:`#64748b`},children:[L.jsx(V.Sparkles,{size:32}),L.jsx(`p`,{style:{marginTop:`10px`},children:`Loading ShopSavy Dashboard...`})]});z().getCurrentStaff();let o=e.settings?.currency||`₹`,s=e.products||[],c=e.sales||[],l=e.suppliers||[],u=e.customers||[],d=e.expenses||[],f=new Date().toISOString().split(`T`)[0],p=new Date;p.setDate(p.getDate()-1);let m=p.toISOString().split(`T`)[0],h=c.filter(e=>e.date&&new Date(e.date).toISOString().split(`T`)[0]===f),g=h.reduce((e,t)=>e+(t.grandTotal||0),0),_=c.filter(e=>e.date&&new Date(e.date).toISOString().split(`T`)[0]===m).reduce((e,t)=>e+(t.grandTotal||0),0),v=_>0?Math.round((g-_)/_*100):g>0?100:0,b=0;h.forEach(e=>{(e.items||[]).forEach(e=>{b+=(e.costPrice||0)*(e.quantity||1)})});let x=Math.max(0,g-b),S=g>0?Math.round(x/g*100):0,C=h.length,w=C>0?Math.round(g/C):0,T=[];for(let e=6;e>=0;e--){let t=new Date;t.setDate(t.getDate()-e);let n=t.toISOString().split(`T`)[0],r=t.toLocaleDateString(`en-IN`,{weekday:`short`}),i=c.filter(e=>e.date&&new Date(e.date).toISOString().split(`T`)[0]===n),a=i.reduce((e,t)=>e+(t.grandTotal||0),0);T.push({date:n,label:r,revenue:a,orders:i.length,isToday:e===0})}let E=T.reduce((e,t)=>e+t.revenue,0),D=Math.round(E/7),ee=Math.max(500,...T.map(e=>e.revenue)),O=T[0];T.forEach(e=>{e.revenue>O.revenue&&(O=e)});let k=0;for(let e=13;e>=7;e--){let t=new Date;t.setDate(t.getDate()-e);let n=t.toISOString().split(`T`)[0],r=c.filter(e=>e.date&&new Date(e.date).toISOString().split(`T`)[0]===n);k+=r.reduce((e,t)=>e+(t.grandTotal||0),0)}let A=k>0?Math.round((E-k)/k*100):E>0?14:0,te=c.reduce((e,t)=>e+(t.grandTotal||0),0),ne=c.filter(e=>e.paymentMethod===`UPI`).reduce((e,t)=>e+t.grandTotal,0),j=c.filter(e=>e.paymentMethod===`CASH`).reduce((e,t)=>e+t.grandTotal,0),M=te>0?Math.round(ne/te*100):70,N=te>0?Math.round(j/te*100):30,re={};c.forEach(e=>{if(e.date){let t=new Date(e.date).getHours();re[t]=(re[t]||0)+1}});let P=18,ie=0;Object.entries(re).forEach(([e,t])=>{t>ie&&(ie=t,P=Number(e))});let ae=`${P%12||12}:00 ${P>=12?`PM`:`AM`} – ${(P+2)%12||12}:00 ${P+2>=12?`PM`:`AM`}`,F=(e.settings?.dailyTarget||1e3)*7,I=F>0?Math.round(E/F*100):100,oe=s.filter(e=>e.stock<=(e.minStock||10)),se=u.reduce((e,t)=>e+(t.outstandingBalance||0),0),ce=l.reduce((e,t)=>e+(t.outstandingBalance||0),0),le=d.reduce((e,t)=>e+(t.amount||0),0),ue={};c.forEach(e=>{(e.items||[]).forEach(e=>{ue[e.productId]||(ue[e.productId]={name:e.productName,quantity:0,revenue:0}),ue[e.productId].quantity+=e.quantity,ue[e.productId].revenue+=e.total})});let de=Object.values(ue).sort((e,t)=>t.quantity-e.quantity).slice(0,4);return L.jsxs(`div`,{className:`dashboard-wrapper`,children:[L.jsx(`div`,{className:`dash-header`,style:{justifyContent:`flex-end`},children:L.jsxs(`div`,{className:`quick-actions`,children:[L.jsxs(R,{href:`/pos`,className:`btn-primary`,children:[L.jsx(V.POS,{size:16}),` New Sale (POS)`]}),L.jsxs(R,{href:`/products`,className:`btn-secondary`,children:[L.jsx(V.Plus,{size:16}),` Add Product`]}),L.jsxs(R,{href:`/purchasing/orders`,className:`btn-secondary`,children:[L.jsx(V.Truck,{size:16}),` Receive Stock`]}),L.jsxs(R,{href:`/inventory/stock-count`,className:`btn-secondary`,children:[L.jsx(V.ArrowDownUp,{size:16}),` Stock Count`]})]})}),L.jsxs(`div`,{className:`kpi-grid`,children:[L.jsxs(`div`,{className:`retail-card kpi-card`,children:[L.jsxs(`div`,{className:`kpi-header`,children:[L.jsx(`span`,{className:`kpi-title`,children:`Today’s Sales`}),L.jsx(`div`,{className:`kpi-icon icon-indigo`,children:L.jsx(V.DollarSign,{size:18})})]}),L.jsxs(`div`,{className:`kpi-value`,children:[o,g.toLocaleString(`en-IN`)]}),L.jsxs(`div`,{className:`kpi-trend trend-up`,children:[L.jsx(`span`,{children:v>=0?`↑ +${v}%`:`↓ ${v}%`}),` `,`vs yesterday (`,o,_.toLocaleString(`en-IN`),`)`]})]}),L.jsxs(`div`,{className:`retail-card kpi-card`,children:[L.jsxs(`div`,{className:`kpi-header`,children:[L.jsx(`span`,{className:`kpi-title`,children:`Gross Profit (Today)`}),L.jsx(`div`,{className:`kpi-icon icon-emerald`,children:L.jsx(V.TrendingUp,{size:18})})]}),L.jsxs(`div`,{className:`kpi-value`,children:[o,x.toLocaleString(`en-IN`)]}),L.jsxs(`div`,{className:`kpi-trend trend-up`,children:[L.jsxs(`span`,{children:[`↑ `,S,`% margin`]}),` (Sales - Stock Cost)`]})]}),L.jsxs(`div`,{className:`retail-card kpi-card`,children:[L.jsxs(`div`,{className:`kpi-header`,children:[L.jsx(`span`,{className:`kpi-title`,children:`Orders Completed`}),L.jsx(`div`,{className:`kpi-icon icon-blue`,children:L.jsx(V.FileText,{size:18})})]}),L.jsxs(`div`,{className:`kpi-value`,children:[C,` orders today`]}),L.jsxs(`div`,{className:`kpi-trend trend-neutral`,children:[`Avg basket: `,o,w.toLocaleString(`en-IN`)]})]}),L.jsxs(`div`,{className:`retail-card kpi-card`,children:[L.jsxs(`div`,{className:`kpi-header`,children:[L.jsx(`span`,{className:`kpi-title`,children:`Low Stock Restock`}),L.jsx(`div`,{className:`kpi-icon icon-amber`,children:L.jsx(V.AlertTriangle,{size:18})})]}),L.jsxs(`div`,{className:`kpi-value text-warning`,children:[oe.length,` items`]}),L.jsx(`div`,{className:`kpi-trend trend-warn`,children:L.jsx(R,{href:`/inventory/stock-count`,className:`link-restock`,children:`⚠ View Restock Sheet →`})})]})]}),L.jsxs(`div`,{className:`decision-grid`,children:[L.jsxs(`div`,{className:`retail-card sales-overview-card`,children:[L.jsxs(`div`,{className:`card-header-flex`,children:[L.jsxs(`div`,{children:[L.jsxs(`div`,{className:`flex flex-wrap items-center gap-2.5`,children:[L.jsx(`h2`,{className:`card-title`,children:`Weekly Sales`}),L.jsx(`span`,{className:`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${Number(A)>0?`bg-emerald-50 text-emerald-700 border border-emerald-200`:Number(A)<0?`bg-rose-50 text-rose-700 border border-rose-200`:`bg-slate-100 text-slate-600 border border-slate-200`}`,children:Number(A)>0?`↑ +${A}% vs last week`:Number(A)<0?`↓ ${A}% vs last week`:`Same as last week`})]}),L.jsxs(`p`,{className:`card-sub mt-1`,children:[`7-Day Total: `,L.jsxs(`strong`,{children:[o,E.toLocaleString(`en-IN`)]}),` • Daily Avg: `,L.jsxs(`strong`,{children:[o,D.toLocaleString(`en-IN`)]})]})]}),L.jsx(`div`,{className:`legend-pills`,children:L.jsx(`span`,{className:`pill-dot`,children:`● Daily Sales`})})]}),L.jsxs(`div`,{className:`chart-container-box`,children:[L.jsxs(`div`,{className:`chart-grid-lines`,children:[L.jsx(`div`,{className:`grid-line`,children:L.jsxs(`span`,{children:[o,Math.round(ee).toLocaleString(`en-IN`)]})}),L.jsx(`div`,{className:`grid-line`,children:L.jsxs(`span`,{children:[o,Math.round(ee*.66).toLocaleString(`en-IN`)]})}),L.jsx(`div`,{className:`grid-line`,children:L.jsxs(`span`,{children:[o,Math.round(ee*.33).toLocaleString(`en-IN`)]})}),L.jsx(`div`,{className:`grid-line`,children:L.jsx(`span`,{children:`₹0`})})]}),L.jsx(`div`,{className:`chart-bars`,children:T.map(e=>{let t=Math.max(8,Math.round(e.revenue/ee*100)),n=e.revenue===O.revenue&&e.revenue>0;return L.jsxs(`div`,{className:`bar-col`,children:[L.jsxs(`div`,{className:`bar-val-badge`,children:[n&&L.jsx(`span`,{className:`peak-tag`,children:`Peak`}),L.jsxs(`span`,{className:`bar-val-text`,children:[o,e.revenue>=1e3?`${(e.revenue/1e3).toFixed(1)}k`:e.revenue]})]}),L.jsx(`div`,{className:`bar-track`,children:L.jsx(`div`,{className:`bar-fill ${e.isToday?`bar-today`:n?`bar-peak`:``}`,style:{height:`${t}%`},children:L.jsx(`div`,{className:`bar-glow`})})}),L.jsx(`span`,{className:`bar-label ${e.isToday?`label-today`:``}`,children:e.label})]},e.date)})})]}),L.jsxs(`div`,{className:`velocity-insights-grid`,children:[L.jsxs(`div`,{className:`insight-card`,children:[L.jsx(`span`,{className:`insight-icon`,children:`⚡`}),L.jsxs(`div`,{children:[L.jsx(`span`,{className:`insight-lbl`,children:`Peak Footfall Window`}),L.jsx(`strong`,{className:`insight-val`,children:ae})]})]}),L.jsxs(`div`,{className:`insight-card`,children:[L.jsx(`span`,{className:`insight-icon`,children:`📱`}),L.jsxs(`div`,{children:[L.jsx(`span`,{className:`insight-lbl`,children:`Tender Split`}),L.jsxs(`strong`,{className:`insight-val`,children:[M,`% UPI • `,N,`% Cash`]})]})]}),L.jsxs(`div`,{className:`insight-card`,children:[L.jsx(`span`,{className:`insight-icon`,children:`🎯`}),L.jsxs(`div`,{children:[L.jsx(`span`,{className:`insight-lbl`,children:`Target Achievement`}),L.jsxs(`strong`,{className:`insight-val text-success`,children:[I,`% of Goal`]})]})]})]}),L.jsxs(`div`,{className:`finance-cards-grid`,children:[L.jsxs(R,{href:`/customers`,className:`fin-card card-amber`,children:[L.jsxs(`div`,{className:`fin-card-header`,children:[L.jsx(`span`,{className:`fin-card-badge badge-amber`,children:`📒 Customer Udhar`}),L.jsx(`span`,{className:`fin-arrow-icon`,children:`→`})]}),L.jsxs(`div`,{className:`fin-card-body`,children:[L.jsxs(`span`,{className:`fin-card-amount text-amber`,children:[o,se.toLocaleString(`en-IN`)]}),L.jsx(`span`,{className:`fin-card-desc`,children:`Pending market credit to collect`})]}),L.jsx(`div`,{className:`fin-card-footer`,children:L.jsx(`span`,{className:`fin-action-btn btn-action-amber`,children:`View Customer Ledger`})})]}),L.jsxs(R,{href:`/purchasing/suppliers`,className:`fin-card card-rose`,children:[L.jsxs(`div`,{className:`fin-card-header`,children:[L.jsx(`span`,{className:`fin-card-badge badge-rose`,children:`🚚 Supplier Bills`}),L.jsx(`span`,{className:`fin-arrow-icon`,children:`→`})]}),L.jsxs(`div`,{className:`fin-card-body`,children:[L.jsxs(`span`,{className:`fin-card-amount text-rose`,children:[o,ce.toLocaleString(`en-IN`)]}),L.jsx(`span`,{className:`fin-card-desc`,children:`Unpaid vendor invoice dues`})]}),L.jsx(`div`,{className:`fin-card-footer`,children:L.jsx(`span`,{className:`fin-action-btn btn-action-rose`,children:`View Supplier Dues`})})]}),L.jsxs(R,{href:`/finance/expenses`,className:`fin-card card-indigo`,children:[L.jsxs(`div`,{className:`fin-card-header`,children:[L.jsx(`span`,{className:`fin-card-badge badge-indigo`,children:`💼 Shop Overhead`}),L.jsx(`span`,{className:`fin-arrow-icon`,children:`→`})]}),L.jsxs(`div`,{className:`fin-card-body`,children:[L.jsxs(`span`,{className:`fin-card-amount text-indigo`,children:[o,le.toLocaleString(`en-IN`)]}),L.jsx(`span`,{className:`fin-card-desc`,children:`Rent, utility bills & staff payroll`})]}),L.jsx(`div`,{className:`fin-card-footer`,children:L.jsx(`span`,{className:`fin-action-btn btn-action-indigo`,children:`View P&L Breakdown`})})]})]})]}),L.jsxs(`div`,{className:`side-column`,children:[L.jsxs(`div`,{className:`retail-card`,children:[L.jsxs(`div`,{className:`card-header-flex`,children:[L.jsx(`h2`,{className:`card-title`,children:`Top Selling Items`}),L.jsx(R,{href:`/finance/reports`,className:`view-all-link`,children:`Full Report →`})]}),L.jsx(`div`,{className:`top-list`,children:de.length>0?de.map((e,t)=>L.jsxs(`div`,{className:`top-item-row`,children:[L.jsx(`div`,{className:`rank-num`,children:t+1}),L.jsxs(`div`,{className:`top-item-info`,children:[L.jsx(`span`,{className:`top-item-name`,children:e.name}),L.jsxs(`span`,{className:`top-item-sub`,children:[o,e.revenue.toLocaleString(`en-IN`),` revenue`]})]}),L.jsxs(`div`,{className:`top-item-badge`,children:[e.quantity,` sold`]})]},t)):L.jsx(`div`,{style:{padding:`16px`,textAlign:`center`,color:`#94a3b8`,fontSize:`12px`},children:`No product sales yet. Complete a checkout in POS to see top sellers here!`})})]}),L.jsxs(`div`,{className:`retail-card`,children:[L.jsxs(`div`,{className:`card-header-flex`,children:[L.jsx(`h2`,{className:`card-title`,children:`Stock Restock Alerts`}),L.jsx(R,{href:`/purchasing/orders`,className:`view-all-link`,children:`+ Create PO`})]}),L.jsx(`div`,{className:`alert-list`,children:oe.slice(0,4).map(e=>L.jsxs(`div`,{className:`stock-alert-row`,children:[L.jsx(`span`,{className:`stock-dot`,children:e.stock<=3?`🔴`:`🟠`}),L.jsxs(`div`,{className:`alert-prod-info`,children:[L.jsx(`span`,{className:`alert-name`,children:e.name}),L.jsxs(`span`,{className:`alert-reorder`,children:[`Reorder qty: `,e.reorderQuantity||30,` `,e.unit]})]}),L.jsxs(`div`,{className:`alert-stock-badge`,children:[L.jsx(`strong`,{children:e.stock}),` left`]})]},e.id))})]})]})]}),L.jsxs(`div`,{className:`retail-card`,style:{marginTop:`24px`},children:[L.jsxs(`div`,{className:`card-header-flex`,children:[L.jsxs(`div`,{children:[L.jsx(`h2`,{className:`card-title`,children:`Recent Invoices & Transactions`}),L.jsx(`p`,{className:`card-sub`,children:`Live feed of completed store sales`})]}),L.jsx(R,{href:`/sales`,className:`view-all-link`,children:`View All Sales →`})]}),L.jsx(`div`,{className:`table-responsive`,children:L.jsxs(`table`,{className:`retail-table`,children:[L.jsx(`thead`,{children:L.jsxs(`tr`,{children:[L.jsx(`th`,{children:`Invoice`}),L.jsx(`th`,{children:`Date & Time`}),L.jsx(`th`,{children:`Customer`}),L.jsx(`th`,{children:`Items`}),L.jsx(`th`,{children:`Amount`}),L.jsx(`th`,{children:`Payment Mode`}),L.jsx(`th`,{children:`Cashier`}),L.jsx(`th`,{style:{textAlign:`right`},children:`Action`})]})}),L.jsx(`tbody`,{children:c.slice(0,6).map(e=>L.jsxs(`tr`,{children:[L.jsx(`td`,{children:L.jsxs(`strong`,{style:{color:`#4F46E5`},children:[`#`,e.invoiceNumber]})}),L.jsxs(`td`,{children:[new Date(e.date).toLocaleDateString(`en-IN`,{day:`numeric`,month:`short`}),` `,new Date(e.date).toLocaleTimeString(`en-IN`,{hour:`2-digit`,minute:`2-digit`})]}),L.jsx(`td`,{children:e.customerName||`Walk-in`}),L.jsxs(`td`,{children:[e.items?.length||0,` items`]}),L.jsx(`td`,{children:L.jsxs(`strong`,{children:[o,e.grandTotal]})}),L.jsx(`td`,{children:L.jsx(`span`,{className:`badge-pill ${e.paymentMethod===`UPI`?`badge-in-stock`:e.paymentMethod===`CASH`?`badge-paid`:e.paymentMethod===`CREDIT`?`badge-low-stock`:`badge-draft`}`,children:e.paymentMethod})}),L.jsx(`td`,{children:e.cashierName}),L.jsx(`td`,{style:{textAlign:`right`},children:L.jsxs(`button`,{className:`btn-print-sm`,onClick:()=>r(e),title:`Print / View Receipt`,children:[L.jsx(V.Printer,{size:14}),` Receipt`]})})]},e.id))})]})})]}),n&&L.jsx(s1,{sale:n,settings:e.settings,onClose:()=>r(null)})]})}var l1=e=>e.type===`checkbox`,u1=e=>e instanceof Date,d1=e=>e==null,f1=e=>typeof e==`object`,p1=e=>!d1(e)&&!Array.isArray(e)&&f1(e)&&!u1(e),m1=e=>p1(e)&&e.target?l1(e.target)?e.target.checked:e.target.value:e,h1=e=>e.substring(0,e.search(/\.\d+(\.|$)/))||e,g1=(e,t)=>e.has(h1(t)),_1=e=>{let t=e.constructor&&e.constructor.prototype;return p1(t)&&t.hasOwnProperty(`isPrototypeOf`)},v1=typeof window<`u`&&window.HTMLElement!==void 0&&typeof document<`u`;function y1(e){let t,n=Array.isArray(e),r=typeof FileList<`u`&&e instanceof FileList;if(e instanceof Date)t=new Date(e);else if(!(v1&&(e instanceof Blob||r))&&(n||p1(e))){if(t=n?[]:Object.create(Object.getPrototypeOf(e)),!n&&!_1(e))t=e;else for(let n in e)e.hasOwnProperty(n)&&(t[n]=y1(e[n]))}else return e;return t}var b1=e=>/^\w*$/.test(e),x1=e=>e===void 0,S1=e=>Array.isArray(e)?e.filter(Boolean):[],C1=e=>S1(e.replace(/["|']|\]/g,``).split(/\.|\[/)),q=(e,t,n)=>{if(!t||!p1(e))return n;let r=(b1(t)?[t]:C1(t)).reduce((e,t)=>d1(e)?e:e[t],e);return x1(r)||r===e?x1(e[t])?n:e[t]:r},J=e=>typeof e==`boolean`,Y=(e,t,n)=>{let r=-1,i=b1(t)?[t]:C1(t),a=i.length,o=a-1;for(;++r<a;){let t=i[r],a=n;if(r!==o){let n=e[t];a=p1(n)||Array.isArray(n)?n:isNaN(+i[r+1])?{}:[]}if(t===`__proto__`||t===`constructor`||t===`prototype`)return;e[t]=a,e=e[t]}},X={BLUR:`blur`,FOCUS_OUT:`focusout`,CHANGE:`change`},Z={onBlur:`onBlur`,onChange:`onChange`,onSubmit:`onSubmit`,onTouched:`onTouched`,all:`all`},Q={max:`max`,min:`min`,maxLength:`maxLength`,minLength:`minLength`,pattern:`pattern`,required:`required`,validate:`validate`},w1=v.createContext(null);w1.displayName=`HookFormContext`;var T1=(e,t,n,r=!0)=>{let i={defaultValues:t._defaultValues};for(let a in e)Object.defineProperty(i,a,{get:()=>{let i=a;return t._proxyFormState[i]!==Z.all&&(t._proxyFormState[i]=!r||Z.all),n&&(n[i]=!0),e[i]}});return i},E1=typeof window<`u`?v.useLayoutEffect:v.useEffect,e0=e=>typeof e==`string`,t0=(e,t,n,r,i)=>e0(e)?(r&&t.watch.add(e),q(n,e,i)):Array.isArray(e)?e.map(e=>(r&&t.watch.add(e),q(n,e))):(r&&(t.watchAll=!0),n),n0=e=>d1(e)||!f1(e);function r0(e,t,n=new WeakSet){if(n0(e)||n0(t))return e===t;if(u1(e)&&u1(t))return e.getTime()===t.getTime();let r=Object.keys(e),i=Object.keys(t);if(r.length!==i.length)return!1;if(n.has(e)||n.has(t))return!0;n.add(e),n.add(t);for(let a of r){let r=e[a];if(!i.includes(a))return!1;if(a!==`ref`){let e=t[a];if(u1(r)&&u1(e)||p1(r)&&p1(e)||Array.isArray(r)&&Array.isArray(e)?!r0(r,e,n):r!==e)return!1}}return!0}var i0=(e,t,n,r,i)=>t?{...n[e],types:{...n[e]&&n[e].types?n[e].types:{},[r]:i||!0}}:{},a0=e=>Array.isArray(e)?e:[e],o0=()=>{let e=[];return{get observers(){return e},next:t=>{for(let n of e)n.next&&n.next(t)},subscribe:t=>(e.push(t),{unsubscribe:()=>{e=e.filter(e=>e!==t)}}),unsubscribe:()=>{e=[]}}},s0=e=>p1(e)&&!Object.keys(e).length,c0=e=>e.type===`file`,l0=e=>typeof e==`function`,u0=e=>{if(!v1)return!1;let t=e?e.ownerDocument:0;return e instanceof(t&&t.defaultView?t.defaultView.HTMLElement:HTMLElement)},d0=e=>e.type===`select-multiple`,f0=e=>e.type===`radio`,p0=e=>f0(e)||l1(e),m0=e=>u0(e)&&e.isConnected;function h0(e,t){let n=t.slice(0,-1).length,r=0;for(;r<n;)e=x1(e)?r++:e[t[r++]];return e}function g0(e){for(let t in e)if(e.hasOwnProperty(t)&&!x1(e[t]))return!1;return!0}function _0(e,t){let n=Array.isArray(t)?t:b1(t)?[t]:C1(t),r=n.length===1?e:h0(e,n),i=n.length-1,a=n[i];return r&&delete r[a],i!==0&&(p1(r)&&s0(r)||Array.isArray(r)&&g0(r))&&_0(e,n.slice(0,-1)),e}var v0=e=>{for(let t in e)if(l0(e[t]))return!0;return!1};function y0(e,t={}){let n=Array.isArray(e);if(p1(e)||n)for(let n in e)Array.isArray(e[n])||p1(e[n])&&!v0(e[n])?(t[n]=Array.isArray(e[n])?[]:{},y0(e[n],t[n])):d1(e[n])||(t[n]=!0);return t}function b0(e,t,n){let r=Array.isArray(e);if(p1(e)||r)for(let r in e)Array.isArray(e[r])||p1(e[r])&&!v0(e[r])?x1(t)||n0(n[r])?n[r]=Array.isArray(e[r])?y0(e[r],[]):{...y0(e[r])}:b0(e[r],d1(t)?{}:t[r],n[r]):n[r]=!r0(e[r],t[r]);return n}var x0=(e,t)=>b0(e,t,y0(t)),S0={value:!1,isValid:!1},C0={value:!0,isValid:!0},w0=e=>{if(Array.isArray(e)){if(e.length>1){let t=e.filter(e=>e&&e.checked&&!e.disabled).map(e=>e.value);return{value:t,isValid:!!t.length}}return e[0].checked&&!e[0].disabled?e[0].attributes&&!x1(e[0].attributes.value)?x1(e[0].value)||e[0].value===``?C0:{value:e[0].value,isValid:!0}:C0:S0}return S0},T0=(e,{valueAsNumber:t,valueAsDate:n,setValueAs:r})=>x1(e)?e:t?e===``?NaN:e&&+e:n&&e0(e)?new Date(e):r?r(e):e,E0={isValid:!1,value:null},ev=e=>Array.isArray(e)?e.reduce((e,t)=>t&&t.checked&&!t.disabled?{isValid:!0,value:t.value}:e,E0):E0;function tv(e){let t=e.ref;return c0(t)?t.files:f0(t)?ev(e.refs).value:d0(t)?[...t.selectedOptions].map(({value:e})=>e):l1(t)?w0(e.refs).value:T0(x1(t.value)?e.ref.value:t.value,e)}var nv=(e,t,n,r)=>{let i={};for(let n of e){let e=q(t,n);e&&Y(i,n,e._f)}return{criteriaMode:n,names:[...e],fields:i,shouldUseNativeValidation:r}},rv=e=>e instanceof RegExp,iv=e=>x1(e)?e:rv(e)?e.source:p1(e)?rv(e.value)?e.value.source:e.value:e,av=e=>({isOnSubmit:!e||e===Z.onSubmit,isOnBlur:e===Z.onBlur,isOnChange:e===Z.onChange,isOnAll:e===Z.all,isOnTouch:e===Z.onTouched}),ov=`AsyncFunction`,sv=e=>!!e&&!!e.validate&&!!(l0(e.validate)&&e.validate.constructor.name===ov||p1(e.validate)&&Object.values(e.validate).find(e=>e.constructor.name===ov)),cv=e=>e.mount&&(e.required||e.min||e.max||e.maxLength||e.minLength||e.pattern||e.validate),lv=(e,t,n)=>!n&&(t.watchAll||t.watch.has(e)||[...t.watch].some(t=>e.startsWith(t)&&/^\.\w+/.test(e.slice(t.length)))),uv=(e,t,n,r)=>{for(let i of n||Object.keys(e)){let n=q(e,i);if(n){let{_f:e,...a}=n;if(e){if(e.refs&&e.refs[0]&&t(e.refs[0],i)&&!r||e.ref&&t(e.ref,e.name)&&!r)return!0;if(uv(a,t))break}else if(p1(a)&&uv(a,t))break}}};function dv(e,t,n){let r=q(e,n);if(r||b1(n))return{error:r,name:n};let i=n.split(`.`);for(;i.length;){let r=i.join(`.`),a=q(t,r),o=q(e,r);if(a&&!Array.isArray(a)&&n!==r)return{name:n};if(o&&o.type)return{name:r,error:o};if(o&&o.root&&o.root.type)return{name:`${r}.root`,error:o.root};i.pop()}return{name:n}}var fv=(e,t,n,r)=>{n(e);let{name:i,...a}=e;return s0(a)||Object.keys(a).length>=Object.keys(t).length||Object.keys(a).find(e=>t[e]===(!r||Z.all))},pv=(e,t,n)=>!e||!t||e===t||a0(e).some(e=>e&&(n?e===t:e.startsWith(t)||t.startsWith(e))),mv=(e,t,n,r,i)=>i.isOnAll?!1:!n&&i.isOnTouch?!(t||e):(n?r.isOnBlur:i.isOnBlur)?!e:!(n?r.isOnChange:i.isOnChange)||e,hv=(e,t)=>!S1(q(e,t)).length&&_0(e,t),gv=(e,t,n)=>{let r=a0(q(e,n));return Y(r,`root`,t[n]),Y(e,n,r),e},_v=e=>e0(e);function vv(e,t,n=`validate`){if(_v(e)||Array.isArray(e)&&e.every(_v)||J(e)&&!e)return{type:n,message:_v(e)?e:``,ref:t}}var yv=e=>p1(e)&&!rv(e)?e:{value:e,message:``},bv=async(e,t,n,r,i,a)=>{let{ref:o,refs:s,required:c,maxLength:l,minLength:u,min:d,max:f,pattern:p,validate:m,name:h,valueAsNumber:g,mount:_}=e._f,v=q(n,h);if(!_||t.has(h))return{};let y=s?s[0]:o,b=e=>{i&&y.reportValidity&&(y.setCustomValidity(J(e)?``:e||``),y.reportValidity())},x={},S=f0(o),C=l1(o),w=S||C,T=(g||c0(o))&&x1(o.value)&&x1(v)||u0(o)&&o.value===``||v===``||Array.isArray(v)&&!v.length,E=i0.bind(null,h,r,x),D=(e,t,n,r=Q.maxLength,i=Q.minLength)=>{let a=e?t:n;x[h]={type:e?r:i,message:a,ref:o,...E(e?r:i,a)}};if(a?!Array.isArray(v)||!v.length:c&&(!w&&(T||d1(v))||J(v)&&!v||C&&!w0(s).isValid||S&&!ev(s).isValid)){let{value:e,message:t}=_v(c)?{value:!!c,message:c}:yv(c);if(e&&(x[h]={type:Q.required,message:t,ref:y,...E(Q.required,t)},!r))return b(t),x}if(!T&&(!d1(d)||!d1(f))){let e,t,n=yv(f),i=yv(d);if(!d1(v)&&!isNaN(v)){let r=o.valueAsNumber||v&&+v;d1(n.value)||(e=r>n.value),d1(i.value)||(t=r<i.value)}else{let r=o.valueAsDate||new Date(v),a=e=>new Date(new Date().toDateString()+` `+e),s=o.type==`time`,c=o.type==`week`;e0(n.value)&&v&&(e=s?a(v)>a(n.value):c?v>n.value:r>new Date(n.value)),e0(i.value)&&v&&(t=s?a(v)<a(i.value):c?v<i.value:r<new Date(i.value))}if((e||t)&&(D(!!e,n.message,i.message,Q.max,Q.min),!r))return b(x[h].message),x}if((l||u)&&!T&&(e0(v)||a&&Array.isArray(v))){let e=yv(l),t=yv(u),n=!d1(e.value)&&v.length>+e.value,i=!d1(t.value)&&v.length<+t.value;if((n||i)&&(D(n,e.message,t.message),!r))return b(x[h].message),x}if(p&&!T&&e0(v)){let{value:e,message:t}=yv(p);if(rv(e)&&!v.match(e)&&(x[h]={type:Q.pattern,message:t,ref:o,...E(Q.pattern,t)},!r))return b(t),x}if(m){if(l0(m)){let e=vv(await m(v,n),y);if(e&&(x[h]={...e,...E(Q.validate,e.message)},!r))return b(e.message),x}else if(p1(m)){let e={};for(let t in m){if(!s0(e)&&!r)break;let i=vv(await m[t](v,n),y,t);i&&(e={...i,...E(t,i.message)},b(i.message),r&&(x[h]=e))}if(!s0(e)&&(x[h]={ref:y,...e},!r))return x}}return b(!0),x},xv={mode:Z.onSubmit,reValidateMode:Z.onChange,shouldFocusError:!0};function Sv(e={}){let t={...xv,...e},n={submitCount:0,isDirty:!1,isReady:!1,isLoading:l0(t.defaultValues),isValidating:!1,isSubmitted:!1,isSubmitting:!1,isSubmitSuccessful:!1,isValid:!1,touchedFields:{},dirtyFields:{},validatingFields:{},errors:t.errors||{},disabled:t.disabled||!1},r={},i=(p1(t.defaultValues)||p1(t.values))&&y1(t.defaultValues||t.values)||{},a=t.shouldUnregister?{}:y1(i),o={action:!1,mount:!1,watch:!1},s={mount:new Set,disabled:new Set,unMount:new Set,array:new Set,watch:new Set},c,l=0,u={isDirty:!1,dirtyFields:!1,validatingFields:!1,touchedFields:!1,isValidating:!1,isValid:!1,errors:!1},d={...u},f={array:o0(),state:o0()},p=t.criteriaMode===Z.all,m=e=>t=>{clearTimeout(l),l=setTimeout(e,t)},h=async e=>{if(!t.disabled&&(u.isValid||d.isValid||e)){let e=t.resolver?s0((await C()).errors):await T(r,!0);e!==n.isValid&&f.state.next({isValid:e})}},g=(e,r)=>{!t.disabled&&(u.isValidating||u.validatingFields||d.isValidating||d.validatingFields)&&((e||Array.from(s.mount)).forEach(e=>{e&&(r?Y(n.validatingFields,e,r):_0(n.validatingFields,e))}),f.state.next({validatingFields:n.validatingFields,isValidating:!s0(n.validatingFields)}))},_=(e,s=[],c,l,p=!0,m=!0)=>{if(l&&c&&!t.disabled){if(o.action=!0,m&&Array.isArray(q(r,e))){let t=c(q(r,e),l.argA,l.argB);p&&Y(r,e,t)}if(m&&Array.isArray(q(n.errors,e))){let t=c(q(n.errors,e),l.argA,l.argB);p&&Y(n.errors,e,t),hv(n.errors,e)}if((u.touchedFields||d.touchedFields)&&m&&Array.isArray(q(n.touchedFields,e))){let t=c(q(n.touchedFields,e),l.argA,l.argB);p&&Y(n.touchedFields,e,t)}(u.dirtyFields||d.dirtyFields)&&(n.dirtyFields=x0(i,a)),f.state.next({name:e,isDirty:D(e,s),dirtyFields:n.dirtyFields,errors:n.errors,isValid:n.isValid})}else Y(a,e,s)},v=(e,t)=>{Y(n.errors,e,t),f.state.next({errors:n.errors})},y=e=>{n.errors=e,f.state.next({errors:n.errors,isValid:!1})},b=(e,t,n,s)=>{let c=q(r,e);if(c){let r=q(a,e,x1(n)?q(i,e):n);x1(r)||s&&s.defaultChecked||t?Y(a,e,t?r:tv(c._f)):k(e,r),o.mount&&h()}},x=(e,r,a,o,s)=>{let c=!1,l=!1,p={name:e};if(!t.disabled){if(!a||o){(u.isDirty||d.isDirty)&&(l=n.isDirty,n.isDirty=p.isDirty=D(),c=l!==p.isDirty);let t=r0(q(i,e),r);l=!!q(n.dirtyFields,e),t?_0(n.dirtyFields,e):Y(n.dirtyFields,e,!0),p.dirtyFields=n.dirtyFields,c||=(u.dirtyFields||d.dirtyFields)&&l!==!t}if(a){let t=q(n.touchedFields,e);t||(Y(n.touchedFields,e,a),p.touchedFields=n.touchedFields,c||=(u.touchedFields||d.touchedFields)&&t!==a)}c&&s&&f.state.next(p)}return c?p:{}},S=(e,r,i,a)=>{let o=q(n.errors,e),s=(u.isValid||d.isValid)&&J(r)&&n.isValid!==r;if(t.delayError&&i?(c=m(()=>v(e,i)),c(t.delayError)):(clearTimeout(l),c=null,i?Y(n.errors,e,i):_0(n.errors,e)),(i?!r0(o,i):o)||!s0(a)||s){let t={...a,...s&&J(r)?{isValid:r}:{},errors:n.errors,name:e};n={...n,...t},f.state.next(t)}},C=async e=>{g(e,!0);let n=await t.resolver(a,t.context,nv(e||s.mount,r,t.criteriaMode,t.shouldUseNativeValidation));return g(e),n},w=async e=>{let{errors:t}=await C(e);if(e)for(let r of e){let e=q(t,r);e?Y(n.errors,r,e):_0(n.errors,r)}else n.errors=t;return t},T=async(e,r,i={valid:!0})=>{for(let o in e){let c=e[o];if(c){let{_f:e,...l}=c;if(e){let l=s.array.has(e.name),d=c._f&&sv(c._f);d&&u.validatingFields&&g([o],!0);let f=await bv(c,s.disabled,a,p,t.shouldUseNativeValidation&&!r,l);if(d&&u.validatingFields&&g([o]),f[e.name]&&(i.valid=!1,r))break;!r&&(q(f,e.name)?l?gv(n.errors,f,e.name):Y(n.errors,e.name,f[e.name]):_0(n.errors,e.name))}!s0(l)&&await T(l,r,i)}}return i.valid},E=()=>{for(let e of s.unMount){let t=q(r,e);t&&(t._f.refs?t._f.refs.every(e=>!m0(e)):!m0(t._f.ref))&&oe(e)}s.unMount=new Set},D=(e,n)=>!t.disabled&&(e&&n&&Y(a,e,n),!r0(N(),i)),ee=(e,t,n)=>t0(e,s,{...o.mount?a:x1(t)?i:e0(e)?{[e]:t}:t},n,t),O=e=>S1(q(o.mount?a:i,e,t.shouldUnregister?q(i,e,[]):[])),k=(e,t,n={})=>{let i=q(r,e),o=t;if(i){let n=i._f;n&&(!n.disabled&&Y(a,e,T0(t,n)),o=u0(n.ref)&&d1(t)?``:t,d0(n.ref)?[...n.ref.options].forEach(e=>e.selected=o.includes(e.value)):n.refs?l1(n.ref)?n.refs.forEach(e=>{e.defaultChecked&&e.disabled||(e.checked=Array.isArray(o)?!!o.find(t=>t===e.value):o===e.value||!!o)}):n.refs.forEach(e=>e.checked=e.value===o):c0(n.ref)?n.ref.value=``:(n.ref.value=o,n.ref.type||f.state.next({name:e,values:y1(a)})))}(n.shouldDirty||n.shouldTouch)&&x(e,o,n.shouldTouch,n.shouldDirty,!0),n.shouldValidate&&M(e)},A=(e,t,n)=>{for(let i in t){if(!t.hasOwnProperty(i))return;let a=t[i],o=e+`.`+i,c=q(r,o);(s.array.has(e)||p1(a)||c&&!c._f)&&!u1(a)?A(o,a,n):k(o,a,n)}},te=(e,t,c={})=>{let l=q(r,e),p=s.array.has(e),m=y1(t);Y(a,e,m),p?(f.array.next({name:e,values:y1(a)}),(u.isDirty||u.dirtyFields||d.isDirty||d.dirtyFields)&&c.shouldDirty&&f.state.next({name:e,dirtyFields:x0(i,a),isDirty:D(e,m)})):l&&!l._f&&!d1(m)?A(e,m,c):k(e,m,c),lv(e,s)&&f.state.next({...n,name:e}),f.state.next({name:o.mount?e:void 0,values:y1(a)})},ne=async e=>{o.mount=!0;let i=e.target,l=i.name,m=!0,_=q(r,l),v=e=>{m=Number.isNaN(e)||u1(e)&&isNaN(e.getTime())||r0(e,q(a,l,e))},y=av(t.mode),b=av(t.reValidateMode);if(_){let o,w,E=i.type?tv(_._f):m1(e),D=e.type===X.BLUR||e.type===X.FOCUS_OUT,ee=!cv(_._f)&&!t.resolver&&!q(n.errors,l)&&!_._f.deps||mv(D,q(n.touchedFields,l),n.isSubmitted,b,y),O=lv(l,s,D);Y(a,l,E),D?i&&i.readOnly||(_._f.onBlur&&_._f.onBlur(e),c&&c(0)):_._f.onChange&&_._f.onChange(e);let k=x(l,E,D),A=!s0(k)||O;if(!D&&f.state.next({name:l,type:e.type,values:y1(a)}),ee)return(u.isValid||d.isValid)&&(t.mode===`onBlur`?D&&h():D||h()),A&&f.state.next({name:l,...O?{}:k});if(!D&&O&&f.state.next({...n}),t.resolver){let{errors:e}=await C([l]);if(v(E),m){let t=dv(n.errors,r,l),i=dv(e,r,t.name||l);o=i.error,l=i.name,w=s0(e)}}else g([l],!0),o=(await bv(_,s.disabled,a,p,t.shouldUseNativeValidation))[l],g([l]),v(E),m&&(o?w=!1:(u.isValid||d.isValid)&&(w=await T(r,!0)));m&&(_._f.deps&&M(_._f.deps),S(l,w,o,k))}},j=(e,t)=>{if(q(n.errors,t)&&e.focus)return e.focus(),1},M=async(e,i={})=>{let a,o,c=a0(e);if(t.resolver){let t=await w(x1(e)?e:c);a=s0(t),o=e?!c.some(e=>q(t,e)):a}else e?((o=(await Promise.all(c.map(async e=>{let t=q(r,e);return await T(t&&t._f?{[e]:t}:t)}))).every(Boolean))||n.isValid)&&h():o=a=await T(r);return f.state.next({...!e0(e)||(u.isValid||d.isValid)&&a!==n.isValid?{}:{name:e},...t.resolver||!e?{isValid:a}:{},errors:n.errors}),i.shouldFocus&&!o&&uv(r,j,e?c:s.mount),o},N=e=>{let t={...o.mount?a:i};return x1(e)?t:e0(e)?q(t,e):e.map(e=>q(t,e))},re=(e,t)=>({invalid:!!q((t||n).errors,e),isDirty:!!q((t||n).dirtyFields,e),error:q((t||n).errors,e),isValidating:!!q(n.validatingFields,e),isTouched:!!q((t||n).touchedFields,e)}),P=e=>{e&&a0(e).forEach(e=>_0(n.errors,e)),f.state.next({errors:e?n.errors:{}})},ie=(e,t,i)=>{let a=(q(r,e,{_f:{}})._f||{}).ref,{ref:o,message:s,type:c,...l}=q(n.errors,e)||{};Y(n.errors,e,{...l,...t,ref:a}),f.state.next({name:e,errors:n.errors,isValid:!1}),i&&i.shouldFocus&&a&&a.focus&&a.focus()},ae=(e,t)=>l0(e)?f.state.subscribe({next:n=>`values`in n&&e(ee(void 0,t),n)}):ee(e,t,!0),F=e=>f.state.subscribe({next:t=>{pv(e.name,t.name,e.exact)&&fv(t,e.formState||u,ge,e.reRenderRoot)&&e.callback({values:{...a},...n,...t,defaultValues:i})}}).unsubscribe,I=e=>(o.mount=!0,d={...d,...e.formState},F({...e,formState:d})),oe=(e,o={})=>{for(let c of e?a0(e):s.mount)s.mount.delete(c),s.array.delete(c),o.keepValue||(_0(r,c),_0(a,c)),!o.keepError&&_0(n.errors,c),!o.keepDirty&&_0(n.dirtyFields,c),!o.keepTouched&&_0(n.touchedFields,c),!o.keepIsValidating&&_0(n.validatingFields,c),!t.shouldUnregister&&!o.keepDefaultValue&&_0(i,c);f.state.next({values:y1(a)}),f.state.next({...n,...o.keepDirty?{isDirty:D()}:{}}),!o.keepIsValid&&h()},se=({disabled:e,name:t})=>{(J(e)&&o.mount||e||s.disabled.has(t))&&(e?s.disabled.add(t):s.disabled.delete(t))},ce=(e,n={})=>{let a=q(r,e),c=J(n.disabled)||J(t.disabled);return Y(r,e,{...a||{},_f:{...a&&a._f?a._f:{ref:{name:e}},name:e,mount:!0,...n}}),s.mount.add(e),a?se({disabled:J(n.disabled)?n.disabled:t.disabled,name:e}):b(e,!0,n.value),{...c?{disabled:n.disabled||t.disabled}:{},...t.progressive?{required:!!n.required,min:iv(n.min),max:iv(n.max),minLength:iv(n.minLength),maxLength:iv(n.maxLength),pattern:iv(n.pattern)}:{},name:e,onChange:ne,onBlur:ne,ref:c=>{if(c){ce(e,n),a=q(r,e);let t=x1(c.value)&&c.querySelectorAll&&c.querySelectorAll(`input,select,textarea`)[0]||c,o=p0(t),s=a._f.refs||[];if(o?s.find(e=>e===t):t===a._f.ref)return;Y(r,e,{_f:{...a._f,...o?{refs:[...s.filter(m0),t,...Array.isArray(q(i,e))?[{}]:[]],ref:{type:t.type,name:e}}:{ref:t}}}),b(e,!1,void 0,t)}else a=q(r,e,{}),a._f&&(a._f.mount=!1),(t.shouldUnregister||n.shouldUnregister)&&!(g1(s.array,e)&&o.action)&&s.unMount.add(e)}}},le=()=>t.shouldFocusError&&uv(r,j,s.mount),ue=e=>{J(e)&&(f.state.next({disabled:e}),uv(r,(t,n)=>{let i=q(r,n);i&&(t.disabled=i._f.disabled||e,Array.isArray(i._f.refs)&&i._f.refs.forEach(t=>{t.disabled=i._f.disabled||e}))},0,!1))},de=(e,i)=>async o=>{let c;o&&(o.preventDefault&&o.preventDefault(),o.persist&&o.persist());let l=y1(a);if(f.state.next({isSubmitting:!0}),t.resolver){let{errors:e,values:t}=await C();n.errors=e,l=y1(t)}else await T(r);if(s.disabled.size)for(let e of s.disabled)_0(l,e);if(_0(n.errors,`root`),s0(n.errors)){f.state.next({errors:{}});try{await e(l,o)}catch(e){c=e}}else i&&await i({...n.errors},o),le(),setTimeout(le);if(f.state.next({isSubmitted:!0,isSubmitting:!1,isSubmitSuccessful:s0(n.errors)&&!c,submitCount:n.submitCount+1,errors:n.errors}),c)throw c},fe=(e,t={})=>{q(r,e)&&(x1(t.defaultValue)?te(e,y1(q(i,e))):(te(e,t.defaultValue),Y(i,e,y1(t.defaultValue))),t.keepTouched||_0(n.touchedFields,e),t.keepDirty||(_0(n.dirtyFields,e),n.isDirty=t.defaultValue?D(e,y1(q(i,e))):D()),t.keepError||(_0(n.errors,e),u.isValid&&h()),f.state.next({...n}))},pe=(e,c={})=>{let l=e?y1(e):i,d=y1(l),p=s0(e),m=p?i:d;if(c.keepDefaultValues||(i=l),!c.keepValues){if(c.keepDirtyValues){let e=new Set([...s.mount,...Object.keys(x0(i,a))]);for(let t of Array.from(e))q(n.dirtyFields,t)?Y(m,t,q(a,t)):te(t,q(m,t))}else{if(v1&&x1(e))for(let e of s.mount){let t=q(r,e);if(t&&t._f){let e=Array.isArray(t._f.refs)?t._f.refs[0]:t._f.ref;if(u0(e)){let t=e.closest(`form`);if(t){t.reset();break}}}}if(c.keepFieldsRef)for(let e of s.mount)te(e,q(m,e));else r={}}a=t.shouldUnregister?c.keepDefaultValues?y1(i):{}:y1(m),f.array.next({values:{...m}}),f.state.next({values:{...m}})}s={mount:c.keepDirtyValues?s.mount:new Set,unMount:new Set,array:new Set,disabled:new Set,watch:new Set,watchAll:!1,focus:``},o.mount=!u.isValid||!!c.keepIsValid||!!c.keepDirtyValues,o.watch=!!t.shouldUnregister,f.state.next({submitCount:c.keepSubmitCount?n.submitCount:0,isDirty:p?!1:c.keepDirty?n.isDirty:!(!c.keepDefaultValues||r0(e,i)),isSubmitted:c.keepIsSubmitted?n.isSubmitted:!1,dirtyFields:p?{}:c.keepDirtyValues?c.keepDefaultValues&&a?x0(i,a):n.dirtyFields:c.keepDefaultValues&&e?x0(i,e):c.keepDirty?n.dirtyFields:{},touchedFields:c.keepTouched?n.touchedFields:{},errors:c.keepErrors?n.errors:{},isSubmitSuccessful:c.keepIsSubmitSuccessful?n.isSubmitSuccessful:!1,isSubmitting:!1,defaultValues:i})},me=(e,t)=>pe(l0(e)?e(a):e,t),he=(e,t={})=>{let n=q(r,e),i=n&&n._f;if(i){let e=i.refs?i.refs[0]:i.ref;e.focus&&(e.focus(),t.shouldSelect&&l0(e.select)&&e.select())}},ge=e=>{n={...n,...e}},_e={control:{register:ce,unregister:oe,getFieldState:re,handleSubmit:de,setError:ie,_subscribe:F,_runSchema:C,_focusError:le,_getWatch:ee,_getDirty:D,_setValid:h,_setFieldArray:_,_setDisabledField:se,_setErrors:y,_getFieldArray:O,_reset:pe,_resetDefaultValues:()=>l0(t.defaultValues)&&t.defaultValues().then(e=>{me(e,t.resetOptions),f.state.next({isLoading:!1})}),_removeUnmounted:E,_disableForm:ue,_subjects:f,_proxyFormState:u,get _fields(){return r},get _formValues(){return a},get _state(){return o},set _state(e){o=e},get _defaultValues(){return i},get _names(){return s},set _names(e){s=e},get _formState(){return n},get _options(){return t},set _options(e){t={...t,...e}}},subscribe:I,trigger:M,register:ce,handleSubmit:de,watch:ae,setValue:te,getValues:N,reset:me,resetField:fe,clearErrors:P,unregister:oe,setError:ie,setFocus:he,getFieldState:re};return{..._e,formControl:_e}}function Cv(e={}){let t=v.useRef(void 0),n=v.useRef(void 0),[r,i]=v.useState({isDirty:!1,isValidating:!1,isLoading:l0(e.defaultValues),isSubmitted:!1,isSubmitting:!1,isSubmitSuccessful:!1,isValid:!1,submitCount:0,dirtyFields:{},touchedFields:{},validatingFields:{},errors:e.errors||{},disabled:e.disabled||!1,isReady:!1,defaultValues:l0(e.defaultValues)?void 0:e.defaultValues});if(!t.current){if(e.formControl)t.current={...e.formControl,formState:r},e.defaultValues&&!l0(e.defaultValues)&&e.formControl.reset(e.defaultValues,e.resetOptions);else{let{formControl:n,...i}=Sv(e);t.current={...i,formState:r}}}let a=t.current.control;return a._options=e,E1(()=>{let e=a._subscribe({formState:a._proxyFormState,callback:()=>i({...a._formState}),reRenderRoot:!0});return i(e=>({...e,isReady:!0})),a._formState.isReady=!0,e},[a]),v.useEffect(()=>a._disableForm(e.disabled),[a,e.disabled]),v.useEffect(()=>{e.mode&&(a._options.mode=e.mode),e.reValidateMode&&(a._options.reValidateMode=e.reValidateMode)},[a,e.mode,e.reValidateMode]),v.useEffect(()=>{e.errors&&(a._setErrors(e.errors),a._focusError())},[a,e.errors]),v.useEffect(()=>{e.shouldUnregister&&a._subjects.state.next({values:a._getWatch()})},[a,e.shouldUnregister]),v.useEffect(()=>{if(a._proxyFormState.isDirty){let e=a._getDirty();e!==r.isDirty&&a._subjects.state.next({isDirty:e})}},[a,r.isDirty]),v.useEffect(()=>{e.values&&!r0(e.values,n.current)?(a._reset(e.values,{keepFieldsRef:!0,...a._options.resetOptions}),n.current=e.values,i(e=>({...e}))):a._resetDefaultValues()},[a,e.values]),v.useEffect(()=>{a._state.mount||(a._setValid(),a._state.mount=!0),a._state.watch&&(a._state.watch=!1,a._subjects.state.next({...a._formState})),a._removeUnmounted()}),t.current.formState=T1(r,a),t.current}function wv(){return L.jsxs(`div`,{"aria-hidden":`true`,className:`pointer-events-none fixed inset-0 overflow-hidden z-0 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900`,children:[L.jsx(`div`,{className:`absolute inset-0 opacity-20`,style:{backgroundImage:`linear-gradient(to right, rgba(129, 140, 248, 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(129, 140, 248, 0.25) 1px, transparent 1px)`,backgroundSize:`40px 40px`}}),L.jsx(`div`,{className:`animate-pulse-blob absolute -top-32 -left-24 h-[28rem] w-[28rem] rounded-full bg-indigo-600/35 blur-3xl`}),L.jsx(`div`,{className:`animate-pulse-blob absolute top-1/3 -right-28 h-[30rem] w-[30rem] rounded-full bg-violet-600/30 blur-3xl`}),L.jsx(`div`,{className:`animate-pulse-blob absolute -bottom-32 left-1/3 h-[26rem] w-[26rem] rounded-full bg-sky-500/20 blur-3xl`})]})}function Tv(){return L.jsx(`span`,{className:`inline-block h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin`})}function Ev(){let e=yc(),t=xc(),n=t.get(`registered`)===`1`,r=t.get(`redirect`)||`/`,[i,a]=y.useState(`admin`),[o,s]=y.useState(!1),[c,l]=y.useState(!1),u=b_(),d=S_();y.useEffect(()=>{n&&Es.success(`Account & shop registered! Please sign in.`)},[n]);let{register:f,handleSubmit:p,formState:{errors:m}}=Cv({defaultValues:{identifier:``,password:``,staffPhone:``,staffPin:``}});return L.jsxs(`div`,{className:`relative min-h-screen grid grid-cols-1 lg:grid-cols-2`,children:[L.jsx(wv,{}),L.jsxs(`div`,{className:`relative z-10 hidden lg:flex flex-col justify-between p-12 text-white border-r border-white/10 bg-slate-950/35 backdrop-blur-sm`,children:[L.jsx(`div`,{children:L.jsxs(R,{href:`/welcome`,className:`inline-flex items-center gap-3`,children:[L.jsx(`div`,{className:`w-10 h-10 rounded-xl bg-indigo-500 text-white flex items-center justify-center font-bold text-lg shadow-lg shadow-indigo-500/30`,children:`S`}),L.jsxs(`div`,{children:[L.jsx(`div`,{className:`font-bold text-lg leading-tight`,children:`ShopSavy`}),L.jsx(`div`,{className:`text-xs text-indigo-200`,children:`Retail Operating System`})]})]})}),L.jsxs(`div`,{className:`max-w-md space-y-5`,children:[L.jsx(`div`,{className:`inline-flex items-center gap-2 rounded-full bg-indigo-500/20 px-3.5 py-1 text-xs font-medium text-indigo-200 border border-indigo-400/30`,children:`Cloud Retail Platform`}),L.jsx(`h2`,{className:`text-3xl font-bold leading-snug`,children:`Run your entire retail store from one unified command center.`}),L.jsx(`p`,{className:`text-indigo-100/80 text-sm leading-relaxed`,children:`High-speed POS billing, real-time inventory ledgers, Udhar credit tracking, supplier purchase orders, and GST reports—all in one streamlined workspace.`}),L.jsxs(`div`,{className:`grid grid-cols-2 gap-4 pt-2`,children:[L.jsxs(`div`,{className:`rounded-xl bg-white/10 p-4 border border-white/15 backdrop-blur`,children:[L.jsx(`div`,{className:`text-lg font-bold`,children:`Fast POS`}),L.jsx(`div`,{className:`text-xs text-indigo-200`,children:`Billing & Receipts`})]}),L.jsxs(`div`,{className:`rounded-xl bg-white/10 p-4 border border-white/15 backdrop-blur`,children:[L.jsx(`div`,{className:`text-lg font-bold`,children:`Live Stock`}),L.jsx(`div`,{className:`text-xs text-indigo-200`,children:`Multi-Store Sync`})]})]})]}),L.jsxs(`div`,{className:`text-xs text-indigo-200 flex items-center justify-between`,children:[L.jsxs(`span`,{children:[`© `,new Date().getFullYear(),` ShopSavy Retail OS`]}),L.jsx(R,{href:`/welcome`,className:`hover:text-white transition`,children:`View Product Tour →`})]})]}),L.jsx(`div`,{className:`relative z-10 flex items-center justify-center px-6 py-8`,children:L.jsxs(`div`,{className:`w-full max-w-md bg-slate-900/75 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/15 p-7 sm:p-8`,children:[L.jsxs(`div`,{className:`mb-6`,children:[L.jsxs(`div`,{className:`lg:hidden inline-flex items-center gap-2 mb-3`,children:[L.jsx(`div`,{className:`w-8 h-8 rounded-lg bg-indigo-500 text-white flex items-center justify-center font-bold`,children:`S`}),L.jsx(`span`,{className:`font-bold text-white`,children:`ShopSavy Retail OS`})]}),L.jsx(`h1`,{className:`text-2xl font-bold text-white tracking-tight`,children:i===`admin`?`Admin Sign In`:`Staff PIN Sign In`}),L.jsx(`p`,{className:`text-sm text-slate-400 mt-1`,children:i===`admin`?`Sign in with your registered email or phone number`:`Enter your phone number and PIN assigned by the Owner`})]}),L.jsxs(`div`,{className:`mb-5 grid grid-cols-2 rounded-xl bg-slate-950/70 p-1 border border-white/10`,children:[L.jsx(`button`,{type:`button`,onClick:()=>a(`admin`),className:`rounded-lg py-2 text-xs font-semibold transition cursor-pointer ${i===`admin`?`bg-indigo-600 text-white shadow`:`text-slate-400 hover:text-white`}`,children:`Admin (Password)`}),L.jsx(`button`,{type:`button`,onClick:()=>a(`staff`),className:`rounded-lg py-2 text-xs font-semibold transition cursor-pointer ${i===`staff`?`bg-indigo-600 text-white shadow`:`text-slate-400 hover:text-white`}`,children:`Staff (PIN)`})]}),L.jsxs(`form`,{onSubmit:p(async function(t){try{if(i===`staff`){let n=await d.mutateAsync({phone:t.staffPhone,pin:t.staffPin});if(!n?.success){Es.error(n?.error||`Invalid phone or PIN`);return}Es.success(`Signed in as ${n.user?.role||`Staff`}!`),e.push(n.redirectTo||`/`),e.refresh();return}let n=await u.mutateAsync({identifier:t.identifier,password:t.password});if(!n?.success){Es.error(n?.error||`Invalid credentials`);return}Es.success(`Signed in successfully!`),e.push(r),e.refresh()}catch(e){Es.error(e?.response?.data?.error||(i===`staff`?`Invalid phone number or staff PIN.`:`Invalid email/phone or password.`))}}),autoComplete:`off`,className:`space-y-4`,children:[i===`admin`?L.jsxs(L.Fragment,{children:[L.jsxs(`div`,{children:[L.jsx(`label`,{htmlFor:`identifier`,className:`block text-xs font-medium text-slate-300 mb-1.5`,children:`Email or Phone`}),L.jsx(`input`,{id:`identifier`,type:`text`,readOnly:!c,onFocus:()=>l(!0),autoComplete:`one-time-code`,placeholder:`name@company.com or phone number`,...f(`identifier`,{required:i===`admin`&&`Email or phone is required`}),className:`w-full rounded-xl border border-white/15 bg-slate-950/60 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition`}),m.identifier&&L.jsx(`p`,{className:`mt-1 text-xs text-rose-300`,children:m.identifier.message})]}),L.jsxs(`div`,{children:[L.jsxs(`div`,{className:`flex items-center justify-between mb-1.5`,children:[L.jsx(`label`,{htmlFor:`password`,className:`block text-xs font-medium text-slate-300`,children:`Password`}),L.jsx(R,{href:`/forgot-password`,className:`text-xs font-medium text-indigo-300 hover:text-white transition`,children:`Forgot password?`})]}),L.jsxs(`div`,{className:`relative`,children:[L.jsx(`input`,{id:`password`,type:o?`text`:`password`,readOnly:!c,onFocus:()=>l(!0),autoComplete:`one-time-code`,placeholder:`Enter your password`,...f(`password`,{required:i===`admin`&&`Password is required`}),className:`w-full rounded-xl border border-white/15 bg-slate-950/60 px-4 py-2.5 pr-16 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition`}),L.jsx(`button`,{type:`button`,onClick:()=>s(e=>!e),className:`absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-indigo-300 hover:text-white cursor-pointer`,children:o?`Hide`:`Show`})]}),m.password&&L.jsx(`p`,{className:`mt-1 text-xs text-rose-300`,children:m.password.message})]})]}):L.jsxs(L.Fragment,{children:[L.jsxs(`div`,{children:[L.jsx(`label`,{htmlFor:`staffPhone`,className:`block text-xs font-medium text-slate-300 mb-1.5`,children:`Staff Phone Number`}),L.jsx(`input`,{id:`staffPhone`,type:`tel`,readOnly:!c,onFocus:()=>l(!0),autoComplete:`one-time-code`,placeholder:`Enter registered phone number`,...f(`staffPhone`,{required:i===`staff`&&`Phone number is required`}),className:`w-full rounded-xl border border-white/15 bg-slate-950/60 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition`}),m.staffPhone&&L.jsx(`p`,{className:`mt-1 text-xs text-rose-300`,children:m.staffPhone.message})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{htmlFor:`staffPin`,className:`block text-xs font-medium text-slate-300 mb-1.5`,children:`Staff PIN (4-6 digits)`}),L.jsx(`input`,{id:`staffPin`,type:`password`,inputMode:`numeric`,maxLength:6,readOnly:!c,onFocus:()=>l(!0),autoComplete:`one-time-code`,placeholder:`Enter PIN given by Owner`,...f(`staffPin`,{required:i===`staff`&&`PIN is required`,pattern:{value:/^\d{4,6}$/,message:`PIN must be 4 to 6 digits`}}),className:`w-full rounded-xl border border-white/15 bg-slate-950/60 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition`}),m.staffPin&&L.jsx(`p`,{className:`mt-1 text-xs text-rose-300`,children:m.staffPin.message})]})]}),L.jsxs(`button`,{type:`submit`,disabled:u.isPending||d.isPending,className:`w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold py-2.5 text-sm shadow-lg shadow-indigo-600/30 transition cursor-pointer`,children:[(u.isPending||d.isPending)&&L.jsx(Tv,{}),L.jsx(`span`,{children:u.isPending||d.isPending?`Signing in...`:i===`admin`?`Sign In to Dashboard`:`Sign In with Staff PIN`})]})]}),L.jsxs(`div`,{className:`mt-6 pt-5 border-t border-white/10 flex flex-col gap-2 text-center text-sm text-slate-300`,children:[L.jsxs(`div`,{children:[`New store?`,` `,L.jsx(R,{href:`/signup`,className:`font-semibold text-indigo-300 hover:text-white transition`,children:`Register your shop & admin account`})]}),L.jsx(R,{href:`/welcome`,className:`text-xs text-slate-400 hover:text-slate-200 transition`,children:`← Back to Landing Page`})]})]})})]})}function ey(){return L.jsx(y.Suspense,{fallback:L.jsx(`div`,{className:`min-h-screen flex items-center justify-center bg-slate-950`,children:L.jsx(`div`,{className:`h-10 w-10 rounded-full border-4 border-indigo-500/30 border-t-indigo-400 animate-spin`})}),children:L.jsx(Ev,{})})}function ty(){return L.jsx(`span`,{className:`inline-block h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin`})}function ny(){let e=yc(),[t,n]=y.useState(1),[r,i]=y.useState(!1),[a,o]=y.useState(!1),[s,c]=y.useState(!1),l=cs({mutationFn:async e=>{let{data:t}=await h_.post(`/shop/auth/register`,e);return t}}),{register:u,handleSubmit:d,trigger:f,formState:{errors:p}}=Cv({mode:`onTouched`,defaultValues:{name:``,email:``,countryCode:`+91`,phone:``,pin:``,password:``,shopName:``,storeName:``,gstin:``,address:``,invoicePrefix:`INV-`}}),m=`w-full rounded-xl border border-white/15 bg-slate-950/60 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition`,h=`block text-xs font-medium text-slate-300 mb-1.5`,g=`mt-1 text-xs text-rose-300`;return L.jsxs(`div`,{className:`relative min-h-screen flex items-center justify-center px-4 py-8`,children:[L.jsx(wv,{}),L.jsxs(`div`,{className:`relative z-10 w-full max-w-xl`,children:[L.jsxs(`div`,{className:`flex items-center justify-between mb-4`,children:[L.jsxs(R,{href:`/welcome`,className:`inline-flex items-center gap-2.5`,children:[L.jsx(`div`,{className:`w-8 h-8 rounded-xl bg-indigo-500 text-white flex items-center justify-center font-bold shadow-lg shadow-indigo-500/30`,children:`S`}),L.jsx(`span`,{className:`font-bold text-white text-sm sm:text-base`,children:`ShopSavy Retail OS`})]}),L.jsx(R,{href:`/login`,className:`text-xs sm:text-sm font-medium text-indigo-200 hover:text-white transition`,children:`Already have an account? Sign in →`})]}),L.jsxs(`div`,{className:`bg-slate-900/75 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/15 p-6 sm:p-8`,children:[L.jsxs(`div`,{className:`mb-6`,children:[L.jsxs(`div`,{className:`flex items-center justify-between gap-3 mb-3`,children:[L.jsxs(`span`,{className:`inline-block rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 px-2.5 py-0.5 text-[11px] font-semibold`,children:[`Step `,t,` of 2`]}),L.jsxs(`div`,{className:`flex items-center gap-1.5`,children:[L.jsx(`span`,{className:`h-1.5 w-8 rounded-full transition-all ${t>=1?`bg-indigo-500`:`bg-white/15`}`}),L.jsx(`span`,{className:`h-1.5 w-8 rounded-full transition-all ${t===2?`bg-indigo-500`:`bg-white/15`}`})]})]}),L.jsx(`h1`,{className:`text-xl sm:text-2xl font-bold text-white tracking-tight`,children:t===1?`Create Your Admin Account`:`Name Your Store`}),L.jsx(`p`,{className:`text-xs sm:text-sm text-slate-400 mt-1`,children:t===1?`Quickly set up your personal login details.`:`Just your business name to get started—you can customize the rest anytime.`})]}),L.jsx(`form`,{onSubmit:d(async function(t){try{let n=await l.mutateAsync(t);if(!n?.success){let e=Array.isArray(n?.error?.details)&&n.error.details.join(`, `)||n?.message||(typeof n?.error==`string`?n.error:null)||`Registration failed.`;Es.error(e);return}Es.success(`Store registered successfully!`),e.push(`/login?registered=1`)}catch(e){let t=e?.response?.data,n=(Array.isArray(t?.error?.details)?t.error.details.join(`, `):null)||(Array.isArray(t?.message)?t.message.join(`, `):t?.message)||(typeof t?.error==`string`?t.error:null)||e?.message||`Registration failed. Please check your details.`;Es.error(n)}}),autoComplete:`off`,className:`space-y-4`,children:t===1?L.jsxs(L.Fragment,{children:[L.jsxs(`div`,{className:`grid grid-cols-1 sm:grid-cols-2 gap-4`,children:[L.jsxs(`div`,{children:[L.jsx(`label`,{className:h,children:`Full Name *`}),L.jsx(`input`,{type:`text`,placeholder:`Enter full name`,...u(`name`,{required:`Full name is required`,minLength:{value:2,message:`At least 2 characters`}}),className:m}),p.name&&L.jsx(`p`,{className:g,children:p.name.message})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:h,children:`Admin PIN (4-6 digits) *`}),L.jsx(`input`,{type:`password`,inputMode:`numeric`,maxLength:6,readOnly:!s,onFocus:()=>c(!0),autoComplete:`one-time-code`,placeholder:`4-6 digit PIN`,...u(`pin`,{required:`PIN is required`,pattern:{value:/^\d{4,6}$/,message:`PIN must be 4 to 6 digits`}}),className:m}),p.pin&&L.jsx(`p`,{className:g,children:p.pin.message})]})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:h,children:`Phone Number *`}),L.jsxs(`div`,{className:`flex items-center gap-2`,children:[L.jsxs(`select`,{"aria-label":`Country code`,...u(`countryCode`),style:{width:`108px`,flexShrink:0},className:`rounded-xl border border-white/15 bg-slate-950/80 px-2.5 py-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-400`,children:[L.jsx(`option`,{value:`+91`,children:`IN +91`}),L.jsx(`option`,{value:`+1`,children:`US +1`}),L.jsx(`option`,{value:`+44`,children:`UK +44`}),L.jsx(`option`,{value:`+971`,children:`AE +971`}),L.jsx(`option`,{value:`+65`,children:`SG +65`}),L.jsx(`option`,{value:`+61`,children:`AU +61`}),L.jsx(`option`,{value:`+49`,children:`DE +49`})]}),L.jsx(`input`,{type:`tel`,placeholder:`Enter phone number`,...u(`phone`,{required:`Phone number is required`,minLength:{value:8,message:`Enter a valid phone number`}}),className:`${m} flex-1 min-w-0`})]}),p.phone&&L.jsx(`p`,{className:g,children:p.phone.message})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:h,children:`Email Address *`}),L.jsx(`input`,{type:`email`,readOnly:!s,onFocus:()=>c(!0),autoComplete:`one-time-code`,placeholder:`name@company.com`,...u(`email`,{required:`Email is required`,pattern:{value:/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,message:`Please enter a valid email address`}}),className:m}),p.email&&L.jsx(`p`,{className:g,children:p.email.message})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:h,children:`Password (min 6 chars) *`}),L.jsxs(`div`,{className:`relative`,children:[L.jsx(`input`,{type:a?`text`:`password`,readOnly:!s,onFocus:()=>c(!0),autoComplete:`one-time-code`,placeholder:`Create a strong password`,...u(`password`,{required:`Password is required`,minLength:{value:6,message:`Minimum 6 characters`}}),className:`${m} pr-16`}),L.jsx(`button`,{type:`button`,onClick:()=>o(e=>!e),className:`absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-indigo-300 hover:text-white cursor-pointer`,children:a?`Hide`:`Show`})]}),p.password&&L.jsx(`p`,{className:g,children:p.password.message})]}),L.jsx(`button`,{type:`button`,onClick:async function(){await f([`name`,`pin`,`countryCode`,`phone`,`email`,`password`])&&n(2)},className:`w-full rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2.5 text-sm shadow-lg shadow-indigo-600/30 transition cursor-pointer mt-2`,children:`Continue to Store Setup →`})]}):L.jsxs(L.Fragment,{children:[L.jsxs(`div`,{children:[L.jsx(`label`,{className:h,children:`Shop / Business Name *`}),L.jsx(`input`,{type:`text`,placeholder:`Enter business name`,...u(`shopName`,{required:`Shop / Business name is required`,minLength:{value:2,message:`At least 2 characters`}}),className:m}),p.shopName&&L.jsx(`p`,{className:g,children:p.shopName.message})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:h,children:`Primary Branch Name (Optional)`}),L.jsx(`input`,{type:`text`,placeholder:`e.g. Main Branch`,...u(`storeName`),className:m})]}),L.jsx(`div`,{children:L.jsx(`button`,{type:`button`,onClick:()=>i(e=>!e),className:`text-xs font-medium text-indigo-300 hover:text-white transition cursor-pointer`,children:r?`− Hide optional GSTIN, prefix & address`:`+ Add optional GSTIN, invoice prefix & address`})}),r&&L.jsxs(`div`,{className:`space-y-3 pt-1 border-t border-white/10`,children:[L.jsxs(`div`,{className:`grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2`,children:[L.jsxs(`div`,{children:[L.jsx(`label`,{className:h,children:`GSTIN`}),L.jsx(`input`,{type:`text`,placeholder:`Enter GSTIN`,...u(`gstin`),className:m})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:h,children:`Invoice Prefix`}),L.jsx(`input`,{type:`text`,placeholder:`INV-`,...u(`invoicePrefix`),className:m})]})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:h,children:`Shop Address`}),L.jsx(`input`,{type:`text`,placeholder:`Enter store address`,...u(`address`),className:m})]})]}),L.jsxs(`div`,{className:`flex items-center gap-3 pt-2`,children:[L.jsx(`button`,{type:`button`,onClick:()=>n(1),className:`rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-4 py-2.5 text-sm font-medium text-slate-200 transition cursor-pointer`,children:`← Back`}),L.jsxs(`button`,{type:`submit`,disabled:l.isPending,className:`flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold py-2.5 text-sm shadow-lg shadow-indigo-600/30 transition cursor-pointer`,children:[l.isPending&&L.jsx(ty,{}),L.jsx(`span`,{children:l.isPending?`Creating Store...`:`Complete Registration →`})]})]})]})})]})]})]})}function ry(){return L.jsx(`span`,{className:`inline-block h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin`})}function iy(){let e=yc(),[t,n]=y.useState(!1),[r,i]=y.useState(!1),a=cs({mutationFn:async e=>{let{data:t}=await h_.post(`/api/auth/forgot-password`,e);return t}}),{register:o,handleSubmit:s,watch:c,formState:{errors:l}}=Cv({defaultValues:{identifier:``,pin:``,newPassword:``,confirmPassword:``}}),u=`w-full rounded-xl border border-white/15 bg-slate-950/60 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition`,d=`block text-xs font-medium text-slate-300 mb-1.5`,f=`mt-1 text-xs text-rose-300`;return L.jsxs(`div`,{className:`relative min-h-screen flex items-center justify-center px-4 py-8`,children:[L.jsx(wv,{}),L.jsxs(`div`,{className:`relative z-10 w-full max-w-md`,children:[L.jsxs(`div`,{className:`flex items-center justify-between mb-4`,children:[L.jsxs(R,{href:`/welcome`,className:`inline-flex items-center gap-2.5`,children:[L.jsx(`div`,{className:`w-8 h-8 rounded-xl bg-indigo-500 text-white flex items-center justify-center font-bold shadow-lg shadow-indigo-500/30`,children:`S`}),L.jsx(`span`,{className:`font-bold text-white text-sm`,children:`ShopSavy Retail OS`})]}),L.jsx(R,{href:`/login`,className:`text-xs font-medium text-indigo-200 hover:text-white transition`,children:`← Back to Sign In`})]}),L.jsxs(`div`,{className:`bg-slate-900/75 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/15 p-6 sm:p-8`,children:[L.jsxs(`div`,{className:`mb-6`,children:[L.jsx(`span`,{className:`inline-block rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 px-2.5 py-0.5 text-[11px] font-semibold mb-2`,children:`Account Recovery`}),L.jsx(`h1`,{className:`text-xl sm:text-2xl font-bold text-white tracking-tight`,children:`Reset Admin Password`}),L.jsx(`p`,{className:`text-xs sm:text-sm text-slate-400 mt-1`,children:`Verify your registered email/phone and 4-6 digit Admin PIN.`})]}),L.jsxs(`form`,{onSubmit:s(async function(t){try{let n=await a.mutateAsync({identifier:t.identifier,pin:t.pin,newPassword:t.newPassword});if(!n?.success){Es.error(n?.error||`Unable to reset password.`);return}Es.success(`Password reset successfully! Please sign in.`),e.push(`/login`)}catch(e){Es.error(e?.response?.data?.error||`Invalid account details or Admin PIN.`)}}),autoComplete:`off`,className:`space-y-4`,children:[L.jsxs(`div`,{children:[L.jsx(`label`,{className:d,children:`Email or Phone *`}),L.jsx(`input`,{type:`text`,readOnly:!r,onFocus:()=>i(!0),autoComplete:`one-time-code`,placeholder:`name@company.com or phone number`,...o(`identifier`,{required:`Email or phone is required`}),className:u}),l.identifier&&L.jsx(`p`,{className:f,children:l.identifier.message})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:d,children:`Admin PIN (4-6 digits) *`}),L.jsx(`input`,{type:`password`,inputMode:`numeric`,maxLength:6,readOnly:!r,onFocus:()=>i(!0),autoComplete:`one-time-code`,placeholder:`4-6 digit PIN`,...o(`pin`,{required:`Admin PIN is required`,pattern:{value:/^\d{4,6}$/,message:`PIN must be 4 to 6 digits`}}),className:u}),l.pin&&L.jsx(`p`,{className:f,children:l.pin.message})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:d,children:`New Password (min 6 chars) *`}),L.jsxs(`div`,{className:`relative`,children:[L.jsx(`input`,{type:t?`text`:`password`,readOnly:!r,onFocus:()=>i(!0),autoComplete:`one-time-code`,placeholder:`Enter new password`,...o(`newPassword`,{required:`New password is required`,minLength:{value:6,message:`Minimum 6 characters`}}),className:`${u} pr-16`}),L.jsx(`button`,{type:`button`,onClick:()=>n(e=>!e),className:`absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-indigo-300 hover:text-white cursor-pointer`,children:t?`Hide`:`Show`})]}),l.newPassword&&L.jsx(`p`,{className:f,children:l.newPassword.message})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:d,children:`Confirm New Password *`}),L.jsx(`input`,{type:t?`text`:`password`,readOnly:!r,onFocus:()=>i(!0),autoComplete:`one-time-code`,placeholder:`Re-enter new password`,...o(`confirmPassword`,{required:`Please confirm your new password`,validate:e=>e===c(`newPassword`)||`Passwords do not match`}),className:u}),l.confirmPassword&&L.jsx(`p`,{className:f,children:l.confirmPassword.message})]}),L.jsxs(`button`,{type:`submit`,disabled:a.isPending,className:`w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold py-2.5 text-sm shadow-lg shadow-indigo-600/30 transition cursor-pointer mt-2`,children:[a.isPending&&L.jsx(ry,{}),L.jsx(`span`,{children:a.isPending?`Resetting...`:`Reset Password →`})]})]})]})]})]})}var ay=[{title:`High-Speed POS Billing`,desc:`Barcode scan, split tender (Cash, UPI QR, Card, Udhar), parked carts, and 80mm thermal receipts.`,tag:`POS Terminal`},{title:`Real-Time Inventory Control`,desc:`Track SKUs, batches, expiry alerts, stock counts, and immutable stock movement ledgers.`,tag:`Inventory`},{title:`Customers & Udhar Ledger`,desc:`Manage credit limits, customer balances, loyalty points, and 1-click payment reminders.`,tag:`CRM & Credit`},{title:`Suppliers & Purchase Orders`,desc:`Draft POs, receive goods directly into stock, and track supplier payables.`,tag:`Procurement`},{title:`Finance, Expenses & GST`,desc:`Live Gross & Net Profit, operating expenses, inventory valuation, and tax summaries.`,tag:`Accounting`},{title:`Multi-Store & Staff Access`,desc:`Manage multiple store branches, staff PINs, role-based permissions, and activity audit logs.`,tag:`Operations`}];function oy(){return L.jsxs(`div`,{className:`relative min-h-screen text-white`,children:[L.jsx(wv,{}),L.jsx(`header`,{className:`sticky top-0 z-30 bg-slate-950/75 backdrop-blur-md border-b border-white/10`,children:L.jsxs(`div`,{className:`max-w-6xl mx-auto px-6 h-16 flex items-center justify-between`,children:[L.jsxs(`div`,{className:`flex items-center gap-2.5`,children:[L.jsx(`div`,{className:`w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold shadow-lg shadow-indigo-500/30`,children:`S`}),L.jsx(`span`,{className:`font-bold text-lg tracking-tight text-white`,children:`ShopSavy`}),L.jsx(`span`,{className:`hidden sm:inline-block rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 px-2.5 py-0.5 text-xs font-semibold`,children:`Retail OS`})]}),L.jsxs(`div`,{className:`flex items-center gap-3`,children:[L.jsx(R,{href:`/login`,className:`rounded-xl px-4 py-2 text-sm font-semibold text-indigo-100 hover:bg-white/10 transition`,children:`Admin Sign In`}),L.jsx(R,{href:`/signup`,className:`rounded-xl bg-indigo-600 hover:bg-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition`,children:`Register Store`})]})]})}),L.jsxs(`section`,{className:`relative z-10 max-w-6xl mx-auto px-6 pt-16 pb-14 text-center`,children:[L.jsx(`div`,{className:`inline-flex items-center gap-2 rounded-full bg-indigo-500/20 border border-indigo-400/30 px-4 py-1.5 text-xs font-semibold text-indigo-200 mb-6`,children:`All-in-One Retail Operating System`}),L.jsx(`h1`,{className:`text-4xl sm:text-5xl font-extrabold tracking-tight text-white max-w-3xl mx-auto leading-tight`,children:`Modern Retail Inventory & POS SaaS Built for Speed`}),L.jsx(`p`,{className:`mt-5 text-base sm:text-lg text-indigo-100/80 max-w-2xl mx-auto leading-relaxed`,children:`Register your store in 30 seconds, sign in with your secure admin account, and manage billing, stock, suppliers, Udhar credit, and financial reports in real time.`}),L.jsxs(`div`,{className:`mt-8 flex flex-wrap items-center justify-center gap-4`,children:[L.jsx(R,{href:`/signup`,className:`rounded-xl bg-indigo-600 hover:bg-indigo-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition`,children:`Create Your Store Account →`}),L.jsx(R,{href:`/login`,className:`rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition`,children:`Sign In to Dashboard`})]})]}),L.jsx(`section`,{className:`relative z-10 max-w-6xl mx-auto px-6 pb-20`,children:L.jsx(`div`,{className:`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`,children:ay.map(e=>L.jsxs(`div`,{className:`bg-slate-900/75 backdrop-blur-xl rounded-2xl border border-white/15 hover:border-indigo-400/40 p-6 shadow-xl transition`,children:[L.jsx(`span`,{className:`inline-block rounded-lg bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 px-2.5 py-1 text-xs font-semibold mb-3`,children:e.tag}),L.jsx(`h3`,{className:`text-base font-bold text-white mb-2`,children:e.title}),L.jsx(`p`,{className:`text-sm text-slate-300 leading-relaxed`,children:e.desc})]},e.title))})}),L.jsx(`footer`,{className:`relative z-10 border-t border-white/10 bg-slate-950/75 backdrop-blur-md py-6`,children:L.jsxs(`div`,{className:`max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-indigo-200`,children:[L.jsxs(`span`,{children:[`© `,new Date().getFullYear(),` ShopSavy Retail OS`]}),L.jsxs(`div`,{className:`flex items-center gap-4`,children:[L.jsx(R,{href:`/login`,className:`hover:text-white transition`,children:`Admin Sign In`}),L.jsx(R,{href:`/signup`,className:`hover:text-white transition`,children:`Register Store`})]})]})})]})}var sy=[{keys:[`F2`],action:`Quick Launch POS Billing Terminal`,category:`Navigation`},{keys:[`Ctrl`,`K`],action:`Global Search (Products, Bills, Customers)`,category:`Navigation`},{keys:[`/`],action:`Focus Search Input from Anywhere`,category:`Navigation`},{keys:[`Enter`],action:`Confirm Barcode Scan / Add Item to Cart`,category:`POS Billing`},{keys:[`Ctrl`,`P`],action:`Print 80mm / 58mm Thermal Receipt`,category:`Modals & Print`},{keys:[`Esc`],action:`Close Active Modal or Search Dialog`,category:`Modals & Print`}],cy=[{tag:`POS Terminal`,title:`1. Rapid POS Billing Checkout`,href:`/pos`,cta:`Open POS`,steps:[`Press F2 or click POS Billing to open the checkout terminal.`,`Scan barcodes with a USB scanner, camera scanner, or search by product name.`,`Attach a customer to earn loyalty points or check their Udhar balance.`,`Select Cash, UPI QR, Card, or Udhar and click Complete Sale.`]},{tag:`Customers & Udhar`,title:`2. Customer Credit & Repayments`,href:`/customers`,cta:`Open Customers`,steps:[`Choose Udhar during POS checkout to add the bill to the customer's credit balance.`,`Open Customers & Udhar to inspect account statements and dues.`,`Send a pre-formatted WhatsApp payment reminder with your store UPI ID.`,`Record repayments via Receive Pay to update the balance immediately.`]},{tag:`Purchasing`,title:`3. Purchase Orders & Receiving`,href:`/purchasing/orders`,cta:`Open Orders`,steps:[`Check low-stock items on the Dashboard or click Auto-Generate Low Stock PO.`,`Send the Purchase Order to your supplier with expected delivery date.`,`When stock arrives, click Receive & Add to Stock and verify quantities.`,`Inventory increments automatically and logs a PURCHASE ledger entry.`]},{tag:`Inventory`,title:`4. Physical Stock Audit & Ledger`,href:`/inventory/stock-count`,cta:`Open Stock Count`,steps:[`Open Stock Counts to start a shelf-by-shelf physical count.`,`Enter actual counted quantities next to system stock.`,`Select discrepancy reasons (Damaged, Missing, Counting Correction).`,`Apply adjustments to reconcile inventory and record an audit trail.`]}];function ly(){let[e,t]=y.useState(``),n=e.trim().toLowerCase(),r=sy.filter(e=>!n||e.action.toLowerCase().includes(n)||e.keys.join(` `).toLowerCase().includes(n)||e.category.toLowerCase().includes(n)),i=cy.filter(e=>!n||e.title.toLowerCase().includes(n)||e.tag.toLowerCase().includes(n)||e.steps.some(e=>e.toLowerCase().includes(n)));return L.jsxs(`div`,{className:`space-y-6 pb-8`,children:[L.jsxs(`div`,{className:`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4`,children:[L.jsxs(`div`,{children:[L.jsx(`h1`,{className:`text-2xl font-bold text-slate-900 dark:text-white tracking-tight`,children:`Operating Guide & Shortcuts`}),L.jsx(`p`,{className:`text-sm text-slate-500 dark:text-slate-400 mt-1`,children:`Master keyboard-first POS billing, stock audits, purchase orders, and Udhar ledgers.`})]}),L.jsx(`div`,{className:`relative w-full sm:w-72`,children:L.jsx(`input`,{type:`text`,value:e,onChange:e=>t(e.target.value),placeholder:`Filter shortcuts or guides...`,className:`w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500`})})]}),L.jsxs(`section`,{className:`rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm`,children:[L.jsxs(`div`,{className:`flex items-center justify-between gap-2 mb-4`,children:[L.jsxs(`div`,{children:[L.jsxs(`h2`,{className:`text-base font-bold text-slate-900 dark:text-white flex items-center gap-2`,children:[L.jsx(V.POS,{size:18,color:`#4f46e5`}),`Keyboard Shortcuts`]}),L.jsx(`p`,{className:`text-xs text-slate-500 dark:text-slate-400 mt-0.5`,children:`Speed up checkout and navigation without reaching for the mouse`})]}),L.jsxs(`span`,{className:`rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 px-2.5 py-0.5 text-xs font-semibold`,children:[r.length,` shortcuts`]})]}),r.length===0?L.jsxs(`p`,{className:`text-sm text-slate-500 py-4`,children:[`No shortcuts match “`,e,`”.`]}):L.jsx(`div`,{className:`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3`,children:r.map((e,t)=>L.jsxs(`div`,{className:`flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 px-4 py-3 hover:border-indigo-300 dark:hover:border-indigo-700 transition`,children:[L.jsxs(`div`,{className:`min-w-0`,children:[L.jsx(`div`,{className:`text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400`,children:e.category}),L.jsx(`div`,{className:`text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 mt-0.5`,children:e.action})]}),L.jsx(`div`,{className:`flex items-center gap-1 shrink-0`,children:e.keys.map((e,t)=>L.jsxs(y.Fragment,{children:[t>0&&L.jsx(`span`,{className:`text-xs text-slate-400`,children:`+`}),L.jsx(`kbd`,{className:`inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1 font-mono text-xs font-bold text-indigo-600 dark:text-indigo-300 shadow-xs`,children:e})]},t))})]},t))})]}),L.jsx(`section`,{className:`grid grid-cols-1 md:grid-cols-2 gap-5`,children:i.map((e,t)=>L.jsx(`div`,{className:`flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm`,children:L.jsxs(`div`,{children:[L.jsxs(`div`,{className:`flex items-center justify-between gap-2 mb-3`,children:[L.jsx(`span`,{className:`rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 px-2.5 py-1 text-xs font-semibold`,children:e.tag}),L.jsxs(R,{href:e.href,className:`text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline`,children:[e.cta,` →`]})]}),L.jsx(`h3`,{className:`text-base font-bold text-slate-900 dark:text-white mb-4`,children:e.title}),L.jsx(`ol`,{className:`space-y-2.5`,children:e.steps.map((e,t)=>L.jsxs(`li`,{className:`flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300`,children:[L.jsx(`span`,{className:`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-bold text-slate-700 dark:text-slate-200`,children:t+1}),L.jsx(`span`,{className:`leading-relaxed`,children:e})]},t))})]})},t))})]})}function uy({src:e,alt:t}){let[n,r]=y.useState(!e);return y.useEffect(()=>{r(!e)},[e]),n||!e?L.jsxs(`div`,{className:`pos-img-fallback`,children:[L.jsx(V.Package,{size:22,color:`#64748B`}),L.jsx(`span`,{className:`pos-fallback-text`,children:`No image`})]}):L.jsx(`img`,{src:e,alt:t||`Product`,className:`product-img`,onError:()=>r(!0),loading:`lazy`})}function dy(){let e=xc(),[t,n]=y.useState(null),[r,i]=y.useState(`ALL`),[a,o]=y.useState(``),[s,c]=y.useState([]),[l,u]=y.useState(``),[d,f]=y.useState(`FLAT`),[p,m]=y.useState(0),[h,g]=y.useState(`CASH`),[_,v]=y.useState(``),[b,x]=y.useState(null),[S,C]=y.useState(!1),[w,T]=y.useState(null),[E,D]=y.useState(!1),[ee,O]=y.useState(!1),[k,A]=y.useState(``),[te,ne]=y.useState(``),[j,M]=y.useState(!1),N=y.useRef(null);if(y.useEffect(()=>(j?document.body.style.overflow=`hidden`:document.body.style.overflow=``,()=>{document.body.style.overflow=``}),[j]),y.useEffect(()=>{let t=z();n(t.getState());let r=t.subscribe(e=>n({...e})),i=e.get(`scan`);i&&le(i),N.current?.focus();let a=e=>{e.key===`F2`&&(e.preventDefault(),N.current?.focus()),e.key===`Escape`&&M(!1)};return window.addEventListener(`keydown`,a),()=>{r(),window.removeEventListener(`keydown`,a)}},[e,j]),!t)return null;let re=z(),P=t.settings?.currency||`₹`,ie=t.products||[],ae=t.categories||[],F=t.customers||[],I=t.parkedSales||[],oe=a.toLowerCase().trim(),se=ie.filter(e=>{let t=r===`ALL`||e.category===r,n=!oe||e.name.toLowerCase().includes(oe)||e.sku.toLowerCase().includes(oe)||e.barcode&&e.barcode.includes(oe)||e.brand&&e.brand.toLowerCase().includes(oe);return t&&n}),ce=(e,t=null)=>{if(re.playBeep(),e.hasVariants&&!t){x(e);return}let n=t?`${e.id}_${t.id}`:e.id,r=s.findIndex(e=>e.itemKey===n),i=t?t.sellingPrice:e.sellingPrice,a=t?t.purchasePrice:e.purchasePrice,o=t?t.sku:e.sku,l=t?`${e.name} (${t.name})`:e.name;if(r!==-1){let e=[...s];e[r].quantity+=1,e[r].total=e[r].quantity*i,c(e)}else{let r={itemKey:n,productId:e.id,variantId:t?t.id:null,productName:l,sku:o,quantity:1,unitPrice:i,costPrice:a,taxRate:e.taxRate||0,discount:0,total:i};c([...s,r])}},le=e=>{let t=ie.find(t=>t.barcode===e||t.sku.toLowerCase()===e.toLowerCase()||t.variants&&t.variants.some(t=>t.barcode===e||t.sku===e));if(t){if(t.hasVariants){let n=t.variants?.find(t=>t.barcode===e||t.sku===e);ce(t,n||null)}else ce(t);o(``)}else alert(`No product found with barcode / SKU: ${e}`)},ue=(e,t)=>{let n=s.map(n=>{if(n.itemKey===e){let e=n.quantity+t;return e<=0?null:{...n,quantity:e,total:e*n.unitPrice-(n.discount||0)}}return n}).filter(Boolean);c(n)},de=e=>{c(s.filter(t=>t.itemKey!==e))},fe=s.reduce((e,t)=>e+t.quantity,0),pe=s.reduce((e,t)=>e+t.unitPrice*t.quantity,0),me=0;me=d===`PERCENT`?Math.round(pe*(Number(p)||0)/100):Number(p)||0;let he=0;s.forEach(e=>{let t=e.unitPrice*e.quantity;he+=t*(e.taxRate||0)/100});let ge=Math.max(0,pe-me+Math.round(he)),_e=Number(_)||0,ve=Math.max(0,_e-ge),ye=F.find(e=>e.id===l),be=()=>{if(s.length===0){alert(`Cart is empty! Add products before checkout.`);return}if(h===`CREDIT`&&!l){alert(`Please select a registered customer for Udhar / Credit billing.`);return}let e=re.completeSale({customerId:l||null,customerName:ye?ye.name:`Walk-in Customer`,customerPhone:ye?ye.phone:``,items:s,subtotal:pe,discountTotal:me,taxTotal:Math.round(he),grandTotal:ge,paymentMethod:h,notes:`POS checkout`});c([]),u(``),m(0),v(``),M(!1),T(e)},xe=()=>{s.length!==0&&(re.parkSale({customerName:ye?ye.name:`Walk-in`,customerId:l||null,items:s,subtotal:pe,grandTotal:ge}),c([]),u(``),m(0),M(!1),alert(`Cart successfully parked! You can resume it anytime from 'Parked Carts'.`))},Se=e=>{let t=re.resumeParkedSale(e);t&&(c(t.items||[]),u(t.customerId||``),D(!1),M(!0))};return L.jsxs(`div`,{className:`pos-layout`,children:[L.jsxs(`div`,{className:`catalog-column`,children:[L.jsxs(`div`,{className:`catalog-top-bar`,children:[L.jsxs(`div`,{className:`pos-search-box`,children:[L.jsx(V.Search,{size:18,className:`search-icon`}),L.jsx(`input`,{ref:N,type:`text`,placeholder:`Search products, SKU or barcode...`,value:a,onChange:e=>o(e.target.value),className:`search-input`}),a&&L.jsx(`button`,{type:`button`,onClick:()=>o(``),className:`clear-search`,"aria-label":`Clear search`,children:`✕`})]}),L.jsxs(`button`,{className:`btn-camera-scan`,onClick:()=>C(!0),title:`Open Camera Scanner`,children:[L.jsx(V.Camera,{size:18}),L.jsx(`span`,{className:`scan-btn-label`,children:`Scan`})]}),L.jsxs(`button`,{type:`button`,className:`btn-top-cart`,onClick:()=>M(!0),title:`Open Cart`,"aria-label":`Open Cart`,children:[L.jsx(V.ShoppingCart,{size:18}),fe>0&&L.jsx(`span`,{className:`top-cart-badge`,children:fe})]})]}),L.jsxs(`div`,{className:`category-scroll`,children:[L.jsx(`button`,{className:`cat-chip ${r===`ALL`?`cat-active`:``}`,onClick:()=>i(`ALL`),children:`🛒 All Items`}),ae.map(e=>L.jsxs(`button`,{className:`cat-chip ${r===e.id?`cat-active`:``}`,onClick:()=>i(e.id),children:[L.jsx(`span`,{children:e.icon}),L.jsx(`span`,{children:e.name})]},e.id))]}),L.jsx(`div`,{className:`product-grid`,children:se.length===0?L.jsxs(`div`,{className:`empty-catalog`,children:[L.jsx(V.Package,{size:40,color:`#94A3B8`}),L.jsxs(`p`,{children:[`No products found matching “`,a,`”`]})]}):se.map(e=>{let t=e.stock<=0,n=e.stock<=(e.minStock||10);return L.jsxs(`div`,{className:`product-card ${t?`card-out`:``}`,onClick:()=>ce(e),children:[L.jsxs(`div`,{className:`card-thumb-wrapper`,children:[L.jsx(uy,{src:e.image,alt:e.name}),L.jsx(`span`,{className:`stock-indicator ${t?`st-out`:n?`st-low`:`st-ok`}`,children:t?`OUT`:`${e.stock} in stock`}),e.hasVariants&&L.jsx(`span`,{className:`variant-tag`,children:`Variants`})]}),L.jsxs(`div`,{className:`card-content`,children:[L.jsx(`h3`,{className:`card-prod-title`,children:e.name}),L.jsxs(`div`,{className:`card-meta`,children:[L.jsx(`span`,{className:`card-sku`,children:e.sku}),L.jsxs(`span`,{className:`card-price`,children:[P,e.sellingPrice]})]})]})]},e.id)})})]}),j&&L.jsx(`div`,{className:`cart-drawer-backdrop`,onClick:()=>M(!1),"aria-label":`Close cart backdrop`}),L.jsxs(`div`,{className:`cart-column ${j?`cart-drawer-open`:``}`,children:[L.jsxs(`div`,{className:`cart-header`,children:[L.jsxs(`div`,{className:`cart-header-top-bar`,children:[L.jsxs(`div`,{className:`cart-title-meta`,children:[L.jsx(V.ShoppingCart,{size:18,color:`#4F46E5`}),L.jsx(`span`,{className:`cart-title-heading`,children:`Current Sale`}),L.jsxs(`span`,{className:`cart-count-pill`,children:[fe,` `,fe===1?`item`:`items`]})]}),L.jsx(`button`,{type:`button`,className:`btn-close-cart-drawer`,onClick:()=>M(!1),"aria-label":`Close cart drawer`,title:`Close cart`,children:`✕`})]}),L.jsxs(`div`,{className:`customer-select-row`,children:[L.jsxs(`div`,{className:`cust-input-group`,children:[L.jsx(V.Users,{size:16,color:`#64748B`}),L.jsxs(`select`,{value:l,onChange:e=>u(e.target.value),className:`customer-select`,children:[L.jsx(`option`,{value:``,children:`👤 Walk-in Customer`}),F.map(e=>L.jsxs(`option`,{value:e.id,children:[e.name,` (`,e.phone||`No phone`,`) • Udhar: ₹`,e.outstandingBalance]},e.id))]})]}),L.jsx(`button`,{className:`btn-add-cust`,onClick:()=>O(!0),title:`Add New Customer`,children:`+ Add`})]}),L.jsxs(`div`,{className:`cart-top-actions`,children:[L.jsxs(`button`,{className:`cart-action-btn`,onClick:xe,disabled:s.length===0,title:`Hold this sale in background`,children:[L.jsx(V.PauseCircle,{size:14}),` Hold Cart`]}),L.jsxs(`button`,{className:`cart-action-btn`,onClick:()=>D(!0),children:[L.jsx(V.PlayCircle,{size:14}),` Parked (`,I.length,`)`]}),L.jsx(`button`,{className:`cart-action-btn btn-clear`,onClick:()=>c([]),disabled:s.length===0,title:`Clear Cart`,children:L.jsx(V.Trash2,{size:14})})]})]}),ye&&ye.outstandingBalance>0&&L.jsx(`div`,{className:`customer-udhar-alert`,children:L.jsxs(`span`,{children:[`ℹ️ Previous Udhar Due: `,L.jsxs(`strong`,{children:[P,ye.outstandingBalance]})]})}),L.jsx(`div`,{className:`cart-items-scroll`,children:s.length===0?L.jsxs(`div`,{className:`cart-empty-view`,children:[L.jsx(V.ShoppingCart,{size:44,color:`#CBD5E1`}),L.jsx(`p`,{className:`empty-title`,children:`Cart is empty`}),L.jsx(`p`,{className:`empty-sub`,children:`Scan a barcode or click products to start billing`})]}):s.map(e=>L.jsxs(`div`,{className:`cart-item-row`,children:[L.jsxs(`div`,{className:`cart-item-main`,children:[L.jsx(`span`,{className:`cart-item-name`,children:e.productName}),L.jsxs(`span`,{className:`cart-item-unit`,children:[P,e.unitPrice,` each`]})]}),L.jsxs(`div`,{className:`cart-item-qty-controls`,children:[L.jsx(`button`,{className:`qty-btn`,onClick:()=>ue(e.itemKey,-1),children:`-`}),L.jsx(`span`,{className:`qty-val`,children:e.quantity}),L.jsx(`button`,{className:`qty-btn`,onClick:()=>ue(e.itemKey,1),children:`+`})]}),L.jsxs(`div`,{className:`cart-item-total`,children:[P,e.total]}),L.jsx(`button`,{className:`btn-del-item`,onClick:()=>de(e.itemKey),children:`✕`})]},e.itemKey))}),L.jsxs(`div`,{className:`cart-calculations`,children:[L.jsxs(`div`,{className:`calc-row`,children:[L.jsx(`span`,{className:`calc-label`,children:`Subtotal`}),L.jsxs(`span`,{className:`calc-val`,children:[P,pe.toFixed(2)]})]}),L.jsxs(`div`,{className:`calc-row discount-row`,children:[L.jsxs(`div`,{className:`discount-inputs`,children:[L.jsx(`span`,{className:`calc-label`,children:`Discount:`}),L.jsx(`button`,{type:`button`,className:`disc-toggle ${d===`FLAT`?`disc-active`:``}`,onClick:()=>f(`FLAT`),children:`₹ Flat`}),L.jsx(`button`,{type:`button`,className:`disc-toggle ${d===`PERCENT`?`disc-active`:``}`,onClick:()=>f(`PERCENT`),children:`%`}),L.jsx(`input`,{type:`number`,min:0,placeholder:`0`,value:p||``,onChange:e=>m(Number(e.target.value)),className:`disc-input`})]}),L.jsxs(`span`,{className:`calc-val text-success`,children:[`-`,P,me.toFixed(2)]})]}),L.jsxs(`div`,{className:`calc-row`,children:[L.jsx(`span`,{className:`calc-label`,children:`GST / Taxes`}),L.jsxs(`span`,{className:`calc-val`,children:[P,he.toFixed(2)]})]}),L.jsx(`div`,{className:`calc-divider`}),L.jsxs(`div`,{className:`calc-row total-row`,children:[L.jsx(`span`,{className:`total-label`,children:`TOTAL AMOUNT`}),L.jsxs(`span`,{className:`total-val`,children:[P,ge.toFixed(2)]})]})]}),L.jsxs(`div`,{className:`payment-section`,children:[L.jsxs(`div`,{className:`payment-tabs`,children:[L.jsx(`button`,{className:`pay-tab ${h===`CASH`?`pay-active`:``}`,onClick:()=>g(`CASH`),children:`💵 Cash`}),L.jsx(`button`,{className:`pay-tab ${h===`UPI`?`pay-active`:``}`,onClick:()=>g(`UPI`),children:`📱 UPI QR`}),L.jsx(`button`,{className:`pay-tab ${h===`CARD`?`pay-active`:``}`,onClick:()=>g(`CARD`),children:`💳 Card`}),L.jsx(`button`,{className:`pay-tab ${h===`CREDIT`?`pay-active`:``}`,onClick:()=>g(`CREDIT`),children:`📒 Udhar`})]}),h===`CASH`&&L.jsxs(`div`,{className:`cash-tender-area`,children:[L.jsxs(`div`,{className:`tender-input-row`,children:[L.jsx(`span`,{className:`tender-label`,children:`Cash Received:`}),L.jsx(`input`,{type:`number`,placeholder:`e.g. ${ge}`,value:_,onChange:e=>v(e.target.value),className:`tender-input`}),L.jsxs(`span`,{className:`change-text`,children:[`Change: `,L.jsxs(`strong`,{children:[P,ve.toFixed(2)]})]})]}),L.jsxs(`div`,{className:`quick-denominations`,children:[L.jsxs(`button`,{type:`button`,onClick:()=>v(String(ge)),className:`denom-btn`,children:[`Exact (₹`,ge,`)`]}),L.jsxs(`button`,{type:`button`,onClick:()=>v(String(Math.ceil(ge/100)*100)),className:`denom-btn`,children:[`₹`,Math.ceil(ge/100)*100||100]}),L.jsx(`button`,{type:`button`,onClick:()=>v(`500`),className:`denom-btn`,children:`₹500`}),L.jsx(`button`,{type:`button`,onClick:()=>v(`2000`),className:`denom-btn`,children:`₹2000`})]})]}),h===`UPI`&&L.jsxs(`div`,{className:`upi-qr-box`,children:[L.jsx(V.QrCode,{size:36,color:`#4F46E5`}),L.jsxs(`div`,{className:`upi-info`,children:[L.jsx(`span`,{className:`upi-vpa`,children:t.settings?.upiId||`shopsavy@upi`}),L.jsxs(`span`,{className:`upi-amt`,children:[`Scan to pay `,L.jsxs(`strong`,{children:[P,ge]}),` via GPay/PhonePe/Paytm`]})]})]}),L.jsxs(`button`,{className:`btn-complete-sale`,onClick:be,disabled:s.length===0,children:[L.jsx(V.CheckCircle,{size:20}),L.jsxs(`span`,{children:[`COMPLETE SALE (`,P,ge,`)`]})]})]})]}),L.jsxs(`div`,{className:`mobile-cart-bar`,children:[L.jsxs(`div`,{className:`mobile-cart-bar-left`,onClick:()=>M(!0),children:[L.jsxs(`div`,{className:`mobile-cart-icon-badge`,children:[L.jsx(V.ShoppingCart,{size:20,color:`#ffffff`}),fe>0&&L.jsx(`span`,{className:`mobile-cart-badge-count`,children:fe})]}),L.jsxs(`div`,{className:`mobile-cart-text-info`,children:[L.jsxs(`span`,{className:`mobile-cart-info-count`,children:[fe,` `,fe===1?`item`:`items`,` in cart`]}),L.jsxs(`span`,{className:`mobile-cart-info-total`,children:[P,ge.toFixed(2)]})]})]}),L.jsxs(`button`,{type:`button`,className:`btn-mobile-view-cart`,onClick:()=>M(!0),children:[L.jsx(`span`,{children:`View Cart`}),L.jsx(`span`,{className:`cart-arrow`,children:`→`})]})]}),b&&L.jsx(`div`,{className:`modal-overlay`,onClick:()=>x(null),children:L.jsxs(`div`,{className:`modal-box`,onClick:e=>e.stopPropagation(),children:[L.jsxs(`div`,{className:`modal-header`,children:[L.jsxs(`h3`,{className:`modal-title`,children:[`Select Variant: `,b.name]}),L.jsx(`button`,{className:`modal-close`,onClick:()=>x(null),children:`✕`})]}),L.jsx(`div`,{className:`variant-list`,children:b.variants?.map(e=>L.jsxs(`div`,{className:`variant-item-card`,onClick:()=>{ce(b,e),x(null)},children:[L.jsxs(`div`,{className:`var-info`,children:[L.jsx(`span`,{className:`var-name`,children:e.name}),L.jsxs(`span`,{className:`var-sku`,children:[`SKU: `,e.sku,` • Stock: `,e.stock]})]}),L.jsxs(`div`,{className:`var-price-btn`,children:[L.jsxs(`span`,{children:[P,e.sellingPrice]}),L.jsx(`button`,{className:`btn-select-var`,children:`+ Add`})]})]},e.id))})]})}),E&&L.jsx(`div`,{className:`modal-overlay`,onClick:()=>D(!1),children:L.jsxs(`div`,{className:`modal-box`,onClick:e=>e.stopPropagation(),children:[L.jsxs(`div`,{className:`modal-header`,children:[L.jsxs(`h3`,{className:`modal-title`,children:[`Parked Sales Carts (`,I.length,`)`]}),L.jsx(`button`,{className:`modal-close`,onClick:()=>D(!1),children:`✕`})]}),L.jsx(`div`,{className:`parked-list`,children:I.length===0?L.jsx(`div`,{className:`empty-parked`,children:`No parked carts found.`}):I.map(e=>L.jsxs(`div`,{className:`parked-card`,children:[L.jsxs(`div`,{children:[L.jsx(`strong`,{children:e.customerName}),L.jsxs(`div`,{style:{fontSize:`12px`,color:`#64748b`},children:[e.items?.length,` items • `,P,e.grandTotal,` • `,new Date(e.timestamp).toLocaleTimeString()]})]}),L.jsxs(`div`,{style:{display:`flex`,gap:`8px`},children:[L.jsx(`button`,{className:`btn-primary`,style:{padding:`4px 10px`,fontSize:`12px`},onClick:()=>Se(e.id),children:`Resume`}),L.jsx(`button`,{className:`btn-danger`,onClick:()=>re.deleteParkedSale(e.id),children:`✕`})]})]},e.id))})]})}),ee&&L.jsx(`div`,{className:`modal-overlay`,onClick:()=>O(!1),children:L.jsx(`div`,{className:`modal-box`,onClick:e=>e.stopPropagation(),children:L.jsxs(`form`,{onSubmit:e=>{if(e.preventDefault(),!k.trim())return;let t=re.addCustomer({name:k.trim(),phone:te.trim()});u(t.id),O(!1),A(``),ne(``)},children:[L.jsxs(`div`,{className:`modal-header`,children:[L.jsx(`h3`,{className:`modal-title`,children:`Quick Register Customer`}),L.jsx(`button`,{type:`button`,className:`modal-close`,onClick:()=>O(!1),children:`✕`})]}),L.jsxs(`div`,{className:`modal-body`,style:{padding:`16px`,display:`flex`,flexDirection:`column`,gap:`12px`},children:[L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Customer Name *`}),L.jsx(`input`,{type:`text`,required:!0,placeholder:`e.g. Rahul Sharma`,value:k,onChange:e=>A(e.target.value),className:`form-input`,autoFocus:!0})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Phone Number`}),L.jsx(`input`,{type:`tel`,placeholder:`e.g. 9876500001`,value:te,onChange:e=>ne(e.target.value),className:`form-input`})]}),L.jsx(`button`,{type:`submit`,className:`btn-primary`,style:{width:`100%`,justifyContent:`center`},children:`Save & Select Customer`})]})]})})}),S&&L.jsx(Tc,{onScan:le,onClose:()=>C(!1)}),w&&L.jsx(s1,{sale:w,settings:t.settings,onClose:()=>T(null)}),L.jsx(`style`,{jsx:!0,children:`
        .pos-layout {
          display: grid;
          grid-template-columns: minmax(0, 1.55fr) minmax(370px, 420px);
          gap: 16px;
          height: calc(100vh - 105px);
          max-height: calc(100vh - 105px);
          width: 100%;
          max-width: 100%;
          min-width: 0;
          box-sizing: border-box;
          overflow: hidden;
        }

        .catalog-column {
          display: flex;
          flex-direction: column;
          gap: 12px;
          height: 100%;
          min-width: 0;
          overflow: hidden;
        }

        .catalog-top-bar {
          display: flex;
          align-items: center;
          gap: 8px;
          width: 100%;
          min-width: 0;
          flex-shrink: 0;
        }

        .pos-search-box {
          position: relative;
          flex: 1;
          min-width: 0;
          display: flex;
          align-items: center;
          background: transparent;
          border: none;
          padding: 0;
          box-shadow: none;
        }

        .pos-search-box:focus-within {
          border: none;
          box-shadow: none;
        }

        .clear-search {
          background: transparent;
          border: none;
          color: #94a3b8;
          cursor: pointer;
          padding: 2px 6px;
          font-size: 14px;
          flex-shrink: 0;
        }

        .clear-search:hover {
          color: #0f172a;
        }

        .btn-camera-scan {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          padding: 8px 14px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          color: #334155;
          cursor: pointer;
          flex-shrink: 0;
          min-height: 40px;
          transition: all 0.15s;
        }

        .btn-camera-scan:hover {
          background: #f8fafc;
          border-color: #94a3b8;
        }

        .btn-top-cart {
          display: none;
          align-items: center;
          justify-content: center;
          position: relative;
          background: #4f46e5;
          color: #ffffff;
          border: none;
          padding: 8px 12px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          flex-shrink: 0;
          min-height: 40px;
          transition: background 0.15s;
        }

        .btn-top-cart:hover {
          background: #4338ca;
        }

        .top-cart-badge {
          position: absolute;
          top: -5px;
          right: -5px;
          background: #ef4444;
          color: #ffffff;
          font-size: 10px;
          font-weight: 800;
          min-width: 18px;
          height: 18px;
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 4px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        .category-scroll {
          display: flex;
          align-items: center;
          gap: 8px;
          overflow-x: auto;
          overflow-y: hidden;
          padding-bottom: 4px;
          flex-shrink: 0;
          white-space: nowrap;
          scrollbar-width: none;
          -ms-overflow-style: none;
          -webkit-overflow-scrolling: touch;
          width: 100%;
          min-width: 0;
        }

        .category-scroll::-webkit-scrollbar {
          display: none;
        }

        .cat-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          color: #475569;
          white-space: nowrap;
          flex-shrink: 0;
          cursor: pointer;
          transition: all 0.15s;
          min-height: 32px;
        }

        .cat-chip:hover {
          border-color: #cbd5e1;
          background: #f8fafc;
        }

        .cat-active {
          background: #4f46e5;
          color: #ffffff;
          border-color: #4f46e5;
        }

        .product-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
          gap: 12px;
          overflow-y: auto;
          padding-right: 4px;
          padding-bottom: 8px;
          flex: 1;
          min-height: 0;
          align-content: start;
        }

        .product-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          overflow: hidden;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          transition: transform 0.1s, border-color 0.1s, box-shadow 0.1s;
          min-width: 0;
          width: 100%;
          box-sizing: border-box;
          user-select: none;
        }

        .product-card:hover {
          border-color: #4f46e5;
          box-shadow: 0 4px 6px -1px rgba(79, 70, 229, 0.15);
          transform: translateY(-2px);
        }

        .card-out {
          opacity: 0.6;
        }

        .card-thumb-wrapper {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 11;
          height: auto;
          background: #f1f5f9;
          overflow: hidden;
        }

        .product-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .stock-indicator {
          position: absolute;
          top: 6px;
          right: 6px;
          font-size: 10px;
          font-weight: 700;
          padding: 2px 6px;
          border-radius: 4px;
          z-index: 2;
          white-space: nowrap;
          max-width: calc(100% - 12px);
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .st-ok { background: rgba(16, 185, 129, 0.92); color: #ffffff; }
        .st-low { background: rgba(245, 158, 11, 0.92); color: #ffffff; }
        .st-out { background: rgba(239, 68, 68, 0.92); color: #ffffff; }

        .variant-tag {
          position: absolute;
          bottom: 6px;
          left: 6px;
          background: rgba(15, 23, 42, 0.75);
          color: #ffffff;
          font-size: 9px;
          font-weight: 700;
          padding: 2px 6px;
          border-radius: 4px;
          text-transform: uppercase;
          z-index: 2;
        }

        .card-content {
          padding: 10px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          flex: 1;
          justify-content: space-between;
        }

        .card-prod-title {
          font-size: 12px;
          font-weight: 600;
          color: #0f172a;
          line-height: 1.35;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          word-break: break-word;
        }

        .card-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 4px;
          gap: 4px;
        }

        .card-sku {
          font-size: 10px;
          color: #64748b;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .card-price {
          font-size: 14px;
          font-weight: 800;
          color: #4f46e5;
          white-space: nowrap;
        }

        .empty-catalog {
          grid-column: 1 / -1;
          text-align: center;
          padding: 50px 20px;
          color: #94a3b8;
          font-size: 13px;
        }

        /* Cart Column - Desktop Default */
        .cart-column {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          height: 100%;
          min-height: 0;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
          overflow: hidden;
        }

        .cart-header {
          padding: 10px 14px;
          border-bottom: 1px solid #e2e8f0;
          background: #f8fafc;
          border-top-left-radius: 12px;
          border-top-right-radius: 12px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          flex-shrink: 0;
        }

        .cart-header-top-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .cart-title-meta {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .cart-title-heading {
          font-size: 13px;
          font-weight: 700;
          color: #0f172a;
        }

        .cart-count-pill {
          background: #eef2ff;
          color: #4f46e5;
          font-size: 11px;
          font-weight: 700;
          padding: 2px 7px;
          border-radius: 10px;
        }

        .btn-close-cart-drawer {
          display: none;
          align-items: center;
          justify-content: center;
          background: #f1f5f9;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          width: 30px;
          height: 30px;
          font-size: 14px;
          color: #64748b;
          cursor: pointer;
        }

        .btn-close-cart-drawer:hover {
          background: #e2e8f0;
          color: #0f172a;
        }

        .customer-select-row {
          display: flex;
          align-items: center;
          gap: 8px;
          width: 100%;
          min-width: 0;
        }

        .cust-input-group {
          flex: 1;
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 6px;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          padding: 6px 10px;
          box-sizing: border-box;
        }

        .customer-select {
          flex: 1;
          min-width: 0;
          width: 100%;
          border: none;
          outline: none;
          font-size: 12px;
          font-weight: 600;
          color: #1e293b;
          background: transparent;
          text-overflow: ellipsis;
        }

        .btn-add-cust {
          background: #eef2ff;
          color: #4f46e5;
          border: 1px solid #c7d2fe;
          padding: 6px 10px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
          flex-shrink: 0;
          white-space: nowrap;
          min-height: 32px;
        }

        .cart-top-actions {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-wrap: wrap;
        }

        .cart-action-btn {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          padding: 5px 8px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 600;
          color: #475569;
          cursor: pointer;
          white-space: nowrap;
          min-height: 28px;
        }

        .cart-action-btn:hover:not(:disabled) {
          border-color: #94a3b8;
          background: #f8fafc;
        }

        .cart-action-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .btn-clear {
          margin-left: auto;
          color: #ef4444;
        }

        .customer-udhar-alert {
          background: #fffbeb;
          border-bottom: 1px solid #fef3c7;
          padding: 6px 12px;
          font-size: 11px;
          color: #b45309;
          flex-shrink: 0;
        }

        .cart-items-scroll {
          flex: 1;
          min-height: 0;
          overflow-y: auto;
          padding: 10px 14px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          -webkit-overflow-scrolling: touch;
        }

        .cart-empty-view {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          color: #94a3b8;
          text-align: center;
          padding: 20px;
        }

        .empty-title {
          font-size: 14px;
          font-weight: 700;
          color: #64748b;
          margin-top: 8px;
        }

        .empty-sub {
          font-size: 12px;
          margin-top: 2px;
        }

        .cart-item-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px 10px;
          background: #f8fafc;
          border: 1px solid #f1f5f9;
          border-radius: 8px;
          gap: 8px;
        }

        .cart-item-main {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
        }

        .cart-item-name {
          font-size: 12px;
          font-weight: 600;
          color: #0f172a;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .cart-item-unit {
          font-size: 11px;
          color: #64748b;
        }

        .cart-item-qty-controls {
          display: flex;
          align-items: center;
          gap: 4px;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          padding: 2px 4px;
          flex-shrink: 0;
        }

        .qty-btn {
          width: 24px;
          height: 24px;
          border: none;
          background: transparent;
          font-weight: bold;
          color: #334155;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
        }

        .qty-btn:hover {
          background: #f1f5f9;
          border-radius: 4px;
        }

        .qty-val {
          font-size: 12px;
          font-weight: 700;
          min-width: 18px;
          text-align: center;
        }

        .cart-item-total {
          font-size: 13px;
          font-weight: 700;
          color: #0f172a;
          min-width: 50px;
          text-align: right;
          flex-shrink: 0;
        }

        .btn-del-item {
          background: transparent;
          border: none;
          color: #94a3b8;
          cursor: pointer;
          padding: 4px;
          font-size: 14px;
          flex-shrink: 0;
        }

        .btn-del-item:hover {
          color: #ef4444;
        }

        .cart-calculations {
          border-top: 1px solid #e2e8f0;
          background: #f8fafc;
          padding: 10px 14px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          flex-shrink: 0;
        }

        .calc-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 12px;
          gap: 6px;
          flex-wrap: wrap;
        }

        .calc-label {
          color: #64748b;
          font-weight: 500;
        }

        .calc-val {
          font-weight: 600;
          color: #1e293b;
        }

        .discount-inputs {
          display: flex;
          align-items: center;
          gap: 4px;
          flex-wrap: wrap;
        }

        .disc-toggle {
          background: #ffffff;
          border: 1px solid #cbd5e1;
          padding: 2px 6px;
          border-radius: 4px;
          font-size: 10px;
          font-weight: 700;
          cursor: pointer;
          min-height: 24px;
        }

        .disc-active {
          background: #4f46e5;
          color: #ffffff;
          border-color: #4f46e5;
        }

        .disc-input {
          width: 54px;
          border: 1px solid #cbd5e1;
          border-radius: 4px;
          padding: 2px 6px;
          font-size: 11px;
          outline: none;
        }

        .calc-divider {
          height: 1px;
          background: #e2e8f0;
          margin: 2px 0;
        }

        .total-row {
          font-size: 14px;
          font-weight: 800;
          color: #0f172a;
        }

        .total-val {
          color: #4f46e5;
          font-size: 18px;
        }

        .payment-section {
          padding: 10px 14px 14px;
          border-top: 1px solid #e2e8f0;
          display: flex;
          flex-direction: column;
          gap: 8px;
          flex-shrink: 0;
        }

        .payment-tabs {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 6px;
        }

        .pay-tab {
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          padding: 8px 4px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 700;
          color: #334155;
          cursor: pointer;
          transition: all 0.15s;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 38px;
          white-space: nowrap;
        }

        .pay-tab:hover {
          background: #e2e8f0;
        }

        .pay-active {
          background: #4f46e5;
          color: #ffffff;
          border-color: #4f46e5;
        }

        .cash-tender-area {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 8px 10px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .tender-input-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          flex-wrap: wrap;
        }

        .tender-input {
          width: 90px;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          padding: 4px 8px;
          font-size: 13px;
          font-weight: 700;
          outline: none;
        }

        .change-text {
          color: #047857;
          margin-left: auto;
          font-size: 11px;
        }

        .quick-denominations {
          display: flex;
          align-items: center;
          gap: 4px;
          flex-wrap: wrap;
        }

        .denom-btn {
          flex: 1 1 calc(25% - 4px);
          min-width: 48px;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          padding: 5px 4px;
          border-radius: 4px;
          font-size: 10px;
          font-weight: 600;
          color: #1e293b;
          cursor: pointer;
          text-align: center;
          min-height: 28px;
        }

        .denom-btn:hover {
          background: #f1f5f9;
        }

        .upi-qr-box {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 8px 10px;
        }

        .upi-info {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .upi-vpa {
          font-size: 12px;
          font-weight: 700;
          color: #4f46e5;
          word-break: break-all;
        }

        .upi-amt {
          font-size: 11px;
          color: #64748b;
        }

        .btn-complete-sale {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          background: #10b981;
          color: #ffffff;
          border: none;
          padding: 12px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 4px 6px -1px rgba(16, 185, 129, 0.3);
          transition: all 0.15s;
          min-height: 46px;
          width: 100%;
        }

        .btn-complete-sale:hover {
          background: #059669;
          transform: translateY(-1px);
        }

        .btn-complete-sale:disabled {
          background: #94a3b8;
          box-shadow: none;
          cursor: not-allowed;
          transform: none;
        }

        /* Mobile Bottom Floating Bar (Hidden on Desktop/Laptop) */
        .mobile-cart-bar {
          display: none;
        }

        .cart-drawer-backdrop {
          display: none;
        }

        /* Modals */
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 16px;
        }

        .modal-box {
          background: #ffffff;
          border-radius: 12px;
          max-width: 480px;
          width: 100%;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          overflow: hidden;
          max-height: 90vh;
          display: flex;
          flex-direction: column;
        }

        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 18px;
          border-bottom: 1px solid #e2e8f0;
          background: #f8fafc;
          flex-shrink: 0;
        }

        .modal-title {
          font-size: 14px;
          font-weight: 700;
          color: #0f172a;
        }

        .modal-close {
          background: transparent;
          border: none;
          color: #64748b;
          cursor: pointer;
          font-size: 16px;
          padding: 2px 6px;
        }

        .variant-list, .parked-list {
          padding: 14px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          max-height: 350px;
          overflow-y: auto;
        }

        .variant-item-card, .parked-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 12px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          cursor: pointer;
          gap: 8px;
        }

        .variant-item-card:hover {
          border-color: #4f46e5;
          background: #eef2ff;
        }

        .var-info {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .var-name {
          font-size: 13px;
          font-weight: 700;
          color: #0f172a;
        }

        .var-sku {
          font-size: 11px;
          color: #64748b;
        }

        .var-price-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          font-weight: 800;
          color: #4f46e5;
          flex-shrink: 0;
        }

        .btn-select-var {
          background: #4f46e5;
          color: #ffffff;
          border: none;
          padding: 4px 10px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 600;
        }

        .pos-img-fallback {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: #0f172a;
          color: #64748b;
          gap: 2px;
          user-select: none;
        }

        .pos-fallback-text {
          font-size: 10px;
          font-weight: 500;
          color: #64748b;
        }

        /* ============================================================
           RESPONSIVE BREAKPOINTS
           ============================================================ */

        /* LAPTOP (900px - 1199px) */
        @media (max-width: 1199px) and (min-width: 900px) {
          .pos-layout {
            grid-template-columns: minmax(0, 1.35fr) minmax(320px, 350px);
            gap: 12px;
            height: calc(100vh - 95px);
            max-height: calc(100vh - 95px);
          }

          .product-grid {
            grid-template-columns: repeat(auto-fill, minmax(145px, 1fr));
            gap: 10px;
          }

          .cart-header,
          .cart-calculations,
          .payment-section {
            padding: 8px 10px;
          }

          .pay-tab {
            font-size: 10px;
            padding: 6px 2px;
          }

          .quick-denominations {
            gap: 3px;
          }

          .denom-btn {
            font-size: 9px;
            padding: 4px 2px;
          }
        }

        /* TABLET & MOBILE (<900px) */
        @media (max-width: 899px) {
          .pos-layout {
            grid-template-columns: 1fr;
            height: auto;
            max-height: none;
            overflow: visible;
            padding-bottom: 84px; /* Clearance for sticky mobile cart bar */
          }

          .catalog-column {
            height: auto;
            overflow: visible;
          }

          .product-grid {
            overflow-y: visible;
            max-height: none;
            grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
            gap: 10px;
          }

          /* Show Cart Trigger in Top Bar */
          .btn-top-cart {
            display: inline-flex;
          }

          /* Sticky Mobile / Tablet Bottom Cart Floating Bar */
          .mobile-cart-bar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            position: fixed;
            bottom: 68px; /* sits right above mobile-bottom-nav */
            left: 12px;
            right: 12px;
            background: #0f172a;
            color: #ffffff;
            padding: 8px 12px;
            border-radius: 12px;
            box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.4);
            z-index: 95;
            border: 1px solid rgba(255, 255, 255, 0.1);
          }

          .mobile-cart-bar-left {
            display: flex;
            align-items: center;
            gap: 10px;
            cursor: pointer;
            flex: 1;
            min-width: 0;
          }

          .mobile-cart-icon-badge {
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 38px;
            height: 38px;
            background: #4f46e5;
            border-radius: 10px;
            flex-shrink: 0;
          }

          .mobile-cart-badge-count {
            position: absolute;
            top: -4px;
            right: -4px;
            background: #ef4444;
            color: #ffffff;
            font-size: 10px;
            font-weight: 800;
            min-width: 18px;
            height: 18px;
            border-radius: 9px;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 0 4px;
          }

          .mobile-cart-text-info {
            display: flex;
            flex-direction: column;
            min-width: 0;
          }

          .mobile-cart-info-count {
            font-size: 11px;
            color: #94a3b8;
          }

          .mobile-cart-info-total {
            font-size: 15px;
            font-weight: 800;
            color: #ffffff;
          }

          .btn-mobile-view-cart {
            display: flex;
            align-items: center;
            gap: 6px;
            background: #10b981;
            color: #ffffff;
            border: none;
            padding: 8px 14px;
            border-radius: 8px;
            font-size: 13px;
            font-weight: 700;
            cursor: pointer;
            flex-shrink: 0;
            min-height: 40px;
            transition: background 0.15s;
          }

          .btn-mobile-view-cart:hover {
            background: #059669;
          }

          /* Cart Drawer Overlay & Container */
          .cart-drawer-backdrop {
            display: block;
            position: fixed;
            inset: 0;
            background: rgba(15, 23, 42, 0.6);
            backdrop-filter: blur(4px);
            z-index: 998;
          }

          .cart-column {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            height: 90vh;
            max-height: 90vh;
            border-radius: 16px 16px 0 0;
            z-index: 999;
            box-shadow: 0 -10px 30px rgba(0, 0, 0, 0.3);
            transform: translateY(105%);
            transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
            display: flex;
            flex-direction: column;
          }

          .cart-column.cart-drawer-open {
            transform: translateY(0);
          }

          .btn-close-cart-drawer {
            display: flex;
          }

          .payment-tabs {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        /* MOBILE (<600px) */
        @media (max-width: 599px) {
          .product-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 8px;
          }

          .card-thumb-wrapper {
            aspect-ratio: 16 / 11;
          }

          .scan-btn-label {
            display: none;
          }

          .btn-camera-scan {
            padding: 8px 10px;
          }

          .btn-top-cart {
            padding: 8px 10px;
          }

          .pos-search-input {
            font-size: 13px;
          }

          .cart-column {
            height: 94vh;
            max-height: 94vh;
          }

          .mobile-cart-bar {
            bottom: 66px;
            left: 8px;
            right: 8px;
            padding: 6px 10px;
          }

          .btn-mobile-view-cart {
            padding: 7px 10px;
            font-size: 12px;
          }
        }

        /* VERY SMALL MOBILE (<380px) */
        @media (max-width: 379px) {
          .product-grid {
            grid-template-columns: repeat(1, minmax(0, 1fr));
            gap: 8px;
          }

          .pos-search-box {
            padding: 0;
          }

          .pos-search-input {
            font-size: 12px;
          }

          .cat-chip {
            padding: 5px 10px;
            font-size: 11px;
          }

          .cart-column {
            height: 100vh;
            max-height: 100vh;
            border-radius: 0;
          }

          .denom-btn {
            flex: 1 1 calc(50% - 4px);
          }

          .btn-complete-sale {
            font-size: 13px;
            padding: 10px;
          }
        }

        /* ============================================================
           DARK THEME OVERRIDES
           ============================================================ */
        :global([data-theme="dark"]) .pos-catalog-panel,
        :global([data-theme="dark"]) .cart-column {
          background: #111827 !important;
          border-color: #1f2937 !important;
        }

        :global([data-theme="dark"]) .catalog-toolbar,
        :global([data-theme="dark"]) .cart-header,
        :global([data-theme="dark"]) .cart-calculations {
          background: #090d16 !important;
          border-color: #1f2937 !important;
        }

        :global([data-theme="dark"]) .pos-search-box {
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
        }

        :global([data-theme="dark"]) .search-box-pos,
        :global([data-theme="dark"]) .cust-input-group,
        :global([data-theme="dark"]) .cash-tender-area,
        :global([data-theme="dark"]) .upi-qr-box {
          background: #1e293b !important;
          border-color: #374151 !important;
        }

        :global([data-theme="dark"]) .pos-search-input,
        :global([data-theme="dark"]) .search-input-pos,
        :global([data-theme="dark"]) .customer-select,
        :global([data-theme="dark"]) .tender-input,
        :global([data-theme="dark"]) .disc-input {
          color: #f8fafc !important;
          background: transparent !important;
        }

        :global([data-theme="dark"]) .product-card {
          background: #1e293b !important;
          border-color: #374151 !important;
        }

        :global([data-theme="dark"]) .card-thumb-wrapper {
          background: #0f172a !important;
        }

        :global([data-theme="dark"]) .card-prod-title,
        :global([data-theme="dark"]) .card-price,
        :global([data-theme="dark"]) .cart-item-name,
        :global([data-theme="dark"]) .cart-title-heading,
        :global([data-theme="dark"]) .total-row,
        :global([data-theme="dark"]) .calc-val,
        :global([data-theme="dark"]) .empty-title {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .card-sku,
        :global([data-theme="dark"]) .cart-item-unit,
        :global([data-theme="dark"]) .calc-label,
        :global([data-theme="dark"]) .empty-sub,
        :global([data-theme="dark"]) .empty-catalog {
          color: #94a3b8 !important;
        }

        :global([data-theme="dark"]) .cart-item-row {
          background: #1e293b !important;
          border-color: #374151 !important;
        }

        :global([data-theme="dark"]) .cart-item-qty-controls {
          background: #090d16 !important;
          border-color: #374151 !important;
        }

        :global([data-theme="dark"]) .qty-btn,
        :global([data-theme="dark"]) .qty-val {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .cart-item-total {
          color: #818cf8 !important;
        }

        :global([data-theme="dark"]) .cart-action-btn,
        :global([data-theme="dark"]) .denom-btn,
        :global([data-theme="dark"]) .disc-toggle,
        :global([data-theme="dark"]) .pay-tab,
        :global([data-theme="dark"]) .btn-camera-scan,
        :global([data-theme="dark"]) .btn-close-cart-drawer {
          background: #1e293b !important;
          border-color: #374151 !important;
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .cat-chip,
        :global([data-theme="dark"]) .category-chip {
          background: #1e293b !important;
          border-color: #374151 !important;
          color: #cbd5e1 !important;
        }

        :global([data-theme="dark"]) .cat-active,
        :global([data-theme="dark"]) .chip-active {
          background: #4f46e5 !important;
          border-color: #4f46e5 !important;
          color: #ffffff !important;
        }

        :global([data-theme="dark"]) .btn-add-cust {
          background: #312e81 !important;
          border-color: #4338ca !important;
          color: #c7d2fe !important;
        }

        :global([data-theme="dark"]) .cart-count-pill {
          background: #312e81 !important;
          color: #c7d2fe !important;
        }

        :global([data-theme="dark"]) .customer-udhar-alert {
          background: #451a03 !important;
          border-color: #78350f !important;
          color: #fde68a !important;
        }

        :global([data-theme="dark"]) .variant-modal-box,
        :global([data-theme="dark"]) .modal-box {
          background: #111827 !important;
          border-color: #374151 !important;
        }

        :global([data-theme="dark"]) .variant-header,
        :global([data-theme="dark"]) .modal-header {
          background: #090d16 !important;
          border-color: #1f2937 !important;
        }

        :global([data-theme="dark"]) .variant-title,
        :global([data-theme="dark"]) .modal-title,
        :global([data-theme="dark"]) .var-name {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .modal-close {
          color: #94a3b8 !important;
        }

        :global([data-theme="dark"]) .variant-item-card,
        :global([data-theme="dark"]) .parked-card {
          background: #1e293b !important;
          border-color: #374151 !important;
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .variant-item-card:hover,
        :global([data-theme="dark"]) .parked-card:hover {
          background: #312e81 !important;
          border-color: #6366f1 !important;
        }

        :global([data-theme="dark"]) .mobile-cart-bar {
          background: #1e293b !important;
          border-color: #374151 !important;
        }
      `})]})}function fy(){return L.jsx(y.Suspense,{fallback:L.jsxs(`div`,{style:{padding:`40px`,textAlign:`center`,color:`#64748b`},children:[L.jsx(V.POS,{size:36,color:`#4F46E5`}),L.jsx(`p`,{style:{marginTop:`12px`,fontWeight:`600`},children:`Launching POS Terminal...`})]}),children:L.jsx(dy,{})})}function py({label:e=``,value:t,onChange:n,options:r=[],placeholder:i=`Select option`,size:a=`md`,icon:o=null,minWidth:s=`180px`}){let[c,l]=y.useState(!1),u=y.useRef(null),d=r.find(e=>e.value===t)||{value:t,label:t===`ALL`?i:t};y.useEffect(()=>{let e=e=>{u.current&&!u.current.contains(e.target)&&l(!1)},t=e=>{e.key===`Escape`&&l(!1)};return document.addEventListener(`mousedown`,e),window.addEventListener(`keydown`,t),()=>{document.removeEventListener(`mousedown`,e),window.removeEventListener(`keydown`,t)}},[]);let f=e=>{n(e),l(!1)};return L.jsxs(`div`,{className:`custom-dropdown-container`,ref:u,style:{minWidth:s},children:[e&&L.jsx(`label`,{className:`custom-dropdown-label`,children:e}),L.jsxs(`button`,{type:`button`,className:`dropdown-trigger-btn ${c?`dropdown-open`:``}`,onClick:()=>l(!c),"aria-haspopup":`listbox`,"aria-expanded":c,children:[L.jsxs(`div`,{className:`trigger-left`,children:[o&&L.jsx(`span`,{className:`trigger-icon`,children:o}),d?.icon&&L.jsx(`span`,{className:`trigger-icon`,children:d.icon}),L.jsx(`span`,{className:`trigger-label`,children:d.label||i})]}),L.jsxs(`div`,{className:`trigger-right`,children:[d.badge&&L.jsx(`span`,{className:`trigger-badge`,style:{backgroundColor:d.badgeColor||`rgba(79, 70, 229, 0.1)`,color:d.badgeColor?`#ffffff`:`#4f46e5`},children:d.badge}),L.jsx(`span`,{className:`chevron-icon ${c?`chevron-rotated`:``}`,children:L.jsx(`svg`,{viewBox:`0 0 24 24`,width:`14`,height:`14`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.5`,strokeLinecap:`round`,strokeLinejoin:`round`,children:L.jsx(`path`,{d:`m6 9 6 6 6-6`})})})]})]}),c&&L.jsx(`div`,{className:`dropdown-menu-popover`,role:`listbox`,children:L.jsx(`div`,{className:`dropdown-options-scroll`,children:r.map(e=>{let n=e.value===t;return L.jsxs(`button`,{type:`button`,className:`dropdown-opt-item ${n?`opt-selected`:``}`,onClick:()=>f(e.value),role:`option`,"aria-selected":n,children:[L.jsxs(`div`,{className:`opt-main`,children:[e.icon&&L.jsx(`span`,{className:`opt-icon`,children:e.icon}),L.jsxs(`div`,{className:`opt-text-block`,children:[L.jsx(`span`,{className:`opt-title`,children:e.label}),e.sub&&L.jsx(`span`,{className:`opt-sub`,children:e.sub})]})]}),L.jsxs(`div`,{className:`opt-right`,children:[e.badge&&L.jsx(`span`,{className:`opt-badge`,style:{backgroundColor:e.badgeColor||`#eef2ff`,color:e.badgeColor?`#ffffff`:`#4f46e5`},children:e.badge}),n&&L.jsx(`span`,{className:`opt-check`,children:L.jsx(`svg`,{viewBox:`0 0 24 24`,width:`14`,height:`14`,fill:`none`,stroke:`#4f46e5`,strokeWidth:`3`,strokeLinecap:`round`,strokeLinejoin:`round`,children:L.jsx(`polyline`,{points:`20 6 9 17 4 12`})})})]})]},String(e.value))})})}),L.jsx(`style`,{jsx:!0,children:`
        .custom-dropdown-container {
          position: relative;
          display: inline-flex;
          flex-direction: column;
          gap: 4px;
        }

        .custom-dropdown-label {
          font-size: 11px;
          font-weight: 700;
          color: var(--text-muted, #64748b);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .dropdown-trigger-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          background: var(--bg-card, #ffffff);
          border: 1.5px solid var(--border-subtle, #cbd5e1);
          border-radius: 8px;
          padding: 8px 12px;
          font-size: 13px;
          font-weight: 600;
          color: var(--text-main, #0f172a);
          cursor: pointer;
          transition: all 0.15s ease-in-out;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
          width: 100%;
        }

        .dropdown-trigger-btn:hover {
          border-color: var(--primary, #4f46e5);
          background: var(--bg-hover, #f8fafc);
        }

        .dropdown-open {
          border-color: var(--primary, #4f46e5) !important;
          box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.15) !important;
        }

        .trigger-left {
          display: flex;
          align-items: center;
          gap: 8px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .trigger-icon {
          display: flex;
          align-items: center;
          font-size: 14px;
          color: #64748b;
        }

        .trigger-label {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .trigger-right {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
        }

        .trigger-badge {
          font-size: 10px;
          font-weight: 700;
          padding: 1px 6px;
          border-radius: 4px;
        }

        .chevron-icon {
          display: flex;
          align-items: center;
          color: #94a3b8;
          transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .chevron-rotated {
          transform: rotate(180deg);
          color: var(--primary, #4f46e5);
        }

        .dropdown-menu-popover {
          position: absolute;
          top: calc(100% + 6px);
          left: 0;
          right: 0;
          background: var(--bg-card, #ffffff);
          border: 1px solid var(--border-subtle, #e2e8f0);
          border-radius: 10px;
          box-shadow: 0 12px 28px -4px rgba(0, 0, 0, 0.12), 0 4px 10px -2px rgba(0, 0, 0, 0.05);
          z-index: 1000;
          padding: 6px;
          min-width: 220px;
          animation: popIn 0.15s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes popIn {
          from {
            opacity: 0;
            transform: scale(0.96) translateY(-4px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .dropdown-options-scroll {
          max-height: 260px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .dropdown-opt-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 8px 10px;
          background: transparent;
          border: none;
          border-radius: 6px;
          font-size: 13px;
          font-weight: 500;
          color: var(--text-body, #334155);
          cursor: pointer;
          transition: background 0.12s, color 0.12s;
          text-align: left;
          width: 100%;
        }

        .dropdown-opt-item:hover {
          background: var(--bg-muted, #f1f5f9);
          color: var(--text-main, #0f172a);
        }

        .opt-selected {
          background: var(--primary-light, #eef2ff) !important;
          color: var(--primary, #4f46e5) !important;
          font-weight: 700;
        }

        .opt-main {
          display: flex;
          align-items: center;
          gap: 8px;
          flex: 1;
          overflow: hidden;
        }

        .opt-icon {
          font-size: 14px;
          flex-shrink: 0;
        }

        .opt-text-block {
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .opt-title {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .opt-sub {
          font-size: 10px;
          color: #94a3b8;
        }

        .opt-right {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
        }

        .opt-badge {
          font-size: 10px;
          font-weight: 700;
          padding: 1px 6px;
          border-radius: 4px;
        }

        .opt-check {
          display: flex;
          align-items: center;
        }

        :global([data-theme="dark"]) .dropdown-trigger-btn {
          background: #111827;
          border-color: #374151;
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .dropdown-trigger-btn:hover {
          background: #1e293b;
          border-color: #6366f1;
        }

        :global([data-theme="dark"]) .dropdown-menu-popover {
          background: #111827;
          border-color: #374151;
          box-shadow: 0 14px 30px rgba(0, 0, 0, 0.5);
        }

        :global([data-theme="dark"]) .dropdown-opt-item {
          color: #cbd5e1;
        }

        :global([data-theme="dark"]) .dropdown-opt-item:hover {
          background: #1e293b;
          color: #ffffff;
        }

        :global([data-theme="dark"]) .opt-selected {
          background: #312e81 !important;
          color: #ffffff !important;
        }

        :global([data-theme="dark"]) .opt-selected .opt-title {
          color: #ffffff !important;
          font-weight: 700;
        }

        :global([data-theme="dark"]) .opt-selected .opt-sub {
          color: #c7d2fe !important;
        }

        :global([data-theme="dark"]) .opt-title {
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .opt-sub {
          color: #94a3b8;
        }

        :global([data-theme="dark"]) .custom-dropdown-label {
          color: #94a3b8;
        }

        :global([data-theme="dark"]) .trigger-label {
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .trigger-icon {
          color: #94a3b8;
        }
      `})]})}function my(){let[e,t]=y.useState(null),[n,r]=y.useState(``),[i,a]=y.useState(`ALL`),[o,s]=y.useState(null),[c,l]=y.useState(null),[u,d]=y.useState([]),[f,p]=y.useState(`Defective`),[m,h]=y.useState(!0),[g,_]=y.useState(``);if(y.useEffect(()=>{let e=z();return t(e.getState()),e.subscribe(e=>t({...e}))},[]),!e)return null;let v=z(),b=e.settings?.currency||`₹`,x=e.sales||[],S=n.toLowerCase().trim(),C=x.filter(e=>{let t=!S||e.invoiceNumber.toLowerCase().includes(S)||e.customerName&&e.customerName.toLowerCase().includes(S)||e.cashierName&&e.cashierName.toLowerCase().includes(S),n=i===`ALL`||e.paymentMethod===i;return t&&n}),w=x.reduce((e,t)=>e+(t.grandTotal||0),0),T=e=>{l(e);let t=(e.items||[]).map(e=>({productId:e.productId,productName:e.productName,maxQuantity:e.quantity,returnQuantity:e.quantity,unitPrice:e.unitPrice}));d(t)};return L.jsxs(`div`,{className:`sales-page`,children:[L.jsx(`div`,{className:`page-header`,children:L.jsxs(`div`,{children:[L.jsx(`h1`,{className:`page-title`,children:`Sales History & Invoices`}),L.jsx(`p`,{className:`page-subtitle`,children:`Search invoices, reprint customer thermal receipts, and process product returns or full refunds`})]})}),L.jsxs(`div`,{className:`sales-stats-grid`,children:[L.jsxs(`div`,{className:`retail-card stat-box`,children:[L.jsx(`span`,{className:`stat-label`,children:`Total Invoiced Sales`}),L.jsxs(`span`,{className:`stat-val text-indigo`,children:[b,w.toLocaleString(`en-IN`)]})]}),L.jsxs(`div`,{className:`retail-card stat-box`,children:[L.jsx(`span`,{className:`stat-label`,children:`Total Completed Orders`}),L.jsxs(`span`,{className:`stat-val`,children:[x.length,` transactions`]})]}),L.jsxs(`div`,{className:`retail-card stat-box`,children:[L.jsx(`span`,{className:`stat-label`,children:`Avg Transaction Size`}),L.jsxs(`span`,{className:`stat-val`,children:[b,Math.round(w/Math.max(1,x.length))]})]})]}),L.jsx(`div`,{className:`retail-card filter-bar`,style:{marginTop:`16px`},children:L.jsxs(`div`,{className:`filter-row`,children:[L.jsxs(`div`,{className:`search-box`,children:[L.jsx(V.Search,{size:16,color:`#64748B`}),L.jsx(`input`,{type:`text`,placeholder:`Search invoice number (#INV-1028), customer, or cashier...`,value:n,onChange:e=>r(e.target.value),className:`search-input`})]}),L.jsx(py,{label:`Payment Mode`,value:i,onChange:a,options:[{value:`ALL`,label:`All Payment Methods`,icon:`💳`},{value:`CASH`,label:`Cash Payment`,icon:`💵`,badge:`Instant`},{value:`UPI`,label:`UPI (GPay / PhonePe)`,icon:`📱`,badge:`Zero Fee`,badgeColor:`#10b981`},{value:`CARD`,label:`Debit / Credit Card`,icon:`💳`},{value:`CREDIT`,label:`Customer Udhar (Credit)`,icon:`📒`,badge:`Ledger`,badgeColor:`#f59e0b`}],placeholder:`All Payment Methods`,minWidth:`220px`})]})}),L.jsx(`div`,{className:`retail-table-wrapper`,style:{marginTop:`16px`},children:L.jsxs(`table`,{className:`retail-table`,children:[L.jsx(`thead`,{children:L.jsxs(`tr`,{children:[L.jsx(`th`,{children:`Invoice`}),L.jsx(`th`,{children:`Date & Time`}),L.jsx(`th`,{children:`Customer`}),L.jsx(`th`,{children:`Items`}),L.jsx(`th`,{style:{textAlign:`right`},children:`Subtotal`}),L.jsx(`th`,{style:{textAlign:`right`},children:`Discount`}),L.jsx(`th`,{style:{textAlign:`right`},children:`Tax`}),L.jsx(`th`,{style:{textAlign:`right`},children:`Grand Total`}),L.jsx(`th`,{children:`Payment`}),L.jsx(`th`,{children:`Status`}),L.jsx(`th`,{style:{textAlign:`right`},children:`Actions`})]})}),L.jsx(`tbody`,{children:C.map(e=>L.jsxs(`tr`,{children:[L.jsx(`td`,{children:L.jsxs(`strong`,{style:{color:`#4F46E5`},children:[`#`,e.invoiceNumber]})}),L.jsxs(`td`,{style:{whiteSpace:`nowrap`},children:[L.jsx(`div`,{style:{fontSize:`12px`,fontWeight:`600`},children:new Date(e.date).toLocaleDateString(`en-IN`,{day:`numeric`,month:`short`})}),L.jsx(`div`,{style:{fontSize:`11px`,color:`#64748B`},children:new Date(e.date).toLocaleTimeString(`en-IN`,{hour:`2-digit`,minute:`2-digit`})})]}),L.jsx(`td`,{children:e.customerName||`Walk-in`}),L.jsxs(`td`,{children:[e.items?.length||0,` items`]}),L.jsxs(`td`,{style:{textAlign:`right`},children:[b,e.subtotal?.toFixed(2)]}),L.jsx(`td`,{style:{textAlign:`right`,color:e.discountTotal>0?`#10B981`:`#64748B`},children:e.discountTotal>0?`-${b}${e.discountTotal}`:`—`}),L.jsxs(`td`,{style:{textAlign:`right`},children:[b,e.taxTotal?.toFixed(2)]}),L.jsx(`td`,{style:{textAlign:`right`},children:L.jsxs(`strong`,{style:{fontSize:`14px`,color:`var(--text-main)`},children:[b,e.grandTotal?.toFixed(2)]})}),L.jsx(`td`,{children:L.jsx(`span`,{className:`badge-pill ${e.paymentMethod===`UPI`?`badge-in-stock`:e.paymentMethod===`CASH`?`badge-paid`:e.paymentMethod===`CREDIT`?`badge-low-stock`:`badge-draft`}`,children:e.paymentMethod})}),L.jsx(`td`,{children:L.jsxs(`span`,{className:`badge-pill ${e.status===`REFUNDED`?`badge-out-of-stock`:`badge-completed`}`,children:[`● `,e.status]})}),L.jsx(`td`,{style:{textAlign:`right`},children:L.jsxs(`div`,{style:{display:`flex`,gap:`6px`,justifyContent:`flex-end`},children:[L.jsx(`button`,{className:`btn-secondary`,style:{fontSize:`11px`,padding:`4px 8px`},onClick:()=>s(e),title:`Print / View Receipt`,children:L.jsx(V.Printer,{size:13})}),e.status!==`REFUNDED`&&L.jsxs(`button`,{className:`btn-danger`,style:{fontSize:`11px`,padding:`4px 8px`},onClick:()=>T(e),title:`Process Return / Refund`,children:[L.jsx(V.RotateCcw,{size:13}),` Return`]})]})})]},e.id))})]})}),o&&L.jsx(s1,{sale:o,settings:e.settings,onClose:()=>s(null)}),c&&L.jsx(`div`,{className:`modal-overlay`,onClick:()=>l(null),children:L.jsx(`div`,{className:`modal-box`,onClick:e=>e.stopPropagation(),children:L.jsxs(`form`,{onSubmit:e=>{if(e.preventDefault(),!c)return;let t=0,n=u.filter(e=>e.returnQuantity>0).map(e=>{let n=e.returnQuantity*e.unitPrice;return t+=n,{productId:e.productId,quantity:e.returnQuantity,returnToStock:m,refundAmount:n,reason:f}});n.length===0?alert(`No items selected for return.`):(v.processReturn({invoiceNumber:c.invoiceNumber,items:n,refundTotal:t,refundMethod:c.paymentMethod,notes:g}),l(null),alert(`Refund of ${b}${t} processed for #${c.invoiceNumber}!`))},children:[L.jsxs(`div`,{className:`modal-header`,children:[L.jsxs(`h3`,{className:`modal-title`,children:[`Return & Refund: Invoice #`,c.invoiceNumber]}),L.jsx(`button`,{type:`button`,className:`modal-close`,onClick:()=>l(null),children:`✕`})]}),L.jsxs(`div`,{className:`modal-body`,style:{padding:`16px`,display:`flex`,flexDirection:`column`,gap:`12px`},children:[L.jsxs(`div`,{style:{background:`var(--bg-muted)`,padding:`10px`,borderRadius:`6px`,fontSize:`12px`,border:`1px solid var(--border-subtle)`},children:[L.jsxs(`div`,{children:[L.jsx(`strong`,{children:`Customer:`}),` `,c.customerName]}),L.jsxs(`div`,{children:[L.jsx(`strong`,{children:`Total Paid:`}),` `,b,c.grandTotal,` (`,c.paymentMethod,`)`]})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Return Reason`}),L.jsxs(`select`,{value:f,onChange:e=>p(e.target.value),className:`form-select`,children:[L.jsx(`option`,{value:`Defective`,children:`○ Defective / Damaged Item`}),L.jsx(`option`,{value:`Wrong Item`,children:`○ Wrong item delivered / billed`}),L.jsx(`option`,{value:`Customer Changed Mind`,children:`○ Customer changed mind`})]})]}),L.jsxs(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[L.jsx(`input`,{type:`checkbox`,id:`retStock`,checked:m,onChange:e=>h(e.target.checked)}),L.jsx(`label`,{htmlFor:`retStock`,style:{fontSize:`12px`,fontWeight:`600`,color:`var(--text-main)`,cursor:`pointer`},children:`Restock items into Inventory automatically`})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Return Note`}),L.jsx(`input`,{type:`text`,placeholder:`e.g. Unopened item returned by customer`,value:g,onChange:e=>_(e.target.value),className:`form-input`})]}),L.jsx(`button`,{type:`submit`,className:`btn-danger`,style:{justifyContent:`center`,padding:`10px`},children:`Process Refund & Write Stock Action`})]})]})})}),L.jsx(`style`,{jsx:!0,children:`
        .sales-page {
          display: flex;
          flex-direction: column;
        }

        .sales-stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
        }

        .stat-box {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .stat-label {
          font-size: 11px;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
        }

        .stat-val {
          font-size: 22px;
          font-weight: 800;
          color: #0f172a;
        }

        .text-indigo { color: #4f46e5; }

        .filter-bar {
          padding: 14px 18px;
        }

        .filter-row {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .search-box {
          flex: 1;
          min-width: 260px;
          display: flex;
          align-items: center;
          gap: 8px;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          padding: 7px 12px;
          border-radius: 8px;
        }

        .search-input {
          flex: 1;
          border: none;
          outline: none;
          font-size: 13px;
        }

        .filter-item {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .filter-label {
          font-size: 12px;
          font-weight: 600;
          color: #64748b;
          white-space: nowrap;
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 16px;
        }

        .modal-box {
          background: #ffffff;
          border-radius: 12px;
          max-width: 480px;
          width: 100%;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }

        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 18px;
          background: #f8fafc;
          border-bottom: 1px solid #e2e8f0;
        }

        .modal-title {
          font-size: 14px;
          font-weight: 700;
          color: #0f172a;
        }

        .modal-close {
          background: transparent;
          border: none;
          color: #64748b;
          cursor: pointer;
        }
      `})]})}function hy(){let[e,t]=y.useState(null),[n,r]=y.useState(``),[i,a]=y.useState(!1),[o,s]=y.useState(null),[c,l]=y.useState(null),[u,d]=y.useState(``),[f,p]=y.useState(`UPI`),[m,h]=y.useState(``),[g,_]=y.useState({name:``,phone:``,email:``,address:``,openingBalance:0,creditLimit:5e3,notes:``});if(y.useEffect(()=>{let e=z();return t(e.getState()),e.subscribe(e=>t({...e}))},[]),!e)return null;let v=z(),b=e.settings?.currency||`₹`,x=e.customers||[],S=e.udharTransactions||[],C=e.settings?.shopName||`ShopSavy`,w=n.toLowerCase().trim(),T=x.filter(e=>!w||e.name.toLowerCase().includes(w)||e.phone.includes(w)||e.email&&e.email.toLowerCase().includes(w)),E=x.reduce((e,t)=>e+(t.outstandingBalance||0),0),D=e=>{e.preventDefault(),g.name.trim()&&(v.addCustomer(g),a(!1),_({name:``,phone:``,email:``,address:``,openingBalance:0,creditLimit:5e3,notes:``}))},ee=e=>{e.preventDefault(),o&&u&&(v.recordUdharPayment(o.id,Number(u),f,m),s(null),d(``),h(``))},O=t=>{let n=encodeURIComponent(`Namaste ${t.name},

This is a friendly reminder from *${C}* regarding your pending store balance.

*Pending Balance Due: ${b}${t.outstandingBalance}*

You can clear your balance via UPI to *${e.settings?.upiId||`shopsavy@upi`}* or visit the store.

Thank you for shopping with us!`),r=(t.phone||``).replace(/\D/g,``);window.open(`https://wa.me/91${r}?text=${n}`,`_blank`)};return L.jsxs(`div`,{className:`customers-page`,children:[L.jsxs(`div`,{className:`page-header`,children:[L.jsxs(`div`,{children:[L.jsx(`h1`,{className:`page-title`,children:`Customers & Udhar (Credit) Ledger`}),L.jsx(`p`,{className:`page-subtitle`,children:`Manage customer credit, record Udhar repayments, generate account statements, and send 1-click WhatsApp reminders`})]}),L.jsxs(`button`,{className:`btn-primary`,onClick:()=>a(!0),children:[L.jsx(V.Plus,{size:16}),` Register Customer`]})]}),L.jsxs(`div`,{className:`cust-stats-grid`,children:[L.jsxs(`div`,{className:`retail-card stat-box`,children:[L.jsx(`span`,{className:`stat-label`,children:`Total Registered Customers`}),L.jsxs(`span`,{className:`stat-val`,children:[x.length,` accounts`]})]}),L.jsxs(`div`,{className:`retail-card stat-box`,children:[L.jsx(`span`,{className:`stat-label`,children:`Total Pending Udhar in Market`}),L.jsxs(`span`,{className:`stat-val text-amber`,children:[b,E.toLocaleString(`en-IN`)]})]}),L.jsxs(`div`,{className:`retail-card stat-box`,children:[L.jsx(`span`,{className:`stat-label`,children:`Total Loyalty Points Distributed`}),L.jsxs(`span`,{className:`stat-val text-indigo`,children:[x.reduce((e,t)=>e+(t.loyaltyPoints||0),0),` pts`]})]})]}),L.jsx(`div`,{className:`retail-card search-card`,style:{marginTop:`16px`},children:L.jsxs(`div`,{className:`search-box`,children:[L.jsx(V.Search,{size:16,color:`#64748B`}),L.jsx(`input`,{type:`text`,placeholder:`Search customer by name, mobile number, or email...`,value:n,onChange:e=>r(e.target.value),className:`search-input`})]})}),L.jsx(`div`,{className:`cust-grid`,style:{marginTop:`16px`},children:T.map(e=>L.jsxs(`div`,{className:`retail-card customer-card`,children:[L.jsxs(`div`,{className:`cust-top`,children:[L.jsxs(`div`,{children:[L.jsx(`h3`,{className:`cust-name`,children:e.name}),L.jsxs(`span`,{className:`cust-phone`,children:[`📞 `,e.phone||`No phone`]})]}),L.jsxs(`span`,{className:`loyalty-badge`,children:[`⭐ `,e.loyaltyPoints||0,` pts`]})]}),L.jsxs(`div`,{className:`cust-metrics-box`,children:[L.jsxs(`div`,{className:`m-row`,children:[L.jsx(`span`,{className:`m-lbl`,children:`Total Purchases:`}),L.jsxs(`span`,{className:`m-val`,children:[b,(e.totalPurchases||0).toLocaleString(`en-IN`)]})]}),L.jsxs(`div`,{className:`m-row`,children:[L.jsx(`span`,{className:`m-lbl`,children:`Total Bills / Orders:`}),L.jsxs(`span`,{className:`m-val`,children:[e.orderCount||0,` orders`]})]}),L.jsxs(`div`,{className:`m-row`,children:[L.jsx(`span`,{className:`m-lbl`,children:`Credit Limit:`}),L.jsxs(`span`,{className:`m-val`,children:[b,(e.creditLimit||5e3).toLocaleString(`en-IN`)]})]}),e.address&&L.jsxs(`div`,{className:`m-row`,children:[L.jsx(`span`,{className:`m-lbl`,children:`Address:`}),L.jsx(`span`,{className:`m-val`,style:{maxWidth:`160px`,overflow:`hidden`,textOverflow:`ellipsis`,whiteSpace:`nowrap`},children:e.address})]})]}),L.jsxs(`div`,{className:`udhar-balance-section`,children:[L.jsxs(`div`,{className:`bal-group`,children:[L.jsx(`span`,{className:`bal-lbl`,children:`Outstanding Udhar Balance`}),L.jsxs(`span`,{className:`bal-val ${e.outstandingBalance>0?`text-amber`:`text-success`}`,children:[b,(e.outstandingBalance||0).toLocaleString(`en-IN`)]})]}),L.jsxs(`div`,{className:`cust-actions-row`,children:[L.jsx(`button`,{className:`btn-secondary`,style:{fontSize:`11px`,padding:`5px 8px`},onClick:()=>l(e),children:`Statement`}),e.outstandingBalance>0&&L.jsxs(L.Fragment,{children:[L.jsxs(`button`,{className:`btn-whatsapp-sm`,onClick:()=>O(e),title:`Send WhatsApp Reminder`,children:[L.jsx(V.Share2,{size:13}),` Reminder`]}),L.jsx(`button`,{className:`btn-primary`,style:{fontSize:`11px`,padding:`5px 10px`},onClick:()=>s(e),children:`Receive Pay`})]})]})]})]},e.id))}),c&&L.jsx(`div`,{className:`modal-overlay`,onClick:()=>l(null),children:L.jsxs(`div`,{className:`modal-box-large`,onClick:e=>e.stopPropagation(),children:[L.jsxs(`div`,{className:`modal-header`,children:[L.jsxs(`h3`,{className:`modal-title`,children:[`Udhar Account Statement: `,c.name]}),L.jsx(`button`,{className:`modal-close`,onClick:()=>l(null),children:`✕`})]}),L.jsxs(`div`,{className:`modal-scroll-body`,children:[L.jsxs(`div`,{style:{display:`flex`,justifyContent:`space-between`,background:`var(--bg-muted)`,padding:`12px`,borderRadius:`8px`,marginBottom:`16px`,border:`1px solid var(--border-subtle)`},children:[L.jsxs(`div`,{children:[L.jsx(`strong`,{children:`Customer:`}),` `,c.name,` (`,c.phone,`)`]}),L.jsxs(`div`,{children:[L.jsx(`strong`,{children:`Current Outstanding:`}),` `,L.jsxs(`span`,{style:{color:`#d97706`,fontSize:`16px`,fontWeight:`800`},children:[b,c.outstandingBalance.toLocaleString(`en-IN`)]})]})]}),L.jsxs(`table`,{className:`retail-table`,style:{fontSize:`12px`},children:[L.jsx(`thead`,{children:L.jsxs(`tr`,{children:[L.jsx(`th`,{children:`Date`}),L.jsx(`th`,{children:`Type`}),L.jsx(`th`,{children:`Reference`}),L.jsx(`th`,{children:`Notes`}),L.jsx(`th`,{style:{textAlign:`right`},children:`Amount`}),L.jsx(`th`,{style:{textAlign:`right`},children:`Balance`})]})}),L.jsx(`tbody`,{children:S.filter(e=>e.customerId===c.id).map(e=>L.jsxs(`tr`,{children:[L.jsx(`td`,{children:new Date(e.date).toLocaleDateString()}),L.jsx(`td`,{children:L.jsx(`span`,{className:`badge-pill ${e.type===`CREDIT_PURCHASE`?`badge-low-stock`:e.type===`PAYMENT_RECEIVED`?`badge-paid`:`badge-draft`}`,children:e.type})}),L.jsx(`td`,{children:e.reference||`—`}),L.jsx(`td`,{children:e.notes||`—`}),L.jsx(`td`,{style:{textAlign:`right`},children:L.jsxs(`strong`,{style:{color:e.amount<0?`#10B981`:`#D97706`},children:[e.amount<0?`-`:`+`,b,Math.abs(e.amount).toLocaleString(`en-IN`)]})}),L.jsx(`td`,{style:{textAlign:`right`},children:L.jsxs(`strong`,{children:[b,e.balanceAfter.toLocaleString(`en-IN`)]})})]},e.id))})]})]})]})}),o&&L.jsx(`div`,{className:`modal-overlay`,onClick:()=>s(null),children:L.jsx(`div`,{className:`modal-box`,onClick:e=>e.stopPropagation(),children:L.jsxs(`form`,{onSubmit:ee,children:[L.jsxs(`div`,{className:`modal-header`,children:[L.jsxs(`h3`,{className:`modal-title`,children:[`Record Repayment: `,o.name]}),L.jsx(`button`,{type:`button`,className:`modal-close`,onClick:()=>s(null),children:`✕`})]}),L.jsxs(`div`,{className:`modal-body`,style:{padding:`16px`,display:`flex`,flexDirection:`column`,gap:`12px`},children:[L.jsxs(`div`,{style:{background:`var(--bg-muted)`,padding:`10px`,borderRadius:`6px`,border:`1px solid var(--border-subtle)`},children:[L.jsx(`span`,{style:{fontSize:`12px`,color:`var(--text-muted)`},children:`Current Balance Due:`}),L.jsxs(`div`,{style:{fontSize:`18px`,fontWeight:`800`,color:`#d97706`},children:[b,o.outstandingBalance.toLocaleString(`en-IN`)]})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Payment Amount Received (₹) *`}),L.jsx(`input`,{type:`number`,required:!0,min:1,max:o.outstandingBalance,placeholder:`e.g. 500`,value:u,onChange:e=>d(e.target.value),className:`form-input`,autoFocus:!0})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Payment Mode`}),L.jsxs(`select`,{value:f,onChange:e=>p(e.target.value),className:`form-select`,children:[L.jsx(`option`,{value:`UPI`,children:`UPI (GPay / PhonePe / Paytm)`}),L.jsx(`option`,{value:`Cash`,children:`Cash`}),L.jsx(`option`,{value:`Bank Transfer`,children:`Bank Transfer`}),L.jsx(`option`,{value:`Cheque`,children:`Cheque`})]})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Notes / Remarks`}),L.jsx(`input`,{type:`text`,placeholder:`e.g. Cleared August grocery credit`,value:m,onChange:e=>h(e.target.value),className:`form-input`})]}),L.jsx(`button`,{type:`submit`,className:`btn-primary`,style:{justifyContent:`center`},children:`Confirm Payment & Update Udhar Balance`})]})]})})}),i&&L.jsx(`div`,{className:`modal-overlay`,onClick:()=>a(!1),children:L.jsx(`div`,{className:`modal-box`,onClick:e=>e.stopPropagation(),children:L.jsxs(`form`,{onSubmit:D,children:[L.jsxs(`div`,{className:`modal-header`,children:[L.jsx(`h3`,{className:`modal-title`,children:`Register Customer Profile`}),L.jsx(`button`,{type:`button`,className:`modal-close`,onClick:()=>a(!1),children:`✕`})]}),L.jsxs(`div`,{className:`modal-body`,style:{padding:`16px`,display:`flex`,flexDirection:`column`,gap:`10px`},children:[L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Customer Name *`}),L.jsx(`input`,{type:`text`,required:!0,placeholder:`e.g. Rahul Sharma`,value:g.name,onChange:e=>_({...g,name:e.target.value}),className:`form-input`})]}),L.jsxs(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:`10px`},children:[L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Mobile Number`}),L.jsx(`input`,{type:`tel`,placeholder:`9876500001`,value:g.phone,onChange:e=>_({...g,phone:e.target.value}),className:`form-input`})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Email`}),L.jsx(`input`,{type:`email`,placeholder:`rahul@example.com`,value:g.email,onChange:e=>_({...g,email:e.target.value}),className:`form-input`})]})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Address / Colony`}),L.jsx(`input`,{type:`text`,placeholder:`Flat 302, Arera Colony, Bhopal`,value:g.address,onChange:e=>_({...g,address:e.target.value}),className:`form-input`})]}),L.jsxs(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:`10px`},children:[L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Credit Limit (₹)`}),L.jsx(`input`,{type:`number`,value:g.creditLimit,onChange:e=>_({...g,creditLimit:Number(e.target.value)}),className:`form-input`})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Opening Udhar Due (₹)`}),L.jsx(`input`,{type:`number`,value:g.openingBalance,onChange:e=>_({...g,openingBalance:Number(e.target.value)}),className:`form-input`})]})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Customer Notes`}),L.jsx(`input`,{type:`text`,placeholder:`e.g. Regular monthly buyer`,value:g.notes,onChange:e=>_({...g,notes:e.target.value}),className:`form-input`})]}),L.jsx(`button`,{type:`submit`,className:`btn-primary`,style:{justifyContent:`center`,marginTop:`6px`},children:`Save Customer`})]})]})})}),L.jsx(`style`,{jsx:!0,children:`
        .customers-page {
          display: flex;
          flex-direction: column;
        }

        .cust-stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
        }

        .stat-box {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .stat-label {
          font-size: 11px;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
        }

        .stat-val {
          font-size: 22px;
          font-weight: 800;
          color: #0f172a;
        }

        .text-amber { color: #d97706; }
        .text-indigo { color: #4f46e5; }
        .text-success { color: #10b981; }

        .search-card {
          padding: 12px 16px;
        }

        .search-box {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .search-input {
          flex: 1;
          border: none;
          outline: none;
          font-size: 13px;
        }

        .cust-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 16px;
        }

        .customer-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 12px;
        }

        .cust-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
        }

        .cust-name {
          font-size: 15px;
          font-weight: 700;
          color: #0f172a;
        }

        .cust-phone {
          font-size: 12px;
          color: #64748b;
        }

        .loyalty-badge {
          font-size: 11px;
          font-weight: 700;
          color: #4f46e5;
          background: #eef2ff;
          padding: 2px 6px;
          border-radius: 4px;
        }

        .cust-metrics-box {
          background: #f8fafc;
          border-radius: 8px;
          padding: 8px 12px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .m-row {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
        }

        .m-lbl { color: #64748b; }
        .m-val { font-weight: 600; color: #1e293b; }

        .udhar-balance-section {
          border-top: 1px solid #e2e8f0;
          padding-top: 10px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .bal-group {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .bal-lbl {
          font-size: 11px;
          font-weight: 600;
          color: #64748b;
        }

        .bal-val {
          font-size: 16px;
          font-weight: 800;
        }

        .cust-actions-row {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 6px;
        }

        .btn-whatsapp-sm {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: #10b981;
          color: #ffffff;
          border: none;
          padding: 5px 8px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
        }

        /* Modals */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 16px;
        }

        .modal-box-large {
          background: #ffffff;
          border-radius: 12px;
          max-width: 680px;
          width: 100%;
          max-height: 90vh;
          display: flex;
          flex-direction: column;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          overflow: hidden;
        }

        .modal-box {
          background: #ffffff;
          border-radius: 12px;
          max-width: 480px;
          width: 100%;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }

        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 18px;
          background: #f8fafc;
          border-bottom: 1px solid #e2e8f0;
        }

        .modal-title {
          font-size: 14px;
          font-weight: 700;
          color: #0f172a;
        }

        .modal-close {
          background: transparent;
          border: none;
          color: #64748b;
          cursor: pointer;
        }

        .modal-scroll-body {
          padding: 20px;
          overflow-y: auto;
          flex: 1;
        }
      `})]})}function gy({src:e,alt:t,className:n=``,style:r={}}){let[i,a]=y.useState(!e);return y.useEffect(()=>{a(!e)},[e]),i||!e?L.jsxs(`div`,{className:`img-fallback-container ${n}`,style:r,children:[L.jsx(V.Package,{size:28,color:`#64748B`}),L.jsx(`span`,{className:`fallback-caption`,children:`Image unavailable`})]}):L.jsx(`img`,{src:e,alt:t||`Product`,className:n,style:r,onError:()=>a(!0),loading:`lazy`})}function _y(){let[e,t]=y.useState(null),[n,r]=y.useState(``),[i,a]=y.useState(`ALL`),[o,s]=y.useState(`ALL`),[c,l]=y.useState(`CARDS`),[u,d]=y.useState(!1),[f,p]=y.useState(null),[m,h]=y.useState(null),[g,_]=y.useState(null),[v,b]=y.useState(12),[x,S]=y.useState({name:``,sku:``,barcode:``,category:`cat_staples`,brand:``,description:``,image:``,purchasePrice:0,sellingPrice:0,mrp:0,taxRate:5,stock:0,minStock:10,reorderQuantity:30,unit:`pcs`,supplierId:``,location:``,hasVariants:!1,variants:[]}),C=y.useRef(null);if(y.useEffect(()=>{let e=z();return t(e.getState()),e.subscribe(e=>t({...e}))},[]),!e)return null;let w=z(),T=e.settings?.currency||`₹`,E=e.products||[],D=e.categories||[],ee=e.suppliers||[],O=w.can(`VIEW_COST_PRICE`),k=w.can(`EDIT_PRICES`),A=E.length,te=E.filter(e=>e.stock>(e.minStock||10)).length,ne=E.filter(e=>e.stock>0&&e.stock<=(e.minStock||10)).length,j=E.filter(e=>e.stock<=0).length,M=n.toLowerCase().trim(),N=E.filter(e=>{let t=!M||e.name?.toLowerCase().includes(M)||e.sku?.toLowerCase().includes(M)||e.barcode&&e.barcode.includes(M)||e.brand&&e.brand.toLowerCase().includes(M),n=i===`ALL`||e.category===i,r=!0;return o===`IN_STOCK`?r=e.stock>(e.minStock||10):o===`LOW_STOCK`?r=e.stock>0&&e.stock<=(e.minStock||10):o===`OUT_OF_STOCK`&&(r=e.stock<=0),t&&n&&r}),re=()=>{r(``),a(`ALL`),s(`ALL`)},P=()=>{p(null),S({name:``,sku:`SKU-${Date.now().toString().slice(-4)}`,barcode:`${Math.floor(1e12+Math.random()*9e12)}`,category:D[0]?.id||`cat_staples`,brand:``,description:``,image:``,purchasePrice:0,sellingPrice:0,mrp:0,taxRate:5,stock:0,minStock:10,reorderQuantity:30,unit:`pcs`,supplierId:ee[0]?.id||``,location:`Aisle 1`,hasVariants:!1,variants:[]}),d(!0)},ie=e=>{p(e),S({name:e.name||``,sku:e.sku||``,barcode:e.barcode||``,category:e.category||D[0]?.id,brand:e.brand||``,description:e.description||``,image:e.image||``,purchasePrice:e.purchasePrice||0,sellingPrice:e.sellingPrice||0,mrp:e.mrp||e.sellingPrice||0,taxRate:e.taxRate||0,stock:e.stock||0,minStock:e.minStock||10,reorderQuantity:e.reorderQuantity||30,unit:e.unit||`pcs`,supplierId:e.supplierId||``,location:e.location||``,hasVariants:!!e.hasVariants,variants:e.variants||[]}),d(!0)},ae=e=>{e.preventDefault(),x.name.trim()&&(f?w.updateProduct(f.id,x):w.addProduct(x),d(!1))},F=e=>{confirm(`Are you sure you want to delete "${e.name}"?`)&&(w.deleteProduct(e.id),m?.id===e.id&&h(null))},I=()=>{let e={id:`var_${Date.now()}`,sku:`${x.sku||`SKU`}-V${x.variants.length+1}`,name:`Standard Variant`,barcode:`${Math.floor(1e12+Math.random()*9e12)}`,purchasePrice:x.purchasePrice,sellingPrice:x.sellingPrice,stock:5};S({...x,variants:[...x.variants,e]})},oe=(e,t,n)=>{let r=[...x.variants];r[e]={...r[e],[t]:n},S({...x,variants:r})},se=e=>{S({...x,variants:x.variants.filter((t,n)=>n!==e)})};return L.jsxs(`div`,{className:`products-container`,children:[L.jsxs(`header`,{className:`inventory-header`,children:[L.jsxs(`div`,{className:`header-text-block`,children:[L.jsxs(`div`,{className:`title-row`,children:[L.jsx(`h1`,{className:`inventory-title`,children:`Products`}),L.jsxs(`span`,{className:`inventory-stat-badge`,children:[L.jsx(`strong`,{children:A}),` products •`,` `,L.jsxs(`span`,{className:ne>0?`stat-warn`:``,children:[ne,` low stock`]}),j>0&&L.jsxs(L.Fragment,{children:[` • `,L.jsxs(`span`,{className:`stat-danger`,children:[j,` out of stock`]})]})]})]}),L.jsx(`p`,{className:`inventory-subtitle`,children:`Manage catalogue, stock thresholds, barcodes, supplier purchasing, and multi-store inventory`})]}),L.jsxs(`div`,{className:`header-actions-group`,children:[L.jsxs(`button`,{className:`btn-action-neutral`,onClick:()=>{let e=[`Product Name`,`SKU`,`Barcode`,`Category`,`Brand`,`Cost Price`,`Selling Price`,`MRP`,`Tax Rate %`,`Stock`,`Min Stock`,`Unit`,`Location`],t=E.map(e=>[`"${e.name}"`,`"${e.sku}"`,`"${e.barcode}"`,`"${D.find(t=>t.id===e.category)?.name||e.category}"`,`"${e.brand||``}"`,e.purchasePrice,e.sellingPrice,e.mrp,e.taxRate,e.stock,e.minStock,e.unit,`"${e.location||``}"`]),n=`data:text/csv;charset=utf-8,`+[e.join(`,`),...t.map(e=>e.join(`,`))].join(`
`),r=document.createElement(`a`);r.setAttribute(`href`,encodeURI(n)),r.setAttribute(`download`,`shopsavy_inventory_${new Date().toISOString().split(`T`)[0]}.csv`),document.body.appendChild(r),r.click(),r.remove()},title:`Export inventory to CSV`,children:[L.jsx(V.Download,{size:15}),` `,L.jsx(`span`,{children:`Export CSV`})]}),L.jsxs(`button`,{className:`btn-action-neutral`,onClick:()=>{C.current?.click()},title:`Import products from CSV`,children:[L.jsx(V.Upload,{size:15}),` `,L.jsx(`span`,{children:`Import`})]}),L.jsx(`input`,{type:`file`,ref:C,onChange:e=>{let t=e.target.files?.[0];if(!t)return;let n=new FileReader;n.onload=e=>{let t=e.target?.result;if(typeof t==`string`){let e=t.split(`
`).filter(e=>e.trim()),n=0;for(let t=1;t<e.length;t++){let r=e[t].split(`,`).map(e=>e.replace(/^"|"$/g,``).trim());r[0]&&r[5]&&(w.addProduct({name:r[0],sku:r[1]||`SKU-${Date.now()}-${t}`,barcode:r[2]||`${Math.floor(1e12+Math.random()*9e12)}`,purchasePrice:Number(r[5])||0,sellingPrice:Number(r[6])||0,mrp:Number(r[7])||Number(r[6])||0,stock:Number(r[9])||10,unit:r[11]||`pcs`}),n++)}alert(`Successfully imported ${n} products into your catalogue!`)}},n.readAsText(t)},accept:`.csv`,style:{display:`none`}}),k&&L.jsxs(`button`,{className:`btn-action-primary`,onClick:P,children:[L.jsx(V.Plus,{size:16}),` `,L.jsx(`span`,{children:`Add Product`})]})]})]}),L.jsxs(`div`,{className:`inventory-toolbar`,children:[L.jsxs(`div`,{className:`search-field-wrapper`,children:[L.jsx(V.Search,{size:16,className:`search-field-icon`,color:`#94A3B8`}),L.jsx(`input`,{type:`text`,placeholder:`Search products by name, SKU, or barcode...`,value:n,onChange:e=>r(e.target.value),className:`search-field-input`}),n&&L.jsx(`button`,{onClick:()=>r(``),className:`btn-clear-search`,title:`Clear search`,children:`✕`})]}),L.jsxs(`div`,{className:`stock-filter-tabs`,children:[L.jsxs(`button`,{type:`button`,className:`tab-chip ${o===`ALL`?`tab-active`:``}`,onClick:()=>s(`ALL`),children:[`All `,L.jsx(`span`,{className:`chip-count`,children:A})]}),L.jsxs(`button`,{type:`button`,className:`tab-chip ${o===`IN_STOCK`?`tab-active`:``}`,onClick:()=>s(`IN_STOCK`),children:[`In Stock `,L.jsx(`span`,{className:`chip-count chip-ok`,children:te})]}),L.jsxs(`button`,{type:`button`,className:`tab-chip ${o===`LOW_STOCK`?`tab-active`:``}`,onClick:()=>s(`LOW_STOCK`),children:[`Low Stock `,L.jsx(`span`,{className:`chip-count chip-warn`,children:ne})]}),L.jsxs(`button`,{type:`button`,className:`tab-chip ${o===`OUT_OF_STOCK`?`tab-active`:``}`,onClick:()=>s(`OUT_OF_STOCK`),children:[`Out of Stock `,L.jsx(`span`,{className:`chip-count chip-danger`,children:j})]})]}),L.jsxs(`div`,{className:`toolbar-controls-right`,children:[L.jsx(py,{label:``,value:i,onChange:a,options:[{value:`ALL`,label:`All Categories (${D.length})`,icon:`📁`},...D.map(e=>({value:e.id,label:e.name,icon:e.icon||`📦`,badge:`${E.filter(t=>t.category===e.id).length}`}))],placeholder:`All Categories`,minWidth:`175px`}),L.jsxs(`div`,{className:`view-mode-switch`,children:[L.jsx(`button`,{type:`button`,className:`view-btn ${c===`CARDS`?`view-btn-active`:``}`,onClick:()=>l(`CARDS`),title:`Cards Grid View`,"aria-label":`Cards Grid View`,children:L.jsx(V.Grid,{size:16})}),L.jsx(`button`,{type:`button`,className:`view-btn ${c===`TABLE`?`view-btn-active`:``}`,onClick:()=>l(`TABLE`),title:`Table View`,"aria-label":`Table View`,children:L.jsx(V.List,{size:16})})]})]})]}),N.length===0?L.jsxs(`div`,{className:`empty-inventory-state`,children:[L.jsx(`div`,{className:`empty-icon-circle`,children:L.jsx(V.Search,{size:32,color:`#64748B`})}),L.jsx(`h3`,{className:`empty-state-title`,children:`No products found`}),L.jsx(`p`,{className:`empty-state-sub`,children:n?`We couldn't find any products matching "${n}".`:`No products match the selected category or stock filters.`}),L.jsxs(`button`,{type:`button`,onClick:re,className:`btn-action-neutral`,style:{marginTop:`12px`},children:[L.jsx(V.RotateCcw,{size:14}),` `,L.jsx(`span`,{children:`Clear all filters`})]})]}):c===`CARDS`?L.jsx(`div`,{className:`products-grid-layout`,children:N.map(e=>{let t=D.find(t=>t.id===e.category),n=e.stock<=0,r=e.stock>0&&e.stock<=(e.minStock||10),i=`${e.stock} in stock`,a=`badge-healthy`;return n?(i=`Out of stock`,a=`badge-out`):r&&(i=`${e.stock} left`,a=`badge-low`),L.jsxs(`div`,{className:`inventory-card`,children:[L.jsxs(`div`,{className:`card-media-wrapper`,children:[L.jsx(gy,{src:e.image,alt:e.name,className:`card-product-img`}),L.jsx(`span`,{className:`stock-floating-badge ${a}`,children:i}),e.hasVariants&&L.jsx(`span`,{className:`floating-variant-tag`,children:`Variants`}),L.jsxs(`div`,{className:`card-hover-actions`,children:[L.jsxs(`button`,{type:`button`,onClick:()=>h(e),className:`hover-action-btn`,title:`View Details`,children:[L.jsx(V.Eye,{size:14}),` `,L.jsx(`span`,{children:`View`})]}),L.jsx(`button`,{type:`button`,onClick:()=>_(e),className:`hover-action-btn`,title:`Print Barcode`,children:L.jsx(V.Barcode,{size:14})}),k&&L.jsx(`button`,{type:`button`,onClick:()=>ie(e),className:`hover-action-btn`,title:`Edit Product`,children:L.jsx(V.Edit3,{size:14})}),w.can(`DELETE_PRODUCT`)&&L.jsx(`button`,{type:`button`,onClick:()=>F(e),className:`hover-action-btn btn-action-danger`,title:`Delete Product`,children:L.jsx(V.Trash2,{size:14})})]})]}),L.jsxs(`div`,{className:`card-info-block`,onClick:()=>h(e),children:[L.jsxs(`div`,{className:`card-meta-row`,children:[L.jsx(`span`,{className:`card-category-label`,children:t?.name||`General`}),e.brand&&L.jsxs(`span`,{className:`card-brand-label`,children:[`• `,e.brand]})]}),L.jsx(`h3`,{className:`card-title-text`,title:e.name,children:e.name}),L.jsxs(`div`,{className:`card-sku-row`,children:[L.jsx(`span`,{className:`card-sku-code`,children:e.sku}),e.barcode&&L.jsx(`span`,{className:`card-barcode-code`,children:e.barcode})]}),L.jsxs(`div`,{className:`card-footer-row`,children:[L.jsxs(`div`,{className:`price-stack`,children:[L.jsxs(`span`,{className:`card-price-amount`,children:[T,e.sellingPrice]}),e.mrp>e.sellingPrice&&L.jsxs(`span`,{className:`card-mrp-crossed`,children:[T,e.mrp]})]}),L.jsxs(`span`,{className:`card-unit-label`,children:[e.stock,` `,e.unit]})]})]})]},e.id)})}):L.jsx(`div`,{className:`inventory-table-container`,children:L.jsxs(`table`,{className:`inventory-table`,children:[L.jsx(`thead`,{children:L.jsxs(`tr`,{children:[L.jsx(`th`,{style:{width:`320px`},children:`Product`}),L.jsx(`th`,{children:`SKU / Barcode`}),L.jsx(`th`,{children:`Category`}),L.jsx(`th`,{style:{textAlign:`center`},children:`Stock`}),O&&L.jsx(`th`,{children:`Cost`}),L.jsx(`th`,{children:`Selling Price`}),L.jsx(`th`,{children:`MRP`}),L.jsx(`th`,{children:`Status`}),L.jsx(`th`,{style:{textAlign:`right`},children:`Actions`})]})}),L.jsx(`tbody`,{children:N.map(e=>{let t=D.find(t=>t.id===e.category),n=e.stock<=0,r=e.stock>0&&e.stock<=(e.minStock||10);return L.jsxs(`tr`,{children:[L.jsx(`td`,{children:L.jsxs(`div`,{className:`table-prod-cell`,children:[L.jsx(`div`,{className:`table-img-wrapper`,children:L.jsx(gy,{src:e.image,alt:e.name,className:`table-prod-thumbnail`})}),L.jsxs(`div`,{className:`table-prod-details`,children:[L.jsx(`span`,{className:`table-prod-name`,onClick:()=>h(e),title:e.name,children:e.name}),L.jsxs(`div`,{className:`table-prod-sub`,children:[e.brand&&L.jsxs(`span`,{children:[e.brand,` • `]}),L.jsx(`span`,{children:e.unit}),e.hasVariants&&L.jsx(`span`,{className:`table-variant-pill`,children:`Variants`})]})]})]})}),L.jsx(`td`,{children:L.jsxs(`div`,{className:`table-sku-cell`,children:[L.jsx(`span`,{className:`table-sku-val`,children:e.sku}),L.jsx(`span`,{className:`table-barcode-val`,children:e.barcode||`—`})]})}),L.jsx(`td`,{children:L.jsx(`span`,{className:`table-cat-badge`,children:t?.name||`General`})}),L.jsxs(`td`,{style:{textAlign:`center`},children:[L.jsxs(`span`,{className:`table-stock-qty ${n?`stock-val-danger`:r?`stock-val-warn`:`stock-val-ok`}`,children:[L.jsx(`strong`,{children:e.stock}),` `,e.unit]}),L.jsxs(`div`,{className:`table-min-threshold`,children:[`Min: `,e.minStock]})]}),O&&L.jsx(`td`,{children:L.jsxs(`span`,{className:`table-cost-val`,children:[T,e.purchasePrice]})}),L.jsx(`td`,{children:L.jsxs(`span`,{className:`table-selling-price`,children:[T,e.sellingPrice]})}),L.jsx(`td`,{children:L.jsxs(`span`,{className:`table-mrp-val`,children:[T,e.mrp]})}),L.jsx(`td`,{children:L.jsxs(`span`,{className:`table-status-pill ${n?`pill-danger`:r?`pill-warn`:`pill-ok`}`,children:[`● `,n?`Out of Stock`:r?`Low Stock`:`In Stock`]})}),L.jsx(`td`,{style:{textAlign:`right`},children:L.jsxs(`div`,{className:`table-actions-cell`,children:[L.jsx(`button`,{className:`table-action-icon-btn`,onClick:()=>h(e),title:`View Product Details`,children:L.jsx(V.Eye,{size:15})}),L.jsx(`button`,{className:`table-action-icon-btn`,onClick:()=>_(e),title:`Print Barcode Labels`,children:L.jsx(V.Barcode,{size:15})}),k&&L.jsx(`button`,{className:`table-action-icon-btn`,onClick:()=>ie(e),title:`Edit Product`,children:L.jsx(V.Edit3,{size:15})}),w.can(`DELETE_PRODUCT`)&&L.jsx(`button`,{className:`table-action-icon-btn btn-del`,onClick:()=>F(e),title:`Delete Product`,children:L.jsx(V.Trash2,{size:15})})]})})]},e.id)})})]})}),m&&L.jsx(`div`,{className:`modal-backdrop`,onClick:()=>h(null),children:L.jsxs(`div`,{className:`modal-container-md`,onClick:e=>e.stopPropagation(),children:[L.jsxs(`div`,{className:`modal-top-header`,children:[L.jsxs(`div`,{children:[L.jsx(`span`,{className:`modal-kicker`,children:`Product Overview`}),L.jsx(`h3`,{className:`modal-main-title`,children:m.name})]}),L.jsx(`button`,{type:`button`,className:`btn-modal-close`,onClick:()=>h(null),children:`✕`})]}),L.jsx(`div`,{className:`modal-content-body`,children:L.jsxs(`div`,{className:`product-details-layout`,children:[L.jsxs(`div`,{className:`details-media-col`,children:[L.jsx(`div`,{className:`details-img-box`,children:L.jsx(gy,{src:m.image,alt:m.name,className:`details-img`})}),L.jsxs(`div`,{className:`details-barcode-preview`,children:[L.jsx(`div`,{className:`barcode-visual-bars`,children:`||| | |||| | ||| |||| | ||`}),L.jsx(`span`,{className:`barcode-string`,children:m.barcode||m.sku})]}),L.jsxs(`button`,{type:`button`,className:`btn-action-neutral`,style:{width:`100%`,justifyContent:`center`},onClick:()=>{let e=m;h(null),_(e)},children:[L.jsx(V.Barcode,{size:16}),` `,L.jsx(`span`,{children:`Print Barcode Labels`})]})]}),L.jsxs(`div`,{className:`details-data-col`,children:[L.jsxs(`div`,{className:`details-props-grid`,children:[L.jsxs(`div`,{className:`prop-item`,children:[L.jsx(`span`,{className:`prop-label`,children:`SKU Code`}),L.jsx(`span`,{className:`prop-val font-mono`,children:m.sku})]}),L.jsxs(`div`,{className:`prop-item`,children:[L.jsx(`span`,{className:`prop-label`,children:`Category`}),L.jsx(`span`,{className:`prop-val`,children:D.find(e=>e.id===m.category)?.name||`General`})]}),L.jsxs(`div`,{className:`prop-item`,children:[L.jsx(`span`,{className:`prop-label`,children:`Brand / Manufacturer`}),L.jsx(`span`,{className:`prop-val`,children:m.brand||`—`})]}),L.jsxs(`div`,{className:`prop-item`,children:[L.jsx(`span`,{className:`prop-label`,children:`Store Location / Aisle`}),L.jsx(`span`,{className:`prop-val`,children:m.location||`Aisle 1`})]}),L.jsxs(`div`,{className:`prop-item`,children:[L.jsx(`span`,{className:`prop-label`,children:`Selling Price (Retail)`}),L.jsxs(`span`,{className:`prop-val prop-highlight`,children:[T,m.sellingPrice]})]}),L.jsxs(`div`,{className:`prop-item`,children:[L.jsx(`span`,{className:`prop-label`,children:`MRP (Max Retail Price)`}),L.jsxs(`span`,{className:`prop-val`,children:[T,m.mrp]})]}),O&&L.jsxs(`div`,{className:`prop-item`,children:[L.jsx(`span`,{className:`prop-label`,children:`Purchase Cost Price`}),L.jsxs(`span`,{className:`prop-val`,children:[T,m.purchasePrice]})]}),L.jsxs(`div`,{className:`prop-item`,children:[L.jsx(`span`,{className:`prop-label`,children:`GST Tax Rate`}),L.jsxs(`span`,{className:`prop-val`,children:[m.taxRate||0,`%`]})]}),L.jsxs(`div`,{className:`prop-item`,children:[L.jsx(`span`,{className:`prop-label`,children:`Available Inventory`}),L.jsxs(`span`,{className:`prop-val font-bold`,children:[m.stock,` `,m.unit]})]}),L.jsxs(`div`,{className:`prop-item`,children:[L.jsx(`span`,{className:`prop-label`,children:`Min Stock Threshold`}),L.jsxs(`span`,{className:`prop-val`,children:[m.minStock,` `,m.unit]})]})]}),m.description&&L.jsxs(`div`,{className:`prop-description-box`,children:[L.jsx(`span`,{className:`prop-label`,children:`Item Description`}),L.jsx(`p`,{children:m.description})]}),m.hasVariants&&m.variants?.length>0&&L.jsxs(`div`,{className:`details-variants-section`,children:[L.jsxs(`span`,{className:`prop-label`,children:[`Item Variants (`,m.variants.length,`)`]}),L.jsx(`div`,{className:`mini-variants-table-wrap`,children:L.jsxs(`table`,{className:`mini-variants-table`,children:[L.jsx(`thead`,{children:L.jsxs(`tr`,{children:[L.jsx(`th`,{children:`Variant`}),L.jsx(`th`,{children:`SKU`}),L.jsx(`th`,{children:`Price`}),L.jsx(`th`,{children:`Stock`})]})}),L.jsx(`tbody`,{children:m.variants.map(e=>L.jsxs(`tr`,{children:[L.jsx(`td`,{children:e.name}),L.jsx(`td`,{className:`font-mono`,children:e.sku}),L.jsxs(`td`,{children:[T,e.sellingPrice]}),L.jsx(`td`,{children:L.jsx(`strong`,{children:e.stock})})]},e.id))})]})})]})]})]})}),L.jsxs(`div`,{className:`modal-bottom-actions`,children:[w.can(`DELETE_PRODUCT`)&&L.jsxs(`button`,{type:`button`,className:`btn-danger-outline`,onClick:()=>F(m),children:[L.jsx(V.Trash2,{size:15}),` Delete`]}),L.jsxs(`div`,{style:{marginLeft:`auto`,display:`flex`,gap:`10px`},children:[L.jsx(`button`,{type:`button`,className:`btn-action-neutral`,onClick:()=>h(null),children:`Close`}),k&&L.jsxs(`button`,{type:`button`,className:`btn-action-primary`,onClick:()=>{let e=m;h(null),ie(e)},children:[L.jsx(V.Edit3,{size:15}),` Edit Product`]})]})]})]})}),u&&L.jsx(`div`,{className:`modal-backdrop`,onClick:()=>d(!1),children:L.jsx(`div`,{className:`modal-container-lg`,onClick:e=>e.stopPropagation(),children:L.jsxs(`form`,{onSubmit:ae,children:[L.jsxs(`div`,{className:`modal-top-header`,children:[L.jsxs(`div`,{children:[L.jsx(`span`,{className:`modal-kicker`,children:`Catalogue Master`}),L.jsx(`h3`,{className:`modal-main-title`,children:f?`Edit: ${f.name}`:`Add New Product`})]}),L.jsx(`button`,{type:`button`,className:`btn-modal-close`,onClick:()=>d(!1),children:`✕`})]}),L.jsx(`div`,{className:`modal-scroll-area`,children:L.jsxs(`div`,{className:`modal-form-grid`,children:[L.jsxs(`div`,{className:`grid-full`,children:[L.jsx(`label`,{className:`form-field-label`,children:`Product Name *`}),L.jsx(`input`,{type:`text`,required:!0,placeholder:`e.g. Coca Cola Bottle (500ml)`,value:x.name,onChange:e=>S({...x,name:e.target.value}),className:`form-field-input`})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-field-label`,children:`Category`}),L.jsx(`select`,{value:x.category,onChange:e=>S({...x,category:e.target.value}),className:`form-field-select`,children:D.map(e=>L.jsx(`option`,{value:e.id,children:e.name},e.id))})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-field-label`,children:`Brand / Manufacturer`}),L.jsx(`input`,{type:`text`,placeholder:`e.g. Nestle, Amul`,value:x.brand,onChange:e=>S({...x,brand:e.target.value}),className:`form-field-input`})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-field-label`,children:`SKU Code`}),L.jsx(`input`,{type:`text`,value:x.sku,onChange:e=>S({...x,sku:e.target.value}),className:`form-field-input font-mono`})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-field-label`,children:`Barcode (EAN-13 / UPC)`}),L.jsxs(`div`,{style:{display:`flex`,gap:`6px`},children:[L.jsx(`input`,{type:`text`,value:x.barcode,onChange:e=>S({...x,barcode:e.target.value}),className:`form-field-input font-mono`}),L.jsx(`button`,{type:`button`,onClick:()=>S({...x,barcode:`${Math.floor(1e12+Math.random()*9e12)}`}),className:`btn-action-neutral`,style:{padding:`6px 10px`,fontSize:`11px`},children:`Generate`})]})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-field-label`,children:`Unit of Measure`}),L.jsxs(`select`,{value:x.unit,onChange:e=>S({...x,unit:e.target.value}),className:`form-field-select`,children:[L.jsx(`option`,{value:`pcs`,children:`Pieces (pcs)`}),L.jsx(`option`,{value:`kg`,children:`Kilograms (kg)`}),L.jsx(`option`,{value:`g`,children:`Grams (g)`}),L.jsx(`option`,{value:`ltr`,children:`Litres (ltr)`}),L.jsx(`option`,{value:`ml`,children:`Millilitres (ml)`}),L.jsx(`option`,{value:`box`,children:`Box / Carton`}),L.jsx(`option`,{value:`pack`,children:`Pack`})]})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-field-label`,children:`Store Location / Shelf`}),L.jsx(`input`,{type:`text`,placeholder:`e.g. Aisle 3 - Shelf B`,value:x.location,onChange:e=>S({...x,location:e.target.value}),className:`form-field-input`})]}),L.jsxs(`div`,{className:`grid-full`,children:[L.jsx(`label`,{className:`form-field-label`,children:`Product Image URL`}),L.jsx(`input`,{type:`url`,placeholder:`https://images.unsplash.com/...`,value:x.image,onChange:e=>S({...x,image:e.target.value}),className:`form-field-input`})]}),L.jsxs(`div`,{children:[L.jsxs(`label`,{className:`form-field-label`,children:[`Cost / Purchase Price (`,T,`)`]}),L.jsx(`input`,{type:`number`,step:`any`,min:0,value:x.purchasePrice,onChange:e=>S({...x,purchasePrice:Number(e.target.value)}),className:`form-field-input font-bold`})]}),L.jsxs(`div`,{children:[L.jsxs(`label`,{className:`form-field-label`,children:[`Selling Price (`,T,`) *`]}),L.jsx(`input`,{type:`number`,step:`any`,min:0,required:!0,value:x.sellingPrice,onChange:e=>S({...x,sellingPrice:Number(e.target.value)}),className:`form-field-input font-bold`,style:{color:`#818cf8`}})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-field-label`,children:`MRP (Max Retail Price)`}),L.jsx(`input`,{type:`number`,step:`any`,min:0,value:x.mrp,onChange:e=>S({...x,mrp:Number(e.target.value)}),className:`form-field-input`})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-field-label`,children:`GST Tax Rate (%)`}),L.jsxs(`select`,{value:x.taxRate,onChange:e=>S({...x,taxRate:Number(e.target.value)}),className:`form-field-select`,children:[L.jsx(`option`,{value:0,children:`0% (Exempt)`}),L.jsx(`option`,{value:5,children:`5%`}),L.jsx(`option`,{value:12,children:`12%`}),L.jsx(`option`,{value:18,children:`18%`}),L.jsx(`option`,{value:28,children:`28%`})]})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-field-label`,children:`Opening Stock (Quantity)`}),L.jsx(`input`,{type:`number`,min:0,value:x.stock,onChange:e=>S({...x,stock:Number(e.target.value)}),className:`form-field-input font-bold`})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-field-label`,children:`Low Stock Alert Threshold`}),L.jsx(`input`,{type:`number`,min:1,value:x.minStock,onChange:e=>S({...x,minStock:Number(e.target.value)}),className:`form-field-input`})]}),L.jsxs(`div`,{className:`grid-full`,children:[L.jsx(`label`,{className:`form-field-label`,children:`Description / Ingredients / Notes`}),L.jsx(`textarea`,{rows:2,placeholder:`Brief notes about product, packaging, or usage...`,value:x.description,onChange:e=>S({...x,description:e.target.value}),className:`form-field-textarea`})]}),L.jsxs(`div`,{className:`grid-full`,style:{marginTop:`8px`},children:[L.jsxs(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,marginBottom:`8px`},children:[L.jsxs(`label`,{style:{display:`flex`,alignItems:`center`,gap:`8px`,cursor:`pointer`,fontWeight:`600`,fontSize:`13px`},children:[L.jsx(`input`,{type:`checkbox`,checked:x.hasVariants,onChange:e=>S({...x,hasVariants:e.target.checked})}),`This product has multiple variants (Size, Color, Flavour)`]}),x.hasVariants&&L.jsx(`button`,{type:`button`,onClick:I,className:`btn-action-neutral`,style:{fontSize:`11px`,padding:`4px 8px`},children:`+ Add Variant`})]}),x.hasVariants&&L.jsx(`div`,{className:`variant-editor-table-wrap`,children:L.jsxs(`table`,{className:`variant-editor-table`,children:[L.jsx(`thead`,{children:L.jsxs(`tr`,{children:[L.jsx(`th`,{children:`Variant Name`}),L.jsx(`th`,{children:`SKU`}),L.jsxs(`th`,{children:[`Price (`,T,`)`]}),L.jsx(`th`,{children:`Stock`}),L.jsx(`th`,{})]})}),L.jsx(`tbody`,{children:x.variants.map((e,t)=>L.jsxs(`tr`,{children:[L.jsx(`td`,{children:L.jsx(`input`,{type:`text`,value:e.name,onChange:e=>oe(t,`name`,e.target.value),className:`form-field-input`,style:{padding:`4px 8px`}})}),L.jsx(`td`,{children:L.jsx(`input`,{type:`text`,value:e.sku,onChange:e=>oe(t,`sku`,e.target.value),className:`form-field-input font-mono`,style:{padding:`4px 8px`}})}),L.jsx(`td`,{children:L.jsx(`input`,{type:`number`,value:e.sellingPrice,onChange:e=>oe(t,`sellingPrice`,Number(e.target.value)),className:`form-field-input`,style:{width:`80px`,padding:`4px 8px`}})}),L.jsx(`td`,{children:L.jsx(`input`,{type:`number`,value:e.stock,onChange:e=>oe(t,`stock`,Number(e.target.value)),className:`form-field-input`,style:{width:`65px`,padding:`4px 8px`}})}),L.jsx(`td`,{children:L.jsx(`button`,{type:`button`,className:`btn-del-var`,onClick:()=>se(t),children:`✕`})})]},e.id||t))})]})})]})]})}),L.jsxs(`div`,{className:`modal-bottom-actions`,children:[L.jsx(`button`,{type:`button`,className:`btn-action-neutral`,onClick:()=>d(!1),children:`Cancel`}),L.jsx(`button`,{type:`submit`,className:`btn-action-primary`,children:f?`Save Changes`:`Create Product`})]})]})})}),g&&L.jsx(`div`,{className:`modal-backdrop`,onClick:()=>_(null),children:L.jsxs(`div`,{className:`modal-container-md`,onClick:e=>e.stopPropagation(),children:[L.jsxs(`div`,{className:`modal-top-header`,children:[L.jsxs(`div`,{children:[L.jsx(`span`,{className:`modal-kicker`,children:`Barcode Printing`}),L.jsx(`h3`,{className:`modal-main-title`,children:g.name})]}),L.jsx(`button`,{className:`btn-modal-close`,onClick:()=>_(null),children:`✕`})]}),L.jsxs(`div`,{style:{padding:`20px`},children:[L.jsxs(`div`,{style:{display:`flex`,alignItems:`center`,gap:`10px`,marginBottom:`16px`,flexWrap:`wrap`},children:[L.jsx(`label`,{className:`form-field-label`,style:{margin:0},children:`Number of Stickers:`}),L.jsx(`input`,{type:`number`,min:1,max:50,value:v,onChange:e=>b(Number(e.target.value)),className:`form-field-input`,style:{width:`80px`}}),L.jsxs(`button`,{className:`btn-action-primary`,onClick:()=>window.print(),children:[L.jsx(V.Printer,{size:16}),` `,L.jsx(`span`,{children:`Print Sheet`})]})]}),L.jsx(`div`,{className:`barcode-stickers-grid`,children:Array.from({length:Math.min(24,v)}).map((t,n)=>L.jsxs(`div`,{className:`barcode-sticker`,children:[L.jsx(`span`,{className:`stk-shop`,children:e.settings?.shopName||`ShopSavy`}),L.jsx(`span`,{className:`stk-name`,children:g.name}),L.jsx(`div`,{className:`stk-barcode`,children:`||| | |||| | ||| |||| |`}),L.jsx(`span`,{className:`stk-code`,children:g.barcode||g.sku}),L.jsxs(`span`,{className:`stk-price`,children:[`MRP: `,T,g.sellingPrice]})]},n))})]})]})}),L.jsx(`style`,{jsx:!0,children:`
        .products-container {
          display: flex;
          flex-direction: column;
          gap: 16px;
          color: var(--text-main, #f8fafc);
        }

        /* 1. Header */
        .inventory-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 14px;
        }

        .header-text-block {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .title-row {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .inventory-title {
          font-size: 22px;
          font-weight: 800;
          letter-spacing: -0.5px;
          color: var(--text-main, #f8fafc);
          margin: 0;
        }

        .inventory-stat-badge {
          font-size: 12px;
          font-weight: 600;
          color: var(--text-muted, #94a3b8);
          background: var(--bg-muted, #151c27);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          padding: 4px 10px;
          border-radius: 20px;
        }

        .stat-warn {
          color: #f59e0b;
        }

        .stat-danger {
          color: #ef4444;
        }

        .inventory-subtitle {
          font-size: 13px;
          color: var(--text-muted, #94a3b8);
          margin: 0;
        }

        .header-actions-group {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }

        .btn-action-neutral {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: var(--bg-card, #151c27);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          color: var(--text-main, #f8fafc);
          padding: 8px 14px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .btn-action-neutral:hover {
          background: var(--bg-muted, #1e293b);
          border-color: rgba(255, 255, 255, 0.2);
        }

        .btn-action-primary {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #4f46e5;
          border: 1px solid #4f46e5;
          color: #ffffff;
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.15s ease;
          box-shadow: 0 4px 10px rgba(79, 70, 229, 0.3);
        }

        .btn-action-primary:hover {
          background: #4338ca;
          transform: translateY(-1px);
        }

        /* 2. Toolbar */
        .inventory-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: var(--bg-card, #151c27);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          border-radius: 12px;
          padding: 10px 14px;
          gap: 12px;
          flex-wrap: wrap;
        }

        .search-field-wrapper {
          position: relative;
          display: flex;
          align-items: center;
          min-width: 260px;
          flex: 1;
          max-width: 380px;
        }

        :global(.search-field-icon) {
          position: absolute;
          left: 12px;
          pointer-events: none;
        }

        .search-field-input {
          width: 100%;
          height: 38px;
          background: var(--bg-app, #0b0f14);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.1));
          border-radius: 8px;
          padding: 0 32px 0 36px;
          font-size: 13px;
          color: var(--text-main, #f8fafc);
          outline: none;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }

        .search-field-input:focus {
          border-color: #6366f1;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
        }

        .btn-clear-search {
          position: absolute;
          right: 10px;
          background: transparent;
          border: none;
          color: var(--text-muted, #94a3b8);
          cursor: pointer;
          font-size: 12px;
        }

        .stock-filter-tabs {
          display: flex;
          align-items: center;
          gap: 4px;
          background: var(--bg-app, #0b0f14);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          padding: 3px;
          border-radius: 8px;
          overflow-x: auto;
        }

        .tab-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: transparent;
          border: none;
          color: var(--text-muted, #94a3b8);
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.15s ease;
        }

        .tab-chip:hover {
          color: var(--text-main, #f8fafc);
        }

        .tab-active {
          background: var(--bg-card, #151c27);
          color: var(--text-main, #f8fafc);
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
        }

        .chip-count {
          font-size: 11px;
          padding: 1px 6px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.08);
        }

        .chip-ok {
          color: #10b981;
        }

        .chip-warn {
          color: #f59e0b;
        }

        .chip-danger {
          color: #ef4444;
        }

        .toolbar-controls-right {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .view-mode-switch {
          display: flex;
          align-items: center;
          background: var(--bg-app, #0b0f14);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          padding: 2px;
          border-radius: 8px;
        }

        .view-btn {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          color: var(--text-muted, #94a3b8);
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .view-btn-active {
          background: var(--bg-card, #151c27);
          color: #818cf8;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
        }

        /* 3A. Modern SaaS Cards Grid */
        .products-grid-layout {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 16px;
        }

        .inventory-card {
          background: var(--bg-card, #151c27);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          border-radius: 12px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
          position: relative;
        }

        .inventory-card:hover {
          transform: translateY(-2px);
          border-color: rgba(255, 255, 255, 0.2);
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.4);
        }

        :global([data-theme="dark"]) .inventory-card:hover {
          border-color: #6366f1;
        }

        .card-media-wrapper {
          position: relative;
          width: 100%;
          height: 150px;
          background: #0b0f14;
          overflow: hidden;
        }

        :global(.card-product-img) {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 250ms ease;
        }

        .inventory-card:hover :global(.card-product-img) {
          transform: scale(1.03);
        }

        :global(.img-fallback-container) {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: #0f172a;
          color: #64748b;
          gap: 4px;
          user-select: none;
        }

        :global(.fallback-caption) {
          font-size: 11px;
          font-weight: 500;
          color: #64748b;
        }

        .stock-floating-badge {
          position: absolute;
          top: 8px;
          right: 8px;
          font-size: 10px;
          font-weight: 700;
          padding: 3px 8px;
          border-radius: 12px;
          backdrop-filter: blur(4px);
          z-index: 2;
        }

        .badge-healthy {
          background: rgba(16, 185, 129, 0.9);
          color: #ffffff;
        }

        .badge-low {
          background: rgba(245, 158, 11, 0.9);
          color: #ffffff;
        }

        .badge-out {
          background: rgba(239, 68, 68, 0.9);
          color: #ffffff;
        }

        .floating-variant-tag {
          position: absolute;
          top: 8px;
          left: 8px;
          background: rgba(15, 23, 42, 0.85);
          color: #ffffff;
          font-size: 9px;
          font-weight: 700;
          padding: 2px 6px;
          border-radius: 4px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          z-index: 2;
        }

        .card-hover-actions {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 8px;
          background: linear-gradient(to top, rgba(11, 15, 20, 0.95) 0%, rgba(11, 15, 20, 0) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          opacity: 0;
          transform: translateY(6px);
          transition: opacity 180ms ease, transform 180ms ease;
          z-index: 3;
        }

        .inventory-card:hover .card-hover-actions {
          opacity: 1;
          transform: translateY(0);
        }

        .hover-action-btn {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          background: rgba(30, 41, 59, 0.9);
          border: 1px solid rgba(255, 255, 255, 0.15);
          color: #ffffff;
          padding: 4px 8px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
          backdrop-filter: blur(4px);
          transition: background 0.15s ease;
        }

        .hover-action-btn:hover {
          background: #4f46e5;
          border-color: #6366f1;
        }

        .btn-action-danger:hover {
          background: #dc2626 !important;
          border-color: #ef4444 !important;
        }

        .card-info-block {
          padding: 12px 14px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          flex: 1;
          cursor: pointer;
        }

        .card-meta-row {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 11px;
          color: var(--text-muted, #94a3b8);
        }

        .card-category-label {
          font-weight: 600;
        }

        .card-brand-label {
          color: var(--text-muted, #64748b);
        }

        .card-title-text {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-main, #f8fafc);
          line-height: 1.35;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          min-height: 36px;
          margin: 0;
        }

        .card-sku-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 11px;
          color: var(--text-muted, #64748b);
          font-family: monospace;
        }

        .card-sku-code {
          color: #94a3b8;
        }

        .card-barcode-code {
          color: #64748b;
        }

        .card-footer-row {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-top: auto;
          padding-top: 8px;
          border-top: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.06));
        }

        .price-stack {
          display: flex;
          align-items: baseline;
          gap: 6px;
        }

        .card-price-amount {
          font-size: 16px;
          font-weight: 700;
          color: var(--text-main, #f8fafc);
        }

        .card-mrp-crossed {
          font-size: 11px;
          color: var(--text-muted, #64748b);
          text-decoration: line-through;
        }

        .card-unit-label {
          font-size: 11px;
          font-weight: 500;
          color: var(--text-muted, #94a3b8);
        }

        /* 3B. High-Density SaaS Inventory Table */
        .inventory-table-container {
          background: var(--bg-card, #151c27);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          border-radius: 12px;
          overflow-x: auto;
        }

        .inventory-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          font-size: 13px;
        }

        .inventory-table th {
          background: var(--bg-muted, #111827);
          color: var(--text-muted, #94a3b8);
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          padding: 12px 16px;
          border-bottom: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
        }

        .inventory-table td {
          padding: 12px 16px;
          border-bottom: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.05));
          color: var(--text-main, #f8fafc);
        }

        .inventory-table tbody tr:hover {
          background: rgba(255, 255, 255, 0.02);
        }

        .table-prod-cell {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .table-img-wrapper {
          width: 42px;
          height: 42px;
          border-radius: 8px;
          overflow: hidden;
          background: #0b0f14;
          flex-shrink: 0;
        }

        :global(.table-prod-thumbnail) {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .table-prod-details {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .table-prod-name {
          font-weight: 600;
          color: var(--text-main, #f8fafc);
          cursor: pointer;
        }

        .table-prod-name:hover {
          color: #818cf8;
        }

        .table-prod-sub {
          font-size: 11px;
          color: var(--text-muted, #94a3b8);
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .table-variant-pill {
          background: rgba(99, 102, 241, 0.15);
          color: #818cf8;
          font-size: 9px;
          font-weight: 700;
          padding: 1px 5px;
          border-radius: 4px;
        }

        .table-sku-cell {
          display: flex;
          flex-direction: column;
          font-family: monospace;
          font-size: 12px;
        }

        .table-sku-val {
          color: var(--text-main, #f8fafc);
        }

        .table-barcode-val {
          font-size: 11px;
          color: var(--text-muted, #64748b);
        }

        .table-cat-badge {
          background: var(--bg-muted, #1e293b);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          padding: 3px 8px;
          border-radius: 6px;
          font-size: 11px;
          color: var(--text-muted, #cbd5e1);
        }

        .table-stock-qty {
          font-size: 13px;
        }

        .stock-val-ok {
          color: #10b981;
        }

        .stock-val-warn {
          color: #f59e0b;
        }

        .stock-val-danger {
          color: #ef4444;
        }

        .table-min-threshold {
          font-size: 10px;
          color: var(--text-muted, #64748b);
        }

        .table-cost-val {
          color: var(--text-muted, #94a3b8);
          font-family: monospace;
        }

        .table-selling-price {
          font-weight: 700;
          color: var(--text-main, #f8fafc);
        }

        .table-mrp-val {
          color: var(--text-muted, #64748b);
          font-size: 12px;
        }

        .table-status-pill {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 11px;
          font-weight: 600;
          padding: 2px 8px;
          border-radius: 12px;
        }

        .pill-ok {
          background: rgba(16, 185, 129, 0.15);
          color: #10b981;
        }

        .pill-warn {
          background: rgba(245, 158, 11, 0.15);
          color: #f59e0b;
        }

        .pill-danger {
          background: rgba(239, 68, 68, 0.15);
          color: #ef4444;
        }

        .table-actions-cell {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 4px;
        }

        .table-action-icon-btn {
          width: 28px;
          height: 28px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-muted, #1e293b);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          color: var(--text-muted, #cbd5e1);
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .table-action-icon-btn:hover {
          background: #4f46e5;
          color: #ffffff;
          border-color: #6366f1;
        }

        .table-action-icon-btn.btn-del:hover {
          background: #dc2626 !important;
          border-color: #ef4444 !important;
        }

        /* Empty State */
        .empty-inventory-state {
          background: var(--bg-card, #151c27);
          border: 1px dashed var(--border-subtle, rgba(255, 255, 255, 0.15));
          border-radius: 14px;
          padding: 50px 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .empty-icon-circle {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: var(--bg-muted, #1e293b);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 14px;
        }

        .empty-state-title {
          font-size: 16px;
          font-weight: 700;
          color: var(--text-main, #f8fafc);
          margin: 0;
        }

        .empty-state-sub {
          font-size: 13px;
          color: var(--text-muted, #94a3b8);
          max-width: 360px;
          margin: 6px 0 0;
        }

        /* Modals */
        .modal-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(11, 15, 20, 0.75);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 999;
          padding: 16px;
        }

        .modal-container-md {
          background: var(--bg-card, #151c27);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.1));
          border-radius: 14px;
          width: 100%;
          max-width: 600px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.6);
          overflow: hidden;
        }

        .modal-container-lg {
          background: var(--bg-card, #151c27);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.1));
          border-radius: 14px;
          width: 100%;
          max-width: 720px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.6);
          overflow: hidden;
        }

        .modal-top-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          border-bottom: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          background: var(--bg-muted, #111827);
        }

        .modal-kicker {
          font-size: 11px;
          font-weight: 700;
          color: #818cf8;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .modal-main-title {
          font-size: 16px;
          font-weight: 700;
          color: var(--text-main, #f8fafc);
          margin: 2px 0 0;
        }

        .btn-modal-close {
          background: transparent;
          border: none;
          color: var(--text-muted, #94a3b8);
          font-size: 16px;
          cursor: pointer;
        }

        .modal-content-body {
          padding: 20px;
          max-height: 75vh;
          overflow-y: auto;
        }

        .modal-scroll-area {
          padding: 20px;
          max-height: 70vh;
          overflow-y: auto;
        }

        .modal-bottom-actions {
          padding: 14px 20px;
          border-top: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          background: var(--bg-muted, #111827);
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 10px;
        }

        .btn-danger-outline {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          color: #ef4444;
          padding: 8px 14px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
        }

        /* Product Details Layout */
        .product-details-layout {
          display: grid;
          grid-template-columns: 180px 1fr;
          gap: 20px;
        }

        .details-media-col {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .details-img-box {
          width: 100%;
          height: 180px;
          border-radius: 10px;
          overflow: hidden;
          background: #0b0f14;
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
        }

        :global(.details-img) {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .details-barcode-preview {
          text-align: center;
          padding: 10px;
          background: var(--bg-muted, #111827);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          border-radius: 8px;
        }

        .barcode-visual-bars {
          font-family: monospace;
          font-size: 16px;
          letter-spacing: 2px;
          color: var(--text-main, #f8fafc);
        }

        .barcode-string {
          font-family: monospace;
          font-size: 11px;
          color: var(--text-muted, #94a3b8);
        }

        .details-data-col {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .details-props-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .prop-item {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .prop-label {
          font-size: 11px;
          color: var(--text-muted, #94a3b8);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .prop-val {
          font-size: 13px;
          font-weight: 600;
          color: var(--text-main, #f8fafc);
        }

        .prop-highlight {
          color: #818cf8;
          font-size: 15px;
        }

        .prop-description-box {
          background: var(--bg-muted, #111827);
          padding: 10px 12px;
          border-radius: 8px;
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.06));
        }

        .prop-description-box p {
          font-size: 12px;
          color: var(--text-body, #cbd5e1);
          margin: 4px 0 0;
          line-height: 1.5;
        }

        .details-variants-section {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .mini-variants-table-wrap {
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          border-radius: 6px;
          overflow: hidden;
        }

        .mini-variants-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 11px;
        }

        .mini-variants-table th {
          background: var(--bg-muted, #111827);
          padding: 6px 10px;
          text-align: left;
          color: var(--text-muted, #94a3b8);
        }

        .mini-variants-table td {
          padding: 6px 10px;
          border-top: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.05));
        }

        /* Form Grid in Modal */
        .modal-form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        .grid-full {
          grid-column: span 2;
        }

        .form-field-label {
          display: block;
          font-size: 12px;
          font-weight: 600;
          color: var(--text-body, #cbd5e1);
          margin-bottom: 5px;
        }

        .form-field-input,
        .form-field-select,
        .form-field-textarea {
          width: 100%;
          background: var(--bg-app, #0b0f14);
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.1));
          border-radius: 8px;
          padding: 8px 12px;
          font-size: 13px;
          color: var(--text-main, #f8fafc);
          outline: none;
          box-sizing: border-box;
          font-family: inherit;
        }

        .form-field-input:focus,
        .form-field-select:focus,
        .form-field-textarea:focus {
          border-color: #6366f1;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
        }

        .font-mono {
          font-family: monospace;
        }

        .font-bold {
          font-weight: 700;
        }

        .variant-editor-table-wrap {
          border: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.08));
          border-radius: 8px;
          overflow: hidden;
          background: var(--bg-app, #0b0f14);
        }

        .variant-editor-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 12px;
        }

        .variant-editor-table th {
          background: var(--bg-muted, #111827);
          padding: 8px 10px;
          text-align: left;
          color: var(--text-muted, #94a3b8);
        }

        .variant-editor-table td {
          padding: 8px 10px;
          border-top: 1px solid var(--border-subtle, rgba(255, 255, 255, 0.06));
        }

        .btn-del-var {
          background: transparent;
          border: none;
          color: #ef4444;
          cursor: pointer;
          font-size: 13px;
        }

        /* Barcode Stickers Print Sheet */
        .barcode-stickers-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
          gap: 8px;
          max-height: 400px;
          overflow-y: auto;
          padding: 10px;
          background: #ffffff;
          border-radius: 8px;
        }

        .barcode-sticker {
          border: 1px dashed #cbd5e1;
          padding: 6px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          color: #0f172a;
        }

        .stk-shop {
          font-size: 9px;
          font-weight: 800;
        }

        .stk-name {
          font-size: 9px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 110px;
        }

        .stk-barcode {
          font-family: monospace;
          font-size: 12px;
          letter-spacing: 1px;
          margin: 2px 0;
        }

        .stk-code {
          font-family: monospace;
          font-size: 8px;
        }

        .stk-price {
          font-size: 9px;
          font-weight: 800;
        }

        /* Responsive Breakpoints */
        @media (max-width: 1024px) {
          .products-grid-layout {
            grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          }
        }

        @media (max-width: 768px) {
          .inventory-toolbar {
            flex-direction: column;
            align-items: stretch;
          }

          .search-field-wrapper {
            max-width: 100%;
          }

          .stock-filter-tabs {
            justify-content: flex-start;
          }

          .toolbar-controls-right {
            justify-content: space-between;
          }

          .product-details-layout {
            grid-template-columns: 1fr;
          }

          .modal-form-grid {
            grid-template-columns: 1fr;
          }

          .grid-full {
            grid-column: span 1;
          }
        }

        @media (max-width: 640px) {
          .products-grid-layout {
            grid-template-columns: 1fr;
          }

          .header-actions-group {
            width: 100%;
            justify-content: stretch;
          }

          .btn-action-neutral,
          .btn-action-primary {
            flex: 1;
            justify-content: center;
          }
        }
      `})]})}function vy(){let[e,t]=y.useState(``),[n,r]=y.useState(`Feature Request`),[i,a]=y.useState(!1);return L.jsxs(`div`,{className:`help-page`,children:[L.jsx(`div`,{className:`page-header`,children:L.jsxs(`div`,{children:[L.jsx(`h1`,{className:`page-title`,children:`Help, Support & Product Feedback`}),L.jsx(`p`,{className:`page-subtitle`,children:`Need assistance or have suggestions for ShopSavy? Contact the engineering & support team`})]})}),L.jsxs(`div`,{className:`help-grid`,children:[L.jsxs(`div`,{className:`retail-card`,children:[L.jsx(`h2`,{className:`card-title`,children:`Submit Support Ticket / Feature Idea`}),L.jsx(`p`,{className:`card-sub`,style:{marginBottom:`16px`},children:`Our retail software engineering team reviews tickets within 24 hours`}),i?L.jsxs(`div`,{className:`thank-you-box`,children:[L.jsx(V.CheckCircle,{size:36,color:`#10B981`}),L.jsx(`h3`,{children:`Thank you for your feedback!`}),L.jsxs(`p`,{children:[`Your ticket has been logged with reference #TKT-`,Date.now().toString().slice(-4),`.`]}),L.jsx(`button`,{className:`btn-secondary`,onClick:()=>{a(!1),t(``)},children:`Submit another message`})]}):L.jsxs(`form`,{onSubmit:t=>{t.preventDefault(),e.trim()&&a(!0)},style:{display:`flex`,flexDirection:`column`,gap:`12px`},children:[L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Feedback Category`}),L.jsx(py,{value:n,onChange:r,minWidth:`100%`,options:[{value:`Feature Request`,label:`Feature Request`,icon:`💡`},{value:`Bug Report`,label:`Bug / Issue Report`,icon:`🐛`},{value:`Thermal Printer Setup`,label:`Thermal Printer Setup Assistance`,icon:`🖨️`},{value:`General Question`,label:`General Question`,icon:`❓`}]})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Your Message / Suggestion *`}),L.jsx(`textarea`,{rows:5,required:!0,placeholder:`Describe your issue or what feature you'd like to see added to ShopSavy...`,value:e,onChange:e=>t(e.target.value),className:`form-textarea`})]}),L.jsxs(`button`,{type:`submit`,className:`btn-primary`,style:{justifyContent:`center`},children:[L.jsx(V.Send,{size:16}),` Submit Message`]})]})]}),L.jsx(`div`,{className:`side-support-cards`,children:L.jsxs(`div`,{className:`retail-card`,children:[L.jsx(`h3`,{className:`contact-title`,children:`Direct Support Channels`}),L.jsxs(`div`,{className:`support-list`,children:[L.jsxs(`div`,{className:`sup-item`,children:[L.jsx(`span`,{className:`sup-icon`,children:`📧`}),L.jsxs(`div`,{children:[L.jsx(`strong`,{children:`Email Support`}),L.jsx(`p`,{children:`abhigoud198484@gmail.com`})]})]}),L.jsxs(`div`,{className:`sup-item`,children:[L.jsx(`span`,{className:`sup-icon`,children:`📞`}),L.jsxs(`div`,{children:[L.jsx(`strong`,{children:`Merchant Hotline`}),L.jsx(`p`,{children:`+91 98765 43210 (9 AM - 9 PM)`})]})]}),L.jsxs(`div`,{className:`sup-item`,children:[L.jsx(`span`,{className:`sup-icon`,children:`🌐`}),L.jsxs(`div`,{children:[L.jsx(`strong`,{children:`Live Demo & Docs`}),L.jsx(`p`,{children:`stocksavy.vercel.app`})]})]})]})]})})]}),L.jsx(`style`,{jsx:!0,children:`
        .help-page {
          display: flex;
          flex-direction: column;
        }

        .help-grid {
          display: grid;
          grid-template-columns: 1.6fr 1fr;
          gap: 20px;
        }

        @media (max-width: 900px) {
          .help-grid {
            grid-template-columns: 1fr;
          }
        }

        .thank-you-box {
          text-align: center;
          padding: 40px 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          color: #0f172a;
        }

        .side-support-cards {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .contact-title {
          font-size: 15px;
          font-weight: 700;
          color: var(--text-main, #0f172a);
          margin-bottom: 14px;
        }

        .support-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .sup-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 10px;
          background: var(--bg-muted, #f8fafc);
          border: 1px solid var(--border-subtle, #e2e8f0);
          border-radius: 8px;
          font-size: 13px;
          color: var(--text-main, #0f172a);
        }

        .sup-item p {
          color: var(--text-muted, #64748b);
          font-size: 12px;
          margin-top: 2px;
        }

        .sup-icon {
          font-size: 20px;
        }

        :global([data-theme="dark"]) .contact-title {
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .sup-item {
          background: #1e293b;
          border-color: #374151;
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .sup-item p {
          color: #94a3b8;
        }

        :global([data-theme="dark"]) .thank-you-box {
          color: #f8fafc;
        }
      `})]})}function yy(){let[e,t]=y.useState(null),[n,r]=y.useState(!1),[i,a]=y.useState(``),[o,s]=y.useState(``),[c,l]=y.useState(``),[u,d]=y.useState(``),[f,p]=y.useState(10);if(y.useEffect(()=>{let e=z();return t(e.getState()),e.subscribe(e=>t({...e}))},[]),!e)return null;let m=z();e.settings?.currency;let h=e.batches||[],g=e.products||[],_=new Date,v=h.filter(e=>{let t=new Date(e.expiryDate),n=Math.ceil((t.getTime()-_.getTime())/864e5);return n>=0&&n<=7});h.filter(e=>new Date(e.expiryDate)<_);let b=e=>{confirm(`Write off ${e.quantity} units of expired batch ${e.batchNumber}?`)&&(m.recordStockMovement({productId:e.productId,productName:e.productName,sku:`BATCH-${e.batchNumber}`,type:`EXPIRED`,quantityDelta:-e.quantity,previousStock:e.quantity,newStock:0,reference:e.batchNumber,reason:`Written off expired batch (Exp: ${e.expiryDate})`}),alert(`Batch ${e.batchNumber} written off and recorded in Stock Ledger.`))};return L.jsxs(`div`,{className:`batches-page`,children:[L.jsxs(`div`,{className:`page-header`,children:[L.jsxs(`div`,{children:[L.jsx(`h1`,{className:`page-title`,children:`Batch & Expiry Date Tracking`}),L.jsx(`p`,{className:`page-subtitle`,children:`Essential for grocery, dairy, and pharmaceuticals — monitor perishable stock and prevent expired sales`})]}),L.jsxs(`button`,{className:`btn-primary`,onClick:()=>r(!0),children:[L.jsx(V.Plus,{size:16}),` Register New Batch`]})]}),v.length>0&&L.jsxs(`div`,{className:`expiry-alert-banner`,children:[L.jsx(V.AlertTriangle,{size:20,color:`#D97706`}),L.jsxs(`div`,{style:{flex:1},children:[L.jsxs(`strong`,{children:[`⚠ `,v.length,` batch(es) expiring within 7 days!`]}),L.jsx(`p`,{style:{fontSize:`12px`,margin:`2px 0 0`},children:`Put near-expiry batches on discount or clearance to minimize spoilage loss.`})]})]}),L.jsx(`div`,{className:`retail-table-wrapper`,style:{marginTop:`16px`},children:L.jsxs(`table`,{className:`retail-table`,children:[L.jsx(`thead`,{children:L.jsxs(`tr`,{children:[L.jsx(`th`,{children:`Product`}),L.jsx(`th`,{children:`Batch Number`}),L.jsx(`th`,{children:`MFG Date`}),L.jsx(`th`,{children:`Expiry Date`}),L.jsx(`th`,{children:`Days Left`}),L.jsx(`th`,{children:`Quantity`}),L.jsx(`th`,{children:`Status`}),L.jsx(`th`,{style:{textAlign:`right`},children:`Actions`})]})}),L.jsx(`tbody`,{children:h.map(e=>{let t=new Date(e.expiryDate),n=Math.ceil((t.getTime()-_.getTime())/864e5),r=n<0,i=n>=0&&n<=7;return L.jsxs(`tr`,{children:[L.jsx(`td`,{children:L.jsx(`strong`,{children:e.productName})}),L.jsx(`td`,{children:L.jsx(`span`,{style:{fontFamily:`monospace`,fontWeight:`700`,color:`#4F46E5`},children:e.batchNumber})}),L.jsx(`td`,{children:e.mfgDate}),L.jsx(`td`,{children:L.jsx(`strong`,{children:e.expiryDate})}),L.jsx(`td`,{children:L.jsx(`span`,{style:{fontWeight:`700`,color:r?`#ef4444`:i?`#d97706`:`#10b981`},children:r?`Expired ${Math.abs(n)}d ago`:`${n} days left`})}),L.jsxs(`td`,{children:[L.jsx(`strong`,{children:e.quantity}),` units`]}),L.jsx(`td`,{children:L.jsxs(`span`,{className:`badge-pill ${r?`badge-out-of-stock`:i?`badge-low-stock`:`badge-in-stock`}`,children:[`● `,r?`EXPIRED`:i?`EXPIRING SOON`:`FRESH`]})}),L.jsx(`td`,{style:{textAlign:`right`},children:r?L.jsx(`button`,{className:`btn-danger`,onClick:()=>b(e),children:`Write Off Stock`}):L.jsx(`span`,{style:{fontSize:`12px`,color:`#64748b`},children:`Active on shelf`})})]},e.id)})})]})}),n&&L.jsx(`div`,{className:`modal-overlay`,onClick:()=>r(!1),children:L.jsx(`div`,{className:`modal-box`,onClick:e=>e.stopPropagation(),children:L.jsxs(`form`,{onSubmit:t=>{t.preventDefault();let n=g.find(e=>e.id===i);if(!n)return;let a={id:`batch_${Date.now()}`,productId:n.id,productName:n.name,batchNumber:o||`BTH-${Date.now().toString().slice(-4)}`,mfgDate:c||new Date().toISOString().split(`T`)[0],expiryDate:u,quantity:Number(f)||1,costPrice:n.purchasePrice,storeId:e.settings.activeStoreId,status:`GOOD`};e.batches=[a,...e.batches],m.saveState(),r(!1)},children:[L.jsxs(`div`,{className:`modal-header`,children:[L.jsx(`h3`,{className:`modal-title`,children:`Register Product Batch`}),L.jsx(`button`,{type:`button`,className:`modal-close`,onClick:()=>r(!1),children:`✕`})]}),L.jsxs(`div`,{className:`modal-body`,style:{padding:`16px`,display:`flex`,flexDirection:`column`,gap:`12px`},children:[L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Select Perishable Product *`}),L.jsxs(`select`,{required:!0,value:i,onChange:e=>a(e.target.value),className:`form-select`,children:[L.jsx(`option`,{value:``,children:`Choose product...`}),g.map(e=>L.jsx(`option`,{value:e.id,children:e.name},e.id))]})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Batch Code / Lot Number`}),L.jsx(`input`,{type:`text`,placeholder:`e.g. AM2408A`,value:o,onChange:e=>s(e.target.value),className:`form-input`})]}),L.jsxs(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:`10px`},children:[L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`MFG Date`}),L.jsx(`input`,{type:`date`,value:c,onChange:e=>l(e.target.value),className:`form-input`})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Expiry Date *`}),L.jsx(`input`,{type:`date`,required:!0,value:u,onChange:e=>d(e.target.value),className:`form-input`})]})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Batch Quantity`}),L.jsx(`input`,{type:`number`,min:1,value:f,onChange:e=>p(Number(e.target.value)),className:`form-input`})]}),L.jsx(`button`,{type:`submit`,className:`btn-primary`,style:{justifyContent:`center`},children:`Save Batch`})]})]})})}),L.jsx(`style`,{jsx:!0,children:`
        .batches-page {
          display: flex;
          flex-direction: column;
        }

        .expiry-alert-banner {
          display: flex;
          align-items: center;
          gap: 12px;
          background: #fffbeb;
          border: 1px solid #fde68a;
          color: #92400e;
          padding: 14px 18px;
          border-radius: 10px;
          margin-bottom: 16px;
        }

        :global([data-theme="dark"]) .expiry-alert-banner {
          background: #451a03 !important;
          border-color: #78350f !important;
          color: #fef08a !important;
        }

        :global([data-theme="dark"]) .expiry-alert-banner p {
          color: #fde047 !important;
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 16px;
        }

        .modal-box {
          background: var(--bg-card, #ffffff);
          border-radius: 12px;
          max-width: 480px;
          width: 100%;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          overflow: hidden;
          border: 1px solid var(--border-subtle, #e2e8f0);
        }

        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 18px;
          border-bottom: 1px solid var(--border-subtle, #e2e8f0);
          background: var(--bg-muted, #f8fafc);
        }

        .modal-title {
          font-size: 14px;
          font-weight: 700;
          color: var(--text-main, #0f172a);
        }

        .modal-close {
          background: transparent;
          border: none;
          color: var(--text-muted, #64748b);
          cursor: pointer;
        }

        :global([data-theme="dark"]) .modal-box {
          background: #111827;
          border-color: #374151;
        }

        :global([data-theme="dark"]) .modal-header {
          background: #090d16;
          border-bottom-color: #1f2937;
        }

        :global([data-theme="dark"]) .modal-title {
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .modal-close {
          color: #94a3b8;
        }
      `})]})}function by(){let[e,t]=y.useState(null),[n,r]=y.useState(``),[i,a]=y.useState(`ALL`),[o,s]=y.useState(!1),[c,l]=y.useState(``),[u,d]=y.useState(0),[f,p]=y.useState(`DAMAGE`),[m,h]=y.useState(``);if(y.useEffect(()=>{let e=z();return t(e.getState()),e.subscribe(e=>t({...e}))},[]),!e)return null;let g=z(),_=e.stockMovements||[],v=e.products||[],b=n.toLowerCase().trim(),x=_.filter(e=>{let t=i===`ALL`||e.type===i,n=!b||e.productName.toLowerCase().includes(b)||e.sku.toLowerCase().includes(b)||e.reference&&e.reference.toLowerCase().includes(b)||e.staffName&&e.staffName.toLowerCase().includes(b)||e.reason&&e.reason.toLowerCase().includes(b);return t&&n}),S=_.filter(e=>e.quantityDelta>0).reduce((e,t)=>e+t.quantityDelta,0),C=_.filter(e=>e.quantityDelta<0).reduce((e,t)=>e+Math.abs(t.quantityDelta),0),w=()=>{let e=[`Timestamp`,`Product Name`,`SKU`,`Movement Type`,`Quantity Delta`,`Previous Stock`,`New Stock`,`Reference`,`Reason`,`Staff Member`],t=_.map(e=>[`"${new Date(e.date).toLocaleString(`en-IN`)}"`,`"${e.productName}"`,`"${e.sku}"`,e.type,e.quantityDelta,e.previousStock,e.newStock,`"${e.reference||``}"`,`"${e.reason||``}"`,`"${e.staffName||``}"`]),n=`data:text/csv;charset=utf-8,`+[e.join(`,`),...t.map(e=>e.join(`,`))].join(`
`),r=document.createElement(`a`);r.setAttribute(`href`,encodeURI(n)),r.setAttribute(`download`,`shopsavy_stock_ledger_${new Date().toISOString().split(`T`)[0]}.csv`),document.body.appendChild(r),r.click(),r.remove()},T=e=>{if(e.preventDefault(),!c||u===0)return;let t=v.find(e=>e.id===c);if(!t)return;let n=t.stock,r=Math.max(0,n+Number(u));g.updateProduct(t.id,{stock:r,stockAdjustmentReason:`${f}: ${m}`}),s(!1),l(``),d(0),h(``)},E={SALE:`badge-paid`,SALE_RETURN:`badge-in-stock`,PURCHASE:`badge-in-stock`,PURCHASE_RETURN:`badge-out-of-stock`,DAMAGE:`badge-out-of-stock`,LOSS:`badge-out-of-stock`,THEFT:`badge-out-of-stock`,EXPIRED:`badge-low-stock`,STOCK_COUNT:`badge-ordered`,MANUAL_ADJUSTMENT:`badge-draft`,TRANSFER_IN:`badge-in-stock`,TRANSFER_OUT:`badge-low-stock`};return L.jsxs(`div`,{className:`ledger-page`,children:[L.jsxs(`div`,{className:`page-header`,children:[L.jsxs(`div`,{children:[L.jsx(`h1`,{className:`page-title`,children:`Stock Movement Audit Ledger`}),L.jsx(`p`,{className:`page-subtitle`,children:`Immutable log of all inventory changes: Sales, Purchases, Returns, Damages, and Stock Counts`})]}),L.jsxs(`div`,{style:{display:`flex`,gap:`8px`},children:[L.jsxs(`button`,{className:`btn-secondary`,onClick:w,children:[L.jsx(V.Download,{size:16}),` Export Ledger CSV`]}),L.jsxs(`button`,{className:`btn-primary`,onClick:()=>s(!0),children:[L.jsx(V.Plus,{size:16}),` Record Stock Adjustment`]})]})]}),L.jsxs(`div`,{className:`ledger-stats-grid`,children:[L.jsxs(`div`,{className:`retail-card stat-box`,children:[L.jsx(`span`,{className:`stat-label`,children:`Total Stock Received (Inflow)`}),L.jsxs(`span`,{className:`stat-value text-success`,children:[`+`,S.toLocaleString(`en-IN`),` units`]}),L.jsx(`span`,{className:`stat-sub`,children:`From Purchases & Returns`})]}),L.jsxs(`div`,{className:`retail-card stat-box`,children:[L.jsx(`span`,{className:`stat-label`,children:`Total Stock Dispatched (Outflow)`}),L.jsxs(`span`,{className:`stat-value text-rose`,children:[`-`,C.toLocaleString(`en-IN`),` units`]}),L.jsx(`span`,{className:`stat-sub`,children:`From POS Sales, Damages & Theft`})]}),L.jsxs(`div`,{className:`retail-card stat-box`,children:[L.jsx(`span`,{className:`stat-label`,children:`Total Recorded Audit Events`}),L.jsxs(`span`,{className:`stat-value`,children:[_.length,` records`]}),L.jsx(`span`,{className:`stat-sub`,children:`All stores combined`})]})]}),L.jsx(`div`,{className:`retail-card filter-bar`,style:{marginTop:`16px`},children:L.jsxs(`div`,{className:`filter-row`,children:[L.jsxs(`div`,{className:`search-box`,children:[L.jsx(V.Search,{size:16,color:`#64748B`}),L.jsx(`input`,{type:`text`,placeholder:`Search product, SKU, invoice #, PO #, staff member...`,value:n,onChange:e=>r(e.target.value),className:`search-input`})]}),L.jsx(py,{label:`Movement Type`,value:i,onChange:a,options:[{value:`ALL`,label:`All Movement Types (${_.length})`,icon:`📋`},{value:`SALE`,label:`SALE (POS Checkout Outflow)`,icon:`🛒`,badge:`Outflow`,badgeColor:`#ef4444`},{value:`PURCHASE`,label:`PURCHASE (PO Inflow)`,icon:`📦`,badge:`Inflow`,badgeColor:`#10b981`},{value:`SALE_RETURN`,label:`SALE_RETURN (Customer Return)`,icon:`🔄`,badge:`Inflow`,badgeColor:`#10b981`},{value:`DAMAGE`,label:`DAMAGE (Broken / Defective)`,icon:`⚠️`,badge:`Write-off`,badgeColor:`#f59e0b`},{value:`LOSS`,label:`LOSS (Missing / Unaccounted)`,icon:`❓`},{value:`EXPIRED`,label:`EXPIRED (Expired Batches)`,icon:`⏳`},{value:`STOCK_COUNT`,label:`STOCK_COUNT (Physical Audit)`,icon:`🔍`},{value:`MANUAL_ADJUSTMENT`,label:`MANUAL_ADJUSTMENT`,icon:`✏️`},{value:`TRANSFER_IN`,label:`TRANSFER_IN (Branch Receive)`,icon:`📥`},{value:`TRANSFER_OUT`,label:`TRANSFER_OUT (Branch Dispatch)`,icon:`📤`}],placeholder:`All Movement Types`,minWidth:`240px`})]})}),L.jsx(`div`,{className:`retail-table-wrapper`,style:{marginTop:`16px`},children:L.jsxs(`table`,{className:`retail-table`,children:[L.jsx(`thead`,{children:L.jsxs(`tr`,{children:[L.jsx(`th`,{children:`Date & Time`}),L.jsx(`th`,{children:`Product`}),L.jsx(`th`,{children:`SKU`}),L.jsx(`th`,{children:`Movement Type`}),L.jsx(`th`,{style:{textAlign:`center`},children:`Delta Qty`}),L.jsx(`th`,{children:`Prev Stock`}),L.jsx(`th`,{children:`New Stock`}),L.jsx(`th`,{children:`Reference`}),L.jsx(`th`,{children:`Reason / Notes`}),L.jsx(`th`,{children:`Staff`})]})}),L.jsx(`tbody`,{children:x.length===0?L.jsx(`tr`,{children:L.jsx(`td`,{colSpan:10,style:{textAlign:`center`,padding:`40px`,color:`#94a3b8`},children:`No stock movements match your filter.`})}):x.map(e=>L.jsxs(`tr`,{children:[L.jsxs(`td`,{style:{whiteSpace:`nowrap`},children:[L.jsx(`div`,{style:{fontSize:`12px`,fontWeight:`600`,color:`var(--text-main)`},children:new Date(e.date).toLocaleDateString(`en-IN`,{day:`numeric`,month:`short`,year:`numeric`})}),L.jsx(`div`,{style:{fontSize:`11px`,color:`var(--text-muted)`},children:new Date(e.date).toLocaleTimeString(`en-IN`,{hour:`2-digit`,minute:`2-digit`})})]}),L.jsx(`td`,{children:L.jsx(`strong`,{children:e.productName})}),L.jsx(`td`,{children:L.jsx(`span`,{style:{fontSize:`12px`,fontFamily:`monospace`,color:`var(--text-muted)`},children:e.sku})}),L.jsx(`td`,{children:L.jsx(`span`,{className:`badge-pill ${E[e.type]||`badge-draft`}`,children:e.type})}),L.jsx(`td`,{style:{textAlign:`center`},children:L.jsx(`strong`,{style:{fontSize:`14px`,color:e.quantityDelta>0?`#10B981`:`#EF4444`},children:e.quantityDelta>0?`+${e.quantityDelta}`:e.quantityDelta})}),L.jsx(`td`,{children:e.previousStock}),L.jsx(`td`,{children:L.jsx(`strong`,{children:e.newStock})}),L.jsx(`td`,{children:L.jsx(`span`,{style:{fontSize:`12px`,fontWeight:`600`,color:`#818CF8`},children:e.reference||`—`})}),L.jsx(`td`,{style:{maxWidth:`200px`},children:L.jsx(`span`,{style:{fontSize:`12px`,color:`var(--text-muted)`},children:e.reason||`—`})}),L.jsx(`td`,{children:L.jsx(`span`,{style:{fontSize:`12px`,color:`var(--text-body)`},children:e.staffName||`Staff`})})]},e.id))})]})}),o&&L.jsx(`div`,{className:`modal-overlay`,onClick:()=>s(!1),children:L.jsx(`div`,{className:`modal-box`,onClick:e=>e.stopPropagation(),children:L.jsxs(`form`,{onSubmit:T,children:[L.jsxs(`div`,{className:`modal-header`,children:[L.jsx(`h3`,{className:`modal-title`,children:`Record Stock Adjustment`}),L.jsx(`button`,{type:`button`,className:`modal-close`,onClick:()=>s(!1),children:`✕`})]}),L.jsxs(`div`,{className:`modal-body`,style:{padding:`16px`,display:`flex`,flexDirection:`column`,gap:`12px`},children:[L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Select Product *`}),L.jsxs(`select`,{required:!0,value:c,onChange:e=>l(e.target.value),className:`form-select`,children:[L.jsx(`option`,{value:``,children:`Choose product to adjust...`}),v.map(e=>L.jsxs(`option`,{value:e.id,children:[e.name,` (Current Stock: `,e.stock,` `,e.unit,`)`]},e.id))]})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Adjustment Reason / Type`}),L.jsxs(`select`,{value:f,onChange:e=>p(e.target.value),className:`form-select`,children:[L.jsx(`option`,{value:`DAMAGE`,children:`DAMAGE (Broken / Defective items)`}),L.jsx(`option`,{value:`LOSS`,children:`LOSS (Missing / Theft)`}),L.jsx(`option`,{value:`EXPIRED`,children:`EXPIRED (Past expiry date)`}),L.jsx(`option`,{value:`MANUAL_ADJUSTMENT`,children:`MANUAL CORRECTION`})]})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Quantity Delta (+/- units) *`}),L.jsx(`input`,{type:`number`,required:!0,placeholder:`e.g. -3 or +10`,value:u,onChange:e=>d(Number(e.target.value)),className:`form-input`}),L.jsx(`span`,{style:{fontSize:`11px`,color:`#64748b`},children:`Use negative numbers (-3) for damages/loss and positive (+5) for found stock.`})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Incident Notes / Explanation`}),L.jsx(`textarea`,{rows:2,placeholder:`e.g. Bottles broken during shelf restocking`,value:m,onChange:e=>h(e.target.value),className:`form-textarea`})]}),L.jsx(`button`,{type:`submit`,className:`btn-primary`,style:{justifyContent:`center`},children:`Save Stock Adjustment & Write Ledger`})]})]})})}),L.jsx(`style`,{jsx:!0,children:`
        .ledger-page {
          display: flex;
          flex-direction: column;
        }

        .ledger-stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
        }

        .stat-box {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .stat-label {
          font-size: 11px;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
        }

        .stat-value {
          font-size: 22px;
          font-weight: 800;
          color: #0f172a;
        }

        .stat-sub {
          font-size: 11px;
          color: #94a3b8;
        }

        .text-success { color: #10b981; }
        .text-rose { color: #ef4444; }

        .filter-bar {
          padding: 14px 18px;
        }

        .filter-row {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .search-box {
          flex: 1;
          min-width: 260px;
          display: flex;
          align-items: center;
          gap: 8px;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          padding: 7px 12px;
          border-radius: 8px;
        }

        .search-input {
          flex: 1;
          border: none;
          outline: none;
          font-size: 13px;
        }

        .filter-item {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .filter-label {
          font-size: 12px;
          font-weight: 600;
          color: #64748b;
          white-space: nowrap;
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 16px;
        }

        .modal-box {
          background: #ffffff;
          border-radius: 12px;
          max-width: 480px;
          width: 100%;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }

        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 18px;
          border-bottom: 1px solid #e2e8f0;
          background: #f8fafc;
        }

        .modal-title {
          font-size: 14px;
          font-weight: 700;
          color: #0f172a;
        }

        .modal-close {
          background: transparent;
          border: none;
          color: #64748b;
          cursor: pointer;
        }
      `})]})}function xy(){let[e,t]=y.useState(null),[n,r]=y.useState(`ALL`),[i,a]=y.useState({}),[o,s]=y.useState({}),[c,l]=y.useState(``),[u,d]=y.useState(!1);if(y.useEffect(()=>{let e=z();t(e.getState());let n={},r={};return e.getState().products.forEach(e=>{n[e.id]=e.stock,r[e.id]=`Counting correction`}),a(n),s(r),e.subscribe(e=>t({...e}))},[]),!e)return null;let f=z(),p=e.settings?.currency||`₹`,m=e.products||[],h=e.categories||[],g=n===`ALL`?m:m.filter(e=>e.category===n),_=(e,t)=>{a({...i,[e]:Math.max(0,Number(t)||0)})},v=(e,t)=>{s({...o,[e]:t})},b=0,x=0;g.forEach(e=>{let t=(i[e.id]===void 0?e.stock:i[e.id])-e.stock;t!==0&&(b++,x+=t*(e.purchasePrice||e.sellingPrice))});let S=()=>{let e=[];g.forEach(t=>{let n=i[t.id]===void 0?t.stock:i[t.id],r=n-t.stock;r!==0&&e.push({productId:t.id,systemCount:t.stock,physicalCount:n,difference:r,reason:o[t.id]||`Counting correction`})}),e.length===0?alert(`No discrepancies detected. All physical counts match system records!`):confirm(`Apply stock adjustments for ${e.length} products? This will update inventory balances and record audit ledger entries.`)&&(f.applyStockCountAdjustment({counts:e,notes:c||`Routine stock count`}),d(!0),setTimeout(()=>d(!1),4e3))};return L.jsxs(`div`,{className:`stock-count-page`,children:[L.jsxs(`div`,{className:`page-header`,children:[L.jsxs(`div`,{children:[L.jsx(`h1`,{className:`page-title`,children:`Physical Stock Count & Reconciliation`}),L.jsx(`p`,{className:`page-subtitle`,children:`Audit store inventory, record discrepancies with reasons, and reconcile ledger balances`})]}),L.jsx(`div`,{style:{display:`flex`,gap:`8px`},children:L.jsxs(`button`,{className:`btn-primary`,onClick:S,disabled:b===0,children:[L.jsx(V.CheckCircle,{size:16}),` Apply Adjustments (`,b,` items)`]})})]}),u&&L.jsxs(`div`,{className:`success-banner`,children:[L.jsx(V.CheckCircle,{size:20,color:`#10B981`}),L.jsx(`span`,{children:`Physical stock count applied successfully! Stock balances updated and ledger audit records created.`})]}),L.jsxs(`div`,{className:`count-stats-grid`,children:[L.jsxs(`div`,{className:`retail-card count-stat`,children:[L.jsx(`span`,{className:`stat-label`,children:`Products in Session`}),L.jsxs(`span`,{className:`stat-val`,children:[g.length,` items`]})]}),L.jsxs(`div`,{className:`retail-card count-stat`,children:[L.jsx(`span`,{className:`stat-label`,children:`Items with Variance`}),L.jsxs(`span`,{className:`stat-val ${b>0?`text-amber`:`text-success`}`,children:[b,` discrepancies`]})]}),L.jsxs(`div`,{className:`retail-card count-stat`,children:[L.jsx(`span`,{className:`stat-label`,children:`Estimated Variance Valuation`}),L.jsxs(`span`,{className:`stat-val ${x<0?`text-rose`:`text-success`}`,children:[x<0?`-`:`+`,p,Math.abs(x).toLocaleString(`en-IN`)]})]})]}),L.jsxs(`div`,{className:`category-bar`,children:[L.jsxs(`button`,{className:`tab-btn ${n===`ALL`?`tab-active`:``}`,onClick:()=>r(`ALL`),children:[`All Items (`,m.length,`)`]}),h.map(e=>L.jsx(`button`,{className:`tab-btn ${n===e.id?`tab-active`:``}`,onClick:()=>r(e.id),children:e.name},e.id))]}),L.jsx(`div`,{className:`retail-table-wrapper`,style:{marginTop:`16px`},children:L.jsxs(`table`,{className:`retail-table`,children:[L.jsx(`thead`,{children:L.jsxs(`tr`,{children:[L.jsx(`th`,{children:`Product Name`}),L.jsx(`th`,{children:`SKU / Barcode`}),L.jsx(`th`,{style:{textAlign:`center`},children:`System Count`}),L.jsx(`th`,{style:{textAlign:`center`,width:`130px`},children:`Physical Counted`}),L.jsx(`th`,{style:{textAlign:`center`},children:`Difference`}),L.jsx(`th`,{children:`Discrepancy Reason`}),L.jsx(`th`,{style:{textAlign:`right`},children:`Cost Impact`})]})}),L.jsx(`tbody`,{children:g.map(e=>{let t=i[e.id]===void 0?e.stock:i[e.id],n=t-e.stock,r=n*(e.purchasePrice||e.sellingPrice),a=n!==0;return L.jsxs(`tr`,{className:a?`row-discrepant`:``,children:[L.jsxs(`td`,{children:[L.jsx(`strong`,{children:e.name}),L.jsxs(`div`,{style:{fontSize:`11px`,color:`#64748b`},children:[e.location||`Shelf`,` • `,e.unit]})]}),L.jsx(`td`,{children:L.jsx(`span`,{style:{fontSize:`12px`,fontFamily:`monospace`,color:`#475569`},children:e.sku})}),L.jsx(`td`,{style:{textAlign:`center`},children:L.jsxs(`span`,{className:`system-stock-badge`,children:[e.stock,` `,e.unit]})}),L.jsx(`td`,{style:{textAlign:`center`},children:L.jsx(`input`,{type:`number`,min:0,value:t,onChange:t=>_(e.id,t.target.value),className:`count-input`})}),L.jsx(`td`,{style:{textAlign:`center`},children:L.jsx(`span`,{className:`diff-badge ${n>0?`diff-pos`:n<0?`diff-neg`:`diff-zero`}`,children:n>0?`+${n}`:n})}),L.jsx(`td`,{children:a?L.jsxs(`select`,{value:o[e.id]||`Counting correction`,onChange:t=>v(e.id,t.target.value),className:`form-select`,style:{fontSize:`12px`,padding:`4px 8px`},children:[L.jsx(`option`,{value:`Damaged`,children:`◉ Damaged (Broken/Defective)`}),L.jsx(`option`,{value:`Missing`,children:`○ Missing (Theft/Loss)`}),L.jsx(`option`,{value:`Counting correction`,children:`○ Counting Correction`}),L.jsx(`option`,{value:`Expired`,children:`○ Expired items`})]}):L.jsx(`span`,{style:{fontSize:`12px`,color:`#10b981`},children:`✓ Matches system`})}),L.jsx(`td`,{style:{textAlign:`right`},children:L.jsx(`span`,{style:{fontWeight:`700`,color:r<0?`#ef4444`:r>0?`#10b981`:`#64748b`},children:r===0?`₹0`:`${r<0?`-`:`+`}${p}${Math.abs(r)}`})})]},e.id)})})]})}),L.jsx(`div`,{className:`retail-card`,style:{marginTop:`16px`},children:L.jsxs(`div`,{style:{display:`flex`,alignItems:`center`,gap:`16px`,flexWrap:`wrap`},children:[L.jsxs(`div`,{style:{flex:1},children:[L.jsx(`label`,{className:`form-label`,children:`Audit Session Notes`}),L.jsx(`input`,{type:`text`,placeholder:`e.g. End of August physical audit performed by Aman Verma`,value:c,onChange:e=>l(e.target.value),className:`form-input`})]}),L.jsxs(`button`,{className:`btn-primary`,onClick:S,disabled:b===0,style:{marginTop:`22px`,padding:`10px 20px`},children:[L.jsx(V.CheckCircle,{size:18}),` Apply `,b,` Stock Adjustments`]})]})}),L.jsx(`style`,{jsx:!0,children:`
        .stock-count-page {
          display: flex;
          flex-direction: column;
        }

        .success-banner {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #ecfdf5;
          border: 1px solid #a7f3d0;
          color: #065f46;
          padding: 12px 16px;
          border-radius: 8px;
          margin-bottom: 16px;
          font-size: 13px;
          font-weight: 600;
        }

        .count-stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 14px;
        }

        .count-stat {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .stat-label {
          font-size: 11px;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
        }

        .stat-val {
          font-size: 20px;
          font-weight: 800;
          color: #0f172a;
        }

        .text-amber { color: #d97706; }
        .text-rose { color: #ef4444; }
        .text-success { color: #10b981; }

        .category-bar {
          display: flex;
          align-items: center;
          gap: 6px;
          overflow-x: auto;
          margin-top: 16px;
          padding-bottom: 4px;
        }

        .tab-btn {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          padding: 7px 14px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
          color: #475569;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.15s;
        }

        .tab-btn:hover {
          background: #f8fafc;
          border-color: #cbd5e1;
        }

        .tab-active {
          background: #4f46e5;
          color: #ffffff;
          border-color: #4f46e5;
        }

        .row-discrepant {
          background: #fffbeb;
        }

        .system-stock-badge {
          background: #f1f5f9;
          padding: 4px 8px;
          border-radius: 4px;
          font-weight: 600;
          color: #334155;
          font-size: 12px;
        }

        .count-input {
          width: 80px;
          text-align: center;
          border: 2px solid #cbd5e1;
          border-radius: 6px;
          padding: 6px;
          font-size: 14px;
          font-weight: 800;
          color: #0f172a;
          outline: none;
        }

        .count-input:focus {
          border-color: #4f46e5;
          box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
        }

        .diff-badge {
          font-size: 12px;
          font-weight: 800;
          padding: 3px 8px;
          border-radius: 4px;
        }

        .diff-pos { background: #d1fae5; color: #047857; }
        .diff-neg { background: #fee2e2; color: #b91c1c; }
        .diff-zero { background: #f1f5f9; color: #64748b; }
      `})]})}function Sy(){let[e,t]=y.useState(null),[n,r]=y.useState(!1),[i,a]=y.useState([{id:`tr_01`,transferNumber:`TR-2026-0012`,fromStoreName:`Central Warehouse (Mandideep)`,toStoreName:`Bhopal Main Store (M.P. Nagar)`,productName:`Coca Cola Bottle (500ml)`,quantity:40,status:`COMPLETED`,date:`2026-08-27T10:00:00Z`,staffName:`Sunil Patel`},{id:`tr_02`,transferNumber:`TR-2026-0011`,fromStoreName:`Central Warehouse (Mandideep)`,toStoreName:`Indore Branch (Vijay Nagar)`,productName:`Nike Dri-FIT Cotton Crew T-Shirt`,quantity:15,status:`IN_TRANSIT`,date:`2026-08-29T11:30:00Z`,staffName:`Aman Verma`}]),[o,s]=y.useState(`store_central_warehouse`),[c,l]=y.useState(`store_bhopal_main`),[u,d]=y.useState(``),[f,p]=y.useState(10);if(y.useEffect(()=>{let e=z();return t(e.getState()),e.subscribe(e=>t({...e}))},[]),!e)return null;let m=z(),h=e.products||[],g=e.settings?.stores||[];return L.jsxs(`div`,{className:`transfers-page`,children:[L.jsxs(`div`,{className:`page-header`,children:[L.jsxs(`div`,{children:[L.jsx(`h1`,{className:`page-title`,children:`Store & Warehouse Stock Transfers`}),L.jsx(`p`,{className:`page-subtitle`,children:`Transfer inventory between retail branches and central warehouses with automated dispatch ledgers`})]}),L.jsxs(`button`,{className:`btn-primary`,onClick:()=>r(!0),children:[L.jsx(V.Plus,{size:16}),` New Stock Transfer`]})]}),L.jsx(`div`,{className:`stores-grid`,children:g.map(e=>L.jsxs(`div`,{className:`retail-card store-card`,children:[L.jsxs(`div`,{className:`store-badge-row`,children:[L.jsx(`span`,{className:`store-code`,children:e.code}),e.isDefault&&L.jsx(`span`,{className:`default-pill`,children:`Default HQ`})]}),L.jsx(`h3`,{className:`store-name-title`,children:e.name}),L.jsx(`p`,{className:`store-desc`,children:`Active store location linked to retail OS`})]},e.id))}),L.jsx(`div`,{className:`retail-table-wrapper`,style:{marginTop:`20px`},children:L.jsxs(`table`,{className:`retail-table`,children:[L.jsx(`thead`,{children:L.jsxs(`tr`,{children:[L.jsx(`th`,{children:`Transfer ID`}),L.jsx(`th`,{children:`Date`}),L.jsx(`th`,{children:`From (Source)`}),L.jsx(`th`,{children:`To (Destination)`}),L.jsx(`th`,{children:`Product`}),L.jsx(`th`,{style:{textAlign:`center`},children:`Quantity`}),L.jsx(`th`,{children:`Status`}),L.jsx(`th`,{children:`Authorizer`})]})}),L.jsx(`tbody`,{children:i.map(e=>L.jsxs(`tr`,{children:[L.jsx(`td`,{children:L.jsx(`strong`,{style:{color:`#4F46E5`},children:e.transferNumber})}),L.jsx(`td`,{children:new Date(e.date).toLocaleDateString()}),L.jsx(`td`,{children:L.jsx(`span`,{style:{color:`#b91c1c`,fontWeight:`600`},children:e.fromStoreName})}),L.jsx(`td`,{children:L.jsx(`span`,{style:{color:`#047857`,fontWeight:`600`},children:e.toStoreName})}),L.jsx(`td`,{children:e.productName}),L.jsx(`td`,{style:{textAlign:`center`},children:L.jsxs(`strong`,{children:[e.quantity,` units`]})}),L.jsx(`td`,{children:L.jsxs(`span`,{className:`badge-pill ${e.status===`COMPLETED`?`badge-in-stock`:`badge-low-stock`}`,children:[`● `,e.status]})}),L.jsx(`td`,{children:e.staffName})]},e.id))})]})}),n&&L.jsx(`div`,{className:`modal-overlay`,onClick:()=>r(!1),children:L.jsx(`div`,{className:`modal-box`,onClick:e=>e.stopPropagation(),children:L.jsxs(`form`,{onSubmit:e=>{if(e.preventDefault(),o===c){alert(`Source and Destination store cannot be the same!`);return}let t=h.find(e=>e.id===u);if(!t)return;let n=g.find(e=>e.id===o),s=g.find(e=>e.id===c),l={id:`tr_${Date.now()}`,transferNumber:`TR-2026-${Math.floor(1e3+Math.random()*9e3)}`,fromStoreName:n?.name||`Source Store`,toStoreName:s?.name||`Destination Store`,productName:t.name,quantity:Number(f),status:`COMPLETED`,date:new Date().toISOString(),staffName:m.getCurrentStaff().name};m.recordStockMovement({productId:t.id,productName:t.name,sku:t.sku,type:`TRANSFER_OUT`,quantityDelta:-Number(f),previousStock:t.stock,newStock:Math.max(0,t.stock-Number(f)),reference:l.transferNumber,reason:`Transfer dispatched to ${l.toStoreName}`}),a([l,...i]),r(!1),alert(`Transfer #${l.transferNumber} completed! Stock ledger updated.`)},children:[L.jsxs(`div`,{className:`modal-header`,children:[L.jsx(`h3`,{className:`modal-title`,children:`Initiate Inter-Store Stock Transfer`}),L.jsx(`button`,{type:`button`,className:`modal-close`,onClick:()=>r(!1),children:`✕`})]}),L.jsxs(`div`,{className:`modal-body`,style:{padding:`16px`,display:`flex`,flexDirection:`column`,gap:`12px`},children:[L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Source Location (From) *`}),L.jsx(`select`,{value:o,onChange:e=>s(e.target.value),className:`form-select`,children:g.map(e=>L.jsxs(`option`,{value:e.id,children:[e.name,` (`,e.code,`)`]},e.id))})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Destination Location (To) *`}),L.jsx(`select`,{value:c,onChange:e=>l(e.target.value),className:`form-select`,children:g.map(e=>L.jsxs(`option`,{value:e.id,children:[e.name,` (`,e.code,`)`]},e.id))})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Select Product to Transfer *`}),L.jsxs(`select`,{required:!0,value:u,onChange:e=>d(e.target.value),className:`form-select`,children:[L.jsx(`option`,{value:``,children:`Choose product...`}),h.map(e=>L.jsxs(`option`,{value:e.id,children:[e.name,` (Stock: `,e.stock,`)`]},e.id))]})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Transfer Quantity *`}),L.jsx(`input`,{type:`number`,min:1,required:!0,value:f,onChange:e=>p(Number(e.target.value)),className:`form-input`})]}),L.jsx(`button`,{type:`submit`,className:`btn-primary`,style:{justifyContent:`center`},children:`Confirm & Transfer Stock`})]})]})})}),L.jsx(`style`,{jsx:!0,children:`
        .transfers-page {
          display: flex;
          flex-direction: column;
        }

        .stores-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 16px;
        }

        .store-card {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .store-badge-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .store-code {
          font-size: 11px;
          font-weight: 700;
          padding: 2px 6px;
          background: #f1f5f9;
          border-radius: 4px;
          color: #475569;
        }

        .default-pill {
          font-size: 10px;
          font-weight: 700;
          color: #4f46e5;
          background: #eef2ff;
          padding: 2px 6px;
          border-radius: 4px;
        }

        .store-name-title {
          font-size: 15px;
          font-weight: 700;
          color: #0f172a;
        }

        .store-desc {
          font-size: 12px;
          color: #64748b;
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 16px;
        }

        .modal-box {
          background: #ffffff;
          border-radius: 12px;
          max-width: 480px;
          width: 100%;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }

        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 18px;
          border-bottom: 1px solid #e2e8f0;
          background: #f8fafc;
        }

        .modal-title {
          font-size: 14px;
          font-weight: 700;
          color: #0f172a;
        }

        .modal-close {
          background: transparent;
          border: none;
          color: #64748b;
          cursor: pointer;
        }
      `})]})}function Cy(){let[e,t]=y.useState(null),[n,r]=y.useState(!1),[i,a]=y.useState(null),[o,s]=y.useState({}),[c,l]=y.useState(``),[u,d]=y.useState(``),[f,p]=y.useState(``),[m,h]=y.useState([{productId:``,quantity:20,costPrice:0}]);if(y.useEffect(()=>{let e=z();return t(e.getState()),e.subscribe(e=>t({...e}))},[]),!e)return null;let g=z(),_=e.settings?.currency||`₹`,v=e.purchaseOrders||[],b=e.suppliers||[],x=e.products||[],S=()=>{h([...m,{productId:``,quantity:20,costPrice:0}])},C=(e,t,n)=>{let r=[...m];if(t===`productId`){let t=x.find(e=>e.id===n);r[e]={...r[e],productId:n,costPrice:t?t.purchasePrice:0}}else r[e]={...r[e],[t]:n};h(r)},w=e=>{h(m.filter((t,n)=>n!==e))},T=()=>{let e=x.filter(e=>e.stock<=(e.minStock||10));if(e.length===0){alert(`All products are well stocked! No low stock items found.`);return}let t=b[0],n=e.map(e=>({productId:e.id,productName:e.name,quantity:e.reorderQuantity||30,receivedQuantity:0,costPrice:e.purchasePrice,total:(e.reorderQuantity||30)*e.purchasePrice})),r=n.reduce((e,t)=>e+t.total,0);g.createPurchaseOrder({supplierId:t?.id||`sup_sharma`,supplierName:t?.name||`Sharma Distributors`,expectedDate:new Date(Date.now()+2592e5).toISOString().split(`T`)[0],items:n,subtotal:r,tax:Math.round(r*.05),grandTotal:r+Math.round(r*.05),notes:`Auto-generated restock order for low inventory items`}),alert(`Auto Purchase Order created for all low stock items!`)},E=e=>{e.preventDefault();let t=b.find(e=>e.id===c);if(!t){alert(`Please select a supplier`);return}let n=m.filter(e=>e.productId).map(e=>{let t=x.find(t=>t.id===e.productId),n=Number(e.quantity)||1,r=Number(e.costPrice)||0;return{productId:e.productId,productName:t?t.name:`Product`,quantity:n,receivedQuantity:0,costPrice:r,total:n*r}});if(n.length===0){alert(`Please add at least one product to the purchase order.`);return}let i=n.reduce((e,t)=>e+t.total,0);g.createPurchaseOrder({supplierId:t.id,supplierName:t.name,expectedDate:u||new Date(Date.now()+2592e5).toISOString().split(`T`)[0],items:n,subtotal:i,tax:Math.round(i*.05),grandTotal:i+Math.round(i*.05),notes:f}),r(!1),l(``),h([{productId:``,quantity:20,costPrice:0}]),p(``)},D=e=>{a(e);let t={};(e.items||[]).forEach(e=>{t[e.productId]=e.quantity}),s(t)};return L.jsxs(`div`,{className:`orders-page`,children:[L.jsxs(`div`,{className:`page-header`,children:[L.jsxs(`div`,{children:[L.jsx(`h1`,{className:`page-title`,children:`Purchase Orders & Stock Receiving`}),L.jsx(`p`,{className:`page-subtitle`,children:`Procure inventory from suppliers, track deliveries, inspect shipments, and increment stock atomically`})]}),L.jsxs(`div`,{style:{display:`flex`,gap:`8px`,flexWrap:`wrap`},children:[L.jsxs(`button`,{className:`btn-secondary`,onClick:T,children:[L.jsx(V.Sparkles,{size:16}),` Auto-Generate Low Stock PO`]}),L.jsxs(`button`,{className:`btn-primary`,onClick:()=>r(!0),children:[L.jsx(V.Plus,{size:16}),` Create Purchase Order`]})]})]}),L.jsx(`div`,{className:`po-list-grid`,children:v.map(e=>{let t=e.status===`RECEIVED`;return L.jsxs(`div`,{className:`retail-card po-card`,children:[L.jsxs(`div`,{className:`po-top`,children:[L.jsxs(`div`,{children:[L.jsxs(`div`,{className:`po-num-row`,children:[L.jsx(`span`,{className:`po-num`,children:e.poNumber}),L.jsxs(`span`,{className:`badge-pill ${t?`badge-completed`:e.status===`ORDERED`?`badge-ordered`:`badge-draft`}`,children:[`● `,e.status]})]}),L.jsxs(`span`,{className:`po-sup-name`,children:[`Supplier: `,L.jsx(`strong`,{children:e.supplierName})]})]}),L.jsxs(`div`,{className:`po-amt`,children:[L.jsx(`span`,{className:`amt-lbl`,children:`Total Value`}),L.jsxs(`span`,{className:`amt-val`,children:[_,e.grandTotal?.toLocaleString(`en-IN`)]})]})]}),L.jsx(`div`,{className:`po-items-box`,children:L.jsxs(`table`,{className:`po-items-table`,children:[L.jsx(`thead`,{children:L.jsxs(`tr`,{children:[L.jsx(`th`,{children:`Product`}),L.jsx(`th`,{style:{textAlign:`center`},children:`Ordered`}),L.jsx(`th`,{style:{textAlign:`center`},children:`Received`}),L.jsx(`th`,{style:{textAlign:`right`},children:`Cost`}),L.jsx(`th`,{style:{textAlign:`right`},children:`Total`})]})}),L.jsx(`tbody`,{children:e.items?.map((e,n)=>L.jsxs(`tr`,{children:[L.jsx(`td`,{children:e.productName}),L.jsx(`td`,{style:{textAlign:`center`},children:e.quantity}),L.jsx(`td`,{style:{textAlign:`center`},children:L.jsx(`strong`,{style:{color:t?`#10B981`:`#64748B`},children:e.receivedQuantity??(t?e.quantity:0)})}),L.jsxs(`td`,{style:{textAlign:`right`},children:[_,e.costPrice]}),L.jsxs(`td`,{style:{textAlign:`right`},children:[_,e.total]})]},n))})]})}),L.jsxs(`div`,{className:`po-footer`,children:[L.jsxs(`div`,{className:`po-meta`,children:[L.jsxs(`span`,{children:[`Ordered: `,e.orderDate]}),L.jsxs(`span`,{children:[`Expected: `,e.expectedDate]}),e.notes&&L.jsxs(`span`,{className:`po-note`,children:[`Note: `,e.notes]})]}),t?L.jsx(`span`,{className:`received-badge`,children:`✓ Stock Received into Inventory`}):L.jsxs(`button`,{className:`btn-success`,style:{fontSize:`12px`,padding:`6px 14px`},onClick:()=>D(e),children:[L.jsx(V.CheckCircle,{size:14}),` Receive & Add to Stock`]})]})]},e.id)})}),n&&L.jsx(`div`,{className:`modal-overlay`,onClick:()=>r(!1),children:L.jsx(`div`,{className:`modal-box-large`,onClick:e=>e.stopPropagation(),children:L.jsxs(`form`,{onSubmit:E,children:[L.jsxs(`div`,{className:`modal-header`,children:[L.jsx(`h3`,{className:`modal-title`,children:`Create New Purchase Order`}),L.jsx(`button`,{type:`button`,className:`modal-close`,onClick:()=>r(!1),children:`✕`})]}),L.jsxs(`div`,{className:`modal-scroll-body`,children:[L.jsxs(`div`,{className:`form-grid-2`,children:[L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Select Supplier / Vendor *`}),L.jsxs(`select`,{required:!0,value:c,onChange:e=>l(e.target.value),className:`form-select`,children:[L.jsx(`option`,{value:``,children:`Choose Supplier...`}),b.map(e=>L.jsxs(`option`,{value:e.id,children:[e.name,` (`,e.paymentTerms,`)`]},e.id))]})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Expected Delivery Date`}),L.jsx(`input`,{type:`date`,value:u,onChange:e=>d(e.target.value),className:`form-input`})]})]}),L.jsxs(`div`,{style:{marginTop:`20px`},children:[L.jsxs(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,marginBottom:`10px`},children:[L.jsx(`span`,{className:`form-label`,style:{margin:0},children:`Order Line Items`}),L.jsx(`button`,{type:`button`,className:`btn-secondary`,style:{fontSize:`11px`,padding:`4px 8px`},onClick:S,children:`+ Add Item Row`})]}),L.jsxs(`table`,{className:`po-builder-table`,children:[L.jsx(`thead`,{children:L.jsxs(`tr`,{children:[L.jsx(`th`,{style:{width:`50%`},children:`Product`}),L.jsx(`th`,{style:{width:`20%`},children:`Quantity`}),L.jsx(`th`,{style:{width:`20%`},children:`Unit Cost (₹)`}),L.jsx(`th`,{})]})}),L.jsx(`tbody`,{children:m.map((e,t)=>L.jsxs(`tr`,{children:[L.jsx(`td`,{children:L.jsxs(`select`,{required:!0,value:e.productId,onChange:e=>C(t,`productId`,e.target.value),className:`form-select`,style:{padding:`6px`},children:[L.jsx(`option`,{value:``,children:`Select product to order...`}),x.map(e=>L.jsxs(`option`,{value:e.id,children:[e.name,` (Stock: `,e.stock,`)`]},e.id))]})}),L.jsx(`td`,{children:L.jsx(`input`,{type:`number`,min:1,required:!0,value:e.quantity,onChange:e=>C(t,`quantity`,Number(e.target.value)),className:`form-input`,style:{padding:`6px`}})}),L.jsx(`td`,{children:L.jsx(`input`,{type:`number`,step:`any`,value:e.costPrice,onChange:e=>C(t,`costPrice`,Number(e.target.value)),className:`form-input`,style:{padding:`6px`}})}),L.jsx(`td`,{children:m.length>1&&L.jsx(`button`,{type:`button`,className:`btn-del-var`,onClick:()=>w(t),children:`✕`})})]},t))})]})]}),L.jsxs(`div`,{style:{marginTop:`16px`},children:[L.jsx(`label`,{className:`form-label`,children:`Order Notes / Instructions`}),L.jsx(`textarea`,{rows:2,placeholder:`e.g. Please deliver by morning 10 AM`,value:f,onChange:e=>p(e.target.value),className:`form-textarea`})]})]}),L.jsxs(`div`,{className:`modal-footer`,children:[L.jsx(`button`,{type:`button`,className:`btn-secondary`,onClick:()=>r(!1),children:`Cancel`}),L.jsx(`button`,{type:`submit`,className:`btn-primary`,children:`Save & Dispatch PO`})]})]})})}),i&&L.jsx(`div`,{className:`modal-overlay`,onClick:()=>a(null),children:L.jsxs(`div`,{className:`modal-box`,onClick:e=>e.stopPropagation(),children:[L.jsxs(`div`,{className:`modal-header`,children:[L.jsxs(`h3`,{className:`modal-title`,children:[`Inspect & Receive PO #`,i.poNumber]}),L.jsx(`button`,{className:`modal-close`,onClick:()=>a(null),children:`✕`})]}),L.jsxs(`div`,{className:`modal-body`,style:{padding:`16px`,display:`flex`,flexDirection:`column`,gap:`14px`},children:[L.jsxs(`div`,{style:{background:`var(--bg-muted)`,padding:`10px 12px`,borderRadius:`6px`,fontSize:`12px`,border:`1px solid var(--border-subtle)`},children:[L.jsxs(`div`,{children:[L.jsx(`strong`,{children:`Supplier:`}),` `,i.supplierName]}),L.jsx(`div`,{style:{color:`var(--text-muted)`,marginTop:`2px`},children:`Verify delivered counts below before updating inventory stock balances.`})]}),L.jsxs(`table`,{className:`retail-table`,style:{fontSize:`12px`},children:[L.jsx(`thead`,{children:L.jsxs(`tr`,{children:[L.jsx(`th`,{children:`Product`}),L.jsx(`th`,{style:{textAlign:`center`},children:`Ordered`}),L.jsx(`th`,{style:{textAlign:`center`},children:`Actual Received`})]})}),L.jsx(`tbody`,{children:i.items?.map(e=>L.jsxs(`tr`,{children:[L.jsx(`td`,{children:L.jsx(`strong`,{children:e.productName})}),L.jsx(`td`,{style:{textAlign:`center`},children:e.quantity}),L.jsx(`td`,{style:{textAlign:`center`},children:L.jsx(`input`,{type:`number`,min:0,value:o[e.productId]??e.quantity,onChange:t=>s({...o,[e.productId]:Math.max(0,Number(t.target.value)||0)}),className:`count-input-sm`})})]},e.productId))})]}),L.jsxs(`button`,{className:`btn-success`,onClick:()=>{if(!i)return;let e=(i.items||[]).map(e=>({...e,receivedQuantity:Number(o[e.productId])||0}));g.receivePurchaseOrder(i.id,e),a(null),alert(`Purchase Order #${i.poNumber} received! Stock incremented and supplier balance updated.`)},style:{justifyContent:`center`,padding:`10px`},children:[L.jsx(V.CheckCircle,{size:16}),` Confirm Receipt & Update Inventory`]})]})]})}),L.jsx(`style`,{jsx:!0,children:`
        .orders-page {
          display: flex;
          flex-direction: column;
        }

        .po-list-grid {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .po-card {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .po-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
        }

        .po-num-row {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .po-num {
          font-size: 16px;
          font-weight: 800;
          color: #4f46e5;
        }

        .po-sup-name {
          font-size: 13px;
          color: #334155;
          margin-top: 2px;
          display: block;
        }

        .po-amt {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
        }

        .amt-lbl {
          font-size: 10px;
          color: #64748b;
          font-weight: 600;
        }

        .amt-val {
          font-size: 18px;
          font-weight: 800;
          color: #0f172a;
        }

        .po-items-box {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 8px 12px;
        }

        .po-items-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 12px;
        }

        .po-items-table th {
          text-align: left;
          color: #64748b;
          font-weight: 600;
          padding: 4px;
          border-bottom: 1px solid #e2e8f0;
        }

        .po-items-table td {
          padding: 6px 4px;
        }

        .po-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid #e2e8f0;
          padding-top: 10px;
          flex-wrap: wrap;
          gap: 10px;
        }

        .po-meta {
          display: flex;
          align-items: center;
          gap: 16px;
          font-size: 12px;
          color: #64748b;
        }

        .po-note {
          color: #4f46e5;
          font-style: italic;
        }

        .received-badge {
          font-size: 12px;
          font-weight: 700;
          color: #059669;
          background: #ecfdf5;
          padding: 4px 10px;
          border-radius: 6px;
        }

        .po-builder-table {
          width: 100%;
          border-collapse: collapse;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
        }

        .po-builder-table th {
          text-align: left;
          padding: 8px;
          font-size: 11px;
          color: #64748b;
          font-weight: 700;
          border-bottom: 1px solid #e2e8f0;
        }

        .po-builder-table td {
          padding: 6px 8px;
        }

        .count-input-sm {
          width: 70px;
          text-align: center;
          border: 2px solid #cbd5e1;
          border-radius: 6px;
          padding: 4px;
          font-size: 13px;
          font-weight: 700;
        }

        .btn-del-var {
          background: transparent;
          border: none;
          color: #ef4444;
          cursor: pointer;
          font-weight: bold;
        }

        /* Large Modal */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 16px;
        }

        .modal-box-large {
          background: #ffffff;
          border-radius: 12px;
          max-width: 680px;
          width: 100%;
          max-height: 90vh;
          display: flex;
          flex-direction: column;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          overflow: hidden;
        }

        .modal-box {
          background: #ffffff;
          border-radius: 12px;
          max-width: 480px;
          width: 100%;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }

        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 18px;
          background: #f8fafc;
          border-bottom: 1px solid #e2e8f0;
        }

        .modal-title {
          font-size: 14px;
          font-weight: 700;
          color: #0f172a;
        }

        .modal-close {
          background: transparent;
          border: none;
          color: #64748b;
          cursor: pointer;
        }

        .modal-scroll-body {
          padding: 20px;
          overflow-y: auto;
          flex: 1;
        }

        .form-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .modal-footer {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 10px;
          padding: 12px 18px;
          background: #f8fafc;
          border-top: 1px solid #e2e8f0;
        }

        /* Dark Mode Overrides */
        :global([data-theme="dark"]) .po-card {
          background: #151c27 !important;
          border-color: rgba(255, 255, 255, 0.08) !important;
        }

        :global([data-theme="dark"]) .po-items-box,
        :global([data-theme="dark"]) .po-builder-table {
          background: #0b0f14 !important;
          border-color: rgba(255, 255, 255, 0.08) !important;
        }

        :global([data-theme="dark"]) .po-items-table th,
        :global([data-theme="dark"]) .po-builder-table th {
          color: #94a3b8 !important;
          border-bottom-color: rgba(255, 255, 255, 0.08) !important;
        }

        :global([data-theme="dark"]) .po-items-table td,
        :global([data-theme="dark"]) .po-builder-table td {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .amt-lbl {
          color: #94a3b8 !important;
        }

        :global([data-theme="dark"]) .amt-val {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .po-num {
          color: #818cf8 !important;
        }

        :global([data-theme="dark"]) .po-sup-name {
          color: #cbd5e1 !important;
        }

        :global([data-theme="dark"]) .po-footer {
          border-top-color: rgba(255, 255, 255, 0.08) !important;
        }

        :global([data-theme="dark"]) .modal-box,
        :global([data-theme="dark"]) .modal-box-large {
          background: #151c27 !important;
          border-color: rgba(255, 255, 255, 0.1) !important;
        }

        :global([data-theme="dark"]) .modal-header,
        :global([data-theme="dark"]) .modal-footer {
          background: #0b0f14 !important;
          border-color: rgba(255, 255, 255, 0.08) !important;
        }

        :global([data-theme="dark"]) .modal-title {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .modal-close {
          color: #94a3b8 !important;
        }
      `})]})}function wy(){let[e,t]=y.useState(null),[n,r]=y.useState(``),[i,a]=y.useState(!1),[o,s]=y.useState(null),[c,l]=y.useState(``),[u,d]=y.useState(`Bank Transfer`),[f,p]=y.useState(``),[m,h]=y.useState({name:``,contactPerson:``,phone:``,email:``,gstin:``,address:``,paymentTerms:`Net 15`,openingBalance:0});if(y.useEffect(()=>{let e=z();return t(e.getState()),e.subscribe(e=>t({...e}))},[]),!e)return null;let g=z(),_=e.settings?.currency||`₹`,v=e.suppliers||[],b=e.supplierTransactions||[],x=n.toLowerCase().trim(),S=v.filter(e=>!x||e.name.toLowerCase().includes(x)||e.contactPerson.toLowerCase().includes(x)||e.phone.includes(x)||e.gstin.toLowerCase().includes(x)),C=v.reduce((e,t)=>e+(t.outstandingBalance||0),0);return L.jsxs(`div`,{className:`suppliers-page`,children:[L.jsxs(`div`,{className:`page-header`,children:[L.jsxs(`div`,{children:[L.jsx(`h1`,{className:`page-title`,children:`Suppliers & Vendor Management`}),L.jsx(`p`,{className:`page-subtitle`,children:`Track vendor profiles, GSTINs, payment terms, goods purchase histories, and credit ledgers`})]}),L.jsxs(`button`,{className:`btn-primary`,onClick:()=>a(!0),children:[L.jsx(V.Plus,{size:16}),` Add Supplier`]})]}),L.jsxs(`div`,{className:`sup-stats-grid`,children:[L.jsxs(`div`,{className:`retail-card stat-card`,children:[L.jsx(`span`,{className:`stat-label`,children:`Total Active Vendors`}),L.jsxs(`span`,{className:`stat-val`,children:[v.length,` suppliers`]})]}),L.jsxs(`div`,{className:`retail-card stat-card`,children:[L.jsx(`span`,{className:`stat-label`,children:`Total Outstanding Dues to Pay`}),L.jsxs(`span`,{className:`stat-val text-rose`,children:[_,C.toLocaleString(`en-IN`)]})]}),L.jsxs(`div`,{className:`retail-card stat-card`,children:[L.jsx(`span`,{className:`stat-label`,children:`Avg Payment Term`}),L.jsx(`span`,{className:`stat-val`,children:`Net 15 Days`})]})]}),L.jsx(`div`,{className:`retail-card search-card`,style:{marginTop:`16px`},children:L.jsxs(`div`,{className:`search-box`,children:[L.jsx(V.Search,{size:16,color:`#64748B`}),L.jsx(`input`,{type:`text`,placeholder:`Search suppliers by business name, contact person, phone, or GSTIN...`,value:n,onChange:e=>r(e.target.value),className:`search-input`})]})}),L.jsx(`div`,{className:`suppliers-grid`,style:{marginTop:`16px`},children:S.map(e=>L.jsxs(`div`,{className:`retail-card supplier-card`,children:[L.jsxs(`div`,{className:`sup-top`,children:[L.jsxs(`div`,{children:[L.jsx(`h3`,{className:`sup-name`,children:e.name}),L.jsxs(`span`,{className:`sup-contact`,children:[`Contact: `,e.contactPerson||`Manager`]})]}),L.jsxs(`span`,{className:`sup-rating`,children:[`⭐ `,e.rating||4.8]})]}),L.jsxs(`div`,{className:`sup-details-list`,children:[L.jsxs(`div`,{className:`detail-row`,children:[L.jsx(`span`,{className:`detail-lbl`,children:`Phone:`}),L.jsx(`span`,{className:`detail-val`,children:e.phone||`—`})]}),L.jsxs(`div`,{className:`detail-row`,children:[L.jsx(`span`,{className:`detail-lbl`,children:`GSTIN:`}),L.jsx(`span`,{className:`detail-val font-mono`,children:e.gstin||`—`})]}),L.jsxs(`div`,{className:`detail-row`,children:[L.jsx(`span`,{className:`detail-lbl`,children:`Terms:`}),L.jsx(`span`,{className:`detail-val`,children:e.paymentTerms||`Net 15`})]}),L.jsxs(`div`,{className:`detail-row`,children:[L.jsx(`span`,{className:`detail-lbl`,children:`Address:`}),L.jsx(`span`,{className:`detail-val`,children:e.address||`Bhopal`})]})]}),L.jsxs(`div`,{className:`sup-footer`,children:[L.jsxs(`div`,{className:`balance-box`,children:[L.jsx(`span`,{className:`bal-lbl`,children:`Outstanding Balance`}),L.jsxs(`span`,{className:`bal-val text-rose`,children:[_,(e.outstandingBalance||0).toLocaleString(`en-IN`)]})]}),L.jsx(`button`,{className:`btn-secondary`,style:{fontSize:`12px`},onClick:()=>s(e),children:`Record Payment`})]})]},e.id))}),L.jsxs(`div`,{className:`retail-card`,style:{marginTop:`24px`},children:[L.jsx(`h2`,{className:`card-title`,children:`Recent Supplier Ledger Transactions`}),L.jsx(`div`,{className:`retail-table-wrapper`,style:{marginTop:`12px`},children:L.jsxs(`table`,{className:`retail-table`,children:[L.jsx(`thead`,{children:L.jsxs(`tr`,{children:[L.jsx(`th`,{children:`Date`}),L.jsx(`th`,{children:`Supplier`}),L.jsx(`th`,{children:`Transaction Type`}),L.jsx(`th`,{children:`Reference`}),L.jsx(`th`,{style:{textAlign:`right`},children:`Amount`}),L.jsx(`th`,{style:{textAlign:`right`},children:`Balance After`}),L.jsx(`th`,{children:`Notes`})]})}),L.jsx(`tbody`,{children:b.slice(0,8).map(e=>L.jsxs(`tr`,{children:[L.jsx(`td`,{children:new Date(e.date).toLocaleDateString()}),L.jsx(`td`,{children:L.jsx(`strong`,{children:e.supplierName})}),L.jsx(`td`,{children:L.jsx(`span`,{className:`badge-pill ${e.type===`PURCHASE_BILL`?`badge-low-stock`:`badge-in-stock`}`,children:e.type===`PURCHASE_BILL`?`Purchase Bill`:`Payment Made`})}),L.jsx(`td`,{children:L.jsx(`span`,{style:{fontFamily:`monospace`,color:`#4F46E5`},children:e.reference||`—`})}),L.jsx(`td`,{style:{textAlign:`right`},children:L.jsxs(`strong`,{style:{color:e.amount<0?`#10B981`:`#EF4444`},children:[e.amount<0?`-`:`+`,_,Math.abs(e.amount).toLocaleString(`en-IN`)]})}),L.jsx(`td`,{style:{textAlign:`right`},children:L.jsxs(`strong`,{children:[_,e.balanceAfter.toLocaleString(`en-IN`)]})}),L.jsx(`td`,{children:e.notes||`—`})]},e.id))})]})})]}),i&&L.jsx(`div`,{className:`modal-overlay`,onClick:()=>a(!1),children:L.jsx(`div`,{className:`modal-box`,onClick:e=>e.stopPropagation(),children:L.jsxs(`form`,{onSubmit:e=>{e.preventDefault(),m.name.trim()&&(g.addSupplier(m),a(!1),h({name:``,contactPerson:``,phone:``,email:``,gstin:``,address:``,paymentTerms:`Net 15`,openingBalance:0}))},children:[L.jsxs(`div`,{className:`modal-header`,children:[L.jsx(`h3`,{className:`modal-title`,children:`Add Supplier / Distributor`}),L.jsx(`button`,{type:`button`,className:`modal-close`,onClick:()=>a(!1),children:`✕`})]}),L.jsxs(`div`,{className:`modal-body`,style:{padding:`16px`,display:`flex`,flexDirection:`column`,gap:`10px`},children:[L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Company / Distributor Name *`}),L.jsx(`input`,{type:`text`,required:!0,placeholder:`e.g. Sharma Distributors`,value:m.name,onChange:e=>h({...m,name:e.target.value}),className:`form-input`})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Contact Person`}),L.jsx(`input`,{type:`text`,placeholder:`e.g. Rajesh Sharma`,value:m.contactPerson,onChange:e=>h({...m,contactPerson:e.target.value}),className:`form-input`})]}),L.jsxs(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:`10px`},children:[L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Phone`}),L.jsx(`input`,{type:`tel`,placeholder:`+91 98260...`,value:m.phone,onChange:e=>h({...m,phone:e.target.value}),className:`form-input`})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`GSTIN`}),L.jsx(`input`,{type:`text`,placeholder:`23AABCS...`,value:m.gstin,onChange:e=>h({...m,gstin:e.target.value}),className:`form-input`})]})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Address`}),L.jsx(`input`,{type:`text`,placeholder:`Transport Nagar, Bhopal`,value:m.address,onChange:e=>h({...m,address:e.target.value}),className:`form-input`})]}),L.jsxs(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:`10px`},children:[L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Payment Terms`}),L.jsxs(`select`,{value:m.paymentTerms,onChange:e=>h({...m,paymentTerms:e.target.value}),className:`form-select`,children:[L.jsx(`option`,{value:`Immediate / Cash`,children:`Immediate / Cash`}),L.jsx(`option`,{value:`Net 7`,children:`Net 7 Days`}),L.jsx(`option`,{value:`Net 15`,children:`Net 15 Days`}),L.jsx(`option`,{value:`Net 30`,children:`Net 30 Days`})]})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Opening Due (₹)`}),L.jsx(`input`,{type:`number`,value:m.openingBalance,onChange:e=>h({...m,openingBalance:Number(e.target.value)}),className:`form-input`})]})]}),L.jsx(`button`,{type:`submit`,className:`btn-primary`,style:{justifyContent:`center`,marginTop:`8px`},children:`Save Supplier Profile`})]})]})})}),o&&L.jsx(`div`,{className:`modal-overlay`,onClick:()=>s(null),children:L.jsx(`div`,{className:`modal-box`,onClick:e=>e.stopPropagation(),children:L.jsxs(`form`,{onSubmit:e=>{e.preventDefault(),o&&c&&(g.recordSupplierPayment(o.id,Number(c),u,f),s(null),l(``),p(``))},children:[L.jsxs(`div`,{className:`modal-header`,children:[L.jsxs(`h3`,{className:`modal-title`,children:[`Record Payment to `,o.name]}),L.jsx(`button`,{type:`button`,className:`modal-close`,onClick:()=>s(null),children:`✕`})]}),L.jsxs(`div`,{className:`modal-body`,style:{padding:`16px`,display:`flex`,flexDirection:`column`,gap:`12px`},children:[L.jsxs(`div`,{style:{background:`var(--bg-muted)`,padding:`10px`,borderRadius:`6px`,border:`1px solid var(--border-subtle)`},children:[L.jsx(`span`,{style:{fontSize:`12px`,color:`var(--text-muted)`},children:`Current Outstanding:`}),L.jsxs(`div`,{style:{fontSize:`18px`,fontWeight:`800`,color:`#ef4444`},children:[_,o.outstandingBalance.toLocaleString(`en-IN`)]})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Payment Amount (₹) *`}),L.jsx(`input`,{type:`number`,required:!0,min:1,max:o.outstandingBalance,placeholder:`e.g. 5000`,value:c,onChange:e=>l(e.target.value),className:`form-input`,autoFocus:!0})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Payment Mode`}),L.jsxs(`select`,{value:u,onChange:e=>d(e.target.value),className:`form-select`,children:[L.jsx(`option`,{value:`Bank Transfer`,children:`Bank Transfer (NEFT / IMPS)`}),L.jsx(`option`,{value:`UPI`,children:`UPI (GPay / PhonePe)`}),L.jsx(`option`,{value:`Cash`,children:`Cash`}),L.jsx(`option`,{value:`Cheque`,children:`Cheque`})]})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Reference / Notes`}),L.jsx(`input`,{type:`text`,placeholder:`e.g. NEFT Txn #789012`,value:f,onChange:e=>p(e.target.value),className:`form-input`})]}),L.jsx(`button`,{type:`submit`,className:`btn-primary`,style:{justifyContent:`center`},children:`Confirm Supplier Payment`})]})]})})}),L.jsx(`style`,{jsx:!0,children:`
        .suppliers-page {
          display: flex;
          flex-direction: column;
        }

        .sup-stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
        }

        .stat-card {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .stat-label {
          font-size: 11px;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
        }

        .stat-val {
          font-size: 22px;
          font-weight: 800;
          color: #0f172a;
        }

        .text-rose { color: #ef4444; }

        .search-card {
          padding: 12px 16px;
        }

        .search-box {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .search-input {
          flex: 1;
          border: none;
          outline: none;
          font-size: 13px;
        }

        .suppliers-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 16px;
        }

        .supplier-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 14px;
        }

        .sup-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
        }

        .sup-name {
          font-size: 15px;
          font-weight: 700;
          color: #0f172a;
        }

        .sup-contact {
          font-size: 12px;
          color: #64748b;
        }

        .sup-rating {
          font-size: 12px;
          font-weight: 700;
          background: #fef3c7;
          color: #b45309;
          padding: 2px 6px;
          border-radius: 4px;
        }

        .sup-details-list {
          display: flex;
          flex-direction: column;
          gap: 6px;
          background: #f8fafc;
          padding: 10px 12px;
          border-radius: 8px;
        }

        .detail-row {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
        }

        .detail-lbl {
          color: #64748b;
        }

        .detail-val {
          font-weight: 600;
          color: #1e293b;
        }

        .font-mono {
          font-family: monospace;
        }

        .sup-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid #e2e8f0;
          padding-top: 10px;
        }

        .balance-box {
          display: flex;
          flex-direction: column;
        }

        .bal-lbl {
          font-size: 10px;
          color: #64748b;
          font-weight: 600;
        }

        .bal-val {
          font-size: 15px;
          font-weight: 800;
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 16px;
        }

        .modal-box {
          background: #ffffff;
          border-radius: 12px;
          max-width: 480px;
          width: 100%;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }

        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 18px;
          border-bottom: 1px solid #e2e8f0;
          background: #f8fafc;
        }

        .modal-title {
          font-size: 14px;
          font-weight: 700;
          color: #0f172a;
        }

        .modal-close {
          background: transparent;
          border: none;
          color: #64748b;
          cursor: pointer;
        }
      `})]})}function Ty(){let[e,t]=y.useState(null),[n,r]=y.useState(!1),[i,a]=y.useState(`ALL`),[o,s]=y.useState({category:`Rent`,amount:0,date:new Date().toISOString().split(`T`)[0],paymentMode:`Bank Transfer`,paidTo:``,description:``});if(y.useEffect(()=>{let e=z();return t(e.getState()),e.subscribe(e=>t({...e}))},[]),!e)return null;let c=z(),l=e.settings?.currency||`₹`,u=e.expenses||[],d=e.sales||[],f=d.reduce((e,t)=>e+(t.grandTotal||0),0),p=0;d.forEach(e=>{(e.items||[]).forEach(e=>{p+=(e.costPrice||0)*(e.quantity||1)})});let m=Math.max(0,f-p),h=u.reduce((e,t)=>e+(t.amount||0),0),g=m-h,_=i===`ALL`?u:u.filter(e=>e.category===i),v=e=>{e.preventDefault(),o.amount<=0||(c.addExpense(o),r(!1),s({category:`Rent`,amount:0,date:new Date().toISOString().split(`T`)[0],paymentMode:`Bank Transfer`,paidTo:``,description:``}))},b=e=>{confirm(`Delete this expense record?`)&&c.deleteExpense(e)};return L.jsxs(`div`,{className:`expenses-page`,children:[L.jsxs(`div`,{className:`page-header`,children:[L.jsxs(`div`,{children:[L.jsx(`h1`,{className:`page-title`,children:`Shop Operating Expenses & Net Profit`}),L.jsx(`p`,{className:`page-subtitle`,children:`Track overhead costs (Rent, Salaries, Electricity, Freight) to see true Net Business Profit`})]}),L.jsxs(`button`,{className:`btn-primary`,onClick:()=>r(!0),children:[L.jsx(V.Plus,{size:16}),` Record Expense`]})]}),L.jsxs(`div`,{className:`pl-formula-card`,children:[L.jsxs(`div`,{className:`pl-step`,children:[L.jsx(`span`,{className:`pl-lbl`,children:`Total Sales`}),L.jsxs(`span`,{className:`pl-val`,children:[l,f.toLocaleString(`en-IN`)]})]}),L.jsx(`span`,{className:`pl-math`,children:`-`}),L.jsxs(`div`,{className:`pl-step`,children:[L.jsx(`span`,{className:`pl-lbl`,children:`COGS (Stock Cost)`}),L.jsxs(`span`,{className:`pl-val`,children:[l,p.toLocaleString(`en-IN`)]})]}),L.jsx(`span`,{className:`pl-math`,children:`=`}),L.jsxs(`div`,{className:`pl-step`,children:[L.jsx(`span`,{className:`pl-lbl`,children:`Gross Profit`}),L.jsxs(`span`,{className:`pl-val text-success`,children:[l,m.toLocaleString(`en-IN`)]})]}),L.jsx(`span`,{className:`pl-math`,children:`-`}),L.jsxs(`div`,{className:`pl-step`,children:[L.jsx(`span`,{className:`pl-lbl`,children:`Shop Expenses`}),L.jsxs(`span`,{className:`pl-val text-rose`,children:[l,h.toLocaleString(`en-IN`)]})]}),L.jsx(`span`,{className:`pl-math`,children:`=`}),L.jsxs(`div`,{className:`pl-step highlight-net`,children:[L.jsx(`span`,{className:`pl-lbl`,children:`NET PROFIT`}),L.jsxs(`span`,{className:`pl-val ${g>=0?`text-emerald`:`text-rose`}`,children:[l,g.toLocaleString(`en-IN`)]})]})]}),L.jsx(`div`,{className:`retail-card filter-card`,style:{marginTop:`16px`},children:L.jsx(`div`,{className:`filter-row`,children:L.jsx(py,{label:`Expense Category`,value:i,onChange:a,options:[{value:`ALL`,label:`All Categories (${u.length})`,icon:`💰`},{value:`Rent`,label:`Store Rent & Lease`,icon:`🏢`},{value:`Electricity`,label:`Electricity & Power`,icon:`⚡`},{value:`Staff Salary`,label:`Staff Salary & Wages`,icon:`👥`},{value:`Delivery & Freight`,label:`Delivery & Logistics`,icon:`🚚`},{value:`Internet & Software`,label:`Software & POS Tools`,icon:`💻`},{value:`Miscellaneous`,label:`Miscellaneous / Tea & Water`,icon:`📦`}],placeholder:`All Categories`,minWidth:`230px`})})}),L.jsx(`div`,{className:`retail-table-wrapper`,style:{marginTop:`16px`},children:L.jsxs(`table`,{className:`retail-table`,children:[L.jsx(`thead`,{children:L.jsxs(`tr`,{children:[L.jsx(`th`,{children:`Date`}),L.jsx(`th`,{children:`Category`}),L.jsx(`th`,{children:`Description / Purpose`}),L.jsx(`th`,{children:`Paid To`}),L.jsx(`th`,{children:`Payment Mode`}),L.jsx(`th`,{style:{textAlign:`right`},children:`Amount`}),L.jsx(`th`,{style:{textAlign:`right`},children:`Action`})]})}),L.jsx(`tbody`,{children:_.map(e=>L.jsxs(`tr`,{children:[L.jsx(`td`,{children:e.date}),L.jsx(`td`,{children:L.jsx(`span`,{className:`category-pill`,children:e.category})}),L.jsx(`td`,{children:L.jsx(`strong`,{children:e.description||e.category})}),L.jsx(`td`,{children:e.paidTo||`—`}),L.jsx(`td`,{children:e.paymentMode}),L.jsx(`td`,{style:{textAlign:`right`},children:L.jsxs(`strong`,{style:{fontSize:`14px`,color:`#EF4444`},children:[l,e.amount?.toLocaleString(`en-IN`)]})}),L.jsx(`td`,{style:{textAlign:`right`},children:L.jsx(`button`,{className:`btn-del-sm`,onClick:()=>b(e.id),title:`Delete Expense`,children:L.jsx(V.Trash2,{size:14})})})]},e.id))})]})}),n&&L.jsx(`div`,{className:`modal-overlay`,onClick:()=>r(!1),children:L.jsx(`div`,{className:`modal-box`,onClick:e=>e.stopPropagation(),children:L.jsxs(`form`,{onSubmit:v,children:[L.jsxs(`div`,{className:`modal-header`,children:[L.jsx(`h3`,{className:`modal-title`,children:`Record Operating Expense`}),L.jsx(`button`,{type:`button`,className:`modal-close`,onClick:()=>r(!1),children:`✕`})]}),L.jsxs(`div`,{className:`modal-body`,style:{padding:`16px`,display:`flex`,flexDirection:`column`,gap:`12px`},children:[L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Expense Category *`}),L.jsxs(`select`,{value:o.category,onChange:e=>s({...o,category:e.target.value}),className:`form-select`,children:[L.jsx(`option`,{value:`Rent`,children:`Rent (Shop / Godown)`}),L.jsx(`option`,{value:`Electricity`,children:`Electricity & Utility Bills`}),L.jsx(`option`,{value:`Staff Salary`,children:`Staff Salaries & Wages`}),L.jsx(`option`,{value:`Delivery & Freight`,children:`Delivery & Transport Freight`}),L.jsx(`option`,{value:`Internet & Software`,children:`Internet, Phone & Tech`}),L.jsx(`option`,{value:`Packaging`,children:`Packaging Rolls & Bags`}),L.jsx(`option`,{value:`Miscellaneous`,children:`Miscellaneous / Tea & Snacks`})]})]}),L.jsxs(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:`10px`},children:[L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Amount (₹) *`}),L.jsx(`input`,{type:`number`,required:!0,min:1,placeholder:`e.g. 2000`,value:o.amount||``,onChange:e=>s({...o,amount:Number(e.target.value)}),className:`form-input`,autoFocus:!0})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Date *`}),L.jsx(`input`,{type:`date`,required:!0,value:o.date,onChange:e=>s({...o,date:e.target.value}),className:`form-input`})]})]}),L.jsxs(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:`10px`},children:[L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Payment Mode`}),L.jsxs(`select`,{value:o.paymentMode,onChange:e=>s({...o,paymentMode:e.target.value}),className:`form-select`,children:[L.jsx(`option`,{value:`Bank Transfer`,children:`Bank Transfer (NEFT/IMPS)`}),L.jsx(`option`,{value:`UPI`,children:`UPI (GPay/PhonePe)`}),L.jsx(`option`,{value:`Cash`,children:`Cash`}),L.jsx(`option`,{value:`Card`,children:`Card`})]})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Paid To / Payee`}),L.jsx(`input`,{type:`text`,placeholder:`e.g. Landlord / Power board`,value:o.paidTo,onChange:e=>s({...o,paidTo:e.target.value}),className:`form-input`})]})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Description / Purpose`}),L.jsx(`input`,{type:`text`,placeholder:`e.g. August shop rent`,value:o.description,onChange:e=>s({...o,description:e.target.value}),className:`form-input`})]}),L.jsx(`button`,{type:`submit`,className:`btn-primary`,style:{justifyContent:`center`},children:`Save Expense`})]})]})})}),L.jsx(`style`,{jsx:!0,children:`
        .expenses-page {
          display: flex;
          flex-direction: column;
        }

        .pl-formula-card {
          display: flex;
          align-items: center;
          justify-content: space-around;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 16px;
          flex-wrap: wrap;
          gap: 12px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
        }

        .pl-step {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
        }

        .pl-lbl {
          font-size: 11px;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
        }

        .pl-val {
          font-size: 18px;
          font-weight: 800;
          color: #0f172a;
        }

        .highlight-net {
          background: #f8fafc;
          border: 2px solid #4f46e5;
          padding: 6px 14px;
          border-radius: 8px;
        }

        .pl-math {
          font-size: 20px;
          font-weight: 800;
          color: #94a3b8;
        }

        .text-success { color: #10b981; }
        .text-rose { color: #ef4444; }
        .text-emerald { color: #047857; }

        .filter-card {
          padding: 12px 16px;
        }

        .filter-row {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .filter-label {
          font-size: 12px;
          font-weight: 600;
          color: #64748b;
        }

        .category-pill {
          background: #f1f5f9;
          font-size: 11px;
          font-weight: 600;
          padding: 3px 8px;
          border-radius: 4px;
          color: #475569;
        }

        .btn-del-sm {
          background: transparent;
          border: 1px solid #fee2e2;
          color: #ef4444;
          padding: 4px 8px;
          border-radius: 4px;
          cursor: pointer;
        }

        .btn-del-sm:hover {
          background: #fef2f2;
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 16px;
        }

        .modal-box {
          background: #ffffff;
          border-radius: 12px;
          max-width: 480px;
          width: 100%;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }

        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 18px;
          background: #f8fafc;
          border-bottom: 1px solid #e2e8f0;
        }

        .modal-title {
          font-size: 14px;
          font-weight: 700;
          color: #0f172a;
        }

        .modal-close {
          background: transparent;
          border: none;
          color: #64748b;
          cursor: pointer;
        }

        /* Dark Mode Overrides */
        :global([data-theme="dark"]) .pl-formula-card {
          background: #151c27 !important;
          border-color: rgba(255, 255, 255, 0.08) !important;
        }

        :global([data-theme="dark"]) .pl-val {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .pl-lbl {
          color: #94a3b8 !important;
        }

        :global([data-theme="dark"]) .highlight-net {
          background: #0b0f14 !important;
          border-color: #6366f1 !important;
        }

        :global([data-theme="dark"]) .category-pill {
          background: #1e293b !important;
          color: #cbd5e1 !important;
          border: 1px solid rgba(255, 255, 255, 0.08) !important;
        }

        :global([data-theme="dark"]) .modal-box {
          background: #151c27 !important;
          border-color: rgba(255, 255, 255, 0.1) !important;
        }

        :global([data-theme="dark"]) .modal-header {
          background: #0b0f14 !important;
          border-color: rgba(255, 255, 255, 0.08) !important;
        }

        :global([data-theme="dark"]) .modal-title {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .modal-close {
          color: #94a3b8 !important;
        }
      `})]})}function Ey(){let[e,t]=y.useState(null),[n,r]=y.useState(`PL`);if(y.useEffect(()=>{let e=z();return t(e.getState()),e.subscribe(e=>t({...e}))},[]),!e)return null;let i=e.settings?.currency||`₹`,a=e.products||[],o=e.sales||[],s=e.expenses||[],c=e.categories||[],l=o.reduce((e,t)=>e+(t.grandTotal||0),0),u=0,d=0,f=0;o.forEach(e=>{d+=e.taxTotal||0,f+=e.discountTotal||0,(e.items||[]).forEach(e=>{u+=(e.costPrice||0)*(e.quantity||1)})});let p=Math.max(0,l-u),m=s.reduce((e,t)=>e+(t.amount||0),0),h=p-m,g=l>0?(h/l*100).toFixed(1):`0.0`,_=0,v=0;a.forEach(e=>{_+=(e.purchasePrice||0)*(e.stock||0),v+=(e.sellingPrice||0)*(e.stock||0)});let b=v-_,x={UPI:o.filter(e=>e.paymentMethod===`UPI`).reduce((e,t)=>e+t.grandTotal,0),CASH:o.filter(e=>e.paymentMethod===`CASH`).reduce((e,t)=>e+t.grandTotal,0),CARD:o.filter(e=>e.paymentMethod===`CARD`).reduce((e,t)=>e+t.grandTotal,0),CREDIT:o.filter(e=>e.paymentMethod===`CREDIT`).reduce((e,t)=>e+t.grandTotal,0)};return L.jsxs(`div`,{className:`reports-page`,children:[L.jsxs(`div`,{className:`page-header`,children:[L.jsxs(`div`,{children:[L.jsx(`h1`,{className:`page-title`,children:`Business Intelligence & Financial Reports`}),L.jsx(`p`,{className:`page-subtitle`,children:`Executive insights: Profit & Loss, Inventory Asset Valuation, GST Filing, and Product Velocity`})]}),L.jsxs(`div`,{style:{display:`flex`,gap:`8px`},children:[L.jsxs(`button`,{className:`btn-secondary`,onClick:()=>{let e=[],t=`report`;n===`PL`?(t=`profit_and_loss`,e=[[`Metric`,`Amount (INR)`],[`Total Revenue / Sales`,l],[`Cost of Goods Sold (COGS)`,u],[`Gross Profit`,p],[`Operating Expenses`,m],[`Net Business Profit`,h],[`Net Margin %`,`${g}%`]]):n===`VALUATION`&&(t=`inventory_valuation`,e=[[`Product Name`,`SKU`,`Stock`,`Cost Price`,`Selling Price`,`Total Cost Value`,`Total Retail Value`],...a.map(e=>[`"${e.name}"`,`"${e.sku}"`,e.stock,e.purchasePrice,e.sellingPrice,e.stock*e.purchasePrice,e.stock*e.sellingPrice])]);let r=`data:text/csv;charset=utf-8,`+e.map(e=>e.join(`,`)).join(`
`),i=document.createElement(`a`);i.setAttribute(`href`,encodeURI(r)),i.setAttribute(`download`,`shopsavy_${t}_${new Date().toISOString().split(`T`)[0]}.csv`),document.body.appendChild(i),i.click(),i.remove()},children:[L.jsx(V.Download,{size:16}),` Export Active Report CSV`]}),L.jsxs(`button`,{className:`btn-primary`,onClick:()=>window.print(),children:[L.jsx(V.Printer,{size:16}),` Print Report`]})]})]}),L.jsxs(`div`,{className:`reports-nav-tabs`,children:[L.jsxs(`button`,{className:`rep-tab ${n===`PL`?`rep-active`:``}`,onClick:()=>r(`PL`),children:[L.jsx(V.TrendingUp,{size:16}),` Profit & Loss Statement`]}),L.jsxs(`button`,{className:`rep-tab ${n===`VALUATION`?`rep-active`:``}`,onClick:()=>r(`VALUATION`),children:[L.jsx(V.Layers,{size:16}),` Inventory Asset Valuation`]}),L.jsxs(`button`,{className:`rep-tab ${n===`SALES`?`rep-active`:``}`,onClick:()=>r(`SALES`),children:[L.jsx(V.DollarSign,{size:16}),` Sales & Payment Breakdown`]}),L.jsxs(`button`,{className:`rep-tab ${n===`GST`?`rep-active`:``}`,onClick:()=>r(`GST`),children:[L.jsx(V.FileText,{size:16}),` GST / Tax Summary`]}),L.jsxs(`button`,{className:`rep-tab ${n===`VELOCITY`?`rep-active`:``}`,onClick:()=>r(`VELOCITY`),children:[L.jsx(V.Package,{size:16}),` Product Velocity & Dead Stock`]})]}),n===`PL`&&L.jsxs(`div`,{className:`report-content-card retail-card`,children:[L.jsxs(`div`,{className:`rep-card-header`,children:[L.jsxs(`div`,{children:[L.jsx(`h2`,{className:`rep-title`,children:`Profit & Loss Summary`}),L.jsxs(`span`,{className:`rep-period`,children:[`Current Period •`,` `,e.settings?.stores?.[0]?.name||e.settings?.shopName||`My Store`]})]}),L.jsxs(`span`,{className:`margin-badge ${h>=0?`badge-in-stock`:`badge-out-of-stock`}`,children:[g,`% Profit Margin`]})]}),L.jsxs(`div`,{className:`pl-table-box`,children:[L.jsxs(`div`,{className:`pl-line-item major-row`,children:[L.jsxs(`div`,{children:[L.jsx(`div`,{children:`Total Sales`}),L.jsx(`div`,{style:{fontSize:`12px`,fontWeight:400,color:`#64748b`},children:`Money earned from customer bills`})]}),L.jsxs(`span`,{children:[i,l.toLocaleString(`en-IN`)]})]}),L.jsxs(`div`,{className:`pl-sub-line`,children:[L.jsx(`span`,{children:`Discounts Given`}),L.jsx(`span`,{className:f>0?`text-rose`:``,children:f>0?`-${i}${f.toLocaleString(`en-IN`)}`:`${i}0`})]}),L.jsx(`div`,{className:`pl-divider`}),L.jsxs(`div`,{className:`pl-line-item major-row`,children:[L.jsxs(`div`,{children:[L.jsx(`div`,{children:`Product Cost`}),L.jsx(`div`,{style:{fontSize:`12px`,fontWeight:400,color:`#64748b`},children:`Purchase cost of items sold`})]}),L.jsx(`span`,{className:u>0?`text-rose`:``,children:u>0?`-${i}${u.toLocaleString(`en-IN`)}`:`${i}0`})]}),L.jsx(`div`,{className:`pl-divider-bold`}),L.jsxs(`div`,{className:`pl-line-item result-row`,children:[L.jsxs(`div`,{children:[L.jsx(`div`,{children:`Gross Profit`}),L.jsx(`div`,{style:{fontSize:`12px`,fontWeight:400,color:`#64748b`},children:`Total Sales minus Product Cost`})]}),L.jsxs(`span`,{className:`text-success`,children:[i,p.toLocaleString(`en-IN`)]})]}),L.jsx(`div`,{className:`pl-divider-bold`}),L.jsxs(`div`,{className:`pl-line-item major-row`,children:[L.jsxs(`div`,{children:[L.jsx(`div`,{children:`Store Expenses`}),L.jsx(`div`,{style:{fontSize:`12px`,fontWeight:400,color:`#64748b`},children:`Rent, salaries, electricity & other bills`})]}),L.jsx(`span`,{className:m>0?`text-rose`:``,children:m>0?`-${i}${m.toLocaleString(`en-IN`)}`:`${i}0`})]}),s.map(e=>L.jsxs(`div`,{className:`pl-sub-line`,children:[L.jsxs(`span`,{children:[`• `,e.category,` (`,e.description||e.paidTo,`)`]}),L.jsxs(`span`,{children:[i,e.amount?.toLocaleString(`en-IN`)]})]},e.id)),L.jsx(`div`,{className:`pl-divider-bold`}),L.jsxs(`div`,{className:`pl-line-item net-result-row`,children:[L.jsxs(`div`,{children:[L.jsx(`div`,{children:`Net Profit`}),L.jsx(`div`,{style:{fontSize:`12px`,fontWeight:400,color:`#64748b`},children:`Final take-home profit after all expenses`})]}),L.jsxs(`span`,{className:h>=0?`text-emerald`:`text-rose`,children:[i,h.toLocaleString(`en-IN`)]})]})]})]}),n===`VALUATION`&&L.jsxs(`div`,{className:`report-content-card retail-card`,children:[L.jsx(`div`,{className:`rep-card-header`,children:L.jsxs(`div`,{children:[L.jsx(`h2`,{className:`rep-title`,children:`Inventory Asset Valuation`}),L.jsx(`span`,{className:`rep-period`,children:`Current Stock Asset Value at Cost vs Retail Potential`})]})}),L.jsxs(`div`,{className:`valuation-kpi-grid`,children:[L.jsxs(`div`,{className:`val-kpi-card`,children:[L.jsx(`span`,{className:`val-lbl`,children:`Total Stock Asset Value (Cost)`}),L.jsxs(`span`,{className:`val-num text-indigo`,children:[i,_.toLocaleString(`en-IN`)]}),L.jsx(`span`,{className:`val-sub`,children:`Actual capital tied up in inventory`})]}),L.jsxs(`div`,{className:`val-kpi-card`,children:[L.jsx(`span`,{className:`val-lbl`,children:`Total Retail Value (Selling)`}),L.jsxs(`span`,{className:`val-num text-success`,children:[i,v.toLocaleString(`en-IN`)]}),L.jsx(`span`,{className:`val-sub`,children:`Expected revenue upon full stock clearance`})]}),L.jsxs(`div`,{className:`val-kpi-card`,children:[L.jsx(`span`,{className:`val-lbl`,children:`Potential Gross Margin`}),L.jsxs(`span`,{className:`val-num text-emerald`,children:[i,b.toLocaleString(`en-IN`)]}),L.jsxs(`span`,{className:`val-sub`,children:[v>0?Math.round(b/v*100):0,`% potential profit margin`]})]})]}),L.jsx(`div`,{className:`retail-table-wrapper`,style:{marginTop:`20px`},children:L.jsxs(`table`,{className:`retail-table`,children:[L.jsx(`thead`,{children:L.jsxs(`tr`,{children:[L.jsx(`th`,{children:`Product`}),L.jsx(`th`,{children:`Category`}),L.jsx(`th`,{style:{textAlign:`center`},children:`Stock`}),L.jsx(`th`,{style:{textAlign:`right`},children:`Cost Price`}),L.jsx(`th`,{style:{textAlign:`right`},children:`Total Cost Asset`}),L.jsx(`th`,{style:{textAlign:`right`},children:`Retail Price`}),L.jsx(`th`,{style:{textAlign:`right`},children:`Total Retail Value`})]})}),L.jsx(`tbody`,{children:a.map(e=>L.jsxs(`tr`,{children:[L.jsx(`td`,{children:L.jsx(`strong`,{children:e.name})}),L.jsx(`td`,{children:c.find(t=>t.id===e.category)?.name||`General`}),L.jsxs(`td`,{style:{textAlign:`center`},children:[e.stock,` `,e.unit]}),L.jsxs(`td`,{style:{textAlign:`right`},children:[i,e.purchasePrice]}),L.jsx(`td`,{style:{textAlign:`right`},children:L.jsxs(`strong`,{children:[i,(e.stock*e.purchasePrice).toLocaleString(`en-IN`)]})}),L.jsxs(`td`,{style:{textAlign:`right`},children:[i,e.sellingPrice]}),L.jsx(`td`,{style:{textAlign:`right`},children:L.jsxs(`strong`,{style:{color:`#4F46E5`},children:[i,(e.stock*e.sellingPrice).toLocaleString(`en-IN`)]})})]},e.id))})]})})]}),n===`SALES`&&L.jsxs(`div`,{className:`report-content-card retail-card`,children:[L.jsx(`div`,{className:`rep-card-header`,children:L.jsxs(`div`,{children:[L.jsx(`h2`,{className:`rep-title`,children:`Sales Revenue & Tender Method Analysis`}),L.jsx(`span`,{className:`rep-period`,children:`Breakdown by cash, UPI, cards, and customer credit`})]})}),L.jsxs(`div`,{className:`payment-breakdown-grid`,children:[L.jsxs(`div`,{className:`pay-kpi-card`,children:[L.jsx(`span`,{className:`pay-icon`,children:`📱`}),L.jsx(`span`,{className:`pay-lbl`,children:`UPI Payments`}),L.jsxs(`span`,{className:`pay-amt`,children:[i,x.UPI.toLocaleString(`en-IN`)]}),L.jsxs(`span`,{className:`pay-pct`,children:[l>0?Math.round(x.UPI/l*100):0,`% of revenue`]})]}),L.jsxs(`div`,{className:`pay-kpi-card`,children:[L.jsx(`span`,{className:`pay-icon`,children:`💵`}),L.jsx(`span`,{className:`pay-lbl`,children:`Cash Tendered`}),L.jsxs(`span`,{className:`pay-amt`,children:[i,x.CASH.toLocaleString(`en-IN`)]}),L.jsxs(`span`,{className:`pay-pct`,children:[l>0?Math.round(x.CASH/l*100):0,`% of revenue`]})]}),L.jsxs(`div`,{className:`pay-kpi-card`,children:[L.jsx(`span`,{className:`pay-icon`,children:`💳`}),L.jsx(`span`,{className:`pay-lbl`,children:`Card Swipes`}),L.jsxs(`span`,{className:`pay-amt`,children:[i,x.CARD.toLocaleString(`en-IN`)]}),L.jsxs(`span`,{className:`pay-pct`,children:[l>0?Math.round(x.CARD/l*100):0,`% of revenue`]})]}),L.jsxs(`div`,{className:`pay-kpi-card`,children:[L.jsx(`span`,{className:`pay-icon`,children:`📒`}),L.jsx(`span`,{className:`pay-lbl`,children:`Udhar / Credit`}),L.jsxs(`span`,{className:`pay-amt`,children:[i,x.CREDIT.toLocaleString(`en-IN`)]}),L.jsxs(`span`,{className:`pay-pct`,children:[l>0?Math.round(x.CREDIT/l*100):0,`% of revenue`]})]})]})]}),n===`GST`&&L.jsxs(`div`,{className:`report-content-card retail-card`,children:[L.jsx(`div`,{className:`rep-card-header`,children:L.jsxs(`div`,{children:[L.jsx(`h2`,{className:`rep-title`,children:`GST & Tax Summary Sheet`}),L.jsxs(`span`,{className:`rep-period`,children:[`Store GSTIN: `,e.settings?.gstin]})]})}),L.jsxs(`div`,{className:`valuation-kpi-grid`,children:[L.jsxs(`div`,{className:`val-kpi-card`,children:[L.jsx(`span`,{className:`val-lbl`,children:`Total Taxable Sales`}),L.jsxs(`span`,{className:`val-num`,children:[i,(l-d).toLocaleString(`en-IN`)]})]}),L.jsxs(`div`,{className:`val-kpi-card`,children:[L.jsx(`span`,{className:`val-lbl`,children:`Total Output GST Collected`}),L.jsxs(`span`,{className:`val-num text-indigo`,children:[i,d.toLocaleString(`en-IN`)]})]}),L.jsxs(`div`,{className:`val-kpi-card`,children:[L.jsx(`span`,{className:`val-lbl`,children:`CGST (50%) / SGST (50%)`}),L.jsxs(`span`,{className:`val-num text-success`,children:[i,(d/2).toLocaleString(`en-IN`),` each`]})]})]})]}),n===`VELOCITY`&&L.jsxs(`div`,{className:`report-content-card retail-card`,children:[L.jsx(`div`,{className:`rep-card-header`,children:L.jsxs(`div`,{children:[L.jsx(`h2`,{className:`rep-title`,children:`Product Velocity & Slow Moving Inventory`}),L.jsx(`span`,{className:`rep-period`,children:`Identify best sellers vs capital trapped in dead stock`})]})}),L.jsx(`div`,{className:`retail-table-wrapper`,style:{marginTop:`16px`},children:L.jsxs(`table`,{className:`retail-table`,children:[L.jsx(`thead`,{children:L.jsxs(`tr`,{children:[L.jsx(`th`,{children:`Product`}),L.jsx(`th`,{children:`Category`}),L.jsx(`th`,{children:`Current Stock`}),L.jsx(`th`,{children:`Avg Daily Sales`}),L.jsx(`th`,{children:`Days of Inventory Remaining`}),L.jsx(`th`,{children:`Velocity Status`})]})}),L.jsx(`tbody`,{children:a.map(e=>{let t=e.avgDailySales||5,n=Math.round(e.stock/t),r=n<=3,i=e.stock>30&&n>30;return L.jsxs(`tr`,{children:[L.jsx(`td`,{children:L.jsx(`strong`,{children:e.name})}),L.jsx(`td`,{children:c.find(t=>t.id===e.category)?.name||`General`}),L.jsxs(`td`,{children:[e.stock,` `,e.unit]}),L.jsxs(`td`,{children:[t,` units/day`]}),L.jsx(`td`,{children:L.jsxs(`strong`,{children:[n,` days remaining`]})}),L.jsx(`td`,{children:L.jsxs(`span`,{className:`badge-pill ${r?`badge-low-stock`:i?`badge-out-of-stock`:`badge-in-stock`}`,children:[`● `,r?`High Velocity (Restock Soon)`:i?`Slow / Dead Stock`:`Healthy Velocity`]})})]},e.id)})})]})})]}),L.jsx(`style`,{jsx:!0,children:`
        .reports-page {
          display: flex;
          flex-direction: column;
        }

        .reports-nav-tabs {
          display: flex;
          align-items: center;
          gap: 8px;
          overflow-x: auto;
          padding-bottom: 6px;
          margin-bottom: 16px;
        }

        .rep-tab {
          display: flex;
          align-items: center;
          gap: 6px;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          padding: 8px 14px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          color: #475569;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.15s;
        }

        .rep-tab:hover {
          background: #f8fafc;
          border-color: #cbd5e1;
        }

        .rep-active {
          background: #4f46e5;
          color: #ffffff;
          border-color: #4f46e5;
        }

        .report-content-card {
          padding: 24px;
        }

        .rep-card-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .rep-title {
          font-size: 18px;
          font-weight: 800;
          color: #0f172a;
        }

        .rep-period {
          font-size: 12px;
          color: #64748b;
        }

        .margin-badge {
          font-size: 12px;
          font-weight: 800;
          padding: 4px 10px;
        }

        .pl-table-box {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 16px 20px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .pl-line-item {
          display: flex;
          justify-content: space-between;
          font-size: 14px;
        }

        .major-row {
          font-weight: 700;
          color: #0f172a;
        }

        .pl-sub-line {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          color: #64748b;
          padding-left: 14px;
        }

        .pl-divider {
          height: 1px;
          background: #e2e8f0;
          margin: 6px 0;
        }

        .pl-divider-bold {
          height: 2px;
          background: #cbd5e1;
          margin: 8px 0;
        }

        .result-row {
          font-size: 16px;
          font-weight: 800;
        }

        .net-result-row {
          font-size: 18px;
          font-weight: 800;
          padding: 6px 0;
        }

        .text-success { color: #10b981; }
        .text-rose { color: #ef4444; }
        .text-emerald { color: #047857; }
        .text-indigo { color: #4f46e5; }

        .valuation-kpi-grid, .payment-breakdown-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
        }

        .val-kpi-card, .pay-kpi-card {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .val-lbl, .pay-lbl {
          font-size: 11px;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
        }

        .val-num, .pay-amt {
          font-size: 22px;
          font-weight: 800;
          color: #0f172a;
        }

        .val-sub, .pay-pct {
          font-size: 11px;
          color: #64748b;
        }

        .pay-icon {
          font-size: 24px;
        }

        /* Dark Mode Overrides */
        :global([data-theme="dark"]) .report-content-card {
          background: #151c27 !important;
          border-color: rgba(255, 255, 255, 0.08) !important;
        }

        :global([data-theme="dark"]) .rep-title {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .rep-period {
          color: #94a3b8 !important;
        }

        :global([data-theme="dark"]) .pl-table-box,
        :global([data-theme="dark"]) .val-kpi-card,
        :global([data-theme="dark"]) .pay-kpi-card {
          background: #0b0f14 !important;
          border-color: rgba(255, 255, 255, 0.08) !important;
        }

        :global([data-theme="dark"]) .major-row {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .pl-sub-line {
          color: #94a3b8 !important;
        }

        :global([data-theme="dark"]) .pl-divider {
          background: rgba(255, 255, 255, 0.08) !important;
        }

        :global([data-theme="dark"]) .pl-divider-bold {
          background: rgba(255, 255, 255, 0.15) !important;
        }

        :global([data-theme="dark"]) .val-num,
        :global([data-theme="dark"]) .pay-amt {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .val-lbl,
        :global([data-theme="dark"]) .pay-lbl,
        :global([data-theme="dark"]) .val-sub,
        :global([data-theme="dark"]) .pay-pct {
          color: #94a3b8 !important;
        }
      `})]})}function e2(){let[e,t]=y.useState(null),[n,r]=y.useState(``),[i,a]=y.useState(`ALL`);if(y.useEffect(()=>{let e=z();return t(e.getState()),e.subscribe(e=>t({...e}))},[]),!e)return null;let o=e.activityLogs||[],s=n.toLowerCase().trim(),c=o.filter(e=>{let t=i===`ALL`||e.action===i,n=!s||e.actor.toLowerCase().includes(s)||e.role.toLowerCase().includes(s)||e.details.toLowerCase().includes(s);return t&&n});return L.jsxs(`div`,{className:`activity-page`,children:[L.jsx(`div`,{className:`page-header`,children:L.jsxs(`div`,{children:[L.jsx(`h1`,{className:`page-title`,children:`Store Activity & Security Audit Log`}),L.jsx(`p`,{className:`page-subtitle`,children:`Complete chronological event trail of all price changes, stock adjustments, sales, refunds, and logins`})]})}),L.jsx(`div`,{className:`retail-card filter-card`,children:L.jsxs(`div`,{className:`filter-row`,children:[L.jsxs(`div`,{className:`search-box`,children:[L.jsx(V.Search,{size:16,color:`#64748B`}),L.jsx(`input`,{type:`text`,placeholder:`Search activity events, staff member, or action details...`,value:n,onChange:e=>r(e.target.value),className:`search-input`})]}),L.jsxs(`div`,{className:`filter-item`,children:[L.jsx(`label`,{className:`filter-label`,children:`Event Action:`}),L.jsx(py,{value:i,onChange:a,minWidth:`220px`,options:[{value:`ALL`,label:`All Event Types (${o.length})`},{value:`INVOICE_CREATED`,label:`Invoice Created`,badge:`SALE`},{value:`STOCK_ADJUSTMENT`,label:`Stock Adjustment`,badge:`STOCK`},{value:`REFUND_PROCESSED`,label:`Refund Processed`,badge:`REFUND`},{value:`PRICE_CHANGE`,label:`Price Change`,badge:`PRICE`},{value:`STOCK_COUNT`,label:`Stock Count`,badge:`AUDIT`},{value:`PO_CREATED`,label:`PO Created`,badge:`PO`},{value:`PO_RECEIVED`,label:`PO Received`,badge:`PO`},{value:`UDHAR_PAYMENT`,label:`Udhar Payment`,badge:`UDHAR`},{value:`EXPENSE_ADDED`,label:`Expense Added`,badge:`EXP`}]})]})]})}),L.jsx(`div`,{className:`timeline-container`,style:{marginTop:`20px`},children:c.map((e,t)=>L.jsxs(`div`,{className:`timeline-item`,children:[L.jsx(`div`,{className:`timeline-dot`}),L.jsxs(`div`,{className:`retail-card timeline-card`,children:[L.jsxs(`div`,{className:`timeline-header`,children:[L.jsxs(`div`,{className:`timeline-actor`,children:[L.jsx(`strong`,{children:e.actor}),L.jsx(`span`,{className:`role-tag`,children:e.role})]}),L.jsxs(`span`,{className:`timeline-time`,children:[new Date(e.timestamp).toLocaleDateString(`en-IN`,{day:`numeric`,month:`short`}),` `,`at`,` `,new Date(e.timestamp).toLocaleTimeString(`en-IN`,{hour:`2-digit`,minute:`2-digit`})]})]}),L.jsx(`div`,{className:`timeline-action-badge`,children:L.jsx(`span`,{className:`action-tag`,children:e.action})}),L.jsx(`p`,{className:`timeline-details`,children:e.details})]})]},e.id||t))}),L.jsx(`style`,{jsx:!0,children:`
        .activity-page {
          display: flex;
          flex-direction: column;
        }

        .filter-card {
          padding: 12px 16px;
        }

        .filter-row {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .search-box {
          flex: 1;
          min-width: 260px;
          display: flex;
          align-items: center;
          gap: 10px;
          background: var(--bg-card, #ffffff);
          border: 1px solid var(--border-subtle, #cbd5e1);
          padding: 7px 12px;
          border-radius: 8px;
        }

        .search-input {
          flex: 1;
          border: none;
          outline: none;
          font-size: 13px;
          background: transparent;
          color: var(--text-main, #0f172a);
        }

        .filter-item {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .filter-label {
          font-size: 12px;
          font-weight: 600;
          color: var(--text-muted, #64748b);
          white-space: nowrap;
        }

        .timeline-container {
          position: relative;
          padding-left: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .timeline-container::before {
          content: "";
          position: absolute;
          left: 7px;
          top: 8px;
          bottom: 8px;
          width: 2px;
          background: var(--border-subtle, #e2e8f0);
        }

        .timeline-item {
          position: relative;
        }

        .timeline-dot {
          position: absolute;
          left: -24px;
          top: 16px;
          width: 14px;
          height: 14px;
          border-radius: 7px;
          background: var(--primary, #4f46e5);
          border: 3px solid var(--bg-app, #ffffff);
          box-shadow: 0 0 0 1px var(--border-strong, #cbd5e1);
        }

        .timeline-card {
          padding: 14px 18px;
          background: var(--bg-card, #ffffff);
          border: 1px solid var(--border-subtle, #e2e8f0);
        }

        .timeline-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 6px;
        }

        .timeline-actor {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          color: var(--text-main, #0f172a);
        }

        .role-tag {
          font-size: 10px;
          font-weight: 700;
          color: var(--primary, #4f46e5);
          background: var(--primary-light, #eef2ff);
          padding: 2px 6px;
          border-radius: 4px;
        }

        .timeline-time {
          font-size: 11px;
          color: var(--text-muted, #94a3b8);
        }

        .timeline-action-badge {
          margin-bottom: 4px;
        }

        .action-tag {
          font-size: 10px;
          font-weight: 800;
          color: var(--text-body, #475569);
          background: var(--bg-muted, #f1f5f9);
          border: 1px solid var(--border-subtle, transparent);
          padding: 2px 6px;
          border-radius: 4px;
          font-family: monospace;
        }

        .timeline-details {
          font-size: 13px;
          color: var(--text-body, #334155);
          line-height: 1.4;
        }
      `})]})}function t2(){let e=yc(),[t,n]=y.useState(null),[r,i]=y.useState(!1),a=y.useRef(null),[o,s]=y.useState({shopName:``,tagline:``,phone:``,email:``,gstin:``,address:``,currency:`₹`,currencyCode:`INR`,timezone:`Asia/Kolkata`,invoicePrefix:`INV-`,defaultTaxRate:5,taxInclusive:!0,receiptFooter:``,upiId:``,allowNegativeStock:!1,defaultReorderThreshold:10,expiryWarningDays:7});if(y.useEffect(()=>{let e=z();return n(e.getState()),e.getState()?.settings&&s(e.getState().settings),e.subscribe(e=>{n({...e}),e.settings&&s(e.settings)})},[]),!t)return null;let c=z();return L.jsxs(`div`,{className:`settings-page`,children:[L.jsx(`div`,{className:`page-header`,children:L.jsxs(`div`,{children:[L.jsx(`h1`,{className:`page-title`,children:`Store & POS Settings`}),L.jsx(`p`,{className:`page-subtitle`,children:`Configure store profile, GSTIN, receipt templates, UPI QR IDs, and manage database backups`})]})}),r&&L.jsxs(`div`,{className:`saved-banner`,children:[L.jsx(V.CheckCircle,{size:18,color:`#10B981`}),L.jsx(`span`,{children:`Settings saved successfully and synced across all store registers!`})]}),L.jsxs(`form`,{onSubmit:e=>{e.preventDefault(),c.updateSettings(o),i(!0),setTimeout(()=>i(!1),3e3)},children:[L.jsxs(`div`,{className:`retail-card form-section`,children:[L.jsx(`h2`,{className:`section-title`,children:`Shop & Business Identity`}),L.jsx(`p`,{className:`section-sub`,children:`Displayed on customer receipts, invoices, and supplier purchase orders`}),L.jsxs(`div`,{className:`form-grid`,children:[L.jsxs(`div`,{className:`grid-span-2`,children:[L.jsx(`label`,{className:`form-label`,children:`Shop / Store Name *`}),L.jsx(`input`,{type:`text`,required:!0,value:o.shopName,onChange:e=>s({...o,shopName:e.target.value}),className:`form-input`})]}),L.jsxs(`div`,{className:`grid-span-2`,children:[L.jsx(`label`,{className:`form-label`,children:`Shop Tagline / Slogan`}),L.jsx(`input`,{type:`text`,value:o.tagline,onChange:e=>s({...o,tagline:e.target.value}),className:`form-input`})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Phone Number *`}),L.jsx(`input`,{type:`text`,required:!0,value:o.phone,onChange:e=>s({...o,phone:e.target.value}),className:`form-input`})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Email Address`}),L.jsx(`input`,{type:`email`,value:o.email,onChange:e=>s({...o,email:e.target.value}),className:`form-input`})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`GSTIN Identification Number`}),L.jsx(`input`,{type:`text`,value:o.gstin,onChange:e=>s({...o,gstin:e.target.value}),className:`form-input font-mono`})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Currency Symbol`}),L.jsx(`input`,{type:`text`,value:o.currency,onChange:e=>s({...o,currency:e.target.value}),className:`form-input`,style:{width:`80px`}})]}),L.jsxs(`div`,{className:`grid-span-2`,children:[L.jsx(`label`,{className:`form-label`,children:`Complete Store Physical Address`}),L.jsx(`textarea`,{rows:2,value:o.address,onChange:e=>s({...o,address:e.target.value}),className:`form-input`})]})]})]}),L.jsxs(`div`,{className:`retail-card form-section`,style:{marginTop:`24px`},children:[L.jsx(`h2`,{className:`section-title`,children:`Billing & Thermal Receipt Printing`}),L.jsx(`p`,{className:`section-sub`,children:`Settings for POS checkout slips and digital payments`}),L.jsxs(`div`,{className:`form-grid`,children:[L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Invoice Prefix`}),L.jsx(`input`,{type:`text`,value:o.invoicePrefix,onChange:e=>s({...o,invoicePrefix:e.target.value}),className:`form-input font-mono`})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Store UPI VPA (for QR code payments)`}),L.jsx(`input`,{type:`text`,placeholder:`e.g. shopsavy@upi`,value:o.upiId,onChange:e=>s({...o,upiId:e.target.value}),className:`form-input font-mono`})]}),L.jsxs(`div`,{className:`grid-span-2`,children:[L.jsx(`label`,{className:`form-label`,children:`Receipt Footer Message`}),L.jsx(`input`,{type:`text`,value:o.receiptFooter,onChange:e=>s({...o,receiptFooter:e.target.value}),className:`form-input`})]})]})]}),L.jsxs(`div`,{className:`retail-card form-section`,style:{marginTop:`24px`},children:[L.jsx(`h2`,{className:`section-title`,children:`Inventory Controls & Alerts`}),L.jsx(`p`,{className:`section-sub`,children:`Configure automatic stock warning triggers`}),L.jsxs(`div`,{className:`form-grid`,children:[L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Default Low-Stock Alert Threshold (Units)`}),L.jsx(`input`,{type:`number`,min:1,value:o.defaultReorderThreshold,onChange:e=>s({...o,defaultReorderThreshold:Number(e.target.value)}),className:`form-input`})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Expiry Warning Advance Days`}),L.jsx(`input`,{type:`number`,min:1,value:o.expiryWarningDays,onChange:e=>s({...o,expiryWarningDays:Number(e.target.value)}),className:`form-input`})]})]})]}),L.jsx(`div`,{style:{marginTop:`24px`,display:`flex`,gap:`12px`},children:L.jsxs(`button`,{type:`submit`,className:`btn-primary`,style:{padding:`10px 24px`},children:[L.jsx(V.CheckCircle,{size:16}),` Save All Settings`]})})]}),L.jsxs(`div`,{className:`retail-card form-section`,style:{marginTop:`24px`},children:[L.jsx(`h2`,{className:`section-title`,children:`Data Backup, Restore & Maintenance`}),L.jsx(`p`,{className:`section-sub`,children:`Export encrypted JSON snapshot of your entire store database or reset demo data`}),L.jsxs(`div`,{className:`backup-actions-row`,children:[L.jsxs(`button`,{type:`button`,className:`btn-secondary`,onClick:()=>{c.exportBackupJSON()},children:[L.jsx(V.Download,{size:16}),` Export Full Store JSON Backup`]}),L.jsxs(`button`,{type:`button`,className:`btn-secondary`,onClick:()=>{a.current?.click()},children:[L.jsx(V.Upload,{size:16}),` Restore from JSON Backup`]}),L.jsx(`input`,{type:`file`,ref:a,onChange:e=>{let t=e.target.files?.[0];if(!t)return;let n=new FileReader;n.onload=e=>{let t=e.target?.result;typeof t==`string`&&(c.importBackupJSON(t)?alert(`Database successfully restored from backup!`):alert(`Invalid backup JSON file.`))},n.readAsText(t)},accept:`.json`,style:{display:`none`}}),L.jsxs(`button`,{type:`button`,className:`btn-danger`,onClick:()=>{confirm(`Are you sure you want to reset all data back to the demo store state? Any unsaved custom sales will be overwritten.`)&&(c.resetToDemoData(),alert(`ShopSavy reset to standard seed retail dataset!`))},style:{marginLeft:`auto`},children:[L.jsx(V.RotateCcw,{size:16}),` Reset to Demo Store`]})]})]}),L.jsx(`div`,{className:`retail-card form-section`,style:{marginTop:`24px`,borderLeft:`4px solid #ef4444`},children:L.jsxs(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,flexWrap:`wrap`,gap:`16px`},children:[L.jsxs(`div`,{children:[L.jsxs(`h2`,{className:`section-title`,style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[L.jsx(V.ShieldCheck,{size:18,color:`#4F46E5`}),` Active Session & Account`]}),L.jsxs(`p`,{className:`section-sub`,style:{margin:`4px 0 0`},children:[`Logged in as `,L.jsx(`strong`,{children:c.getCurrentStaff()?.name||`Store Administrator`}),` (`,c.getCurrentStaff()?.role||`ADMIN`,`) • Store: `,L.jsx(`strong`,{children:o.shopName||`ShopSavy Main`})]})]}),L.jsxs(`button`,{type:`button`,onClick:()=>{confirm(`Are you sure you want to log out of your ShopSavy session?`)&&(typeof window<`u`&&(localStorage.removeItem(`number`),localStorage.removeItem(`shopsavy_user`),localStorage.removeItem(`shopsavy_auth`)),e.push(`/welcome`))},className:`btn-logout`,children:[L.jsx(V.LogOut,{size:16}),` Log Out of ShopSavy`]})]})}),L.jsx(`style`,{jsx:!0,children:`
        .settings-page {
          display: flex;
          flex-direction: column;
        }

        .saved-banner {
          display: flex;
          align-items: center;
          gap: 10px;
          background: #ecfdf5;
          border: 1px solid #a7f3d0;
          color: #065f46;
          padding: 12px 16px;
          border-radius: 8px;
          margin-bottom: 16px;
          font-size: 13px;
          font-weight: 600;
        }

        .form-section {
          padding: 20px 24px;
        }

        .section-title {
          font-size: 16px;
          font-weight: 700;
          color: var(--text-main, #0f172a);
        }

        .section-sub {
          font-size: 12px;
          color: var(--text-muted, #64748b);
          margin-bottom: 16px;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        .grid-span-2 {
          grid-column: span 2;
        }

        .font-mono {
          font-family: monospace;
        }

        .backup-actions-row {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: 14px;
        }

        .btn-logout {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #fef2f2;
          color: #dc2626;
          border: 1px solid #fecaca;
          padding: 10px 18px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .btn-logout:hover {
          background: #dc2626;
          color: #ffffff;
          border-color: #dc2626;
          box-shadow: 0 4px 12px rgba(220, 38, 38, 0.25);
          transform: translateY(-1px);
        }

        :global([data-theme="dark"]) .btn-logout {
          background: #450a0a;
          color: #fca5a5;
          border-color: #7f1d1d;
        }

        :global([data-theme="dark"]) .btn-logout:hover {
          background: #dc2626;
          color: #ffffff;
          border-color: #dc2626;
        }

        :global([data-theme="dark"]) .saved-banner {
          background: #064e3b;
          border-color: #047857;
          color: #6ee7b7;
        }

        :global([data-theme="dark"]) .section-title {
          color: #f8fafc;
        }

        :global([data-theme="dark"]) .section-sub {
          color: #94a3b8;
        }
      `})]})}function $(){let[e,t]=y.useState(null),[n,r]=y.useState(!1),[i,a]=y.useState({name:``,phone:``,email:``,role:`CASHIER`,pin:`1111`,avatar:`👤`});if(y.useEffect(()=>{let e=z();return t(e.getState()),e.subscribe(e=>t({...e}))},[]),!e)return null;let o=z(),s=e.staff||[];o.getCurrentStaff();let c=async t=>{if(t.preventDefault(),!i.name.trim()||!i.phone.trim())Es.error(`Name and phone number are required.`);else try{let{data:t}=await h_.post(`/api/staff`,i);if(!t?.success){Es.error(t?.error||`Failed to add staff.`);return}e.staff=[...e.staff,t.staff],o.logActivity(`STAFF_ADDED`,`Created staff member ${t.staff.name} (${t.staff.role})`),o.saveState(),Es.success(`${t.staff.name} added! They can now sign in with Phone + PIN.`),r(!1)}catch(e){Es.error(e?.response?.data?.error||`Failed to create staff member.`)}},l=async t=>{let n=e.staff.find(e=>e.id===t);if(n)try{let{data:r}=await h_.patch(`/api/staff`,{id:t,active:!n.active});r?.success&&(e.staff=e.staff.map(e=>e.id===t?{...e,active:!e.active}:e),o.saveState(),Es.success(`Staff status updated.`))}catch(e){Es.error(e?.response?.data?.error||`Failed to update staff status.`)}};return L.jsxs(`div`,{className:`staff-page`,children:[L.jsxs(`div`,{className:`page-header`,children:[L.jsxs(`div`,{children:[L.jsx(`h1`,{className:`page-title`,children:`Staff Accounts & Role Permissions (RBAC)`}),L.jsx(`p`,{className:`page-subtitle`,children:`Configure employee roles (Owner, Manager, Cashier, Inventory Manager, Accountant) to safeguard financial data`})]}),L.jsxs(`button`,{className:`btn-primary`,onClick:()=>r(!0),children:[L.jsx(V.Plus,{size:16}),` Add Staff Account`]})]}),L.jsx(`div`,{className:`staff-grid`,children:s.map(t=>{let n=t.id===e.currentStaffId;return L.jsxs(`div`,{className:`retail-card staff-card ${n?`staff-current`:``}`,children:[L.jsxs(`div`,{className:`staff-top`,children:[L.jsx(`span`,{className:`staff-avatar`,children:t.avatar}),L.jsxs(`div`,{style:{flex:1},children:[L.jsxs(`div`,{style:{display:`flex`,alignItems:`center`,gap:`6px`},children:[L.jsx(`h3`,{className:`staff-name`,children:t.name}),n&&L.jsx(`span`,{className:`active-user-pill`,children:`Active Session`})]}),L.jsx(`span`,{className:`staff-role`,children:t.role})]})]}),L.jsxs(`div`,{className:`staff-info-box`,children:[L.jsxs(`div`,{className:`info-line`,children:[L.jsx(`span`,{className:`info-label`,children:`Phone:`}),L.jsx(`strong`,{children:t.phone})]}),L.jsxs(`div`,{className:`info-line`,children:[L.jsx(`span`,{className:`info-label`,children:`Email:`}),L.jsx(`span`,{className:`info-value`,children:t.email})]}),L.jsxs(`div`,{className:`info-line`,children:[L.jsx(`span`,{className:`info-label`,children:`Passcode PIN:`}),L.jsxs(`span`,{className:`info-value`,style:{fontFamily:`monospace`},children:[`•••• (`,t.pin,`)`]})]})]}),L.jsxs(`div`,{className:`staff-card-footer`,children:[!n&&L.jsx(`button`,{className:`btn-secondary`,style:{fontSize:`11px`,padding:`5px 10px`},onClick:()=>o.setCurrentStaff(t.id),children:`Switch to this User`}),L.jsx(`button`,{className:`btn-secondary`,style:{fontSize:`11px`,padding:`5px 8px`},onClick:()=>l(t.id),children:t.active?`● Active`:`○ Disabled`})]})]},t.id)})}),L.jsxs(`div`,{className:`retail-card`,style:{marginTop:`24px`},children:[L.jsx(`h2`,{className:`card-title`,children:`Role Permissions & Capabilities Matrix`}),L.jsx(`p`,{className:`card-sub`,style:{marginBottom:`16px`},children:`Granular role definitions enforced across UI and transaction business logic`}),L.jsx(`div`,{className:`retail-table-wrapper`,children:L.jsxs(`table`,{className:`retail-table`,children:[L.jsx(`thead`,{children:L.jsxs(`tr`,{children:[L.jsx(`th`,{children:`Capability / Action`}),L.jsx(`th`,{style:{textAlign:`center`},children:`👑 Owner`}),L.jsx(`th`,{style:{textAlign:`center`},children:`👔 Manager`}),L.jsx(`th`,{style:{textAlign:`center`},children:`🧾 Cashier`}),L.jsx(`th`,{style:{textAlign:`center`},children:`📦 Inventory Mgr`}),L.jsx(`th`,{style:{textAlign:`center`},children:`📊 Accountant`})]})}),L.jsx(`tbody`,{children:[{capability:`Process POS Sales Checkout`,owner:!0,manager:!0,cashier:!0,inv:!0,acc:!0},{capability:`View Product Catalog`,owner:!0,manager:!0,cashier:!0,inv:!0,acc:!0},{capability:`View Purchase Cost & Gross Profit`,owner:!0,manager:!0,cashier:!1,inv:!1,acc:!0},{capability:`Change Product Selling Prices`,owner:!0,manager:!0,cashier:!1,inv:!1,acc:!1},{capability:`Perform Stock Counts & Adjustments`,owner:!0,manager:!0,cashier:!1,inv:!0,acc:!1},{capability:`Create & Receive Purchase Orders`,owner:!0,manager:!0,cashier:!1,inv:!0,acc:!1},{capability:`Record Operational Expenses`,owner:!0,manager:!0,cashier:!1,inv:!1,acc:!0},{capability:`View Executive Business & Tax Reports`,owner:!0,manager:!0,cashier:!1,inv:!1,acc:!0},{capability:`Manage Staff & User Permissions`,owner:!0,manager:!1,cashier:!1,inv:!1,acc:!1},{capability:`Store Settings & Database Backup`,owner:!0,manager:!1,cashier:!1,inv:!1,acc:!1}].map((e,t)=>L.jsxs(`tr`,{children:[L.jsx(`td`,{children:L.jsx(`strong`,{children:e.capability})}),L.jsx(`td`,{style:{textAlign:`center`},children:e.owner?`✅`:`❌`}),L.jsx(`td`,{style:{textAlign:`center`},children:e.manager?`✅`:`❌`}),L.jsx(`td`,{style:{textAlign:`center`},children:e.cashier?`✅`:`❌`}),L.jsx(`td`,{style:{textAlign:`center`},children:e.inv?`✅`:`❌`}),L.jsx(`td`,{style:{textAlign:`center`},children:e.acc?`✅`:`❌`})]},t))})]})})]}),n&&L.jsx(`div`,{className:`modal-overlay`,onClick:()=>r(!1),children:L.jsx(`div`,{className:`modal-box`,onClick:e=>e.stopPropagation(),children:L.jsxs(`form`,{onSubmit:c,children:[L.jsxs(`div`,{className:`modal-header`,children:[L.jsx(`h3`,{className:`modal-title`,children:`Create Staff Account`}),L.jsx(`button`,{type:`button`,className:`modal-close`,onClick:()=>r(!1),children:`✕`})]}),L.jsxs(`div`,{className:`modal-body`,style:{padding:`16px`,display:`flex`,flexDirection:`column`,gap:`12px`},children:[L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Full Name *`}),L.jsx(`input`,{type:`text`,required:!0,placeholder:`e.g. Ramesh Kumar`,value:i.name,onChange:e=>a({...i,name:e.target.value}),className:`form-input`})]}),L.jsxs(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:`10px`},children:[L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Role`}),L.jsx(py,{value:i.role,onChange:e=>a({...i,role:e}),minWidth:`100%`,options:[{value:`CASHIER`,label:`Cashier`,sub:`POS billing only`},{value:`MANAGER`,label:`Manager`,sub:`Store supervisor`},{value:`INVENTORY_MANAGER`,label:`Inventory Manager`,sub:`Stock & POs`},{value:`ACCOUNTANT`,label:`Accountant`,sub:`Finance & GST`},{value:`OWNER`,label:`Owner`,sub:`Full access`}]})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Avatar Icon`}),L.jsx(py,{value:i.avatar,onChange:e=>a({...i,avatar:e}),minWidth:`100%`,options:[{value:`👤`,label:`Default`,icon:`👤`},{value:`👔`,label:`Manager`,icon:`👔`},{value:`🧾`,label:`Cashier`,icon:`🧾`},{value:`📦`,label:`Warehouse`,icon:`📦`},{value:`👑`,label:`Owner`,icon:`👑`}]})]})]}),L.jsxs(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:`10px`},children:[L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Phone`}),L.jsx(`input`,{type:`tel`,placeholder:`9876543210`,value:i.phone,onChange:e=>a({...i,phone:e.target.value}),className:`form-input`})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Login PIN (4-digits)`}),L.jsx(`input`,{type:`text`,maxLength:4,placeholder:`1234`,value:i.pin,onChange:e=>a({...i,pin:e.target.value}),className:`form-input`})]})]}),L.jsxs(`div`,{children:[L.jsx(`label`,{className:`form-label`,children:`Email Address`}),L.jsx(`input`,{type:`email`,placeholder:`staff@shopsavy.in`,value:i.email,onChange:e=>a({...i,email:e.target.value}),className:`form-input`})]}),L.jsx(`button`,{type:`submit`,className:`btn-primary`,style:{justifyContent:`center`},children:`Create Account`})]})]})})}),L.jsx(`style`,{jsx:!0,children:`
        .staff-page {
          display: flex;
          flex-direction: column;
        }

        .staff-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 16px;
        }

        .staff-card {
          background: var(--bg-card, #ffffff);
          border: 1px solid var(--border-subtle, #e2e8f0);
          border-radius: var(--radius-lg, 12px);
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          transition: all 0.2s ease;
        }

        .staff-current {
          border-color: var(--primary, #4f46e5);
          box-shadow: 0 0 0 2px rgba(79, 70, 229, 0.2);
        }

        .staff-top {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .staff-avatar {
          font-size: 26px;
          background: var(--bg-muted, #f1f5f9);
          border: 1px solid var(--border-subtle, #e2e8f0);
          width: 44px;
          height: 44px;
          border-radius: 22px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .staff-name {
          font-size: 14px;
          font-weight: 700;
          color: var(--text-main, #0f172a);
          margin: 0;
        }

        .active-user-pill {
          font-size: 9px;
          font-weight: 700;
          color: var(--primary, #4f46e5);
          background: var(--primary-light, #eef2ff);
          border: 1px solid rgba(79, 70, 229, 0.2);
          padding: 2px 6px;
          border-radius: 4px;
          white-space: nowrap;
        }

        .staff-role {
          font-size: 11px;
          font-weight: 700;
          color: var(--text-muted, #64748b);
          text-transform: uppercase;
        }

        .staff-info-box {
          background: var(--bg-muted, #f8fafc);
          border: 1px solid var(--border-subtle, #e2e8f0);
          border-radius: 8px;
          padding: 8px 12px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .info-line {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          color: var(--text-muted, #64748b);
        }

        .info-line strong {
          color: var(--text-main, #1e293b);
        }

        .info-line .info-value {
          color: var(--text-body, #334155);
        }

        .staff-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid var(--border-subtle, #e2e8f0);
          padding-top: 10px;
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 16px;
        }

        .modal-box {
          background: var(--bg-card, #ffffff);
          border: 1px solid var(--border-subtle, #e2e8f0);
          border-radius: 12px;
          max-width: 480px;
          width: 100%;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }

        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 18px;
          background: var(--bg-muted, #f8fafc);
          border-bottom: 1px solid var(--border-subtle, #e2e8f0);
        }

        .modal-title {
          font-size: 14px;
          font-weight: 700;
          color: var(--text-main, #0f172a);
        }

        .modal-close {
          background: transparent;
          border: none;
          color: var(--text-muted, #64748b);
          cursor: pointer;
        }

        /* Dark Mode Specific Overrides */
        :global([data-theme="dark"]) .staff-card {
          background: #111827 !important;
          border-color: #1f2937 !important;
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .staff-card.staff-current {
          border-color: #6366f1 !important;
          box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.25) !important;
        }

        :global([data-theme="dark"]) .staff-avatar {
          background: #1e293b !important;
          border-color: #334155 !important;
        }

        :global([data-theme="dark"]) .staff-name {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .staff-role {
          color: #94a3b8 !important;
        }

        :global([data-theme="dark"]) .active-user-pill {
          color: #c7d2fe !important;
          background: #1e1b4b !important;
          border: 1px solid #312e81 !important;
        }

        :global([data-theme="dark"]) .staff-info-box {
          background: #1e293b !important;
          border-color: #334155 !important;
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .info-line {
          color: #94a3b8 !important;
        }

        :global([data-theme="dark"]) .info-line strong {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .info-line .info-value,
        :global([data-theme="dark"]) .info-line span:not(.info-label) {
          color: #cbd5e1 !important;
        }

        :global([data-theme="dark"]) .info-line .info-label {
          color: #94a3b8 !important;
        }

        :global([data-theme="dark"]) .staff-card-footer {
          border-top-color: #1f2937 !important;
        }

        :global([data-theme="dark"]) .modal-box {
          background: #111827 !important;
          border-color: #1f2937 !important;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.5) !important;
        }

        :global([data-theme="dark"]) .modal-header {
          background: #1e293b !important;
          border-bottom-color: #1f2937 !important;
        }

        :global([data-theme="dark"]) .modal-title {
          color: #f8fafc !important;
        }

        :global([data-theme="dark"]) .modal-close {
          color: #94a3b8 !important;
        }

        :global([data-theme="dark"]) .modal-close:hover {
          color: #f8fafc !important;
        }
      `})]})}ls.createRoot(document.getElementById(`root`)).render(L.jsx(y.StrictMode,{children:L.jsx(function({basename:e,children:t,useTransitions:n,window:r}){let i=v.useRef();i.current??=T({window:r,v5Compat:!0});let a=i.current,[o,s]=v.useState({action:a.action,location:a.location}),c=v.useCallback(e=>{n===!1?s(e):v.startTransition(()=>s(e))},[n]);return v.useLayoutEffect(()=>a.listen(c),[a,c]),v.createElement(En,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,useTransitions:n})},{children:L.jsx(function(){return L.jsx(vc,{children:L.jsx(a1,{children:L.jsxs(er,{children:[L.jsx(Tn,{path:`/`,element:L.jsx(c1,{})}),L.jsx(Tn,{path:`/login`,element:L.jsx(ey,{})}),L.jsx(Tn,{path:`/signup`,element:L.jsx(ny,{})}),L.jsx(Tn,{path:`/forgot-password`,element:L.jsx(iy,{})}),L.jsx(Tn,{path:`/welcome`,element:L.jsx(oy,{})}),L.jsx(Tn,{path:`/guide`,element:L.jsx(ly,{})}),L.jsx(Tn,{path:`/pos`,element:L.jsx(fy,{})}),L.jsx(Tn,{path:`/sales`,element:L.jsx(my,{})}),L.jsx(Tn,{path:`/customers`,element:L.jsx(hy,{})}),L.jsx(Tn,{path:`/products`,element:L.jsx(_y,{})}),L.jsx(Tn,{path:`/report`,element:L.jsx(vy,{})}),L.jsx(Tn,{path:`/inventory/batches`,element:L.jsx(yy,{})}),L.jsx(Tn,{path:`/inventory/ledger`,element:L.jsx(by,{})}),L.jsx(Tn,{path:`/inventory/stock-count`,element:L.jsx(xy,{})}),L.jsx(Tn,{path:`/inventory/transfers`,element:L.jsx(Sy,{})}),L.jsx(Tn,{path:`/purchasing/orders`,element:L.jsx(Cy,{})}),L.jsx(Tn,{path:`/purchasing/suppliers`,element:L.jsx(wy,{})}),L.jsx(Tn,{path:`/finance/expenses`,element:L.jsx(Ty,{})}),L.jsx(Tn,{path:`/finance/reports`,element:L.jsx(Ey,{})}),L.jsx(Tn,{path:`/manage/activity`,element:L.jsx(e2,{})}),L.jsx(Tn,{path:`/manage/settings`,element:L.jsx(t2,{})}),L.jsx(Tn,{path:`/manage/staff`,element:L.jsx($,{})}),L.jsx(Tn,{path:`*`,element:L.jsx(o1,{})})]})})})},{})})}));