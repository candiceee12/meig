import{g as Ar,R as Nr,r as D,a as ua,s as da,j as u,_ as Er,b as mn}from"./index-B0lAKp3E.js";function hn(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function y(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?hn(Object(n),!0).forEach(function(r){z(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):hn(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function We(e){"@babel/helpers - typeof";return We=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},We(e)}function ma(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function ha(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}function ga(e,t,n){return t&&ha(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function z(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Xt(e,t){return va(e)||ya(e,t)||Pr(e,t)||wa()}function Se(e){return pa(e)||ba(e)||Pr(e)||xa()}function pa(e){if(Array.isArray(e))return _t(e)}function va(e){if(Array.isArray(e))return e}function ba(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function ya(e,t){var n=e==null?null:typeof Symbol<"u"&&e[Symbol.iterator]||e["@@iterator"];if(n!=null){var r=[],a=!0,i=!1,o,s;try{for(n=n.call(e);!(a=(o=n.next()).done)&&(r.push(o.value),!(t&&r.length===t));a=!0);}catch(l){i=!0,s=l}finally{try{!a&&n.return!=null&&n.return()}finally{if(i)throw s}}return r}}function Pr(e,t){if(e){if(typeof e=="string")return _t(e,t);var n=Object.prototype.toString.call(e).slice(8,-1);if(n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set")return Array.from(e);if(n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return _t(e,t)}}function _t(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=new Array(t);n<t;n++)r[n]=e[n];return r}function xa(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function wa(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var gn=function(){},Jt={},Sr={},Ir=null,Tr={mark:gn,measure:gn};try{typeof window<"u"&&(Jt=window),typeof document<"u"&&(Sr=document),typeof MutationObserver<"u"&&(Ir=MutationObserver),typeof performance<"u"&&(Tr=performance)}catch{}var ka=Jt.navigator||{},pn=ka.userAgent,vn=pn===void 0?"":pn,ee=Jt,L=Sr,bn=Ir,Oe=Tr;ee.document;var $=!!L.documentElement&&!!L.head&&typeof L.addEventListener=="function"&&typeof L.createElement=="function",jr=~vn.indexOf("MSIE")||~vn.indexOf("Trident/"),Me,_e,Le,Be,De,G="___FONT_AWESOME___",Lt=16,Rr="fa",Or="svg-inline--fa",ie="data-fa-i2svg",Bt="data-fa-pseudo-element",Ca="data-fa-pseudo-element-pending",$t="data-prefix",Qt="data-icon",yn="fontawesome-i2svg",Aa="async",Na=["HTML","HEAD","STYLE","SCRIPT"],Mr=(function(){try{return!0}catch{return!1}})(),_="classic",B="sharp",Zt=[_,B];function Ie(e){return new Proxy(e,{get:function(n,r){return r in n?n[r]:n[_]}})}var Ce=Ie((Me={},z(Me,_,{fa:"solid",fas:"solid","fa-solid":"solid",far:"regular","fa-regular":"regular",fal:"light","fa-light":"light",fat:"thin","fa-thin":"thin",fad:"duotone","fa-duotone":"duotone",fab:"brands","fa-brands":"brands",fak:"kit",fakd:"kit","fa-kit":"kit","fa-kit-duotone":"kit"}),z(Me,B,{fa:"solid",fass:"solid","fa-solid":"solid",fasr:"regular","fa-regular":"regular",fasl:"light","fa-light":"light",fast:"thin","fa-thin":"thin"}),Me)),Ae=Ie((_e={},z(_e,_,{solid:"fas",regular:"far",light:"fal",thin:"fat",duotone:"fad",brands:"fab",kit:"fak"}),z(_e,B,{solid:"fass",regular:"fasr",light:"fasl",thin:"fast"}),_e)),Ne=Ie((Le={},z(Le,_,{fab:"fa-brands",fad:"fa-duotone",fak:"fa-kit",fal:"fa-light",far:"fa-regular",fas:"fa-solid",fat:"fa-thin"}),z(Le,B,{fass:"fa-solid",fasr:"fa-regular",fasl:"fa-light",fast:"fa-thin"}),Le)),Ea=Ie((Be={},z(Be,_,{"fa-brands":"fab","fa-duotone":"fad","fa-kit":"fak","fa-light":"fal","fa-regular":"far","fa-solid":"fas","fa-thin":"fat"}),z(Be,B,{"fa-solid":"fass","fa-regular":"fasr","fa-light":"fasl","fa-thin":"fast"}),Be)),Pa=/fa(s|r|l|t|d|b|k|ss|sr|sl|st)?[\-\ ]/,_r="fa-layers-text",Sa=/Font ?Awesome ?([56 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp|Kit)?.*/i,Ia=Ie((De={},z(De,_,{900:"fas",400:"far",normal:"far",300:"fal",100:"fat"}),z(De,B,{900:"fass",400:"fasr",300:"fasl",100:"fast"}),De)),Lr=[1,2,3,4,5,6,7,8,9,10],Ta=Lr.concat([11,12,13,14,15,16,17,18,19,20]),ja=["class","data-prefix","data-icon","data-fa-transform","data-fa-mask"],re={GROUP:"duotone-group",SWAP_OPACITY:"swap-opacity",PRIMARY:"primary",SECONDARY:"secondary"},Ee=new Set;Object.keys(Ae[_]).map(Ee.add.bind(Ee));Object.keys(Ae[B]).map(Ee.add.bind(Ee));var Ra=[].concat(Zt,Se(Ee),["2xs","xs","sm","lg","xl","2xl","beat","border","fade","beat-fade","bounce","flip-both","flip-horizontal","flip-vertical","flip","fw","inverse","layers-counter","layers-text","layers","li","pull-left","pull-right","pulse","rotate-180","rotate-270","rotate-90","rotate-by","shake","spin-pulse","spin-reverse","spin","stack-1x","stack-2x","stack","ul",re.GROUP,re.SWAP_OPACITY,re.PRIMARY,re.SECONDARY]).concat(Lr.map(function(e){return"".concat(e,"x")})).concat(Ta.map(function(e){return"w-".concat(e)})),we=ee.FontAwesomeConfig||{};function Oa(e){var t=L.querySelector("script["+e+"]");if(t)return t.getAttribute(e)}function Ma(e){return e===""?!0:e==="false"?!1:e==="true"?!0:e}if(L&&typeof L.querySelector=="function"){var _a=[["data-family-prefix","familyPrefix"],["data-css-prefix","cssPrefix"],["data-family-default","familyDefault"],["data-style-default","styleDefault"],["data-replacement-class","replacementClass"],["data-auto-replace-svg","autoReplaceSvg"],["data-auto-add-css","autoAddCss"],["data-auto-a11y","autoA11y"],["data-search-pseudo-elements","searchPseudoElements"],["data-observe-mutations","observeMutations"],["data-mutate-approach","mutateApproach"],["data-keep-original-source","keepOriginalSource"],["data-measure-performance","measurePerformance"],["data-show-missing-icons","showMissingIcons"]];_a.forEach(function(e){var t=Xt(e,2),n=t[0],r=t[1],a=Ma(Oa(n));a!=null&&(we[r]=a)})}var Br={styleDefault:"solid",familyDefault:"classic",cssPrefix:Rr,replacementClass:Or,autoReplaceSvg:!0,autoAddCss:!0,autoA11y:!0,searchPseudoElements:!1,observeMutations:!0,mutateApproach:"async",keepOriginalSource:!0,measurePerformance:!1,showMissingIcons:!0};we.familyPrefix&&(we.cssPrefix=we.familyPrefix);var pe=y(y({},Br),we);pe.autoReplaceSvg||(pe.observeMutations=!1);var A={};Object.keys(Br).forEach(function(e){Object.defineProperty(A,e,{enumerable:!0,set:function(n){pe[e]=n,ke.forEach(function(r){return r(A)})},get:function(){return pe[e]}})});Object.defineProperty(A,"familyPrefix",{enumerable:!0,set:function(t){pe.cssPrefix=t,ke.forEach(function(n){return n(A)})},get:function(){return pe.cssPrefix}});ee.FontAwesomeConfig=A;var ke=[];function La(e){return ke.push(e),function(){ke.splice(ke.indexOf(e),1)}}var fe=Lt,V={size:16,x:0,y:0,rotate:0,flipX:!1,flipY:!1};function Ba(e){if(!(!e||!$)){var t=L.createElement("style");t.setAttribute("type","text/css"),t.innerHTML=e;for(var n=L.head.childNodes,r=null,a=n.length-1;a>-1;a--){var i=n[a],o=(i.tagName||"").toUpperCase();["STYLE","LINK"].indexOf(o)>-1&&(r=i)}return L.head.insertBefore(t,r),e}}var Da="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";function Pe(){for(var e=12,t="";e-- >0;)t+=Da[Math.random()*62|0];return t}function ve(e){for(var t=[],n=(e||[]).length>>>0;n--;)t[n]=e[n];return t}function en(e){return e.classList?ve(e.classList):(e.getAttribute("class")||"").split(" ").filter(function(t){return t})}function Dr(e){return"".concat(e).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/'/g,"&#39;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function za(e){return Object.keys(e||{}).reduce(function(t,n){return t+"".concat(n,'="').concat(Dr(e[n]),'" ')},"").trim()}function Je(e){return Object.keys(e||{}).reduce(function(t,n){return t+"".concat(n,": ").concat(e[n].trim(),";")},"")}function tn(e){return e.size!==V.size||e.x!==V.x||e.y!==V.y||e.rotate!==V.rotate||e.flipX||e.flipY}function Fa(e){var t=e.transform,n=e.containerWidth,r=e.iconWidth,a={transform:"translate(".concat(n/2," 256)")},i="translate(".concat(t.x*32,", ").concat(t.y*32,") "),o="scale(".concat(t.size/16*(t.flipX?-1:1),", ").concat(t.size/16*(t.flipY?-1:1),") "),s="rotate(".concat(t.rotate," 0 0)"),l={transform:"".concat(i," ").concat(o," ").concat(s)},c={transform:"translate(".concat(r/2*-1," -256)")};return{outer:a,inner:l,path:c}}function Ua(e){var t=e.transform,n=e.width,r=n===void 0?Lt:n,a=e.height,i=a===void 0?Lt:a,o="";return jr?o+="translate(".concat(t.x/fe-r/2,"em, ").concat(t.y/fe-i/2,"em) "):o+="translate(calc(-50% + ".concat(t.x/fe,"em), calc(-50% + ").concat(t.y/fe,"em)) "),o+="scale(".concat(t.size/fe*(t.flipX?-1:1),", ").concat(t.size/fe*(t.flipY?-1:1),") "),o+="rotate(".concat(t.rotate,"deg) "),o}var qa=`:root, :host {
  --fa-font-solid: normal 900 1em/1 "Font Awesome 6 Solid";
  --fa-font-regular: normal 400 1em/1 "Font Awesome 6 Regular";
  --fa-font-light: normal 300 1em/1 "Font Awesome 6 Light";
  --fa-font-thin: normal 100 1em/1 "Font Awesome 6 Thin";
  --fa-font-duotone: normal 900 1em/1 "Font Awesome 6 Duotone";
  --fa-font-sharp-solid: normal 900 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-regular: normal 400 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-light: normal 300 1em/1 "Font Awesome 6 Sharp";
  --fa-font-sharp-thin: normal 100 1em/1 "Font Awesome 6 Sharp";
  --fa-font-brands: normal 400 1em/1 "Font Awesome 6 Brands";
}

svg:not(:root).svg-inline--fa, svg:not(:host).svg-inline--fa {
  overflow: visible;
  box-sizing: content-box;
}

.svg-inline--fa {
  display: var(--fa-display, inline-block);
  height: 1em;
  overflow: visible;
  vertical-align: -0.125em;
}
.svg-inline--fa.fa-2xs {
  vertical-align: 0.1em;
}
.svg-inline--fa.fa-xs {
  vertical-align: 0em;
}
.svg-inline--fa.fa-sm {
  vertical-align: -0.0714285705em;
}
.svg-inline--fa.fa-lg {
  vertical-align: -0.2em;
}
.svg-inline--fa.fa-xl {
  vertical-align: -0.25em;
}
.svg-inline--fa.fa-2xl {
  vertical-align: -0.3125em;
}
.svg-inline--fa.fa-pull-left {
  margin-right: var(--fa-pull-margin, 0.3em);
  width: auto;
}
.svg-inline--fa.fa-pull-right {
  margin-left: var(--fa-pull-margin, 0.3em);
  width: auto;
}
.svg-inline--fa.fa-li {
  width: var(--fa-li-width, 2em);
  top: 0.25em;
}
.svg-inline--fa.fa-fw {
  width: var(--fa-fw-width, 1.25em);
}

.fa-layers svg.svg-inline--fa {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
}

.fa-layers-counter, .fa-layers-text {
  display: inline-block;
  position: absolute;
  text-align: center;
}

.fa-layers {
  display: inline-block;
  height: 1em;
  position: relative;
  text-align: center;
  vertical-align: -0.125em;
  width: 1em;
}
.fa-layers svg.svg-inline--fa {
  -webkit-transform-origin: center center;
          transform-origin: center center;
}

.fa-layers-text {
  left: 50%;
  top: 50%;
  -webkit-transform: translate(-50%, -50%);
          transform: translate(-50%, -50%);
  -webkit-transform-origin: center center;
          transform-origin: center center;
}

.fa-layers-counter {
  background-color: var(--fa-counter-background-color, #ff253a);
  border-radius: var(--fa-counter-border-radius, 1em);
  box-sizing: border-box;
  color: var(--fa-inverse, #fff);
  line-height: var(--fa-counter-line-height, 1);
  max-width: var(--fa-counter-max-width, 5em);
  min-width: var(--fa-counter-min-width, 1.5em);
  overflow: hidden;
  padding: var(--fa-counter-padding, 0.25em 0.5em);
  right: var(--fa-right, 0);
  text-overflow: ellipsis;
  top: var(--fa-top, 0);
  -webkit-transform: scale(var(--fa-counter-scale, 0.25));
          transform: scale(var(--fa-counter-scale, 0.25));
  -webkit-transform-origin: top right;
          transform-origin: top right;
}

.fa-layers-bottom-right {
  bottom: var(--fa-bottom, 0);
  right: var(--fa-right, 0);
  top: auto;
  -webkit-transform: scale(var(--fa-layers-scale, 0.25));
          transform: scale(var(--fa-layers-scale, 0.25));
  -webkit-transform-origin: bottom right;
          transform-origin: bottom right;
}

.fa-layers-bottom-left {
  bottom: var(--fa-bottom, 0);
  left: var(--fa-left, 0);
  right: auto;
  top: auto;
  -webkit-transform: scale(var(--fa-layers-scale, 0.25));
          transform: scale(var(--fa-layers-scale, 0.25));
  -webkit-transform-origin: bottom left;
          transform-origin: bottom left;
}

.fa-layers-top-right {
  top: var(--fa-top, 0);
  right: var(--fa-right, 0);
  -webkit-transform: scale(var(--fa-layers-scale, 0.25));
          transform: scale(var(--fa-layers-scale, 0.25));
  -webkit-transform-origin: top right;
          transform-origin: top right;
}

.fa-layers-top-left {
  left: var(--fa-left, 0);
  right: auto;
  top: var(--fa-top, 0);
  -webkit-transform: scale(var(--fa-layers-scale, 0.25));
          transform: scale(var(--fa-layers-scale, 0.25));
  -webkit-transform-origin: top left;
          transform-origin: top left;
}

.fa-1x {
  font-size: 1em;
}

.fa-2x {
  font-size: 2em;
}

.fa-3x {
  font-size: 3em;
}

.fa-4x {
  font-size: 4em;
}

.fa-5x {
  font-size: 5em;
}

.fa-6x {
  font-size: 6em;
}

.fa-7x {
  font-size: 7em;
}

.fa-8x {
  font-size: 8em;
}

.fa-9x {
  font-size: 9em;
}

.fa-10x {
  font-size: 10em;
}

.fa-2xs {
  font-size: 0.625em;
  line-height: 0.1em;
  vertical-align: 0.225em;
}

.fa-xs {
  font-size: 0.75em;
  line-height: 0.0833333337em;
  vertical-align: 0.125em;
}

.fa-sm {
  font-size: 0.875em;
  line-height: 0.0714285718em;
  vertical-align: 0.0535714295em;
}

.fa-lg {
  font-size: 1.25em;
  line-height: 0.05em;
  vertical-align: -0.075em;
}

.fa-xl {
  font-size: 1.5em;
  line-height: 0.0416666682em;
  vertical-align: -0.125em;
}

.fa-2xl {
  font-size: 2em;
  line-height: 0.03125em;
  vertical-align: -0.1875em;
}

.fa-fw {
  text-align: center;
  width: 1.25em;
}

.fa-ul {
  list-style-type: none;
  margin-left: var(--fa-li-margin, 2.5em);
  padding-left: 0;
}
.fa-ul > li {
  position: relative;
}

.fa-li {
  left: calc(var(--fa-li-width, 2em) * -1);
  position: absolute;
  text-align: center;
  width: var(--fa-li-width, 2em);
  line-height: inherit;
}

.fa-border {
  border-color: var(--fa-border-color, #eee);
  border-radius: var(--fa-border-radius, 0.1em);
  border-style: var(--fa-border-style, solid);
  border-width: var(--fa-border-width, 0.08em);
  padding: var(--fa-border-padding, 0.2em 0.25em 0.15em);
}

.fa-pull-left {
  float: left;
  margin-right: var(--fa-pull-margin, 0.3em);
}

.fa-pull-right {
  float: right;
  margin-left: var(--fa-pull-margin, 0.3em);
}

.fa-beat {
  -webkit-animation-name: fa-beat;
          animation-name: fa-beat;
  -webkit-animation-delay: var(--fa-animation-delay, 0s);
          animation-delay: var(--fa-animation-delay, 0s);
  -webkit-animation-direction: var(--fa-animation-direction, normal);
          animation-direction: var(--fa-animation-direction, normal);
  -webkit-animation-duration: var(--fa-animation-duration, 1s);
          animation-duration: var(--fa-animation-duration, 1s);
  -webkit-animation-iteration-count: var(--fa-animation-iteration-count, infinite);
          animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  -webkit-animation-timing-function: var(--fa-animation-timing, ease-in-out);
          animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-bounce {
  -webkit-animation-name: fa-bounce;
          animation-name: fa-bounce;
  -webkit-animation-delay: var(--fa-animation-delay, 0s);
          animation-delay: var(--fa-animation-delay, 0s);
  -webkit-animation-direction: var(--fa-animation-direction, normal);
          animation-direction: var(--fa-animation-direction, normal);
  -webkit-animation-duration: var(--fa-animation-duration, 1s);
          animation-duration: var(--fa-animation-duration, 1s);
  -webkit-animation-iteration-count: var(--fa-animation-iteration-count, infinite);
          animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  -webkit-animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
          animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
}

.fa-fade {
  -webkit-animation-name: fa-fade;
          animation-name: fa-fade;
  -webkit-animation-delay: var(--fa-animation-delay, 0s);
          animation-delay: var(--fa-animation-delay, 0s);
  -webkit-animation-direction: var(--fa-animation-direction, normal);
          animation-direction: var(--fa-animation-direction, normal);
  -webkit-animation-duration: var(--fa-animation-duration, 1s);
          animation-duration: var(--fa-animation-duration, 1s);
  -webkit-animation-iteration-count: var(--fa-animation-iteration-count, infinite);
          animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  -webkit-animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
          animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
}

.fa-beat-fade {
  -webkit-animation-name: fa-beat-fade;
          animation-name: fa-beat-fade;
  -webkit-animation-delay: var(--fa-animation-delay, 0s);
          animation-delay: var(--fa-animation-delay, 0s);
  -webkit-animation-direction: var(--fa-animation-direction, normal);
          animation-direction: var(--fa-animation-direction, normal);
  -webkit-animation-duration: var(--fa-animation-duration, 1s);
          animation-duration: var(--fa-animation-duration, 1s);
  -webkit-animation-iteration-count: var(--fa-animation-iteration-count, infinite);
          animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  -webkit-animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
          animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.4, 0, 0.6, 1));
}

.fa-flip {
  -webkit-animation-name: fa-flip;
          animation-name: fa-flip;
  -webkit-animation-delay: var(--fa-animation-delay, 0s);
          animation-delay: var(--fa-animation-delay, 0s);
  -webkit-animation-direction: var(--fa-animation-direction, normal);
          animation-direction: var(--fa-animation-direction, normal);
  -webkit-animation-duration: var(--fa-animation-duration, 1s);
          animation-duration: var(--fa-animation-duration, 1s);
  -webkit-animation-iteration-count: var(--fa-animation-iteration-count, infinite);
          animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  -webkit-animation-timing-function: var(--fa-animation-timing, ease-in-out);
          animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-shake {
  -webkit-animation-name: fa-shake;
          animation-name: fa-shake;
  -webkit-animation-delay: var(--fa-animation-delay, 0s);
          animation-delay: var(--fa-animation-delay, 0s);
  -webkit-animation-direction: var(--fa-animation-direction, normal);
          animation-direction: var(--fa-animation-direction, normal);
  -webkit-animation-duration: var(--fa-animation-duration, 1s);
          animation-duration: var(--fa-animation-duration, 1s);
  -webkit-animation-iteration-count: var(--fa-animation-iteration-count, infinite);
          animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  -webkit-animation-timing-function: var(--fa-animation-timing, linear);
          animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin {
  -webkit-animation-name: fa-spin;
          animation-name: fa-spin;
  -webkit-animation-delay: var(--fa-animation-delay, 0s);
          animation-delay: var(--fa-animation-delay, 0s);
  -webkit-animation-direction: var(--fa-animation-direction, normal);
          animation-direction: var(--fa-animation-direction, normal);
  -webkit-animation-duration: var(--fa-animation-duration, 2s);
          animation-duration: var(--fa-animation-duration, 2s);
  -webkit-animation-iteration-count: var(--fa-animation-iteration-count, infinite);
          animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  -webkit-animation-timing-function: var(--fa-animation-timing, linear);
          animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-reverse {
  --fa-animation-direction: reverse;
}

.fa-pulse,
.fa-spin-pulse {
  -webkit-animation-name: fa-spin;
          animation-name: fa-spin;
  -webkit-animation-direction: var(--fa-animation-direction, normal);
          animation-direction: var(--fa-animation-direction, normal);
  -webkit-animation-duration: var(--fa-animation-duration, 1s);
          animation-duration: var(--fa-animation-duration, 1s);
  -webkit-animation-iteration-count: var(--fa-animation-iteration-count, infinite);
          animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  -webkit-animation-timing-function: var(--fa-animation-timing, steps(8));
          animation-timing-function: var(--fa-animation-timing, steps(8));
}

@media (prefers-reduced-motion: reduce) {
  .fa-beat,
.fa-bounce,
.fa-fade,
.fa-beat-fade,
.fa-flip,
.fa-pulse,
.fa-shake,
.fa-spin,
.fa-spin-pulse {
    -webkit-animation-delay: -1ms;
            animation-delay: -1ms;
    -webkit-animation-duration: 1ms;
            animation-duration: 1ms;
    -webkit-animation-iteration-count: 1;
            animation-iteration-count: 1;
    -webkit-transition-delay: 0s;
            transition-delay: 0s;
    -webkit-transition-duration: 0s;
            transition-duration: 0s;
  }
}
@-webkit-keyframes fa-beat {
  0%, 90% {
    -webkit-transform: scale(1);
            transform: scale(1);
  }
  45% {
    -webkit-transform: scale(var(--fa-beat-scale, 1.25));
            transform: scale(var(--fa-beat-scale, 1.25));
  }
}
@keyframes fa-beat {
  0%, 90% {
    -webkit-transform: scale(1);
            transform: scale(1);
  }
  45% {
    -webkit-transform: scale(var(--fa-beat-scale, 1.25));
            transform: scale(var(--fa-beat-scale, 1.25));
  }
}
@-webkit-keyframes fa-bounce {
  0% {
    -webkit-transform: scale(1, 1) translateY(0);
            transform: scale(1, 1) translateY(0);
  }
  10% {
    -webkit-transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);
            transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);
  }
  30% {
    -webkit-transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));
            transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));
  }
  50% {
    -webkit-transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);
            transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);
  }
  57% {
    -webkit-transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));
            transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));
  }
  64% {
    -webkit-transform: scale(1, 1) translateY(0);
            transform: scale(1, 1) translateY(0);
  }
  100% {
    -webkit-transform: scale(1, 1) translateY(0);
            transform: scale(1, 1) translateY(0);
  }
}
@keyframes fa-bounce {
  0% {
    -webkit-transform: scale(1, 1) translateY(0);
            transform: scale(1, 1) translateY(0);
  }
  10% {
    -webkit-transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);
            transform: scale(var(--fa-bounce-start-scale-x, 1.1), var(--fa-bounce-start-scale-y, 0.9)) translateY(0);
  }
  30% {
    -webkit-transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));
            transform: scale(var(--fa-bounce-jump-scale-x, 0.9), var(--fa-bounce-jump-scale-y, 1.1)) translateY(var(--fa-bounce-height, -0.5em));
  }
  50% {
    -webkit-transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);
            transform: scale(var(--fa-bounce-land-scale-x, 1.05), var(--fa-bounce-land-scale-y, 0.95)) translateY(0);
  }
  57% {
    -webkit-transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));
            transform: scale(1, 1) translateY(var(--fa-bounce-rebound, -0.125em));
  }
  64% {
    -webkit-transform: scale(1, 1) translateY(0);
            transform: scale(1, 1) translateY(0);
  }
  100% {
    -webkit-transform: scale(1, 1) translateY(0);
            transform: scale(1, 1) translateY(0);
  }
}
@-webkit-keyframes fa-fade {
  50% {
    opacity: var(--fa-fade-opacity, 0.4);
  }
}
@keyframes fa-fade {
  50% {
    opacity: var(--fa-fade-opacity, 0.4);
  }
}
@-webkit-keyframes fa-beat-fade {
  0%, 100% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    -webkit-transform: scale(1);
            transform: scale(1);
  }
  50% {
    opacity: 1;
    -webkit-transform: scale(var(--fa-beat-fade-scale, 1.125));
            transform: scale(var(--fa-beat-fade-scale, 1.125));
  }
}
@keyframes fa-beat-fade {
  0%, 100% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    -webkit-transform: scale(1);
            transform: scale(1);
  }
  50% {
    opacity: 1;
    -webkit-transform: scale(var(--fa-beat-fade-scale, 1.125));
            transform: scale(var(--fa-beat-fade-scale, 1.125));
  }
}
@-webkit-keyframes fa-flip {
  50% {
    -webkit-transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));
            transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));
  }
}
@keyframes fa-flip {
  50% {
    -webkit-transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));
            transform: rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -180deg));
  }
}
@-webkit-keyframes fa-shake {
  0% {
    -webkit-transform: rotate(-15deg);
            transform: rotate(-15deg);
  }
  4% {
    -webkit-transform: rotate(15deg);
            transform: rotate(15deg);
  }
  8%, 24% {
    -webkit-transform: rotate(-18deg);
            transform: rotate(-18deg);
  }
  12%, 28% {
    -webkit-transform: rotate(18deg);
            transform: rotate(18deg);
  }
  16% {
    -webkit-transform: rotate(-22deg);
            transform: rotate(-22deg);
  }
  20% {
    -webkit-transform: rotate(22deg);
            transform: rotate(22deg);
  }
  32% {
    -webkit-transform: rotate(-12deg);
            transform: rotate(-12deg);
  }
  36% {
    -webkit-transform: rotate(12deg);
            transform: rotate(12deg);
  }
  40%, 100% {
    -webkit-transform: rotate(0deg);
            transform: rotate(0deg);
  }
}
@keyframes fa-shake {
  0% {
    -webkit-transform: rotate(-15deg);
            transform: rotate(-15deg);
  }
  4% {
    -webkit-transform: rotate(15deg);
            transform: rotate(15deg);
  }
  8%, 24% {
    -webkit-transform: rotate(-18deg);
            transform: rotate(-18deg);
  }
  12%, 28% {
    -webkit-transform: rotate(18deg);
            transform: rotate(18deg);
  }
  16% {
    -webkit-transform: rotate(-22deg);
            transform: rotate(-22deg);
  }
  20% {
    -webkit-transform: rotate(22deg);
            transform: rotate(22deg);
  }
  32% {
    -webkit-transform: rotate(-12deg);
            transform: rotate(-12deg);
  }
  36% {
    -webkit-transform: rotate(12deg);
            transform: rotate(12deg);
  }
  40%, 100% {
    -webkit-transform: rotate(0deg);
            transform: rotate(0deg);
  }
}
@-webkit-keyframes fa-spin {
  0% {
    -webkit-transform: rotate(0deg);
            transform: rotate(0deg);
  }
  100% {
    -webkit-transform: rotate(360deg);
            transform: rotate(360deg);
  }
}
@keyframes fa-spin {
  0% {
    -webkit-transform: rotate(0deg);
            transform: rotate(0deg);
  }
  100% {
    -webkit-transform: rotate(360deg);
            transform: rotate(360deg);
  }
}
.fa-rotate-90 {
  -webkit-transform: rotate(90deg);
          transform: rotate(90deg);
}

.fa-rotate-180 {
  -webkit-transform: rotate(180deg);
          transform: rotate(180deg);
}

.fa-rotate-270 {
  -webkit-transform: rotate(270deg);
          transform: rotate(270deg);
}

.fa-flip-horizontal {
  -webkit-transform: scale(-1, 1);
          transform: scale(-1, 1);
}

.fa-flip-vertical {
  -webkit-transform: scale(1, -1);
          transform: scale(1, -1);
}

.fa-flip-both,
.fa-flip-horizontal.fa-flip-vertical {
  -webkit-transform: scale(-1, -1);
          transform: scale(-1, -1);
}

.fa-rotate-by {
  -webkit-transform: rotate(var(--fa-rotate-angle, 0));
          transform: rotate(var(--fa-rotate-angle, 0));
}

.fa-stack {
  display: inline-block;
  vertical-align: middle;
  height: 2em;
  position: relative;
  width: 2.5em;
}

.fa-stack-1x,
.fa-stack-2x {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
  z-index: var(--fa-stack-z-index, auto);
}

.svg-inline--fa.fa-stack-1x {
  height: 1em;
  width: 1.25em;
}
.svg-inline--fa.fa-stack-2x {
  height: 2em;
  width: 2.5em;
}

.fa-inverse {
  color: var(--fa-inverse, #fff);
}

.sr-only,
.fa-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.sr-only-focusable:not(:focus),
.fa-sr-only-focusable:not(:focus) {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

.svg-inline--fa .fa-primary {
  fill: var(--fa-primary-color, currentColor);
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa .fa-secondary {
  fill: var(--fa-secondary-color, currentColor);
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-primary {
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-secondary {
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa mask .fa-primary,
.svg-inline--fa mask .fa-secondary {
  fill: black;
}

.fad.fa-inverse,
.fa-duotone.fa-inverse {
  color: var(--fa-inverse, #fff);
}`;function zr(){var e=Rr,t=Or,n=A.cssPrefix,r=A.replacementClass,a=qa;if(n!==e||r!==t){var i=new RegExp("\\.".concat(e,"\\-"),"g"),o=new RegExp("\\--".concat(e,"\\-"),"g"),s=new RegExp("\\.".concat(t),"g");a=a.replace(i,".".concat(n,"-")).replace(o,"--".concat(n,"-")).replace(s,".".concat(r))}return a}var xn=!1;function at(){A.autoAddCss&&!xn&&(Ba(zr()),xn=!0)}var Ha={mixout:function(){return{dom:{css:zr,insertCss:at}}},hooks:function(){return{beforeDOMElementCreation:function(){at()},beforeI2svg:function(){at()}}}},X=ee||{};X[G]||(X[G]={});X[G].styles||(X[G].styles={});X[G].hooks||(X[G].hooks={});X[G].shims||(X[G].shims=[]);var q=X[G],Fr=[],Ya=function e(){L.removeEventListener("DOMContentLoaded",e),Ke=1,Fr.map(function(t){return t()})},Ke=!1;$&&(Ke=(L.documentElement.doScroll?/^loaded|^c/:/^loaded|^i|^c/).test(L.readyState),Ke||L.addEventListener("DOMContentLoaded",Ya));function Va(e){$&&(Ke?setTimeout(e,0):Fr.push(e))}function Te(e){var t=e.tag,n=e.attributes,r=n===void 0?{}:n,a=e.children,i=a===void 0?[]:a;return typeof e=="string"?Dr(e):"<".concat(t," ").concat(za(r),">").concat(i.map(Te).join(""),"</").concat(t,">")}function wn(e,t,n){if(e&&e[t]&&e[t][n])return{prefix:t,iconName:n,icon:e[t][n]}}var it=function(t,n,r,a){var i=Object.keys(t),o=i.length,s=n,l,c,f;for(r===void 0?(l=1,f=t[i[0]]):(l=0,f=r);l<o;l++)c=i[l],f=s(f,t[c],c,t);return f};function Wa(e){for(var t=[],n=0,r=e.length;n<r;){var a=e.charCodeAt(n++);if(a>=55296&&a<=56319&&n<r){var i=e.charCodeAt(n++);(i&64512)==56320?t.push(((a&1023)<<10)+(i&1023)+65536):(t.push(a),n--)}else t.push(a)}return t}function Dt(e){var t=Wa(e);return t.length===1?t[0].toString(16):null}function Ka(e,t){var n=e.length,r=e.charCodeAt(t),a;return r>=55296&&r<=56319&&n>t+1&&(a=e.charCodeAt(t+1),a>=56320&&a<=57343)?(r-55296)*1024+a-56320+65536:r}function kn(e){return Object.keys(e).reduce(function(t,n){var r=e[n],a=!!r.icon;return a?t[r.iconName]=r.icon:t[n]=r,t},{})}function zt(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=n.skipHooks,a=r===void 0?!1:r,i=kn(t);typeof q.hooks.addPack=="function"&&!a?q.hooks.addPack(e,kn(t)):q.styles[e]=y(y({},q.styles[e]||{}),i),e==="fas"&&zt("fa",t)}var ze,Fe,Ue,de=q.styles,Ga=q.shims,Xa=(ze={},z(ze,_,Object.values(Ne[_])),z(ze,B,Object.values(Ne[B])),ze),nn=null,Ur={},qr={},Hr={},Yr={},Vr={},Ja=(Fe={},z(Fe,_,Object.keys(Ce[_])),z(Fe,B,Object.keys(Ce[B])),Fe);function $a(e){return~Ra.indexOf(e)}function Qa(e,t){var n=t.split("-"),r=n[0],a=n.slice(1).join("-");return r===e&&a!==""&&!$a(a)?a:null}var Wr=function(){var t=function(i){return it(de,function(o,s,l){return o[l]=it(s,i,{}),o},{})};Ur=t(function(a,i,o){if(i[3]&&(a[i[3]]=o),i[2]){var s=i[2].filter(function(l){return typeof l=="number"});s.forEach(function(l){a[l.toString(16)]=o})}return a}),qr=t(function(a,i,o){if(a[o]=o,i[2]){var s=i[2].filter(function(l){return typeof l=="string"});s.forEach(function(l){a[l]=o})}return a}),Vr=t(function(a,i,o){var s=i[2];return a[o]=o,s.forEach(function(l){a[l]=o}),a});var n="far"in de||A.autoFetchSvg,r=it(Ga,function(a,i){var o=i[0],s=i[1],l=i[2];return s==="far"&&!n&&(s="fas"),typeof o=="string"&&(a.names[o]={prefix:s,iconName:l}),typeof o=="number"&&(a.unicodes[o.toString(16)]={prefix:s,iconName:l}),a},{names:{},unicodes:{}});Hr=r.names,Yr=r.unicodes,nn=$e(A.styleDefault,{family:A.familyDefault})};La(function(e){nn=$e(e.styleDefault,{family:A.familyDefault})});Wr();function rn(e,t){return(Ur[e]||{})[t]}function Za(e,t){return(qr[e]||{})[t]}function ae(e,t){return(Vr[e]||{})[t]}function Kr(e){return Hr[e]||{prefix:null,iconName:null}}function ei(e){var t=Yr[e],n=rn("fas",e);return t||(n?{prefix:"fas",iconName:n}:null)||{prefix:null,iconName:null}}function te(){return nn}var an=function(){return{prefix:null,iconName:null,rest:[]}};function $e(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.family,r=n===void 0?_:n,a=Ce[r][e],i=Ae[r][e]||Ae[r][a],o=e in q.styles?e:null;return i||o||null}var Cn=(Ue={},z(Ue,_,Object.keys(Ne[_])),z(Ue,B,Object.keys(Ne[B])),Ue);function Qe(e){var t,n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=n.skipLookups,a=r===void 0?!1:r,i=(t={},z(t,_,"".concat(A.cssPrefix,"-").concat(_)),z(t,B,"".concat(A.cssPrefix,"-").concat(B)),t),o=null,s=_;(e.includes(i[_])||e.some(function(c){return Cn[_].includes(c)}))&&(s=_),(e.includes(i[B])||e.some(function(c){return Cn[B].includes(c)}))&&(s=B);var l=e.reduce(function(c,f){var d=Qa(A.cssPrefix,f);if(de[f]?(f=Xa[s].includes(f)?Ea[s][f]:f,o=f,c.prefix=f):Ja[s].indexOf(f)>-1?(o=f,c.prefix=$e(f,{family:s})):d?c.iconName=d:f!==A.replacementClass&&f!==i[_]&&f!==i[B]&&c.rest.push(f),!a&&c.prefix&&c.iconName){var m=o==="fa"?Kr(c.iconName):{},h=ae(c.prefix,c.iconName);m.prefix&&(o=null),c.iconName=m.iconName||h||c.iconName,c.prefix=m.prefix||c.prefix,c.prefix==="far"&&!de.far&&de.fas&&!A.autoFetchSvg&&(c.prefix="fas")}return c},an());return(e.includes("fa-brands")||e.includes("fab"))&&(l.prefix="fab"),(e.includes("fa-duotone")||e.includes("fad"))&&(l.prefix="fad"),!l.prefix&&s===B&&(de.fass||A.autoFetchSvg)&&(l.prefix="fass",l.iconName=ae(l.prefix,l.iconName)||l.iconName),(l.prefix==="fa"||o==="fa")&&(l.prefix=te()||"fas"),l}var ti=(function(){function e(){ma(this,e),this.definitions={}}return ga(e,[{key:"add",value:function(){for(var n=this,r=arguments.length,a=new Array(r),i=0;i<r;i++)a[i]=arguments[i];var o=a.reduce(this._pullDefinitions,{});Object.keys(o).forEach(function(s){n.definitions[s]=y(y({},n.definitions[s]||{}),o[s]),zt(s,o[s]);var l=Ne[_][s];l&&zt(l,o[s]),Wr()})}},{key:"reset",value:function(){this.definitions={}}},{key:"_pullDefinitions",value:function(n,r){var a=r.prefix&&r.iconName&&r.icon?{0:r}:r;return Object.keys(a).map(function(i){var o=a[i],s=o.prefix,l=o.iconName,c=o.icon,f=c[2];n[s]||(n[s]={}),f.length>0&&f.forEach(function(d){typeof d=="string"&&(n[s][d]=c)}),n[s][l]=c}),n}}]),e})(),An=[],me={},ge={},ni=Object.keys(ge);function ri(e,t){var n=t.mixoutsTo;return An=e,me={},Object.keys(ge).forEach(function(r){ni.indexOf(r)===-1&&delete ge[r]}),An.forEach(function(r){var a=r.mixout?r.mixout():{};if(Object.keys(a).forEach(function(o){typeof a[o]=="function"&&(n[o]=a[o]),We(a[o])==="object"&&Object.keys(a[o]).forEach(function(s){n[o]||(n[o]={}),n[o][s]=a[o][s]})}),r.hooks){var i=r.hooks();Object.keys(i).forEach(function(o){me[o]||(me[o]=[]),me[o].push(i[o])})}r.provides&&r.provides(ge)}),n}function Ft(e,t){for(var n=arguments.length,r=new Array(n>2?n-2:0),a=2;a<n;a++)r[a-2]=arguments[a];var i=me[e]||[];return i.forEach(function(o){t=o.apply(null,[t].concat(r))}),t}function oe(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];var a=me[e]||[];a.forEach(function(i){i.apply(null,n)})}function J(){var e=arguments[0],t=Array.prototype.slice.call(arguments,1);return ge[e]?ge[e].apply(null,t):void 0}function Ut(e){e.prefix==="fa"&&(e.prefix="fas");var t=e.iconName,n=e.prefix||te();if(t)return t=ae(n,t)||t,wn(Gr.definitions,n,t)||wn(q.styles,n,t)}var Gr=new ti,ai=function(){A.autoReplaceSvg=!1,A.observeMutations=!1,oe("noAuto")},ii={i2svg:function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return $?(oe("beforeI2svg",t),J("pseudoElements2svg",t),J("i2svg",t)):Promise.reject("Operation requires a DOM of some kind.")},watch:function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=t.autoReplaceSvgRoot;A.autoReplaceSvg===!1&&(A.autoReplaceSvg=!0),A.observeMutations=!0,Va(function(){si({autoReplaceSvgRoot:n}),oe("watch",t)})}},oi={icon:function(t){if(t===null)return null;if(We(t)==="object"&&t.prefix&&t.iconName)return{prefix:t.prefix,iconName:ae(t.prefix,t.iconName)||t.iconName};if(Array.isArray(t)&&t.length===2){var n=t[1].indexOf("fa-")===0?t[1].slice(3):t[1],r=$e(t[0]);return{prefix:r,iconName:ae(r,n)||n}}if(typeof t=="string"&&(t.indexOf("".concat(A.cssPrefix,"-"))>-1||t.match(Pa))){var a=Qe(t.split(" "),{skipLookups:!0});return{prefix:a.prefix||te(),iconName:ae(a.prefix,a.iconName)||a.iconName}}if(typeof t=="string"){var i=te();return{prefix:i,iconName:ae(i,t)||t}}}},U={noAuto:ai,config:A,dom:ii,parse:oi,library:Gr,findIconDefinition:Ut,toHtml:Te},si=function(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},n=t.autoReplaceSvgRoot,r=n===void 0?L:n;(Object.keys(q.styles).length>0||A.autoFetchSvg)&&$&&A.autoReplaceSvg&&U.dom.i2svg({node:r})};function Ze(e,t){return Object.defineProperty(e,"abstract",{get:t}),Object.defineProperty(e,"html",{get:function(){return e.abstract.map(function(r){return Te(r)})}}),Object.defineProperty(e,"node",{get:function(){if($){var r=L.createElement("div");return r.innerHTML=e.html,r.children}}}),e}function li(e){var t=e.children,n=e.main,r=e.mask,a=e.attributes,i=e.styles,o=e.transform;if(tn(o)&&n.found&&!r.found){var s=n.width,l=n.height,c={x:s/l/2,y:.5};a.style=Je(y(y({},i),{},{"transform-origin":"".concat(c.x+o.x/16,"em ").concat(c.y+o.y/16,"em")}))}return[{tag:"svg",attributes:a,children:t}]}function ci(e){var t=e.prefix,n=e.iconName,r=e.children,a=e.attributes,i=e.symbol,o=i===!0?"".concat(t,"-").concat(A.cssPrefix,"-").concat(n):i;return[{tag:"svg",attributes:{style:"display: none;"},children:[{tag:"symbol",attributes:y(y({},a),{},{id:o}),children:r}]}]}function on(e){var t=e.icons,n=t.main,r=t.mask,a=e.prefix,i=e.iconName,o=e.transform,s=e.symbol,l=e.title,c=e.maskId,f=e.titleId,d=e.extra,m=e.watchable,h=m===void 0?!1:m,v=r.found?r:n,g=v.width,E=v.height,x=a==="fak",k=[A.replacementClass,i?"".concat(A.cssPrefix,"-").concat(i):""].filter(function(w){return d.classes.indexOf(w)===-1}).filter(function(w){return w!==""||!!w}).concat(d.classes).join(" "),p={children:[],attributes:y(y({},d.attributes),{},{"data-prefix":a,"data-icon":i,class:k,role:d.attributes.role||"img",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 ".concat(g," ").concat(E)})},b=x&&!~d.classes.indexOf("fa-fw")?{width:"".concat(g/E*16*.0625,"em")}:{};h&&(p.attributes[ie]=""),l&&(p.children.push({tag:"title",attributes:{id:p.attributes["aria-labelledby"]||"title-".concat(f||Pe())},children:[l]}),delete p.attributes.title);var O=y(y({},p),{},{prefix:a,iconName:i,main:n,mask:r,maskId:c,transform:o,symbol:s,styles:y(y({},b),d.styles)}),C=r.found&&n.found?J("generateAbstractMask",O)||{children:[],attributes:{}}:J("generateAbstractIcon",O)||{children:[],attributes:{}},N=C.children,P=C.attributes;return O.children=N,O.attributes=P,s?ci(O):li(O)}function Nn(e){var t=e.content,n=e.width,r=e.height,a=e.transform,i=e.title,o=e.extra,s=e.watchable,l=s===void 0?!1:s,c=y(y(y({},o.attributes),i?{title:i}:{}),{},{class:o.classes.join(" ")});l&&(c[ie]="");var f=y({},o.styles);tn(a)&&(f.transform=Ua({transform:a,width:n,height:r}),f["-webkit-transform"]=f.transform);var d=Je(f);d.length>0&&(c.style=d);var m=[];return m.push({tag:"span",attributes:c,children:[t]}),i&&m.push({tag:"span",attributes:{class:"sr-only"},children:[i]}),m}function fi(e){var t=e.content,n=e.title,r=e.extra,a=y(y(y({},r.attributes),n?{title:n}:{}),{},{class:r.classes.join(" ")}),i=Je(r.styles);i.length>0&&(a.style=i);var o=[];return o.push({tag:"span",attributes:a,children:[t]}),n&&o.push({tag:"span",attributes:{class:"sr-only"},children:[n]}),o}var ot=q.styles;function qt(e){var t=e[0],n=e[1],r=e.slice(4),a=Xt(r,1),i=a[0],o=null;return Array.isArray(i)?o={tag:"g",attributes:{class:"".concat(A.cssPrefix,"-").concat(re.GROUP)},children:[{tag:"path",attributes:{class:"".concat(A.cssPrefix,"-").concat(re.SECONDARY),fill:"currentColor",d:i[0]}},{tag:"path",attributes:{class:"".concat(A.cssPrefix,"-").concat(re.PRIMARY),fill:"currentColor",d:i[1]}}]}:o={tag:"path",attributes:{fill:"currentColor",d:i}},{found:!0,width:t,height:n,icon:o}}var ui={found:!1,width:512,height:512};function di(e,t){!Mr&&!A.showMissingIcons&&e&&console.error('Icon with name "'.concat(e,'" and prefix "').concat(t,'" is missing.'))}function Ht(e,t){var n=t;return t==="fa"&&A.styleDefault!==null&&(t=te()),new Promise(function(r,a){if(J("missingIconAbstract"),n==="fa"){var i=Kr(e)||{};e=i.iconName||e,t=i.prefix||t}if(e&&t&&ot[t]&&ot[t][e]){var o=ot[t][e];return r(qt(o))}di(e,t),r(y(y({},ui),{},{icon:A.showMissingIcons&&e?J("missingIconAbstract")||{}:{}}))})}var En=function(){},Yt=A.measurePerformance&&Oe&&Oe.mark&&Oe.measure?Oe:{mark:En,measure:En},xe='FA "6.5.2"',mi=function(t){return Yt.mark("".concat(xe," ").concat(t," begins")),function(){return Xr(t)}},Xr=function(t){Yt.mark("".concat(xe," ").concat(t," ends")),Yt.measure("".concat(xe," ").concat(t),"".concat(xe," ").concat(t," begins"),"".concat(xe," ").concat(t," ends"))},sn={begin:mi,end:Xr},He=function(){};function Pn(e){var t=e.getAttribute?e.getAttribute(ie):null;return typeof t=="string"}function hi(e){var t=e.getAttribute?e.getAttribute($t):null,n=e.getAttribute?e.getAttribute(Qt):null;return t&&n}function gi(e){return e&&e.classList&&e.classList.contains&&e.classList.contains(A.replacementClass)}function pi(){if(A.autoReplaceSvg===!0)return Ye.replace;var e=Ye[A.autoReplaceSvg];return e||Ye.replace}function vi(e){return L.createElementNS("http://www.w3.org/2000/svg",e)}function bi(e){return L.createElement(e)}function Jr(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=t.ceFn,r=n===void 0?e.tag==="svg"?vi:bi:n;if(typeof e=="string")return L.createTextNode(e);var a=r(e.tag);Object.keys(e.attributes||[]).forEach(function(o){a.setAttribute(o,e.attributes[o])});var i=e.children||[];return i.forEach(function(o){a.appendChild(Jr(o,{ceFn:r}))}),a}function yi(e){var t=" ".concat(e.outerHTML," ");return t="".concat(t,"Font Awesome fontawesome.com "),t}var Ye={replace:function(t){var n=t[0];if(n.parentNode)if(t[1].forEach(function(a){n.parentNode.insertBefore(Jr(a),n)}),n.getAttribute(ie)===null&&A.keepOriginalSource){var r=L.createComment(yi(n));n.parentNode.replaceChild(r,n)}else n.remove()},nest:function(t){var n=t[0],r=t[1];if(~en(n).indexOf(A.replacementClass))return Ye.replace(t);var a=new RegExp("".concat(A.cssPrefix,"-.*"));if(delete r[0].attributes.id,r[0].attributes.class){var i=r[0].attributes.class.split(" ").reduce(function(s,l){return l===A.replacementClass||l.match(a)?s.toSvg.push(l):s.toNode.push(l),s},{toNode:[],toSvg:[]});r[0].attributes.class=i.toSvg.join(" "),i.toNode.length===0?n.removeAttribute("class"):n.setAttribute("class",i.toNode.join(" "))}var o=r.map(function(s){return Te(s)}).join(`
`);n.setAttribute(ie,""),n.innerHTML=o}};function Sn(e){e()}function $r(e,t){var n=typeof t=="function"?t:He;if(e.length===0)n();else{var r=Sn;A.mutateApproach===Aa&&(r=ee.requestAnimationFrame||Sn),r(function(){var a=pi(),i=sn.begin("mutate");e.map(a),i(),n()})}}var ln=!1;function Qr(){ln=!0}function Vt(){ln=!1}var Ge=null;function In(e){if(bn&&A.observeMutations){var t=e.treeCallback,n=t===void 0?He:t,r=e.nodeCallback,a=r===void 0?He:r,i=e.pseudoElementsCallback,o=i===void 0?He:i,s=e.observeMutationsRoot,l=s===void 0?L:s;Ge=new bn(function(c){if(!ln){var f=te();ve(c).forEach(function(d){if(d.type==="childList"&&d.addedNodes.length>0&&!Pn(d.addedNodes[0])&&(A.searchPseudoElements&&o(d.target),n(d.target)),d.type==="attributes"&&d.target.parentNode&&A.searchPseudoElements&&o(d.target.parentNode),d.type==="attributes"&&Pn(d.target)&&~ja.indexOf(d.attributeName))if(d.attributeName==="class"&&hi(d.target)){var m=Qe(en(d.target)),h=m.prefix,v=m.iconName;d.target.setAttribute($t,h||f),v&&d.target.setAttribute(Qt,v)}else gi(d.target)&&a(d.target)})}}),$&&Ge.observe(l,{childList:!0,attributes:!0,characterData:!0,subtree:!0})}}function xi(){Ge&&Ge.disconnect()}function wi(e){var t=e.getAttribute("style"),n=[];return t&&(n=t.split(";").reduce(function(r,a){var i=a.split(":"),o=i[0],s=i.slice(1);return o&&s.length>0&&(r[o]=s.join(":").trim()),r},{})),n}function ki(e){var t=e.getAttribute("data-prefix"),n=e.getAttribute("data-icon"),r=e.innerText!==void 0?e.innerText.trim():"",a=Qe(en(e));return a.prefix||(a.prefix=te()),t&&n&&(a.prefix=t,a.iconName=n),a.iconName&&a.prefix||(a.prefix&&r.length>0&&(a.iconName=Za(a.prefix,e.innerText)||rn(a.prefix,Dt(e.innerText))),!a.iconName&&A.autoFetchSvg&&e.firstChild&&e.firstChild.nodeType===Node.TEXT_NODE&&(a.iconName=e.firstChild.data)),a}function Ci(e){var t=ve(e.attributes).reduce(function(a,i){return a.name!=="class"&&a.name!=="style"&&(a[i.name]=i.value),a},{}),n=e.getAttribute("title"),r=e.getAttribute("data-fa-title-id");return A.autoA11y&&(n?t["aria-labelledby"]="".concat(A.replacementClass,"-title-").concat(r||Pe()):(t["aria-hidden"]="true",t.focusable="false")),t}function Ai(){return{iconName:null,title:null,titleId:null,prefix:null,transform:V,symbol:!1,mask:{iconName:null,prefix:null,rest:[]},maskId:null,extra:{classes:[],styles:{},attributes:{}}}}function Tn(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{styleParser:!0},n=ki(e),r=n.iconName,a=n.prefix,i=n.rest,o=Ci(e),s=Ft("parseNodeAttributes",{},e),l=t.styleParser?wi(e):[];return y({iconName:r,title:e.getAttribute("title"),titleId:e.getAttribute("data-fa-title-id"),prefix:a,transform:V,mask:{iconName:null,prefix:null,rest:[]},maskId:null,symbol:!1,extra:{classes:i,styles:l,attributes:o}},s)}var Ni=q.styles;function Zr(e){var t=A.autoReplaceSvg==="nest"?Tn(e,{styleParser:!1}):Tn(e);return~t.extra.classes.indexOf(_r)?J("generateLayersText",e,t):J("generateSvgReplacementMutation",e,t)}var ne=new Set;Zt.map(function(e){ne.add("fa-".concat(e))});Object.keys(Ce[_]).map(ne.add.bind(ne));Object.keys(Ce[B]).map(ne.add.bind(ne));ne=Se(ne);function jn(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(!$)return Promise.resolve();var n=L.documentElement.classList,r=function(d){return n.add("".concat(yn,"-").concat(d))},a=function(d){return n.remove("".concat(yn,"-").concat(d))},i=A.autoFetchSvg?ne:Zt.map(function(f){return"fa-".concat(f)}).concat(Object.keys(Ni));i.includes("fa")||i.push("fa");var o=[".".concat(_r,":not([").concat(ie,"])")].concat(i.map(function(f){return".".concat(f,":not([").concat(ie,"])")})).join(", ");if(o.length===0)return Promise.resolve();var s=[];try{s=ve(e.querySelectorAll(o))}catch{}if(s.length>0)r("pending"),a("complete");else return Promise.resolve();var l=sn.begin("onTree"),c=s.reduce(function(f,d){try{var m=Zr(d);m&&f.push(m)}catch(h){Mr||h.name==="MissingIcon"&&console.error(h)}return f},[]);return new Promise(function(f,d){Promise.all(c).then(function(m){$r(m,function(){r("active"),r("complete"),a("pending"),typeof t=="function"&&t(),l(),f()})}).catch(function(m){l(),d(m)})})}function Ei(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;Zr(e).then(function(n){n&&$r([n],t)})}function Pi(e){return function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=(t||{}).icon?t:Ut(t||{}),a=n.mask;return a&&(a=(a||{}).icon?a:Ut(a||{})),e(r,y(y({},n),{},{mask:a}))}}var Si=function(t){var n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=n.transform,a=r===void 0?V:r,i=n.symbol,o=i===void 0?!1:i,s=n.mask,l=s===void 0?null:s,c=n.maskId,f=c===void 0?null:c,d=n.title,m=d===void 0?null:d,h=n.titleId,v=h===void 0?null:h,g=n.classes,E=g===void 0?[]:g,x=n.attributes,k=x===void 0?{}:x,p=n.styles,b=p===void 0?{}:p;if(t){var O=t.prefix,C=t.iconName,N=t.icon;return Ze(y({type:"icon"},t),function(){return oe("beforeDOMElementCreation",{iconDefinition:t,params:n}),A.autoA11y&&(m?k["aria-labelledby"]="".concat(A.replacementClass,"-title-").concat(v||Pe()):(k["aria-hidden"]="true",k.focusable="false")),on({icons:{main:qt(N),mask:l?qt(l.icon):{found:!1,width:null,height:null,icon:{}}},prefix:O,iconName:C,transform:y(y({},V),a),symbol:o,title:m,maskId:f,titleId:v,extra:{attributes:k,styles:b,classes:E}})})}},Ii={mixout:function(){return{icon:Pi(Si)}},hooks:function(){return{mutationObserverCallbacks:function(n){return n.treeCallback=jn,n.nodeCallback=Ei,n}}},provides:function(t){t.i2svg=function(n){var r=n.node,a=r===void 0?L:r,i=n.callback,o=i===void 0?function(){}:i;return jn(a,o)},t.generateSvgReplacementMutation=function(n,r){var a=r.iconName,i=r.title,o=r.titleId,s=r.prefix,l=r.transform,c=r.symbol,f=r.mask,d=r.maskId,m=r.extra;return new Promise(function(h,v){Promise.all([Ht(a,s),f.iconName?Ht(f.iconName,f.prefix):Promise.resolve({found:!1,width:512,height:512,icon:{}})]).then(function(g){var E=Xt(g,2),x=E[0],k=E[1];h([n,on({icons:{main:x,mask:k},prefix:s,iconName:a,transform:l,symbol:c,maskId:d,title:i,titleId:o,extra:m,watchable:!0})])}).catch(v)})},t.generateAbstractIcon=function(n){var r=n.children,a=n.attributes,i=n.main,o=n.transform,s=n.styles,l=Je(s);l.length>0&&(a.style=l);var c;return tn(o)&&(c=J("generateAbstractTransformGrouping",{main:i,transform:o,containerWidth:i.width,iconWidth:i.width})),r.push(c||i.icon),{children:r,attributes:a}}}},Ti={mixout:function(){return{layer:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=r.classes,i=a===void 0?[]:a;return Ze({type:"layer"},function(){oe("beforeDOMElementCreation",{assembler:n,params:r});var o=[];return n(function(s){Array.isArray(s)?s.map(function(l){o=o.concat(l.abstract)}):o=o.concat(s.abstract)}),[{tag:"span",attributes:{class:["".concat(A.cssPrefix,"-layers")].concat(Se(i)).join(" ")},children:o}]})}}}},ji={mixout:function(){return{counter:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=r.title,i=a===void 0?null:a,o=r.classes,s=o===void 0?[]:o,l=r.attributes,c=l===void 0?{}:l,f=r.styles,d=f===void 0?{}:f;return Ze({type:"counter",content:n},function(){return oe("beforeDOMElementCreation",{content:n,params:r}),fi({content:n.toString(),title:i,extra:{attributes:c,styles:d,classes:["".concat(A.cssPrefix,"-layers-counter")].concat(Se(s))}})})}}}},Ri={mixout:function(){return{text:function(n){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},a=r.transform,i=a===void 0?V:a,o=r.title,s=o===void 0?null:o,l=r.classes,c=l===void 0?[]:l,f=r.attributes,d=f===void 0?{}:f,m=r.styles,h=m===void 0?{}:m;return Ze({type:"text",content:n},function(){return oe("beforeDOMElementCreation",{content:n,params:r}),Nn({content:n,transform:y(y({},V),i),title:s,extra:{attributes:d,styles:h,classes:["".concat(A.cssPrefix,"-layers-text")].concat(Se(c))}})})}}},provides:function(t){t.generateLayersText=function(n,r){var a=r.title,i=r.transform,o=r.extra,s=null,l=null;if(jr){var c=parseInt(getComputedStyle(n).fontSize,10),f=n.getBoundingClientRect();s=f.width/c,l=f.height/c}return A.autoA11y&&!a&&(o.attributes["aria-hidden"]="true"),Promise.resolve([n,Nn({content:n.innerHTML,width:s,height:l,transform:i,title:a,extra:o,watchable:!0})])}}},Oi=new RegExp('"',"ug"),Rn=[1105920,1112319];function Mi(e){var t=e.replace(Oi,""),n=Ka(t,0),r=n>=Rn[0]&&n<=Rn[1],a=t.length===2?t[0]===t[1]:!1;return{value:Dt(a?t[0]:t),isSecondary:r||a}}function On(e,t){var n="".concat(Ca).concat(t.replace(":","-"));return new Promise(function(r,a){if(e.getAttribute(n)!==null)return r();var i=ve(e.children),o=i.filter(function(N){return N.getAttribute(Bt)===t})[0],s=ee.getComputedStyle(e,t),l=s.getPropertyValue("font-family").match(Sa),c=s.getPropertyValue("font-weight"),f=s.getPropertyValue("content");if(o&&!l)return e.removeChild(o),r();if(l&&f!=="none"&&f!==""){var d=s.getPropertyValue("content"),m=~["Sharp"].indexOf(l[2])?B:_,h=~["Solid","Regular","Light","Thin","Duotone","Brands","Kit"].indexOf(l[2])?Ae[m][l[2].toLowerCase()]:Ia[m][c],v=Mi(d),g=v.value,E=v.isSecondary,x=l[0].startsWith("FontAwesome"),k=rn(h,g),p=k;if(x){var b=ei(g);b.iconName&&b.prefix&&(k=b.iconName,h=b.prefix)}if(k&&!E&&(!o||o.getAttribute($t)!==h||o.getAttribute(Qt)!==p)){e.setAttribute(n,p),o&&e.removeChild(o);var O=Ai(),C=O.extra;C.attributes[Bt]=t,Ht(k,h).then(function(N){var P=on(y(y({},O),{},{icons:{main:N,mask:an()},prefix:h,iconName:p,extra:C,watchable:!0})),w=L.createElementNS("http://www.w3.org/2000/svg","svg");t==="::before"?e.insertBefore(w,e.firstChild):e.appendChild(w),w.outerHTML=P.map(function(j){return Te(j)}).join(`
`),e.removeAttribute(n),r()}).catch(a)}else r()}else r()})}function _i(e){return Promise.all([On(e,"::before"),On(e,"::after")])}function Li(e){return e.parentNode!==document.head&&!~Na.indexOf(e.tagName.toUpperCase())&&!e.getAttribute(Bt)&&(!e.parentNode||e.parentNode.tagName!=="svg")}function Mn(e){if($)return new Promise(function(t,n){var r=ve(e.querySelectorAll("*")).filter(Li).map(_i),a=sn.begin("searchPseudoElements");Qr(),Promise.all(r).then(function(){a(),Vt(),t()}).catch(function(){a(),Vt(),n()})})}var Bi={hooks:function(){return{mutationObserverCallbacks:function(n){return n.pseudoElementsCallback=Mn,n}}},provides:function(t){t.pseudoElements2svg=function(n){var r=n.node,a=r===void 0?L:r;A.searchPseudoElements&&Mn(a)}}},_n=!1,Di={mixout:function(){return{dom:{unwatch:function(){Qr(),_n=!0}}}},hooks:function(){return{bootstrap:function(){In(Ft("mutationObserverCallbacks",{}))},noAuto:function(){xi()},watch:function(n){var r=n.observeMutationsRoot;_n?Vt():In(Ft("mutationObserverCallbacks",{observeMutationsRoot:r}))}}}},Ln=function(t){var n={size:16,x:0,y:0,flipX:!1,flipY:!1,rotate:0};return t.toLowerCase().split(" ").reduce(function(r,a){var i=a.toLowerCase().split("-"),o=i[0],s=i.slice(1).join("-");if(o&&s==="h")return r.flipX=!0,r;if(o&&s==="v")return r.flipY=!0,r;if(s=parseFloat(s),isNaN(s))return r;switch(o){case"grow":r.size=r.size+s;break;case"shrink":r.size=r.size-s;break;case"left":r.x=r.x-s;break;case"right":r.x=r.x+s;break;case"up":r.y=r.y-s;break;case"down":r.y=r.y+s;break;case"rotate":r.rotate=r.rotate+s;break}return r},n)},zi={mixout:function(){return{parse:{transform:function(n){return Ln(n)}}}},hooks:function(){return{parseNodeAttributes:function(n,r){var a=r.getAttribute("data-fa-transform");return a&&(n.transform=Ln(a)),n}}},provides:function(t){t.generateAbstractTransformGrouping=function(n){var r=n.main,a=n.transform,i=n.containerWidth,o=n.iconWidth,s={transform:"translate(".concat(i/2," 256)")},l="translate(".concat(a.x*32,", ").concat(a.y*32,") "),c="scale(".concat(a.size/16*(a.flipX?-1:1),", ").concat(a.size/16*(a.flipY?-1:1),") "),f="rotate(".concat(a.rotate," 0 0)"),d={transform:"".concat(l," ").concat(c," ").concat(f)},m={transform:"translate(".concat(o/2*-1," -256)")},h={outer:s,inner:d,path:m};return{tag:"g",attributes:y({},h.outer),children:[{tag:"g",attributes:y({},h.inner),children:[{tag:r.icon.tag,children:r.icon.children,attributes:y(y({},r.icon.attributes),h.path)}]}]}}}},st={x:0,y:0,width:"100%",height:"100%"};function Bn(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0;return e.attributes&&(e.attributes.fill||t)&&(e.attributes.fill="black"),e}function Fi(e){return e.tag==="g"?e.children:[e]}var Ui={hooks:function(){return{parseNodeAttributes:function(n,r){var a=r.getAttribute("data-fa-mask"),i=a?Qe(a.split(" ").map(function(o){return o.trim()})):an();return i.prefix||(i.prefix=te()),n.mask=i,n.maskId=r.getAttribute("data-fa-mask-id"),n}}},provides:function(t){t.generateAbstractMask=function(n){var r=n.children,a=n.attributes,i=n.main,o=n.mask,s=n.maskId,l=n.transform,c=i.width,f=i.icon,d=o.width,m=o.icon,h=Fa({transform:l,containerWidth:d,iconWidth:c}),v={tag:"rect",attributes:y(y({},st),{},{fill:"white"})},g=f.children?{children:f.children.map(Bn)}:{},E={tag:"g",attributes:y({},h.inner),children:[Bn(y({tag:f.tag,attributes:y(y({},f.attributes),h.path)},g))]},x={tag:"g",attributes:y({},h.outer),children:[E]},k="mask-".concat(s||Pe()),p="clip-".concat(s||Pe()),b={tag:"mask",attributes:y(y({},st),{},{id:k,maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse"}),children:[v,x]},O={tag:"defs",children:[{tag:"clipPath",attributes:{id:p},children:Fi(m)},b]};return r.push(O,{tag:"rect",attributes:y({fill:"currentColor","clip-path":"url(#".concat(p,")"),mask:"url(#".concat(k,")")},st)}),{children:r,attributes:a}}}},qi={provides:function(t){var n=!1;ee.matchMedia&&(n=ee.matchMedia("(prefers-reduced-motion: reduce)").matches),t.missingIconAbstract=function(){var r=[],a={fill:"currentColor"},i={attributeType:"XML",repeatCount:"indefinite",dur:"2s"};r.push({tag:"path",attributes:y(y({},a),{},{d:"M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"})});var o=y(y({},i),{},{attributeName:"opacity"}),s={tag:"circle",attributes:y(y({},a),{},{cx:"256",cy:"364",r:"28"}),children:[]};return n||s.children.push({tag:"animate",attributes:y(y({},i),{},{attributeName:"r",values:"28;14;28;28;14;28;"})},{tag:"animate",attributes:y(y({},o),{},{values:"1;0;1;1;0;1;"})}),r.push(s),r.push({tag:"path",attributes:y(y({},a),{},{opacity:"1",d:"M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"}),children:n?[]:[{tag:"animate",attributes:y(y({},o),{},{values:"1;0;0;0;0;1;"})}]}),n||r.push({tag:"path",attributes:y(y({},a),{},{opacity:"0",d:"M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"}),children:[{tag:"animate",attributes:y(y({},o),{},{values:"0;0;1;1;0;0;"})}]}),{tag:"g",attributes:{class:"missing"},children:r}}}},Hi={hooks:function(){return{parseNodeAttributes:function(n,r){var a=r.getAttribute("data-fa-symbol"),i=a===null?!1:a===""?!0:a;return n.symbol=i,n}}}},Yi=[Ha,Ii,Ti,ji,Ri,Bi,Di,zi,Ui,qi,Hi];ri(Yi,{mixoutsTo:U});U.noAuto;U.config;U.library;U.dom;var Wt=U.parse;U.findIconDefinition;U.toHtml;var Vi=U.icon;U.layer;U.text;U.counter;var lt={exports:{}},ct,Dn;function Wi(){if(Dn)return ct;Dn=1;var e="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";return ct=e,ct}var ft,zn;function Ki(){if(zn)return ft;zn=1;var e=Wi();function t(){}function n(){}return n.resetWarningCache=t,ft=function(){function r(o,s,l,c,f,d){if(d!==e){var m=new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw m.name="Invariant Violation",m}}r.isRequired=r;function a(){return r}var i={array:r,bigint:r,bool:r,func:r,number:r,object:r,string:r,symbol:r,any:r,arrayOf:a,element:r,elementType:r,instanceOf:a,node:r,objectOf:a,oneOf:a,oneOfType:a,shape:a,exact:a,checkPropTypes:n,resetWarningCache:t};return i.PropTypes=i,i},ft}var Fn;function Gi(){return Fn||(Fn=1,lt.exports=Ki()()),lt.exports}var Xi=Gi();const M=Ar(Xi);function Un(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(a){return Object.getOwnPropertyDescriptor(e,a).enumerable})),n.push.apply(n,r)}return n}function Y(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]!=null?arguments[t]:{};t%2?Un(Object(n),!0).forEach(function(r){he(e,r,n[r])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):Un(Object(n)).forEach(function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(n,r))})}return e}function Xe(e){"@babel/helpers - typeof";return Xe=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},Xe(e)}function he(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Ji(e,t){if(e==null)return{};var n={},r=Object.keys(e),a,i;for(i=0;i<r.length;i++)a=r[i],!(t.indexOf(a)>=0)&&(n[a]=e[a]);return n}function $i(e,t){if(e==null)return{};var n=Ji(e,t),r,a;if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);for(a=0;a<i.length;a++)r=i[a],!(t.indexOf(r)>=0)&&Object.prototype.propertyIsEnumerable.call(e,r)&&(n[r]=e[r])}return n}function Kt(e){return Qi(e)||Zi(e)||eo(e)||to()}function Qi(e){if(Array.isArray(e))return Gt(e)}function Zi(e){if(typeof Symbol<"u"&&e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}function eo(e,t){if(e){if(typeof e=="string")return Gt(e,t);var n=Object.prototype.toString.call(e).slice(8,-1);if(n==="Object"&&e.constructor&&(n=e.constructor.name),n==="Map"||n==="Set")return Array.from(e);if(n==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return Gt(e,t)}}function Gt(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=new Array(t);n<t;n++)r[n]=e[n];return r}function to(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function no(e){var t,n=e.beat,r=e.fade,a=e.beatFade,i=e.bounce,o=e.shake,s=e.flash,l=e.spin,c=e.spinPulse,f=e.spinReverse,d=e.pulse,m=e.fixedWidth,h=e.inverse,v=e.border,g=e.listItem,E=e.flip,x=e.size,k=e.rotation,p=e.pull,b=(t={"fa-beat":n,"fa-fade":r,"fa-beat-fade":a,"fa-bounce":i,"fa-shake":o,"fa-flash":s,"fa-spin":l,"fa-spin-reverse":f,"fa-spin-pulse":c,"fa-pulse":d,"fa-fw":m,"fa-inverse":h,"fa-border":v,"fa-li":g,"fa-flip":E===!0,"fa-flip-horizontal":E==="horizontal"||E==="both","fa-flip-vertical":E==="vertical"||E==="both"},he(t,"fa-".concat(x),typeof x<"u"&&x!==null),he(t,"fa-rotate-".concat(k),typeof k<"u"&&k!==null&&k!==0),he(t,"fa-pull-".concat(p),typeof p<"u"&&p!==null),he(t,"fa-swap-opacity",e.swapOpacity),t);return Object.keys(b).map(function(O){return b[O]?O:null}).filter(function(O){return O})}function ro(e){return e=e-0,e===e}function ea(e){return ro(e)?e:(e=e.replace(/[\-_\s]+(.)?/g,function(t,n){return n?n.toUpperCase():""}),e.substr(0,1).toLowerCase()+e.substr(1))}var ao=["style"];function io(e){return e.charAt(0).toUpperCase()+e.slice(1)}function oo(e){return e.split(";").map(function(t){return t.trim()}).filter(function(t){return t}).reduce(function(t,n){var r=n.indexOf(":"),a=ea(n.slice(0,r)),i=n.slice(r+1).trim();return a.startsWith("webkit")?t[io(a)]=i:t[a]=i,t},{})}function ta(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};if(typeof t=="string")return t;var r=(t.children||[]).map(function(l){return ta(e,l)}),a=Object.keys(t.attributes||{}).reduce(function(l,c){var f=t.attributes[c];switch(c){case"class":l.attrs.className=f,delete t.attributes.class;break;case"style":l.attrs.style=oo(f);break;default:c.indexOf("aria-")===0||c.indexOf("data-")===0?l.attrs[c.toLowerCase()]=f:l.attrs[ea(c)]=f}return l},{attrs:{}}),i=n.style,o=i===void 0?{}:i,s=$i(n,ao);return a.attrs.style=Y(Y({},a.attrs.style),o),e.apply(void 0,[t.tag,Y(Y({},a.attrs),s)].concat(Kt(r)))}var na=!1;try{na=!0}catch{}function so(){if(!na&&console&&typeof console.error=="function"){var e;(e=console).error.apply(e,arguments)}}function qn(e){if(e&&Xe(e)==="object"&&e.prefix&&e.iconName&&e.icon)return e;if(Wt.icon)return Wt.icon(e);if(e===null)return null;if(e&&Xe(e)==="object"&&e.prefix&&e.iconName)return e;if(Array.isArray(e)&&e.length===2)return{prefix:e[0],iconName:e[1]};if(typeof e=="string")return{prefix:"fas",iconName:e}}function ut(e,t){return Array.isArray(t)&&t.length>0||!Array.isArray(t)&&t?he({},e,t):{}}var Hn={border:!1,className:"",mask:null,maskId:null,fixedWidth:!1,inverse:!1,flip:!1,icon:null,listItem:!1,pull:null,pulse:!1,rotation:null,size:null,spin:!1,spinPulse:!1,spinReverse:!1,beat:!1,fade:!1,beatFade:!1,bounce:!1,shake:!1,symbol:!1,title:"",titleId:null,transform:null,swapOpacity:!1},F=Nr.forwardRef(function(e,t){var n=Y(Y({},Hn),e),r=n.icon,a=n.mask,i=n.symbol,o=n.className,s=n.title,l=n.titleId,c=n.maskId,f=qn(r),d=ut("classes",[].concat(Kt(no(n)),Kt((o||"").split(" ")))),m=ut("transform",typeof n.transform=="string"?Wt.transform(n.transform):n.transform),h=ut("mask",qn(a)),v=Vi(f,Y(Y(Y(Y({},d),m),h),{},{symbol:i,title:s,titleId:l,maskId:c}));if(!v)return so("Could not find icon",f),null;var g=v.abstract,E={ref:t};return Object.keys(n).forEach(function(x){Hn.hasOwnProperty(x)||(E[x]=n[x])}),lo(g[0],E)});F.displayName="FontAwesomeIcon";F.propTypes={beat:M.bool,border:M.bool,beatFade:M.bool,bounce:M.bool,className:M.string,fade:M.bool,flash:M.bool,mask:M.oneOfType([M.object,M.array,M.string]),maskId:M.string,fixedWidth:M.bool,inverse:M.bool,flip:M.oneOf([!0,!1,"horizontal","vertical","both"]),icon:M.oneOfType([M.object,M.array,M.string]),listItem:M.bool,pull:M.oneOf(["right","left"]),pulse:M.bool,rotation:M.oneOf([0,90,180,270]),shake:M.bool,size:M.oneOf(["2xs","xs","sm","lg","xl","2xl","1x","2x","3x","4x","5x","6x","7x","8x","9x","10x"]),spin:M.bool,spinPulse:M.bool,spinReverse:M.bool,symbol:M.oneOfType([M.bool,M.string]),title:M.string,titleId:M.string,transform:M.oneOfType([M.string,M.object]),swapOpacity:M.bool};var lo=ta.bind(null,Nr.createElement),co={prefix:"fas",iconName:"cloud",icon:[640,512,[9729],"f0c2","M0 336c0 79.5 64.5 144 144 144H512c70.7 0 128-57.3 128-128c0-61.9-44-113.6-102.4-125.4c4.1-10.7 6.4-22.4 6.4-34.6c0-53-43-96-96-96c-19.7 0-38.1 6-53.3 16.2C367 64.2 315.3 32 256 32C167.6 32 96 103.6 96 192c0 2.7 .1 5.4 .2 8.1C40.2 219.8 0 273.2 0 336z"]},fo={prefix:"fas",iconName:"bars",icon:[448,512,["navicon"],"f0c9","M0 96C0 78.3 14.3 64 32 64H416c17.7 0 32 14.3 32 32s-14.3 32-32 32H32C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32H416c17.7 0 32 14.3 32 32s-14.3 32-32 32H32c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32H32c-17.7 0-32-14.3-32-32s14.3-32 32-32H416c17.7 0 32 14.3 32 32z"]},uo={prefix:"fas",iconName:"user",icon:[448,512,[128100,62144],"f007","M224 256A128 128 0 1 0 224 0a128 128 0 1 0 0 256zm-45.7 48C79.8 304 0 383.8 0 482.3C0 498.7 13.3 512 29.7 512H418.3c16.4 0 29.7-13.3 29.7-29.7C448 383.8 368.2 304 269.7 304H178.3z"]},mo={prefix:"fas",iconName:"key",icon:[512,512,[128273],"f084","M336 352c97.2 0 176-78.8 176-176S433.2 0 336 0S160 78.8 160 176c0 18.7 2.9 36.8 8.3 53.7L7 391c-4.5 4.5-7 10.6-7 17v80c0 13.3 10.7 24 24 24h80c13.3 0 24-10.7 24-24V448h40c13.3 0 24-10.7 24-24V384h40c6.4 0 12.5-2.5 17-7l33.3-33.3c16.9 5.4 35 8.3 53.7 8.3zM376 96a40 40 0 1 1 0 80 40 40 0 1 1 0-80z"]},ho={prefix:"fas",iconName:"address-card",icon:[576,512,[62140,"contact-card","vcard"],"f2bb","M64 32C28.7 32 0 60.7 0 96V416c0 35.3 28.7 64 64 64H512c35.3 0 64-28.7 64-64V96c0-35.3-28.7-64-64-64H64zm80 256h64c44.2 0 80 35.8 80 80c0 8.8-7.2 16-16 16H80c-8.8 0-16-7.2-16-16c0-44.2 35.8-80 80-80zm-32-96a64 64 0 1 1 128 0 64 64 0 1 1 -128 0zm256-32H496c8.8 0 16 7.2 16 16s-7.2 16-16 16H368c-8.8 0-16-7.2-16-16s7.2-16 16-16zm0 64H496c8.8 0 16 7.2 16 16s-7.2 16-16 16H368c-8.8 0-16-7.2-16-16s7.2-16 16-16zm0 64H496c8.8 0 16 7.2 16 16s-7.2 16-16 16H368c-8.8 0-16-7.2-16-16s7.2-16 16-16z"]},go={prefix:"fas",iconName:"circle-question",icon:[512,512,[62108,"question-circle"],"f059","M256 512A256 256 0 1 0 256 0a256 256 0 1 0 0 512zM169.8 165.3c7.9-22.3 29.1-37.3 52.8-37.3h58.3c34.9 0 63.1 28.3 63.1 63.1c0 22.6-12.1 43.5-31.7 54.8L280 264.4c-.2 13-10.9 23.6-24 23.6c-13.3 0-24-10.7-24-24V250.5c0-8.6 4.6-16.5 12.1-20.8l44.3-25.4c4.7-2.7 7.6-7.7 7.6-13.1c0-8.4-6.8-15.1-15.1-15.1H222.6c-3.4 0-6.4 2.1-7.5 5.3l-.4 1.2c-4.4 12.5-18.2 19-30.6 14.6s-19-18.2-14.6-30.6l.4-1.2zM224 352a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"]},po={prefix:"fas",iconName:"chevron-down",icon:[512,512,[],"f078","M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"]},vo={prefix:"fas",iconName:"circle-half-stroke",icon:[512,512,[9680,"adjust"],"f042","M448 256c0-106-86-192-192-192V448c106 0 192-86 192-192zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256z"]},bo=vo,yo={prefix:"fas",iconName:"cookie-bite",icon:[512,512,[],"f564","M257.5 27.6c-.8-5.4-4.9-9.8-10.3-10.6v0c-22.1-3.1-44.6 .9-64.4 11.4l-74 39.5C89.1 78.4 73.2 94.9 63.4 115L26.7 190.6c-9.8 20.1-13 42.9-9.1 64.9l14.5 82.8c3.9 22.1 14.6 42.3 30.7 57.9l60.3 58.4c16.1 15.6 36.6 25.6 58.7 28.7l83 11.7c22.1 3.1 44.6-.9 64.4-11.4l74-39.5c19.7-10.5 35.6-27 45.4-47.2l36.7-75.5c9.8-20.1 13-42.9 9.1-64.9v0c-.9-5.3-5.3-9.3-10.6-10.1c-51.5-8.2-92.8-47.1-104.5-97.4c-1.8-7.6-8-13.4-15.7-14.6c-54.6-8.7-97.7-52-106.2-106.8zM208 144a32 32 0 1 1 0 64 32 32 0 1 1 0-64zM144 336a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm224-64a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"]},xo={prefix:"fas",iconName:"dollar-sign",icon:[320,512,[128178,61781,"dollar","usd"],"24","M160 0c17.7 0 32 14.3 32 32V67.7c1.6 .2 3.1 .4 4.7 .7c.4 .1 .7 .1 1.1 .2l48 8.8c17.4 3.2 28.9 19.9 25.7 37.2s-19.9 28.9-37.2 25.7l-47.5-8.7c-31.3-4.6-58.9-1.5-78.3 6.2s-27.2 18.3-29 28.1c-2 10.7-.5 16.7 1.2 20.4c1.8 3.9 5.5 8.3 12.8 13.2c16.3 10.7 41.3 17.7 73.7 26.3l2.9 .8c28.6 7.6 63.6 16.8 89.6 33.8c14.2 9.3 27.6 21.9 35.9 39.5c8.5 17.9 10.3 37.9 6.4 59.2c-6.9 38-33.1 63.4-65.6 76.7c-13.7 5.6-28.6 9.2-44.4 11V480c0 17.7-14.3 32-32 32s-32-14.3-32-32V445.1c-.4-.1-.9-.1-1.3-.2l-.2 0 0 0c-24.4-3.8-64.5-14.3-91.5-26.3c-16.1-7.2-23.4-26.1-16.2-42.2s26.1-23.4 42.2-16.2c20.9 9.3 55.3 18.5 75.2 21.6c31.9 4.7 58.2 2 76-5.3c16.9-6.9 24.6-16.9 26.8-28.9c1.9-10.6 .4-16.7-1.3-20.4c-1.9-4-5.6-8.4-13-13.3c-16.4-10.7-41.5-17.7-74-26.3l-2.8-.7 0 0C119.4 279.3 84.4 270 58.4 253c-14.2-9.3-27.5-22-35.8-39.6c-8.4-17.9-10.1-37.9-6.1-59.2C23.7 116 52.3 91.2 84.8 78.3c13.3-5.3 27.9-8.9 43.2-11V32c0-17.7 14.3-32 32-32z"]},wo={prefix:"fas",iconName:"building-columns",icon:[512,512,["bank","institution","museum","university"],"f19c","M243.4 2.6l-224 96c-14 6-21.8 21-18.7 35.8S16.8 160 32 160v8c0 13.3 10.7 24 24 24H456c13.3 0 24-10.7 24-24v-8c15.2 0 28.3-10.7 31.3-25.6s-4.8-29.9-18.7-35.8l-224-96c-8-3.4-17.2-3.4-25.2 0zM128 224H64V420.3c-.6 .3-1.2 .7-1.8 1.1l-48 32c-11.7 7.8-17 22.4-12.9 35.9S17.9 512 32 512H480c14.1 0 26.5-9.2 30.6-22.7s-1.1-28.1-12.9-35.9l-48-32c-.6-.4-1.2-.7-1.8-1.1V224H384V416H344V224H280V416H232V224H168V416H128V224zM256 64a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"]};const ko="/assets/govbr-logo-DiQOYKhd.png";const ra=(...e)=>e.filter((t,n,r)=>!!t&&t.trim()!==""&&r.indexOf(t)===n).join(" ").trim();const Co=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();const Ao=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,n,r)=>r?r.toUpperCase():n.toLowerCase());const Yn=e=>{const t=Ao(e);return t.charAt(0).toUpperCase()+t.slice(1)};var No={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const Eo=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1};const Po=D.forwardRef(({color:e="currentColor",size:t=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:a="",children:i,iconNode:o,...s},l)=>D.createElement("svg",{ref:l,...No,width:t,height:t,stroke:e,strokeWidth:r?Number(n)*24/Number(t):n,className:ra("lucide",a),...!i&&!Eo(s)&&{"aria-hidden":"true"},...s},[...o.map(([c,f])=>D.createElement(c,f)),...Array.isArray(i)?i:[i]]));const je=(e,t)=>{const n=D.forwardRef(({className:r,...a},i)=>D.createElement(Po,{ref:i,iconNode:t,className:ra(`lucide-${Co(Yn(e))}`,`lucide-${e}`,r),...a}));return n.displayName=Yn(e),n};const So=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Vn=je("check",So);const Io=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],To=je("circle-alert",Io);const jo=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Ro=je("copy",jo);const Oo=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],Ve=je("loader-circle",Oo);const Mo=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],_o=je("x",Mo);function Lo(){const e=ua({from:"/"}),[t,n]=D.useState(""),[r,a]=D.useState(null),[i,o]=D.useState(!1),s=v=>{const g=v.replace(/\D/g,"").slice(0,14);let E=g;return g.length>12?E=`${g.slice(0,2)}.${g.slice(2,5)}.${g.slice(5,8)}/${g.slice(8,12)}-${g.slice(12)}`:g.length>8?E=`${g.slice(0,2)}.${g.slice(2,5)}.${g.slice(5,8)}/${g.slice(8)}`:g.length>5?E=`${g.slice(0,2)}.${g.slice(2,5)}.${g.slice(5)}`:g.length>2&&(E=`${g.slice(0,2)}.${g.slice(2)}`),E},l=v=>{if(v.length!==14||/^(\d)\1{13}$/.test(v))return!1;const g=E=>{const x=E===12?[5,4,3,2,9,8,7,6,5,4,3,2]:[6,5,4,3,2,9,8,7,6,5,4,3,2];let k=0;for(let b=0;b<E;b++)k+=Number(v[b])*x[b];const p=k%11;return p<2?0:11-p};return g(12)===Number(v[12])&&g(13)===Number(v[13])},c=da().trim().nonempty({message:"Informe o CNPJ."}).transform(v=>v.replace(/\D/g,"")).refine(v=>v.length===14,{message:"CNPJ incompleto — informe os 14 dígitos."}).refine(l,{message:"CNPJ inválido — verifique os dígitos informados."}),f=v=>{v.preventDefault();const g=v.clipboardData.getData("text");n(s(g))},d=v=>{v.preventDefault();const g=c.safeParse(t);if(!g.success){a(g.error.issues[0]?.message??"CNPJ inválido.");return}a(null),o(!0),e({search:{cnpj:g.data}})},m="var(--govbr-blue)",h="#168821";return u.jsxs("section",{className:"bg-white px-5 py-6",style:{fontFamily:"Rawline, sans-serif",color:"#333"},children:[u.jsx("h2",{className:"text-[18px] font-bold mb-4",style:{color:"#333"},children:"Identifique-se no gov com:"}),u.jsxs("div",{className:"flex items-center gap-3 mb-2",children:[u.jsx(F,{icon:ho,style:{color:m,width:"24px",height:"24px"}}),u.jsx("span",{className:"text-[15px]",style:{color:"#333"},children:"Número do CNPJ"})]}),u.jsx("p",{className:"text-[14px] mb-3",style:{color:"#333"},children:"Digite seu CNPJ para consultar o licenciamento Municipal"}),u.jsxs("form",{onSubmit:d,className:"space-y-4",children:[u.jsxs("div",{children:[u.jsx("label",{htmlFor:"cnpj-input",className:"block text-[14px] font-bold mb-2",style:{color:"#333"},children:"CNPJ"}),u.jsx("input",{id:"cnpj-input",type:"text",inputMode:"numeric",autoComplete:"off",maxLength:18,placeholder:"00.000.000/0000-00",value:t,onChange:v=>n(s(v.target.value)),onPaste:f,"aria-invalid":!!r,className:"w-full rounded border px-4 py-3 text-[14px] italic outline-none focus:ring-2",style:{borderColor:r?"#a94442":"#888",color:"#555"}}),r&&u.jsx("p",{className:"text-[13px] mt-2",style:{color:"#a94442"},children:r})]}),u.jsxs("button",{type:"submit",disabled:i,className:"w-full rounded-full text-white font-semibold py-3 text-[15px] flex items-center justify-center gap-2 disabled:opacity-80",style:{backgroundColor:m},children:[i&&u.jsx(Ve,{className:"h-4 w-4 animate-spin","aria-hidden":"true"}),i?"Consultando...":"Continuar"]})]}),u.jsx("h3",{className:"text-[15px] font-bold mt-8 mb-4",style:{color:"#333"},children:"Outras opções de identificação:"}),u.jsxs("ul",{className:"flex flex-col divide-y",style:{borderColor:"#ddd"},children:[u.jsx("li",{className:"py-3",children:u.jsxs("a",{href:"#",className:"flex items-center gap-3",children:[u.jsx(F,{icon:xo,style:{color:h,width:"22px",height:"22px"}}),u.jsxs("span",{className:"text-[14px] flex-1",style:{color:"#333"},children:["Login com seu banco",u.jsx("span",{className:"ml-2 inline-block text-[10px] font-bold px-2 py-[2px] rounded",style:{backgroundColor:h,color:"#fff"},children:"SUA CONTA SERÁ PRATA"})]})]})}),u.jsx("li",{className:"py-3",children:u.jsxs("a",{href:"#",className:"flex items-center gap-3",children:[u.jsx(F,{icon:mo,style:{color:m,width:"22px",height:"22px"}}),u.jsx("span",{className:"text-[14px]",style:{color:"#333"},children:"Seu certificado digital"})]})}),u.jsx("li",{className:"py-3",children:u.jsxs("a",{href:"#",className:"flex items-center gap-3",children:[u.jsx(F,{icon:co,style:{color:m,width:"22px",height:"22px"}}),u.jsx("span",{className:"text-[14px]",style:{color:"#333"},children:"Seu certificado digital em nuvem"})]})})]}),u.jsxs("div",{className:"mt-10 flex flex-col items-center gap-3 text-center",children:[u.jsxs("a",{href:"#",className:"flex items-center gap-2 text-[14px] font-semibold",style:{color:m},children:[u.jsx(F,{icon:go,style:{color:m,width:"16px",height:"16px"}}),"Está com dúvidas e precisa de ajuda?"]}),u.jsx("a",{href:"#",className:"text-[14px]",style:{color:m},children:"Termo de Uso e Aviso de Privacidade"})]})]})}var ue={},dt,Wn;function Bo(){return Wn||(Wn=1,dt=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}),dt}var mt={},Z={},Kn;function se(){if(Kn)return Z;Kn=1;let e;const t=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];return Z.getSymbolSize=function(r){if(!r)throw new Error('"version" cannot be null or undefined');if(r<1||r>40)throw new Error('"version" should be in range from 1 to 40');return r*4+17},Z.getSymbolTotalCodewords=function(r){return t[r]},Z.getBCHDigit=function(n){let r=0;for(;n!==0;)r++,n>>>=1;return r},Z.setToSJISFunction=function(r){if(typeof r!="function")throw new Error('"toSJISFunc" is not a valid function.');e=r},Z.isKanjiModeEnabled=function(){return typeof e<"u"},Z.toSJIS=function(r){return e(r)},Z}var ht={},Gn;function cn(){return Gn||(Gn=1,(function(e){e.L={bit:1},e.M={bit:0},e.Q={bit:3},e.H={bit:2};function t(n){if(typeof n!="string")throw new Error("Param is not a string");switch(n.toLowerCase()){case"l":case"low":return e.L;case"m":case"medium":return e.M;case"q":case"quartile":return e.Q;case"h":case"high":return e.H;default:throw new Error("Unknown EC Level: "+n)}}e.isValid=function(r){return r&&typeof r.bit<"u"&&r.bit>=0&&r.bit<4},e.from=function(r,a){if(e.isValid(r))return r;try{return t(r)}catch{return a}}})(ht)),ht}var gt,Xn;function Do(){if(Xn)return gt;Xn=1;function e(){this.buffer=[],this.length=0}return e.prototype={get:function(t){const n=Math.floor(t/8);return(this.buffer[n]>>>7-t%8&1)===1},put:function(t,n){for(let r=0;r<n;r++)this.putBit((t>>>n-r-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(t){const n=Math.floor(this.length/8);this.buffer.length<=n&&this.buffer.push(0),t&&(this.buffer[n]|=128>>>this.length%8),this.length++}},gt=e,gt}var pt,Jn;function zo(){if(Jn)return pt;Jn=1;function e(t){if(!t||t<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=t,this.data=new Uint8Array(t*t),this.reservedBit=new Uint8Array(t*t)}return e.prototype.set=function(t,n,r,a){const i=t*this.size+n;this.data[i]=r,a&&(this.reservedBit[i]=!0)},e.prototype.get=function(t,n){return this.data[t*this.size+n]},e.prototype.xor=function(t,n,r){this.data[t*this.size+n]^=r},e.prototype.isReserved=function(t,n){return this.reservedBit[t*this.size+n]},pt=e,pt}var vt={},$n;function Fo(){return $n||($n=1,(function(e){const t=se().getSymbolSize;e.getRowColCoords=function(r){if(r===1)return[];const a=Math.floor(r/7)+2,i=t(r),o=i===145?26:Math.ceil((i-13)/(2*a-2))*2,s=[i-7];for(let l=1;l<a-1;l++)s[l]=s[l-1]-o;return s.push(6),s.reverse()},e.getPositions=function(r){const a=[],i=e.getRowColCoords(r),o=i.length;for(let s=0;s<o;s++)for(let l=0;l<o;l++)s===0&&l===0||s===0&&l===o-1||s===o-1&&l===0||a.push([i[s],i[l]]);return a}})(vt)),vt}var bt={},Qn;function Uo(){if(Qn)return bt;Qn=1;const e=se().getSymbolSize,t=7;return bt.getPositions=function(r){const a=e(r);return[[0,0],[a-t,0],[0,a-t]]},bt}var yt={},Zn;function qo(){return Zn||(Zn=1,(function(e){e.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const t={N1:3,N2:3,N3:40,N4:10};e.isValid=function(a){return a!=null&&a!==""&&!isNaN(a)&&a>=0&&a<=7},e.from=function(a){return e.isValid(a)?parseInt(a,10):void 0},e.getPenaltyN1=function(a){const i=a.size;let o=0,s=0,l=0,c=null,f=null;for(let d=0;d<i;d++){s=l=0,c=f=null;for(let m=0;m<i;m++){let h=a.get(d,m);h===c?s++:(s>=5&&(o+=t.N1+(s-5)),c=h,s=1),h=a.get(m,d),h===f?l++:(l>=5&&(o+=t.N1+(l-5)),f=h,l=1)}s>=5&&(o+=t.N1+(s-5)),l>=5&&(o+=t.N1+(l-5))}return o},e.getPenaltyN2=function(a){const i=a.size;let o=0;for(let s=0;s<i-1;s++)for(let l=0;l<i-1;l++){const c=a.get(s,l)+a.get(s,l+1)+a.get(s+1,l)+a.get(s+1,l+1);(c===4||c===0)&&o++}return o*t.N2},e.getPenaltyN3=function(a){const i=a.size;let o=0,s=0,l=0;for(let c=0;c<i;c++){s=l=0;for(let f=0;f<i;f++)s=s<<1&2047|a.get(c,f),f>=10&&(s===1488||s===93)&&o++,l=l<<1&2047|a.get(f,c),f>=10&&(l===1488||l===93)&&o++}return o*t.N3},e.getPenaltyN4=function(a){let i=0;const o=a.data.length;for(let l=0;l<o;l++)i+=a.data[l];return Math.abs(Math.ceil(i*100/o/5)-10)*t.N4};function n(r,a,i){switch(r){case e.Patterns.PATTERN000:return(a+i)%2===0;case e.Patterns.PATTERN001:return a%2===0;case e.Patterns.PATTERN010:return i%3===0;case e.Patterns.PATTERN011:return(a+i)%3===0;case e.Patterns.PATTERN100:return(Math.floor(a/2)+Math.floor(i/3))%2===0;case e.Patterns.PATTERN101:return a*i%2+a*i%3===0;case e.Patterns.PATTERN110:return(a*i%2+a*i%3)%2===0;case e.Patterns.PATTERN111:return(a*i%3+(a+i)%2)%2===0;default:throw new Error("bad maskPattern:"+r)}}e.applyMask=function(a,i){const o=i.size;for(let s=0;s<o;s++)for(let l=0;l<o;l++)i.isReserved(l,s)||i.xor(l,s,n(a,l,s))},e.getBestMask=function(a,i){const o=Object.keys(e.Patterns).length;let s=0,l=1/0;for(let c=0;c<o;c++){i(c),e.applyMask(c,a);const f=e.getPenaltyN1(a)+e.getPenaltyN2(a)+e.getPenaltyN3(a)+e.getPenaltyN4(a);e.applyMask(c,a),f<l&&(l=f,s=c)}return s}})(yt)),yt}var qe={},er;function aa(){if(er)return qe;er=1;const e=cn(),t=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],n=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];return qe.getBlocksCount=function(a,i){switch(i){case e.L:return t[(a-1)*4+0];case e.M:return t[(a-1)*4+1];case e.Q:return t[(a-1)*4+2];case e.H:return t[(a-1)*4+3];default:return}},qe.getTotalCodewordsCount=function(a,i){switch(i){case e.L:return n[(a-1)*4+0];case e.M:return n[(a-1)*4+1];case e.Q:return n[(a-1)*4+2];case e.H:return n[(a-1)*4+3];default:return}},qe}var xt={},ye={},tr;function Ho(){if(tr)return ye;tr=1;const e=new Uint8Array(512),t=new Uint8Array(256);return(function(){let r=1;for(let a=0;a<255;a++)e[a]=r,t[r]=a,r<<=1,r&256&&(r^=285);for(let a=255;a<512;a++)e[a]=e[a-255]})(),ye.log=function(r){if(r<1)throw new Error("log("+r+")");return t[r]},ye.exp=function(r){return e[r]},ye.mul=function(r,a){return r===0||a===0?0:e[t[r]+t[a]]},ye}var nr;function Yo(){return nr||(nr=1,(function(e){const t=Ho();e.mul=function(r,a){const i=new Uint8Array(r.length+a.length-1);for(let o=0;o<r.length;o++)for(let s=0;s<a.length;s++)i[o+s]^=t.mul(r[o],a[s]);return i},e.mod=function(r,a){let i=new Uint8Array(r);for(;i.length-a.length>=0;){const o=i[0];for(let l=0;l<a.length;l++)i[l]^=t.mul(a[l],o);let s=0;for(;s<i.length&&i[s]===0;)s++;i=i.slice(s)}return i},e.generateECPolynomial=function(r){let a=new Uint8Array([1]);for(let i=0;i<r;i++)a=e.mul(a,new Uint8Array([1,t.exp(i)]));return a}})(xt)),xt}var wt,rr;function Vo(){if(rr)return wt;rr=1;const e=Yo();function t(n){this.genPoly=void 0,this.degree=n,this.degree&&this.initialize(this.degree)}return t.prototype.initialize=function(r){this.degree=r,this.genPoly=e.generateECPolynomial(this.degree)},t.prototype.encode=function(r){if(!this.genPoly)throw new Error("Encoder not initialized");const a=new Uint8Array(r.length+this.degree);a.set(r);const i=e.mod(a,this.genPoly),o=this.degree-i.length;if(o>0){const s=new Uint8Array(this.degree);return s.set(i,o),s}return i},wt=t,wt}var kt={},Ct={},At={},ar;function ia(){return ar||(ar=1,At.isValid=function(t){return!isNaN(t)&&t>=1&&t<=40}),At}var H={},ir;function oa(){if(ir)return H;ir=1;const e="[0-9]+",t="[A-Z $%*+\\-./:]+";let n="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";n=n.replace(/u/g,"\\u");const r="(?:(?![A-Z0-9 $%*+\\-./:]|"+n+`)(?:.|[\r
]))+`;H.KANJI=new RegExp(n,"g"),H.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),H.BYTE=new RegExp(r,"g"),H.NUMERIC=new RegExp(e,"g"),H.ALPHANUMERIC=new RegExp(t,"g");const a=new RegExp("^"+n+"$"),i=new RegExp("^"+e+"$"),o=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");return H.testKanji=function(l){return a.test(l)},H.testNumeric=function(l){return i.test(l)},H.testAlphanumeric=function(l){return o.test(l)},H}var or;function le(){return or||(or=1,(function(e){const t=ia(),n=oa();e.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},e.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},e.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},e.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},e.MIXED={bit:-1},e.getCharCountIndicator=function(i,o){if(!i.ccBits)throw new Error("Invalid mode: "+i);if(!t.isValid(o))throw new Error("Invalid version: "+o);return o>=1&&o<10?i.ccBits[0]:o<27?i.ccBits[1]:i.ccBits[2]},e.getBestModeForData=function(i){return n.testNumeric(i)?e.NUMERIC:n.testAlphanumeric(i)?e.ALPHANUMERIC:n.testKanji(i)?e.KANJI:e.BYTE},e.toString=function(i){if(i&&i.id)return i.id;throw new Error("Invalid mode")},e.isValid=function(i){return i&&i.bit&&i.ccBits};function r(a){if(typeof a!="string")throw new Error("Param is not a string");switch(a.toLowerCase()){case"numeric":return e.NUMERIC;case"alphanumeric":return e.ALPHANUMERIC;case"kanji":return e.KANJI;case"byte":return e.BYTE;default:throw new Error("Unknown mode: "+a)}}e.from=function(i,o){if(e.isValid(i))return i;try{return r(i)}catch{return o}}})(Ct)),Ct}var sr;function Wo(){return sr||(sr=1,(function(e){const t=se(),n=aa(),r=cn(),a=le(),i=ia(),o=7973,s=t.getBCHDigit(o);function l(m,h,v){for(let g=1;g<=40;g++)if(h<=e.getCapacity(g,v,m))return g}function c(m,h){return a.getCharCountIndicator(m,h)+4}function f(m,h){let v=0;return m.forEach(function(g){const E=c(g.mode,h);v+=E+g.getBitsLength()}),v}function d(m,h){for(let v=1;v<=40;v++)if(f(m,v)<=e.getCapacity(v,h,a.MIXED))return v}e.from=function(h,v){return i.isValid(h)?parseInt(h,10):v},e.getCapacity=function(h,v,g){if(!i.isValid(h))throw new Error("Invalid QR Code version");typeof g>"u"&&(g=a.BYTE);const E=t.getSymbolTotalCodewords(h),x=n.getTotalCodewordsCount(h,v),k=(E-x)*8;if(g===a.MIXED)return k;const p=k-c(g,h);switch(g){case a.NUMERIC:return Math.floor(p/10*3);case a.ALPHANUMERIC:return Math.floor(p/11*2);case a.KANJI:return Math.floor(p/13);case a.BYTE:default:return Math.floor(p/8)}},e.getBestVersionForData=function(h,v){let g;const E=r.from(v,r.M);if(Array.isArray(h)){if(h.length>1)return d(h,E);if(h.length===0)return 1;g=h[0]}else g=h;return l(g.mode,g.getLength(),E)},e.getEncodedBits=function(h){if(!i.isValid(h)||h<7)throw new Error("Invalid QR Code version");let v=h<<12;for(;t.getBCHDigit(v)-s>=0;)v^=o<<t.getBCHDigit(v)-s;return h<<12|v}})(kt)),kt}var Nt={},lr;function Ko(){if(lr)return Nt;lr=1;const e=se(),t=1335,n=21522,r=e.getBCHDigit(t);return Nt.getEncodedBits=function(i,o){const s=i.bit<<3|o;let l=s<<10;for(;e.getBCHDigit(l)-r>=0;)l^=t<<e.getBCHDigit(l)-r;return(s<<10|l)^n},Nt}var Et={},Pt,cr;function Go(){if(cr)return Pt;cr=1;const e=le();function t(n){this.mode=e.NUMERIC,this.data=n.toString()}return t.getBitsLength=function(r){return 10*Math.floor(r/3)+(r%3?r%3*3+1:0)},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(r){let a,i,o;for(a=0;a+3<=this.data.length;a+=3)i=this.data.substr(a,3),o=parseInt(i,10),r.put(o,10);const s=this.data.length-a;s>0&&(i=this.data.substr(a),o=parseInt(i,10),r.put(o,s*3+1))},Pt=t,Pt}var St,fr;function Xo(){if(fr)return St;fr=1;const e=le(),t=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function n(r){this.mode=e.ALPHANUMERIC,this.data=r}return n.getBitsLength=function(a){return 11*Math.floor(a/2)+6*(a%2)},n.prototype.getLength=function(){return this.data.length},n.prototype.getBitsLength=function(){return n.getBitsLength(this.data.length)},n.prototype.write=function(a){let i;for(i=0;i+2<=this.data.length;i+=2){let o=t.indexOf(this.data[i])*45;o+=t.indexOf(this.data[i+1]),a.put(o,11)}this.data.length%2&&a.put(t.indexOf(this.data[i]),6)},St=n,St}var It,ur;function Jo(){if(ur)return It;ur=1;const e=le();function t(n){this.mode=e.BYTE,typeof n=="string"?this.data=new TextEncoder().encode(n):this.data=new Uint8Array(n)}return t.getBitsLength=function(r){return r*8},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(n){for(let r=0,a=this.data.length;r<a;r++)n.put(this.data[r],8)},It=t,It}var Tt,dr;function $o(){if(dr)return Tt;dr=1;const e=le(),t=se();function n(r){this.mode=e.KANJI,this.data=r}return n.getBitsLength=function(a){return a*13},n.prototype.getLength=function(){return this.data.length},n.prototype.getBitsLength=function(){return n.getBitsLength(this.data.length)},n.prototype.write=function(r){let a;for(a=0;a<this.data.length;a++){let i=t.toSJIS(this.data[a]);if(i>=33088&&i<=40956)i-=33088;else if(i>=57408&&i<=60351)i-=49472;else throw new Error("Invalid SJIS character: "+this.data[a]+`
Make sure your charset is UTF-8`);i=(i>>>8&255)*192+(i&255),r.put(i,13)}},Tt=n,Tt}var jt={exports:{}},mr;function Qo(){return mr||(mr=1,(function(e){var t={single_source_shortest_paths:function(n,r,a){var i={},o={};o[r]=0;var s=t.PriorityQueue.make();s.push(r,0);for(var l,c,f,d,m,h,v,g,E;!s.empty();){l=s.pop(),c=l.value,d=l.cost,m=n[c]||{};for(f in m)m.hasOwnProperty(f)&&(h=m[f],v=d+h,g=o[f],E=typeof o[f]>"u",(E||g>v)&&(o[f]=v,s.push(f,v),i[f]=c))}if(typeof a<"u"&&typeof o[a]>"u"){var x=["Could not find a path from ",r," to ",a,"."].join("");throw new Error(x)}return i},extract_shortest_path_from_predecessor_list:function(n,r){for(var a=[],i=r;i;)a.push(i),n[i],i=n[i];return a.reverse(),a},find_path:function(n,r,a){var i=t.single_source_shortest_paths(n,r,a);return t.extract_shortest_path_from_predecessor_list(i,a)},PriorityQueue:{make:function(n){var r=t.PriorityQueue,a={},i;n=n||{};for(i in r)r.hasOwnProperty(i)&&(a[i]=r[i]);return a.queue=[],a.sorter=n.sorter||r.default_sorter,a},default_sorter:function(n,r){return n.cost-r.cost},push:function(n,r){var a={value:n,cost:r};this.queue.push(a),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};e.exports=t})(jt)),jt.exports}var hr;function Zo(){return hr||(hr=1,(function(e){const t=le(),n=Go(),r=Xo(),a=Jo(),i=$o(),o=oa(),s=se(),l=Qo();function c(x){return unescape(encodeURIComponent(x)).length}function f(x,k,p){const b=[];let O;for(;(O=x.exec(p))!==null;)b.push({data:O[0],index:O.index,mode:k,length:O[0].length});return b}function d(x){const k=f(o.NUMERIC,t.NUMERIC,x),p=f(o.ALPHANUMERIC,t.ALPHANUMERIC,x);let b,O;return s.isKanjiModeEnabled()?(b=f(o.BYTE,t.BYTE,x),O=f(o.KANJI,t.KANJI,x)):(b=f(o.BYTE_KANJI,t.BYTE,x),O=[]),k.concat(p,b,O).sort(function(N,P){return N.index-P.index}).map(function(N){return{data:N.data,mode:N.mode,length:N.length}})}function m(x,k){switch(k){case t.NUMERIC:return n.getBitsLength(x);case t.ALPHANUMERIC:return r.getBitsLength(x);case t.KANJI:return i.getBitsLength(x);case t.BYTE:return a.getBitsLength(x)}}function h(x){return x.reduce(function(k,p){const b=k.length-1>=0?k[k.length-1]:null;return b&&b.mode===p.mode?(k[k.length-1].data+=p.data,k):(k.push(p),k)},[])}function v(x){const k=[];for(let p=0;p<x.length;p++){const b=x[p];switch(b.mode){case t.NUMERIC:k.push([b,{data:b.data,mode:t.ALPHANUMERIC,length:b.length},{data:b.data,mode:t.BYTE,length:b.length}]);break;case t.ALPHANUMERIC:k.push([b,{data:b.data,mode:t.BYTE,length:b.length}]);break;case t.KANJI:k.push([b,{data:b.data,mode:t.BYTE,length:c(b.data)}]);break;case t.BYTE:k.push([{data:b.data,mode:t.BYTE,length:c(b.data)}])}}return k}function g(x,k){const p={},b={start:{}};let O=["start"];for(let C=0;C<x.length;C++){const N=x[C],P=[];for(let w=0;w<N.length;w++){const j=N[w],S=""+C+w;P.push(S),p[S]={node:j,lastCount:0},b[S]={};for(let T=0;T<O.length;T++){const I=O[T];p[I]&&p[I].node.mode===j.mode?(b[I][S]=m(p[I].lastCount+j.length,j.mode)-m(p[I].lastCount,j.mode),p[I].lastCount+=j.length):(p[I]&&(p[I].lastCount=j.length),b[I][S]=m(j.length,j.mode)+4+t.getCharCountIndicator(j.mode,k))}}O=P}for(let C=0;C<O.length;C++)b[O[C]].end=0;return{map:b,table:p}}function E(x,k){let p;const b=t.getBestModeForData(x);if(p=t.from(k,b),p!==t.BYTE&&p.bit<b.bit)throw new Error('"'+x+'" cannot be encoded with mode '+t.toString(p)+`.
 Suggested mode is: `+t.toString(b));switch(p===t.KANJI&&!s.isKanjiModeEnabled()&&(p=t.BYTE),p){case t.NUMERIC:return new n(x);case t.ALPHANUMERIC:return new r(x);case t.KANJI:return new i(x);case t.BYTE:return new a(x)}}e.fromArray=function(k){return k.reduce(function(p,b){return typeof b=="string"?p.push(E(b,null)):b.data&&p.push(E(b.data,b.mode)),p},[])},e.fromString=function(k,p){const b=d(k,s.isKanjiModeEnabled()),O=v(b),C=g(O,p),N=l.find_path(C.map,"start","end"),P=[];for(let w=1;w<N.length-1;w++)P.push(C.table[N[w]].node);return e.fromArray(h(P))},e.rawSplit=function(k){return e.fromArray(d(k,s.isKanjiModeEnabled()))}})(Et)),Et}var gr;function es(){if(gr)return mt;gr=1;const e=se(),t=cn(),n=Do(),r=zo(),a=Fo(),i=Uo(),o=qo(),s=aa(),l=Vo(),c=Wo(),f=Ko(),d=le(),m=Zo();function h(C,N){const P=C.size,w=i.getPositions(N);for(let j=0;j<w.length;j++){const S=w[j][0],T=w[j][1];for(let I=-1;I<=7;I++)if(!(S+I<=-1||P<=S+I))for(let R=-1;R<=7;R++)T+R<=-1||P<=T+R||(I>=0&&I<=6&&(R===0||R===6)||R>=0&&R<=6&&(I===0||I===6)||I>=2&&I<=4&&R>=2&&R<=4?C.set(S+I,T+R,!0,!0):C.set(S+I,T+R,!1,!0))}}function v(C){const N=C.size;for(let P=8;P<N-8;P++){const w=P%2===0;C.set(P,6,w,!0),C.set(6,P,w,!0)}}function g(C,N){const P=a.getPositions(N);for(let w=0;w<P.length;w++){const j=P[w][0],S=P[w][1];for(let T=-2;T<=2;T++)for(let I=-2;I<=2;I++)T===-2||T===2||I===-2||I===2||T===0&&I===0?C.set(j+T,S+I,!0,!0):C.set(j+T,S+I,!1,!0)}}function E(C,N){const P=C.size,w=c.getEncodedBits(N);let j,S,T;for(let I=0;I<18;I++)j=Math.floor(I/3),S=I%3+P-8-3,T=(w>>I&1)===1,C.set(j,S,T,!0),C.set(S,j,T,!0)}function x(C,N,P){const w=C.size,j=f.getEncodedBits(N,P);let S,T;for(S=0;S<15;S++)T=(j>>S&1)===1,S<6?C.set(S,8,T,!0):S<8?C.set(S+1,8,T,!0):C.set(w-15+S,8,T,!0),S<8?C.set(8,w-S-1,T,!0):S<9?C.set(8,15-S-1+1,T,!0):C.set(8,15-S-1,T,!0);C.set(w-8,8,1,!0)}function k(C,N){const P=C.size;let w=-1,j=P-1,S=7,T=0;for(let I=P-1;I>0;I-=2)for(I===6&&I--;;){for(let R=0;R<2;R++)if(!C.isReserved(j,I-R)){let Q=!1;T<N.length&&(Q=(N[T]>>>S&1)===1),C.set(j,I-R,Q),S--,S===-1&&(T++,S=7)}if(j+=w,j<0||P<=j){j-=w,w=-w;break}}}function p(C,N,P){const w=new n;P.forEach(function(R){w.put(R.mode.bit,4),w.put(R.getLength(),d.getCharCountIndicator(R.mode,C)),R.write(w)});const j=e.getSymbolTotalCodewords(C),S=s.getTotalCodewordsCount(C,N),T=(j-S)*8;for(w.getLengthInBits()+4<=T&&w.put(0,4);w.getLengthInBits()%8!==0;)w.putBit(0);const I=(T-w.getLengthInBits())/8;for(let R=0;R<I;R++)w.put(R%2?17:236,8);return b(w,C,N)}function b(C,N,P){const w=e.getSymbolTotalCodewords(N),j=s.getTotalCodewordsCount(N,P),S=w-j,T=s.getBlocksCount(N,P),I=w%T,R=T-I,Q=Math.floor(w/T),be=Math.floor(S/T),la=be+1,fn=Q-be,ca=new l(fn);let et=0;const Re=new Array(T),un=new Array(T);let tt=0;const fa=new Uint8Array(C.buffer);for(let ce=0;ce<T;ce++){const rt=ce<R?be:la;Re[ce]=fa.slice(et,et+rt),un[ce]=ca.encode(Re[ce]),et+=rt,tt=Math.max(tt,rt)}const nt=new Uint8Array(w);let dn=0,W,K;for(W=0;W<tt;W++)for(K=0;K<T;K++)W<Re[K].length&&(nt[dn++]=Re[K][W]);for(W=0;W<fn;W++)for(K=0;K<T;K++)nt[dn++]=un[K][W];return nt}function O(C,N,P,w){let j;if(Array.isArray(C))j=m.fromArray(C);else if(typeof C=="string"){let Q=N;if(!Q){const be=m.rawSplit(C);Q=c.getBestVersionForData(be,P)}j=m.fromString(C,Q||40)}else throw new Error("Invalid data");const S=c.getBestVersionForData(j,P);if(!S)throw new Error("The amount of data is too big to be stored in a QR Code");if(!N)N=S;else if(N<S)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+S+`.
`);const T=p(N,P,j),I=e.getSymbolSize(N),R=new r(I);return h(R,N),v(R),g(R,N),x(R,P,0),N>=7&&E(R,N),k(R,T),isNaN(w)&&(w=o.getBestMask(R,x.bind(null,R,P))),o.applyMask(w,R),x(R,P,w),{modules:R,version:N,errorCorrectionLevel:P,maskPattern:w,segments:j}}return mt.create=function(N,P){if(typeof N>"u"||N==="")throw new Error("No input text");let w=t.M,j,S;return typeof P<"u"&&(w=t.from(P.errorCorrectionLevel,t.M),j=c.from(P.version),S=o.from(P.maskPattern),P.toSJISFunc&&e.setToSJISFunction(P.toSJISFunc)),O(N,j,w,S)},mt}var Rt={},Ot={},pr;function sa(){return pr||(pr=1,(function(e){function t(n){if(typeof n=="number"&&(n=n.toString()),typeof n!="string")throw new Error("Color should be defined as hex string");let r=n.slice().replace("#","").split("");if(r.length<3||r.length===5||r.length>8)throw new Error("Invalid hex color: "+n);(r.length===3||r.length===4)&&(r=Array.prototype.concat.apply([],r.map(function(i){return[i,i]}))),r.length===6&&r.push("F","F");const a=parseInt(r.join(""),16);return{r:a>>24&255,g:a>>16&255,b:a>>8&255,a:a&255,hex:"#"+r.slice(0,6).join("")}}e.getOptions=function(r){r||(r={}),r.color||(r.color={});const a=typeof r.margin>"u"||r.margin===null||r.margin<0?4:r.margin,i=r.width&&r.width>=21?r.width:void 0,o=r.scale||4;return{width:i,scale:i?4:o,margin:a,color:{dark:t(r.color.dark||"#000000ff"),light:t(r.color.light||"#ffffffff")},type:r.type,rendererOpts:r.rendererOpts||{}}},e.getScale=function(r,a){return a.width&&a.width>=r+a.margin*2?a.width/(r+a.margin*2):a.scale},e.getImageWidth=function(r,a){const i=e.getScale(r,a);return Math.floor((r+a.margin*2)*i)},e.qrToImageData=function(r,a,i){const o=a.modules.size,s=a.modules.data,l=e.getScale(o,i),c=Math.floor((o+i.margin*2)*l),f=i.margin*l,d=[i.color.light,i.color.dark];for(let m=0;m<c;m++)for(let h=0;h<c;h++){let v=(m*c+h)*4,g=i.color.light;if(m>=f&&h>=f&&m<c-f&&h<c-f){const E=Math.floor((m-f)/l),x=Math.floor((h-f)/l);g=d[s[E*o+x]?1:0]}r[v++]=g.r,r[v++]=g.g,r[v++]=g.b,r[v]=g.a}}})(Ot)),Ot}var vr;function ts(){return vr||(vr=1,(function(e){const t=sa();function n(a,i,o){a.clearRect(0,0,i.width,i.height),i.style||(i.style={}),i.height=o,i.width=o,i.style.height=o+"px",i.style.width=o+"px"}function r(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}e.render=function(i,o,s){let l=s,c=o;typeof l>"u"&&(!o||!o.getContext)&&(l=o,o=void 0),o||(c=r()),l=t.getOptions(l);const f=t.getImageWidth(i.modules.size,l),d=c.getContext("2d"),m=d.createImageData(f,f);return t.qrToImageData(m.data,i,l),n(d,c,f),d.putImageData(m,0,0),c},e.renderToDataURL=function(i,o,s){let l=s;typeof l>"u"&&(!o||!o.getContext)&&(l=o,o=void 0),l||(l={});const c=e.render(i,o,l),f=l.type||"image/png",d=l.rendererOpts||{};return c.toDataURL(f,d.quality)}})(Rt)),Rt}var Mt={},br;function ns(){if(br)return Mt;br=1;const e=sa();function t(a,i){const o=a.a/255,s=i+'="'+a.hex+'"';return o<1?s+" "+i+'-opacity="'+o.toFixed(2).slice(1)+'"':s}function n(a,i,o){let s=a+i;return typeof o<"u"&&(s+=" "+o),s}function r(a,i,o){let s="",l=0,c=!1,f=0;for(let d=0;d<a.length;d++){const m=Math.floor(d%i),h=Math.floor(d/i);!m&&!c&&(c=!0),a[d]?(f++,d>0&&m>0&&a[d-1]||(s+=c?n("M",m+o,.5+h+o):n("m",l,0),l=0,c=!1),m+1<i&&a[d+1]||(s+=n("h",f),f=0)):l++}return s}return Mt.render=function(i,o,s){const l=e.getOptions(o),c=i.modules.size,f=i.modules.data,d=c+l.margin*2,m=l.color.light.a?"<path "+t(l.color.light,"fill")+' d="M0 0h'+d+"v"+d+'H0z"/>':"",h="<path "+t(l.color.dark,"stroke")+' d="'+r(f,c,l.margin)+'"/>',v='viewBox="0 0 '+d+" "+d+'"',E='<svg xmlns="http://www.w3.org/2000/svg" '+(l.width?'width="'+l.width+'" height="'+l.width+'" ':"")+v+' shape-rendering="crispEdges">'+m+h+`</svg>
`;return typeof s=="function"&&s(null,E),E},Mt}var yr;function rs(){if(yr)return ue;yr=1;const e=Bo(),t=es(),n=ts(),r=ns();function a(i,o,s,l,c){const f=[].slice.call(arguments,1),d=f.length,m=typeof f[d-1]=="function";if(!m&&!e())throw new Error("Callback required as last argument");if(m){if(d<2)throw new Error("Too few arguments provided");d===2?(c=s,s=o,o=l=void 0):d===3&&(o.getContext&&typeof c>"u"?(c=l,l=void 0):(c=l,l=s,s=o,o=void 0))}else{if(d<1)throw new Error("Too few arguments provided");return d===1?(s=o,o=l=void 0):d===2&&!o.getContext&&(l=s,s=o,o=void 0),new Promise(function(h,v){try{const g=t.create(s,l);h(i(g,o,l))}catch(g){v(g)}})}try{const h=t.create(s,l);c(null,i(h,o,l))}catch(h){c(h)}}return ue.create=t.create,ue.toCanvas=a.bind(null,n.render),ue.toDataURL=a.bind(null,n.renderToDataURL),ue.toString=a.bind(null,function(i,o,s){return r.render(i,s)}),ue}var as=rs();const is=Ar(as),xr="87533084179",wr="Igor Juan Peixoto";async function kr(e){{const{criarPixPublic:t}=await Er(async()=>{const{criarPixPublic:n}=await import("./pix.public-ClpwfDQ7.js");return{criarPixPublic:n}},[]);return t(e)}}async function os(e){{const{consultarStatusPixPublic:t}=await Er(async()=>{const{consultarStatusPixPublic:n}=await import("./pix.public-ClpwfDQ7.js");return{consultarStatusPixPublic:n}},[]);return t(e)}}function ss(e){return(e/100).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}function ls({cnpj:e,razaoSocial:t,amountCents:n,onClose:r}){const[a,i]=D.useState("loading"),[o,s]=D.useState(null),[l,c]=D.useState(""),[f,d]=D.useState(""),[m,h]=D.useState(""),[v,g]=D.useState(!1),E=D.useRef(null);D.useEffect(()=>{let p=!1;return(async()=>{try{const b=await kr({data:{cnpj:e,razaoSocial:t,amountCents:n,cpf:xr,nome:wr}});if(p)return;if(!b.ok){s(b.error),i("error");return}d(b.hash),c(b.pixCode),i("pix")}catch(b){if(p)return;s(b instanceof Error?b.message:"Erro ao gerar PIX."),i("error")}})(),()=>{p=!0}},[e,t,n]),D.useEffect(()=>{l&&is.toDataURL(l,{width:260,margin:1}).then(h).catch(()=>h(""))},[l]),D.useEffect(()=>{if(a!=="pix"||!f)return;const p=async()=>{try{const b=await os({data:{hash:f}});if(!b.ok)return;b.status==="paid"?i("paid"):b.status==="expired"?i("expired"):b.status==="canceled"&&i("canceled")}catch{}};return E.current=setInterval(p,4e3),()=>{E.current&&clearInterval(E.current),E.current=null}},[a,f]);const x=async()=>{s(null),c(""),d(""),i("loading");try{const p=await kr({data:{cnpj:e,razaoSocial:t,amountCents:n,cpf:xr,nome:wr}});if(!p.ok){s(p.error),i("error");return}d(p.hash),c(p.pixCode),i("pix")}catch(p){s(p instanceof Error?p.message:"Erro ao gerar PIX."),i("error")}},k=async()=>{try{await navigator.clipboard.writeText(l),g(!0),setTimeout(()=>g(!1),2e3)}catch{const p=document.createElement("textarea");p.value=l,document.body.appendChild(p),p.select();try{document.execCommand("copy"),g(!0),setTimeout(()=>g(!1),2e3)}catch{}document.body.removeChild(p)}};return u.jsxs("section",{className:"rounded bg-white p-5 border relative",style:{borderColor:"var(--pgmei-border)",boxShadow:"var(--pgmei-shadow)"},children:[u.jsx("button",{type:"button",onClick:r,"aria-label":"Fechar",className:"absolute top-2 right-2 rounded border flex items-center justify-center",style:{width:"28px",height:"28px",borderColor:"#ccc",backgroundColor:"#fff"},children:u.jsx(_o,{className:"h-4 w-4",style:{color:"#666"}})}),u.jsxs("div",{className:"text-center mb-4",children:[u.jsx("h2",{className:"text-[16px] font-bold",style:{color:"#3c763d"},children:"Pagamento DAS via PIX"}),u.jsxs("p",{className:"text-[13px] mt-1",style:{color:"#3c763d"},children:["Valor: ",u.jsx("strong",{children:ss(n)})]})]}),a==="loading"&&u.jsxs("div",{className:"flex flex-col items-center gap-2 py-8",children:[u.jsx(Ve,{className:"h-7 w-7 animate-spin",style:{color:"#5cb85c"}}),u.jsx("p",{className:"text-[13px]",style:{color:"#3c763d"},children:"Gerando PIX..."})]}),a==="pix"&&u.jsxs("div",{className:"space-y-3",children:[u.jsx("div",{className:"flex justify-center bg-white p-3 rounded border",style:{borderColor:"#e0e0e0"},children:m?u.jsx("img",{src:m,alt:"QR Code PIX",className:"w-[220px] h-[220px]"}):u.jsx(Ve,{className:"h-6 w-6 animate-spin",style:{color:"#5cb85c"}})}),u.jsxs("div",{children:[u.jsx("label",{className:"block text-[13px] font-semibold mb-1",style:{color:"#333"},children:"PIX Copia e Cola"}),u.jsx("textarea",{readOnly:!0,value:l,className:"w-full rounded border px-2 py-2 text-[11px] font-mono break-all resize-none",style:{borderColor:"#ccc"},rows:3,onClick:p=>p.currentTarget.select()}),u.jsxs("button",{type:"button",onClick:k,className:"mt-2 w-full rounded text-white font-semibold py-2 px-4 text-[14px] flex items-center justify-center gap-2",style:{backgroundColor:v?"#3c763d":"#5cb85c"},children:[v?u.jsx(Vn,{className:"h-4 w-4"}):u.jsx(Ro,{className:"h-4 w-4"}),v?"Copiado!":"Copiar código PIX"]})]}),u.jsxs("div",{className:"flex items-center gap-2 justify-center text-[12px]",style:{color:"#666"},children:[u.jsx(Ve,{className:"h-3 w-3 animate-spin"}),"Aguardando confirmação do pagamento..."]})]}),a==="paid"&&u.jsxs("div",{className:"flex flex-col items-center gap-3 py-6 text-center",children:[u.jsx("div",{className:"rounded-full p-3",style:{backgroundColor:"#dff0d8",border:"2px solid #5cb85c"},children:u.jsx(Vn,{className:"h-8 w-8",style:{color:"#3c763d"}})}),u.jsx("h3",{className:"text-[16px] font-bold",style:{color:"#3c763d"},children:"DAS pago com sucesso!"}),u.jsx("p",{className:"text-[13px]",style:{color:"#3c763d"},children:"Seu CNPJ/MEI está em dia."}),u.jsx("button",{type:"button",onClick:r,className:"mt-2 rounded text-white font-semibold py-2 px-6 text-[14px]",style:{backgroundColor:"#5cb85c"},children:"Concluir"})]}),(a==="expired"||a==="canceled"||a==="error")&&u.jsxs("div",{className:"flex flex-col items-center gap-3 py-6 text-center",children:[u.jsx(To,{className:"h-10 w-10",style:{color:"#a94442"}}),u.jsx("h3",{className:"text-[15px] font-bold",style:{color:"#a94442"},children:a==="expired"?"PIX expirado":a==="canceled"?"Pagamento cancelado":"Erro ao gerar PIX"}),o&&u.jsx("p",{className:"text-[13px]",style:{color:"#a94442"},children:o}),u.jsx("button",{type:"button",onClick:()=>{x()},className:"mt-2 rounded text-white font-semibold py-2 px-6 text-[14px]",style:{backgroundColor:"#5cb85c"},children:a==="expired"?"Gerar novo PIX":"Tentar novamente"})]})]})}function Cr(e){const t=e.replace(/\D/g,"").padStart(14,"0").slice(-14);return`${t.slice(0,2)}.${t.slice(2,5)}.${t.slice(5,8)}/${t.slice(8,12)}-${t.slice(12,14)}`}function fs(){const{result:e}=mn.useLoaderData(),{cnpj:t}=mn.useSearch(),[n,r]=D.useState(!1),a=7534,i=e?.ok?Cr(e.data.cnpj):t?Cr(t):"—",o=e?.ok?e.data.razao_social:t?"Carregando...":"Informe ?cnpj=00000000000000 na URL",s=e&&!e.ok?e.error:null;return u.jsx("div",{className:"min-h-screen flex flex-col p-2 py-0 bg-white",children:u.jsxs("div",{className:"flex flex-col flex-1 bg-white border-0 shadow-none",children:[u.jsxs("header",{className:"w-full bg-white",style:{fontFamily:"Rawline, sans-serif"},children:[u.jsxs("div",{className:"flex items-center gap-3 px-4 py-3 border-b border-[#e6e6e6]",children:[u.jsx("img",{src:ko,alt:"gov.br",className:"h-5 w-auto"}),u.jsxs("div",{className:"flex items-center gap-3 ml-auto",children:[u.jsx("span",{className:"h-5 w-px bg-[#cccccc]","aria-hidden":"true"}),u.jsxs("button",{type:"button",className:"flex items-center gap-1 text-[14px] font-semibold",style:{color:"var(--govbr-blue)",fontFamily:"Rawline, sans-serif"},children:["PT",u.jsx(F,{icon:po,style:{width:"16px",height:"16px"}})]}),u.jsx("button",{type:"button","aria-label":"Cookies",className:"ml-1",children:u.jsx(F,{icon:yo,style:{color:"var(--govbr-blue)",width:"16px",height:"16px"}})}),u.jsx("button",{type:"button","aria-label":"Contraste",children:u.jsx(F,{icon:bo,style:{color:"var(--govbr-blue)",width:"16px",height:"16px"}})}),u.jsx("button",{type:"button","aria-label":"Aplicativos",children:u.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 16 16",style:{fill:"var(--govbr-blue)",width:"16px",height:"16px"},"aria-hidden":"true",children:[u.jsx("rect",{x:"0",y:"0",width:"4",height:"4"}),u.jsx("rect",{x:"6",y:"0",width:"4",height:"4"}),u.jsx("rect",{x:"12",y:"0",width:"4",height:"4"}),u.jsx("rect",{x:"0",y:"6",width:"4",height:"4"}),u.jsx("rect",{x:"6",y:"6",width:"4",height:"4"}),u.jsx("rect",{x:"12",y:"6",width:"4",height:"4"}),u.jsx("rect",{x:"0",y:"12",width:"4",height:"4"}),u.jsx("rect",{x:"6",y:"12",width:"4",height:"4"}),u.jsx("rect",{x:"12",y:"12",width:"4",height:"4"})]})})]}),u.jsxs("button",{type:"button",className:"flex items-center gap-2 rounded-full text-white text-[14px] font-semibold px-4 py-1.5",style:{backgroundColor:"var(--govbr-blue)",fontFamily:"Rawline, sans-serif"},children:[u.jsx(F,{icon:uo,style:{width:"16px",height:"16px"}}),"Entrar"]})]}),u.jsxs("div",{className:"flex items-center gap-3 px-4 py-3 border-b border-[#e6e6e6]",children:[u.jsx("button",{type:"button","aria-label":"Menu",children:u.jsx(F,{icon:fo,style:{color:"#333333",width:"16px",height:"16px"}})}),u.jsx("span",{className:"text-[14px]",style:{color:"#333333",fontFamily:"Rawline, sans-serif"},children:"Licenciamento Municipal - MEI"})]}),u.jsx("nav",{"aria-label":"breadcrumb",className:"px-4 py-3 border-b border-[#e6e6e6]",style:{fontFamily:"Rawline, sans-serif",backgroundColor:"#f8f8f8"},children:u.jsxs("ol",{className:"flex flex-wrap items-center gap-2 text-[14px]",style:{color:"var(--govbr-blue)"},children:[u.jsx("li",{className:"flex items-center",children:u.jsx(F,{icon:wo,style:{width:"18px",height:"18px",color:"var(--govbr-blue)"}})}),u.jsx("li",{"aria-hidden":"true",children:">"}),u.jsx("li",{children:"Impostos e Obrigações"}),u.jsx("li",{"aria-hidden":"true",children:">"}),u.jsx("li",{className:"font-semibold",children:"Pagamentos e Restituições"})]})})]}),u.jsx("main",{className:"flex-1 w-full px-0 pt-2 pb-4 space-y-4",children:t?u.jsxs(u.Fragment,{children:[u.jsxs("section",{className:"rounded bg-white px-4 py-2 border",style:{borderColor:"var(--pgmei-border)",boxShadow:"0 2px 4px oklch(0 0 0 / 0.12)"},children:[u.jsxs("p",{className:"text-[14px]",children:[u.jsx("strong",{children:"CNPJ:"})," ",i]}),u.jsxs("p",{className:"text-[14px] mt-1",children:[u.jsx("strong",{children:"Nome:"})," ",o]}),s&&u.jsx("p",{className:"text-[13px] mt-1",style:{color:"#a94442"},children:s})]}),n&&e?.ok?u.jsx(ls,{cnpj:e.data.cnpj,razaoSocial:e.data.razao_social,amountCents:a,onClose:()=>r(!1)}):u.jsxs("section",{className:"rounded p-4 border-0 bg-white text-center space-y-4 text-[14px]",style:{boxShadow:"var(--pgmei-shadow)"},children:[u.jsx("h2",{className:"text-[18px] font-bold",children:"Taxa de Licenciamento (Alvará)"}),u.jsxs("p",{children:["A ",u.jsx("strong",{children:"Taxa de Licenciamento (Alvará)"})," é um tributo municipal cobrado para a emissão do alvará de funcionamento, documento que autoriza legalmente uma empresa ou profissional a exercer suas atividades em determinado local."]}),e?.ok&&(e.data.endereco?.municipio||e.data.endereco?.uf)&&u.jsx("p",{children:u.jsx("strong",{children:[e.data.endereco?.municipio,e.data.endereco?.uf].filter(Boolean).join(" - ")})}),u.jsxs("div",{className:"rounded border-2 p-3 text-left space-y-2",style:{backgroundColor:"#fdecea",borderColor:"#d9534f"},children:[u.jsx("p",{style:{color:"#a94442",fontWeight:700},children:"ATENÇÃO: Taxa de Licenciamento pendente!"}),u.jsxs("p",{style:{color:"#a94442"},children:["Há uma Taxa de Licenciamento (Alvará) em aberto no valor de"," ",u.jsx("strong",{children:"R$ 75,34"}),"."]}),u.jsxs("p",{style:{color:"#a94442"},children:[u.jsx("strong",{children:"Vencimento:"})," ",new Date().toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit",year:"numeric"})," ","(hoje)."]}),u.jsxs("p",{style:{color:"#a94442",fontSize:"13px"},children:["O atraso está sujeito a ",u.jsx("strong",{children:"multa de até 1 salário mínimo"})," (cotação atual: ",u.jsx("strong",{children:"R$ 1.621,00"}),")."]}),u.jsxs("p",{style:{color:"#a94442",fontSize:"13px"},children:["Regularize o quanto antes para evitar o ",u.jsx("strong",{children:"bloqueio de emissão de notas"})," e ",u.jsx("strong",{children:"desativação do CNPJ/MEI"}),"."]})]}),u.jsx("button",{type:"button",onClick:()=>r(!0),disabled:!e?.ok,className:"w-full mt-4 rounded-full text-white font-semibold py-3 px-4 transition-colors disabled:opacity-60",style:{backgroundColor:"var(--govbr-blue)",boxShadow:"var(--pgmei-shadow)"},children:"Pagar Alvará - R$ 75,34"})]})]}):u.jsx(Lo,{})})]})})}export{fs as component};
