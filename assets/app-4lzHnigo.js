import{o as dm,a as um,g as iu,b as hm,p as pm,s as fm,c as mm,f as vm}from"./theme-5r1ANgOa.js";import{D as gm,c as wm,a as ym,s as bm,t as _m,f as xm,b as Fe,A as ws,d as $m}from"./count-installs-BqJ3xqex.js";/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ru=()=>({checkValidity(t){const e=t.input,s={message:"",isValid:!0,invalidKeys:[]};if(!e)return s;let i=!0;if("checkValidity"in e&&(i=e.checkValidity()),i)return s;if(s.isValid=!1,"validationMessage"in e&&(s.message=e.validationMessage),!("validity"in e))return s.invalidKeys.push("customError"),s;for(const r in e.validity){if(r==="valid")continue;const n=r;e.validity[n]&&s.invalidKeys.push(n)}return s}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var nu=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Cm=Object.defineProperty,km=Object.getOwnPropertyDescriptor,ou=t=>{throw TypeError(t)},m=(t,e,s,i)=>{for(var r=i>1?void 0:i?km(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&Cm(e,s,r),r},au=(t,e,s)=>e.has(t)||ou("Cannot "+s),Sm=(t,e,s)=>(au(t,e,"read from private field"),e.get(t)),Lm=(t,e,s)=>e.has(t)?ou("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,s),Am=(t,e,s,i)=>(au(t,e,"write to private field"),e.set(t,s),s);/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const sr=globalThis,Sa=sr.ShadowRoot&&(sr.ShadyCSS===void 0||sr.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,La=Symbol(),Dl=new WeakMap;let lu=class{constructor(e,s,i){if(this._$cssResult$=!0,i!==La)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=s}get styleSheet(){let e=this.o;const s=this.t;if(Sa&&e===void 0){const i=s!==void 0&&s.length===1;i&&(e=Dl.get(s)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&Dl.set(s,e))}return e}toString(){return this.cssText}};const Tm=t=>new lu(typeof t=="string"?t:t+"",void 0,La),gt=(t,...e)=>{const s=t.length===1?t[0]:e.reduce((i,r,n)=>i+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+t[n+1],t[0]);return new lu(s,t,La)},Em=(t,e)=>{if(Sa)t.adoptedStyleSheets=e.map(s=>s instanceof CSSStyleSheet?s:s.styleSheet);else for(const s of e){const i=document.createElement("style"),r=sr.litNonce;r!==void 0&&i.setAttribute("nonce",r),i.textContent=s.cssText,t.appendChild(i)}},Bl=Sa?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let s="";for(const i of e.cssRules)s+=i.cssText;return Tm(s)})(t):t;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:Rm,defineProperty:Pm,getOwnPropertyDescriptor:Mm,getOwnPropertyNames:Om,getOwnPropertySymbols:Im,getPrototypeOf:zm}=Object,Yr=globalThis,Nl=Yr.trustedTypes,Fm=Nl?Nl.emptyScript:"",Dm=Yr.reactiveElementPolyfillSupport,Zs=(t,e)=>t,fr={toAttribute(t,e){switch(e){case Boolean:t=t?Fm:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=t!==null;break;case Number:s=t===null?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch{s=null}}return s}},Aa=(t,e)=>!Rm(t,e),Vl={attribute:!0,type:String,converter:fr,reflect:!1,useDefault:!1,hasChanged:Aa};Symbol.metadata??=Symbol("metadata"),Yr.litPropertyMetadata??=new WeakMap;let os=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,s=Vl){if(s.state&&(s.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((s=Object.create(s)).wrapped=!0),this.elementProperties.set(e,s),!s.noAccessor){const i=Symbol(),r=this.getPropertyDescriptor(e,i,s);r!==void 0&&Pm(this.prototype,e,r)}}static getPropertyDescriptor(e,s,i){const{get:r,set:n}=Mm(this.prototype,e)??{get(){return this[s]},set(o){this[s]=o}};return{get:r,set(o){const a=r?.call(this);n?.call(this,o),this.requestUpdate(e,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Vl}static _$Ei(){if(this.hasOwnProperty(Zs("elementProperties")))return;const e=zm(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Zs("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Zs("properties"))){const s=this.properties,i=[...Om(s),...Im(s)];for(const r of i)this.createProperty(r,s[r])}const e=this[Symbol.metadata];if(e!==null){const s=litPropertyMetadata.get(e);if(s!==void 0)for(const[i,r]of s)this.elementProperties.set(i,r)}this._$Eh=new Map;for(const[s,i]of this.elementProperties){const r=this._$Eu(s,i);r!==void 0&&this._$Eh.set(r,s)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const s=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const r of i)s.unshift(Bl(r))}else e!==void 0&&s.push(Bl(e));return s}static _$Eu(e,s){const i=s.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Em(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,s,i){this._$AK(e,i)}_$ET(e,s){const i=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,i);if(r!==void 0&&i.reflect===!0){const n=(i.converter?.toAttribute!==void 0?i.converter:fr).toAttribute(s,i.type);this._$Em=e,n==null?this.removeAttribute(r):this.setAttribute(r,n),this._$Em=null}}_$AK(e,s){const i=this.constructor,r=i._$Eh.get(e);if(r!==void 0&&this._$Em!==r){const n=i.getPropertyOptions(r),o=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:fr;this._$Em=r;const a=o.fromAttribute(s,n.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,s,i,r=!1,n){if(e!==void 0){const o=this.constructor;if(r===!1&&(n=this[e]),i??=o.getPropertyOptions(e),!((i.hasChanged??Aa)(n,s)||i.useDefault&&i.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,i))))return;this.C(e,s,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,s,{useDefault:i,reflect:r,wrapped:n},o){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??s??this[e]),n!==!0||o!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(s=void 0),this._$AL.set(e,s)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(s){Promise.reject(s)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[r,n]of this._$Ep)this[r]=n;this._$Ep=void 0}const i=this.constructor.elementProperties;if(i.size>0)for(const[r,n]of i){const{wrapped:o}=n,a=this[r];o!==!0||this._$AL.has(r)||a===void 0||this.C(r,void 0,n,a)}}let e=!1;const s=this._$AL;try{e=this.shouldUpdate(s),e?(this.willUpdate(s),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(s)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(s)}willUpdate(e){}_$AE(e){this._$EO?.forEach(s=>s.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(s=>this._$ET(s,this[s])),this._$EM()}updated(e){}firstUpdated(e){}};os.elementStyles=[],os.shadowRootOptions={mode:"open"},os[Zs("elementProperties")]=new Map,os[Zs("finalized")]=new Map,Dm?.({ReactiveElement:os}),(Yr.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ta=globalThis,jl=t=>t,mr=Ta.trustedTypes,Ul=mr?mr.createPolicy("lit-html",{createHTML:t=>t}):void 0,cu="$lit$",ce=`lit$${Math.random().toFixed(9).slice(2)}$`,du="?"+ce,Bm=`<${du}>`,He=document,si=()=>He.createComment(""),ii=t=>t===null||typeof t!="object"&&typeof t!="function",Ea=Array.isArray,Nm=t=>Ea(t)||typeof t?.[Symbol.iterator]=="function",In=`[ 	
\f\r]`,Ws=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Hl=/-->/g,ql=/>/g,Ee=RegExp(`>|${In}(?:([^\\s"'>=/]+)(${In}*=${In}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Yl=/'/g,Wl=/"/g,uu=/^(?:script|style|textarea|title)$/i,Vm=t=>(e,...s)=>({_$litType$:t,strings:e,values:s}),c=Vm(1),pt=Symbol.for("lit-noChange"),C=Symbol.for("lit-nothing"),Kl=new WeakMap,ze=He.createTreeWalker(He,129);function hu(t,e){if(!Ea(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ul!==void 0?Ul.createHTML(e):e}const jm=(t,e)=>{const s=t.length-1,i=[];let r,n=e===2?"<svg>":e===3?"<math>":"",o=Ws;for(let a=0;a<s;a++){const l=t[a];let d,h,u=-1,v=0;for(;v<l.length&&(o.lastIndex=v,h=o.exec(l),h!==null);)v=o.lastIndex,o===Ws?h[1]==="!--"?o=Hl:h[1]!==void 0?o=ql:h[2]!==void 0?(uu.test(h[2])&&(r=RegExp("</"+h[2],"g")),o=Ee):h[3]!==void 0&&(o=Ee):o===Ee?h[0]===">"?(o=r??Ws,u=-1):h[1]===void 0?u=-2:(u=o.lastIndex-h[2].length,d=h[1],o=h[3]===void 0?Ee:h[3]==='"'?Wl:Yl):o===Wl||o===Yl?o=Ee:o===Hl||o===ql?o=Ws:(o=Ee,r=void 0);const f=o===Ee&&t[a+1].startsWith("/>")?" ":"";n+=o===Ws?l+Bm:u>=0?(i.push(d),l.slice(0,u)+cu+l.slice(u)+ce+f):l+ce+(u===-2?a:f)}return[hu(t,n+(t[s]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]};class ri{constructor({strings:e,_$litType$:s},i){let r;this.parts=[];let n=0,o=0;const a=e.length-1,l=this.parts,[d,h]=jm(e,s);if(this.el=ri.createElement(d,i),ze.currentNode=this.el.content,s===2||s===3){const u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(r=ze.nextNode())!==null&&l.length<a;){if(r.nodeType===1){if(r.hasAttributes())for(const u of r.getAttributeNames())if(u.endsWith(cu)){const v=h[o++],f=r.getAttribute(u).split(ce),g=/([.?@])?(.*)/.exec(v);l.push({type:1,index:n,name:g[2],strings:f,ctor:g[1]==="."?Hm:g[1]==="?"?qm:g[1]==="@"?Ym:Wr}),r.removeAttribute(u)}else u.startsWith(ce)&&(l.push({type:6,index:n}),r.removeAttribute(u));if(uu.test(r.tagName)){const u=r.textContent.split(ce),v=u.length-1;if(v>0){r.textContent=mr?mr.emptyScript:"";for(let f=0;f<v;f++)r.append(u[f],si()),ze.nextNode(),l.push({type:2,index:++n});r.append(u[v],si())}}}else if(r.nodeType===8)if(r.data===du)l.push({type:2,index:n});else{let u=-1;for(;(u=r.data.indexOf(ce,u+1))!==-1;)l.push({type:7,index:n}),u+=ce.length-1}n++}}static createElement(e,s){const i=He.createElement("template");return i.innerHTML=e,i}}function ys(t,e,s=t,i){if(e===pt)return e;let r=i!==void 0?s._$Co?.[i]:s._$Cl;const n=ii(e)?void 0:e._$litDirective$;return r?.constructor!==n&&(r?._$AO?.(!1),n===void 0?r=void 0:(r=new n(t),r._$AT(t,s,i)),i!==void 0?(s._$Co??=[])[i]=r:s._$Cl=r),r!==void 0&&(e=ys(t,r._$AS(t,e.values),r,i)),e}class Um{constructor(e,s){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=s}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:s},parts:i}=this._$AD,r=(e?.creationScope??He).importNode(s,!0);ze.currentNode=r;let n=ze.nextNode(),o=0,a=0,l=i[0];for(;l!==void 0;){if(o===l.index){let d;l.type===2?d=new Es(n,n.nextSibling,this,e):l.type===1?d=new l.ctor(n,l.name,l.strings,this,e):l.type===6&&(d=new Wm(n,this,e)),this._$AV.push(d),l=i[++a]}o!==l?.index&&(n=ze.nextNode(),o++)}return ze.currentNode=He,r}p(e){let s=0;for(const i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,s),s+=i.strings.length-2):i._$AI(e[s])),s++}}class Es{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,s,i,r){this.type=2,this._$AH=C,this._$AN=void 0,this._$AA=e,this._$AB=s,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const s=this._$AM;return s!==void 0&&e?.nodeType===11&&(e=s.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,s=this){e=ys(this,e,s),ii(e)?e===C||e==null||e===""?(this._$AH!==C&&this._$AR(),this._$AH=C):e!==this._$AH&&e!==pt&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Nm(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==C&&ii(this._$AH)?this._$AA.nextSibling.data=e:this.T(He.createTextNode(e)),this._$AH=e}$(e){const{values:s,_$litType$:i}=e,r=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=ri.createElement(hu(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(s);else{const n=new Um(r,this),o=n.u(this.options);n.p(s),this.T(o),this._$AH=n}}_$AC(e){let s=Kl.get(e.strings);return s===void 0&&Kl.set(e.strings,s=new ri(e)),s}k(e){Ea(this._$AH)||(this._$AH=[],this._$AR());const s=this._$AH;let i,r=0;for(const n of e)r===s.length?s.push(i=new Es(this.O(si()),this.O(si()),this,this.options)):i=s[r],i._$AI(n),r++;r<s.length&&(this._$AR(i&&i._$AB.nextSibling,r),s.length=r)}_$AR(e=this._$AA.nextSibling,s){for(this._$AP?.(!1,!0,s);e!==this._$AB;){const i=jl(e).nextSibling;jl(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}}class Wr{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,s,i,r,n){this.type=1,this._$AH=C,this._$AN=void 0,this.element=e,this.name=s,this._$AM=r,this.options=n,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=C}_$AI(e,s=this,i,r){const n=this.strings;let o=!1;if(n===void 0)e=ys(this,e,s,0),o=!ii(e)||e!==this._$AH&&e!==pt,o&&(this._$AH=e);else{const a=e;let l,d;for(e=n[0],l=0;l<n.length-1;l++)d=ys(this,a[i+l],s,l),d===pt&&(d=this._$AH[l]),o||=!ii(d)||d!==this._$AH[l],d===C?e=C:e!==C&&(e+=(d??"")+n[l+1]),this._$AH[l]=d}o&&!r&&this.j(e)}j(e){e===C?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class Hm extends Wr{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===C?void 0:e}}class qm extends Wr{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==C)}}class Ym extends Wr{constructor(e,s,i,r,n){super(e,s,i,r,n),this.type=5}_$AI(e,s=this){if((e=ys(this,e,s,0)??C)===pt)return;const i=this._$AH,r=e===C&&i!==C||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,n=e!==C&&(i===C||r);r&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class Wm{constructor(e,s,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=s,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){ys(this,e)}}const Km={I:Es},Xm=Ta.litHtmlPolyfillSupport;Xm?.(ri,Es),(Ta.litHtmlVersions??=[]).push("3.3.2");const Gm=(t,e,s)=>{const i=s?.renderBefore??e;let r=i._$litPart$;if(r===void 0){const n=s?.renderBefore??null;i._$litPart$=r=new Es(e.insertBefore(si(),n),n,void 0,s??{})}return r._$AI(t),r};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ra=globalThis;let ds=class extends os{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const s=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Gm(s,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return pt}};ds._$litElement$=!0,ds.finalized=!0,Ra.litElementHydrateSupport?.({LitElement:ds});const Jm=Ra.litElementPolyfillSupport;Jm?.({LitElement:ds});(Ra.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const R=t=>(e,s)=>{s!==void 0?s.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Zm={attribute:!0,type:String,converter:fr,reflect:!1,hasChanged:Aa},Qm=(t=Zm,e,s)=>{const{kind:i,metadata:r}=s;let n=globalThis.litPropertyMetadata.get(r);if(n===void 0&&globalThis.litPropertyMetadata.set(r,n=new Map),i==="setter"&&((t=Object.create(t)).wrapped=!0),n.set(s.name,t),i==="accessor"){const{name:o}=s;return{set(a){const l=e.get.call(this);e.set.call(this,a),this.requestUpdate(o,l,t,!0,a)},init(a){return a!==void 0&&this.C(o,void 0,t,a),a}}}if(i==="setter"){const{name:o}=s;return function(a){const l=this[o];e.call(this,a),this.requestUpdate(o,l,t,!0,a)}}throw Error("Unsupported decorator location: "+i)};function p(t){return(e,s)=>typeof s=="object"?Qm(t,e,s):((i,r,n)=>{const o=r.hasOwnProperty(n);return r.constructor.createProperty(n,i),o?Object.getOwnPropertyDescriptor(r,n):void 0})(t,e,s)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function D(t){return p({...t,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const pu=(t,e,s)=>(s.configurable=!0,s.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,s),s);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function B(t,e){return(s,i,r)=>{const n=o=>o.renderRoot?.querySelector(t)??null;return pu(s,i,{get(){return n(this)}})}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let t2;function e2(t){return(e,s)=>pu(e,s,{get(){return(this.renderRoot??(t2??=document.createDocumentFragment())).querySelectorAll(t)}})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var s2=gt`
  :host {
    box-sizing: border-box;
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  [hidden],
  :host([hidden]) {
    display: none !important;
  }
`,i2=/;\s+$/;function r2(t){return t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}function Xl(t){const{property:e,value:s,element:i}=t;if(s){let r=i.getAttribute("style")||"";r&&(r.match(i2)||(r+=";"),r+=" ");const n=`${e}: ${s}`;return r.includes(n)?void 0:`${r}${n};`}return null}var ir,$e=class extends ds{constructor(){super(),Lm(this,ir,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(e,s)=>{if(this.internals?.states)try{s?this.internals.states.add(e):this.internals.states.delete(e)}catch(i){if(String(i).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw i}},has:e=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(e)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let t=this.constructor;for(let[e,s]of t.elementProperties)s.default==="inherit"&&s.initial!==void 0&&typeof e=="string"&&this.customStates.set(`initial-${e}-${s.initial}`,!0)}static get styles(){const t=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[s2,...t]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(t,e,s){Sm(this,ir)||(this.constructor.elementProperties.forEach((i,r)=>{i.reflect&&this[r]!=null&&this.initialReflectedProperties.set(r,this[r])}),Am(this,ir,!0)),super.attributeChangedCallback(t,e,s)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,s)=>{t.has(s)&&this[s]==null&&(this[s]=e)})}firstUpdated(t){super.firstUpdated(t),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(e=>{e.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(t){try{super.update(t)}catch(e){if(this.didSSR&&!this.hasUpdated){const s=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});s.error=e,this.dispatchEvent(s)}throw e}}setStyle(t,e){if(!this.style){const s=Xl({property:r2(t),value:e,element:this});s&&this.setAttribute("style",s);return}this.style[t]=e}setStyleProperty(t,e){if(!this.style){const s=Xl({property:t,value:e,element:this});s&&this.setAttribute("style",s);return}this.style.setProperty(t,e)}relayNativeEvent(t,e){t.stopImmediatePropagation(),this.dispatchEvent(new t.constructor(t.type,{...t,...e}))}};ir=new WeakMap;m([p()],$e.prototype,"dir",2);m([p()],$e.prototype,"lang",2);m([p({type:Boolean,reflect:!0,attribute:"did-ssr"})],$e.prototype,"didSSR",2);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var n2=()=>({observedAttributes:["custom-error"],checkValidity(t){const e={message:"",isValid:!0,invalidKeys:[]};return t.customError&&(e.message=t.customError,e.isValid=!1,e.invalidKeys=["customError"]),e}}),at=class extends $e{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=t=>{t.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new nu))},this.handleInteraction=t=>{const e=this.emittedEvents;e.includes(t.type)||e.push(t.type),e.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[n2()]}static get observedAttributes(){const t=new Set(super.observedAttributes||[]);for(const e of this.validators)if(e.observedAttributes)for(const s of e.observedAttributes)t.add(s);return[...t]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(t=>{this.addEventListener?.(t,this.handleInteraction)})}firstUpdated(...t){super.firstUpdated(...t),this.updateValidity()}willUpdate(t){if(t.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),t.has("value")||t.has("disabled")||t.has("defaultValue")){const e=this.value;this.updateFormValue(e)}t.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(t),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(t){if(Array.isArray(t)){if(this.name){const e=new FormData;for(const s of t)e.append(this.name,s);this.setValue(e,e)}}else this.setValue(t,t)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(t){t?this.setAttribute("form",t):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...t){const e=t[0],s=t[1];let i=t[2];i||(i=this.validationTarget),this.internals.setValidity(e,s,i||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){const t=!!this.required,e=this.internals.validity.valid,s=this.hasInteracted;this.customStates.set("required",t),this.customStates.set("optional",!t),this.customStates.set("invalid",!e),this.customStates.set("valid",e),this.customStates.set("user-invalid",!e&&s),this.customStates.set("user-valid",e&&s)}setCustomValidity(t){if(!t){this.customError=null,this.setValidity({});return}this.customError=t,this.setValidity({customError:!0},t,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(t){this.disabled=t,this.updateValidity()}formStateRestoreCallback(t,e){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...t){const[e,s]=t;this.internals.setFormValue(e,s)}get allValidators(){const t=this.constructor.validators||[],e=this.validators||[];return[...t,...e]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}const t=this.allValidators;if(!t?.length)return;const e={customError:!!this.customError},s=this.validationTarget||this.input||void 0;let i="";for(const r of t){const{isValid:n,message:o,invalidKeys:a}=r.checkValidity(this);n||(i||(i=o),a?.length>=0&&a.forEach(l=>e[l]=!0))}i||(i=this.validationMessage),this.setValidity(e,i,s)}};at.formAssociated=!0;m([p({reflect:!0})],at.prototype,"name",2);m([p({type:Boolean})],at.prototype,"disabled",2);m([p({state:!0,attribute:!1})],at.prototype,"valueHasChanged",2);m([p({state:!0,attribute:!1})],at.prototype,"hasInteracted",2);m([p({attribute:"custom-error",reflect:!0})],at.prototype,"customError",2);m([p({attribute:!1,state:!0,type:Object})],at.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gl={small:"s",medium:"m",large:"l"},Jl=new Set;function xi(t,e){e in Gl&&!Jl.has(`${t}:${e}`)&&(Jl.add(`${t}:${e}`),console.warn(`[${t}] size="${e}" is deprecated. Use size="${Gl[e]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Kr=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=s=>{const i=s.target;(this.slotNames.includes("[default]")&&!i.name||i.name&&this.slotNames.includes(i.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(t=>{if(t.nodeType===Node.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===Node.ELEMENT_NODE){const e=t;if(e.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(t){return this.host.querySelector?.(`:scope > [slot="${t}"]`)!==null}test(t,e){return e&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[e]:t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){const t=this.host.shadowRoot;t&&"addEventListener"in t&&t.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){const t=this.host.shadowRoot;t&&"removeEventListener"in t&&t.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $i=gt`
  :host([size='xs']) {
    font-size: var(--wa-font-size-xs);
  }

  :host([size='s']),
  :host([size='small']) {
    font-size: var(--wa-font-size-s);
  }

  :host([size='m']),
  :host([size='medium']) {
    font-size: var(--wa-font-size-m);
  }

  :host([size='l']),
  :host([size='large']) {
    font-size: var(--wa-font-size-l);
  }

  :host([size='xl']) {
    font-size: var(--wa-font-size-xl);
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var o2=gt`
  @layer wa-component {
    :host {
      display: inline-block;

      /* Workaround because Chrome doesn't like :host(:has()) below
       * https://issues.chromium.org/issues/40062355
       * Firefox doesn't like this nested rule, so both are needed */
      &:has(wa-badge) {
        position: relative;
      }
    }

    /* Apply relative positioning only when needed to position wa-badge
     * This avoids creating a new stacking context for every button */
    :host(:has(wa-badge)) {
      position: relative;
    }
  }

  .button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    user-select: none;
    -webkit-user-select: none;
    white-space: nowrap;
    vertical-align: middle;
    transition-property: background, border, box-shadow, color, opacity, transform;
    transition-duration: var(--wa-transition-fast);
    transition-timing-function: var(--wa-transition-easing);
    transform-origin: center;
    cursor: pointer;
    padding: 0 var(--wa-form-control-padding-inline);
    font-family: inherit;
    font-size: inherit;
    font-weight: var(--wa-font-weight-action);
    height: var(--wa-form-control-height);
    width: 100%;

    background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));

    border-color: transparent;
    color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
    border-start-start-radius: var(--_button-start-start-radius, var(--wa-form-control-border-radius));
    border-start-end-radius: var(--_button-start-end-radius, var(--wa-form-control-border-radius));
    border-end-start-radius: var(--_button-end-start-radius, var(--wa-form-control-border-radius));
    border-end-end-radius: var(--_button-end-end-radius, var(--wa-form-control-border-radius));
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
  }

  /* Hover and active transforms */
  .button:not(.disabled):not(.loading) {
    @media (hover: hover) {
      &:hover {
        transform: var(--wa-button-transform-hover);
      }
    }
    &:active {
      transform: var(--wa-button-transform-active);
    }

    @media (prefers-reduced-motion: reduce) {
      &:hover,
      &:active {
        transform: none;
      }
    }
  }

  /* Appearance modifiers */
  :host([appearance='plain']) {
    /* Indentation overrides for grouping */
    margin-inline-start: var(--_button-horizontal-indent);
    margin-block-start: var(--_button-vertical-indent);

    .button {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: transparent;
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
        background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='outlined']) {
    /* Indentation overrides for grouping outlined */
    margin-inline-start: var(--_button-horizontal-indent-outlined);
    margin-block-start: var(--_button-vertical-indent-outlined);

    .button {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: var(--wa-color-border-loud, var(--wa-color-neutral-border-loud));
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
        background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='filled']) {
    /* Indentation overrides for grouping */
    margin-inline-start: var(--_button-horizontal-indent);
    margin-block-start: var(--_button-vertical-indent);

    .button {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal));
      border-color: transparent;
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
        background-color: color-mix(
          in oklab,
          var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
          var(--wa-color-mix-hover)
        );
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='filled-outlined']) {
    /* Indentation overrides for grouping outlined */
    margin-inline-start: var(--_button-horizontal-indent-outlined);
    margin-block-start: var(--_button-vertical-indent-outlined);

    .button {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
        background-color: color-mix(
          in oklab,
          var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
          var(--wa-color-mix-hover)
        );
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='accent']) {
    /* Indentation overrides for grouping */
    margin-inline-start: var(--_button-horizontal-indent);
    margin-block-start: var(--_button-vertical-indent);

    .button {
      color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
      background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));
      border-color: transparent;
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        background-color: color-mix(
          in oklab,
          var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud)),
          var(--wa-color-mix-hover)
        );
      }
    }
    .button:not(.disabled):not(.loading):active {
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud)),
        var(--wa-color-mix-active)
      );
    }
  }

  /* Focus states */
  .button:focus {
    outline: none;
  }

  .button:focus-visible {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Disabled state */
  :host([disabled]) {
    opacity: 0.5;
    cursor: not-allowed;

    /* When disabled, prevent mouse events from bubbling up from children */
    .button {
      pointer-events: none;
    }
  }

  /* Keep it last so Safari doesn't stop parsing this block */
  .button::-moz-focus-inner {
    border: 0;
  }

  /* Icon buttons */
  .button.is-icon-button {
    outline-offset: 2px;
    width: var(--wa-form-control-height);
    aspect-ratio: 1;
  }

  /* Icon buttons with a caret need to grow to fit both the icon and the caret */
  .button.is-icon-button.caret {
    width: auto;
    aspect-ratio: auto;
    min-width: var(--wa-form-control-height);
  }

  /* Pill modifier */
  :host([pill]) .button {
    border-start-start-radius: var(--_button-start-start-radius, var(--wa-border-radius-pill));
    border-start-end-radius: var(--_button-start-end-radius, var(--wa-border-radius-pill));
    border-end-start-radius: var(--_button-end-start-radius, var(--wa-border-radius-pill));
    border-end-end-radius: var(--_button-end-end-radius, var(--wa-border-radius-pill));
  }

  /*
   * Label
   */

  .start,
  .end {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    pointer-events: none;
  }

  .label {
    display: inline-block;
  }

  .is-icon-button .label {
    display: flex;
    justify-content: center;
  }

  .label::slotted(wa-icon) {
    align-self: center;
  }

  /*
   * Caret modifier
   */

  wa-icon[part='caret'] {
    display: flex;
    align-self: center;
    align-items: center;

    &::part(svg) {
      width: 0.875em;
      height: 0.875em;
    }

    .button:has(&) .end {
      display: none;
    }
  }

  /*
   * Loading modifier
   */

  .loading {
    position: relative;
    cursor: wait;

    .start,
    .label,
    .end,
    .caret {
      /* Hidden with opacity, not visibility, so the label stays in the accessibility tree */
      opacity: 0;

      /* Unlike visibility: hidden, opacity leaves the content clickable */
      pointer-events: none;
    }

    wa-spinner {
      --indicator-color: currentColor;
      --track-color: color-mix(in oklab, currentColor, transparent 90%);

      position: absolute;
      font-size: 1em;
      height: 1em;
      width: 1em;
      top: calc(50% - 0.5em);
      left: calc(50% - 0.5em);
    }
  }

  /*
   * Badges
   */

  .button ::slotted(wa-badge) {
    border-color: var(--wa-color-surface-default);
    position: absolute;
    inset-block-start: 0;
    inset-inline-end: 0;
    translate: 50% -50%;
    pointer-events: none;
  }

  :host(:dir(rtl)) ::slotted(wa-badge) {
    translate: -50% -50%;
  }

  /*
  * Button spacing
  */

  slot[name='start']::slotted(*) {
    margin-inline-end: 0.75em;
  }

  slot[name='end']::slotted(*),
  .button:not(.visually-hidden-label) [part='caret'] {
    margin-inline-start: 0.75em;
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var a2=gt`
  :where(:root),
  .wa-neutral,
  :host([variant='neutral']) {
    --wa-color-fill-loud: var(--wa-color-neutral-fill-loud);
    --wa-color-fill-normal: var(--wa-color-neutral-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-neutral-fill-quiet);
    --wa-color-border-loud: var(--wa-color-neutral-border-loud);
    --wa-color-border-normal: var(--wa-color-neutral-border-normal);
    --wa-color-border-quiet: var(--wa-color-neutral-border-quiet);
    --wa-color-on-loud: var(--wa-color-neutral-on-loud);
    --wa-color-on-normal: var(--wa-color-neutral-on-normal);
    --wa-color-on-quiet: var(--wa-color-neutral-on-quiet);
  }

  .wa-brand,
  :host([variant='brand']) {
    --wa-color-fill-loud: var(--wa-color-brand-fill-loud);
    --wa-color-fill-normal: var(--wa-color-brand-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-brand-fill-quiet);
    --wa-color-border-loud: var(--wa-color-brand-border-loud);
    --wa-color-border-normal: var(--wa-color-brand-border-normal);
    --wa-color-border-quiet: var(--wa-color-brand-border-quiet);
    --wa-color-on-loud: var(--wa-color-brand-on-loud);
    --wa-color-on-normal: var(--wa-color-brand-on-normal);
    --wa-color-on-quiet: var(--wa-color-brand-on-quiet);
  }

  .wa-success,
  :host([variant='success']) {
    --wa-color-fill-loud: var(--wa-color-success-fill-loud);
    --wa-color-fill-normal: var(--wa-color-success-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-success-fill-quiet);
    --wa-color-border-loud: var(--wa-color-success-border-loud);
    --wa-color-border-normal: var(--wa-color-success-border-normal);
    --wa-color-border-quiet: var(--wa-color-success-border-quiet);
    --wa-color-on-loud: var(--wa-color-success-on-loud);
    --wa-color-on-normal: var(--wa-color-success-on-normal);
    --wa-color-on-quiet: var(--wa-color-success-on-quiet);
  }

  .wa-warning,
  :host([variant='warning']) {
    --wa-color-fill-loud: var(--wa-color-warning-fill-loud);
    --wa-color-fill-normal: var(--wa-color-warning-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-warning-fill-quiet);
    --wa-color-border-loud: var(--wa-color-warning-border-loud);
    --wa-color-border-normal: var(--wa-color-warning-border-normal);
    --wa-color-border-quiet: var(--wa-color-warning-border-quiet);
    --wa-color-on-loud: var(--wa-color-warning-on-loud);
    --wa-color-on-normal: var(--wa-color-warning-on-normal);
    --wa-color-on-quiet: var(--wa-color-warning-on-quiet);
  }

  .wa-danger,
  :host([variant='danger']) {
    --wa-color-fill-loud: var(--wa-color-danger-fill-loud);
    --wa-color-fill-normal: var(--wa-color-danger-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-danger-fill-quiet);
    --wa-color-border-loud: var(--wa-color-danger-border-loud);
    --wa-color-border-normal: var(--wa-color-danger-border-normal);
    --wa-color-border-quiet: var(--wa-color-danger-border-quiet);
    --wa-color-on-loud: var(--wa-color-danger-on-loud);
    --wa-color-on-normal: var(--wa-color-danger-on-normal);
    --wa-color-on-quiet: var(--wa-color-danger-on-quiet);
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function lt(t,e){const s={waitUntilFirstUpdate:!1,...e};return(i,r)=>{const{update:n}=i,o=Array.isArray(t)?t:[t];i.update=function(a){o.forEach(l=>{const d=l;if(a.has(d)){const h=a.get(d),u=this[d];h!==u&&(!s.waitUntilFirstUpdate||this.hasUpdated)&&this[r](h,u)}}),n.call(this,a)}}}const ko=new Set,ls=new Map;let Xt,Pa="ltr",Ma="en";const fu=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(fu){const t=new MutationObserver(vu);Pa=document.documentElement.dir||"ltr",Ma=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function mu(...t){t.map(e=>{const s=e.$code.toLowerCase();ls.has(s)?ls.set(s,Object.assign(Object.assign({},ls.get(s)),e)):ls.set(s,e),Xt||(Xt=e)}),vu()}function vu(){fu&&(Pa=document.documentElement.dir||"ltr",Ma=document.documentElement.lang||navigator.language),[...ko.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}let l2=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){ko.add(this.host)}hostDisconnected(){ko.delete(this.host)}dir(){return`${this.host.dir||Pa}`.toLowerCase()}lang(){const e=`${this.host.lang||Ma}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return Xt?Xt.$code.toLowerCase():"en"}}getTranslationData(e){var s,i;let r;try{r=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}const n=r.language.toLowerCase(),o=(i=(s=r.region)===null||s===void 0?void 0:s.toLowerCase())!==null&&i!==void 0?i:"",a=ls.get(`${n}-${o}`),l=ls.get(n);return{locale:r,language:n,region:o,primary:a,secondary:l}}exists(e,s){var i;const{primary:r,secondary:n}=this.getTranslationData((i=s.lang)!==null&&i!==void 0?i:this.lang());return s=Object.assign({includeFallback:!1},s),!!(r&&r[e]||n&&n[e]||s.includeFallback&&Xt&&Xt[e])}term(e,...s){const{primary:i,secondary:r}=this.getTranslationData(this.lang());let n;if(i&&i[e])n=i[e];else if(r&&r[e])n=r[e];else if(Xt&&Xt[e])n=Xt[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof n=="function"?n(...s):n}date(e,s){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),s).format(e)}number(e,s){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),s).format(e)}relativeTime(e,s,i){return new Intl.RelativeTimeFormat(this.lang(),i).format(e,s)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gu={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(t,e,s)=>`${t} moved to position ${e} of ${s}`,columns:"Columns",compactPageXOfY:(t,e)=>`${t} of ${e}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:t=>`Create "${t}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:t=>`Enter at least ${t} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:t=>`Enter up to ${t} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:t=>`Filter by ${t}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,heading:"Heading",headingLevel:t=>`Heading ${t}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(t,e)=>`Insert ${t} by ${e} table`,italic:"Italic",jumpBackwardX:t=>`Jump back ${t} pages`,jumpForwardX:t=>`Jump forward ${t} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:t=>t===1?"1 character":`${t} characters`,numCharactersRemaining:t=>t===1?"1 character remaining":`${t} characters remaining`,numOptionsAvailable:t=>t===0?"No options available":t===1?"1 option available":`${t} options available`,numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,numRowsCopied:t=>t===1?"1 row copied":`${t} rows copied`,numRowsSelected:t=>t===1?"1 row selected":`${t} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(t,e,s)=>`${t}, ${e} of ${s}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(t,e)=>`Page ${t} of ${e}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:t=>t===1?"Select a range no longer than 1 day":`Select a range no longer than ${t} days`,rangeTooShort:t=>t===1?"Select a range at least 1 day long":`Select a range at least ${t} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(t,e)=>`${t} rows, ${e} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(t,e)=>`${t} of ${e}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:t=>`Selected: ${t}`,selectedRangeLabel:t=>`Selected range: ${t}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(t,e)=>`Showing ${t} of ${e} rows`,showingXtoYofZ:(t,e,s)=>`${t}–${e} of ${s}`,showPassword:"Show password",slideNum:t=>`Slide ${t}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(t,e)=>`Step ${t} of ${e}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:t=>t===1?"1 suggestion available":`${t} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:t=>`${t} added`,tagAlreadyAdded:t=>`${t} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:t=>`${t} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:t=>t===1?"Add at least 1 tag":`Add at least ${t} tags`,tooManyTags:t=>t===1?"Add no more than 1 tag":`Add no more than ${t} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};mu(gu);var c2=gu;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ci=class extends l2{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};mu(c2);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Gt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4},ki=t=>(...e)=>({_$litDirective$:t,values:e});let Si=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,s,i){this._$Ct=e,this._$AM=s,this._$Ci=i}_$AS(e,s){return this.update(e,s)}update(e,s){return this.render(...s)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const T=ki(class extends Si{constructor(t){if(super(t),t.type!==Gt.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(i=>i!=="")));for(const i in e)e[i]&&!this.nt?.has(i)&&this.st.add(i);return this.render(e)}const s=t.element.classList;for(const i of this.st)i in e||(s.remove(i),this.st.delete(i));for(const i in e){const r=!!e[i];r===this.st.has(i)||this.nt?.has(i)||(r?(s.add(i),this.st.add(i)):(s.remove(i),this.st.delete(i)))}return pt}});/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const q=t=>t??C;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const wu=Symbol.for(""),d2=t=>{if(t?.r===wu)return t?._$litStatic$},Zl=(t,...e)=>({_$litStatic$:e.reduce((s,i,r)=>s+(n=>{if(n._$litStatic$!==void 0)return n._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${n}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(i)+t[r+1],t[0]),r:wu}),Ql=new Map,u2=t=>(e,...s)=>{const i=s.length;let r,n;const o=[],a=[];let l,d=0,h=!1;for(;d<i;){for(l=e[d];d<i&&(n=s[d],(r=d2(n))!==void 0);)l+=r+e[++d],h=!0;d!==i&&a.push(n),o.push(l),d++}if(d===i&&o.push(e[i]),h){const u=o.join("$$lit$$");(e=Ql.get(u))===void 0&&(o.raw=o,Ql.set(u,e=o)),s=a}return t(e,...s)},zn=u2(c);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var F=class extends at{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new Kr(this,"[default]","start","end"),this.localize=new Ci(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,ru()]}handleSizeChange(){xi(this.localName,this.size)}constructLightDOMButton(){const t=document.createElement("button");for(const e of this.attributes)e.name!=="style"&&t.setAttribute(e.name,e.value);return t.type=this.type,t.style.position="absolute !important",t.style.width="0 !important",t.style.height="0 !important",t.style.clipPath="inset(50%) !important",t.style.overflow="hidden !important",t.style.whiteSpace="nowrap !important",this.name&&(t.name=this.name),t.value=this.value||"",t}handleClick(t){if(this.disabled||this.loading){t.preventDefault(),t.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let s=!1;const i=()=>{if(s||(s=!0,window.removeEventListener("click",r),t.defaultPrevented))return;const n=this.constructLightDOMButton();this.parentElement?.append(n),n.click(),n.remove()},r=n=>{n===t&&i()};window.addEventListener("click",r),setTimeout(i)}handleInvalid(){this.dispatchEvent(new nu)}handleLabelSlotChange(){const t=this.labelSlot.assignedNodes({flatten:!0});let e=!1,s=!1,i=!1,r=!1;[...t].forEach(n=>{if(n.nodeType===Node.ELEMENT_NODE){const o=n;o.localName==="wa-icon"?(s=!0,e||(e=o.label!==void 0)):r=!0}else n.nodeType===Node.TEXT_NODE&&(n.textContent?.trim()||"").length>0&&(i=!0)}),this.isIconButton=s&&!i&&!r,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!e&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...t){}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}render(){const t=this.isLink(),e=t?Zl`a`:Zl`button`;return zn`
      <${e}
        part="base button"
        class=${T({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${q(t?void 0:this.disabled)}
        type=${q(t?void 0:this.type)}
        title=${this.title}
        name=${q(t?void 0:this.name)}
        value=${q(t?void 0:this.value)}
        href=${q(t?this.href:void 0)}
        target=${q(t?this.target:void 0)}
        download=${q(t?this.download:void 0)}
        rel=${q(t&&this.rel?this.rel:void 0)}
        role=${q(t?void 0:"button")}
        aria-disabled=${q(t&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?zn`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?zn`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${e}>
    `}};F.shadowRootOptions={...at.shadowRootOptions,delegatesFocus:!0};F.css=[o2,a2,$i];m([B(".button")],F.prototype,"button",2);m([B("slot:not([name])")],F.prototype,"labelSlot",2);m([D()],F.prototype,"invalid",2);m([D()],F.prototype,"isIconButton",2);m([p()],F.prototype,"title",2);m([p({reflect:!0})],F.prototype,"variant",2);m([p({reflect:!0})],F.prototype,"appearance",2);m([p({reflect:!0})],F.prototype,"size",2);m([lt("size")],F.prototype,"handleSizeChange",1);m([p({attribute:"with-caret",type:Boolean,reflect:!0})],F.prototype,"withCaret",2);m([p({attribute:"with-start",type:Boolean})],F.prototype,"withStart",2);m([p({attribute:"with-end",type:Boolean})],F.prototype,"withEnd",2);m([p({type:Boolean})],F.prototype,"disabled",2);m([p({type:Boolean,reflect:!0})],F.prototype,"loading",2);m([p({type:Boolean,reflect:!0})],F.prototype,"pill",2);m([p()],F.prototype,"type",2);m([p({reflect:!0})],F.prototype,"name",2);m([p({reflect:!0})],F.prototype,"value",2);m([p({reflect:!0})],F.prototype,"href",2);m([p()],F.prototype,"target",2);m([p()],F.prototype,"rel",2);m([p()],F.prototype,"download",2);m([p({attribute:"formaction"})],F.prototype,"formAction",2);m([p({attribute:"formenctype"})],F.prototype,"formEnctype",2);m([p({attribute:"formmethod"})],F.prototype,"formMethod",2);m([p({attribute:"formnovalidate",type:Boolean})],F.prototype,"formNoValidate",2);m([p({attribute:"formtarget"})],F.prototype,"formTarget",2);m([lt("disabled",{waitUntilFirstUpdate:!0})],F.prototype,"handleDisabledChange",1);m([lt("href")],F.prototype,"handleHrefChange",1);m([lt("loading",{waitUntilFirstUpdate:!0})],F.prototype,"handleLoadingChange",1);F=m([R("wa-button")],F);F.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var h2=gt`
  :host {
    --track-width: 2px;
    --track-color: var(--wa-color-neutral-fill-normal);
    --indicator-color: var(--wa-color-brand-fill-loud);
    --speed: 2s;
    --size: 1em;

    /*
      Resizing a spinner element using anything but font-size will break the animation because the animation uses em
      units. Therefore, if a spinner is used in a flex container without \`flex: none\` applied, the spinner can
      grow/shrink and break the animation. The use of \`flex: none\` on the host element prevents this by always having
      the spinner sized according to its actual dimensions.
    */
    flex: none;
    display: inline-flex;
    width: var(--size);
    height: var(--size);
  }

  svg {
    width: 100%;
    height: 100%;
    aspect-ratio: 1;
    animation: spin var(--speed) linear infinite;
  }

  .track,
  .indicator {
    --radius: calc(var(--size) / 2 - var(--track-width) / 2);
    --circumference: calc(var(--radius) * 2 * 3.141592654);

    cx: calc(var(--size) / 2);
    cy: calc(var(--size) / 2);
    r: var(--radius);
    fill: none;
    stroke-width: var(--track-width);
  }

  .track {
    stroke: var(--track-color);
  }

  .indicator {
    stroke: var(--indicator-color);
    stroke-linecap: round;
    stroke-dasharray: calc(0.597 * var(--circumference)), calc(0.796 * var(--circumference));
    stroke-dashoffset: calc(-0.04 * var(--circumference));
    animation: dash 1.5s ease-in-out infinite;
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes dash {
    0% {
      stroke-dasharray: calc(0.008 * var(--circumference)), calc(1.194 * var(--circumference));
      stroke-dashoffset: 0;
    }
    50% {
      stroke-dasharray: calc(0.716 * var(--circumference)), calc(1.194 * var(--circumference));
      stroke-dashoffset: calc(-0.278 * var(--circumference));
    }
    100% {
      stroke-dasharray: calc(0.716 * var(--circumference)), calc(1.194 * var(--circumference));
      stroke-dashoffset: calc(-0.987 * var(--circumference));
    }
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var So=class extends $e{constructor(){super(...arguments),this.localize=new Ci(this)}render(){return c`
      <svg
        part="base spinner"
        role="progressbar"
        aria-label=${this.localize.term("loading")}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle class="track" />
        <circle class="indicator" />
      </svg>
    `}};So.css=h2;So=m([R("wa-spinner")],So);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var p2=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var f2=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var m2=gt`
  :host {
    --primary-color: currentColor;
    --primary-opacity: 1;
    --secondary-color: currentColor;
    --secondary-opacity: 0.4;
    --rotate-angle: 0deg;

    box-sizing: content-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    vertical-align: -0.125em;
  }

  /* #region Canvas — the box the icon is centered within (mirrors Font Awesome's icon canvas). Orthogonal to font-size. */

  /* Fixed width (default): 1.25em × 1em (20 × 16px) */
  :host(:not([canvas])),
  :host([canvas='fixed']) {
    width: 1.25em;
    height: 1em;
    min-width: 1.25em; /* <-- this is what Safari respects for intrinsic */
    min-height: 1em;
  }

  /* Auto: hug the icon's width. \`auto-width\` is the deprecated alias for canvas="auto". */
  :host([canvas='auto']),
  :host([auto-width]:not([canvas])) {
    width: auto;
    height: 1em;
  }

  /* Square: 1.25em × 1.25em (20 × 20px) */
  :host([canvas='square']) {
    width: 1.25em;
    height: 1.25em;
    min-width: 1.25em;
    min-height: 1.25em;
  }

  /* Roomy: 1.5em × 1.5em (24 × 24px) */
  :host([canvas='roomy']) {
    width: 1.5em;
    height: 1.5em;
    min-width: 1.5em;
    min-height: 1.5em;
  }

  /* #endregion */

  svg {
    /* NOTE: Avoid setting fill here. A stylesheet rule beats SVG presentation attributes, breaking stroke-based
       libraries like Lucide (fill="none" stroke="currentColor") and attribute-based mutators (issue #1733). The default
       library applies fill="currentColor" in its mutator instead. */
    height: 1em;
    overflow: visible;
    width: auto;

    /* Duotone colors with path-specific opacity fallback */
    path[data-duotone-primary] {
      color: var(--primary-color);
      opacity: var(--path-opacity, var(--primary-opacity));
    }

    path[data-duotone-secondary] {
      color: var(--secondary-color);
      opacity: var(--path-opacity, var(--secondary-opacity));
    }
  }

  /* Rotation */
  :host([rotate]) {
    transform: rotate(var(--rotate-angle, 0deg));
  }

  /* Flipping */
  :host([flip='x']) {
    transform: scaleX(-1);
  }
  :host([flip='y']) {
    transform: scaleY(-1);
  }
  :host([flip='both']) {
    transform: scale(-1, -1);
  }

  /* Rotation and Flipping combined */
  :host([rotate][flip='x']) {
    transform: rotate(var(--rotate-angle, 0deg)) scaleX(-1);
  }
  :host([rotate][flip='y']) {
    transform: rotate(var(--rotate-angle, 0deg)) scaleY(-1);
  }
  :host([rotate][flip='both']) {
    transform: rotate(var(--rotate-angle, 0deg)) scale(-1, -1);
  }

  /* #region Animations — ported from Font Awesome 7.3 (--fa-* props mapped to wa-icon's --* names) */

  :host([animation='beat']) {
    animation-name: beat;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='bounce']) {
    animation-name: bounce;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
  }

  :host([animation='fade']) {
    animation-name: fade;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='beat-fade']) {
    animation-name: beat-fade;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='flip']) {
    animation-name: flip;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1.5s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='flip-360']) {
    animation-name: flip-360;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='shake']) {
    animation-name: shake;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.75s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='spin']) {
    animation-name: spin;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 2s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-pulse']) {
    animation-name: spin;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, steps(8));
  }

  /* spin-reverse is FA's reverse modifier expressed as a standalone value; reverse any spin via --animation-direction: reverse */
  :host([animation='spin-reverse']) {
    animation-name: spin;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, reverse);
    animation-duration: var(--animation-duration, 2s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-snap']) {
    animation-name: spin-snap;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 3s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-snap-4']) {
    animation-name: spin-snap-4;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 2.4s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-snap-8']) {
    animation-name: spin-snap-8;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 4s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='buzz']) {
    animation-name: buzz;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.6s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='wag']) {
    animation-name: wag;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.9s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-out);
    transform-origin: bottom center;
  }

  :host([animation='float']) {
    animation-name: float;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 3s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
    will-change: transform;
  }

  :host([animation='swing']) {
    animation-name: swing;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1.2s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-out);
    transform-origin: top center;
  }

  :host([animation='jello']) {
    animation-name: jello;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.9s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-out);
  }

  @media (prefers-reduced-motion: reduce) {
    :host([animation='beat']),
    :host([animation='bounce']),
    :host([animation='fade']),
    :host([animation='beat-fade']),
    :host([animation='flip']),
    :host([animation='flip-360']),
    :host([animation='shake']),
    :host([animation='spin']),
    :host([animation='spin-pulse']),
    :host([animation='spin-reverse']),
    :host([animation='spin-snap']),
    :host([animation='spin-snap-4']),
    :host([animation='spin-snap-8']),
    :host([animation='buzz']),
    :host([animation='wag']),
    :host([animation='float']),
    :host([animation='swing']),
    :host([animation='jello']) {
      animation: none !important;
      transition: none !important;
    }
  }

  /* #endregion */

  /* #region Keyframes — ported verbatim from Font Awesome 7.3 */

  @keyframes beat {
    0% {
      transform: scale(1);
    }
    25% {
      transform: scale(calc(1.25 * var(--beat-scale, 1.25)));
    }
    45% {
      transform: scale(calc(1.22 * var(--beat-scale, 1.22)));
    }
    65% {
      transform: scale(calc(1.25 * var(--beat-scale, 1.25)));
    }
    90% {
      transform: scale(1);
    }
  }

  @keyframes bounce {
    0% {
      transform: scale(1, 1) translateY(0);
      /* No fallback by design (ported from FA 7.3): the first segment uses the user's --animation-timing or the CSS
         initial ease, while the explicit cubic-beziers on later stops drive the bounce physics. */
      animation-timing-function: var(--animation-timing);
    }
    14% {
      transform: scale(var(--bounce-start-scale-x, 1.06), var(--bounce-start-scale-y, 0.94))
        translateY(var(--bounce-anticipation, 3px));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    32% {
      transform: scale(var(--bounce-jump-scale-x, 0.94), var(--bounce-jump-scale-y, 1.12))
        translateY(calc(-1 * var(--bounce-height, 0.5em)));
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    52% {
      transform: scale(1, 1) translateY(calc(-1 * var(--bounce-height, 0.5em) * 1.1));
      animation-timing-function: cubic-bezier(0.5, 0, 1, 0.5);
    }
    70% {
      transform: scale(var(--bounce-land-scale-x, 1.06), var(--bounce-land-scale-y, 0.92)) translateY(0);
      animation-timing-function: cubic-bezier(0.33, 0.33, 0.66, 1);
    }
    85% {
      transform: scale(0.98, 1.04) translateY(calc(-2px * var(--bounce-rebound, 1)));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: scale(1, 1) translateY(0);
    }
  }

  @keyframes fade {
    0% {
      opacity: 1;
      transform: scale(1);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    40% {
      opacity: var(--fade-opacity, 0.4);
      transform: scale(0.98);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes beat-fade {
    0% {
      opacity: var(--beat-fade-opacity, 0.4);
      transform: scale(1);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    25% {
      opacity: calc(var(--beat-fade-opacity, 0.4) + 0.4);
      transform: scale(var(--beat-fade-scale, 1.28));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    45% {
      opacity: 1;
      transform: scale(var(--beat-fade-scale, 1.25));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    65% {
      opacity: calc(var(--beat-fade-opacity, 0.4) + 0.4);
      transform: scale(var(--beat-fade-scale, 1.28));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    100% {
      opacity: var(--beat-fade-opacity, 0.4);
      transform: scale(1);
    }
  }

  @keyframes flip {
    0% {
      transform: perspective(2em) scale(1) rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    8% {
      transform: perspective(2em) scale(var(--flip-anticipation-scale, 0.95))
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    35% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), calc(var(--flip-angle, -360deg) * 0.6));
      animation-timing-function: linear;
    }
    65% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), calc(var(--flip-angle, -360deg) * 0.5));
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    92% {
      transform: perspective(2em) scale(1)
        rotate3d(
          var(--flip-x, 0),
          var(--flip-y, 1),
          var(--flip-z, 0),
          calc(var(--flip-angle, -360deg) * var(--flip-overshoot, 1.04))
        );
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), var(--flip-angle, -360deg));
    }
  }

  @keyframes flip-360 {
    0% {
      transform: perspective(2em) scale(1) rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    8% {
      transform: perspective(2em) scale(var(--flip-anticipation-scale, 0.95))
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    50% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), calc(var(--flip-angle, -360deg) * 0.6));
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    80% {
      transform: perspective(2em) scale(1)
        rotate3d(
          var(--flip-x, 0),
          var(--flip-y, 1),
          var(--flip-z, 0),
          calc(var(--flip-angle, -360deg) * var(--flip-overshoot, 1.04))
        );
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), var(--flip-angle, -360deg));
    }
  }

  @keyframes shake {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
    }
    8% {
      transform: rotate(35deg) translateX(1px);
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    20% {
      transform: rotate(-22deg) translateX(-1px);
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    35% {
      transform: rotate(15deg) translateX(1px);
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    50% {
      transform: rotate(-9deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    65% {
      transform: rotate(5deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    78% {
      transform: rotate(-3deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    90% {
      transform: rotate(1deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    100% {
      transform: rotate(0deg);
    }
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-snap {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    12% {
      transform: rotate(60deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    16.67% {
      transform: rotate(60deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    28.67% {
      transform: rotate(120deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    33.33% {
      transform: rotate(120deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    45.33% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    50% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    62% {
      transform: rotate(240deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    66.67% {
      transform: rotate(240deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    78.67% {
      transform: rotate(300deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    83.33% {
      transform: rotate(300deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    95.33% {
      transform: rotate(360deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-snap-4 {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    15% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    25% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    40% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    50% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    65% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    75% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    90% {
      transform: rotate(360deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-snap-8 {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    9% {
      transform: rotate(45deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    12.5% {
      transform: rotate(45deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    21.5% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    25% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    34% {
      transform: rotate(135deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    37.5% {
      transform: rotate(135deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    46.5% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    50% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    59% {
      transform: rotate(225deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    62.5% {
      transform: rotate(225deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    71.5% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    75% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    84% {
      transform: rotate(315deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    87.5% {
      transform: rotate(315deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    96.5% {
      transform: rotate(360deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes buzz {
    0% {
      transform: translateX(0) rotate(0deg);
      animation-timing-function: cubic-bezier(0.1, 0, 0.9, 1);
    }
    5% {
      transform: translateX(var(--buzz-distance, 4px)) rotate(0.5deg);
    }
    10% {
      transform: translateX(calc(-1 * var(--buzz-distance, 4px))) rotate(-0.5deg);
    }
    15% {
      transform: translateX(var(--buzz-distance, 4px)) rotate(0.3deg);
    }
    20% {
      transform: translateX(calc(-1 * var(--buzz-distance, 4px))) rotate(-0.3deg);
    }
    25% {
      transform: translateX(calc(var(--buzz-distance, 4px) * 0.7)) rotate(0.2deg);
    }
    30% {
      transform: translateX(calc(-1 * var(--buzz-distance, 4px) * 0.7)) rotate(-0.2deg);
    }
    35% {
      transform: translateX(calc(var(--buzz-distance, 4px) * 0.4)) rotate(0.1deg);
    }
    40% {
      transform: translateX(0) rotate(0deg);
    }
    100% {
      transform: translateX(0) rotate(0deg);
    }
  }

  @keyframes wag {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
    }
    12% {
      transform: rotate(var(--wag-angle, 12deg));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    24% {
      transform: rotate(2deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
    }
    36% {
      transform: rotate(calc(var(--wag-angle, 12deg) * 0.85));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    48% {
      transform: rotate(1deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
    }
    58% {
      transform: rotate(calc(var(--wag-angle, 12deg) * 0.6));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    68% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(0deg);
    }
  }

  @keyframes float {
    0% {
      transform: translateY(0) translateX(0) rotate(0deg)
        scale(var(--float-squash-x, 1.02), var(--float-squash-y, 0.98));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    15% {
      transform: translateY(calc(-0.4 * var(--float-height, 6px))) translateX(var(--float-drift, 1px))
        rotate(var(--float-tilt, 1deg)) scale(1, 1);
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    35% {
      transform: translateY(calc(-1 * var(--float-height, 6px))) translateX(0) rotate(0deg)
        scale(var(--float-stretch-x, 0.98), var(--float-stretch-y, 1.03));
      animation-timing-function: cubic-bezier(0.5, 0, 0.5, 0);
    }
    50% {
      transform: translateY(calc(-0.92 * var(--float-height, 6px))) translateX(calc(-0.5 * var(--float-drift, 1px)))
        rotate(calc(-0.5 * var(--float-tilt, 1deg))) scale(0.995, 1.01);
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    70% {
      transform: translateY(calc(-0.3 * var(--float-height, 6px))) translateX(calc(-1 * var(--float-drift, 1px)))
        rotate(calc(-1 * var(--float-tilt, 1deg))) scale(1, 1);
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    90% {
      transform: translateY(calc(0.05 * var(--float-height, 6px))) translateX(0) rotate(0deg)
        scale(var(--float-squash-x, 1.02), var(--float-squash-y, 0.98));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: translateY(0) translateX(0) rotate(0deg)
        scale(var(--float-squash-x, 1.02), var(--float-squash-y, 0.98));
    }
  }

  @keyframes swing {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
    }
    8% {
      transform: rotate(var(--swing-angle, 22deg));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    18% {
      transform: rotate(calc(-1 * var(--swing-angle, 22deg) * 0.85));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    28% {
      transform: rotate(calc(var(--swing-angle, 22deg) * 0.65));
      animation-timing-function: cubic-bezier(0.35, 0, 0.65, 1);
    }
    38% {
      transform: rotate(calc(-1 * var(--swing-angle, 22deg) * 0.45));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    48% {
      transform: rotate(calc(var(--swing-angle, 22deg) * 0.25));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    56% {
      transform: rotate(calc(-1 * var(--swing-angle, 22deg) * 0.1));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    64% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(0deg);
    }
  }

  @keyframes jello {
    0% {
      transform: scale(1, 1);
      animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
    }
    12% {
      transform: scale(var(--jello-scale-x, 1.15), calc(2 - var(--jello-scale-x, 1.15)));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    24% {
      transform: scale(calc(2 - var(--jello-scale-y, 1.12)), var(--jello-scale-y, 1.12));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    36% {
      transform: scale(
        calc(1 + (var(--jello-scale-x, 1.15) - 1) * 0.5),
        calc(2 - (1 + (var(--jello-scale-x, 1.15) - 1) * 0.5))
      );
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    48% {
      transform: scale(
        calc(2 - (1 + (var(--jello-scale-y, 1.12) - 1) * 0.3)),
        calc(1 + (var(--jello-scale-y, 1.12) - 1) * 0.3)
      );
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    58% {
      transform: scale(1.02, 0.98);
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    68% {
      transform: scale(1, 1);
    }
    100% {
      transform: scale(1, 1);
    }
  }

  /* #endregion */
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Fn="",Dn="";function vr(){return Fn||(Fn=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),Fn}function yu(){return Dn||(Dn=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),Dn}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var v2="",Lo="";function g2(){return v2.replace(/\/$/,"")}function w2(t){Lo=t}function y2(){if(!Lo){const t=document.querySelector("[data-fa-kit-code]");t&&w2(t.getAttribute("data-fa-kit-code")||"")}return Lo}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var tc="7.3.0";function bu(t,e,s){let i="solid";return e==="chisel"&&(i="chisel-regular"),e==="etch"&&(i="etch-solid"),e==="graphite"&&(i="graphite-thin"),e==="jelly"&&(i="jelly-regular",s==="duo-regular"&&(i="jelly-duo-regular"),s==="fill-regular"&&(i="jelly-fill-regular")),e==="jelly-duo"&&(i="jelly-duo-regular"),e==="jelly-fill"&&(i="jelly-fill-regular"),e==="notdog"&&(s==="solid"&&(i="notdog-solid"),s==="duo-solid"&&(i="notdog-duo-solid")),e==="notdog-duo"&&(i="notdog-duo-solid"),e==="slab"&&((s==="solid"||s==="regular")&&(i="slab-regular"),s==="press-regular"&&(i="slab-press-regular")),e==="slab-press"&&(i="slab-press-regular"),e==="slab-duo"&&(i="slab-duo-regular"),e==="slab-press-duo"&&(i="slab-press-duo-regular"),e==="thumbprint"&&(i="thumbprint-light"),e==="utility"&&(i="utility-semibold"),e==="utility-duo"&&(i="utility-duo-semibold"),e==="utility-fill"&&(i="utility-fill-semibold"),e==="whiteboard"&&(i="whiteboard-semibold"),e==="mosaic"&&(i="mosaic-solid"),e==="pixel"&&(i="pixel-regular"),e==="vellum"&&(i="vellum-solid"),e==="classic"&&(s==="thin"&&(i="thin"),s==="light"&&(i="light"),s==="regular"&&(i="regular"),s==="solid"&&(i="solid")),e==="duotone"&&(s==="thin"&&(i="duotone-thin"),s==="light"&&(i="duotone-light"),s==="regular"&&(i="duotone-regular"),s==="solid"&&(i="duotone")),e==="sharp"&&(s==="thin"&&(i="sharp-thin"),s==="light"&&(i="sharp-light"),s==="regular"&&(i="sharp-regular"),s==="solid"&&(i="sharp-solid")),e==="sharp-duotone"&&(s==="thin"&&(i="sharp-duotone-thin"),s==="light"&&(i="sharp-duotone-light"),s==="regular"&&(i="sharp-duotone-regular"),s==="solid"&&(i="sharp-duotone-solid")),e==="brands"&&(i="brands"),i}function b2(t,e,s){const i=bu(t,e,s),r=g2();if(r)return`${r}/${i}/${t}.svg`;const n=y2();return n.length>0?`https://ka-p.fontawesome.com/releases/v${tc}/svgs/${i}/${t}.svg?token=${encodeURIComponent(n)}`:`https://ka-f.fontawesome.com/releases/v${tc}/svgs/${i}/${t}.svg`}var _2={name:"default",resolver:(t,e,s)=>b2(t,e||vr(),s||yu()),mutator:(t,e)=>{if(t.hasAttribute("fill")||t.setAttribute("fill","currentColor"),e&&!t.hasAttribute("data-duotone-initialized")){const s=e.family||vr(),{variant:i}=e;if(s==="duotone"||s==="sharp-duotone"||s==="notdog-duo"||s==="notdog"&&i==="duo-solid"||s==="jelly-duo"||s==="jelly"&&i==="duo-regular"||s==="utility-duo"||s==="slab-duo"||s==="slab-press-duo"||s==="thumbprint"){const r=[...t.querySelectorAll("path")],n=r.find(a=>!a.hasAttribute("opacity")),o=r.find(a=>a.hasAttribute("opacity"));if(!n||!o)return;if(n.setAttribute("data-duotone-primary",""),o.setAttribute("data-duotone-secondary",""),e.swapOpacity&&n&&o){const a=o.getAttribute("opacity")||"0.4";n.style.setProperty("--path-opacity",a),o.style.setProperty("--path-opacity","1")}t.setAttribute("data-duotone-initialized","")}}}},x2=_2;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $2={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function C2(t){return`data:image/svg+xml,${encodeURIComponent(t)}`}var Bi={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},ec=new Map,k2={name:"system",resolver:(t,e="classic",s="solid")=>{const i=a=>{const l=a?.[s]?.[t]??(Bi[s]??Bi.solid)[t]??Bi.regular[t]??Bi.regular["circle-question"];return l?C2(l):""},r=bu(t,vr(),yu()),n=$2[r];if(!n)return i();let o=ec.get(r);return o||(o=n().then(a=>a.default,()=>{}),ec.set(r,o)),o.then(i)},mutator:t=>{t.hasAttribute("fill")||t.setAttribute("fill","currentColor")}},S2=k2;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var L2=[x2,S2],_u=new Set;function A2(t){_u.add(t)}function T2(t){_u.delete(t)}function Bn(t){return L2.find(e=>e.name===t)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{I:E2}=Km,sc=t=>t,R2=(t,e)=>t?._$litType$!==void 0,P2=t=>t.strings===void 0,ic=()=>document.createComment(""),Ks=(t,e,s)=>{const i=t._$AA.parentNode,r=e===void 0?t._$AB:e._$AA;if(s===void 0){const n=i.insertBefore(ic(),r),o=i.insertBefore(ic(),r);s=new E2(n,o,t,t.options)}else{const n=s._$AB.nextSibling,o=s._$AM,a=o!==t;if(a){let l;s._$AQ?.(t),s._$AM=t,s._$AP!==void 0&&(l=t._$AU)!==o._$AU&&s._$AP(l)}if(n!==r||a){let l=s._$AA;for(;l!==n;){const d=sc(l).nextSibling;sc(i).insertBefore(l,r),l=d}}}return s},Re=(t,e,s=t)=>(t._$AI(e,s),t),M2={},Oa=(t,e=M2)=>t._$AH=e,O2=t=>t._$AH,Nn=t=>{t._$AR(),t._$AA.remove()};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xs=Symbol(),Ni=Symbol(),Vn,jn=new Map,Z=class extends $e{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(t,e)=>{let s;if(e?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=c`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,await this.updateComplete;const i=this.shadowRoot.querySelector("[part='svg']");return typeof e.mutator=="function"&&e.mutator(i,this),this.svg}try{if(s=await fetch(t,{mode:"cors"}),!s.ok)return s.status===410?Xs:Ni}catch{return Ni}try{const i=document.createElement("div");i.innerHTML=await s.text();const r=i.firstElementChild;if(r?.tagName?.toLowerCase()!=="svg")return Xs;Vn||(Vn=new DOMParser);const o=Vn.parseFromString(r.outerHTML,"text/html").body.querySelector("svg");return o?(o.part.add("svg"),document.adoptNode(o)):Xs}catch{return Xs}}}connectedCallback(){super.connectedCallback(),A2(this)}firstUpdated(t){super.firstUpdated(t),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),T2(this)}async getIconSource(){const t=Bn(this.library),e=this.family||vr();if(this.name&&t){const s=this.canvas==="auto"||this.autoWidth;let i;try{i=await t.resolver(this.name,e,this.variant,s)}catch{i=void 0}return{url:i,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){const{url:t,fromLibrary:e}=await this.getIconSource(),s=e?Bn(this.library):void 0;if(!t){this.svg=null;return}let i=jn.get(t);i||(i=this.resolveIcon(t,s),jn.set(t,i));const r=await i;r===Ni&&jn.delete(t);const n=await this.getIconSource();if(t===n.url){if(R2(r)){this.svg=r;return}switch(r){case Ni:case Xs:this.svg=null,this.dispatchEvent(new p2);break;default:this.svg=r.cloneNode(!0),s?.mutator?.(this.svg,this),this.dispatchEvent(new f2)}}}willUpdate(t){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(t)}updated(t){super.updated(t);const e=Bn(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);const s=this.shadowRoot?.querySelector("svg");s&&e?.mutator?.(s,this)}render(){return this.hasUpdated?this.svg:c`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};Z.css=m2;m([D()],Z.prototype,"svg",2);m([p({reflect:!0})],Z.prototype,"name",2);m([p({reflect:!0})],Z.prototype,"family",2);m([p({reflect:!0})],Z.prototype,"variant",2);m([p({reflect:!0})],Z.prototype,"canvas",2);m([p({attribute:"auto-width",type:Boolean,reflect:!0})],Z.prototype,"autoWidth",2);m([p({attribute:"swap-opacity",type:Boolean,reflect:!0})],Z.prototype,"swapOpacity",2);m([p()],Z.prototype,"src",2);m([p()],Z.prototype,"label",2);m([p({reflect:!0})],Z.prototype,"library",2);m([p({type:Number,reflect:!0})],Z.prototype,"rotate",2);m([p({type:String,reflect:!0})],Z.prototype,"flip",2);m([p({type:String,reflect:!0})],Z.prototype,"animation",2);m([lt("label")],Z.prototype,"handleLabelChange",1);m([lt(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],Z.prototype,"setIcon",1);Z=m([R("wa-icon")],Z);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var I2=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function xu(t,e){const s=t.metaKey||t.ctrlKey||t.shiftKey||t.altKey;t.key==="Enter"&&!s&&setTimeout(()=>{!t.defaultPrevented&&!t.isComposing&&B2(e)})}var z2=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),F2=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),D2=t=>{const e=t?.localName;if(!e||!!!z2.get(e))return!1;if(e!=="input"&&e!=="wa-input")return!0;const i=t.type;return!!F2.get(i)};function B2(t){let e=null;if("form"in t&&(e=t.form),!e&&"getForm"in t&&(e=t.getForm()),!e)return;const s=Array.from(e.elements),i=s.find(r=>r.type==="submit");if(i){if(i.matches(":disabled"))return;["input","button"].includes(i.localName)?e.requestSubmit(i):i.click();return}s.filter(D2).length===1&&e.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var N2=gt`
  :host {
    border-width: 0;
  }

  :host(:focus) {
    outline: none;
  }

  .text-field {
    display: flex;
    align-items: stretch;
    justify-content: start;
    position: relative;
    transition: inherit;
    height: var(--wa-form-control-height);
    border-color: var(--wa-form-control-border-color);
    border-radius: var(--wa-form-control-border-radius);
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
    cursor: text;
    color: var(--wa-form-control-value-color);
    font-size: var(--wa-form-control-value-font-size);
    font-family: inherit;
    font-weight: var(--wa-form-control-value-font-weight);
    line-height: var(--wa-form-control-value-line-height);
    vertical-align: middle;
    width: 100%;
    transition:
      background-color var(--wa-transition-normal),
      border-color var(--wa-transition-normal),
      outline-color var(--wa-transition-fast);
    transition-timing-function: var(--wa-transition-easing);
    background-color: var(--wa-form-control-background-color);
    box-shadow: var(--box-shadow);
    padding: 0 var(--wa-form-control-padding-inline);
    outline: var(--wa-focus-ring-style) var(--wa-focus-ring-width) transparent;
    outline-offset: var(--wa-focus-ring-offset);

    /* Only ring the field when the text input has focus, not inner buttons */
    &:has(input:focus, textarea:focus) {
      outline-color: var(--wa-color-focus);
    }

    /* Style disabled inputs */
    &:has(:disabled) {
      cursor: not-allowed;
      opacity: 0.5;
    }
  }

  /* Appearance modifiers */
  :host([appearance='outlined']) .text-field {
    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
  }

  :host([appearance='filled']) .text-field {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-color-neutral-fill-quiet);
  }

  :host([appearance='filled-outlined']) .text-field {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-form-control-border-color);
  }

  :host([pill]) .text-field {
    border-radius: var(--wa-border-radius-pill) !important;
  }

  .text-field {
    /* Show autofill styles over the entire text field, not just the native <input> */
    &:has(:autofill),
    &:has(:-webkit-autofill) {
      background-color: var(--wa-color-brand-fill-quiet) !important;
    }

    input,
    textarea {
      /*
      Fixes an alignment issue with placeholders.
      https://github.com/shoelace-style/webawesome/issues/342
    */
      height: 100%;

      padding: 0;
      border: none;
      outline: none;
      box-shadow: none;
      margin: 0;
      cursor: inherit;
      -webkit-appearance: none;
      font: inherit;

      /* Turn off Safari's autofill styles */
      &:-webkit-autofill,
      &:-webkit-autofill:hover,
      &:-webkit-autofill:focus,
      &:-webkit-autofill:active {
        -webkit-background-clip: text;
        background-color: transparent;
        -webkit-text-fill-color: inherit;
      }
    }
  }

  input {
    flex: 1 1 auto;
    min-width: 0;
    height: 100%;
    transition: inherit;

    /* prettier-ignore */
    background-color: rgb(118 118 118 / 0); /* ensures proper placeholder styles in webkit's date input */
    height: calc(var(--wa-form-control-height) - var(--border-width) * 2);
    padding-block: 0;
    color: inherit;

    &:autofill {
      &,
      &:hover,
      &:focus,
      &:active {
        box-shadow: none;
        caret-color: var(--wa-form-control-value-color);
      }
    }

    &::placeholder {
      color: var(--wa-form-control-placeholder-color);
      user-select: none;
      -webkit-user-select: none;
    }

    &::-webkit-search-decoration,
    &::-webkit-search-cancel-button,
    &::-webkit-search-results-button,
    &::-webkit-search-results-decoration {
      -webkit-appearance: none;
    }

    &:focus {
      outline: none;
    }
  }

  textarea {
    &:autofill {
      &,
      &:hover,
      &:focus,
      &:active {
        box-shadow: none;
        caret-color: var(--wa-form-control-value-color);
      }
    }

    &::placeholder {
      color: var(--wa-form-control-placeholder-color);
      user-select: none;
      -webkit-user-select: none;
    }
  }

  .start,
  .end {
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    cursor: default;

    &::slotted(wa-icon) {
      color: var(--wa-color-neutral-on-quiet);
    }
  }

  .start::slotted(*) {
    margin-inline-end: var(--wa-form-control-padding-inline);
  }

  .end::slotted(*) {
    margin-inline-start: var(--wa-form-control-padding-inline);
  }

  /*
   * Clearable + Password Toggle
   */

  .clear,
  .password-toggle {
    position: relative;
    display: inline-flex;
    align-self: center;
    align-items: center;
    justify-content: center;
    aspect-ratio: 1;
    height: 1.5em;
    font-size: inherit;
    color: var(--wa-color-neutral-on-quiet);
    border: none;
    border-radius: var(--wa-border-radius-s);
    background: none;
    padding: 0;
    transition: var(--wa-transition-normal) color;
    cursor: pointer;
    /* The box is wider than the glyph, so overhang half of that growth on each side. Keeps the
       glyph flush with the field's trailing padding edge, like every other form control. */
    margin-inline-start: calc(var(--wa-form-control-padding-inline) - 0.125em);
    margin-inline-end: -0.125em;

    &::after {
      content: '';
      position: absolute;
      inset-inline: 0;
      height: var(--wa-form-control-height);
    }

    @media (hover: hover) {
      &:hover {
        color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
      }
    }

    &:active {
      color: color-mix(in oklab, currentColor, var(--wa-color-mix-active));
    }

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--wa-focus-ring);
      outline-offset: var(--wa-focus-ring-offset);
    }
  }

  /* Don't show the browser's password toggle in Edge */
  ::-ms-reveal {
    display: none;
  }

  /* Hide the built-in number spinner */
  :host([without-spin-buttons]) input[type='number'] {
    -moz-appearance: textfield;

    &::-webkit-outer-spin-button,
    &::-webkit-inner-spin-button {
      -webkit-appearance: none;
      display: none;
    }
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xr=gt`
  :host {
    display: flex;
    flex-direction: column;
  }

  /* Treat wrapped labels, inputs, and hints as direct children of the host element */
  [part~='form-control'] {
    display: contents;
  }

  /* Label */
  :is([part~='form-control-label'], [part~='label']):has(*:not(:empty)),
  :is([part~='form-control-label'], [part~='label']).has-label {
    display: inline-flex;
    color: var(--wa-form-control-label-color);
    font-weight: var(--wa-form-control-label-font-weight);
    line-height: var(--wa-form-control-label-line-height);
    margin-block-end: 0.5em;
  }

  :host([required]) :is([part~='form-control-label'], [part~='label'])::after {
    content: var(--wa-form-control-required-content);
    margin-inline-start: var(--wa-form-control-required-content-offset);
    color: var(--wa-form-control-required-content-color);
  }

  /* Help text */
  [part~='hint'] {
    display: block;
    color: var(--wa-form-control-hint-color);
    font-weight: var(--wa-form-control-hint-font-weight);
    line-height: var(--wa-form-control-hint-line-height);
    margin-block-start: 0.5em;
    font-size: var(--wa-font-size-smaller);

    &:not(.has-slotted, .has-hint, .has-count) {
      display: none;
    }
  }
`;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const $u=ki(class extends Si{constructor(t){if(super(t),t.type!==Gt.PROPERTY&&t.type!==Gt.ATTRIBUTE&&t.type!==Gt.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!P2(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===pt||e===C)return e;const s=t.element,i=t.name;if(t.type===Gt.PROPERTY){if(e===s[i])return pt}else if(t.type===Gt.BOOLEAN_ATTRIBUTE){if(!!e===s.hasAttribute(i))return pt}else if(t.type===Gt.ATTRIBUTE&&s.getAttribute(i)===e+"")return pt;return Oa(t),e}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var O=class extends at{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.hasSlotController=new Kr(this,"hint","label"),this.localize=new Ci(this),this.title="",this.type="text",this._value=null,this.defaultValue=this.getAttribute("value")||null,this.size="m",this.appearance="outlined",this.pill=!1,this.label="",this.hint="",this.withClear=!1,this.placeholder="",this.readonly=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.withoutSpinButtons=!1,this.required=!1,this.spellcheck=!0,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,ru()]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(t){this._value!==t&&(this.valueHasChanged=!0,this._value=t)}updateFormValue(t){if(t==null){this.setValue("",null);return}super.updateFormValue(t)}handleSizeChange(){xi(this.localName,this.size)}handleChange(t){this.value=this.input.value,this.relayNativeEvent(t,{bubbles:!0,composed:!0})}handleClearClick(t){t.preventDefault(),this.value!==""&&(this.value="",this.updateComplete.then(()=>{this.dispatchEvent(new I2),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})),this.input.focus()}handleInput(){this.value=this.input.value}handleKeyDown(t){xu(t,this)}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}updated(t){if(super.updated(t),t.has("value")||t.has("defaultValue")||t.has("type")){const s=["number","date","time","datetime-local"];this.input&&s.includes(this.type)&&this.value&&this.input.value!==this.value&&(this._value=this.input.value),this.customStates.set("blank",!this.value),this.updateValidity()}t.size===1&&t.has("validity")||this.updateValidity()}handleStepChange(){this.input.step=String(this.step),this.updateValidity()}focus(t){this.input.focus(t)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(t,e,s="none"){this.input.setSelectionRange(t,e,s)}setRangeText(t,e,s,i="preserve"){const r=e??this.input.selectionStart,n=s??this.input.selectionEnd;this.input.setRangeText(t,r,n,i),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){"showPicker"in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}formResetCallback(){this.value=null,this.input&&(this.input.value=this.value),super.formResetCallback()}render(){const t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),s=this.label?!0:!!t,i=this.hint?!0:!!e,r=this.withClear&&!this.disabled&&!this.readonly,n=(!this.didSSR||this.hasUpdated)&&r&&(typeof this.value=="number"||this.value&&this.value.length>0);return c`
      <label
        part="form-control-label label"
        class=${T({label:!0,"has-label":s})}
        for="input"
        aria-hidden=${s?"false":"true"}
      >
        <slot name="label">${this.label}</slot>
      </label>

      <div part="base input-wrapper" class="text-field">
        <slot name="start" part="start" class="start"></slot>

        <input
          part="input"
          id="input"
          class="control"
          type=${this.type==="password"&&this.passwordVisible?"text":this.type}
          title=${this.title}
          name=${q(this.name)}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          placeholder=${q(this.placeholder)}
          minlength=${q(this.minlength)}
          maxlength=${q(this.maxlength)}
          min=${q(this.min)}
          max=${q(this.max)}
          step=${q(this.step)}
          .value=${$u(this.value??"")}
          autocapitalize=${q(this.autocapitalize)}
          autocomplete=${q(this.autocomplete)}
          autocorrect=${this.autocorrect?"on":"off"}
          ?autofocus=${this.autofocus}
          spellcheck=${this.spellcheck}
          pattern=${q(this.pattern)}
          enterkeyhint=${q(this.enterkeyhint)}
          inputmode=${q(this.inputmode)}
          aria-describedby="hint"
          @change=${this.handleChange}
          @input=${this.handleInput}
          @keydown=${this.handleKeyDown}
        />

        ${n?c`
              <button
                part="clear-button"
                class="clear"
                type="button"
                aria-label=${this.localize.term("clearEntry")}
                @click=${this.handleClearClick}
                tabindex="-1"
              >
                <slot name="clear-icon">
                  <wa-icon name="circle-xmark" library="system" variant="regular"></wa-icon>
                </slot>
              </button>
            `:""}
        ${this.passwordToggle&&!this.disabled?c`
              <button
                part="password-toggle-button"
                class="password-toggle"
                type="button"
                aria-label=${this.localize.term(this.passwordVisible?"hidePassword":"showPassword")}
                @click=${this.handlePasswordToggle}
              >
                ${this.passwordVisible?c`
                      <slot name="hide-password-icon">
                        <wa-icon name="eye-slash" library="system" variant="regular"></wa-icon>
                      </slot>
                    `:c`
                      <slot name="show-password-icon">
                        <wa-icon name="eye" library="system" variant="regular"></wa-icon>
                      </slot>
                    `}
              </button>
            `:""}

        <slot name="end" part="end" class="end"></slot>
      </div>

      <slot
        id="hint"
        part="hint"
        name="hint"
        class=${T({"has-slotted":i})}
        aria-hidden=${i?"false":"true"}
        >${this.hint}</slot
      >
    `}};O.css=[$i,Xr,N2];O.shadowRootOptions={...at.shadowRootOptions,delegatesFocus:!0};m([B("input")],O.prototype,"input",2);m([p()],O.prototype,"title",2);m([p({reflect:!0})],O.prototype,"type",2);m([D()],O.prototype,"value",1);m([p({attribute:"value",reflect:!0})],O.prototype,"defaultValue",2);m([p({reflect:!0})],O.prototype,"size",2);m([lt("size")],O.prototype,"handleSizeChange",1);m([p({reflect:!0})],O.prototype,"appearance",2);m([p({type:Boolean,reflect:!0})],O.prototype,"pill",2);m([p()],O.prototype,"label",2);m([p({attribute:"hint"})],O.prototype,"hint",2);m([p({attribute:"with-clear",type:Boolean})],O.prototype,"withClear",2);m([p()],O.prototype,"placeholder",2);m([p({type:Boolean,reflect:!0})],O.prototype,"readonly",2);m([p({attribute:"password-toggle",type:Boolean})],O.prototype,"passwordToggle",2);m([p({attribute:"password-visible",type:Boolean})],O.prototype,"passwordVisible",2);m([p({attribute:"without-spin-buttons",type:Boolean,reflect:!0})],O.prototype,"withoutSpinButtons",2);m([p({type:Boolean,reflect:!0})],O.prototype,"required",2);m([p()],O.prototype,"pattern",2);m([p({type:Number})],O.prototype,"minlength",2);m([p({type:Number})],O.prototype,"maxlength",2);m([p()],O.prototype,"min",2);m([p()],O.prototype,"max",2);m([p()],O.prototype,"step",2);m([p()],O.prototype,"autocapitalize",2);m([p({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="off"),toAttribute:t=>t?"on":"off"}})],O.prototype,"autocorrect",2);m([p()],O.prototype,"autocomplete",2);m([p({type:Boolean})],O.prototype,"autofocus",2);m([p()],O.prototype,"enterkeyhint",2);m([p({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="false"),toAttribute:t=>t?"true":"false"}})],O.prototype,"spellcheck",2);m([p()],O.prototype,"inputmode",2);m([p({attribute:"with-label",type:Boolean})],O.prototype,"withLabel",2);m([p({attribute:"with-hint",type:Boolean})],O.prototype,"withHint",2);m([lt("step",{waitUntilFirstUpdate:!0})],O.prototype,"handleStepChange",1);O=m([R("wa-input")],O);O.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var V2=gt`
  :host {
    --checked-icon-color: var(--wa-form-control-activated-color);
    --checked-icon-scale: 0.7;

    color: var(--wa-form-control-value-color);
    display: inline-flex;
    flex-direction: row;
    align-items: top;
    font-family: inherit;
    font-weight: var(--wa-form-control-value-font-weight);
    line-height: var(--wa-form-control-value-line-height);
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
  }

  :host(:focus) {
    outline: none;
  }

  /* When the control isn't checked, hide the circle for Windows High Contrast mode a11y */
  :host(:not(:state(checked))) svg circle {
    opacity: 0;
  }

  [part~='label'] {
    display: inline;
  }

  [part~='hint'] {
    margin-block-start: 0.5em;
  }

  /* Default spacing for default appearance radios */
  :host([appearance='default']) {
    margin-block: 0.375em; /* Half of the original 0.75em gap on each side */
  }

  :host([appearance='default'][data-wa-radio-horizontal]) {
    margin-block: 0;
    margin-inline: 0.5em; /* Half of the original 1em gap on each side */
  }

  /* Remove margin from first/last items to prevent extra space */
  :host([appearance='default'][data-wa-radio-first]) {
    margin-block-start: 0;
    margin-inline-start: 0;
  }

  :host([appearance='default'][data-wa-radio-last]) {
    margin-block-end: 0;
    margin-inline-end: 0;
  }

  /* Button appearance have no spacing, they get handled by the overlap margins below */
  :host([appearance='button']) {
    margin: 0;
    align-items: center;
    min-height: var(--wa-form-control-height);
    background-color: var(--wa-color-surface-default);
    border: var(--wa-form-control-border-width) var(--wa-form-control-border-style) var(--wa-form-control-border-color);
    border-radius: var(--wa-border-radius-m);
    padding: 0 var(--wa-form-control-padding-inline);
    transition:
      background-color var(--wa-transition-fast),
      border-color var(--wa-transition-fast);
  }

  /* Default appearance */
  :host([appearance='default']) {
    .control {
      flex: 0 0 auto;
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--wa-form-control-toggle-size);
      height: var(--wa-form-control-toggle-size);
      border-color: var(--wa-form-control-border-color);
      border-radius: 50%;
      border-style: var(--wa-form-control-border-style);
      border-width: var(--wa-form-control-border-width);
      background-color: var(--wa-form-control-background-color);
      color: transparent;
      transition:
        background var(--wa-transition-normal),
        border-color var(--wa-transition-fast),
        box-shadow var(--wa-transition-fast),
        color var(--wa-transition-fast);
      transition-timing-function: var(--wa-transition-easing);

      margin-inline-end: 0.5em;
    }

    .checked-icon {
      display: flex;
      fill: currentColor;
      width: var(--wa-form-control-toggle-size);
      height: var(--wa-form-control-toggle-size);
      scale: var(--checked-icon-scale);
    }
  }

  /* Button appearance */
  :host([appearance='button']) {
    .control {
      display: none;
    }
  }

  /* Checked */
  :host(:state(checked)) .control {
    color: var(--checked-icon-color);
    border-color: var(--wa-form-control-activated-color);
    background-color: var(--wa-form-control-background-color);
  }

  /* Focus */
  :host(:focus-visible) .control {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Disabled */
  :host(:state(disabled)) {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Horizontal grouping - remove inner border radius */
  :host([appearance='button'][data-wa-radio-horizontal][data-wa-radio-inner]) {
    border-radius: 0;
  }

  :host([appearance='button'][data-wa-radio-horizontal][data-wa-radio-first]) {
    border-start-end-radius: 0;
    border-end-end-radius: 0;
  }

  :host([appearance='button'][data-wa-radio-horizontal][data-wa-radio-last]) {
    border-start-start-radius: 0;
    border-end-start-radius: 0;
  }

  /* Vertical grouping - remove inner border radius */
  :host([appearance='button'][data-wa-radio-vertical][data-wa-radio-inner]) {
    border-radius: 0;
  }

  :host([appearance='button'][data-wa-radio-vertical][data-wa-radio-first]) {
    border-end-start-radius: 0;
    border-end-end-radius: 0;
  }

  :host([appearance='button'][data-wa-radio-vertical][data-wa-radio-last]) {
    border-start-start-radius: 0;
    border-start-end-radius: 0;
  }

  @media (hover: hover) {
    :host([appearance='button']:hover:not(:state(disabled), :state(checked))) {
      background-color: color-mix(in srgb, var(--wa-color-surface-default) 95%, var(--wa-color-mix-hover));
    }
  }

  :host([appearance='button']:focus-visible) {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  :host([appearance='button']:state(checked)) {
    border-color: var(--wa-form-control-activated-color);
    background-color: var(--wa-color-brand-fill-quiet);
  }

  :host([appearance='button']:state(checked):focus-visible) {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Button overlap margins */
  :host([appearance='button'][data-wa-radio-horizontal]:not([data-wa-radio-first])) {
    margin-inline-start: calc(-1 * var(--wa-form-control-border-width));
  }

  :host([appearance='button'][data-wa-radio-vertical]:not([data-wa-radio-first])) {
    margin-block-start: calc(-1 * var(--wa-form-control-border-width));
  }

  /* Ensure interactive states are visible above adjacent buttons */
  :host([appearance='button']:hover),
  :host([appearance='button']:state(checked)) {
    position: relative;
    z-index: 1;
  }

  :host([appearance='button']:focus-visible) {
    z-index: 2;
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Mt=class extends at{constructor(){super(),this.checked=!1,this.forceDisabled=!1,this.appearance="default",this.disabled=!1,this.handleClick=()=>{!this.disabled&&!this.forceDisabled&&(this.checked=!0)},this.addEventListener("click",this.handleClick)}handleSizeChange(){xi(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.setInitialAttributes()}setInitialAttributes(){this.setAttribute("role","radio"),this.tabIndex=0,this.setAttribute("aria-disabled",this.disabled||this.forceDisabled?"true":"false")}updated(t){if(super.updated(t),t.has("checked")&&(this.customStates.set("checked",this.checked),this.setAttribute("aria-checked",this.checked?"true":"false"),!this.disabled&&!this.forceDisabled&&(this.tabIndex=this.checked?0:-1)),t.has("disabled")||t.has("forceDisabled")){const e=this.disabled||this.forceDisabled;this.customStates.set("disabled",e),this.setAttribute("aria-disabled",e?"true":"false"),e?this.tabIndex=-1:this.tabIndex=this.checked?0:-1}}setValue(){}render(){return c`
      <span part="control" class="control">
        ${this.checked?c`
              <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" part="checked-icon" class="checked-icon">
                <circle cx="8" cy="8" r="8" />
              </svg>
            `:""}
      </span>

      <slot part="label" class="label"></slot>
    `}};Mt.css=[Xr,$i,V2];m([D()],Mt.prototype,"checked",2);m([D()],Mt.prototype,"forceDisabled",2);m([p({reflect:!0})],Mt.prototype,"value",2);m([p({reflect:!0})],Mt.prototype,"appearance",2);m([p({reflect:!0})],Mt.prototype,"size",2);m([lt("size")],Mt.prototype,"handleSizeChange",1);m([p({type:Boolean})],Mt.prototype,"disabled",2);Mt=m([R("wa-radio")],Mt);Mt.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var j2=gt`
  .form-control {
    position: relative;
    border: none;
    padding: 0;
    margin: 0;
  }

  .label {
    padding: 0;
  }

  .radio-group-required .label::after {
    content: var(--wa-form-control-required-content);
    margin-inline-start: var(--wa-form-control-required-content-offset);
  }

  [part~='form-control-input'] {
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;
    gap: 0; /* Radios handle their own spacing */
  }

  /* Horizontal */
  :host([orientation='horizontal']) [part~='form-control-input'] {
    flex-direction: row;
  }

  /* Help text */
  [part~='hint'] {
    margin-block-start: 0.5em;
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var U2=(t={})=>{let{validationElement:e,validationProperty:s}=t;e||typeof document<"u"&&"createElement"in document&&(e=Object.assign(document.createElement("input"),{required:!0})),s||(s="value");const i={observedAttributes:["required"],message:e?.validationMessage,checkValidity(r){const n={message:"",isValid:!0,invalidKeys:[]};return(r.required??r.hasAttribute("required"))&&!r[s]&&(n.message=typeof i.message=="function"?i.message(r):i.message||"",n.isValid=!1,n.invalidKeys.push("valueMissing")),n}};return i};let H2="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict",q2=(t=21)=>{let e="",s=crypto.getRandomValues(new Uint8Array(t|=0));for(;t--;)e+=H2[s[t]&63];return e};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function yt(t,e,s){const i=r=>Object.is(r,-0)?0:r;return t<e?i(e):t>s?i(s):i(t)}function Cu(t=""){return`${t}${q2()}`}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Q=class extends at{constructor(){super(),this.hasSlotController=new Kr(this,"hint","label"),this.label="",this.hint="",this.name=null,this.disabled=!1,this.orientation="vertical",this._value=null,this.defaultValue=this.getAttribute("value")||null,this.required=!1,this.withLabel=!1,this.withHint=!1,this.handleRadioClick=t=>{const e=t.target.closest("wa-radio");if(!e||e.disabled||e.forceDisabled||this.disabled)return;const s=this.value;this.value=e.value,e.checked=!0;const i=this.getAllRadios();for(const r of i)e!==r&&(r.checked=!1,r.setAttribute("tabindex","-1"));this.value!==s&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})},this.addEventListener("keydown",this.handleKeyDown),this.addEventListener("click",this.handleRadioClick)}static get validators(){const t=[U2({validationElement:Object.assign(document.createElement("input"),{required:!0,type:"radio",name:Cu("__wa-radio")})})];return[...super.validators,...t]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(t){typeof t=="number"&&(t=String(t)),this.valueHasChanged=!0,this._value=t}handleSizeChange(){xi(this.localName,this.size)}get validationTarget(){const t=this.querySelector(":is(wa-radio):not([disabled])");if(t)return t}updated(t){(t.has("disabled")||t.has("size")||t.has("value")||t.has("defaultValue"))&&this.syncRadioElements()}formResetCallback(...t){this._value=null,super.formResetCallback(...t),this.syncRadioElements()}getAllRadios(){return[...this.querySelectorAll("wa-radio")]}handleLabelClick(){this.focus()}async syncRadioElements(){const t=this.getAllRadios();if(t.forEach((e,s)=>{this.size&&e.setAttribute("size",this.size),e.toggleAttribute("data-wa-radio-horizontal",this.orientation!=="vertical"),e.toggleAttribute("data-wa-radio-vertical",this.orientation==="vertical"),e.toggleAttribute("data-wa-radio-first",s===0),e.toggleAttribute("data-wa-radio-inner",s!==0&&s!==t.length-1),e.toggleAttribute("data-wa-radio-last",s===t.length-1),e.forceDisabled=this.disabled}),await Promise.all(t.map(async e=>{await e.updateComplete,e.value===this.value?e.checked=!0:e.checked=!1})),this.disabled)t.forEach(e=>{e.tabIndex=-1});else{const e=t.filter(i=>!i.disabled),s=e.find(i=>i.checked);e.length>0&&(s?e.forEach(i=>{i.tabIndex=i.checked?0:-1}):e.forEach((i,r)=>{i.tabIndex=r===0?0:-1})),t.filter(i=>i.disabled).forEach(i=>{i.tabIndex=-1})}}handleKeyDown(t){if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(t.key)||this.disabled)return;const e=this.getAllRadios().filter(a=>!a.disabled);if(e.length<=0)return;t.preventDefault();const s=this.value,i=e.find(a=>a.checked)??e[0],r=t.key===" "?0:["ArrowUp","ArrowLeft"].includes(t.key)?-1:1;let n=e.indexOf(i)+r;n||(n=0),n<0&&(n=e.length-1),n>e.length-1&&(n=0);const o=e.some(a=>a.tagName.toLowerCase()==="wa-radio-button");this.getAllRadios().forEach(a=>{a.checked=!1,o||a.setAttribute("tabindex","-1")}),this.value=e[n].value,e[n].checked=!0,o?e[n].shadowRoot.querySelector("button").focus():(e[n].setAttribute("tabindex","0"),e[n].focus()),this.value!==s&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),t.preventDefault()}focus(t){if(this.disabled)return;const e=this.getAllRadios(),s=e.find(n=>n.checked&&!n.disabled),i=e.find(n=>!n.disabled),r=s||i;r&&r.focus(t)}render(){const t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),s=this.label?!0:!!t,i=this.hint?!0:!!e;return c`
      <fieldset
        part="form-control"
        class=${T({"form-control":!0,"form-control-radio-group":!0,"form-control-has-label":s})}
        role="radiogroup"
        aria-labelledby="label"
        aria-describedby="hint"
        aria-errormessage="error-message"
        aria-orientation=${this.orientation}
      >
        <label
          part="form-control-label"
          id="label"
          class=${T({label:!0,"has-label":s})}
          aria-hidden=${s?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <slot part="form-control-input" @slotchange=${this.syncRadioElements}></slot>

        <slot
          id="hint"
          name="hint"
          part="hint"
          class=${T({"has-slotted":i})}
          aria-hidden=${i?"false":"true"}
          >${this.hint}</slot
        >
      </fieldset>
    `}};Q.css=[$i,Xr,j2];Q.shadowRootOptions={...at.shadowRootOptions,delegatesFocus:!0};m([B("slot:not([name])")],Q.prototype,"defaultSlot",2);m([p()],Q.prototype,"label",2);m([p({attribute:"hint"})],Q.prototype,"hint",2);m([p({reflect:!0})],Q.prototype,"name",2);m([p({type:Boolean})],Q.prototype,"disabled",2);m([p({reflect:!0})],Q.prototype,"orientation",2);m([D()],Q.prototype,"value",1);m([p({attribute:"value",reflect:!0})],Q.prototype,"defaultValue",2);m([p({reflect:!0})],Q.prototype,"size",2);m([lt("size")],Q.prototype,"handleSizeChange",1);m([p({type:Boolean,reflect:!0})],Q.prototype,"required",2);m([p({type:Boolean,attribute:"with-label"})],Q.prototype,"withLabel",2);m([p({type:Boolean,attribute:"with-hint"})],Q.prototype,"withHint",2);Q=m([R("wa-radio-group")],Q);Q.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Y2=gt`
  :host {
    --track-size: 0.5em;
    --thumb-width: 1.4em;
    --thumb-height: 1.4em;
    --marker-width: 0.1875em;
    --marker-height: 0.1875em;
  }

  :host([orientation='vertical']) {
    width: auto;
  }

  #label:has(~ .vertical) {
    display: block;
    order: 2;
    max-width: none;
    text-align: center;
  }

  #description:has(~ .vertical) {
    order: 3;
    text-align: center;
  }

  /* Add extra space between slider and label, when present */
  #label.has-label ~ #slider {
    &.horizontal {
      margin-block-start: 0.5em;
    }
    &.vertical {
      margin-block-end: 0.5em;
    }
  }

  #slider {
    touch-action: none;

    &:focus {
      outline: none;
    }

    &:focus-visible:not(.disabled) #thumb,
    &:focus-visible:not(.disabled) #thumb-min,
    &:focus-visible:not(.disabled) #thumb-max {
      outline: var(--wa-focus-ring);
      /* intentionally no offset due to border */
    }
  }

  #track {
    position: relative;
    border-radius: 9999px;
    background: var(--wa-color-neutral-fill-normal);
    isolation: isolate;
  }

  /* Orientation */
  .horizontal #track {
    height: var(--track-size);
  }

  .vertical #track {
    order: 1;
    width: var(--track-size);
    height: 200px;
  }

  /* Disabled */
  .disabled #track {
    cursor: not-allowed;
    opacity: 0.5;
  }

  /* Indicator */
  #indicator {
    position: absolute;
    border-radius: inherit;
    background-color: var(--wa-form-control-activated-color);

    &:dir(ltr) {
      right: calc(100% - max(var(--start), var(--end)));
      left: min(var(--start), var(--end));
    }

    &:dir(rtl) {
      right: min(var(--start), var(--end));
      left: calc(100% - max(var(--start), var(--end)));
    }
  }

  .horizontal #indicator {
    top: 0;
    height: 100%;
  }

  .vertical #indicator {
    top: calc(100% - var(--end));
    bottom: var(--start);
    left: 0;
    width: 100%;
  }

  /* Thumbs */
  #thumb,
  #thumb-min,
  #thumb-max {
    z-index: 3;
    position: absolute;
    width: var(--thumb-width);
    height: var(--thumb-height);
    border: solid 0.125em var(--wa-color-surface-default);
    border-radius: 50%;
    background-color: var(--wa-form-control-activated-color);
    cursor: pointer;
  }

  .disabled #thumb,
  .disabled #thumb-min,
  .disabled #thumb-max {
    cursor: inherit;
  }

  .horizontal #thumb,
  .horizontal #thumb-min,
  .horizontal #thumb-max {
    top: calc(50% - var(--thumb-height) / 2);

    &:dir(ltr) {
      right: auto;
      left: calc(var(--position) - var(--thumb-width) / 2);
    }

    &:dir(rtl) {
      right: calc(var(--position) - var(--thumb-width) / 2);
      left: auto;
    }
  }

  .vertical #thumb,
  .vertical #thumb-min,
  .vertical #thumb-max {
    bottom: calc(var(--position) - var(--thumb-height) / 2);
    left: calc(50% - var(--thumb-width) / 2);
  }

  /* Range-specific thumb styles */
  :host([range]) {
    #thumb-min:focus-visible,
    #thumb-max:focus-visible {
      z-index: 4; /* Ensure focused thumb appears on top */
      outline: var(--wa-focus-ring);
      /* intentionally no offset due to border */
    }
  }

  /* Markers */
  #markers {
    pointer-events: none;
  }

  .marker {
    z-index: 2;
    position: absolute;
    width: var(--marker-width);
    height: var(--marker-height);
    border-radius: 50%;
    background-color: var(--wa-color-surface-default);
  }

  .marker:first-of-type,
  .marker:last-of-type {
    display: none;
  }

  .horizontal .marker {
    top: calc(50% - var(--marker-height) / 2);
    left: calc(var(--position) - var(--marker-width) / 2);
  }

  .vertical .marker {
    top: calc(var(--position) - var(--marker-height) / 2);
    left: calc(50% - var(--marker-width) / 2);
  }

  /* Marker labels */
  #references {
    position: relative;

    slot {
      display: flex;
      justify-content: space-between;
      height: 100%;
    }

    ::slotted(*) {
      color: var(--wa-color-text-quiet);
      font-size: 0.875em;
      line-height: 1;
    }
  }

  .horizontal {
    #references {
      margin-block-start: 0.5em;
    }
  }

  .vertical {
    display: flex;
    margin-inline: auto;

    #track {
      order: 1;
    }

    #references {
      order: 2;
      width: min-content;
      margin-inline-start: 0.75em;

      slot {
        flex-direction: column;
      }
    }
  }

  .vertical #references slot {
    flex-direction: column;
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*ku(t=document.activeElement){t!=null&&(yield t,"shadowRoot"in t&&t.shadowRoot&&t.shadowRoot.mode!=="closed"&&(yield*ku(t.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function W2(t,e){try{t.setPointerCapture(e.pointerId)}catch{}}var Un=typeof window<"u"&&"ontouchstart"in window,Vi=class{constructor(t,e){this.isActive=!1,this.isDragging=!1,this.handleDragStart=s=>{const i="touches"in s?s.touches[0].clientX:s.clientX,r="touches"in s?s.touches[0].clientY:s.clientY;this.isDragging||!Un&&s.buttons>1||(this.isDragging=!0,s instanceof PointerEvent&&W2(this.element,s),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(i,r))},this.handleDragStop=s=>{const i="changedTouches"in s?s.changedTouches[0].clientX:s.clientX,r="changedTouches"in s?s.changedTouches[0].clientY:s.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(i,r)},this.handleDragMove=s=>{const i="touches"in s?s.touches[0].clientX:s.clientX,r="touches"in s?s.touches[0].clientY:s.clientY;window.getSelection()?.removeAllRanges(),this.options.move(i,r)},this.element=t,this.options={start:()=>{},stop:()=>{},move:()=>{},...e},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),Un&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),Un&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(t){(t!==void 0?t:!this.isActive)?this.start():this.stop()}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Su="important",K2=" !"+Su,Y=ki(class extends Si{constructor(t){if(super(t),t.type!==Gt.ATTRIBUTE||t.name!=="style"||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,s)=>{const i=t[s];return i==null?e:e+`${s=s.includes("-")?s:s.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${i};`},"")}update(t,[e]){const{style:s}=t.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(const i of this.ft)e[i]==null&&(this.ft.delete(i),i.includes("-")?s.removeProperty(i):s[i]=null);for(const i in e){const r=e[i];if(r!=null){this.ft.add(i);const n=typeof r=="string"&&r.endsWith(K2);i.includes("-")||n?s.setProperty(i,n?r.slice(0,-11):r,n?Su:""):s[i]=r}}return pt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Hn(t,e,s){const i=(t-e)/s;return Math.abs(i-Math.round(i))>1e-9}var X2=()=>({observedAttributes:["min","max","step"],checkValidity(t){const e={message:"",isValid:!0,invalidKeys:[]},s=(i,r,n,o)=>{if(typeof document>"u")return"";const a=document.createElement("input");return a.type="range",a.min=String(r),a.max=String(n),a.step=String(o),a.value=String(i),a.checkValidity(),a.validationMessage};if(t.isRange){const i=t.minValue,r=t.maxValue;if(i<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=s(i,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(r>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=s(r,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1){const n=Hn(i,t.min,t.step),o=Hn(r,t.min,t.step);if(n||o){e.isValid=!1,e.invalidKeys.push("stepMismatch");const a=n?i:r;return e.message=s(a,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}}}else{const i=t.value;if(i<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=s(i,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(i>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=s(i,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1&&Hn(i,t.min,t.step))return e.isValid=!1,e.invalidKeys.push("stepMismatch"),e.message=s(i,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}return e}}),z=class extends at{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new Kr(this,"hint","label"),this.localize=new Ci(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,X2()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){const e=this._value??this.minValue??0;return yt(e,this.min,this.max)}const t=this._value??this.defaultValue;return yt(t,this.min,this.max)}set value(t){t=Number(t)??this.minValue,this._value!==t&&(this.valueHasChanged=!0,this._value=t)}get isRange(){return this.range}handleSizeChange(){xi(this.localName,this.size)}firstUpdated(t){super.firstUpdated(t),this.isRange?(this.draggableThumbMin=new Vi(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,s)=>{this.setThumbValueFromCoordinates(e,s,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new Vi(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,s)=>{this.setThumbValueFromCoordinates(e,s,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new Vi(this.track,{start:(e,s)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{const i=this.getValueFromCoordinates(e,s),r=Math.abs(i-this.minValue),n=Math.abs(i-this.maxValue);if(r===n)if(i>this.maxValue)this.activeThumb="max";else if(i<this.minValue)this.activeThumb="min";else{const o=this.localize.dir()==="rtl",a=this.orientation==="vertical",l=a?s:e,d=this.lastTrackPosition||l;this.lastTrackPosition=l;const h=l>d!==o&&!a||l<d&&a;this.activeThumb=h?"max":"min"}else this.activeThumb=r<=n?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(e,s,this.activeThumb),this.showRangeTooltips()},move:(e,s)=>{this.activeThumb&&this.setThumbValueFromCoordinates(e,s,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new Vi(this.slider,{start:(e,s)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(e,s),this.showTooltip()},move:(e,s)=>{this.setValueFromCoordinates(e,s)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(t){this.isRange&&(t.has("minValue")||t.has("maxValue")||t.has("min")||t.has("max"))&&(this.minValue=yt(this.minValue,this.min,this.maxValue),this.maxValue=yt(this.maxValue,this.minValue,this.max)),super.willUpdate(t)}updated(t){if(this.isRange&&(t.has("minValue")||t.has("maxValue"))&&this.updateFormValue(),t.has("disabled")||t.has("readonly")){const e=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(e),this.draggableThumbMax&&this.draggableThumbMax.toggle(e)),this.draggableTrack&&this.draggableTrack.toggle(e)}super.updated(t)}formDisabledCallback(t){this.disabled=t}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(t){const e=Number(this.step),s=Number(this.min),i=Number(this.max);t=Math.round((t-s)/e)*e+s,t=yt(t,s,i);const r=n=>(String(n).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(t.toFixed(Math.max(r(e),r(s))))}getPercentageFromValue(t){return(t-this.min)/(this.max-this.min)*100}getValueFromCoordinates(t,e){const s=this.localize.dir()==="rtl",i=this.orientation==="vertical",{top:r,right:n,bottom:o,left:a,height:l,width:d}=this.trackBoundingClientRect,h=i?e:t,u=i?{start:r,end:o,size:l}:{start:a,end:n,size:d},f=(i||s?u.end-h:h-u.start)/u.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*f)}handleBlur(){this.isRange?requestAnimationFrame(()=>{const t=this.shadowRoot?.activeElement;t===this.thumbMin||t===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(t){const e=t.target;this.isRange?(e===this.thumbMin?this.activeThumb="min":e===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(t){const e=this.localize.dir()==="rtl",s=t.target;if(this.disabled||this.readonly||this.isRange&&(s===this.thumbMin?this.activeThumb="min":s===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;const i=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value;let r=i;switch(t.key){case"ArrowUp":case(e?"ArrowLeft":"ArrowRight"):t.preventDefault(),r=this.clampAndRoundToStep(i+this.step);break;case"ArrowDown":case(e?"ArrowRight":"ArrowLeft"):t.preventDefault(),r=this.clampAndRoundToStep(i-this.step);break;case"Home":t.preventDefault(),r=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":t.preventDefault(),r=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":t.preventDefault();const n=Math.max(i+(this.max-this.min)/10,i+this.step);r=this.clampAndRoundToStep(n);break;case"PageDown":t.preventDefault();const o=Math.min(i-(this.max-this.min)/10,i-this.step);r=this.clampAndRoundToStep(o);break;case"Enter":xu(t,this);return}r!==i&&(this.isRange?(this.activeThumb==="min"?r>this.maxValue?(this.maxValue=r,this.minValue=r):this.minValue=Math.max(this.min,r):r<this.minValue?(this.minValue=r,this.maxValue=r):this.maxValue=Math.min(this.max,r),this.updateFormValue()):this.value=yt(r,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(t){t.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(t,e){const s=this.value;this.value=this.getValueFromCoordinates(t,e),this.value!==s&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(t,e,s){const i=this.getValueFromCoordinates(t,e),r=s==="min"?this.minValue:this.maxValue;s==="min"?i>this.maxValue?(this.maxValue=i,this.minValue=i):this.minValue=Math.max(this.min,i):i<this.minValue?(this.minValue=i,this.maxValue=i):this.maxValue=Math.min(this.max,i),r!==(s==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;const t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(t&&(t.open=!0),e&&(e.open=!1)):this.activeThumb==="max"&&(e&&(e.open=!0),t&&(t.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;const t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");t&&(t.open=!1),e&&(e.open=!1)}updateFormValue(t){if(this.isRange){const e=new FormData;e.append(this.name||"",String(this.minValue)),e.append(this.name||"",String(this.maxValue)),this.setValue(e,e);return}super.updateFormValue(t)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(const t of ku())if(t===this.thumbMin){this.thumbMin.blur();break}else if(t===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){const t=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=yt(t,this.min,this.maxValue),this.updateFormValue()}else{const t=this.clampAndRoundToStep(this.value-this.step);this.value=t}}stepUp(){if(this.isRange){const t=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=yt(t,this.minValue,this.max),this.updateFormValue()}else{const t=this.clampAndRoundToStep(this.value+this.step);this.value=t}}render(){const t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),s=this.label?!0:!!t,i=this.hint?!0:!!e,r=this.hasSlotController.test("reference"),n=T({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),o=[];if(this.withMarkers)for(let v=this.min;v<=this.max;v+=this.step)o.push(this.getPercentageFromValue(v));const a=c`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${T({vh:!s,"has-label":s})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,l=c`
      <div
        id="hint"
        part="hint"
        class=${T({"has-slotted":i})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,d=this.withMarkers?c`
          <div id="markers" part="markers">
            ${o.map(v=>c`<span part="marker" class="marker" style=${Y({"--position":`${v}%`})}></span>`)}
          </div>
        `:"",h=r?c`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        `:"",u=(v,f)=>this.withTooltip?c`
            <wa-tooltip
              id=${`tooltip${v!=="thumb"?"-"+v:""}`}
              part="tooltip"
              exportparts="
                base:tooltip__base,
                tooltip:tooltip__tooltip,
                body:tooltip__body,
                tooltip__arrow:tooltip__arrow
              "
              trigger="manual"
              distance=${this.tooltipDistance}
              placement=${this.tooltipPlacement}
              for=${v}
              activation="manual"
              dir=${this.localize.dir()}
            >
              <span aria-hidden="true">
                ${typeof this.valueFormatter=="function"?this.valueFormatter(f):this.localize.number(f)}
              </span>
            </wa-tooltip>
          `:"";if(this.isRange){const v=yt(this.getPercentageFromValue(this.minValue),0,100),f=yt(this.getPercentageFromValue(this.maxValue),0,100);return c`
        ${a}

        <div id="slider" part="slider" class=${n}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${Y({"--start":`${Math.min(v,f)}%`,"--end":`${Math.max(v,f)}%`})}
            ></div>

            ${d}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${Y({"--position":`${v}%`})}
              role="slider"
              aria-valuemin=${this.min}
              aria-valuenow=${this.minValue}
              aria-valuetext=${typeof this.valueFormatter=="function"?this.valueFormatter(this.minValue):this.localize.number(this.minValue)}
              aria-valuemax=${this.max}
              aria-label="${this.label?`${this.label} (minimum value)`:"Minimum value"}"
              aria-orientation=${this.orientation}
              aria-disabled=${this.disabled?"true":"false"}
              aria-readonly=${this.readonly?"true":"false"}
              tabindex=${this.disabled?-1:0}
              @blur=${this.handleBlur}
              @focus=${this.handleFocus}
              @keydown=${this.handleKeyDown}
            ></span>

            <span
              id="thumb-max"
              part="thumb thumb-max"
              style=${Y({"--position":`${f}%`})}
              role="slider"
              aria-valuemin=${this.min}
              aria-valuenow=${this.maxValue}
              aria-valuetext=${typeof this.valueFormatter=="function"?this.valueFormatter(this.maxValue):this.localize.number(this.maxValue)}
              aria-valuemax=${this.max}
              aria-label="${this.label?`${this.label} (maximum value)`:"Maximum value"}"
              aria-orientation=${this.orientation}
              aria-disabled=${this.disabled?"true":"false"}
              aria-readonly=${this.readonly?"true":"false"}
              tabindex=${this.disabled?-1:0}
              @blur=${this.handleBlur}
              @focus=${this.handleFocus}
              @keydown=${this.handleKeyDown}
            ></span>
          </div>

          ${h} ${l}
        </div>

        ${u("thumb-min",this.minValue)} ${u("thumb-max",this.maxValue)}
      `}else{const v=yt(this.getPercentageFromValue(this.value),0,100),f=yt(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return c`
        ${a}

        <div
          id="slider"
          part="slider"
          class=${n}
          role="slider"
          aria-disabled=${this.disabled?"true":"false"}
          aria-readonly=${this.disabled?"true":"false"}
          aria-orientation=${this.orientation}
          aria-valuemin=${this.min}
          aria-valuenow=${this.value}
          aria-valuetext=${typeof this.valueFormatter=="function"?this.valueFormatter(this.value):this.localize.number(this.value)}
          aria-valuemax=${this.max}
          aria-labelledby="label"
          aria-describedby="hint"
          tabindex=${this.disabled?-1:0}
          @blur=${this.handleBlur}
          @focus=${this.handleFocus}
          @keydown=${this.handleKeyDown}
        >
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${Y({"--start":`${f}%`,"--end":`${v}%`})}
            ></div>

            ${d}
            <span id="thumb" part="thumb" style=${Y({"--position":`${v}%`})}></span>
          </div>

          ${h} ${l}
        </div>

        ${u("thumb",this.value)}
      `}}};z.formAssociated=!0;z.observeSlots=!0;z.css=[$i,Xr,Y2];m([B("#slider")],z.prototype,"slider",2);m([B("#thumb")],z.prototype,"thumb",2);m([B("#thumb-min")],z.prototype,"thumbMin",2);m([B("#thumb-max")],z.prototype,"thumbMax",2);m([B("#track")],z.prototype,"track",2);m([B("#tooltip")],z.prototype,"tooltip",2);m([p()],z.prototype,"label",2);m([p({attribute:"hint"})],z.prototype,"hint",2);m([p({reflect:!0})],z.prototype,"name",2);m([p({type:Number,attribute:"min-value"})],z.prototype,"minValue",2);m([p({type:Number,attribute:"max-value"})],z.prototype,"maxValue",2);m([p({attribute:"value",reflect:!0,type:Number})],z.prototype,"defaultValue",2);m([D()],z.prototype,"value",1);m([p({type:Boolean,reflect:!0})],z.prototype,"range",2);m([p({type:Boolean})],z.prototype,"disabled",2);m([p({type:Boolean,reflect:!0})],z.prototype,"readonly",2);m([p({reflect:!0})],z.prototype,"orientation",2);m([p({reflect:!0})],z.prototype,"size",2);m([lt("size")],z.prototype,"handleSizeChange",1);m([p({attribute:"indicator-offset",type:Number})],z.prototype,"indicatorOffset",2);m([p({type:Number})],z.prototype,"min",2);m([p({type:Number})],z.prototype,"max",2);m([p({type:Number})],z.prototype,"step",2);m([p({type:Boolean})],z.prototype,"autofocus",2);m([p({attribute:"tooltip-distance",type:Number})],z.prototype,"tooltipDistance",2);m([p({attribute:"tooltip-placement",reflect:!0})],z.prototype,"tooltipPlacement",2);m([p({attribute:"with-markers",type:Boolean})],z.prototype,"withMarkers",2);m([p({attribute:"with-tooltip",type:Boolean})],z.prototype,"withTooltip",2);m([p({attribute:"with-label",type:Boolean})],z.prototype,"withLabel",2);m([p({attribute:"with-hint",type:Boolean})],z.prototype,"withHint",2);m([p({attribute:!1})],z.prototype,"valueFormatter",2);z=m([R("wa-slider")],z);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var G2=gt`
  :host {
    --max-width: 30ch;

    /** These styles are added so we don't interfere in the DOM. */
    display: inline-block;
    position: absolute;

    /** Defaults for inherited CSS properties */
    color: var(--wa-tooltip-content-color);
    font-size: var(--wa-tooltip-font-size);
    line-height: var(--wa-tooltip-line-height);
    text-align: start;
    white-space: normal;
  }

  .tooltip {
    --arrow-size: var(--wa-tooltip-arrow-size);
    --arrow-color: var(--wa-tooltip-background-color);
  }

  .tooltip::part(popup) {
    z-index: 1000;
  }

  .tooltip[placement^='top']::part(popup) {
    transform-origin: bottom;
  }

  .tooltip[placement^='bottom']::part(popup) {
    transform-origin: top;
  }

  .tooltip[placement^='left']::part(popup) {
    transform-origin: right;
  }

  .tooltip[placement^='right']::part(popup) {
    transform-origin: left;
  }

  .body {
    display: block;
    width: max-content;
    max-width: var(--max-width);
    border-radius: var(--wa-tooltip-border-radius);
    background-color: var(--wa-tooltip-background-color);
    border: var(--wa-tooltip-border-width) var(--wa-tooltip-border-style) var(--wa-tooltip-border-color);
    padding: 0.25em 0.5em;
    user-select: none;
    -webkit-user-select: none;
  }

  .tooltip {
    --popup-border-width: var(--wa-tooltip-border-width);

    /* Inset box-shadow, not a border: Safari seams a clip-path edge that runs along a border. */
    &::part(arrow) {
      box-shadow: inset calc(-1 * var(--wa-tooltip-border-width)) calc(-1 * var(--wa-tooltip-border-width)) 0 0
        var(--wa-tooltip-border-color);
    }
  }
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var J2=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Z2=class extends Event{constructor(t){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=t}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Q2=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var t0=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var e0=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var s0=gt`
  :host {
    --arrow-color: black;
    --arrow-size: var(--wa-tooltip-arrow-size);
    --popup-border-width: 0px;
    --show-duration: var(--wa-transition-fast);
    --hide-duration: var(--wa-transition-fast);

    /*
     * These properties are computed to account for the arrow's dimensions after being rotated 45º. The constant
     * 0.7071 is derived from sin(45) to calculate the length of the arrow after rotation.
     *
     * The diamond will be translated inward by --arrow-base-offset, the border thickness, to centralise it on
     * the inner edge of the popup border. This also means we need to increase the size of the arrow by the
     * same amount to compensate.
     *
     * A diamond shaped clipping mask is used to avoid overlap of popup content. This extends slightly inward so
     * the popup border is covered with no sub-pixel rounding artifacts. The diamond corners are mitred at 22.5º
     * to properly merge any arrow border with the popup border. The constant 1.4142 is derived from 1 + tan(22.5).
     *
     */
    --arrow-base-offset: var(--popup-border-width);
    --arrow-size-diagonal: calc((var(--arrow-size) + var(--arrow-base-offset)) * 0.7071);
    --arrow-padding-offset: calc(var(--arrow-size-diagonal) - var(--arrow-size));
    --arrow-size-div: calc(var(--arrow-size-diagonal) * 2);
    --arrow-clipping-corner: calc(var(--arrow-base-offset) * 1.4142);

    display: contents;
  }

  .popup {
    position: absolute;
    isolation: isolate;
    max-width: var(--auto-size-available-width, none);
    max-height: var(--auto-size-available-height, none);

    /* Clear UA styles for [popover] */
    :where(&) {
      inset: unset;
      padding: unset;
      margin: unset;
      width: unset;
      height: unset;
      color: unset;
      background: unset;
      border: unset;
      overflow: unset;
    }
  }

  .popup-fixed {
    position: fixed;
  }

  .popup:not(.popup-active) {
    display: none;
  }

  .arrow {
    position: absolute;
    width: var(--arrow-size-div);
    height: var(--arrow-size-div);
    background: var(--arrow-color);
    z-index: 3;
    clip-path: polygon(
      var(--arrow-clipping-corner) 100%,
      var(--arrow-base-offset) calc(100% - var(--arrow-base-offset)),
      calc(var(--arrow-base-offset) - 2px) calc(100% - var(--arrow-base-offset)),
      calc(100% - var(--arrow-base-offset)) calc(var(--arrow-base-offset) - 2px),
      calc(100% - var(--arrow-base-offset)) var(--arrow-base-offset),
      100% var(--arrow-clipping-corner),
      100% 100%
    );
    rotate: 45deg;
  }

  :host([data-current-placement|='left']) .arrow {
    rotate: -45deg;
  }

  :host([data-current-placement|='right']) .arrow {
    rotate: 135deg;
  }

  :host([data-current-placement|='bottom']) .arrow {
    rotate: 225deg;
  }

  /* Hover bridge */
  .popup-hover-bridge:not(.popup-hover-bridge-visible) {
    display: none;
  }

  .popup-hover-bridge {
    position: fixed;
    z-index: 899;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    clip-path: polygon(
      var(--hover-bridge-top-left-x, 0) var(--hover-bridge-top-left-y, 0),
      var(--hover-bridge-top-right-x, 0) var(--hover-bridge-top-right-y, 0),
      var(--hover-bridge-bottom-right-x, 0) var(--hover-bridge-bottom-right-y, 0),
      var(--hover-bridge-bottom-left-x, 0) var(--hover-bridge-bottom-left-y, 0)
    );
  }

  /* Built-in animations */
  .show {
    animation: show var(--show-duration) ease;
  }

  .hide {
    animation: show var(--hide-duration) ease reverse;
  }

  @keyframes show {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  .show-with-scale {
    animation: show-with-scale var(--show-duration) ease;
  }

  .hide-with-scale {
    animation: show-with-scale var(--hide-duration) ease reverse;
  }

  @keyframes show-with-scale {
    from {
      opacity: 0;
      scale: 0.8;
    }
    to {
      opacity: 1;
      scale: 1;
    }
  }
`;const we=Math.min,Qt=Math.max,gr=Math.round,ji=Math.floor,te=t=>({x:t,y:t}),i0={left:"right",right:"left",bottom:"top",top:"bottom"};function Lu(t,e,s){return Qt(t,we(e,s))}function Rs(t,e){return typeof t=="function"?t(e):t}function qe(t){return t.split("-")[0]}function Ps(t){return t.split("-")[1]}function Au(t){return t==="x"?"y":"x"}function Ia(t){return t==="y"?"height":"width"}function Zt(t){const e=t[0];return e==="t"||e==="b"?"y":"x"}function za(t){return Au(Zt(t))}function r0(t,e,s){s===void 0&&(s=!1);const i=Ps(t),r=za(t),n=Ia(r);let o=r==="x"?i===(s?"end":"start")?"right":"left":i==="start"?"bottom":"top";return e.reference[n]>e.floating[n]&&(o=wr(o)),[o,wr(o)]}function n0(t){const e=wr(t);return[Ao(t),e,Ao(e)]}function Ao(t){return t.includes("start")?t.replace("start","end"):t.replace("end","start")}const rc=["left","right"],nc=["right","left"],o0=["top","bottom"],a0=["bottom","top"];function l0(t,e,s){switch(t){case"top":case"bottom":return s?e?nc:rc:e?rc:nc;case"left":case"right":return e?o0:a0;default:return[]}}function c0(t,e,s,i){const r=Ps(t);let n=l0(qe(t),s==="start",i);return r&&(n=n.map(o=>o+"-"+r),e&&(n=n.concat(n.map(Ao)))),n}function wr(t){const e=qe(t);return i0[e]+t.slice(e.length)}function d0(t){var e,s,i,r;return{top:(e=t.top)!=null?e:0,right:(s=t.right)!=null?s:0,bottom:(i=t.bottom)!=null?i:0,left:(r=t.left)!=null?r:0}}function Tu(t){return typeof t!="number"?d0(t):{top:t,right:t,bottom:t,left:t}}function yr(t){const{x:e,y:s,width:i,height:r}=t;return{width:i,height:r,top:s,left:e,right:e+i,bottom:s+r,x:e,y:s}}function oc(t,e,s){let{reference:i,floating:r}=t;const n=Zt(e),o=za(e),a=Ia(o),l=qe(e),d=n==="y",h=i.x+i.width/2-r.width/2,u=i.y+i.height/2-r.height/2,v=i[a]/2-r[a]/2;let f;switch(l){case"top":f={x:h,y:i.y-r.height};break;case"bottom":f={x:h,y:i.y+i.height};break;case"right":f={x:i.x+i.width,y:u};break;case"left":f={x:i.x-r.width,y:u};break;default:f={x:i.x,y:i.y}}const g=Ps(e);return g&&(f[o]+=v*(g==="end"?1:-1)*(s&&d?-1:1)),f}async function u0(t,e){var s;e===void 0&&(e={});const{x:i,y:r,platform:n,rects:o,elements:a,strategy:l}=t,{boundary:d="clippingAncestors",rootBoundary:h="viewport",elementContext:u="floating",altBoundary:v=!1,padding:f=0}=Rs(e,t),g=Tu(f),b=a[v?u==="floating"?"reference":"floating":u],_=yr(await n.getClippingRect({element:(s=await(n.isElement==null?void 0:n.isElement(b)))==null||s?b:b.contextElement||await(n.getDocumentElement==null?void 0:n.getDocumentElement(a.floating)),boundary:d,rootBoundary:h,strategy:l})),S=u==="floating"?{x:i,y:r,width:o.floating.width,height:o.floating.height}:o.reference,$=await(n.getOffsetParent==null?void 0:n.getOffsetParent(a.floating)),k=await(n.isElement==null?void 0:n.isElement($))&&await(n.getScale==null?void 0:n.getScale($))||{x:1,y:1},L=yr(n.convertOffsetParentRelativeRectToViewportRelativeRect?await n.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:S,offsetParent:$,strategy:l}):S);return{top:(_.top-L.top+g.top)/k.y,bottom:(L.bottom-_.bottom+g.bottom)/k.y,left:(_.left-L.left+g.left)/k.x,right:(L.right-_.right+g.right)/k.x}}const h0=50,p0=async(t,e,s)=>{const{placement:i="bottom",strategy:r="absolute",middleware:n=[],platform:o}=s,a=o.detectOverflow?o:{...o,detectOverflow:u0},l=await(o.isRTL==null?void 0:o.isRTL(e));let d=await o.getElementRects({reference:t,floating:e,strategy:r}),{x:h,y:u}=oc(d,i,l),v=i,f=0;const g={};for(let y=0;y<n.length;y++){const b=n[y];if(!b)continue;const{name:_,fn:S}=b,{x:$,y:k,data:L,reset:P}=await S({x:h,y:u,initialPlacement:i,placement:v,strategy:r,middlewareData:g,rects:d,platform:a,elements:{reference:t,floating:e}});h=$??h,u=k??u,g[_]={...g[_],...L},P&&f<h0&&(f++,typeof P=="object"&&(P.placement&&(v=P.placement),P.rects&&(d=P.rects===!0?await o.getElementRects({reference:t,floating:e,strategy:r}):P.rects),{x:h,y:u}=oc(d,v,l)),y=-1)}return{x:h,y:u,placement:v,strategy:r,middlewareData:g}},f0=t=>({name:"arrow",options:t,async fn(e){const{x:s,y:i,placement:r,rects:n,platform:o,elements:a,middlewareData:l}=e,{element:d,padding:h=0}=Rs(t,e)||{};if(d==null)return{};const u=Tu(h),v={x:s,y:i},f=za(r),g=Ia(f),y=await o.getDimensions(d),b=f==="y",_=b?"top":"left",S=b?"bottom":"right",$=b?"clientHeight":"clientWidth",k=n.reference[g]+n.reference[f]-v[f]-n.floating[g],L=v[f]-n.reference[f],P=await(o.getOffsetParent==null?void 0:o.getOffsetParent(d));let E=P?P[$]:0;(!E||!await(o.isElement==null?void 0:o.isElement(P)))&&(E=a.floating[$]||n.floating[g]);const M=k/2-L/2,st=E/2-y[g]/2-1,X=we(u[_],st),ht=we(u[S],st),oe=E-y[g]-ht,Bt=E/2-y[g]/2+M,Tt=Lu(X,Bt,oe),Ae=!l.arrow&&Ps(r)!=null&&Bt!==Tt&&n.reference[g]/2-(Bt<X?X:ht)-y[g]/2<0,Kt=Ae?Bt<X?Bt-X:Bt-oe:0;return{[f]:v[f]+Kt,data:{[f]:Tt,centerOffset:Bt-Tt-Kt,...Ae&&{alignmentOffset:Kt}},reset:Ae}}}),m0=function(t){return t===void 0&&(t={}),{name:"flip",options:t,async fn(e){var s,i;const{placement:r,middlewareData:n,rects:o,initialPlacement:a,platform:l,elements:d}=e,{mainAxis:h=!0,crossAxis:u=!0,fallbackPlacements:v,fallbackStrategy:f="bestFit",fallbackAxisSideDirection:g="none",flipAlignment:y=!0,...b}=Rs(t,e);if((s=n.arrow)!=null&&s.alignmentOffset)return{};const _=qe(r),S=Zt(a),$=qe(a)===a,k=await(l.isRTL==null?void 0:l.isRTL(d.floating)),L=v||($||!y?[wr(a)]:n0(a)),P=g!=="none";!v&&P&&L.push(...c0(a,y,g,k));const E=[a,...L],M=await l.detectOverflow(e,b),st=[];let X=((i=n.flip)==null?void 0:i.overflows)||[];if(h&&st.push(M[_]),u){const Tt=r0(r,o,k);st.push(M[Tt[0]],M[Tt[1]])}if(X=[...X,{placement:r,overflows:st}],!st.every(Tt=>Tt<=0)){var ht,oe;const Tt=(((ht=n.flip)==null?void 0:ht.index)||0)+1,Ae=E[Tt];if(Ae&&(!(u==="alignment"?S!==Zt(Ae):!1)||X.every(Et=>Zt(Et.placement)===S?Et.overflows[0]>0:!0)))return{data:{index:Tt,overflows:X},reset:{placement:Ae}};let Kt=(oe=X.filter(Te=>Te.overflows[0]<=0).sort((Te,Et)=>Te.overflows[1]-Et.overflows[1])[0])==null?void 0:oe.placement;if(!Kt)switch(f){case"bestFit":{var Bt;const Te=(Bt=X.filter(Et=>{if(P){const ae=Zt(Et.placement);return ae===S||ae==="y"}return!0}).map(Et=>[Et.placement,Et.overflows.filter(ae=>ae>0).reduce((ae,cm)=>ae+cm,0)]).sort((Et,ae)=>Et[1]-ae[1])[0])==null?void 0:Bt[0];Te&&(Kt=Te);break}case"initialPlacement":Kt=a;break}if(r!==Kt)return{reset:{placement:Kt}}}return{}}}},v0=new Set(["left","top"]);async function g0(t,e){const{placement:s,platform:i,elements:r}=t,n=await(i.isRTL==null?void 0:i.isRTL(r.floating)),o=qe(s),a=Ps(s),l=Zt(s)==="y",d=v0.has(o)?-1:1,h=n&&l?-1:1,u=Rs(e,t);let{mainAxis:v,crossAxis:f,alignmentAxis:g}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return a&&typeof g=="number"&&(f=a==="end"?g*-1:g),l?{x:f*h,y:v*d}:{x:v*d,y:f*h}}const w0=function(t){return t===void 0&&(t=0),{name:"offset",options:t,async fn(e){var s,i;const{x:r,y:n,placement:o,middlewareData:a}=e,l=await g0(e,t);return o===((s=a.offset)==null?void 0:s.placement)&&(i=a.arrow)!=null&&i.alignmentOffset?{}:{x:r+l.x,y:n+l.y,data:{...l,placement:o}}}}},y0=function(t){return t===void 0&&(t={}),{name:"shift",options:t,async fn(e){const{x:s,y:i,placement:r,platform:n}=e,{mainAxis:o=!0,crossAxis:a=!1,limiter:l={fn:S=>{let{x:$,y:k}=S;return{x:$,y:k}}},...d}=Rs(t,e),h={x:s,y:i},u=await n.detectOverflow(e,d),v=Zt(r),f=Au(v);let g=h[f],y=h[v];const b=(S,$)=>Lu($+u[S==="y"?"top":"left"],$,$-u[S==="y"?"bottom":"right"]);o&&(g=b(f,g)),a&&(y=b(v,y));const _=l.fn({...e,[f]:g,[v]:y});return{..._,data:{x:_.x-s,y:_.y-i,enabled:{[f]:o,[v]:a}}}}}},b0=function(t){return t===void 0&&(t={}),{name:"size",options:t,async fn(e){const{placement:s,rects:i,platform:r,elements:n}=e,{apply:o=()=>{},...a}=Rs(t,e),l=await r.detectOverflow(e,a),d=qe(s),h=Ps(s),u=Zt(s)==="y",{width:v,height:f}=i.floating;let g,y;d==="top"||d==="bottom"?(g=d,y=h===(await(r.isRTL==null?void 0:r.isRTL(n.floating))?"start":"end")?"left":"right"):(y=d,g=h==="end"?"top":"bottom");const b=f-l.top-l.bottom,_=v-l.left-l.right,S=we(f-l[g],b),$=we(v-l[y],_),k=e.middlewareData.shift,L=!k;let P=S,E=$;k!=null&&k.enabled.x&&(E=_),k!=null&&k.enabled.y&&(P=b),L&&!h&&(u?E=v-2*Qt(l.left,l.right):P=f-2*Qt(l.top,l.bottom)),await o({...e,availableWidth:E,availableHeight:P});const M=await r.getDimensions(n.floating);return v!==M.width||f!==M.height?{reset:{rects:!0}}:{}}}};function Gr(){return typeof window<"u"}function Ms(t){return Eu(t)?(t.nodeName||"").toLowerCase():"#document"}function ct(t){var e;return(t==null||(e=t.ownerDocument)==null?void 0:e.defaultView)||window}function re(t){var e;return(e=(Eu(t)?t.ownerDocument:t.document)||window.document)==null?void 0:e.documentElement}function Eu(t){return Gr()?t instanceof Node||t instanceof ct(t).Node:!1}function jt(t){return Gr()?t instanceof Element||t instanceof ct(t).Element:!1}function Ce(t){return Gr()?t instanceof HTMLElement||t instanceof ct(t).HTMLElement:!1}function ac(t){return!Gr()||typeof ShadowRoot>"u"?!1:t instanceof ShadowRoot||t instanceof ct(t).ShadowRoot}function Jr(t){const{overflow:e,overflowX:s,overflowY:i,display:r}=Ut(t);return/auto|scroll|overlay|hidden|clip/.test(e+i+s)&&r!=="inline"&&r!=="contents"}function _0(t){return/^(table|td|th)$/.test(Ms(t))}function Zr(t){try{if(t.matches(":popover-open"))return!0}catch{}try{return t.matches(":modal")}catch{return!1}}const x0=/transform|translate|scale|rotate|perspective|filter/,$0=/paint|layout|strict|content/,Pe=t=>!!t&&t!=="none";let qn;function Qr(t){const e=jt(t)?Ut(t):t;return Pe(e.transform)||Pe(e.translate)||Pe(e.scale)||Pe(e.rotate)||Pe(e.perspective)||!Fa()&&(Pe(e.backdropFilter)||Pe(e.filter))||x0.test(e.willChange||"")||$0.test(e.contain||"")}function C0(t){let e=Ye(t);for(;Ce(e)&&!ni(e);){if(Qr(e))return e;if(Zr(e))return null;e=Ye(e)}return null}function Fa(){return qn==null&&(qn=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),qn}function ni(t){return/^(html|body|#document)$/.test(Ms(t))}function Ut(t){return ct(t).getComputedStyle(t)}function tn(t){return jt(t)?{scrollLeft:t.scrollLeft,scrollTop:t.scrollTop}:{scrollLeft:t.scrollX,scrollTop:t.scrollY}}function Ye(t){if(Ms(t)==="html")return t;const e=t.assignedSlot||t.parentNode||ac(t)&&t.host||re(t);return ac(e)?e.host:e}function Ru(t){const e=Ye(t);return ni(e)?(t.ownerDocument||t).body:Ce(e)&&Jr(e)?e:Ru(e)}function bs(t,e,s){var i;e===void 0&&(e=[]),s===void 0&&(s=!0);const r=Ru(t),n=r===((i=t.ownerDocument)==null?void 0:i.body),o=ct(r);if(n){const a=To(o);return e.concat(o,o.visualViewport||[],Jr(r)?r:[],a&&s?bs(a):[])}else return e.concat(r,bs(r,[],s))}function To(t){return t.parent&&Object.getPrototypeOf(t.parent)?t.frameElement:null}function Pu(t){const e=Ut(t);let s=parseFloat(e.width)||0,i=parseFloat(e.height)||0;const r=Ce(t),n=r?t.offsetWidth:s,o=r?t.offsetHeight:i,a=gr(s)!==n||gr(i)!==o;return a&&(s=n,i=o),{width:s,height:i,$:a}}function Da(t){return jt(t)?t:t.contextElement}function us(t){const e=Da(t);if(!Ce(e))return te(1);const s=e.getBoundingClientRect(),{width:i,height:r,$:n}=Pu(e);let o=(n?gr(s.width):s.width)/i,a=(n?gr(s.height):s.height)/r;return(!o||!Number.isFinite(o))&&(o=1),(!a||!Number.isFinite(a))&&(a=1),{x:o,y:a}}const k0=te(0);function Mu(t){const e=ct(t);return!Fa()||!e.visualViewport?k0:{x:e.visualViewport.offsetLeft,y:e.visualViewport.offsetTop}}function S0(t,e,s){return e===void 0&&(e=!1),!!s&&e&&s===ct(t)}function We(t,e,s,i){e===void 0&&(e=!1),s===void 0&&(s=!1);const r=t.getBoundingClientRect(),n=Da(t);let o=te(1);e&&(i?jt(i)&&(o=us(i)):o=us(t));const a=S0(n,s,i)?Mu(n):te(0);let l=(r.left+a.x)/o.x,d=(r.top+a.y)/o.y,h=r.width/o.x,u=r.height/o.y;if(n&&i){const v=ct(n),f=jt(i)?ct(i):i;let g=v,y=To(g);for(;y&&f!==g;){const b=us(y),_=y.getBoundingClientRect(),S=Ut(y),$=_.left+(y.clientLeft+parseFloat(S.paddingLeft))*b.x,k=_.top+(y.clientTop+parseFloat(S.paddingTop))*b.y;l*=b.x,d*=b.y,h*=b.x,u*=b.y,l+=$,d+=k,g=ct(y),y=To(g)}}return yr({width:h,height:u,x:l,y:d})}function en(t,e){const s=tn(t).scrollLeft;return e?e.left+s:We(re(t)).left+s}function Ou(t,e){const s=t.getBoundingClientRect(),i=s.left+e.scrollLeft-en(t,s),r=s.top+e.scrollTop;return{x:i,y:r}}function L0(t){let{elements:e,rect:s,offsetParent:i,strategy:r}=t;const n=r==="fixed",o=re(i),a=e?Zr(e.floating):!1;if(i===o||a&&n)return s;let l={scrollLeft:0,scrollTop:0},d=te(1);const h=te(0),u=Ce(i);if((u||!n)&&((Ms(i)!=="body"||Jr(o))&&(l=tn(i)),u)){const f=We(i);d=us(i),h.x=f.x+i.clientLeft,h.y=f.y+i.clientTop}const v=o&&!u&&!n?Ou(o,l):te(0);return{width:s.width*d.x,height:s.height*d.y,x:s.x*d.x-l.scrollLeft*d.x+h.x+v.x,y:s.y*d.y-l.scrollTop*d.y+h.y+v.y}}function A0(t){return t.getClientRects?Array.from(t.getClientRects()):[]}function T0(t){const e=tn(t),s=t.ownerDocument.body,i=Qt(t.scrollWidth,t.clientWidth,s.scrollWidth,s.clientWidth),r=Qt(t.scrollHeight,t.clientHeight,s.scrollHeight,s.clientHeight);let n=-e.scrollLeft+en(t);const o=-e.scrollTop;return Ut(s).direction==="rtl"&&(n+=Qt(t.clientWidth,s.clientWidth)-i),{width:i,height:r,x:n,y:o}}const E0=25;function R0(t,e,s){s===void 0&&(s="viewport");const i=s==="layoutViewport",r=ct(t),n=re(t),o=r.visualViewport;let a=n.clientWidth,l=n.clientHeight,d=0,h=0;if(o){const v=!Fa()||e==="fixed";i?v||(d=-o.offsetLeft,h=-o.offsetTop):(a=o.width,l=o.height,v&&(d=o.offsetLeft,h=o.offsetTop))}if(en(n)<=0){const v=n.ownerDocument,f=v.body,g=getComputedStyle(f),y=v.compatMode==="CSS1Compat"&&parseFloat(g.marginLeft)+parseFloat(g.marginRight)||0,b=Math.abs(n.clientWidth-f.clientWidth-y),_=getComputedStyle(n).scrollbarGutter==="stable both-edges"?b/2:b;_<=E0&&(a-=_)}return{width:a,height:l,x:d,y:h}}function P0(t,e){const s=We(t,!0,e==="fixed"),i=s.top+t.clientTop,r=s.left+t.clientLeft,n=us(t),o=t.clientWidth*n.x,a=t.clientHeight*n.y,l=r*n.x,d=i*n.y;return{width:o,height:a,x:l,y:d}}function lc(t,e,s){let i;if(e==="viewport"||e==="layoutViewport")i=R0(t,s,e);else if(e==="document")i=T0(re(t));else if(jt(e))i=P0(e,s);else{const r=Mu(t);i={x:e.x-r.x,y:e.y-r.y,width:e.width,height:e.height}}return yr(i)}function M0(t,e){const s=e.get(t);if(s)return s;let i=bs(t,[],!1).filter(a=>jt(a)&&Ms(a)!=="body"),r=null;const n=Ut(t).position==="fixed";let o=n?Ye(t):t;for(;jt(o)&&!ni(o);){const a=Ut(o),l=Qr(o),d=r?r.position:n?"fixed":"";!l&&(d==="fixed"||d==="absolute"&&a.position==="static")?i=i.filter(u=>u!==o):r=a,o=Ye(o)}return e.set(t,i),i}function O0(t){let{element:e,boundary:s,rootBoundary:i,strategy:r}=t;const o=[...s==="clippingAncestors"?Zr(e)?[]:M0(e,this._c):[].concat(s),i],a=lc(e,o[0],r);let l=a.top,d=a.right,h=a.bottom,u=a.left;for(let v=1;v<o.length;v++){const f=lc(e,o[v],r);l=Qt(f.top,l),d=we(f.right,d),h=we(f.bottom,h),u=Qt(f.left,u)}return{width:d-u,height:h-l,x:u,y:l}}function I0(t){const{width:e,height:s}=Pu(t);return{width:e,height:s}}function z0(t,e,s){const i=Ce(e),r=re(e),n=s==="fixed",o=We(t,!0,n,e);let a={scrollLeft:0,scrollTop:0};const l=te(0);if((i||!n)&&((Ms(e)!=="body"||Jr(r))&&(a=tn(e)),i)){const v=We(e,!0,n,e);l.x=v.x+e.clientLeft,l.y=v.y+e.clientTop}!i&&r&&(l.x=en(r));const d=r&&!i&&!n?Ou(r,a):te(0),h=o.left+a.scrollLeft-l.x-d.x,u=o.top+a.scrollTop-l.y-d.y;return{x:h,y:u,width:o.width,height:o.height}}function Yn(t){return Ut(t).position==="static"}function cc(t,e){if(!Ce(t)||Ut(t).position==="fixed")return null;if(e)return e(t);let s=t.offsetParent;return re(t)===s&&(s=s.ownerDocument.body),s}function Iu(t,e){const s=ct(t);if(Zr(t))return s;if(!Ce(t)){let r=Ye(t);for(;r&&!ni(r);){if(jt(r)&&!Yn(r))return r;r=Ye(r)}return s}let i=cc(t,e);for(;i&&_0(i)&&Yn(i);)i=cc(i,e);return i&&ni(i)&&Yn(i)&&!Qr(i)?s:i||C0(t)||s}const F0=async function(t){const e=this.getOffsetParent||Iu,s=this.getDimensions,i=await s(t.floating);return{reference:z0(t.reference,await e(t.floating),t.strategy),floating:{x:0,y:0,width:i.width,height:i.height}}};function D0(t){return Ut(t).direction==="rtl"}const rr={convertOffsetParentRelativeRectToViewportRelativeRect:L0,getDocumentElement:re,getClippingRect:O0,getOffsetParent:Iu,getElementRects:F0,getClientRects:A0,getDimensions:I0,getScale:us,isElement:jt,isRTL:D0};function zu(t,e){return t.x===e.x&&t.y===e.y&&t.width===e.width&&t.height===e.height}function B0(t,e,s){let i=null,r;const n=re(t);function o(){var h;clearTimeout(r),(h=i)==null||h.disconnect(),i=null}function a(h,u){h===void 0&&(h=!1),u===void 0&&(u=1),o();const v=t.getBoundingClientRect(),{left:f,top:g,width:y,height:b}=v;if(h||e(),!y||!b)return;const _=ji(g),S=ji(n.clientWidth-(f+y)),$=ji(n.clientHeight-(g+b)),k=ji(f),P={rootMargin:-_+"px "+-S+"px "+-$+"px "+-k+"px",threshold:Qt(0,we(1,u))||1};let E=!0;function M(st){const X=st[0].intersectionRatio;if(!zu(v,t.getBoundingClientRect()))return a();if(X!==u){if(!E)return a();X?a(!1,X):r=setTimeout(()=>{a(!1,1e-7)},1e3)}E=!1}try{i=new IntersectionObserver(M,{...P,root:n.ownerDocument})}catch{i=new IntersectionObserver(M,P)}i.observe(t)}const l=ct(t),d=()=>a(s);return l.addEventListener("resize",d),a(!0),()=>{l.removeEventListener("resize",d),o()}}function N0(t,e,s,i){i===void 0&&(i={});const{ancestorScroll:r=!0,ancestorResize:n=!0,elementResize:o=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=i,d=Da(t),h=r||n?[...d?bs(d):[],...e?bs(e):[]]:[];h.forEach(_=>{r&&_.addEventListener("scroll",s),n&&_.addEventListener("resize",s)});const u=d&&a?B0(d,s,n):null;let v=-1,f=null;o&&(f=new ResizeObserver(_=>{let[S]=_;S&&S.target===d&&f&&e&&(f.unobserve(e),cancelAnimationFrame(v),v=requestAnimationFrame(()=>{var $;($=f)==null||$.observe(e)})),s()}),d&&!l&&f.observe(d),e&&f.observe(e));let g,y=l?We(t):null;l&&b();function b(){const _=We(t);y&&!zu(y,_)&&s(),y=_,g=requestAnimationFrame(b)}return s(),()=>{var _;h.forEach(S=>{r&&S.removeEventListener("scroll",s),n&&S.removeEventListener("resize",s)}),u?.(),(_=f)==null||_.disconnect(),f=null,l&&cancelAnimationFrame(g)}}const V0=w0,j0=y0,U0=m0,dc=b0,H0=f0,q0=(t,e,s)=>{const i=new Map,r=s??{},n={...rr,...r.platform,_c:i};return p0(t,e,{...r,platform:n})};function Y0(t){return W0(t)}function Wn(t){return t.assignedSlot?t.assignedSlot:t.parentNode instanceof ShadowRoot?t.parentNode.host:t.parentNode}function W0(t){for(let e=t;e;e=Wn(e))if(e instanceof Element&&getComputedStyle(e).display==="none")return null;for(let e=Wn(t);e;e=Wn(e)){if(!(e instanceof Element))continue;const s=getComputedStyle(e);if(s.display!=="contents"&&(s.position!=="static"||Qr(s)||e.tagName==="BODY"))return e}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function uc(t){return t!==null&&typeof t=="object"&&"getBoundingClientRect"in t&&("contextElement"in t?t instanceof Element:!0)}var K0=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),j=class extends $e{constructor(){super(...arguments),this.localize=new Ci(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){const t=this.anchorEl.getBoundingClientRect(),e=this.popup.getBoundingClientRect(),s=this.placement.includes("top")||this.placement.includes("bottom");let i=0,r=0,n=0,o=0,a=0,l=0,d=0,h=0;s?t.top<e.top?(i=t.left,r=t.bottom,n=t.right,o=t.bottom,a=e.left,l=e.top,d=e.right,h=e.top):(i=e.left,r=e.bottom,n=e.right,o=e.bottom,a=t.left,l=t.top,d=t.right,h=t.top):t.left<e.left?(i=t.right,r=t.top,n=e.left,o=e.top,a=t.right,l=t.bottom,d=e.left,h=e.bottom):(i=e.right,r=e.top,n=t.left,o=t.top,a=e.right,l=e.bottom,d=t.left,h=t.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${i}px`),this.style.setProperty("--hover-bridge-top-left-y",`${r}px`),this.style.setProperty("--hover-bridge-top-right-x",`${n}px`),this.style.setProperty("--hover-bridge-top-right-y",`${o}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${d}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${h}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=K0,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(t){super.updated(t),t.has("active")&&(this.active?this.start():this.stop()),t.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){const t=this.getRootNode();this.anchorEl=t.getElementById(this.anchor)}else this.anchor instanceof Element||uc(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();const t=N0(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){t();return}this.cleanup=t}async stop(){return new Promise(t=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>t())):t()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;const t=[V0({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?t.push(dc({apply:({rects:i})=>{const r=this.sync==="width"||this.sync==="both",n=this.sync==="height"||this.sync==="both";this.popup.style.width=r?`${i.reference.width}px`:"",this.popup.style.height=n?`${i.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let e;this.SUPPORTS_POPOVER&&!uc(this.anchor)&&this.boundary==="scroll"&&(e=bs(this.anchorEl).filter(i=>i instanceof Element)),this.flip&&t.push(U0({boundary:this.flipBoundary||e,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&t.push(j0({boundary:this.shiftBoundary||e,padding:this.shiftPadding})),this.autoSize?t.push(dc({boundary:this.autoSizeBoundary||e,padding:this.autoSizePadding,apply:({availableWidth:i,availableHeight:r})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${r}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${i}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&t.push(H0({element:this.arrowEl,padding:this.arrowPadding}));const s=this.SUPPORTS_POPOVER?i=>rr.getOffsetParent(i,Y0):rr.getOffsetParent;q0(this.anchorEl,this.popup,{placement:this.placement,middleware:t,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...rr,getOffsetParent:s}}).then(({x:i,y:r,middlewareData:n,placement:o})=>{const a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[o.split("-")[0]];if(this.setAttribute("data-current-placement",o),Object.assign(this.popup.style,{left:`${i}px`,top:`${r}px`}),this.arrow){const d=n.arrow.x,h=n.arrow.y;let u="",v="",f="",g="";if(this.arrowPlacement==="start"){const y=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=typeof h=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",v=a?y:"",g=a?"":y}else if(this.arrowPlacement==="end"){const y=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";v=a?"":y,g=a?y:"",f=typeof h=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(g=typeof d=="number"?"calc(50% - var(--arrow-size-diagonal))":"",u=typeof h=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(g=typeof d=="number"?`${d}px`:"",u=typeof h=="number"?`${h}px`:"");Object.assign(this.arrowEl.style,{top:u,right:v,bottom:f,left:g,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new e0)}render(){return c`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${T({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${T({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?c`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};j.css=s0;m([B(".popup")],j.prototype,"popup",2);m([B(".arrow")],j.prototype,"arrowEl",2);m([p({attribute:!1,type:Boolean})],j.prototype,"SUPPORTS_POPOVER",2);m([p()],j.prototype,"anchor",2);m([p({type:Boolean,reflect:!0})],j.prototype,"active",2);m([p({reflect:!0})],j.prototype,"placement",2);m([p()],j.prototype,"boundary",2);m([p({type:Number})],j.prototype,"distance",2);m([p({type:Number})],j.prototype,"skidding",2);m([p({type:Boolean})],j.prototype,"arrow",2);m([p({attribute:"arrow-placement"})],j.prototype,"arrowPlacement",2);m([p({attribute:"arrow-padding",type:Number})],j.prototype,"arrowPadding",2);m([p({type:Boolean})],j.prototype,"flip",2);m([p({attribute:"flip-fallback-placements",converter:{fromAttribute:t=>t.split(" ").map(e=>e.trim()).filter(e=>e!==""),toAttribute:t=>t.join(" ")}})],j.prototype,"flipFallbackPlacements",2);m([p({attribute:"flip-fallback-strategy"})],j.prototype,"flipFallbackStrategy",2);m([p({type:Object})],j.prototype,"flipBoundary",2);m([p({attribute:"flip-padding",type:Number})],j.prototype,"flipPadding",2);m([p({type:Boolean})],j.prototype,"shift",2);m([p({type:Object})],j.prototype,"shiftBoundary",2);m([p({attribute:"shift-padding",type:Number})],j.prototype,"shiftPadding",2);m([p({attribute:"auto-size"})],j.prototype,"autoSize",2);m([p()],j.prototype,"sync",2);m([p({type:Object})],j.prototype,"autoSizeBoundary",2);m([p({attribute:"auto-size-padding",type:Number})],j.prototype,"autoSizePadding",2);m([p({attribute:"hover-bridge",type:Boolean})],j.prototype,"hoverBridge",2);j=m([R("wa-popup")],j);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var De=[];function X0(t){Eo(t),De.push(t)}function Eo(t){for(let e=De.length-1;e>=0;e--)if(De[e]===t){De.splice(e,1);break}}function G0(t){return De.length>0&&De[De.length-1]===t}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function hc(t,e){return new Promise(s=>{function i(r){r.target===t&&(t.removeEventListener(e,i),s())}t.addEventListener(e,i)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function pc(t,e){t.getAnimations(),t.classList.add(e),await new Promise(i=>requestAnimationFrame(()=>i()));const s=[];for(const i of t.getAnimations())i instanceof CSSAnimation&&i.effect?.getComputedTiming().endTime!==1/0&&s.push(i.finished);await Promise.allSettled(s),t.classList.remove(e)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function fc(t,e){for(;e;){if(e===t)return!0;e instanceof Element&&e.assignedSlot?e=e.assignedSlot:e.parentNode?e=e.parentNode:e instanceof ShadowRoot?e=e.host:e=null}return!1}var W=class extends $e{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=t=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||t.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=t=>{t.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=t=>{this.hasTrigger("manual")||t.key==="Escape"&&this.open&&G0(this)&&(t.preventDefault(),t.stopPropagation(),this.hide())},this.handleDocumentClick=t=>{this.hasTrigger("manual")||this.anchor&&t.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=t=>{const e=t.relatedTarget,s=!!(e&&this.anchor&&fc(this.anchor,e)),i=!!(e&&fc(this,e));s||i||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=Cu("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Eo(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(t){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(t)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(t){return this.trigger.split(" ").includes(t)}addToAriaLabelledBy(t,e){const i=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);i.includes(e)||(i.push(e),t.setAttribute("aria-labelledby",i.join(" ")))}removeFromAriaLabelledBy(t,e){const r=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(n=>n!==e);r.length>0?t.setAttribute("aria-labelledby",r.join(" ")):t.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}const t=new J2;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),X0(this)),this.body.hidden=!1,this.popup.active=!0,await pc(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new t0)}else{const t=new Z2;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Eo(this),await pc(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new Q2)}}handleForChange(){const t=this.getRootNode?.();if(!t)return;const e=this.for?t.getElementById?.(this.for):null,s=this.anchor;if(e===s)return;this.dismissedByPress=!1;const{signal:i}=this.eventController;e&&(this.addToAriaLabelledBy(e,this.id),e.addEventListener("blur",this.handleBlur,{capture:!0,signal:i}),e.addEventListener("focus",this.handleFocus,{capture:!0,signal:i}),e.addEventListener("click",this.handleClick,{signal:i}),e.addEventListener("pointerdown",this.handlePointerDown,{signal:i}),e.addEventListener("mouseover",this.handleMouseOver,{signal:i}),e.addEventListener("mouseout",this.handleMouseOut,{signal:i})),s&&(this.removeFromAriaLabelledBy(s,this.id),s.removeEventListener("blur",this.handleBlur,{capture:!0}),s.removeEventListener("focus",this.handleFocus,{capture:!0}),s.removeEventListener("click",this.handleClick),s.removeEventListener("pointerdown",this.handlePointerDown),s.removeEventListener("mouseover",this.handleMouseOver),s.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=e}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,hc(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,hc(this,"wa-after-hide")}render(){return c`
      <wa-popup
        part="base tooltip"
        exportparts="
          popup:base__popup,
          arrow:base__arrow,
          popup:tooltip__popup,
          arrow:tooltip__arrow
        "
        class=${T({tooltip:!0,"tooltip-open":this.open})}
        placement=${this.placement}
        distance=${this.distance}
        skidding=${this.skidding}
        flip
        shift
        ?arrow=${!this.withoutArrow}
        hover-bridge
        .anchor=${this.anchor}
      >
        <div part="body" class="body">
          <slot></slot>
        </div>
      </wa-popup>
    `}};W.css=G2;W.dependencies={"wa-popup":j};m([B("slot:not([name])")],W.prototype,"defaultSlot",2);m([B(".body")],W.prototype,"body",2);m([B("wa-popup")],W.prototype,"popup",2);m([p()],W.prototype,"placement",2);m([p({type:Boolean,reflect:!0})],W.prototype,"disabled",2);m([p({type:Number})],W.prototype,"distance",2);m([p({type:Boolean,reflect:!0})],W.prototype,"open",2);m([p({type:Number})],W.prototype,"skidding",2);m([p({attribute:"show-delay",type:Number})],W.prototype,"showDelay",2);m([p({attribute:"hide-delay",type:Number})],W.prototype,"hideDelay",2);m([p()],W.prototype,"trigger",2);m([p({attribute:"without-arrow",type:Boolean,reflect:!0})],W.prototype,"withoutArrow",2);m([p()],W.prototype,"for",2);m([D()],W.prototype,"anchor",2);m([lt("open",{waitUntilFirstUpdate:!0})],W.prototype,"handleOpenChange",1);m([lt("for")],W.prototype,"handleForChange",1);m([lt(["distance","placement","skidding"])],W.prototype,"handleOptionsChange",1);m([lt("disabled")],W.prototype,"handleDisabledChange",1);W=m([R("wa-tooltip")],W);const J0='input, textarea, wa-input, wa-textarea, [contenteditable="true"]';function Z0(){return navigator.standalone===!0&&navigator.maxTouchPoints>0?Math.max(innerHeight,outerHeight):innerHeight}function Q0(){const t=document.documentElement,e=()=>{if(visualViewport&&visualViewport.scale!==1)return;t.style.setProperty("--ms-app-height",`${Z0()}px`),(scrollX!==0||scrollY!==0)&&!document.activeElement?.closest(J0)&&scrollTo(0,0)};e(),addEventListener("resize",e),addEventListener("scroll",e),addEventListener("focusout",()=>setTimeout(e))}const tv=["library","radio","youtube","playlist"],Fu="/auth/dropbox/",ev="/auth/dropbox",_s="/library",it={radio:"/radio",youtube:"/youtube",playlists:"/playlists",player:"/player",add:"/add",settings:"/settings"},Kn=`${it.add}/radio/find`,sv=["countries","genres","languages"],Du=["country","genre","language"];function es(){const[t]=location.hash.slice(1).split("?");return t.startsWith("/")?t:"/"}function Bu(){const t=location.hash.slice(1),e=t.indexOf("?");return new URLSearchParams(e===-1?"":t.slice(e+1))}function Pt(t){return`#${t}`}function Nu(t){return t.startsWith("#")?t.slice(1):t}function Li(t){const e=t.replace(/\/+$/,"");switch(e){case ev:return{page:"auth-callback"};case it.player:return{page:"player"};case it.settings:return{page:"settings"};case it.playlists:return{page:"playlists"};case it.youtube:return{page:"youtube"};case it.radio:return{page:"radio"}}const s=dv(e.split("/").slice(1));if(!s)return;const[i,...r]=s;switch(i){case"playlists":return r.length===1?{page:"playlists",playlistId:r[0]}:void 0;case"youtube":return r.length===1?{page:"youtube",artist:r[0]}:void 0;case"add":{const n=rv(r);return n&&{page:"add",add:n}}case"library":return iv(r);default:return}}function iv([t,...e]){switch(t){case void 0:return{page:"library"};case"dropbox":return{page:"library",source:"dropbox",folder:e};default:return}}function rv(t){if(t.length===0)return{view:"home"};const[e,...s]=t;if(s.length===0)return tv.includes(e)?{view:"home",section:e}:void 0;const[i,...r]=s;return e==="radio"&&i==="find"?nv(r):void 0}function nv(t){if(t.length===0)return{view:"find"};if(t.length===1)return sv.includes(t[0])?{view:"list",list:t[0]}:void 0;const e=ov(t);return e&&{view:"stations",filter:e}}function ov(t){if(t.length%2!==0)return;const e={};for(let s=0;s<t.length;s+=2){const i=Du.find(n=>n===t[s]),r=t[s+1];if(!i||e[i]!==void 0||!r||i==="country"&&!/^[A-Z]{2}$/.test(r))return;e[i]=r}return e}function Ke(t){return`${_s}/dropbox${t.map(e=>`/${encodeURIComponent(e)}`).join("")}`}function Ro(){return it.radio}function sn(t){return t===void 0?it.add:`${it.add}/${t}`}function Be(t){switch(t.view){case"find":return Kn;case"list":return`${Kn}/${t.list}`;case"stations":{const{filter:e}=t,s=Du.flatMap(i=>{const r=e[i];return r?[`/${i}/${encodeURIComponent(r)}`]:[]});return`${Kn}${s.join("")}`}}}function hs(t){const e=t?.trim();return e?`${it.youtube}/${encodeURIComponent(e)}`:it.youtube}function Po(){return it.settings}function ue(t){return t===void 0?it.playlists:`${it.playlists}/${encodeURIComponent(t)}`}function av(t,e){if(t.page==="youtube"&&e.page==="youtube"){const s=t.artist===void 0?0:1,i=e.artist===void 0?0:1;return i===s?void 0:i>s?"dive":"back"}if(!(t.page!=="library"||e.page!=="library"||t.source!=="dropbox"||e.source!=="dropbox")&&e.folder.length!==t.folder.length)return e.folder.length>t.folder.length?"dive":"back"}function lv(t,e){return t.page==="player"!=(e.page==="player")}function Ne(t,e=_s){return t==="library"?e:it[t]}function cv(t,e){const s=t.replace(/\/+$/,"")||"/";return(s==="/"||s===_s)&&e.fresh&&e.picksUp?it.player:void 0}function dv(t){try{return t.filter(Boolean).map(decodeURIComponent)}catch(e){if(e instanceof URIError)return;throw e}}function uv(t,e){if(e===void 0)return t;switch(t.page){case"radio":case"youtube":return{...t,reveal:e};case"playlists":return t.playlistId===void 0?{...t,reveal:e}:t;default:return t}}function Ba(){const t=history.state;return typeof t?.dive=="number"?t.dive:0}function U(t,e={}){const s=Os(),i={};e.dive&&(i.dive=Ba()+1),e.reveal!==void 0&&(i.reveal=e.reveal),s&&e.replace&&(i.overlay=!0),e.replace||s?history.replaceState(i,"",Pt(t)):history.pushState(i,"",Pt(t)),window.dispatchEvent(new PopStateEvent("popstate"))}function ss(t,e){const s={replace:!0,reveal:e};if(!Os()){U(t,s);return}window.addEventListener("popstate",()=>U(t,s),{once:!0}),history.back()}function hv(){if(Os())return;const t={overlay:!0};history.pushState(t,"",location.href)}function Os(){return history.state?.overlay===!0}function pv(){const t=Li(es());return t?.page==="add"&&t.add.view==="home"&&!Os()}function fv(){const t=history.state;if(typeof t?.reveal!="string")return;const{reveal:e,...s}=t;return history.replaceState(s,"",location.href),e}let br=!1;function Vu(t,e){if(t===0){e();return}br=!0,window.addEventListener("popstate",()=>{br=!1,e()},{once:!0}),history.go(-t)}function Ai(t,e=1){if(br)return;const s=Math.min(e,Ba());Vu(s,()=>{s<e&&U(t,{replace:!0})})}function Na(t,e){const s=es().replace(/\/+$/,"");if(br||t===s)return;if(e<=0){U(t,{dive:!0});return}const i=Math.min(e,Ba()),r=i<e?s.split("/").slice(0,-e).join("/"):void 0;Vu(i,()=>{r!==void 0&&U(r,{replace:!0}),U(t,{dive:!0})})}function tt(t){return`Minified Redux error #${t}; visit https://redux.js.org/Errors?code=${t} for the full message or use the non-minified dev environment for full errors. `}var mv=typeof Symbol=="function"&&Symbol.observable||"@@observable",mc=mv,Xn=()=>Math.random().toString(36).substring(7).split("").join("."),vv={INIT:`@@redux/INIT${Xn()}`,REPLACE:`@@redux/REPLACE${Xn()}`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${Xn()}`},_r=vv;function Va(t){if(typeof t!="object"||t===null)return!1;let e=t;for(;Object.getPrototypeOf(e)!==null;)e=Object.getPrototypeOf(e);return Object.getPrototypeOf(t)===e||Object.getPrototypeOf(t)===null}function ju(t,e,s){if(typeof t!="function")throw new Error(tt(2));if(typeof e=="function"&&typeof s=="function"||typeof s=="function"&&typeof arguments[3]=="function")throw new Error(tt(0));if(typeof e=="function"&&typeof s>"u"&&(s=e,e=void 0),typeof s<"u"){if(typeof s!="function")throw new Error(tt(1));return s(ju)(t,e)}let i=t,r=e,n=new Map,o=n,a=0,l=!1;function d(){o===n&&(o=new Map,n.forEach((b,_)=>{o.set(_,b)}))}function h(){if(l)throw new Error(tt(3));return r}function u(b){if(typeof b!="function")throw new Error(tt(4));if(l)throw new Error(tt(5));let _=!0;d();const S=a++;return o.set(S,b),function(){if(_){if(l)throw new Error(tt(6));_=!1,d(),o.delete(S),n=null}}}function v(b){if(!Va(b))throw new Error(tt(7));if(typeof b.type>"u")throw new Error(tt(8));if(typeof b.type!="string")throw new Error(tt(17));if(l)throw new Error(tt(9));try{l=!0,r=i(r,b)}finally{l=!1}return(n=o).forEach(S=>{S()}),b}function f(b){if(typeof b!="function")throw new Error(tt(10));i=b,v({type:_r.REPLACE})}function g(){const b=u;return{subscribe(_){if(typeof _!="object"||_===null)throw new Error(tt(11));function S(){const k=_;k.next&&k.next(h())}return S(),{unsubscribe:b(S)}},[mc](){return this}}}return v({type:_r.INIT}),{dispatch:v,subscribe:u,getState:h,replaceReducer:f,[mc]:g}}function gv(t){Object.keys(t).forEach(e=>{const s=t[e];if(typeof s(void 0,{type:_r.INIT})>"u")throw new Error(tt(12));if(typeof s(void 0,{type:_r.PROBE_UNKNOWN_ACTION()})>"u")throw new Error(tt(13))})}function wv(t){const e=Object.keys(t),s={};for(let n=0;n<e.length;n++){const o=e[n];typeof t[o]=="function"&&(s[o]=t[o])}const i=Object.keys(s);let r;try{gv(s)}catch(n){r=n}return function(o={},a){if(r)throw r;let l=!1;const d={};for(let h=0;h<i.length;h++){const u=i[h],v=s[u],f=o[u],g=v(f,a);if(typeof g>"u")throw a&&a.type,new Error(tt(14));d[u]=g,l=l||g!==f}return l=l||i.length!==Object.keys(o).length,l?d:o}}function xr(...t){return t.length===0?e=>e:t.length===1?t[0]:t.reduce((e,s)=>(...i)=>e(s(...i)))}function yv(...t){return e=>(s,i)=>{const r=e(s,i);let n=()=>{throw new Error(tt(15))};const o={getState:r.getState,dispatch:(l,...d)=>n(l,...d)},a=t.map(l=>l(o));return n=xr(...a)(r.dispatch),{...r,dispatch:n}}}function ja(t){return Va(t)&&"type"in t&&typeof t.type=="string"}var Uu=Symbol.for("immer-nothing"),vc=Symbol.for("immer-draftable"),ot=Symbol.for("immer-state");function Rt(t,...e){throw new Error(`[Immer] minified error nr: ${t}. Full error at: https://bit.ly/3cXEKWf`)}var ft=Object,xs=ft.getPrototypeOf,$r="constructor",rn="prototype",Mo="configurable",Cr="enumerable",nr="writable",oi="value",$t=t=>!!t&&!!t[ot];function Ot(t){return t?Hu(t)||on(t)||!!t[vc]||!!t[$r]?.[vc]||an(t)||ln(t):!1}var bv=ft[rn][$r].toString(),gc=new WeakMap;function Hu(t){if(!t||!Ua(t))return!1;const e=xs(t);if(e===null||e===ft[rn])return!0;const s=ft.hasOwnProperty.call(e,$r)&&e[$r];if(s===Object)return!0;if(!as(s))return!1;let i=gc.get(s);return i===void 0&&(i=Function.toString.call(s),gc.set(s,i)),i===bv}function nn(t,e,s=!0){Ti(t)===0?(s?Reflect.ownKeys(t):ft.keys(t)).forEach(r=>{e(r,t[r],t)}):t.forEach((i,r)=>e(r,i,t))}function Ti(t){const e=t[ot];return e?e.type_:on(t)?1:an(t)?2:ln(t)?3:0}var wc=(t,e,s=Ti(t))=>s===2?t.has(e):ft[rn].hasOwnProperty.call(t,e),Oo=(t,e,s=Ti(t))=>s===2?t.get(e):t[e],kr=(t,e,s,i=Ti(t))=>{i===2?t.set(e,s):i===3?t.add(s):t[e]=s};function _v(t,e){return t===e?t!==0||1/t===1/e:t!==t&&e!==e}var on=Array.isArray,an=t=>t instanceof Map,ln=t=>t instanceof Set,Ua=t=>typeof t=="object",as=t=>typeof t=="function",Gn=t=>typeof t=="boolean";function xv(t){const e=+t;return Number.isInteger(e)&&String(e)===t}var Jt=t=>t.copy_||t.base_,Ha=t=>t.modified_?t.copy_:t.base_;function Io(t,e){if(an(t))return new Map(t);if(ln(t))return new Set(t);if(on(t))return Array[rn].slice.call(t);const s=Hu(t);if(e===!0||e==="class_only"&&!s){const i=ft.getOwnPropertyDescriptors(t);delete i[ot];let r=Reflect.ownKeys(i);for(let n=0;n<r.length;n++){const o=r[n],a=i[o];a[nr]===!1&&(a[nr]=!0,a[Mo]=!0),(a.get||a.set)&&(i[o]={[Mo]:!0,[nr]:!0,[Cr]:a[Cr],[oi]:t[o]})}return ft.create(xs(t),i)}else{const i=xs(t);if(i!==null&&s)return{...t};const r=ft.create(i);return ft.assign(r,t)}}function qa(t,e=!1){return cn(t)||$t(t)||!Ot(t)||(Ti(t)>1&&ft.defineProperties(t,{set:Ui,add:Ui,clear:Ui,delete:Ui}),ft.freeze(t),e&&nn(t,(s,i)=>{qa(i,!0)},!1)),t}function $v(){Rt(2)}var Ui={[oi]:$v};function cn(t){return t===null||!Ua(t)?!0:ft.isFrozen(t)}var Sr="MapSet",zo="Patches",yc="ArrayMethods",qu={};function Xe(t){const e=qu[t];return e||Rt(0,t),e}var bc=t=>!!qu[t],ai,Yu=()=>ai,Cv=(t,e)=>({drafts_:[],parent_:t,immer_:e,canAutoFreeze_:!0,unfinalizedDrafts_:0,handledSet_:new Set,processedForPatches_:new Set,mapSetPlugin_:bc(Sr)?Xe(Sr):void 0,arrayMethodsPlugin_:bc(yc)?Xe(yc):void 0});function _c(t,e){e&&(t.patchPlugin_=Xe(zo),t.patches_=[],t.inversePatches_=[],t.patchListener_=e)}function Fo(t){Do(t),t.drafts_.forEach(kv),t.drafts_=null}function Do(t){t===ai&&(ai=t.parent_)}var xc=t=>ai=Cv(ai,t);function kv(t){const e=t[ot];e.type_===0||e.type_===1?e.revoke_():e.revoked_=!0}function $c(t,e){e.unfinalizedDrafts_=e.drafts_.length;const s=e.drafts_[0];if(t!==void 0&&t!==s){s[ot].modified_&&(Fo(e),Rt(4)),Ot(t)&&(t=Cc(e,t));const{patchPlugin_:r}=e;r&&r.generateReplacementPatches_(s[ot].base_,t,e)}else t=Cc(e,s);return Sv(e,t,!0),Fo(e),e.patches_&&e.patchListener_(e.patches_,e.inversePatches_),t!==Uu?t:void 0}function Cc(t,e){if(cn(e))return e;const s=e[ot];if(!s)return Lr(e,t.handledSet_,t);if(!dn(s,t))return e;if(!s.modified_)return s.base_;if(!s.finalized_){const{callbacks_:i}=s;if(i)for(;i.length>0;)i.pop()(t);Xu(s,t)}return s.copy_}function Sv(t,e,s=!1){!t.parent_&&t.immer_.autoFreeze_&&t.canAutoFreeze_&&qa(e,s)}function Wu(t){t.finalized_=!0,t.scope_.unfinalizedDrafts_--}var dn=(t,e)=>t.scope_===e,Lv=[];function Ku(t,e,s,i){const r=Jt(t),n=t.type_;if(i!==void 0&&Oo(r,i,n)===e){kr(r,i,s,n);return}if(!t.draftLocations_){const a=t.draftLocations_=new Map;nn(r,(l,d)=>{if($t(d)){const h=a.get(d)||[];h.push(l),a.set(d,h)}})}const o=t.draftLocations_.get(e)??Lv;for(const a of o)kr(r,a,s,n)}function Av(t,e,s){t.callbacks_.push(function(r){const n=e;if(!n||!dn(n,r))return;r.mapSetPlugin_?.fixSetContents(n);const o=Ha(n);Ku(t,n.draft_??n,o,s),Xu(n,r)})}function Xu(t,e){if(t.modified_&&!t.finalized_&&(t.type_===3||t.type_===1&&t.allIndicesReassigned_||(t.assigned_?.size??0)>0)){const{patchPlugin_:i}=e;if(i){const r=i.getPath(t);r&&i.generatePatches_(t,r,e)}Wu(t)}}function Tv(t,e,s){const{scope_:i}=t;if($t(s)){const r=s[ot];dn(r,i)&&r.callbacks_.push(function(){or(t);const o=Ha(r);Ku(t,s,o,e)})}else Ot(s)&&t.callbacks_.push(function(){const n=Jt(t);t.type_===3?n.has(s)&&Lr(s,i.handledSet_,i):Oo(n,e,t.type_)===s&&i.drafts_.length>1&&(t.assigned_.get(e)??!1)===!0&&t.copy_&&Lr(Oo(t.copy_,e,t.type_),i.handledSet_,i)})}function Lr(t,e,s){return!s.immer_.autoFreeze_&&s.unfinalizedDrafts_<1||$t(t)||e.has(t)||!Ot(t)||cn(t)||(e.add(t),nn(t,(i,r)=>{if($t(r)){const n=r[ot];if(dn(n,s)){const o=Ha(n);kr(t,i,o,t.type_),Wu(n)}}else Ot(r)&&Lr(r,e,s)})),t}function Ev(t,e){const s=on(t),i={type_:s?1:0,scope_:e?e.scope_:Yu(),modified_:!1,finalized_:!1,assigned_:void 0,parent_:e,base_:t,draft_:null,copy_:null,revoke_:null,isManual_:!1,callbacks_:void 0};let r=i,n=Ar;s&&(r=[i],n=li);const{revoke:o,proxy:a}=Proxy.revocable(r,n);return i.draft_=a,i.revoke_=o,[a,i]}var Ar={get(t,e){if(e===ot)return t;let s=t.scope_.arrayMethodsPlugin_;const i=t.type_===1&&typeof e=="string";if(i&&s?.isArrayOperationMethod(e))return s.createMethodInterceptor(t,e);const r=Jt(t);if(!wc(r,e,t.type_))return Rv(t,r,e);const n=r[e];if(t.finalized_||!Ot(n)||i&&t.operationMethod&&s?.isMutatingArrayMethod(t.operationMethod)&&xv(e))return n;if(n===Jn(t.base_,e)){or(t);const o=t.type_===1?+e:e,a=No(t.scope_,n,t,o);return t.copy_[o]=a}return n},has(t,e){return e in Jt(t)},ownKeys(t){return Reflect.ownKeys(Jt(t))},set(t,e,s){const i=Gu(Jt(t),e);if(i?.set)return i.set.call(t.draft_,s),!0;if(!t.modified_){const r=Jn(Jt(t),e),n=r?.[ot];if(n&&n.base_===s)return t.copy_[e]=s,t.assigned_.set(e,!1),!0;if(_v(s,r)&&(s!==void 0||wc(t.base_,e,t.type_)))return!0;or(t),Bo(t)}return t.copy_[e]===s&&(s!==void 0||e in t.copy_)||Number.isNaN(s)&&Number.isNaN(t.copy_[e])||(t.copy_[e]=s,t.assigned_.set(e,!0),Tv(t,e,s)),!0},deleteProperty(t,e){return or(t),Jn(t.base_,e)!==void 0||e in t.base_?(t.assigned_.set(e,!1),Bo(t)):t.assigned_.delete(e),t.copy_&&delete t.copy_[e],!0},getOwnPropertyDescriptor(t,e){const s=Jt(t),i=Reflect.getOwnPropertyDescriptor(s,e);return i&&{[nr]:!0,[Mo]:t.type_!==1||e!=="length",[Cr]:i[Cr],[oi]:s[e]}},defineProperty(){Rt(11)},getPrototypeOf(t){return xs(t.base_)},setPrototypeOf(){Rt(12)}},li={};for(let t in Ar){let e=Ar[t];li[t]=function(){const s=arguments;return s[0]=s[0][0],e.apply(this,s)}}li.deleteProperty=function(t,e){return li.set.call(this,t,e,void 0)};li.set=function(t,e,s){return Ar.set.call(this,t[0],e,s,t[0])};function Jn(t,e){const s=t[ot];return(s?Jt(s):t)[e]}function Rv(t,e,s){const i=Gu(e,s);return i?oi in i?i[oi]:i.get?.call(t.draft_):void 0}function Gu(t,e){if(!(e in t))return;let s=xs(t);for(;s;){const i=Object.getOwnPropertyDescriptor(s,e);if(i)return i;s=xs(s)}}function Bo(t){t.modified_||(t.modified_=!0,t.parent_&&Bo(t.parent_))}function or(t){t.copy_||(t.assigned_=new Map,t.copy_=Io(t.base_,t.scope_.immer_.useStrictShallowCopy_))}var Pv=class{constructor(t){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.useStrictIteration_=!1,this.produce=(e,s,i)=>{if(as(e)&&!as(s)){const n=s;s=e;const o=this;return function(l=n,...d){return o.produce(l,h=>s.call(this,h,...d))}}as(s)||Rt(6),i!==void 0&&!as(i)&&Rt(7);let r;if(Ot(e)){const n=xc(this),o=No(n,e,void 0);let a=!0;try{r=s(o),a=!1}finally{a?Fo(n):Do(n)}return _c(n,i),$c(r,n)}else if(!e||!Ua(e)){if(r=s(e),r===void 0&&(r=e),r===Uu&&(r=void 0),this.autoFreeze_&&qa(r,!0),i){const n=[],o=[];Xe(zo).generateReplacementPatches_(e,r,{patches_:n,inversePatches_:o}),i(n,o)}return r}else Rt(1,e)},this.produceWithPatches=(e,s)=>{if(as(e))return(o,...a)=>this.produceWithPatches(o,l=>e(l,...a));let i,r;return[this.produce(e,s,(o,a)=>{i=o,r=a}),i,r]},Gn(t?.autoFreeze)&&this.setAutoFreeze(t.autoFreeze),Gn(t?.useStrictShallowCopy)&&this.setUseStrictShallowCopy(t.useStrictShallowCopy),Gn(t?.useStrictIteration)&&this.setUseStrictIteration(t.useStrictIteration)}createDraft(t){Ot(t)||Rt(8),$t(t)&&(t=Ya(t));const e=xc(this),s=No(e,t,void 0);return s[ot].isManual_=!0,Do(e),s}finishDraft(t,e){const s=t&&t[ot];(!s||!s.isManual_)&&Rt(9);const{scope_:i}=s;return _c(i,e),$c(void 0,i)}setAutoFreeze(t){this.autoFreeze_=t}setUseStrictShallowCopy(t){this.useStrictShallowCopy_=t}setUseStrictIteration(t){this.useStrictIteration_=t}shouldUseStrictIteration(){return this.useStrictIteration_}applyPatches(t,e){let s;for(s=e.length-1;s>=0;s--){const r=e[s];if(r.path.length===0&&r.op==="replace"){t=r.value;break}}s>-1&&(e=e.slice(s+1));const i=Xe(zo).applyPatches_;return $t(t)?i(t,e):this.produce(t,r=>i(r,e))}};function No(t,e,s,i){const[r,n]=an(e)?Xe(Sr).proxyMap_(e,s):ln(e)?Xe(Sr).proxySet_(e,s):Ev(e,s);return(s?.scope_??Yu()).drafts_.push(r),n.callbacks_=s?.callbacks_??[],n.key_=i,s&&i!==void 0?Av(s,n,i):n.callbacks_.push(function(l){l.mapSetPlugin_?.fixSetContents(n);const{patchPlugin_:d}=l;n.modified_&&d&&d.generatePatches_(n,[],l)}),r}function Ya(t){return $t(t)||Rt(10,t),Ju(t)}function Ju(t){if(!Ot(t)||cn(t))return t;const e=t[ot];let s,i=!0;if(e){if(!e.modified_)return e.base_;e.finalized_=!0,s=Io(t,e.scope_.immer_.useStrictShallowCopy_),i=e.scope_.immer_.shouldUseStrictIteration()}else s=Io(t,!0);return nn(s,(r,n)=>{kr(s,r,Ju(n))},i),e&&(e.finalized_=!1),s}var Mv=new Pv,Wa=Mv.produce;function Ov(t,e=`expected a function, instead received ${typeof t}`){if(typeof t!="function")throw new TypeError(e)}function Iv(t,e=`expected an object, instead received ${typeof t}`){if(typeof t!="object")throw new TypeError(e)}function zv(t,e="expected all items to be functions, instead received the following types: "){if(!t.every(s=>typeof s=="function")){const s=t.map(i=>typeof i=="function"?`function ${i.name||"unnamed"}()`:typeof i).join(", ");throw new TypeError(`${e}[${s}]`)}}var kc=t=>Array.isArray(t)?t:[t];function Fv(t){const e=Array.isArray(t[0])?t[0]:t;return zv(e,"createSelector expects all input-selectors to be functions, but received the following types: "),e}function Dv(t,e){const s=[],{length:i}=t;for(let r=0;r<i;r++)s.push(t[r].apply(null,e));return s}var Bv=class{constructor(t){this.value=t}deref(){return this.value}},Nv=typeof WeakRef<"u"?WeakRef:Bv,Vv=0,Sc=1;function Hi(){return{s:Vv,v:void 0,o:null,p:null}}function Ka(t,e={}){let s=Hi();const{resultEqualityCheck:i}=e;let r,n=0;function o(){let a=s;const{length:l}=arguments;for(let u=0,v=l;u<v;u++){const f=arguments[u];if(typeof f=="function"||typeof f=="object"&&f!==null){let g=a.o;g===null&&(a.o=g=new WeakMap);const y=g.get(f);y===void 0?(a=Hi(),g.set(f,a)):a=y}else{let g=a.p;g===null&&(a.p=g=new Map);const y=g.get(f);y===void 0?(a=Hi(),g.set(f,a)):a=y}}const d=a;let h;if(a.s===Sc)h=a.v;else if(h=t.apply(null,arguments),n++,i){const u=r?.deref?.()??r;u!=null&&i(u,h)&&(h=u,n!==0&&n--),r=typeof h=="object"&&h!==null||typeof h=="function"?new Nv(h):h}return d.s=Sc,d.v=h,h}return o.clearCache=()=>{s=Hi(),o.resetResultsCount()},o.resultsCount=()=>n,o.resetResultsCount=()=>{n=0},o}function Zu(t,...e){const s=typeof t=="function"?{memoize:t,memoizeOptions:e}:t,i=(...r)=>{let n=0,o=0,a,l={},d=r.pop();typeof d=="object"&&(l=d,d=r.pop()),Ov(d,`createSelector expects an output function after the inputs, but received: [${typeof d}]`);const h={...s,...l},{memoize:u,memoizeOptions:v=[],argsMemoize:f=Ka,argsMemoizeOptions:g=[]}=h,y=kc(v),b=kc(g),_=Fv(r),S=u(function(){return n++,d.apply(null,arguments)},...y),$=f(function(){o++;const L=Dv(_,arguments);return a=S.apply(null,L),a},...b);return Object.assign($,{resultFunc:d,memoizedResultFunc:S,dependencies:_,dependencyRecomputations:()=>o,resetDependencyRecomputations:()=>{o=0},lastResult:()=>a,recomputations:()=>n,resetRecomputations:()=>{n=0},memoize:u,argsMemoize:f})};return Object.assign(i,{withTypes:()=>i}),i}var N=Zu(Ka),jv=Object.assign((t,e=N)=>{Iv(t,`createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof t}`);const s=Object.keys(t),i=s.map(n=>t[n]);return e(i,(...n)=>n.reduce((o,a,l)=>(o[s[l]]=a,o),{}))},{withTypes:()=>jv});function Qu(t){return({dispatch:s,getState:i})=>r=>n=>typeof n=="function"?n(s,i,t):r(n)}var Uv=Qu(),Hv=Qu,qv=(...t)=>{const e=Zu(...t),s=Object.assign((...i)=>{const r=e(...i),n=(o,...a)=>r($t(o)?Ya(o):o,...a);return Object.assign(n,r),n},{withTypes:()=>s});return s},Yv=qv(Ka),Wv=typeof window<"u"&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){if(arguments.length!==0)return typeof arguments[0]=="object"?xr:xr.apply(null,arguments)},Kv=t=>t&&typeof t.match=="function";function Vt(t,e){function s(...i){if(e){let r=e(...i);if(!r)throw new Error(mt(0));return{type:t,payload:r.payload,..."meta"in r&&{meta:r.meta},..."error"in r&&{error:r.error}}}return{type:t,payload:i[0]}}return s.toString=()=>`${t}`,s.type=t,s.match=i=>ja(i)&&i.type===t,s}function Xv(t){return ja(t)&&Object.keys(t).every(Gv)}function Gv(t){return["type","payload","error","meta"].indexOf(t)>-1}var th=class Js extends Array{constructor(...e){super(...e),Object.setPrototypeOf(this,Js.prototype)}static get[Symbol.species](){return Js}concat(...e){return super.concat.apply(this,e)}prepend(...e){return e.length===1&&Array.isArray(e[0])?new Js(...e[0].concat(this)):new Js(...e.concat(this))}};function Lc(t){return Ot(t)?Wa(t,()=>{}):t}function qi(t,e,s){return t.has(e)?t.get(e):t.set(e,s(e)).get(e)}function Jv(t){return typeof t=="boolean"}var Zv=()=>function(e){const{thunk:s=!0,immutableCheck:i=!0,serializableCheck:r=!0,actionCreatorCheck:n=!0}=e??{};let o=new th;return s&&(Jv(s)?o.push(Uv):o.push(Hv(s.extraArgument))),o},Qv="RTK_autoBatch",Ac=t=>e=>{setTimeout(e,t)},tg=(t={type:"raf"})=>e=>(...s)=>{const i=e(...s);let r=!0,n=!1,o=!1;const a=new Set,l=t.type==="tick"?queueMicrotask:t.type==="raf"?typeof window<"u"&&window.requestAnimationFrame?window.requestAnimationFrame:Ac(10):t.type==="callback"?t.queueNotification:Ac(t.timeout),d=()=>{o=!1,n&&(n=!1,a.forEach(h=>h()))};return Object.assign({},i,{subscribe(h){const u=()=>r&&h(),v=i.subscribe(u);return a.add(h),()=>{v(),a.delete(h)}},dispatch(h){try{return r=!h?.meta?.[Qv],n=!r,n&&(o||(o=!0,l(d))),i.dispatch(h)}finally{r=!0}}})},eg=t=>function(s){const{autoBatch:i=!0}=s??{};let r=new th(t);return i&&r.push(tg(typeof i=="object"?i:void 0)),r};function sg(t){const e=Zv(),{reducer:s=void 0,middleware:i,devTools:r=!0,preloadedState:n=void 0,enhancers:o=void 0}=t||{};let a;if(typeof s=="function")a=s;else if(Va(s))a=wv(s);else throw new Error(mt(1));let l;typeof i=="function"?l=i(e):l=e();let d=xr;r&&(d=Wv({trace:!1,...typeof r=="object"&&r}));const h=yv(...l),u=eg(h);let v=typeof o=="function"?o(u):u();const f=d(...v);return ju(a,n,f)}function eh(t){const e={},s=[];let i;const r={addCase(n,o){const a=typeof n=="string"?n:n.type;if(!a)throw new Error(mt(28));if(a in e)throw new Error(mt(29));return e[a]=o,r},addAsyncThunk(n,o){return o.pending&&(e[n.pending.type]=o.pending),o.rejected&&(e[n.rejected.type]=o.rejected),o.fulfilled&&(e[n.fulfilled.type]=o.fulfilled),o.settled&&s.push({matcher:n.settled,reducer:o.settled}),r},addMatcher(n,o){return s.push({matcher:n,reducer:o}),r},addDefaultCase(n){return i=n,r}};return t(r),[e,s,i]}function ig(t){return typeof t=="function"}function rg(t,e){let[s,i,r]=eh(e),n;if(ig(t))n=()=>Lc(t());else{const a=Lc(t);n=()=>a}function o(a=n(),l){let d=[s[l.type],...i.filter(({matcher:h})=>h(l)).map(({reducer:h})=>h)];return d.filter(h=>!!h).length===0&&(d=[r]),d.reduce((h,u)=>{if(u)if($t(h)){const f=u(h,l);return f===void 0?h:f}else{if(Ot(h))return Wa(h,v=>u(v,l));{const v=u(h,l);if(v===void 0){if(h===null)return h;throw Error("A case reducer on a non-draftable value must not return undefined")}return v}}return h},a)}return o.getInitialState=n,o}var ng=(t,e)=>Kv(t)?t.match(e):t(e);function bt(...t){return e=>t.some(s=>ng(s,e))}var og="ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW",Is=(t=21)=>{let e="",s=t;for(;s--;)e+=og[Math.random()*64|0];return e},ag=["name","message","stack","code"],Zn=class{constructor(t,e){this.payload=t,this.meta=e}_type},Tc=class{constructor(t,e){this.payload=t,this.meta=e}_type},lg=t=>{if(typeof t=="object"&&t!==null){const e={};for(const s of ag)typeof t[s]=="string"&&(e[s]=t[s]);return e}return{message:String(t)}},Ec="External signal was aborted",H=(()=>{function t(e,s,i){const r=Vt(e+"/fulfilled",(l,d,h,u)=>({payload:l,meta:{...u||{},arg:h,requestId:d,requestStatus:"fulfilled"}})),n=Vt(e+"/pending",(l,d,h)=>({payload:void 0,meta:{...h||{},arg:d,requestId:l,requestStatus:"pending"}})),o=Vt(e+"/rejected",(l,d,h,u,v)=>({payload:u,error:(i&&i.serializeError||lg)(l||"Rejected"),meta:{...v||{},arg:h,requestId:d,rejectedWithValue:!!u,requestStatus:"rejected",aborted:l?.name==="AbortError",condition:l?.name==="ConditionError"}}));function a(l,{signal:d}={}){return(h,u,v)=>{const f=i?.idGenerator?i.idGenerator(l):Is(),g=new AbortController;let y,b;function _($){b=$,g.abort()}d&&(d.aborted?_(Ec):d.addEventListener("abort",()=>_(Ec),{once:!0}));const S=(async function(){let $;try{let L=i?.condition?.(l,{getState:u,extra:v});if(dg(L)&&(L=await L),L===!1||g.signal.aborted)throw{name:"ConditionError",message:"Aborted due to condition callback returning false."};const P=new Promise((E,M)=>{y=()=>{M({name:"AbortError",message:b||"Aborted"})},g.signal.addEventListener("abort",y,{once:!0})});h(n(f,l,i?.getPendingMeta?.({requestId:f,arg:l},{getState:u,extra:v}))),$=await Promise.race([P,Promise.resolve(s(l,{dispatch:h,getState:u,extra:v,requestId:f,signal:g.signal,abort:_,rejectWithValue:(E,M)=>new Zn(E,M),fulfillWithValue:(E,M)=>new Tc(E,M)})).then(E=>{if(E instanceof Zn)throw E;return E instanceof Tc?r(E.payload,f,l,E.meta):r(E,f,l)})])}catch(L){$=L instanceof Zn?o(null,f,l,L.payload,L.meta):o(L,f,l)}finally{y&&g.signal.removeEventListener("abort",y)}return i&&!i.dispatchConditionRejection&&o.match($)&&$.meta.condition||h($),$})();return Object.assign(S,{abort:_,requestId:f,arg:l,unwrap(){return S.then(cg)}})}}return Object.assign(a,{pending:n,rejected:o,fulfilled:r,settled:bt(o,r),typePrefix:e})}return t.withTypes=()=>t,t})();function cg(t){if(t.meta&&t.meta.rejectedWithValue)throw t.payload;if(t.error)throw t.error;return t.payload}function dg(t){return t!==null&&typeof t=="object"&&typeof t.then=="function"}var ug=Symbol.for("rtk-slice-createasyncthunk");function hg(t,e){return`${t}/${e}`}function pg({creators:t}={}){const e=t?.asyncThunk?.[ug];return function(i){const{name:r,reducerPath:n=r}=i;if(!r)throw new Error(mt(11));const o=(typeof i.reducers=="function"?i.reducers(mg()):i.reducers)||{},a=Object.keys(o),l={sliceCaseReducersByName:{},sliceCaseReducersByType:{},actionCreators:{},sliceMatchers:[]},d={addCase($,k){const L=typeof $=="string"?$:$.type;if(!L)throw new Error(mt(12));if(L in l.sliceCaseReducersByType)throw new Error(mt(13));return l.sliceCaseReducersByType[L]=k,d},addMatcher($,k){return l.sliceMatchers.push({matcher:$,reducer:k}),d},exposeAction($,k){return l.actionCreators[$]=k,d},exposeCaseReducer($,k){return l.sliceCaseReducersByName[$]=k,d}};a.forEach($=>{const k=o[$],L={reducerName:$,type:hg(r,$),createNotation:typeof i.reducers=="function"};gg(k)?yg(L,k,d,e):vg(L,k,d)});function h(){const[$={},k=[],L=void 0]=typeof i.extraReducers=="function"?eh(i.extraReducers):[i.extraReducers],P={...$,...l.sliceCaseReducersByType};return rg(i.initialState,E=>{for(let M in P)E.addCase(M,P[M]);for(let M of l.sliceMatchers)E.addMatcher(M.matcher,M.reducer);for(let M of k)E.addMatcher(M.matcher,M.reducer);L&&E.addDefaultCase(L)})}const u=$=>$,v=new Map,f=new WeakMap;let g;function y($,k){return g||(g=h()),g($,k)}function b(){return g||(g=h()),g.getInitialState()}function _($,k=!1){function L(E){let M=E[$];return typeof M>"u"&&k&&(M=qi(f,L,b)),M}function P(E=u){const M=qi(v,k,()=>new WeakMap);return qi(M,E,()=>{const st={};for(const[X,ht]of Object.entries(i.selectors??{}))st[X]=fg(ht,E,()=>qi(f,E,b),k);return st})}return{reducerPath:$,getSelectors:P,get selectors(){return P(L)},selectSlice:L}}const S={name:r,reducer:y,actions:l.actionCreators,caseReducers:l.sliceCaseReducersByName,getInitialState:b,..._(n),injectInto($,{reducerPath:k,...L}={}){const P=k??n;return $.inject({reducerPath:P,reducer:y},L),{...S,..._(P,!0)}}};return S}}function fg(t,e,s,i){function r(n,...o){let a=e(n);return typeof a>"u"&&i&&(a=s()),t(a,...o)}return r.unwrapped=t,r}var wt=pg();function mg(){function t(e,s){return{_reducerDefinitionType:"asyncThunk",payloadCreator:e,...s}}return t.withTypes=()=>t,{reducer(e){return Object.assign({[e.name](...s){return e(...s)}}[e.name],{_reducerDefinitionType:"reducer"})},preparedReducer(e,s){return{_reducerDefinitionType:"reducerWithPrepare",prepare:e,reducer:s}},asyncThunk:t}}function vg({type:t,reducerName:e,createNotation:s},i,r){let n,o;if("reducer"in i){if(s&&!wg(i))throw new Error(mt(17));n=i.reducer,o=i.prepare}else n=i;r.addCase(t,n).exposeCaseReducer(e,n).exposeAction(e,o?Vt(t,o):Vt(t))}function gg(t){return t._reducerDefinitionType==="asyncThunk"}function wg(t){return t._reducerDefinitionType==="reducerWithPrepare"}function yg({type:t,reducerName:e},s,i,r){if(!r)throw new Error(mt(18));const{payloadCreator:n,fulfilled:o,pending:a,rejected:l,settled:d,options:h}=s,u=r(t,n,h);i.exposeAction(e,u),o&&i.addCase(u.fulfilled,o),a&&i.addCase(u.pending,a),l&&i.addCase(u.rejected,l),d&&i.addMatcher(u.settled,d),i.exposeCaseReducer(e,{fulfilled:o||Yi,pending:a||Yi,rejected:l||Yi,settled:d||Yi})}function Yi(){}function bg(){return{ids:[],entities:{}}}function _g(t){function e(s={},i){const r=Object.assign(bg(),s);return i?t.setAll(r,i):r}return{getInitialState:e}}function xg(){function t(e,s={}){const{createSelector:i=Yv}=s,r=u=>u.ids,n=u=>u.entities,o=i(r,n,(u,v)=>u.map(f=>v[f])),a=(u,v)=>v,l=(u,v)=>u[v],d=i(r,u=>u.length);if(!e)return{selectIds:r,selectEntities:n,selectAll:o,selectTotal:d,selectById:i(n,a,l)};const h=i(e,n);return{selectIds:i(e,r),selectEntities:h,selectAll:i(e,o),selectTotal:i(e,d),selectById:i(h,a,l)}}return{getSelectors:t}}var $g=$t;function Cg(t){const e=G((s,i)=>t(i));return function(i){return e(i,void 0)}}function G(t){return function(s,i){function r(o){return Xv(o)}const n=o=>{r(i)?t(i.payload,o):t(i,o)};return $g(s)?(n(s),s):Wa(s,n)}}function cs(t,e){return e(t)}function de(t){return Array.isArray(t)||(t=Object.values(t)),t}function ar(t){return $t(t)?Ya(t):t}function sh(t,e,s){t=de(t);const i=ar(s.ids),r=new Set(i),n=[],o=new Set([]),a=[];for(const l of t){const d=cs(l,e);r.has(d)||o.has(d)?a.push({id:d,changes:l}):(o.add(d),n.push(l))}return[n,a,i]}function ih(t){function e(g,y){const b=cs(g,t);b in y.entities||(y.ids.push(b),y.entities[b]=g)}function s(g,y){g=de(g);for(const b of g)e(b,y)}function i(g,y){const b=cs(g,t);b in y.entities||y.ids.push(b),y.entities[b]=g}function r(g,y){g=de(g);for(const b of g)i(b,y)}function n(g,y){g=de(g),y.ids=[],y.entities={},s(g,y)}function o(g,y){return a([g],y)}function a(g,y){let b=!1;g.forEach(_=>{_ in y.entities&&(delete y.entities[_],b=!0)}),b&&(y.ids=y.ids.filter(_=>_ in y.entities))}function l(g){Object.assign(g,{ids:[],entities:{}})}function d(g,y,b){const _=b.entities[y.id];if(_===void 0)return!1;const S=Object.assign({},_,y.changes),$=cs(S,t),k=$!==y.id;return k&&(g[y.id]=$,delete b.entities[y.id]),b.entities[$]=S,k}function h(g,y){return u([g],y)}function u(g,y){const b={},_={};g.forEach($=>{$.id in y.entities&&(_[$.id]={id:$.id,changes:{..._[$.id]?.changes,...$.changes}})}),g=Object.values(_),g.length>0&&g.filter(k=>d(b,k,y)).length>0&&(y.ids=Object.values(y.entities).map(k=>cs(k,t)))}function v(g,y){return f([g],y)}function f(g,y){const[b,_]=sh(g,t,y);s(b,y),u(_,y)}return{removeAll:Cg(l),addOne:G(e),addMany:G(s),setOne:G(i),setMany:G(r),setAll:G(n),updateOne:G(h),updateMany:G(u),upsertOne:G(v),upsertMany:G(f),removeOne:G(o),removeMany:G(a)}}function kg(t,e,s){let i=0,r=t.length;for(;i<r;){let n=i+r>>>1;const o=t[n];s(e,o)>=0?i=n+1:r=n}return i}function Sg(t,e,s){const i=kg(t,e,s);return t.splice(i,0,e),t}function Lg(t,e){const{removeOne:s,removeMany:i,removeAll:r}=ih(t);function n(b,_){return o([b],_)}function o(b,_,S){b=de(b);const $=new Set(S??ar(_.ids)),k=new Set,L=b.filter(P=>{const E=cs(P,t),M=!k.has(E);return M&&k.add(E),!$.has(E)&&M});L.length!==0&&y(_,L)}function a(b,_){return l([b],_)}function l(b,_){let S={};if(b=de(b),b.length!==0){for(const $ of b){const k=t($);S[k]=$,delete _.entities[k]}b=de(S),y(_,b)}}function d(b,_){b=de(b),_.entities={},_.ids=[],o(b,_,[])}function h(b,_){return u([b],_)}function u(b,_){let S=!1,$=!1;for(let k of b){const L=_.entities[k.id];if(!L)continue;S=!0,Object.assign(L,k.changes);const P=t(L);if(k.id!==P){$=!0,delete _.entities[k.id];const E=_.ids.indexOf(k.id);_.ids[E]=P,_.entities[P]=L}}S&&y(_,[],S,$)}function v(b,_){return f([b],_)}function f(b,_){const[S,$,k]=sh(b,t,_);S.length&&o(S,_,k),$.length&&u($,_)}function g(b,_){if(b.length!==_.length)return!1;for(let S=0;S<b.length;S++)if(b[S]!==_[S])return!1;return!0}const y=(b,_,S,$)=>{const k=ar(b.entities),L=ar(b.ids),P=b.entities;let E=L;$&&(E=new Set(L));let M=[];for(const ht of E){const oe=k[ht];oe&&M.push(oe)}const st=M.length===0;for(const ht of _)P[t(ht)]=ht,st||Sg(M,ht,e);st?M=_.slice().sort(e):S&&M.sort(e);const X=M.map(t);g(L,X)||(b.ids=X)};return{removeOne:s,removeMany:i,removeAll:r,addOne:G(n),updateOne:G(h),upsertOne:G(v),setOne:G(a),setMany:G(l),setAll:G(d),addMany:G(o),updateMany:G(u),upsertMany:G(f)}}function Ag(t={}){const{selectId:e,sortComparer:s}={sortComparer:!1,selectId:o=>o.id,...t},i=s?Lg(e,s):ih(e),r=_g(i),n=xg();return{selectId:e,sortComparer:s,...r,...n,...i}}var Tg="task",rh="listener",nh="completed",Xa="cancelled",Eg=`task-${Xa}`,Rg=`task-${nh}`,Vo=`${rh}-${Xa}`,Pg=`${rh}-${nh}`,un=class{constructor(t){this.code=t,this.message=`${Tg} ${Xa} (reason: ${t})`}name="TaskAbortError";message},Ga=(t,e)=>{if(typeof t!="function")throw new TypeError(mt(32))},Tr=()=>{},oh=(t,e=Tr)=>(t.catch(e),t),ah=(t,e)=>(t.addEventListener("abort",e,{once:!0}),()=>t.removeEventListener("abort",e)),Ve=t=>{if(t.aborted)throw new un(t.reason)};function lh(t,e){let s=Tr;return new Promise((i,r)=>{const n=()=>r(new un(t.reason));if(t.aborted){n();return}s=ah(t,n),e.finally(()=>s()).then(i,r)}).finally(()=>{s=Tr})}var Mg=async(t,e)=>{try{return await Promise.resolve(),{status:"ok",value:await t()}}catch(s){return{status:s instanceof un?"cancelled":"rejected",error:s}}finally{e?.()}},Er=t=>e=>oh(lh(t,e).then(s=>(Ve(t),s))),ch=t=>{const e=Er(t);return s=>e(new Promise(i=>setTimeout(i,s)))},{assign:ps}=Object,Rc={},hn="listenerMiddleware",Og=(t,e)=>{const s=i=>ah(t,()=>i.abort(t.reason));return(i,r)=>{Ga(i);const n=new AbortController;s(n);const o=Mg(async()=>{Ve(t),Ve(n.signal);const a=await i({pause:Er(n.signal),delay:ch(n.signal),signal:n.signal});return Ve(n.signal),a},()=>n.abort(Rg));return r?.autoJoin&&e.push(o.catch(Tr)),{result:Er(t)(o),cancel(){n.abort(Eg)}}}},Ig=(t,e)=>{const s=async(i,r)=>{Ve(e);let n=()=>{};const a=[new Promise((l,d)=>{let h=t({predicate:i,effect:(u,v)=>{v.unsubscribe(),l([u,v.getState(),v.getOriginalState()])}});n=()=>{h(),d()}})];r!=null&&a.push(new Promise(l=>setTimeout(l,r,null)));try{const l=await lh(e,Promise.race(a));return Ve(e),l}finally{n()}};return(i,r)=>oh(s(i,r))},dh=t=>{let{type:e,actionCreator:s,matcher:i,predicate:r,effect:n}=t;if(e)r=Vt(e).match;else if(s)e=s.type,r=s.match;else if(i)r=i;else if(!r)throw new Error(mt(21));return Ga(n),{predicate:r,type:e,effect:n}},uh=ps(t=>{const{type:e,predicate:s,effect:i}=dh(t);return{id:Is(),effect:i,type:e,predicate:s,pending:new Set,unsubscribe:()=>{throw new Error(mt(22))}}},{withTypes:()=>uh}),Pc=(t,e)=>{const{type:s,effect:i,predicate:r}=dh(e);return Array.from(t.values()).find(n=>(typeof s=="string"?n.type===s:n.predicate===r)&&n.effect===i)},jo=t=>{t.pending.forEach(e=>{e.abort(Vo)})},zg=(t,e)=>()=>{for(const s of e.keys())jo(s);t.clear()},Mc=(t,e,s)=>{try{t(e,s)}catch(i){setTimeout(()=>{throw i},0)}},hh=ps(Vt(`${hn}/add`),{withTypes:()=>hh}),Fg=Vt(`${hn}/removeAll`),ph=ps(Vt(`${hn}/remove`),{withTypes:()=>ph}),Dg=(...t)=>{console.error(`${hn}/error`,...t)},Bg=(t={})=>{const e=new Map,s=new Map,i=f=>{const g=s.get(f)??0;s.set(f,g+1)},r=f=>{const g=s.get(f)??1;g===1?s.delete(f):s.set(f,g-1)},{extra:n,onError:o=Dg}=t;Ga(o);const a=f=>(f.unsubscribe=()=>e.delete(f.id),e.set(f.id,f),g=>{f.unsubscribe(),g?.cancelActive&&jo(f)}),l=f=>{const g=Pc(e,f)??uh(f);return a(g)};ps(l,{withTypes:()=>l});const d=f=>{const g=Pc(e,f);return g&&(g.unsubscribe(),f.cancelActive&&jo(g)),!!g};ps(d,{withTypes:()=>d});const h=async(f,g,y,b)=>{const _=new AbortController,S=Ig(l,_.signal),$=[];try{f.pending.add(_),i(f),await Promise.resolve(f.effect(g,ps({},y,{getOriginalState:b,condition:(k,L)=>S(k,L).then(Boolean),take:S,delay:ch(_.signal),pause:Er(_.signal),extra:n,signal:_.signal,fork:Og(_.signal,$),unsubscribe:f.unsubscribe,subscribe:()=>{e.set(f.id,f)},cancelActiveListeners:()=>{f.pending.forEach((k,L,P)=>{k!==_&&(k.abort(Vo),P.delete(k))})},cancel:()=>{_.abort(Vo),f.pending.delete(_)},throwIfCancelled:()=>{Ve(_.signal)}})))}catch(k){k instanceof un||Mc(o,k,{raisedBy:"effect"})}finally{await Promise.all($),_.abort(Pg),r(f),f.pending.delete(_)}},u=zg(e,s);return{middleware:f=>g=>y=>{if(!ja(y))return g(y);if(hh.match(y))return l(y.payload);if(Fg.match(y)){u();return}if(ph.match(y))return d(y.payload);let b=f.getState();const _=()=>{if(b===Rc)throw new Error(mt(23));return b};let S;try{if(S=g(y),e.size>0){const $=f.getState(),k=Array.from(e.values());for(const L of k){let P=!1;try{P=L.predicate(y,$,b)}catch(E){P=!1,Mc(o,E,{raisedBy:"predicate"})}P&&h(L,y,f,_)}}}finally{b=Rc}return S},startListening:l,stopListening:d,clearListeners:u}};function mt(t){return`Minified Redux Toolkit error #${t}; visit https://redux-toolkit.js.org/Errors?code=${t} for the full message or use the non-minified dev environment for full errors. `}class V extends Error{constructor(e,s,i){super(s,i),this.name="ProviderError",this.code=e}}function he(t,e){return t instanceof V&&(e===void 0||t.code===e)}function Oc(t,e,s){console[t](`[musicon] ${e}`,...s?[s]:[])}const J={warn(t,e){Oc("warn",t,e)},error(t,e){Oc("error",t,e)}};async function fh(t,e,s){const i=s-e;if(i<=0)return await t.body?.cancel(),new Uint8Array;if(t.status===206){const l=new Uint8Array(await t.arrayBuffer());return l.length>i?l.subarray(0,i):l}const r=t.body?.getReader();if(!r)return new Uint8Array(await t.arrayBuffer()).slice(e,s);const n=new Uint8Array(i);let o=e,a=0;for(;a<i;){const{done:l,value:d}=await r.read();if(l)break;let h=d;if(o>0){const v=Math.min(o,h.length);o-=v,h=h.subarray(v)}const u=Math.min(h.length,i-a);n.set(h.subarray(0,u),a),a+=u}return await r.cancel(),a===i?n:n.subarray(0,a)}class Uo extends Error{constructor(){super(...arguments),this.name="DataFileConflictError"}}function mh(t){let e="";for(const s of t)e+=String.fromCharCode(s);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function vh(t){return mh(crypto.getRandomValues(new Uint8Array(t)))}function Ng(){return vh(48)}async function Vg(t){const e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return mh(new Uint8Array(e))}const jg="https://www.dropbox.com/oauth2/authorize",Ug="https://api.dropboxapi.com/oauth2/token",Ho="ms.dropbox.pending-authorization";function Hg(t){const e=new URLSearchParams({client_id:t.appKey,response_type:"code",code_challenge:t.codeChallenge,code_challenge_method:"S256",token_access_type:"offline",redirect_uri:t.redirectUri,state:t.state});return`${jg}?${e}`}async function qg(t,e){const s={verifier:Ng(),state:vh(16)};return e.setItem(Ho,JSON.stringify(s)),Hg({...t,codeChallenge:await Vg(s.verifier),state:s.state})}async function Yg(t,e,s,i,r){const n=Kg(s),o=t.searchParams,a=o.get("error");if(a==="access_denied")throw new V("access-denied","The user declined access on the Dropbox consent page.");if(a)throw new V("token-exchange-failed",`Dropbox redirected back with error "${a}".`);if(!n||o.get("state")!==n.state)throw new V("state-mismatch","The callback state does not match an authorization started in this tab.");const l=o.get("code");if(!l)throw new V("missing-code","The Dropbox callback carried no authorization code.");const d=await gh(i,{code:l,grant_type:"authorization_code",code_verifier:n.verifier,client_id:e.appKey,redirect_uri:e.redirectUri});if(!d.ok)throw new V("token-exchange-failed",`The Dropbox code exchange failed with HTTP ${d.status}.`);const h=wh(await d.json());if(!h.refreshToken)throw new V("token-exchange-failed","Dropbox returned no refresh token; token_access_type=offline was not honoured.");return{accessToken:h.accessToken,accessTokenExpiresAt:r()+h.expiresInSeconds*1e3,refreshToken:h.refreshToken}}async function Wg(t,e,s,i){const r=await gh(s,{grant_type:"refresh_token",refresh_token:t.refreshToken,client_id:e});if(!r.ok){const o=await r.json().catch(()=>{});throw(typeof o=="object"&&o!==null?o.error:void 0)==="invalid_grant"?new V("auth-revoked","Dropbox rejected the refresh token (revoked or expired)."):new V("unexpected",`The Dropbox token refresh failed with HTTP ${r.status}.`)}const n=wh(await r.json());return{accessToken:n.accessToken,accessTokenExpiresAt:i()+n.expiresInSeconds*1e3,refreshToken:n.refreshToken??t.refreshToken}}function Kg(t){const e=t.getItem(Ho);if(t.removeItem(Ho),e!==null)try{const s=JSON.parse(e);if(typeof s=="object"&&s!==null){const{verifier:i,state:r}=s;if(typeof i=="string"&&typeof r=="string")return{verifier:i,state:r}}}catch{}}async function gh(t,e){try{return await t(Ug,{method:"POST",body:new URLSearchParams(e)})}catch(s){throw new V("network","Could not reach the Dropbox token endpoint.",{cause:s})}}function wh(t){if(typeof t=="object"&&t!==null){const{access_token:e,expires_in:s,refresh_token:i}=t;if(typeof e=="string"&&typeof s=="number")return{accessToken:e,expiresInSeconds:s,refreshToken:typeof i=="string"?i:void 0}}throw new V("token-exchange-failed","The Dropbox token response is missing access_token or expires_in.")}const Xg="https://api.dropboxapi.com/2/",Qn="https://content.dropboxapi.com/2/",Gg="https://notify.dropboxapi.com/2/",Jg=300*1e3,Zg=3,Qg=1;class yh extends V{constructor(e,s){super("unexpected",`Dropbox ${e} failed with HTTP 409: ${s}`),this.name="DropboxEndpointError",this.summary=s}}class t1{constructor(e,s){this._appKey=e,this._deps=s}async rpc(e,s){const i=await this._authorized(e,r=>{const n={Authorization:`Bearer ${r}`},o={method:"POST",headers:n};return s!==void 0&&(n["Content-Type"]="application/json",o.body=JSON.stringify(s)),this._send(Xg+e,o,e)});return eo(e,await i.text())}async downloadRange(e,s,i){const r=await this._authorized("files/download",n=>this._send(`${Qn}files/download`,{method:"POST",headers:{Authorization:`Bearer ${n}`,"Dropbox-API-Arg":to({path:e}),Range:`bytes=${s}-${i-1}`}},"files/download"));return fh(r,s,i)}async download(e){return(await this._authorized("files/download",i=>this._send(`${Qn}files/download`,{method:"POST",headers:{Authorization:`Bearer ${i}`,"Dropbox-API-Arg":to({path:e})}},"files/download"))).text()}async upload(e,s){const i=await this._authorized("files/upload",r=>this._send(`${Qn}files/upload`,{method:"POST",headers:{Authorization:`Bearer ${r}`,"Content-Type":"application/octet-stream","Dropbox-API-Arg":to(e)},body:s},"files/upload"));return eo("files/upload",await i.text())}async longpoll(e,s,i){let r;try{r=await this._deps.fetch(`${Gg}files/list_folder/longpoll`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({cursor:e,timeout:s}),signal:i})}catch(l){throw i.aborted?i.reason:new V("network","Could not reach Dropbox (files/list_folder/longpoll).",{cause:l})}if(!r.ok){const l=await Ic(r);throw new V("unexpected",`Dropbox files/list_folder/longpoll failed with HTTP ${r.status}: ${l.summary}`)}const n=eo("files/list_folder/longpoll",await r.text()),{changes:o,backoff:a}=typeof n=="object"&&n!==null?n:{};if(typeof o!="boolean")throw new V("unexpected","files/list_folder/longpoll returned no changes flag.");return{changes:o,backoff:typeof a=="number"&&a>0?a:0}}async _authorized(e,s){let i=await this._currentAccessToken(),r=!1,n=0;for(;;){const o=await s(i);if(o.ok)return o;const a=await Ic(o);if(o.status===401&&a.tag==="expired_access_token"&&!r){r=!0,i=(await this._refresh()).accessToken;continue}if(o.status===401&&a.tag==="missing_scope")throw new V("missing-scope",`Dropbox ${e} needs a permission this connection doesn't have (${a.summary}).`);if(o.status===401)throw new V("auth-revoked",`Dropbox rejected the access token on ${e} (${a.summary}).`);if(o.status===429){if(n>=Zg)throw new V("rate-limited",`Dropbox kept rate-limiting ${e} after ${n} retries.`);n++,await this._deps.sleep(a.retryAfterSeconds*1e3);continue}throw o.status===409?new yh(e,a.summary):new V("unexpected",`Dropbox ${e} failed with HTTP ${o.status}: ${a.summary}`)}}async _currentAccessToken(){const e=await this._deps.tokenStore.load();if(!e)throw new V("auth-revoked","There is no stored Dropbox session.");return e.accessTokenExpiresAt-Jg>this._deps.now()?e.accessToken:(await this._refresh()).accessToken}_refresh(){return this._refreshing??=this._refreshAndStore().finally(()=>{this._refreshing=void 0}),this._refreshing}async _refreshAndStore(){const e=await this._deps.tokenStore.load();if(!e)throw new V("auth-revoked","There is no stored Dropbox session to refresh.");const s=await Wg(e,this._appKey,this._deps.fetch,this._deps.now);return await this._deps.tokenStore.save(s),s}async _send(e,s,i){try{return await this._deps.fetch(e,s)}catch(r){throw new V("network",`Could not reach Dropbox (${i}).`,{cause:r})}}}function to(t){return JSON.stringify(t).replace(/[\u007f-\uffff]/g,e=>`\\u${e.charCodeAt(0).toString(16).padStart(4,"0")}`)}function eo(t,e){if(e)try{return JSON.parse(e)}catch(s){throw new V("unexpected",`Dropbox ${t} returned a body that isn't JSON.`,{cause:s})}}async function Ic(t){const e=Number(t.headers.get("Retry-After")),s=Number.isFinite(e)&&e>0?e:Qg,i=await t.text().catch(()=>"");let r;try{r=JSON.parse(i)}catch{return{summary:i.slice(0,200)||t.statusText,retryAfterSeconds:s}}const n=typeof r=="object"&&r!==null?r:{},o=typeof n.error=="object"&&n.error!==null?n.error:{},a=typeof o[".tag"]=="string"?o[".tag"]:void 0,l=typeof o.retry_after=="number"&&o.retry_after>0?o.retry_after:s;return{tag:a,summary:typeof n.error_summary=="string"?n.error_summary:t.statusText,retryAfterSeconds:l}}const e1={path:"",recursive:!0,limit:2e3,include_non_downloadable_files:!1};function s1(t){return t.toLowerCase().endsWith(".mp3")}function zc(t){return t.startsWith("/")?t.slice(1):t}function Fc(t){const e=typeof t=="object"&&t!==null?t:void 0;if(!e||!Array.isArray(e.entries)||typeof e.cursor!="string"||typeof e.has_more!="boolean")throw new V("unexpected","files/list_folder returned no entries, cursor or has_more.");const s=[];for(const i of e.entries){if(typeof i!="object"||i===null)continue;const r=i;r[".tag"]==="file"&&(typeof r.name!="string"||!s1(r.name)||typeof r.id!="string"||typeof r.path_display!="string"||typeof r.path_lower!="string"||typeof r.size!="number"||typeof r.rev!="string"||typeof r.server_modified!="string"||s.push({id:r.id,path:zc(r.path_display),pathKey:zc(r.path_lower),name:r.name,size:r.size,rev:r.rev,modified:r.server_modified}))}return{files:s,cursor:e.cursor,hasMore:e.has_more}}const qo=(t,e)=>e.some(s=>t instanceof s);let Dc,Bc;function i1(){return Dc||(Dc=[IDBIndex,IDBObjectStore,IDBCursor,IDBDatabase,IDBTransaction])}function r1(){return Bc||(Bc=["advance","continue","continuePrimaryKey"].map(t=>IDBCursor.prototype[t]))}const Yo=new WeakMap,so=new WeakMap,pn=new WeakMap;function n1(t){const e=new Promise((s,i)=>{const r=()=>{t.removeEventListener("success",n),t.removeEventListener("error",o)},n=()=>{s(pe(t.result)),r()},o=()=>{i(t.error),r()};t.addEventListener("success",n),t.addEventListener("error",o)});return pn.set(e,t),e}function o1(t){if(Yo.has(t))return;const e=new Promise((s,i)=>{const r=()=>{t.removeEventListener("complete",n),t.removeEventListener("error",o),t.removeEventListener("abort",o)},n=()=>{s(),r()},o=()=>{i(t.error||new DOMException("AbortError","AbortError")),r()};t.addEventListener("complete",n),t.addEventListener("error",o),t.addEventListener("abort",o)});Yo.set(t,e)}let Wo={get(t,e,s){if(t instanceof IDBTransaction){if(e==="done")return Yo.get(t);if(e==="store")return s.objectStoreNames[1]?void 0:s.objectStore(s.objectStoreNames[0])}return pe(t[e])},set(t,e,s){return t[e]=s,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function bh(t){Wo=t(Wo)}function a1(t){return r1().includes(t)?function(...e){return t.apply(Ko(this),e),pe(this.request)}:function(...e){return pe(t.apply(Ko(this),e))}}function l1(t){return typeof t=="function"?a1(t):(t instanceof IDBTransaction&&o1(t),qo(t,i1())?new Proxy(t,Wo):t)}function pe(t){if(t instanceof IDBRequest)return n1(t);if(so.has(t))return so.get(t);const e=l1(t);return Object.is(e,t)||(so.set(t,e),pn.set(e,t)),e}const Ko=t=>pn.get(t);function _h(t,e,{blocked:s,upgrade:i,blocking:r,terminated:n}={}){const o=indexedDB.open(t,e),a=pe(o);return i&&o.addEventListener("upgradeneeded",l=>{i(pe(o.result),l.oldVersion,l.newVersion,pe(o.transaction),l)}),s&&o.addEventListener("blocked",l=>s(l.oldVersion,l.newVersion,l)),a.then(l=>{n&&l.addEventListener("close",()=>n()),r&&l.addEventListener("versionchange",d=>r(d.oldVersion,d.newVersion,d))}).catch(()=>{}),a}function c1(t,{blocked:e}={}){const s=indexedDB.deleteDatabase(t);return e&&s.addEventListener("blocked",i=>e(i.oldVersion,i)),pe(s).then(()=>{})}const d1=["get","getKey","getAll","getAllKeys","count"],u1=["put","add","delete","clear"],io={};function Nc(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(io[e])return io[e];const s=e.replace(/FromIndex$/,""),i=e!==s,r=u1.includes(s);if(!(s in(i?IDBIndex:IDBObjectStore).prototype)||!(r||d1.includes(s)))return;const n=async function(o,...a){const l=this.transaction(o,r?"readwrite":"readonly");let d=l.store;return i&&(d=d.index(a.shift())),(await Promise.all([d[s](...a),r&&l.done]))[0]};return io[e]=n}bh(t=>({...t,get:(e,s,i)=>Nc(e,s)||t.get(e,s,i),has:(e,s)=>!!Nc(e,s)||t.has(e,s)}));const h1=["advance","continue","continuePrimaryKey"],Vc={},Xo=new WeakMap,xh=new WeakMap,p1={get(t,e){if(!h1.includes(e))return t[e];let s=Vc[e];return s||(s=Vc[e]=function(...i){Xo.set(this,xh.get(this)[e](...i))}),s}};async function*f1(...t){let e=this;if(e instanceof IDBCursor||(e=await e.openCursor(...t)),!e)return;e=e;const s=new Proxy(e,p1);for(xh.set(s,e),pn.set(s,Ko(e));e;)yield s,e=await(Xo.get(s)||e.continue()),Xo.delete(s)}function jc(t,e){return e===Symbol.asyncIterator&&qo(t,[IDBIndex,IDBObjectStore,IDBCursor])||e==="iterate"&&qo(t,[IDBIndex,IDBObjectStore])}bh(t=>({...t,get(e,s,i){return jc(e,s)?f1:t.get(e,s,i)},has(e,s){return jc(e,s)||t.has(e,s)}}));const m1="musicon",v1=2;function g1(t,e){return _h(m1,v1,{terminated:t,upgrade(s,i){i<1&&(e?.(),s.createObjectStore("playlists",{keyPath:"id"}),s.createObjectStore("stations",{keyPath:"id"}),s.createObjectStore("videos",{keyPath:"id"}),s.createObjectStore("plays",{keyPath:"playedAt"}),s.createObjectStore("settings").put(crypto.randomUUID(),"database-id"),s.createObjectStore("sessions")),i<2&&s.createObjectStore("sync")}})}class $h extends Error{constructor(){super("The site’s data was cleared while the app was open; nothing more is saved until a reload."),this.name="SavedDataClearedError"}}let Go,Jo;function fn(){return Go??=w1(),Go}async function w1(){let t=!1;const e=await g1(()=>{Go=void 0},()=>{t=!0}),s=await e.get("settings","database-id");if(Jo??={id:s,madeNew:t},s===Jo.id)return e;throw e.close(),new $h}function y1(){return Jo?.madeNew===!0}async function mn(t,e,s,i,r){const n=new Map(s.map(h=>[r(h),h])),o=new Set(i.map(r)),a=i.filter(h=>n.get(r(h))!==h),l=[...n.keys()].filter(h=>!o.has(h));if(a.length===0&&l.length===0)return;const d=t.transaction(e,"readwrite");await Promise.all([...a.map(h=>d.store.put(h)),...l.map(h=>d.store.delete(h)),d.done])}async function Ct(t,e){try{await e(await fn())}catch(s){J.warn(`${t} could not be saved on this device`,{reason:s instanceof Error?s.name:String(s)})}}function b1(t){if(typeof t!="object"||t===null)return!1;const e=t;return typeof e.accessToken=="string"&&typeof e.accessTokenExpiresAt=="number"&&typeof e.refreshToken=="string"}function _1(t){async function e(){try{return await t()}catch(s){if(s instanceof $h)return;throw s}}return{async load(){const s=await e(),i=await s?.get("sessions","dropbox");if(i!==void 0){if(b1(i))return{accessToken:i.accessToken,accessTokenExpiresAt:i.accessTokenExpiresAt,refreshToken:i.refreshToken};await s?.delete("sessions","dropbox")}},async save(s){const{accessToken:i,accessTokenExpiresAt:r,refreshToken:n}=s;await(await t()).put("sessions",{accessToken:i,accessTokenExpiresAt:r,refreshToken:n},"dropbox")},async clear(){await(await e())?.delete("sessions","dropbox")}}}const x1=14400*1e3,Wi="/.musicon",$1=90;function C1(){return{tokens:_1(fn),pendingStorage:sessionStorage,fetch:(t,e)=>fetch(t,e),now:()=>Date.now(),sleep:t=>new Promise(e=>setTimeout(e,t)),redirect:t=>window.location.assign(t)}}class k1{constructor(e,s=C1()){this.id="dropbox",this.label="Dropbox",this._config=e,this._deps=s,this._tokens=s.tokens,this._client=new t1(e.appKey,{tokenStore:this._tokens,fetch:s.fetch,now:s.now,sleep:s.sleep})}async beginConnect(){this._deps.redirect(await qg(this._config,this._deps.pendingStorage))}async completeConnect(e){const s=await Yg(e,this._config,this._deps.pendingStorage,this._deps.fetch,this._deps.now);await this._tokens.save(s);try{return await this._currentAccount()}catch(i){throw await this._tokens.clear(),i}}async restore(){if(await this._tokens.load())try{return await this._currentAccount()}catch(e){if(!he(e,"auth-revoked"))throw e;await this._tokens.clear();return}}async disconnect(){if(await this._tokens.load())try{await this._client.rpc("auth/token/revoke")}catch(e){J.warn("Dropbox token revoke failed; forgetting the session locally anyway.",{code:he(e)?e.code:"unknown"})}finally{await this._tokens.clear()}}async listAudioFiles(e){let s=Fc(await this._client.rpc("files/list_folder",e1));for(e(s.files);s.hasMore;)s=Fc(await this._client.rpc("files/list_folder/continue",{cursor:s.cursor})),e(s.files)}async getStreamUrl(e){const s=this._deps.now(),i=await this._client.rpc("files/get_temporary_link",{path:e}),r=typeof i=="object"&&i!==null?i.link:void 0;if(typeof r!="string")throw new V("unexpected","files/get_temporary_link returned no link.");return{url:r,expiresAt:s+x1}}async readRange(e,s,i){if(i<=s)return new Uint8Array;if(this._rangeRoute==="link")return this._readRangeFromLink(e,s,i);try{const n=await this._client.downloadRange(e,s,i);return this._rangeRoute="download",n}catch(n){if(this._rangeRoute==="download"||!he(n,"network"))throw n;J.warn("A ranged download from Dropbox got no answer; trying a temporary link instead.")}const r=await this._readRangeFromLink(e,s,i);return this._rangeRoute="link",r}async listDataFolder(){let e;try{e=await this._client.rpc("files/list_folder",{path:Wi,recursive:!1})}catch(i){if(!ro(i,"path/not_found"))throw i;await this._createDataFolder(),e=await this._client.rpc("files/list_folder",{path:Wi,recursive:!1})}const s=new Map;for(;;){const i=S1(e);for(const[r,n]of i.revisions)s.set(r,n);if(!i.hasMore)return{revisions:s,cursor:i.cursor};e=await this._client.rpc("files/list_folder/continue",{cursor:i.cursor})}}readDataFile(e){return this._client.download(`rev:${e}`)}async writeDataFile(e,s,i){let r;try{r=await this._client.upload({path:`${Wi}/${e}`,mode:i===void 0?"add":{".tag":"update",update:i},autorename:!1,mute:!0,strict_conflict:!0},s)}catch(o){throw ro(o,"path/conflict")?new Uo(`${e} changed in Dropbox since revision ${i??"(none)"}.`,{cause:o}):o}const n=typeof r=="object"&&r!==null?r.rev:void 0;if(typeof n!="string")throw new V("unexpected","files/upload returned no rev.");return n}async waitForDataChange(e,s){const{changes:i,backoff:r}=await this._client.longpoll(e,$1,s);return{changed:i,backoffSeconds:r}}async _createDataFolder(){try{await this._client.rpc("files/create_folder_v2",{path:Wi,autorename:!1})}catch(e){if(!ro(e,"path/conflict"))throw e}}async _readRangeFromLink(e,s,i){const{url:r}=await this.getStreamUrl(e);let n;try{n=await this._deps.fetch(r,{headers:{Range:`bytes=${s}-${i-1}`}})}catch(o){throw new V("network","Could not read part of a file from its Dropbox link.",{cause:o})}if(!n.ok)throw new V("unexpected",`A Dropbox link answered HTTP ${n.status} to a range read.`);return fh(n,s,i)}async _currentAccount(){return L1(await this._client.rpc("users/get_current_account"))}}function ro(t,e){return t instanceof yh&&t.summary.startsWith(e)}function S1(t){const e=typeof t=="object"&&t!==null?t:void 0;if(!e||!Array.isArray(e.entries)||typeof e.cursor!="string"||typeof e.has_more!="boolean")throw new V("unexpected","files/list_folder returned no entries, cursor or has_more for the data folder.");const s=new Map;for(const i of e.entries){const{".tag":r,name:n,rev:o}=typeof i=="object"&&i!==null?i:{};r==="file"&&typeof n=="string"&&typeof o=="string"&&s.set(n,o)}return{revisions:s,cursor:e.cursor,hasMore:e.has_more}}function L1(t){if(typeof t=="object"&&t!==null){const{account_id:e,name:s,email:i}=t,r=typeof s=="object"&&s!==null?s.display_name:void 0;if(typeof e=="string"&&typeof i=="string")return{providerId:"dropbox",accountId:e,displayName:typeof r=="string"?r:i,email:i}}throw new V("unexpected","users/get_current_account returned no account_id or email.")}let Uc;function ke(t){switch(t){case"dropbox":return Uc??=new k1({appKey:gm,redirectUri:`${window.location.origin}${Fu}`}),Uc}}function zs(t,e){return he(e)?(J.warn(`${t} failed`,{code:e.code,message:e.message}),e.code):(J.error(`${t} failed unexpectedly`,{error:e}),"unexpected")}const A1={status:"restoring"},fs=H("connection/restore",async(t,{rejectWithValue:e})=>{try{return await ke("dropbox").restore()}catch(s){return e(zs("Restoring the Dropbox session",s))}}),Rr=H("connection/begin",async(t,{rejectWithValue:e})=>{try{await ke("dropbox").beginConnect()}catch(s){return e(zs("Starting the Dropbox connection",s))}}),je=H("connection/complete",async(t,{rejectWithValue:e})=>{try{return await ke("dropbox").completeConnect(new URL(t))}catch(s){return e(zs("Completing the Dropbox connection",s))}}),dt=H("connection/disconnect",async(t,{rejectWithValue:e})=>{try{await ke("dropbox").disconnect()}catch(s){return e(zs("Disconnecting Dropbox",s))}}),Ch=wt({name:"connection",initialState:A1,reducers:{connectionLost(t,e){return{status:"error",error:e.payload}},connectedNoteDismissed(t){delete t.justConnected}},extraReducers:t=>{t.addCase(fs.pending,e=>{e.status="restoring",e.error=void 0}).addCase(fs.fulfilled,(e,s)=>{e.account=s.payload,e.status=s.payload?"connected":"disconnected"}).addCase(fs.rejected,(e,s)=>{e.account=void 0,e.status="error",e.error=s.payload??"unexpected"}).addCase(Rr.pending,e=>{e.status="connecting",e.error=void 0}).addCase(Rr.rejected,(e,s)=>{e.status="error",e.error=s.payload??"unexpected"}).addCase(je.pending,e=>{e.status="connecting",e.error=void 0}).addCase(je.fulfilled,(e,s)=>{e.status="connected",e.account=s.payload,e.justConnected=!0}).addCase(je.rejected,(e,s)=>{e.status="error",e.account=void 0,e.error=s.payload??"unexpected"}).addCase(dt.fulfilled,()=>({status:"disconnected"})).addCase(dt.rejected,()=>({status:"disconnected"}))}}),{connectionLost:qt,connectedNoteDismissed:T1}=Ch.actions,E1=Ch.reducer;function Yt(t){return t.connection.status}function kh(t){return t.connection.account}function Sh(t){return t.connection.error}function R1(t){return t.connection.status==="connected"&&t.connection.justConnected===!0}const rt=Bg();function P1(){return{runsIn:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches?"installed":"tab",fromDropbox:Li(es())?.page==="auth-callback",newStorage:y1(),installEvent:xm()}}function M1(t=bm(),e=P1(),s=_m()){e.fromDropbox||t.pageView({runsIn:e.runsIn}),e.installEvent?wm(t,s):e.runsIn==="installed"&&e.newStorage&&ym(t,"first-opening");const i=r=>t.track("dropbox_connect",{result:"failed",reason:r??"unexpected"});rt.startListening({actionCreator:je.fulfilled,effect:()=>t.track("dropbox_connect",{result:"connected"})}),rt.startListening({actionCreator:Rr.rejected,effect:r=>i(r.payload)}),rt.startListening({actionCreator:je.rejected,effect:r=>i(r.payload)})}var O1={builtAt:"2026-12-12T18:39:02.804Z",commit:"9a54960"};const Lh=O1,I1="version.json";function z1(t){if(typeof t!="object"||t===null)return;const{builtAt:e}=t;return typeof e=="string"&&e!==""?e:void 0}async function F1(t,e=fetch){try{const s=await e(`/${I1}`,{cache:"no-store"});if(!s.ok)return!1;const i=z1(await s.json());return i!==void 0&&i!==t}catch{return!1}}const ms=H("appUpdate/check",()=>F1(Lh.builtAt),{condition:(t,{getState:e})=>!e().appUpdate.newBuildReady&&!e().appUpdate.checking}),D1=wt({name:"appUpdate",initialState:{newBuildReady:!1,checking:!1},reducers:{},extraReducers:t=>{t.addCase(ms.pending,e=>{e.checking=!0}).addCase(ms.fulfilled,(e,s)=>{e.checking=!1,s.payload&&(e.newBuildReady=!0)}).addCase(ms.rejected,e=>{e.checking=!1})}}),B1=D1.reducer;function Ah(t){return t.appUpdate.newBuildReady}const Th=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"});function Eh(t,e){return(t.trackNo??1/0)-(e.trackNo??1/0)||Th.compare(t.fileName,e.fileName)}function Me(t){return t.join("/").toLowerCase()}function N1(t){const e={key:"",name:"",path:[],trackCount:0,folders:[],tracks:[]},s=new Map([["",e]]);for(const i of t){if(e.trackCount++,!i.folderKey){e.tracks.push(i);continue}const r=i.folderKey.split("/"),n=i.folder.split("/");let o=e;for(let a=0;a<r.length;a++){const l=r.slice(0,a+1).join("/");let d=s.get(l);if(!d){const h=o.path.concat(n[a]??r[a]);d={key:l,name:h[a],path:h,parentKey:o.key,trackCount:0,folders:[],tracks:[]},s.set(l,d),o.folders.push(d)}d.trackCount++,o=d}o.tracks.push(i)}for(const i of s.values())i.folders.sort((r,n)=>Th.compare(r.name,n.name)),i.tracks.sort(Eh);return{root:e,nodes:s}}function V1(t){const e=[],s=i=>{for(const r of i.tracks)e.push(r);for(const r of i.folders)s(r)};return s(t),e}function j1(t,e){let s=e;for(;s&&!t.nodes.has(s);)s=s.slice(0,Math.max(0,s.lastIndexOf("/")));return t.nodes.get(s)??t.root}const U1=/^(?:(\d{1,3})\s*[-.)]\s*|(0\d)\s+)(?=\S)/;function H1(t){let e=t.replace(/\.[^./]+$/,"").replace(/_/g," ").replace(/\s+/g," ").trim(),s;const i=U1.exec(e);i&&(s=Number(i[1]??i[2]),e=e.slice(i[0].length));const r=e.indexOf(" - ");if(r>0){const n=e.slice(0,r).trim(),o=e.slice(r+3).trim();if(n&&o)return{title:o,artist:n,trackNo:s}}return{title:e||t,trackNo:s}}function ye(t){return t.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase()}function Ja(t){return ye(t.filter(Boolean).join(`
`))}function q1(t,e){const s=ye(e).split(/\s+/).filter(Boolean);return t.filter(i=>s.every(r=>i.searchText.includes(r)))}function Y1(t){return Ja([t.title,t.artist,t.album,t.genre,t.path])}function Hc(t){const e=t.lastIndexOf("/");return e===-1?"":t.slice(0,e)}function W1(t){const e=H1(t.name),s=Hc(t.path),i=s?s.slice(s.lastIndexOf("/")+1):void 0;return{id:t.id,path:t.path,folder:s,folderKey:Hc(t.pathKey),fileName:t.name,size:t.size,rev:t.rev,title:e.title,artist:e.artist,album:i,trackNo:e.trackNo,tagStatus:"pending",searchText:Ja([e.title,e.artist,i,t.path])}}function K1(t,e){if(t.tagStatus=e.status,e.status!=="read")return;const{tags:s}=e;t.title=s.title??t.title,t.artist=s.artist??t.artist,t.album=s.album??t.album,t.genre=s.genre??t.genre,t.trackNo=s.trackNo??t.trackNo,t.year=s.year??t.year,t.durationSec??=s.durationSec,t.searchText=Y1(t)}const X1=[{src:"/icons/icon-192.png",sizes:"192x192",type:"image/png",purpose:"any"},{src:"/icons/icon-512.png",sizes:"512x512",type:"image/png",purpose:"any"},{src:"/icons/icon-maskable-512.png",sizes:"512x512",type:"image/png",purpose:"maskable"}];function Za(){return typeof navigator<"u"&&"mediaSession"in navigator}function qc(t){if(!Za())return;const e=[["play",()=>t.play()],["pause",()=>t.pause()],["seekto",s=>t.seekTo(s.seekTime??0)],["previoustrack",()=>t.previous()],["nexttrack",()=>t.next()],["seekbackward",null],["seekforward",null]];for(const[s,i]of e)try{navigator.mediaSession.setActionHandler(s,i)}catch{}}const G1=X1.filter(t=>t.purpose==="any").map(({src:t,sizes:e,type:s})=>({src:t,sizes:e,type:s}));function Qa(t){Za()&&(navigator.mediaSession.metadata=new MediaMetadata({title:t.title,artist:t.artist??"",album:t.album??"",artwork:G1}))}function J1(t){if(!Za())return;const{mediaSession:e}=navigator;e.playbackState=t.status==="idle"?"none":t.status==="playing"||t.status==="loading"?"playing":"paused";try{const{duration:s,position:i}=t;s!==void 0&&s>0&&Number.isFinite(s)?e.setPositionState({duration:s,position:Math.min(Math.max(i,0),s),playbackRate:1}):e.setPositionState()}catch{}}const Z1="application/vnd.apple.mpegurl";class Q1{constructor(e,s,i,r){this._loadCount=0,this._stopped=!1,this._audio=e,this._events=s,this._attachHls=r,e.volume=no(i.volume,0,1),e.muted=i.muted;const n=(o,a)=>e.addEventListener(o,()=>{this._stopped||a()});n("playing",()=>s.statusChanged("playing")),n("pause",()=>{e.ended||s.statusChanged("paused")}),n("waiting",()=>s.statusChanged("loading")),n("ended",()=>s.statusChanged("ended")),n("timeupdate",()=>s.positionChanged(e.currentTime)),n("durationchange",()=>{Number.isFinite(e.duration)&&s.durationChanged(e.duration)}),n("error",()=>s.failed()),e.addEventListener("volumechange",()=>s.volumeChanged(e.volume,e.muted))}async load(e,s=0){this._releaseHls(),this._stopped=!1,this._audio.src=e,s>0&&(this._audio.currentTime=s),await this._play()}async loadStream(e,s){if(!s||!this._attachHls||this._audio.canPlayType(Z1)!==""){await this.load(e);return}this._releaseHls(),this._stopped=!1,this._audio.removeAttribute("src"),this._audio.load();const i=this._loadCount,r=()=>i!==this._loadCount;let n;try{n=await this._attachHls(e,()=>{r()||this._events.failed()})}catch(o){J.warn("HLS stream could not start",{reason:o instanceof Error?o.message:String(o)}),r()||this._events.failed();return}if(r()){n.destroy();return}this._hls=n,await this._play()}async play(){this._stopped=!1,await this._play()}pause(){this._audio.pause()}async toggle(){this._audio.paused||this._audio.ended?(this._stopped=!1,await this._play()):this._audio.pause()}seek(e){const s=Number.isFinite(this._audio.duration)?this._audio.duration:Number.POSITIVE_INFINITY;this._audio.currentTime=no(e,0,s),this._events.positionChanged(this._audio.currentTime)}setVolume(e){this._audio.volume=no(e,0,1),e>0&&this._audio.muted&&(this._audio.muted=!1)}setMuted(e){this._audio.muted=e}stop(){this._releaseHls(),this._stopped=!0,this._audio.pause(),this._audio.removeAttribute("src"),this._audio.load(),this._events.statusChanged("idle")}_releaseHls(){this._loadCount+=1,this._hls?.destroy(),this._hls=void 0}async _play(){try{await this._audio.play()}catch(e){const s=e instanceof DOMException?e.name:void 0;if(s==="AbortError")return;if(s==="NotAllowedError"){this._events.statusChanged("paused");return}if(s==="NotSupportedError")return;J.warn("Audio playback could not start",{name:s??String(e)})}}}function no(t,e,s){return Math.min(s,Math.max(e,t))}const tw="modulepreload",ew=function(t){return"/"+t},Yc={},Rh=function(e,s,i){let r=Promise.resolve();if(s&&s.length>0){let o=function(d){return Promise.all(d.map(h=>Promise.resolve(h).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");r=o(s.map(d=>{if(d=ew(d),d in Yc)return;Yc[d]=!0;const h=d.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${u}`))return;const v=document.createElement("link");if(v.rel=h?"stylesheet":tw,h||(v.as="script"),v.crossOrigin="",v.href=d,l&&v.setAttribute("nonce",l),document.head.appendChild(v),h)return new Promise((f,g)=>{v.addEventListener("load",f),v.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${d}`)))})}))}function n(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return r.then(o=>{for(const a of o||[])a.status==="rejected"&&n(a.reason);return e().catch(n)})};class sw extends Error{constructor(){super("This browser can play neither HLS nor Media Source Extensions."),this.name="HlsUnsupportedError"}}class iw extends Error{constructor(e){super(`The HLS stream could not be loaded: ${e}.`),this.details=e,this.name="HlsStreamError"}}async function rw(t,e,s){const{default:i}=await Rh(async()=>{const{default:n}=await import("./hls.light-C7zuJTdl.js");return{default:n}},[]);if(!i.isSupported())throw new sw;const r=new i;return await new Promise((n,o)=>{let a=!1;r.on(i.Events.MANIFEST_PARSED,()=>{a=!0,n()}),r.on(i.Events.ERROR,(l,d)=>{if(d.fatal){if(!a){r.destroy(),o(new iw(d.details));return}J.warn("HLS stream failed",{type:d.type,details:d.details}),s()}}),r.loadSource(e),r.attachMedia(t)}),{destroy:()=>r.destroy()}}const nw=600*1e3;class ow{constructor(e){this._links=new Map,this._deps=e}async resolvePlaybackUrl(e){const s=this._links.get(e.id);if(s&&s.rev===e.rev&&s.expiresAt-nw>this._deps.now())return s.url;const i=await this._deps.getStreamUrl(e.id);return this._links.set(e.id,{...i,rev:e.rev}),i.url}invalidate(e){this._links.delete(e)}clear(){this._links.clear()}}const aw="ms-video-host",lw="ms-video-frame";class cw{constructor(e,s=window){this._targets=[],this._loaded=!1,this._placedRect="",this._place=()=>{this._targets.some(r=>!r.isConnected)&&(this._targets=this._targets.filter(r=>r.isConnected));const i=this._loaded?this._uncoveredTarget():void 0;i?this._placeOver(i):this._placeNowhere(),this._frame=this._targets.length>0?this._window.requestAnimationFrame(this._place):void 0},this._host=e,this._window=s}show(){this._loaded=!0,this._restart()}hide(){this._loaded=!1,this._restart()}dock(e){this._targets=[...this._targets.filter(s=>s!==e),e],this._restart()}undock(e){this._targets.includes(e)&&(this._targets=this._targets.filter(s=>s!==e),this._restart())}shownOver(){return this._host.hidden?void 0:this._placedOn}_restart(){this._frame!==void 0&&this._window.cancelAnimationFrame(this._frame),this._frame=void 0,this._placedOn=void 0,this._place()}_placeOver(e){const{top:s,left:i,width:r,height:n}=e.getBoundingClientRect(),o=`${s}|${i}|${r}|${n}`;if(e===this._placedOn&&o===this._placedRect)return;const{style:a}=this._host;e!==this._placedOn&&(a.borderRadius=this._window.getComputedStyle(e).borderRadius),this._placedOn=e,this._placedRect=o,a.top=`${s}px`,a.left=`${i}px`,a.width=`${r}px`,a.height=`${n}px`,this._host.hidden=!1}_uncoveredTarget(){for(let e=this._targets.length-1;e>=0;e-=1){const s=this._targets[e];if(s.closest("[inert]")===null)return s}}_placeNowhere(){this._placedOn=void 0,this._host.hidden=!0}}function dw(t=document){const e=t.createElement("div");e.className=aw,e.hidden=!0;const s=t.createElement("div");s.className=lw,e.append(s),t.body.append(e);const i=new cw(e);return{surface:{createFrame(n,o){const a=Ph(t,n,{autoplay:"1",start:String(Math.max(0,Math.floor(o)))});return s.replaceChildren(a),a},show:()=>i.show(),hide:()=>i.hide()},dock:i}}function Ph(t,e,s={}){const i=new URLSearchParams({enablejsapi:"1",origin:t.location.origin,playsinline:"1",rel:"0",...s}),r=t.createElement("iframe");return r.src=`https://www.youtube-nocookie.com/embed/${encodeURIComponent(e)}?${i}`,r.title="YouTube video player",r.setAttribute("referrerpolicy","strict-origin-when-cross-origin"),r.allow="autoplay; encrypted-media; picture-in-picture; fullscreen",r}class Zo extends Error{constructor(){super("YouTube’s player script could not be loaded."),this.name="YouTubeApiLoadError"}}const uw="https://www.youtube.com/iframe_api";let oo;function Mh(){return oo??=new Promise((t,e)=>{if(window.YT?.Player){t(window.YT);return}const s=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{s?.(),window.YT?.Player?t(window.YT):e(new Zo)};const i=document.createElement("script");i.src=uw,i.async=!0,i.addEventListener("error",()=>{oo=void 0,i.remove(),e(new Zo)}),document.head.append(i)}),oo}class tl extends Error{constructor(){super("The YouTube player did not become ready in time."),this.name="YouTubePlayerTimeoutError"}}const hw=-1,pw=0,fw=1,mw=2,vw=3,gw=5,ww=15e3,yw=500,bw=6e3,ao=-2;class _w{constructor(e,s){this._loadCount=0,this._active=!1,this._ended=!1,this._lastState=ao,this._lastDuration=0,this._volume={volume:1,muted:!1},this._deps=e,this._events=s}async load(e,s=0){const i=++this._loadCount;this._active=!0,this._ended=!1,this._lastState=ao,this._lastDuration=0,this._stopPolling(),this._clearStall(),this._deps.surface.show();let r;try{r=await this._ensurePlayer(e,s)}catch(o){if(J.warn("YouTube player could not start",{reason:o instanceof Error?o.name:String(o)}),i!==this._loadCount)return;this._deps.surface.hide(),this._events.failed("playback-failed");return}if(i!==this._loadCount){this._active||r.stopVideo();return}const n=this._initialId;this._initialId=void 0,n!==e&&r.loadVideoById(e,s),this._applyVolume(r),this._stall=setTimeout(()=>this._handleStall(i),bw)}play(){!this._player||!this._active||(this._ended&&this._player.seekTo(0,!0),this._player.playVideo())}pause(){this._player?.pauseVideo()}seek(e){!this._player||!this._active||(this._player.seekTo(Math.max(0,e),!0),this._events.positionChanged(Math.max(0,e)))}setVolume(e,s){this._volume={volume:e,muted:s},this._player&&this._applyVolume(this._player)}stop(){this._loadCount+=1,this._active=!1,this._stopPolling(),this._clearStall(),this._player?.stopVideo(),this._deps.surface.hide()}_ensurePlayer(e,s){return this._creating||(this._initialId=e,this._creating=this._create(e,s),this._creating.catch(()=>{this._creating=void 0,this._initialId=void 0})),this._creating}async _create(e,s){const i=await this._deps.loadApi(),r=this._deps.surface.createFrame(e,s);return await new Promise((n,o)=>{const a=setTimeout(()=>o(new tl),ww),l=new i.Player(r,{events:{onReady:()=>{clearTimeout(a),this._player=l,n(l)},onStateChange:d=>this._handleState(d.data),onError:d=>this._handleError(d.data)}})})}_handleState(e){if(this._active)switch(this._lastState=e,e){case fw:this._clearStall(),this._ended=!1,this._events.statusChanged("playing"),this._startPolling();break;case vw:this._events.statusChanged("loading");break;case mw:case gw:this._clearStall(),this._stopPolling(),this._sample(),this._events.statusChanged("paused");break;case pw:this._clearStall(),this._stopPolling(),this._ended=!0,this._sample(),this._events.statusChanged("ended");break}}_handleError(e){this._active&&(this._stopPolling(),this._clearStall(),this._events.failed(xw(e)))}_handleStall(e){e!==this._loadCount||!this._active||(this._lastState===hw||this._lastState===ao)&&this._events.statusChanged("paused")}_startPolling(){this._poll===void 0&&(this._poll=setInterval(()=>this._sample(),yw),this._sample())}_stopPolling(){clearInterval(this._poll),this._poll=void 0}_clearStall(){clearTimeout(this._stall),this._stall=void 0}_sample(){const e=this._player;if(!e||!this._active)return;this._events.positionChanged(e.getCurrentTime());const s=e.getDuration();s>0&&s!==this._lastDuration&&(this._lastDuration=s,this._events.durationChanged(s))}_applyVolume(e){e.setVolume(Math.round(Math.min(1,Math.max(0,this._volume.volume))*100)),this._volume.muted?e.mute():e.unMute()}}function xw(t){switch(t){case 2:case 100:return"unavailable";case 101:case 150:case 153:return"embedding-blocked";default:return"playback-failed"}}class vn extends Error{constructor(){super("initPlayer() must run before the player is used."),this.name="PlayerNotInitialisedError"}}let Qo,ta,ea,sa;function $w(t,e,s){const i=new Audio;i.preload="auto",Qo=new Q1(i,t,e,(n,o)=>rw(i,n,o)),ta=new ow({getStreamUrl:n=>ke("dropbox").getStreamUrl(n),now:()=>Date.now()});const r=dw();sa=r.dock,ea=new _w({loadApi:Mh,surface:r.surface},s)}function et(){if(!Qo)throw new vn;return Qo}function gn(){if(!ta)throw new vn;return ta}function _t(){if(!ea)throw new vn;return ea}function vs(){if(!sa)throw new vn;return sa}const Oh={volume:.8,muted:!1};async function Ih(t){return zh(await t.get("settings","volume"))??Oh}function zh(t){if(typeof t!="object"||t===null)return;const{volume:e,muted:s}=t;return typeof e=="number"&&e>=0&&e<=1&&typeof s=="boolean"?{volume:e,muted:s}:void 0}async function el(t,e){await t.put("settings",{volume:e.volume,muted:e.muted},"volume")}const lr="dropbox:",cr="radio:",dr="youtube:";function ut(t){return`${lr}${t}`}function Ei(t){return`${cr}${t}`}function Ri(t){return`${dr}${t}`}function K(t){if(t.startsWith(lr)&&t.length>lr.length)return{kind:"track",source:"dropbox",id:t.slice(lr.length)};if(t.startsWith(cr)&&t.length>cr.length)return{kind:"station",id:t.slice(cr.length)};if(t.startsWith(dr)&&t.length>dr.length)return{kind:"video",id:t.slice(dr.length)}}function Qs(t){return K(t)?.kind==="station"}const Cw=[1e3,3e3,8e3],kw=2e4;function Sw(t){return Cw[t]}function Fh(t){if(t.album)return t.year===void 0?t.album:`${t.album} (${t.year})`}function Dh(t){return t.artist??(t.folder.slice(t.folder.lastIndexOf("/")+1)||void 0)}function Bh(t){return[t.artist,Fh(t)].filter(Boolean).join(" — ")||t.folder.slice(t.folder.lastIndexOf("/")+1)}function Lw(t){let e=2166136261;for(let s=0;s<t.length;s++)e^=t.charCodeAt(s),e=Math.imul(e,16777619);return(e>>>0)%360}let Wc;function Pi(t){try{return Wc??=new Intl.DisplayNames(void 0,{type:"region"}),Wc.of(t)??t}catch(e){if(e instanceof RangeError)return t;throw e}}function ci(t){let e;try{e=new URL(t.trim())}catch(s){if(s instanceof TypeError)return;throw s}return e.protocol==="http:"||e.protocol==="https:"?e:void 0}function ia(t){return t.pathname.toLowerCase().endsWith(".m3u8")}function Aw(t){return t.hostname.replace(/^www\./,"")}function Tw(t){const e=ci(t);return e?e.host:t}const Ew=2;function Rw(t){return t.source==="link"?Tw(t.streams[0]):[t.country&&Pi(t.country),t.tags.slice(0,Ew).join(", ")].filter(Boolean).join(" · ")}function Pw({codec:t,bitrate:e}){return[t,e].filter(Boolean).join(" ")||void 0}function sl(t,e){return{ref:Ei(t.id),id:t.id,name:t.name,streams:t.streams,isHls:t.isHls,source:t.source,kept:e,favorite:e&&t.favorite===!0,subtitle:Rw(t),format:Pw(t),country:t.country,tags:t.tags}}function il(t){return`https://www.youtube.com/watch?v=${t}`}function Mw(t){return`https://www.youtube.com/playlist?list=${encodeURIComponent(t)}`}function rl(t){return`https://i.ytimg.com/vi/${t}/mqdefault.jpg`}function Ow(t){return{ref:Ri(t.id),id:t.id,title:t.title,artist:t.artist,channel:t.channel,subtitle:[t.artist??t.channel,"YouTube"].filter(Boolean).join(" · "),thumbnail:rl(t.id),watchUrl:il(t.id)}}function Nh(t){return ye(t).replace(/\s+/g," ").trim()}function Se(t){return(t.artist?Nh(t.artist):"")||void 0}function Vh(t){return Nh(t.album??t.folder.slice(t.folder.lastIndexOf("/")+1))}const jh=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"});function Iw(t,e,s){const i=new Map;for(const n of t){if(Se(n)!==e)continue;const o=Vh(n);let a=i.get(o);a||(a={key:o,name:n.album??n.folder.slice(n.folder.lastIndexOf("/")+1),tracks:[]},i.set(o,a)),a.tracks.push(n),n.year!==void 0&&(a.year===void 0||n.year>a.year)&&(a.year=n.year)}const r=[...i.values()];for(const n of r)n.tracks.sort((o,a)=>jh.compare(o.folderKey,a.folderKey)||Eh(o,a));return r.sort((n,o)=>{const a=n.key===s,l=o.key===s;return a!==l?a?-1:1:zw(n,o)})}function zw(t,e){return t.year!==e.year?t.year===void 0?1:e.year===void 0?-1:e.year-t.year:jh.compare(t.name,e.name)}const Uh="Unknown",Hh=Se({artist:Uh}),Fw=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"});function wn(t){const e=t?.trim()??"",s=Se({artist:e});return s===void 0||s===Hh?Uh:e}function Dw(t){const e=new Map;for(const i of t){const r=wn(i.artist),n=Se({artist:r}),o=e.get(n);o?(o.videos.push(i),o.name=r):e.set(n,{key:n,name:r,videos:[i]})}const s=i=>+(i.key===Hh);return[...e.values()].sort((i,r)=>s(i)-s(r)||Fw.compare(i.name,r.name))}function qh(t,e){const s=Se({artist:wn(e)});return t.find(i=>i.key===s)}const Fs=N([t=>t.radio.stations],t=>t.map(e=>sl(e,!0))),Bw=(t,e)=>t.length===e.length&&t.every((s,i)=>s===e[i]),Yh=N([Fs],t=>t.filter(e=>e.favorite).map(e=>e.ref),{memoizeOptions:{resultEqualityCheck:Bw}}),nl=N([Fs],t=>{const e=t.filter(i=>i.favorite),s=t.filter(i=>!i.favorite);return{favorites:e,others:s,context:{kind:"list",refs:[...e,...s].map(i=>i.ref)}}}),Wh=N([t=>t.radio.found,Fs],(t,e)=>{const s=new Map;for(const i of Object.values(t)){const r=sl(i,!1);s.set(r.ref,r)}for(const i of e)s.set(i.ref,i);return s}),Le=N([t=>t.videos.videos],t=>t.map(Ow).reverse()),Kh=N([Le],Dw),Xh=N([t=>t.library.tracks.entities,Wh,Le],(t,e,s)=>{const i=new Map(s.map(r=>[r.ref,r]));return r=>{const n=K(r);switch(n?.kind){case"track":{const o=t[n.id];return o&&{kind:"track",track:o}}case"video":{const o=i.get(r);return o&&{kind:"video",video:o}}case"station":{const o=e.get(r);return o&&{kind:"station",station:o}}default:return}}});function nt(t,e){const s=K(e);if(!s)return{available:!1,ref:e,reason:"not-in-library"};if(s.kind==="video"){const r=Le(t).find(n=>n.id===s.id);return r?{available:!0,ref:e,kind:"video",video:r}:{available:!1,ref:e,reason:"video-removed"}}if(s.kind==="track"){const r=t.library.tracks.entities[s.id];if(r)return{available:!0,ref:e,kind:"track",track:r};const{status:n}=t.connection;if(n==="restoring")return{available:!1,ref:e,reason:"loading"};if(n!=="connected")return{available:!1,ref:e,reason:"not-connected"};switch(t.library.scan.status){case"done":return{available:!1,ref:e,reason:"not-in-library"};case"error":return{available:!1,ref:e,reason:"load-failed"};default:return{available:!1,ref:e,reason:"loading"}}}const i=Wh(t).get(e);return i?{available:!0,ref:e,kind:"station",station:i}:{available:!1,ref:e,reason:"station-removed"}}function Nw(t){switch(t.kind){case"track":return t.track.title;case"station":return t.station.name;case"video":return t.video.title}}function ol(t){if(t.available)return t.kind==="track"?{kind:"track",title:t.track.title,subtitle:Bh(t.track)}:t.kind==="video"?{kind:"video",title:t.video.title,subtitle:t.video.subtitle}:{kind:"station",title:t.station.name,subtitle:t.station.subtitle}}function di(t,e){const s=nt(t,e);return s.available&&s.kind==="station"?s.station:void 0}function al(t,e){const s=nt(t,e);return s.available&&s.kind==="video"?s.video:void 0}const Vw={stations:[],found:{},played:[],failed:[],checking:[]};function lo(t,e){return t.filter(s=>s!==e)}function co(t,e){return t.includes(e)?t:[...t,e]}const Gh=wt({name:"radio",initialState:Vw,reducers:{stationsRestored(t,e){t.stations=e.payload},stationsSynced(t,e){t.stations=e.payload},stationKept(t,e){const s=e.payload;t.stations.some(r=>r.id===s.id||s.directoryId!==void 0&&r.directoryId===s.directoryId)||t.stations.push(s),t.failed=lo(t.failed,s.id)},stationAdded:{reducer(t,e){t.stations.push(e.payload)},prepare:({name:t,streamUrl:e,isHls:s})=>({payload:{id:Is(),name:t,streams:[e],isHls:s,source:"link",tags:[],addedAt:Date.now()}})},stationRemoved(t,e){t.stations=t.stations.filter(s=>s.id!==e.payload),delete t.found[e.payload]},stationFavoriteSet(t,e){const s=t.stations.find(i=>i.id===e.payload.id);s&&(e.payload.favorite?s.favorite=!0:delete s.favorite)},directoryStationsFound(t,e){for(const s of e.payload)t.found[s.id]=s},stationPlayed(t,e){t.played=co(t.played,e.payload),t.failed=lo(t.failed,e.payload)},stationFailed(t,e){t.failed=co(t.failed,e.payload)},stationCheckStarted(t,e){t.checking=co(t.checking,e.payload)},stationCheckEnded(t,e){t.checking=lo(t.checking,e.payload)}}}),{stationsRestored:Jh,stationsSynced:Zh,stationKept:Kc,stationAdded:jw,stationRemoved:ll,stationFavoriteSet:Uw,directoryStationsFound:Xc,stationPlayed:Hw,stationFailed:Qh,stationCheckStarted:qw,stationCheckEnded:Yw}=Gh.actions,Ww=Gh.reducer;function yn(t,e){return t.radio.stations.find(s=>s.id===e)}function Kw(t,e){const s=K(e);return s?.kind==="station"&&yn(t,s.id)!==void 0}function tp(t,e){return t.radio.checking.includes(e)?"checking":t.radio.failed.includes(e)?"failed":void 0}const Xw={videos:[]},ep=wt({name:"videos",initialState:Xw,reducers:{videosRestored(t,e){t.videos=e.payload},videosSynced(t,e){t.videos=e.payload},videoAdded:{reducer(t,e){t.videos.some(s=>s.id===e.payload.id)||t.videos.push(e.payload)},prepare:t=>({payload:{...t,addedAt:Date.now()}})},videoRemoved(t,e){t.videos=t.videos.filter(s=>s.id!==e.payload)}}}),{videosRestored:sp,videosSynced:ip,videoAdded:rp,videoRemoved:cl}=ep.actions,Gw=ep.reducer;function Jw(t){return t.videos.videos}const np={status:"idle",position:0,volume:.8,muted:!1,retried:!1,stationReconnects:0},It=H("player/play",async({trackId:t,startAt:e},{getState:s,dispatch:i,rejectWithValue:r,requestId:n})=>{const o=s().library.tracks.entities[t];if(!o)return r("unexpected");let a;try{a=await gn().resolvePlaybackUrl(o)}catch(l){const d=zs("Getting a stream link",l);return d==="auth-revoked"&&i(qt(d)),r(d)}s().player.currentTrackId!==t||s().player.currentStart!==n||(Qa(o),await et().load(a,e))}),zt=H("player/playStation",async({ref:t,retry:e},{getState:s,rejectWithValue:i})=>{const r=di(s(),t);if(!r)return i("unexpected");const n=e?s().player.stationReconnects%r.streams.length:0;Qa({title:r.name,artist:"Live radio"}),await et().loadStream(r.streams[n],r.isHls)}),be=H("player/playVideo",async({ref:t,startAt:e},{getState:s,rejectWithValue:i})=>{const r=al(s(),t);if(!r)return i("unexpected");s().player.currentVideoRef===t&&(et().stop(),Qa({title:r.title,artist:r.artist??r.channel}),await _t().load(r.id,e))}),ui=H("player/playItem",async({ref:t,context:e,from:s},{dispatch:i})=>{const r=K(t);r?.kind==="track"?await i(It({trackId:r.id,context:e,from:s})):r?.kind==="station"?await i(zt({ref:t,context:e,from:s})):r?.kind==="video"&&await i(be({ref:t,context:e,from:s}))});function op(t){const{status:e,startingFrom:s,currentStationRef:i,stationReconnects:r}=t.player;return e==="loading"&&(s!==void 0||i!==void 0&&r>0)}const bn=H("player/giveUpStart",async(t,{getState:e})=>{e().player.currentVideoRef?_t().stop():et().stop()}),_n=H("player/toggle",async(t,{getState:e,dispatch:s})=>{const{currentTrackId:i,currentStationRef:r,currentVideoRef:n,status:o,position:a}=e().player;if(op(e())){await s(bn());return}if(n){o==="playing"||o==="loading"?_t().pause():o==="error"||o==="idle"?await s(be({ref:n,startAt:a})):_t().play();return}if(r){o==="playing"||o==="loading"?et().pause():await s(zt({ref:r}));return}i&&(o==="error"||o==="idle"?await s(It({trackId:i,startAt:a})):await et().toggle())}),ap=H("player/pause",async(t,{getState:e,dispatch:s})=>{op(e())?await s(bn()):e().player.currentVideoRef?_t().pause():et().pause()}),lp=H("player/resume",async(t,{getState:e,dispatch:s})=>{const{currentStationRef:i,currentVideoRef:r,status:n}=e().player;n==="idle"?await s(_n()):r?_t().play():i?await s(zt({ref:i})):await et().play()}),ra=H("player/seek",async(t,{getState:e,dispatch:s})=>{const{currentStationRef:i,currentVideoRef:r,status:n}=e().player;i||(n==="idle"?s(ur(t)):r?_t().seek(t):et().seek(t))}),cp=H("player/setVolume",async t=>{et().setVolume(t),Ct("The volume",e=>el(e,{volume:t,muted:!1}))}),dp=H("player/toggleMute",async(t,{getState:e})=>{const{muted:s}=e().player;et().setMuted(!s),Ct("The volume",async i=>el(i,{volume:(await Ih(i)).volume,muted:!s}))}),uo=H("player/recover",async(t,{getState:e,dispatch:s})=>{const{currentTrackId:i,currentStationRef:r,position:n,retried:o}=e().player;if(r){await s(Zw(r));return}if(i){if(o){s(hp());return}gn().invalidate(i),await s(It({trackId:i,startAt:n,retry:!0}))}}),Zw=H("player/reconnectStation",async(t,{getState:e,dispatch:s})=>{const i=e().player.stationReconnects,r=Sw(i);if(r===void 0){et().stop(),s(hp());return}s(aa()),await new Promise(o=>setTimeout(o,r));const n=e().player;n.currentStationRef!==t||n.status!=="loading"||n.stationReconnects!==i+1||await s(zt({ref:t,retry:!0}))});function ho(t,e){e===null?t.context=void 0:e!==void 0&&(t.context=e)}function po(t,e,s){e!==void 0&&(t.playedFrom={id:s,tab:e})}function na(t){return{...np,volume:t.volume,muted:t.muted,...t.shuffle?{shuffle:t.shuffle}:{}}}function fo(t){if(!(t.currentStationRef!==void 0||t.currentVideoRef!==void 0))return na(t)}const up=wt({name:"player",initialState:np,reducers:{playbackStatusChanged(t,e){t.status=e.payload,e.payload==="playing"&&(t.startingFrom=void 0,t.error=void 0,t.retried=!1,t.stationReconnects=0)},positionChanged(t,e){t.position=e.payload},durationChanged(t,e){e.payload.trackId===t.currentTrackId&&(t.duration=e.payload.seconds)},volumeChanged(t,e){t.volume=e.payload.volume,t.muted=e.payload.muted},playbackFailed(t){t.status="error",t.error="playback-failed"},itemDurationChanged(t,e){t.currentVideoRef!==void 0&&(t.duration=e.payload)},videoFailed(t,e){t.status="error",t.error=e.payload},stationReconnecting(t){t.status="loading",t.error=void 0,t.stationReconnects+=1},playerRestored(t,e){const{ref:s,context:i,position:r,duration:n}=e.payload,o=K(s);o&&(o.kind==="track"?t.currentTrackId=o.id:o.kind==="station"?t.currentStationRef=s:t.currentVideoRef=s,t.context=i?.kind==="shuffle"&&!t.shuffle?void 0:i,t.status="idle",t.position=r,t.duration=n)},shuffleStarted(t,e){t.shuffle=e.payload,t.context={kind:"shuffle"}},shuffleTurnedOff(t){t.shuffle&&(t.context?.kind==="shuffle"&&(t.context=t.shuffle.from),t.shuffle=void 0)},shuffleRestored(t,e){t.shuffle=e.payload}},extraReducers:t=>{t.addCase(It.pending,(e,s)=>{const{trackId:i,startAt:r,retry:n,context:o,from:a}=s.meta.arg;e.startingFrom=r??0,e.currentStart=s.meta.requestId,i!==e.currentTrackId&&(e.duration=void 0),e.currentTrackId=i,e.currentStationRef=void 0,e.currentVideoRef=void 0,ho(e,o),po(e,a,s.meta.requestId),e.status="loading",e.position=r??0,e.error=void 0,e.retried=n??!1,e.stationReconnects=0}).addCase(It.rejected,(e,s)=>{s.meta.arg.trackId!==e.currentTrackId||s.meta.requestId!==e.currentStart||(e.status="error",e.error=s.payload??"unexpected")}).addCase(zt.pending,(e,s)=>{const{ref:i,retry:r,context:n,from:o}=s.meta.arg;e.startingFrom=0,e.currentStart=s.meta.requestId,e.currentStationRef=i,e.currentTrackId=void 0,e.currentVideoRef=void 0,ho(e,n),po(e,o,s.meta.requestId),e.status="loading",e.position=0,e.duration=void 0,e.error=void 0,e.retried=!1,r||(e.stationReconnects=0)}).addCase(zt.rejected,(e,s)=>{s.meta.arg.ref===e.currentStationRef&&(e.status="error",e.error=s.payload??"unexpected")}).addCase(bn.pending,e=>{e.status="idle",e.startingFrom!==void 0&&(e.position=e.startingFrom),e.startingFrom=void 0,e.currentStart=void 0}).addCase(be.pending,(e,s)=>{const{ref:i,startAt:r,context:n,from:o}=s.meta.arg;e.startingFrom=r??0,e.currentStart=s.meta.requestId,e.currentVideoRef=i,e.currentTrackId=void 0,e.currentStationRef=void 0,ho(e,n),po(e,o,s.meta.requestId),e.status="loading",e.position=r??0,e.duration=void 0,e.error=void 0,e.retried=!1,e.stationReconnects=0}).addCase(be.rejected,(e,s)=>{s.meta.arg.ref===e.currentVideoRef&&(e.status="error",e.error=s.payload??"unexpected")}).addCase(cl,(e,s)=>Ri(s.payload)===e.currentVideoRef?na(e):void 0).addCase(ll,(e,s)=>Ei(s.payload)===e.currentStationRef?na(e):void 0).addCase(dt.fulfilled,fo).addCase(dt.rejected,fo).addCase(qt,fo)}}),{playbackStatusChanged:Oe,positionChanged:ur,durationChanged:oa,volumeChanged:mo,playbackFailed:hp,stationReconnecting:aa,itemDurationChanged:Qw,videoFailed:ty,playerRestored:ey,shuffleStarted:pp,shuffleTurnedOff:fp,shuffleRestored:sy}=up.actions,iy=up.reducer;function Ds(t){return t.player}function xn(t){return t.player.shuffle}function ry(t){return t.player.playedFrom}function ny(t){return t.player.context}function dl(t){return t.player.currentTrackId}function Bs(t){return t.player.status}function Ns(t){const e=t.player.currentTrackId;return e===void 0?void 0:t.library.tracks.entities[e]}function oy(t){const{currentTrackId:e}=t.player;if(e===void 0||t.library.tracks.entities[e])return!1;const s=Yt(t),{status:i}=t.library.scan;return s!=="disconnected"&&s!=="error"&&(i==="idle"||i==="scanning")}function mp(t){return t.player.currentStationRef}function vp(t){const e=t.player.currentStationRef;return e===void 0?void 0:di(t,e)}function ay(t){return t.player.currentVideoRef}function gp(t){const e=t.player.currentVideoRef;return e===void 0?void 0:al(t,e)}function wp(t){const{currentTrackId:e,currentStationRef:s,currentVideoRef:i}=t.player;return e!==void 0||s!==void 0||i!==void 0}const ly=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"}),Pr=Ag({sortComparer:(t,e)=>ly.compare(t.path,e.path)}),Ki={tracks:Pr.getInitialState(),scan:{status:"idle",listed:0},tags:{}},ee=H("library/scan",async(t,{dispatch:e,rejectWithValue:s})=>{const i=[];try{await ke("dropbox").listAudioFiles(r=>{const n=r.map(W1);for(const o of n)i.push(o.id);e(bp(n))})}catch(r){const n=zs(`Listing the ${Fe} folder`,r);return n==="auth-revoked"&&e(qt(n)),s(n)}return i},{condition:(t,{getState:e})=>e().library.scan.status!=="scanning"}),hi=H("library/ensureListed",async(t,{dispatch:e})=>{await e(ee())},{condition:(t,{getState:e})=>e().library.scan.status==="idle"}),yp=wt({name:"library",initialState:Ki,reducers:{tracksListed(t,e){const s=e.payload.filter(i=>t.tracks.entities[i.id]?.rev!==i.rev);Pr.setMany(t.tracks,s),t.scan.listed+=e.payload.length},tagsRead(t,e){let s=0,i;for(const{id:r,rev:n,outcome:o}of e.payload){const a=t.tracks.entities[r];a?.rev===n&&(K1(a,o),s++,o.status==="failed"&&(i=o.reason??"unexpected"))}s>0&&(t.tags.error=i)},tagRetryRequested(t){for(const e of Object.values(t.tracks.entities))e.tagStatus==="failed"&&(e.tagStatus="pending");t.tags.error=void 0}},extraReducers:t=>{t.addCase(ee.pending,e=>{e.scan={status:"scanning",listed:0}}).addCase(ee.fulfilled,(e,s)=>{const i=new Set(s.payload);Pr.removeMany(e.tracks,e.tracks.ids.filter(r=>!i.has(r))),e.scan.status="done"}).addCase(ee.rejected,(e,s)=>{e.scan.status="error",e.scan.error=s.payload??"unexpected"}).addCase(oa,(e,s)=>{const i=e.tracks.entities[s.payload.trackId];i&&(i.durationSec=s.payload.seconds)}).addCase(dt.fulfilled,()=>Ki).addCase(dt.rejected,()=>Ki).addCase(qt,()=>Ki)}}),{tracksListed:bp,tagsRead:_p,tagRetryRequested:la}=yp.actions,cy=yp.reducer,xp=Pr.getSelectors(t=>t.library.tracks),$s=xp.selectAll,dy=xp.selectTotal;function $n(t){return t.library.scan}function uy(t){return t.library.tags.error}const $p=N([$s],t=>{let e=0,s=0;for(const i of t)i.tagStatus==="pending"?e++:i.tagStatus==="failed"&&s++;return{total:t.length,pending:e,failed:s}}),Cn=N([$s],t=>N1(t)),se="favorites";function Mi(){return{id:se,name:"Favorites",createdAt:0,entries:[]}}function kt(t){return t.id===se}function Cs(t,e){return t.entries.some(s=>s.ref===e)}function Oi(t){return!Qs(t)}function hy(t,e){return!Oi(e.ref)||Cs(t,e.ref)?!1:(kt(t)?t.entries.unshift(e):t.entries.push(e),!0)}function py(t,e){const s=t.entries.findIndex(i=>i.ref===e);return s===-1?!1:(t.entries.splice(s,1),!0)}function fy(t){const e={tracks:0,videos:0};for(const s of t.entries)s.snapshot.kind==="video"?e.videos++:e.tracks++;return e}function ul(t){const{tracks:e,videos:s}=fy(t),i=[];return e>0&&i.push(`${e.toLocaleString()} ${e===1?"track":"tracks"}`),s>0&&i.push(`${s.toLocaleString()} ${s===1?"video":"videos"}`),i.length>0?i.join(" · "):"Empty"}const my={playlists:[Mi()]},fe=80;function vy(t){const e=t.trim();if(e.length<=fe)return e;const s=e.lastIndexOf(" ",fe);return(s>0?e.slice(0,s):e.slice(0,fe)).trimEnd()}const Cp=wt({name:"playlists",initialState:my,reducers:{playlistsRestored(t,e){const s=e.payload.find(i=>i.id===se)??Mi();t.playlists=[s,...e.payload.filter(i=>i!==s)]},playlistsSynced(t,e){t.playlists=e.payload},playlistCreated(t,e){t.playlists.some(s=>s.id===e.payload.id)||t.playlists.push(e.payload)},playlistRenamed(t,e){const s=t.playlists.find(r=>r.id===e.payload.id),i=e.payload.name.trim().slice(0,fe);s&&!kt(s)&&i&&(s.name=i)},playlistDeleted(t,e){t.playlists=t.playlists.filter(s=>s.id!==e.payload||kt(s))},entryAdded(t,e){const s=t.playlists.find(i=>i.id===e.payload.playlistId);s&&hy(s,e.payload.entry)},entryRemoved(t,e){const s=t.playlists.find(i=>i.id===e.payload.playlistId);s&&py(s,e.payload.ref)},snapshotsRefreshed(t,e){const s=new Map(e.payload.map(({ref:i,snapshot:r})=>[i,r]));for(const i of t.playlists)for(const r of i.entries){const n=s.get(r.ref);n&&!xy(r.snapshot,n)&&(r.snapshot=n)}}}}),{playlistsRestored:kp,playlistsSynced:Sp,playlistCreated:gy,playlistRenamed:wy,playlistDeleted:yy,entryAdded:by,entryRemoved:Lp,snapshotsRefreshed:Ap}=Cp.actions,_y=Cp.reducer;function xy(t,e){return t.kind===e.kind&&t.title===e.title&&t.subtitle===e.subtitle}function Tp({playlistId:t,ref:e}){return(s,i)=>{const r=Ht(i(),t);if(!r)return;if(Cs(r,e)){s(Lp({playlistId:t,ref:e}));return}const n=Oi(e)?ol(nt(i(),e)):void 0;n&&s(by({playlistId:t,entry:{ref:e,addedAt:Date.now(),snapshot:n}}))}}function hl({name:t,refs:e=[]}){return(s,i)=>{const r=t.trim().slice(0,fe);if(!r)return;const n=[],o=Date.now();for(const l of new Set(e)){const d=Oi(l)?ol(nt(i(),l)):void 0;d&&n.push({ref:l,addedAt:o,snapshot:d})}const a=Is();return s(gy({id:a,name:r,createdAt:Date.now(),entries:n})),a}}function is(t){return t.playlists.playlists}function Ht(t,e){return e===void 0?void 0:t.playlists.playlists.find(s=>s.id===e)}function Ep(t){return Ht(t,se)??t.playlists.playlists[0]}function $y(t){const e=new Set,s=[];for(const i of t.playlists.playlists)for(const{ref:r}of i.entries){if(e.has(r))continue;e.add(r);const n=ol(nt(t,r));n&&s.push({ref:r,snapshot:n})}return s}const pi=1e3;function Cy(t,e){const s=t.at(-1),i=s?Math.max(e.playedAt,s.playedAt+1):e.playedAt;return[...t,{ref:e.ref,playedAt:i}].slice(-pi)}async function ky(t){return(await t.getAll("plays")).flatMap(s=>Rp(s)??[]).slice(-pi)}function Rp(t){if(typeof t!="object"||t===null)return;const{ref:e,playedAt:s}=t;if(!(typeof e!="string"||K(e)===void 0||typeof s!="number"||!Number.isFinite(s)))return{ref:e,playedAt:s}}function Sy(t,e,s){return mn(t,"plays",e,s,i=>i.playedAt)}const Ly={plays:[]},Pp=wt({name:"recent",initialState:Ly,reducers:{playsRestored(t,e){t.plays=e.payload},playsSynced(t,e){t.plays=e.payload},listeningStarted(t,e){t.current={...e.payload,counted:!1}},playCounted(t){const{current:e}=t;!e||e.counted||(t.plays=Cy(t.plays,{ref:e.ref,playedAt:e.startedAt}),e.startedAt=t.plays[t.plays.length-1].playedAt,e.counted=!0)},recentCleared(t){t.plays=[]}},extraReducers:t=>{const e=s=>{const i=s.current&&K(s.current.ref)?.kind;s.current&&i!=="station"&&i!=="video"&&(s.current=void 0)};t.addCase(dt.fulfilled,e).addCase(dt.rejected,e).addCase(qt,e)}}),{playsRestored:Mp,playsSynced:Op,listeningStarted:Ay,playCounted:Ty,recentCleared:Ip}=Pp.actions,Ey=Pp.reducer;function Gc(t){return`${t.playedAt}:${t.ref}`}const pl=N([t=>t.recent.plays,t=>t.recent.current,Xh],(t,e,s)=>{const i=e&&!e.counted?e:void 0,r=new Map;for(const a of t)Qs(a.ref)&&r.set(a.ref,a.playedAt);i&&Qs(i.ref)&&r.set(i.ref,i.startedAt);const n=[];for(const a of t){if(Qs(a.ref)&&r.get(a.ref)!==a.playedAt)continue;const l=s(a.ref);if(!l)continue;const d=e?.counted===!0&&e.startedAt===a.playedAt&&e.ref===a.ref;n.push({key:Gc(a),ref:a.ref,playedAt:a.playedAt,current:d,...l})}const o=i&&s(i.ref);return i&&o&&n.push({key:Gc({ref:i.ref,playedAt:i.startedAt}),ref:i.ref,playedAt:i.startedAt,current:!0,...o}),n});function zp(t){return t.recent.plays.length>0&&t.connection.status==="connected"&&t.library.scan.status!=="done"}function Fp(t){return t.recent.plays.length}const Ge=[],ne=N([Ns,gp,vp],(t,e,s)=>t?{kind:"track",track:t}:e?{kind:"video",video:e}:s&&{kind:"station",station:s});function Dp(t){switch(t.kind){case"track":return ut(t.track.id);case"video":return t.video.ref;case"station":return t.station.ref}}const Ry=N([Ns],t=>t&&Se(t)),Py=N([Ns],t=>t&&Vh(t)),My=N([Cn,t=>Ns(t)?.folderKey],(t,e)=>e===void 0?Ge:t.nodes.get(e)?.tracks??Ge),Oy=N([$s,Ry,Py],(t,e,s)=>e===void 0?Ge:Iw(t,e,s??"")),Iy=N([Kh,ne],(t,e)=>e?.kind==="video"?qh(t,e.video.artist):void 0),zy=N([Le,ne],(t,e)=>e?.kind==="video"?t.filter(s=>s.channel===e.video.channel&&s.ref!==e.video.ref):Ge),Fy=N([is,ne],(t,e)=>{if(!e)return Ge;const s=Dp(e);return t.filter(i=>!kt(i)&&Cs(i,s))}),Dy=N([is,ny],(t,e)=>{if(e?.kind!=="playlist")return;const s=t.find(i=>i.id===e.playlistId);return s&&!kt(s)?s:void 0});function Bp(t,e){switch(t.by){case"artist":return(e.kind==="track"?Se(e.track):void 0)===t.key;case"channel":return e.kind==="video"&&e.video.channel===t.key;case"country":return e.kind==="station"&&e.station.country===t.key}}function By(t){const e=Se({artist:t});return e===void 0||t===void 0?void 0:{by:"artist",key:e,label:t}}function Np(t){switch(t.kind){case"track":return By(t.track.artist);case"video":return{by:"channel",key:t.video.channel,label:t.video.channel};case"station":return}}const Vp=N([ne],t=>{if(t?.kind!=="station")return t&&Np(t);const{country:e}=t.station;return e===void 0?void 0:{by:"country",key:e,label:Pi(e)}}),jp=N([ne],t=>t&&Np(t)),Ny=N([pl,Vp],(t,e)=>e===void 0?Ge:t.filter(s=>Bp(e,s)));function Up(t){return Ep(t).entries}const Vy=N([Up,jp,Xh],(t,e,s)=>e===void 0?Ge:t.filter(i=>{const r=s(i.ref);return r!==void 0&&Bp(e,r)})),jy={corner:"bottom",closed:!1},Hp=H("playerBox/close",async(t,{getState:e,dispatch:s})=>{const{status:i}=e().player;(i==="playing"||i==="loading")&&await s(ap())}),qp=wt({name:"playerBox",initialState:jy,reducers:{boxCornerRestored(t,e){t.corner=e.payload},boxMoved(t,e){t.corner=e.payload}},extraReducers:t=>{t.addCase(Hp.pending,e=>{e.closed=!0}).addCase(Oe,(e,s)=>{s.payload==="playing"&&(e.closed=!1)}).addMatcher(bt(It.pending,zt.pending,be.pending,_n.pending,lp.pending),e=>{e.closed=!1})}}),{boxCornerRestored:Yp,boxMoved:fl}=qp.actions,Uy=qp.reducer;function Hy(t){return t.playerBox.corner}function qy(t){return!t.playerBox.closed&&ne(t)!==void 0}const Wp=wt({name:"saved",initialState:{restored:!1},reducers:{savedDataRestored(t){t.restored=!0}}}),{savedDataRestored:Yy}=Wp.actions,Wy=Wp.reducer,Ky=t=>t.saved.restored,Jc={open:!1,query:""},Kp=wt({name:"search",initialState:Jc,reducers:{searchOpened(t){t.open=!0},searchQueryChanged(t,e){t.query=e.payload},searchClosed(){return Jc}}}),{searchOpened:Xy,searchQueryChanged:Gy,searchClosed:Xp}=Kp.actions,Jy=Kp.reducer;function Gp(t){return t.search.open}function Zy(t){return t.search.query}const Zc={status:"off"},Jp=wt({name:"sync",initialState:Zc,reducers:{syncStarted:()=>({status:"syncing"}),syncStopped:()=>Zc,syncSucceeded:(t,e)=>{t.status!=="off"&&(t.status="synced",t.lastSyncedAt=e.payload)},syncFailed:t=>{t.status!=="off"&&(t.status="failed")}}}),{syncStarted:Qy,syncStopped:t3,syncSucceeded:e3,syncFailed:s3}=Jp.actions,i3=Jp.reducer,Zp=Vt("sync/requested");function r3(t){return t.sync}const Qp=wt({name:"ui",initialState:{},reducers:{sheetOpened(t,e){t.sheet=e.payload},sheetClosed(t){t.sheet=void 0},pageTitleShown(t,e){const{owner:s,text:i,back:r}=e.payload,n=t.pageTitle;n?.owner===s&&n.text===i&&n.back?.label===r?.label&&n.back?.path===r?.path||(t.pageTitle=e.payload)},pageTitleGone(t,e){t.pageTitle?.owner===e.payload&&(t.pageTitle=void 0)}}}),{sheetOpened:Nt,sheetClosed:me,pageTitleShown:n3,pageTitleGone:o3}=Qp.actions,a3=Qp.reducer;function Qc(t){return t.ui.sheet}function l3(t){return t.ui.pageTitle}const w=sg({reducer:{appUpdate:B1,connection:E1,library:cy,player:iy,playerBox:Uy,playlists:_y,radio:Ww,recent:Ey,saved:Wy,search:Jy,sync:i3,ui:a3,videos:Gw},middleware:t=>t().prepend(rt.middleware)}),c3=1800*1e3;function d3(){const t=()=>{document.visibilityState==="visible"&&w.dispatch(ms())};w.dispatch(ms()),document.addEventListener("visibilitychange",t),addEventListener("focus",t),setInterval(t,c3)}const ca=128,u3=new TextDecoder("windows-1252");function Xi(t,e,s){const i=t.subarray(e,e+s),r=i.indexOf(0);return u3.decode(r===-1?i:i.subarray(0,r)).replace(/\s+/g," ").trim()||void 0}function h3(t){if(t.length!==ca||t[0]!==84||t[1]!==65||t[2]!==71)return;const e=Xi(t,3,30),s=Xi(t,33,30),i=Xi(t,63,30);if(!e&&!s&&!i)return;const r=Number(Xi(t,93,4)),n=t[125]===0&&t[126]!==0?t[126]:void 0;return{title:e,artist:s,album:i,year:Number.isInteger(r)&&r>0?r:void 0,trackNo:n}}const p3=4,tf=4,f3={1:[0,32,64,96,128,160,192,224,256,288,320,352,384,416,448],2:[0,32,48,56,64,80,96,112,128,160,192,224,256,320,384],3:[0,32,40,48,56,64,80,96,112,128,160,192,224,256,320]},td=[0,8,16,24,32,40,48,56,64,80,96,112,128,144,160],m3={1:[0,32,48,56,64,80,96,112,128,144,160,176,192,224,256],2:td,3:td},v3={1:[44100,48e3,32e3],2:[22050,24e3,16e3],2.5:[11025,12e3,8e3]};function g3(t,e){for(let s=Math.max(0,e);s+tf<=t.length;s++)if(w3(t,s))return s}function w3(t,e){const s=ed(t,e);if(!s)return!1;let i=e+s.frameBytes;for(let r=1;r<p3;r++){const n=ed(t,i);if(!n||n.version!==s.version||n.layer!==s.layer||n.sampleRate!==s.sampleRate)return!1;i+=n.frameBytes}return!0}function ed(t,e){if(e+tf>t.length||t[e]!==255||(t[e+1]&224)!==224)return;const s=t[e+1]>>3&3,i=t[e+1]>>1&3,r=t[e+2]>>4,n=t[e+2]>>2&3,o=t[e+2]>>1&1;if(s===1||i===0||r===0||r===15||n===3)return;const a=s===3?1:s===2?2:2.5,l=4-i,d=(a===1?f3:m3)[l][r]*1e3,h=v3[a][n];return{version:a,layer:l,sampleRate:h,frameBytes:y3(a,l,d,h,o)}}function y3(t,e,s,i,r){return e===1?(Math.floor(12*s/i)+r)*4:Math.floor((e===3&&t!==1?72:144)*s/i)+r}const b3=64*1024,_3=4*1024,x3=2*1024*1024,sd=10,$3=10,C3=16;function ef(t){if(t.length<sd||t[0]!==73||t[1]!==68||t[2]!==51||((t[6]|t[7]|t[8]|t[9])&128)!==0)return;const e=t[6]<<21|t[7]<<14|t[8]<<7|t[9],s=(t[5]&C3)===0?0:$3;return sd+e+s}async function k3(t,e){if(e<=0)return{status:"missing"};let s=await t(0,Math.min(b3,e));const i=ef(s);if(i!==void 0){const n=Math.min(i+_3,e);if(n>x3)return{status:"missing"};s.length<n&&(s=rf(s,await t(s.length,n)))}let r=await S3(s,i,e);if(!E3(r)&&e>=ca){const n=h3(await t(e-ca,e));n&&(r={...r,...sf(n)})}return r&&Object.keys(r).length>0?{status:"read",tags:r}:{status:"missing"}}async function S3(t,e,s){const i=e??0,r=e===void 0?0:L3(t,e),n=r-i,o=n>0?rf(t.subarray(0,i),t.subarray(r)):t,a=await id(o,s-n);if(a)return rd(a,A3(a.format,t.length-r,s-r));if(e===void 0)return;const l=await id(t.subarray(0,e),e);return l?rd(l,0):void 0}function L3(t,e){return ef(t.subarray(e))!==void 0?e:g3(t,e)??e}async function id(t,e){try{const{parseBuffer:s}=await Rh(async()=>{const{parseBuffer:i}=await import("./core-DVrfkIXW.js").then(r=>r.ax);return{parseBuffer:i}},[]);return await s(t,{mimeType:"audio/mpeg",size:e},{skipCovers:!0,skipPostHeaders:!0})}catch{return}}function rd(t,e){const{common:s}=t,i=Math.floor(e);return sf({title:Gs(s.title),artist:Gs(s.artist)??Gs(s.albumartist),album:Gs(s.album),genre:Gs(s.genre?.[0]),trackNo:T3(s.track.no),year:nd(s.year)??nd(Number(s.date?.slice(0,4))),durationSec:i>0?i:void 0})}function A3(t,e,s){const{duration:i,bitrate:r,codecProfile:n}=t;if(i===void 0||!Number.isFinite(i))return 0;if(n?.startsWith("V")||!r||r<=0)return i;const o=Math.max(0,e)*8/r;return Math.abs(i-o)<=Math.max(1,o*.05)?Math.max(0,s)*8/r:i}function Gs(t){return t?.replace(/[\u0000-\u001f]+/g," ").replace(/\s+/g," ").trim()||void 0}function T3(t){return t!=null&&Number.isInteger(t)&&t>0?t:void 0}function nd(t){return t!==void 0&&Number.isInteger(t)&&t>=1e3&&t<=2999?t:void 0}function E3(t){return t!==void 0&&(t.title!==void 0||t.artist!==void 0||t.album!==void 0)}function sf(t){return Object.fromEntries(Object.entries(t).filter(([,e])=>e!==void 0))}function rf(t,e){const s=new Uint8Array(t.length+e.length);return s.set(t),s.set(e,t.length),s}const od=3,hr="tags",R3=1;function gs(t,e){return`${t}:${e}`}function nf(t){return`musicon-tags:${t}`}async function P3(t){const e=await _h(nf(t),R3,{upgrade(s){s.createObjectStore(hr)}});return new O3(e)}function M3(t){return c1(nf(t))}const ad={get:async()=>new Map,put:async()=>{},retain:async()=>{},close:()=>{}};class O3{constructor(e){this._db=e}async get(e){const s=new Map;if(e.length===0)return s;const i=this._db.transaction(hr),r=await Promise.all(e.map(n=>i.store.get(n)));return await i.done,e.forEach((n,o)=>{const a=r[o];a?.parser===od&&s.set(n,a.outcome)}),s}async put(e){if(e.length===0)return;const s=this._db.transaction(hr,"readwrite");for(const[i,r]of e){const n={parser:od,outcome:r};s.store.put(n,i)}await s.done}async retain(e){const s=this._db.transaction(hr,"readwrite");for(let i=await s.store.openKeyCursor();i;i=await i.continue())e.has(String(i.key))||s.store.delete(i.key);await s.done}close(){this._db.close()}}class I3{constructor(e){this._waiting=[],this._known=new Set,this._running=0,this._results=[],this._generation=0,this._options=e}get size(){return this._waiting.length+this._running}enqueue(e){for(const s of e){const i=gs(s.id,s.rev);this._known.has(i)||(this._known.add(i),this._waiting.push(s))}this._pump()}prioritize(e){const s=this._waiting.findIndex(i=>i.id===e);s>0&&this._waiting.unshift(...this._waiting.splice(s,1))}reset(){this._generation++,this._waiting.length=0,this._known.clear(),this._results=[],this._running=0,clearTimeout(this._timer),this._timer=void 0}_pump(){for(;this._running<this._options.concurrency;){const e=this._waiting.shift();if(!e)return;this._running++,this._run(e,this._generation)}}async _run(e,s){let i;try{i=await this._options.read(e)}catch(r){i={status:"failed",reason:he(r)?r.code:"unexpected"}}s===this._generation&&(this._running--,this._known.delete(gs(e.id,e.rev)),this._results.push({id:e.id,rev:e.rev,outcome:i}),this._pump(),this._scheduleFlush())}_scheduleFlush(){if(this._running===0&&this._waiting.length===0){this._flush();return}this._timer??=setTimeout(()=>this._flush(),this._options.flushMs)}_flush(){if(clearTimeout(this._timer),this._timer=void 0,this._results.length===0)return;const e=this._results;this._results=[];try{this._options.deliver(e)}catch(s){J.error("Handing over tag results failed.",{message:s instanceof Error?s.message:String(s)})}}}const z3=4,F3=250;class D3{constructor(e){this._generation=0,this._deps=e,this._queue=new I3({concurrency:z3,flushMs:F3,read:e.read,deliver:s=>{e.deliver(s),this._remember(s)}})}setAccount(e){e!==this._accountId&&(this._drop(),this._accountId=e)}async handleListed(e){if(e.length===0)return;const s=this._generation,r=await(await this._openCache()).get(e.map(a=>gs(a.id,a.rev))).catch(()=>new Map);if(s!==this._generation)return;const n=[],o=[];for(const a of e){const l=r.get(gs(a.id,a.rev));l?n.push({id:a.id,rev:a.rev,outcome:l}):o.push(a)}n.length>0&&this._deps.deliver(n),this._queue.enqueue(o)}prioritize(e){this._queue.prioritize(e)}async prune(e){try{await(await this._openCache()).retain(e)}catch(s){J.warn("Pruning the tag cache failed.",{message:Gi(s)})}}stop(){this._drop()}async forget(){const e=this._accountId;if(this._drop(),this._accountId=void 0,!!e)try{await this._deps.deleteCache(e)}catch(s){J.warn("Deleting the tag cache failed.",{message:Gi(s)})}}_drop(){this._generation++,this._queue.reset();const e=this._cache;this._cache=void 0,e?.then(s=>s.close())}_openCache(){const e=this._accountId;return e?(this._cache??=this._deps.openCache(e).catch(s=>(J.warn("Tags can't be kept between visits: the browser's storage isn't available.",{message:Gi(s)}),ad)),this._cache):Promise.resolve(ad)}async _remember(e){const s=[];for(const{id:i,rev:r,outcome:n}of e)n.status!=="failed"&&s.push([gs(i,r),n]);try{await(await this._openCache()).put(s)}catch(i){J.warn("Saving tags to the cache failed.",{message:Gi(i)})}}}function Gi(t){return t instanceof Error?t.message:String(t)}const ld=new Set;function B3(t,e){ld.has(t)||(ld.add(t),J.warn("Reading a file's tags failed; the files that fail the same way are not logged again.",{code:t,message:e instanceof Error?e.message:String(e)}))}async function N3(t){try{return await k3((e,s)=>ke("dropbox").readRange(t.id,e,s),t.size)}catch(e){const s=he(e)?e.code:"unexpected";return B3(s,e),s==="auth-revoked"&&w.getState().connection.status==="connected"&&w.dispatch(qt(s)),{status:"failed",reason:s}}}function cd(t){return t.filter(e=>e.tagStatus==="pending").map(e=>({id:e.id,rev:e.rev,size:e.size}))}function V3(){const t=rt.startListening.withTypes(),e=new D3({openCache:P3,deleteCache:M3,read:N3,deliver:s=>w.dispatch(_p(s))});e.setAccount(w.getState().connection.account?.accountId),t({actionCreator:fs.fulfilled,effect:s=>e.setAccount(s.payload?.accountId)}),t({actionCreator:je.fulfilled,effect:s=>e.setAccount(s.payload.accountId)}),t({actionCreator:bp,effect:(s,i)=>{const{entities:r}=i.getState().library.tracks,n=s.payload.flatMap(o=>r[o.id]??[]);e.handleListed(cd(n))}}),t({actionCreator:ee.fulfilled,effect:(s,i)=>{const r=i.getState();e.prune(new Set($s(r).map(n=>gs(n.id,n.rev)))),$p(r).failed>0&&i.dispatch(la())}}),t({actionCreator:la,effect:(s,i)=>void e.handleListed(cd($s(i.getState())))}),t({actionCreator:It.pending,effect:s=>e.prioritize(s.meta.arg.trackId)}),t({actionCreator:dt.pending,effect:()=>void e.forget()}),t({actionCreator:qt,effect:()=>e.stop()})}const j3=3,U3=N([Cn,Ns],(t,e)=>{if(!e)return{};const s=t.nodes.get(e.folderKey)?.tracks??[],i=s.findIndex(r=>r.id===e.id);return i===-1?{}:{previous:s[i-1],next:s[i+1]}});function H3(t){const{currentTrackId:e,currentStationRef:s,currentVideoRef:i}=t.player;return e===void 0?s??i:ut(e)}function q3(t){const{context:e,shuffle:s}=t.player;switch(e?.kind){case void 0:return;case"list":return e.refs;case"shuffle":return s?.refs;case"playlist":return Ht(t,e.playlistId)?.entries.map(i=>i.ref)}}function dd(t,e,s,i){for(let r=s;r>=0&&r<e.length;r+=i)if(nt(t,e[r]).available)return e[r]}function of(t){const e=H3(t);if(e===void 0)return{};const s=q3(t),i=s?.indexOf(e)??-1;if(s&&i!==-1)return{previous:dd(t,s,i-1,-1),next:dd(t,s,i+1,1)};const{previous:r,next:n}=U3(t);return{previous:r&&ut(r.id),next:n&&ut(n.id)}}let Ji={};function Vs(t){const e=of(t);return(e.previous!==Ji.previous||e.next!==Ji.next)&&(Ji=e),Ji}async function ud(t){const{next:e}=Vs(t),s=e===void 0?void 0:K(e),i=s?.kind==="track"?t.library.tracks.entities[s.id]:void 0;if(i)try{await gn().resolvePlaybackUrl(i)}catch(r){J.warn("The next track’s link could not be fetched ahead",{reason:r instanceof Error?r.name:String(r)})}}function Y3(t,e){return t.player.status==="playing"&&hd(t)!==hd(e)}function hd(t){const{next:e}=of(t),s=e===void 0?void 0:K(e),i=s?.kind==="track"?t.library.tracks.entities[s.id]?.rev:void 0;return i===void 0?e:`${e}@${i}`}const fi=H("player/next",async(t,{getState:e,dispatch:s})=>{const{next:i}=Vs(e());i&&await s(ui({ref:i}))}),kn=H("player/previous",async(t,{getState:e,dispatch:s})=>{const i=e(),{previous:r}=Vs(i);if(i.player.currentStationRef){r&&await s(ui({ref:r}));return}const{position:n,status:o,currentVideoRef:a}=i.player;if(r&&n<=j3){await s(ui({ref:r}));return}if(a){const d=_t();d.seek(0),o==="ended"&&d.play();return}const l=et();l.seek(0),o==="ended"&&await l.play()}),W3="input, textarea, select, button, a, [role=button], [contenteditable], wa-input, wa-slider, wa-button, wa-radio-group";function K3(t){document.addEventListener("keydown",e=>{if(e.key!==" "||e.repeat||!t.hasTrack())return;const s=e.composedPath()[0];s instanceof Element&&s.closest(W3)||(e.preventDefault(),t.toggle())})}const X3={unavailable:"video-unavailable","embedding-blocked":"video-embedding-blocked","playback-failed":"playback-failed"};function G3(t){const e=rt.startListening.withTypes(),s=()=>w.getState().player.currentVideoRef===void 0;$w({statusChanged:r=>{s()&&w.dispatch(Oe(r))},positionChanged:r=>{s()&&w.dispatch(ur(r))},durationChanged:r=>{const{currentTrackId:n}=w.getState().player;n&&w.dispatch(oa({trackId:n,seconds:r}))},volumeChanged:(r,n)=>w.dispatch(mo({volume:r,muted:n})),failed:()=>{s()&&w.dispatch(uo())}},t,{statusChanged:r=>w.dispatch(Oe(r)),positionChanged:r=>w.dispatch(ur(r)),durationChanged:r=>w.dispatch(Qw(r)),failed:r=>w.dispatch(ty(X3[r]))}),w.dispatch(mo(t)),_t().setVolume(t.volume,t.muted),e({actionCreator:mo,effect:r=>_t().setVolume(r.payload.volume,r.payload.muted)}),e({actionCreator:cl,effect:(r,n)=>{n.getOriginalState().player.currentVideoRef===Ri(r.payload)&&_t().stop()}}),e({matcher:bt(It.pending,zt.pending),effect:()=>_t().stop()});const i={play:()=>void w.dispatch(lp()),pause:()=>void w.dispatch(ap()),seekTo:r=>void w.dispatch(ra(r)),previous:()=>void w.dispatch(kn()),next:()=>void w.dispatch(fi())};qc(i),e({matcher:bt(Oe,oa,ra.fulfilled,bn.fulfilled),effect:()=>J1(w.getState().player)}),K3({hasTrack:()=>wp(w.getState()),toggle:()=>void w.dispatch(_n())}),e({actionCreator:Oe,effect:(r,n)=>{r.payload==="playing"&&(qc(i),ud(n.getState()))}}),e({predicate:(r,n,o)=>!ur.match(r)&&Y3(n,o),effect:(r,n)=>void ud(n.getState())}),e({actionCreator:Oe,effect:(r,n)=>{r.payload==="ended"&&(n.getState().player.currentStationRef?w.dispatch(uo()):w.dispatch(fi()))}}),e({matcher:bt(zt.pending,Oe,aa),effect:async(r,n)=>{if(n.cancelActiveListeners(),aa.match(r))return;const o=l=>l.player.currentStationRef!==void 0&&l.player.status==="loading";if(!o(n.getState()))return;await n.condition((l,d)=>!o(d),kw)||w.dispatch(uo())}}),e({matcher:bt(dt.fulfilled,dt.rejected,qt),effect:(r,n)=>{const{currentStationRef:o,currentVideoRef:a}=n.getState().player;!o&&!a&&et().stop(),gn().clear()}})}async function J3(t){return await t.get("settings","box-corner")==="top"?"top":"bottom"}async function af(t,e){await t.put("settings",e,"box-corner")}function Z3(t){const e=rt.startListening.withTypes();w.dispatch(Yp(t)),e({actionCreator:fl,effect:s=>void Ct("The player box’s corner",i=>af(i,s.payload))})}const Q3=5;function t4(t){const{currentTrackId:e,currentStationRef:s,currentVideoRef:i,context:r,status:n,position:o,duration:a}=t,l=e===void 0?s??i:ut(e);if(l===void 0)return;const d=s!==void 0;return{ref:l,...r?{context:r}:{},position:d||n==="ended"?0:o,...!d&&a!==void 0?{duration:a}:{}}}function e4(t,e){return t===void 0||e===void 0?t!==e:t.ref!==e.ref||t.context!==e.context||t.duration!==e.duration||Math.abs(t.position-e.position)>=Q3}async function s4(t){const e=await t.get("settings","resume-point");return r4(e)?e:void 0}async function i4(t,e){e===void 0?await t.delete("settings","resume-point"):await t.put("settings",e,"resume-point")}function r4(t){if(typeof t!="object"||t===null)return!1;const{ref:e,context:s,position:i,duration:r}=t;return typeof e=="string"&&K(e)!==void 0&&typeof i=="number"&&Number.isFinite(i)&&i>=0&&(r===void 0||typeof r=="number"&&Number.isFinite(r)&&r>0)&&(s===void 0||lf(s))}function lf(t){if(typeof t!="object"||t===null)return!1;const e=t;return e.kind==="playlist"?typeof e.playlistId=="string":e.kind==="shuffle"?!0:e.kind==="list"&&Array.isArray(e.refs)&&e.refs.every(s=>typeof s=="string")}function n4(t){const e=rt.startListening.withTypes();let s=t&&cf(w.getState(),t)?t:void 0;s&&w.dispatch(ey(s));const i=n=>{Ct("Where playback stopped",o=>i4(o,n)),s=n};e({predicate:(n,o,a)=>o.player!==a.player,effect:(n,o)=>{const{player:a}=o.getState(),l=pd(o.getState());(a.status!==o.getOriginalState().player.status||e4(s,l))&&i(l)}});const r=()=>i(pd(w.getState()));addEventListener("pagehide",r),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&r()})}function cf(t,e){return!Qs(e.ref)||Kw(t,e.ref)}function pd(t){const e=t4(t.player);return e&&cf(t,e)?e:void 0}function df(t){const e=K(t)?.kind;return e==="track"||e==="video"}function uf(t,e,s=Math.random){const i=[...new Set(t)].filter(r=>r!==e&&df(r));for(let r=i.length-1;r>0;r--){const n=Math.floor(s()*(r+1));[i[r],i[n]]=[i[n],i[r]]}return e===void 0?i:[e,...i]}async function o4(t){const e=await t.get("settings","shuffle");return l4(e)?e:void 0}async function a4(t,e){e===void 0?await t.delete("settings","shuffle"):await t.put("settings",e,"shuffle")}function l4(t){if(typeof t!="object"||t===null)return!1;const{id:e,refs:s,from:i}=t;return typeof e=="string"&&Array.isArray(s)&&s.every(r=>typeof r=="string"&&df(r))&&(i===void 0||lf(i)&&i.kind!=="shuffle")}function c4(t){const{currentTrackId:e,currentVideoRef:s,context:i}=t.player,r=e===void 0?s:ut(e);if(r!==void 0)switch(i?.kind){case"shuffle":return;case"list":return{ref:r,refs:i.refs,from:i};case"playlist":return{ref:r,refs:Ht(t,i.playlistId)?.entries.map(n=>n.ref)??[r],from:i};case void 0:{const n=e===void 0?void 0:t.library.tracks.entities[e],o=n&&Cn(t).nodes.get(n.folderKey)?.tracks;return{ref:r,refs:o?o.map(a=>ut(a.id)):[r]}}}}function d4({ref:t,refs:e,from:s}){return{id:Is(),refs:uf(e,t),...s?{from:s}:{}}}const ml=H("player/shufflePlay",async({refs:t,from:e},{getState:s,dispatch:i})=>{const r=uf(t),n=r.find(o=>nt(s(),o).available);n!==void 0&&(i(pp({id:Is(),refs:r,...e?{from:e}:{}})),await i(ui({ref:n,context:{kind:"shuffle"}})))}),hf=H("player/turnShuffleOn",async(t,{getState:e,dispatch:s})=>{const i=c4(e());i&&s(pp(d4(i)))});function u4(t){const e=rt.startListening.withTypes();t&&w.dispatch(sy(t)),e({predicate:(i,r,n)=>r.player.shuffle!==n.player.shuffle,effect:(i,r)=>{const{shuffle:n}=r.getState().player;Ct("The shuffle",o=>a4(o,n))}});const s=(i,r)=>{i===void 0||i?.kind==="shuffle"||!r.getState().player.shuffle||r.dispatch(hf())};e({actionCreator:It.pending,effect:(i,r)=>s(i.meta.arg.context,r)}),e({actionCreator:be.pending,effect:(i,r)=>s(i.meta.arg.context,r)})}async function h4(t){return(await t.getAll("stations")).flatMap(s=>pf(s)??[]).sort((s,i)=>(s.addedAt??0)-(i.addedAt??0)||s.id.localeCompare(i.id))}function p4(t,e,s){return mn(t,"stations",e,s,i=>i.id)}const le=t=>typeof t=="string"&&t!=="";function pf(t){if(typeof t!="object"||t===null)return;const{id:e,name:s,streams:i,isHls:r,source:n,directoryId:o,country:a,tags:l,language:d,codec:h,bitrate:u,homepage:v,addedAt:f,favorite:g}=t;if(!(!le(e)||typeof s!="string"||typeof r!="boolean")&&!(!Array.isArray(i)||i.length===0||!i.every(le))&&!(n!=="directory"&&n!=="link")&&!(typeof f!="number"||!Number.isFinite(f)))return{id:e,name:s,streams:i,isHls:r,source:n,...le(o)?{directoryId:o}:{},...le(a)?{country:a}:{},tags:Array.isArray(l)?l.filter(le):[],...le(d)?{language:d}:{},...le(h)?{codec:h}:{},...typeof u=="number"&&u>0?{bitrate:u}:{},...le(v)?{homepage:v}:{},addedAt:f,...g===!0?{favorite:g}:{}}}function f4(t){const e=rt.startListening.withTypes();w.dispatch(Jh(t)),e({predicate:(s,i,r)=>i.radio.stations!==r.radio.stations,effect:(s,i)=>{const r=i.getOriginalState().radio.stations,n=i.getState().radio.stations;Ct("Stations",o=>p4(o,r,n))}}),e({actionCreator:ll,effect:(s,i)=>{i.getOriginalState().player.currentStationRef===Ei(s.payload)&&et().stop()}}),e({predicate:(s,i,r)=>i.player.status!==r.player.status&&i.player.currentStationRef!==void 0,effect:(s,i)=>{const r=i.getState(),{player:n,radio:o}=r,a=K(n.currentStationRef??"");a?.kind==="station"&&(n.status==="playing"?i.dispatch(Hw(a.id)):n.status==="error"&&!o.played.includes(a.id)&&!yn(r,a.id)&&i.dispatch(Qh(a.id)))}})}async function m4(t){const s=(await t.getAll("playlists")).flatMap(n=>ff(n)??[]),i=s.find(n=>n.id===se)??Mi(),r=s.filter(n=>n!==i).sort((n,o)=>n.createdAt-o.createdAt||n.id.localeCompare(o.id));return[i,...r]}function v4(t,e,s){return mn(t,"playlists",e,s,i=>i.id)}function ff(t){if(typeof t!="object"||t===null)return;const{id:e,name:s,createdAt:i,entries:r}=t;if(typeof e!="string"||e===""||typeof i!="number"||!Number.isFinite(i)||e!==se&&(typeof s!="string"||s.trim()===""))return;const n=new Set,o=[];for(const a of Array.isArray(r)?r:[]){const l=g4(a);!l||n.has(l.ref)||(n.add(l.ref),o.push(l))}return{id:e,name:e===se?"Favorites":s.trim(),createdAt:i,entries:o}}function g4(t){if(typeof t!="object"||t===null)return;const{ref:e,addedAt:s,snapshot:i}=t;if(typeof e!="string"||K(e)===void 0||!Oi(e)||typeof s!="number"||!Number.isFinite(s))return;const r=w4(i);return r?{ref:e,addedAt:s,snapshot:r}:void 0}function w4(t){if(typeof t!="object"||t===null)return;const{kind:e,title:s,subtitle:i}=t;if(!(e!=="track"&&e!=="video"||typeof s!="string"||typeof i!="string"))return{kind:e,title:s,subtitle:i}}function y4(t){const e=rt.startListening.withTypes();w.dispatch(kp(t)),e({predicate:(s,i,r)=>i.playlists.playlists!==r.playlists.playlists,effect:(s,i)=>{const r=i.getOriginalState().playlists.playlists,n=i.getState().playlists.playlists;Ct("Playlists",o=>v4(o,r,n))}}),e({matcher:bt(ee.fulfilled,_p),effect:(s,i)=>{const r=$y(i.getState());r.some(({ref:o,snapshot:a})=>i.getState().playlists.playlists.some(l=>l.entries.some(d=>d.ref===o&&(d.snapshot.kind!==a.kind||d.snapshot.title!==a.title||d.snapshot.subtitle!==a.subtitle))))&&i.dispatch(Ap(r))}})}const b4=15,_4=30;class x4{constructor(e){this._events=e}load(e,s,i=b4){this._stopClock(),!(s&&this._session?.itemId===e)&&this._begin(e,i*1e3)}setPlaying(e){const s=this._session;if(s){if(!e){this._stopClock();return}s.finished&&this._begin(s.itemId,s.countAfterMs),this._startClock()}}finish(e){const s=this._session;s&&(this._stopClock(),s.finished=!0,!s.counted&&e!==void 0&&e*1e3<s.countAfterMs&&this._count(s))}reset(){this._stopClock(),this._session=void 0}_begin(e,s){this._session={itemId:e,countAfterMs:s,listenedMs:0,counted:!1,finished:!1},this._events.started(e,Date.now())}_startClock(){const e=this._session;if(!e||e.playingSince!==void 0||(e.playingSince=performance.now(),e.counted))return;const s=Math.max(0,e.countAfterMs-e.listenedMs);e.timer=setTimeout(()=>this._count(e),s)}_stopClock(){const e=this._session;e&&(clearTimeout(e.timer),e.timer=void 0,e.playingSince!==void 0&&(e.listenedMs+=Math.max(0,performance.now()-e.playingSince),e.playingSince=void 0))}_count(e){e!==this._session||e.counted||(e.counted=!0,clearTimeout(e.timer),e.timer=void 0,this._events.counted())}}function $4(t){const e=rt.startListening.withTypes();w.dispatch(Mp(t));const s=new x4({started:(i,r)=>w.dispatch(Ay({ref:i,startedAt:r})),counted:()=>w.dispatch(Ty())});e({actionCreator:It.pending,effect:i=>{const{trackId:r,startAt:n,retry:o}=i.meta.arg;s.load(ut(r),o===!0||n!==void 0)}}),e({predicate:(i,r,n)=>r.player.status!==n.player.status,effect:(i,r)=>{const{status:n,duration:o,currentStationRef:a}=r.getState().player;n==="ended"&&!a?s.finish(o):s.setPlaying(n==="playing")}}),e({actionCreator:zt.pending,effect:i=>{const{ref:r,retry:n}=i.meta.arg;s.load(r,n===!0,_4)}}),e({actionCreator:be.pending,effect:i=>{const{ref:r,startAt:n}=i.meta.arg;s.load(r,n!==void 0)}}),e({matcher:bt(dt.fulfilled,dt.rejected,qt),effect:(i,r)=>{const{currentStationRef:n,currentVideoRef:o}=r.getState().player;!n&&!o&&s.reset()}}),e({predicate:(i,r,n)=>r.recent.plays!==n.recent.plays,effect:(i,r)=>{const n=r.getOriginalState().recent.plays,o=r.getState().recent.plays;Ct("Recent plays",a=>Sy(a,n,o))}})}async function C4(t){return(await t.getAll("videos")).flatMap(s=>mf(s)??[]).sort((s,i)=>s.addedAt-i.addedAt||s.id.localeCompare(i.id))}function k4(t,e,s){return mn(t,"videos",e,s,i=>i.id)}function mf(t){if(!S4(t))return;const{id:e,title:s,artist:i,channel:r,addedAt:n}=t;return{id:e,title:s,...i!==void 0?{artist:i}:{},channel:r,addedAt:n}}function S4(t){if(typeof t!="object"||t===null)return!1;const{id:e,title:s,artist:i,channel:r,addedAt:n}=t;return typeof e=="string"&&/^[A-Za-z0-9_-]{11}$/.test(e)&&typeof s=="string"&&s!==""&&(i===void 0||typeof i=="string")&&typeof r=="string"&&typeof n=="number"&&Number.isFinite(n)}function L4(t){const e=rt.startListening.withTypes();w.dispatch(sp(t)),e({predicate:(s,i,r)=>i.videos.videos!==r.videos.videos,effect:(s,i)=>{const r=i.getOriginalState().videos.videos,n=i.getState().videos.videos;Ct("Videos",o=>k4(o,r,n))}})}const vl=["playlists","stations","videos","plays","settings"],A4=(t,e)=>{const[s,i]=t.changedAt>e.changedAt?[t,e]:[e,t],r=s.value,n=new Set(r.entries.map(a=>a.ref)),o=[...r.entries,...i.value.entries.filter(a=>!n.has(a.ref))];return kt(r)&&o.sort((a,l)=>l.addedAt-a.addedAt),{value:{...r,entries:o},changedAt:s.changedAt}},Zi=(t,e)=>(s,i)=>{const r=t(i);return r!==void 0&&e(r)===s?r:void 0},fd={theme:t=>t==="system"||t==="dark"||t==="light"?t:void 0,volume:zh,"box-corner":t=>t==="top"||t==="bottom"?t:void 0},Qi={playlists:{kind:"playlists",file:"playlists.json",readValue:Zi(ff,t=>t.id),combine:A4},stations:{kind:"stations",file:"stations.json",readValue:Zi(pf,t=>t.id)},videos:{kind:"videos",file:"videos.json",readValue:Zi(mf,t=>t.id)},plays:{kind:"plays",file:"history.json",readValue:Zi(Rp,gl),trim:T4},settings:{kind:"settings",file:"settings.json",readValue:(t,e)=>Object.hasOwn(fd,t)?fd[t](e):void 0}};function T4(t){if(t.size<=pi)return t;const e=[...t].sort(([,s],[,i])=>s.value.playedAt-i.value.playedAt).slice(-pi);return new Map(e)}function gl(t){return String(t.playedAt)}function tr(t,e){return new Map(t.map(s=>[e(s),s]))}function E4(t){const e=[...t.values()],s=e.find(r=>r.id===se)??Mi(),i=e.filter(r=>r!==s).sort((r,n)=>r.createdAt-n.createdAt||r.id.localeCompare(n.id));return[s,...i]}function R4(t){return[...t.values()].sort((e,s)=>(e.addedAt??0)-(s.addedAt??0)||e.id.localeCompare(s.id))}function P4(t){return[...t.values()].sort((e,s)=>e.addedAt-s.addedAt||e.id.localeCompare(s.id))}function M4(t){return[...t.values()].sort((e,s)=>e.playedAt-s.playedAt).slice(-pi)}function O4(t){return new Map(Object.entries(t))}function I4(t){return new Map([...t].map(([e,s])=>[e,s.value]))}function vf(){return{playlists:{},stations:{},videos:{},plays:{},settings:{}}}async function z4(t){const e=new Map;for(const s of vl){const i=await t.loadBase(s);i&&e.set(s,i)}return{bases:e,changes:await t.loadChangeTimes()}}function F4(t,e){const s=new Map(t.bases);return{loadBase:async i=>s.get(i),async saveBase(i,r){s.set(i,r),await e.saveBase(i,r)},loadChangeTimes:()=>e.loadChangeTimes(),saveChangeTimes:i=>e.saveChangeTimes(i)}}const md="changed",vd=t=>`base:${t}`;function gf(t){return{async loadBase(e){return D4(await(await t()).get("sync",vd(e)))},async saveBase(e,s){const i={accountId:s.accountId,...s.rev!==void 0?{rev:s.rev}:{},records:Object.fromEntries(s.records)};await(await t()).put("sync",i,vd(e))},async loadChangeTimes(){return B4(await(await t()).get("sync",md))},async saveChangeTimes(e){await(await t()).put("sync",e,md)}}}function D4(t){if(typeof t!="object"||t===null)return;const{accountId:e,rev:s,records:i}=t;if(typeof e!="string"||s!==void 0&&typeof s!="string"||typeof i!="object"||i===null)return;const r=new Map;for(const[n,o]of Object.entries(i)){const{value:a,changedAt:l}=typeof o=="object"&&o!==null?o:{};a!==void 0&&typeof l=="number"&&r.set(n,{value:a,changedAt:l})}return{accountId:e,...s!==void 0?{rev:s}:{},records:r}}function B4(t){const e=vf();if(typeof t!="object"||t===null)return e;for(const s of vl){const i=t[s];if(!(typeof i!="object"||i===null))for(const[r,n]of Object.entries(i))typeof n=="number"&&Number.isFinite(n)&&(e[s][r]=n)}return e}async function N4(){try{const t=await fn(),[e,s,i,r,n,o,a,l,d]=await Promise.all([m4(t),h4(t),C4(t),ky(t),s4(t),o4(t),Ih(t),J3(t),z4(gf(async()=>t))]);return{playlists:e,stations:s,videos:i,plays:r,...n?{resumePoint:n}:{},...o?{shuffle:o}:{},volume:a,boxCorner:l,sync:d}}catch(t){return J.warn("What this device keeps could not be read; starting without it",{reason:t instanceof Error?t.name:String(t)}),{playlists:[Mi()],stations:[],videos:[],plays:[],volume:Oh,boxCorner:"bottom",sync:{bases:new Map,changes:vf()}}}}class V4{constructor(e,s){this._times=e,this._save=s}note(e,s,i){let r=!1;for(const n of s)this._times[e][n]=i,r=!0;r&&this._save(this._times)}snapshot(e){return{...this._times[e]}}synced(e,s){let i=!1;for(const[r,n]of Object.entries(s))this._times[e][r]===n&&(delete this._times[e][r],i=!0);i&&this._save(this._times)}}function j4(t,e,s,i){const r=new Map;for(const n of new Set([...t.keys(),...e.keys(),...s.keys()])){const o=U4(t.get(n),e.get(n),s.get(n),i);o&&r.set(n,o)}return r}function U4(t,e,s,i){return vo(e,s)||vo(e,t)?s:vo(s,t)?e:e?s?!t&&i?i(e,s):e.changedAt>s.changedAt?e:s:e:s}function vo(t,e){return!t||!e?t===e:Sn(t.value,e.value)}function go(t,e){if(t.size!==e.size)return!1;for(const[s,i]of t){const r=e.get(s);if(!r||!Sn(i.value,r.value))return!1}return!0}function Sn(t,e){return gd(t)===gd(e)}function gd(t){return JSON.stringify(t,(e,s)=>{if(typeof s!="object"||s===null||Array.isArray(s))return s;const i={};for(const r of Object.keys(s).sort())i[r]=s[r];return i})}const da=1;class ua extends Error{constructor(){super(...arguments),this.name="SyncFileError"}}function H4(t){const e={};for(const s of[...t.keys()].sort())e[s]=t.get(s);return JSON.stringify({format:da,records:e})}function q4(t,e){let s;try{s=JSON.parse(t)}catch(o){throw new ua("The file isn’t JSON.",{cause:o})}const{format:i,records:r}=typeof s=="object"&&s!==null?s:{};if(i!==da)throw new ua(`The file is in format ${String(i)}, not ${da}.`);const n=new Map;if(typeof r!="object"||r===null)return n;for(const[o,a]of Object.entries(r)){if(typeof a!="object"||a===null)continue;const{value:l,changedAt:d}=a;if(typeof d!="number"||!Number.isFinite(d))continue;const h=e(o,l);h!==void 0&&n.set(o,{value:h,changedAt:d})}return n}const Y4=2e3,W4=3,wd=15e3,K4=5*6e4;class X4{constructor(e){this._abort=new AbortController,this._queue=Promise.resolve(),this._pending=new Map,this._merged=new Map,this._left=new Set,this._deps=e}get stopped(){return this._abort.signal.aborted}start(){this._watch()}stop(){this._abort.abort();for(const e of this._pending.values())e();this._pending.clear()}changed(e){this.stopped||(this._pending.get(e)?.(),this._pending.set(e,this._deps.schedule(Y4,()=>{this._pending.delete(e),this._push(e)})))}flush(){for(const[e,s]of[...this._pending])s(),this._pending.delete(e),this._push(e)}refresh(){this._enqueue(()=>this._refresh()).catch(e=>this._failed(e))}async idle(){let e;do e=this._queue,await e;while(e!==this._queue)}_push(e){this._enqueue(async()=>{if(this.stopped)return;const s=await this._base(e);await this._syncChanged(e,s?.rev,s),this._report()}).catch(s=>this._failed(s))}async _refresh(){if(this.stopped)return;const e=await this._deps.provider.listDataFolder();for(const s of vl){if(this.stopped)return;try{await this._syncChanged(s,e.revisions.get(Qi[s].file),await this._base(s)),this._left.delete(s)}catch(i){if(!(i instanceof ua||i instanceof Uo))throw i;J.warn(`Sync left ${Qi[s].file} for now`,{reason:i.message}),this._left.add(s)}}if(!this.stopped)return this._report(),e.cursor}async _syncChanged(e,s,i){if(i&&i.rev===s){const r=this._deps.changes.snapshot(e);if(go(this._localRecords(e,r,i),i.records)){this._deps.changes.synced(e,r);return}}await this._sync(e,s)}async _sync(e,s){const i=Qi[e];let r=s,n;for(let o=1;;o++){const a=await this._base(e),l=r===void 0?new Map:r===a?.rev?a.records:await this._read(e,r);if(this.stopped)return;const d=r===void 0?void 0:n??a?.records,h=this._deps.changes.snapshot(e),u=this._localRecords(e,h,a),v=[...u].filter(([y,b])=>!d?.has(y)&&l.has(y)&&!Sn(b.value,l.get(y)?.value)).map(([y])=>y);let f=j4(d??new Map,u,l,i.combine);i.trim&&(f=i.trim(f)),this._merged.set(e,f),go(f,u)||this._deps.adapters[e].apply(I4(f));let g=r;if(r===void 0?f.size>0:!go(f,l))try{g=await this._deps.provider.writeDataFile(i.file,H4(f),r)}catch(y){if(!(y instanceof Uo)||o===W4)throw y;n=new Map(l);for(const b of v)n.delete(b);r=(await this._deps.provider.listDataFolder()).revisions.get(i.file);continue}await this._deps.store.saveBase(e,{accountId:this._deps.accountId,...g!==void 0?{rev:g}:{},records:f}),this._deps.changes.synced(e,h);return}}_localRecords(e,s,i){const r=this._merged.get(e)??i?.records,n=new Map;for(const[o,a]of this._deps.adapters[e].values())n.set(o,{value:a,changedAt:s[o]??r?.get(o)?.changedAt??0});return n}async _read(e,s){return q4(await this._deps.provider.readDataFile(s),Qi[e].readValue)}async _base(e){const s=await this._deps.store.loadBase(e);return s?.accountId===this._deps.accountId?s:void 0}async _watch(){const e=this._abort.signal;let s=wd,i;for(;!this.stopped;)try{if(i??=await this._enqueue(()=>this._refresh()),i===void 0)return;const r=await this._deps.provider.waitForDataChange(i,e);r.changed&&(i=void 0),s=wd,r.backoffSeconds>0&&await this._deps.sleep(r.backoffSeconds*1e3,e)}catch(r){if(this._failed(r),this.stopped)return;i=void 0,await this._deps.sleep(s,e),s=Math.min(s*2,K4)}}_enqueue(e){const s=this._queue.then(e);return this._queue=s.catch(()=>{}),s}_report(){this.stopped||(this._left.size>0?this._deps.failed():this._deps.synced())}_failed(e){if(!this.stopped){if(he(e,"auth-revoked")||he(e,"missing-scope")){this.stop(),this._deps.lost(e.code);return}J.warn("Sync with Dropbox failed; it tries again later",{reason:e instanceof Error?e.message:String(e)}),this._deps.failed()}}}function G4(t,e){const s=rt.startListening.withTypes(),i=gf(fn),r=F4(t,i),n=new V4(t.changes,u=>void Ct("What changed since the last sync",()=>i.saveChangeTimes(u)));let o;const a=(u,v)=>{n.note(u,v,Date.now()),o?.changed(u)};er("playlists",u=>u.playlists.playlists,u=>u.id,bt(kp,Sp,Ap),a),er("stations",u=>u.radio.stations,u=>u.id,bt(Jh,Zh),a),er("videos",u=>u.videos.videos,u=>u.id,bt(sp,ip),a),er("plays",u=>u.recent.plays,gl,bt(Mp,Op),a),dm(()=>a("settings",["theme"]));const l={chosen:e};s({actionCreator:cp.pending,effect:u=>{l.chosen={volume:u.meta.arg,muted:!1},a("settings",["volume"])}}),s({actionCreator:dp.pending,effect:(u,v)=>{l.chosen={volume:l.chosen.volume,muted:!v.getState().player.muted},a("settings",["volume"])}}),s({actionCreator:fl,effect:()=>a("settings",["box-corner"])});const d=()=>{const{connection:u,saved:v}=w.getState();o||u.status!=="connected"||!u.account||!v.restored||(o=new X4({provider:ke("dropbox"),store:r,changes:n,adapters:J4(l),accountId:u.account.accountId,lost:f=>w.dispatch(qt(f)),synced:()=>w.dispatch(e3(Date.now())),failed:()=>w.dispatch(s3()),schedule:(f,g)=>{const y=setTimeout(g,f);return()=>clearTimeout(y)},sleep:(f,g)=>new Promise(y=>{const b=setTimeout(y,f);g.addEventListener("abort",()=>{clearTimeout(b),y()},{once:!0})})}),w.dispatch(Qy()),o.start())},h=()=>{o&&(o.stop(),o=void 0,w.dispatch(t3()))};s({predicate:(u,v,f)=>v.connection.status!==f.connection.status||v.saved.restored!==f.saved.restored,effect:(u,v)=>{v.getState().connection.status==="connected"?d():h()}}),d(),s({actionCreator:Zp,effect:()=>o?.refresh()}),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"?o?.refresh():o?.flush()})}function er(t,e,s,i,r){rt.startListening.withTypes()({predicate:(n,o,a)=>e(o)!==e(a)&&!i(n),effect:(n,o)=>{const a=new Map(e(o.getOriginalState()).map(u=>[s(u),u])),l=e(o.getState()),d=new Set(l.filter(u=>a.get(s(u))!==u).map(s)),h=new Set(l.map(s));for(const u of a.keys())h.has(u)||d.add(u);r(t,d)}})}function J4(t){return{playlists:{values:()=>tr(w.getState().playlists.playlists,e=>e.id),apply:e=>w.dispatch(Sp(E4(e)))},stations:{values:()=>tr(w.getState().radio.stations,e=>e.id),apply:e=>w.dispatch(Zh(R4(e)))},videos:{values:()=>tr(w.getState().videos.videos,e=>e.id),apply:e=>w.dispatch(ip(P4(e)))},plays:{values:()=>tr(w.getState().recent.plays,gl),apply:e=>w.dispatch(Op(M4(e)))},settings:{values:()=>O4(wf(t)),apply:e=>Z4(e,t)}}}function wf(t){return{theme:iu(),volume:t.chosen,"box-corner":w.getState().playerBox.corner}}function Z4(t,e){const s=wf(e),i=t.get("theme");i!==void 0&&i!==s.theme&&um(i);const r=t.get("volume");r!==void 0&&!Sn(r,s.volume)&&(e.chosen=r,et().setVolume(r.volume),et().setMuted(r.muted),Ct("The volume",o=>el(o,r)));const n=t.get("box-corner");n!==void 0&&n!==s["box-corner"]&&(w.dispatch(Yp(n)),Ct("The player box’s corner",o=>af(o,n)))}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function A(t,e,s){return t?e(t):s?.(t)}class I extends ds{createRenderRoot(){return this}}class x{constructor(e,s){this._host=e,this._selector=s,this.value=s(w.getState()),e.addController(this)}hostConnected(){this.value=this._selector(w.getState()),this._unsubscribe=w.subscribe(()=>{const e=this._selector(w.getState());e!==this.value&&(this.value=e,this._host.requestUpdate())})}hostDisconnected(){this._unsubscribe?.(),this._unsubscribe=void 0}}class ks{constructor(e,s){this._handleChange=i=>{this.matches=i.matches,this._host.requestUpdate()},this._host=e,this._list=matchMedia(s),this.matches=this._list.matches,e.addController(this)}hostConnected(){this.matches=this._list.matches,this._list.addEventListener("change",this._handleChange)}hostDisconnected(){this._list.removeEventListener("change",this._handleChange)}}const Ii="(max-width: 719px)",Q4="(orientation: landscape) and (max-height: 500px)";let yd=0,Mr,bd=!1;function tb(t){if(!Mr||t.target!==document.documentElement)return;const{clientX:e,clientY:s}=t;Mr.skipTransition(),t.stopPropagation();const i=document.elementFromPoint(e,s);i instanceof HTMLElement&&i!==document.documentElement&&i.click()}async function eb(t,e){if(typeof document.startViewTransition!="function"){await e();return}bd||(document.addEventListener("click",tb,!0),bd=!0);const s=document.documentElement,i=++yd;s.dataset.nav=t;const r=document.startViewTransition(e);Mr=r;try{await r.finished}finally{i===yd&&(delete s.dataset.nav,Mr=void 0)}}const sb=3;async function yf(t){for(let e=0;e<sb;e++){const s=[...t.querySelectorAll("*")].map(i=>i.updateComplete);await Promise.all(s)}}function ib(t){if(t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0)return;const e=t.currentTarget.getAttribute("href");e!==null&&(t.preventDefault(),ss(Nu(e)))}function ve(t,e){return c`
        <div class="ms-empty-state rl-column rl-align-center rl-justify-center rl-gap-s rl-text-center rl-height-fill">
            <p>${t}</p>
            ${e?c`<a class="ms-text-link" href=${Pt(sn(e.section))} @click=${ib}>${e.label}</a>`:C}
        </div>
    `}var rb=Object.defineProperty,nb=Object.getOwnPropertyDescriptor,wl=(t,e,s,i)=>{for(var r=i>1?void 0:i?nb(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&rb(e,s,r),r};let ob=0,Or=class extends I{constructor(){super(...arguments),this.heading="",this._owner=`page-title-${ob+=1}`}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this._show()}disconnectedCallback(){super.disconnectedCallback(),w.dispatch(o3(this._owner))}updated(){this._show()}_show(){w.dispatch(n3({owner:this._owner,text:this.heading,back:this.back}))}render(){return C}};wl([p({attribute:!1})],Or.prototype,"heading",2);wl([p({attribute:!1})],Or.prototype,"back",2);Or=wl([R("ms-page-title")],Or);function ab(t){return t!==void 0&&t!==C}function xt({title:t,keepTitle:e=!1,back:s,actions:i}){const r=e||ab(i);return c`
        ${e?C:c`<ms-page-title .heading=${t} .back=${s}></ms-page-title>`}
        ${A(r,()=>c`
            <header class="ms-page-header rl-column rl-padding-x-m rl-padding-y-s">
                <div class="ms-page-bar rl-row rl-nowrap rl-gap-s">
                    ${e?c`<h1 class="ms-page-title rl-text-xl rl-font-bold rl-text-truncate rl-width-fill">${t}</h1>`:c`<span class="rl-width-fill"></span>`}
                    ${i??C}
                </div>
            </header>
        `)}
    `}function _d(){w.getState().search.open||(hv(),w.dispatch(Xy()))}function Ir(){w.getState().search.open&&(Os()?history.back():w.dispatch(Xp()))}function lb(){w.getState().search.open&&!Os()&&w.dispatch(Xp())}const mi=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>`,cb=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="8 8 224 224" aria-hidden="true"><path d="M166 17.88A112 112 0 1 1 136 9.15V84.62A46 42 0 1 0 166 124Z"></path></svg>`,Ss=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"></path></svg>`,db=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"></path></svg>`,yl=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M11.75 18V6l-8.5 6 8.5 6zm.5-6l8.5 6V6l-8.5 6z"></path></svg>`,bl=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.25 18l8.5-6L3.25 6v12zm9-12v12l8.5-6L12.25 6z"></path></svg>`,bf=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"></path></svg>`,ub=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"></path></svg>`,hb=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"></path></svg>`,Ln=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>`,_l=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2"></circle><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"></path></svg>`,_f=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4"></rect><polygon points="10 9 15 12 10 15 10 9"></polygon></svg>`,xf=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`,pb=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polygon points="10 8 16 12 10 16 10 8"></polygon></svg>`,fb=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>`,$f=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>`,js=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>`,xl=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>`,ge=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,ie=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>`,mb=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>`,Ls=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`,vb=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>`,Cf=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,zi=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,gb=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>`;var wb=Object.defineProperty,yb=Object.getOwnPropertyDescriptor,An=(t,e,s,i)=>{for(var r=i>1?void 0:i?yb(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&wb(e,s,r),r};const xd=[{page:"library",label:"Library",icon:Ln},{page:"radio",label:"Radio",icon:_l},{page:"youtube",label:"YouTube",icon:_f},{page:"playlists",label:"Playlists",icon:js},{page:"player",label:"Player",icon:pb},{page:"add",label:"Add",icon:xl}],bb={"ms-tab":!0,"rl-column":!0,"rl-align-center":!0,"rl-gap-xs":!0};let vi=class extends I{constructor(){super(...arguments),this.libraryHref=Ne("library"),this.compact=!1,this._playback=new x(this,Bs)}_handleClick(t){if(t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0)return;const e=t.target.closest("a[href]");e&&(t.preventDefault(),ss(Nu(e.getAttribute("href")??Pt(Ne("library")))))}render(){return this.compact?c`
                <nav class="ms-tabbar rl-row rl-nowrap" aria-label="Main" @click=${this._handleClick}>
                    ${xd.map(t=>this._renderTab(t))}
                </nav>
            `:c`
                <nav class="ms-rail rl-column rl-align-center rl-gap-m rl-padding-y-m" aria-label="Main" @click=${this._handleClick}>
                    <a class="ms-rail-mark" href=${Pt(this.libraryHref)} aria-label=${ws}>${cb}</a>
                    ${xd.map(t=>this._renderTab(t))}
                </nav>
            `}_renderTab(t){const e=t.page===this.active,s=t.page==="player"&&this._playback.value==="playing";return c`
            <a
                class=${T({...bb,"rl-width-fill":this.compact,"ms-tab--selected":e})}
                href=${Pt(Ne(t.page,this.libraryHref))}
                aria-current=${q(e?"page":void 0)}
            >
                <span class="ms-tab-icon rl-padding-x-l rl-padding-y-xs rl-radius-2xl">
                    ${t.icon}
                    ${A(s,()=>c`<span class="ms-tab-live" role="img" aria-label="Playing"></span>`)}
                </span>
                <span class="ms-tab-label rl-text-s">${t.label}</span>
            </a>
        `}};An([p({attribute:!1})],vi.prototype,"active",2);An([p({attribute:"library-href"})],vi.prototype,"libraryHref",2);An([p({type:Boolean})],vi.prototype,"compact",2);vi=An([R("ms-tab-bar")],vi);var _b=Object.getOwnPropertyDescriptor,xb=(t,e,s,i)=>{for(var r=i>1?void 0:i?_b(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=o(r)||r);return r};const $b={"not-configured":"The Dropbox app key is missing from this build.","access-denied":"Dropbox access wasn’t granted. Connect again whenever you’re ready.","state-mismatch":"That Dropbox sign-in didn’t start in this tab, or it was already used. Connect again.","missing-code":"Dropbox sent the browser back without a sign-in code. Connect again.","token-exchange-failed":"Dropbox didn’t accept the sign-in. Connect again.","auth-revoked":`${ws} no longer has access to your Dropbox. Connect again.`,"missing-scope":"The Dropbox app is missing a permission. Enable files.metadata.read, files.content.read and files.content.write in the App Console, then connect again.","rate-limited":"Dropbox is busy right now. Try again in a minute.",network:"Couldn’t reach Dropbox. Check your connection and try again.",unexpected:"Something went wrong talking to Dropbox. Try again."};function kf(t){return $b[t]}let $d=class extends I{constructor(){super(...arguments),this._status=new x(this,Yt),this._error=new x(this,Sh)}_handleConnect(){w.dispatch(Rr())}render(){const t=this._status.value==="error"?this._error.value:void 0;return c`
            <div class="rl-column rl-gap-l">
                ${A(!1,()=>c`
                    <div class="ms-notice rl-column rl-gap-xs rl-padding-m rl-radius-m" role="status">
                        <strong>Dropbox app key missing</strong>
                        <span class="rl-text-m">
                            Set <code>VITE_DROPBOX_APP_KEY</code> in <code>apps/music/.env.local</code>, then restart <code>pnpm dev</code>.
                        </span>
                    </div>
                `)}

                ${A(t,e=>c`
                    <div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">
                        ${kf(e)}
                    </div>
                `)}

                <div class="rl-column rl-align-start">
                    <wa-button
                        variant="brand"
                        size="l"
                        ?disabled=${!1}
                        ?loading=${this._status.value==="connecting"}
                        @click=${this._handleConnect}
                    >Connect Dropbox</wa-button>
                </div>
            </div>
        `}};$d=xb([R("ms-connect-actions")],$d);function Sf({id:t,connected:e}){return c`
        <section class="ms-card rl-column rl-gap-m rl-padding-l rl-radius-m" aria-labelledby="${t}-title">
            <div class="rl-row rl-justify-between rl-gap-m">
                <strong id="${t}-title">Dropbox</strong>
                ${e?c`<span class="rl-row rl-gap-s rl-nowrap"><span class="ms-status-dot" aria-hidden="true"></span>Connected</span>`:C}
            </div>
            <dl class="ms-dropbox-jobs rl-column rl-gap-s">
                <div class="rl-column">
                    <dt class="rl-font-bold">Library</dt>
                    <dd class="rl-text-m ms-text-muted">Plays the MP3s you put in Apps › ${Fe}.</dd>
                </div>
                <div class="rl-column">
                    <dt class="rl-font-bold">Sync</dt>
                    <dd class="rl-text-m ms-text-muted">Keeps your playlists, stations, videos, history and settings the same on your devices.</dd>
                </div>
            </dl>
            <div class="rl-column rl-gap-xs">
                <p class="rl-text-m ms-text-muted">${ws} sees only its own folder, Apps › ${Fe}, and nothing else in your Dropbox.</p>
                <p class="rl-text-m ms-text-muted">No ${ws} account: your data stays on your devices and in your Dropbox. Radio and YouTube work without it.</p>
            </div>
            ${e??c`<ms-connect-actions></ms-connect-actions>`}
        </section>
    `}function Cb(t){const e=t.pathname.toLowerCase();return e.endsWith(".pls")||e.endsWith(".m3u")}function kb(t){return t.includes("#EXT-X-")}function Sb(t,e){for(const s of t.split(/\r?\n/)){const i=s.trim();if(!i||i.startsWith("#")||i.startsWith("["))continue;const r=/^File\d+\s*=\s*(.+)$/i.exec(i);if(!r&&/^[A-Za-z]+\d*\s*=/.test(i))continue;const n=Lb(r?r[1]:i,e);if(n)return n}}function Lb(t,e){let s;try{s=new URL(t.trim(),e)}catch(i){if(i instanceof TypeError)return;throw i}return s.protocol==="http:"||s.protocol==="https:"?s:void 0}async function Lf(t,e){const s=ci(t);if(!s)return{ok:!1,reason:"invalid-url"};let i=s,r=ia(s);if(Cb(s)){let n;try{n=await e.fetchText(s.href)}catch{return{ok:!1,reason:"playlist-unreadable"}}if(kb(n))r=!0;else{const o=Sb(n,s);if(!o)return{ok:!1,reason:"playlist-empty"};i=o,r=ia(o)}}if(e.secureContext&&i.protocol==="http:"){const n=new URL(i.href);return n.protocol="https:",await e.probe(n.href,r)?{ok:!0,streamUrl:n.href,isHls:r}:{ok:!1,reason:"insecure"}}return await e.probe(i.href,r)?{ok:!0,streamUrl:i.href,isHls:r}:{ok:!1,reason:"unplayable",stream:{streamUrl:i.href,isHls:r}}}const Af=12e3,Ab="application/vnd.apple.mpegurl";class Tb extends Error{constructor(e){super(`Fetching the playlist file failed with HTTP ${e}.`),this.status=e,this.name="PlaylistFetchError"}}function Tf(){return{fetchText:Eb,probe:Rb,secureContext:location.protocol==="https:"}}async function Eb(t){const e=await fetch(t);if(!e.ok)throw new Tb(e.status);return e.text()}async function Rb(t,e){if(e&&new Audio().canPlayType(Ab)==="")return Pb(t);const s=new Audio;s.muted=!0,s.preload="metadata";try{return await new Promise(i=>{const r=setTimeout(()=>i(!1),Af),n=o=>()=>{clearTimeout(r),i(o)};s.addEventListener("loadedmetadata",n(!0),{once:!0}),s.addEventListener("error",n(!1),{once:!0}),s.src=t})}finally{s.removeAttribute("src"),s.load()}}async function Pb(t){try{return(await fetch(t,{signal:AbortSignal.timeout(Af)})).ok}catch{return!1}}const Mb={"invalid-url":"That isn’t a web link. Paste the stream’s address, starting with http:// or https://.","playlist-unreadable":"Couldn’t open this playlist file: its server doesn’t let other sites read it. Open the link yourself and paste the stream address from inside it.","playlist-empty":"This playlist file doesn’t name a stream.",insecure:"This stream only works over plain http://, which browsers block on a secure page like this one, so it can’t be added. Look for an https:// address for the station.",unplayable:"Couldn’t play this stream here. It may be offline, in a format this browser can’t play, or not a stream at all."},Ob="Couldn’t connect to this station. It may be offline, or its stream may not play in this browser. Press play to try again.";function Ef(t){switch(t.status){case"error":return"Couldn’t connect to this station";case"loading":return t.stationReconnects>0?"Reconnecting…":"Connecting…";default:return"Live radio"}}function Rf(t){switch(t){case"checking":return"Checking that it plays here…";case"failed":return"Doesn’t play here";default:return}}var Ib=Object.defineProperty,zb=Object.getOwnPropertyDescriptor,Fi=(t,e,s,i)=>{for(var r=i>1?void 0:i?zb(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&Ib(e,s,r),r};let As=class extends I{constructor(){super(...arguments),this._checking=!1,this._checkCount=0}_handleUrlInput(){this._checkCount+=1,this._checking=!1,this._failure=void 0}async _handleSubmit(t){t.preventDefault();const e=this._urlInput?.value??"";if(!e.trim()||this._checking)return;const s=++this._checkCount;this._checking=!0,this._failure=void 0;const i=await Lf(e,Tf());s===this._checkCount&&(this._checking=!1,i.ok?this._add(i):this._failure={reason:i.reason,stream:i.stream})}_handleAddAnyway(){const t=this._failure?.stream;t&&this._add(t)}_handleDismiss(){this._failure=void 0}_add(t){const e=this._nameInput?.value?.trim()??"",s=ci(t.streamUrl),i=e||(s?Aw(s):t.streamUrl),r=w.dispatch(jw({name:i,streamUrl:t.streamUrl,isHls:t.isHls}));this._failure=void 0,this._urlInput&&(this._urlInput.value=""),this._nameInput&&(this._nameInput.value=""),this.isConnected&&pv()&&ss(Ro(),Ei(r.payload.id))}render(){return c`
            <form class="rl-column rl-gap-m" @submit=${this._handleSubmit} novalidate>
                <wa-input
                    class="ms-add-station-url"
                    label="Stream link"
                    type="url"
                    inputmode="url"
                    autocomplete="off"
                    spellcheck="false"
                    placeholder="https://…"
                    hint="The station’s stream address, or its .pls / .m3u playlist link."
                    @input=${this._handleUrlInput}
                ></wa-input>
                <wa-input
                    class="ms-add-station-name"
                    label="Name"
                    autocomplete="off"
                    placeholder="Optional"
                ></wa-input>
                ${this._failure?this._renderFailure(this._failure):C}
                <div class="rl-row rl-gap-m">
                    <wa-button type="submit" variant="brand" ?loading=${this._checking}>Add station</wa-button>
                    ${this._checking?c`<span class="rl-text-m ms-text-muted" role="status">Checking the stream…</span>`:C}
                </div>
            </form>
        `}_renderFailure(t){return c`
            <div class="ms-notice ms-notice--danger rl-column rl-gap-m rl-padding-m rl-radius-m" role="alert">
                <p>${Mb[t.reason]}</p>
                <div class="rl-row rl-gap-m">
                    ${t.stream?c`<wa-button size="s" @click=${this._handleAddAnyway}>Add anyway</wa-button>`:C}
                    <wa-button size="s" appearance="plain" @click=${this._handleDismiss}>Dismiss</wa-button>
                </div>
            </div>
        `}};Fi([D()],As.prototype,"_checking",2);Fi([D()],As.prototype,"_failure",2);Fi([B(".ms-add-station-url")],As.prototype,"_urlInput",2);Fi([B(".ms-add-station-name")],As.prototype,"_nameInput",2);As=Fi([R("ms-add-station")],As);const Fb="https://www.youtube.com/oembed",Db=8e3;function Pf(t,e){return Mf(il(t),e)}async function Bb(t,e){const s=await Mf(Mw(t),e);return!s.ok&&s.reason==="not-embeddable"?{ok:!1,reason:"not-found"}:s}async function Mf(t,e=(s,i)=>fetch(s,i)){const s=`${Fb}?format=json&url=${encodeURIComponent(t)}`;let i;try{i=await e(s,{signal:AbortSignal.timeout(Db)})}catch(a){if(a instanceof TypeError||a instanceof DOMException)return{ok:!1,reason:"unreachable"};throw a}if(i.status===401)return{ok:!1,reason:"not-embeddable"};if(i.status===404||i.status===403||i.status===400)return{ok:!1,reason:"not-found"};if(!i.ok)return{ok:!1,reason:"unreachable"};let r;try{r=await i.json()}catch(a){if(a instanceof SyntaxError)return{ok:!1,reason:"unreachable"};throw a}const{title:n,author_name:o}=r??{};return typeof n!="string"||n.trim()===""?{ok:!1,reason:"unreachable"}:{ok:!0,info:{title:n.trim(),channel:typeof o=="string"?o.trim():""}}}class Of extends Error{constructor(){super("YouTube’s player gave no videos for the playlist."),this.name="PlaylistReadError"}}const Nb=15e3,Vb=4e3,jb=5,Cd=100;async function Ub(t,e){const s=await e.loadApi(),i=await Hb(s,e.createFrame());try{for(let r=0;r<jb;r+=1){i.cuePlaylist({listType:"playlist",list:t,index:r});const n=await qb(i);if(n)return n}throw new Of}finally{i.destroy()}}function Hb(t,e){return new Promise((s,i)=>{const r=setTimeout(()=>i(new tl),Nb),n=new t.Player(e,{events:{onReady:()=>{clearTimeout(r),s(n)},onStateChange:()=>{},onError:()=>{}}})})}function qb(t){return new Promise(e=>{let s=0;const i=setInterval(()=>{s+=Cd;const n=t.getPlaylist();n&&n.length>0?r(n):s>=Vb&&r(void 0)},Cd);function r(n){clearInterval(i),e(n)}})}const Yb=new Set(["official","music","video","videoclip","clip","lyric","lyrics","audio","visualizer","visualiser","hd","hq","uhd","4k","8k","1080p","720p","remaster","remastered","mv","m/v","with","explicit","full","version"]),Wb=/\([^()]*\)|\[[^\[\]]*\]|【[^【】]*】/g,If=[" - "," – "," — "],zf=" | ";function kd(t){const e=t.toLowerCase().split(/[\s,/&+]+/).filter(Boolean);return e.length>0&&e.every(s=>Yb.has(s)||/^(?:19|20)\d{2}$/.test(s))}function Kb(t){let e=t.replace(Wb,s=>kd(s.slice(1,-1))?"":s);for(const s of[zf,...If]){const i=e.lastIndexOf(s);i>0&&kd(e.slice(i+s.length))&&(e=e.slice(0,i))}return e.replace(/\s+/g," ").trim()}function Sd(t){const e=t.replace(/\s+-\s+Topic$/i,"").replace(/(?<=\S)VEVO$/i,"").trim();return e===""?void 0:e}function Ld(t,e){for(const s of e){const i=t.indexOf(s);if(i<=0)continue;const r=t.slice(0,i).trim(),n=t.slice(i+s.length).trim();if(r&&n)return{left:r,right:n}}}function Ff(t,e){const s=Kb(t);if(s==="")return{title:t.trim(),artist:Sd(e)};const i=Ld(s,If)??Ld(s,[zf]);return i?{title:i.right,artist:i.left}:{title:s,artist:Sd(e)}}const Xb=/^[A-Za-z0-9_-]{11}$/,Df=/^[A-Za-z0-9_-]{2,64}$/,Gb="RD",Jb="RDCLAK5uy_",Zb=new Set(["youtube.com","www.youtube.com","m.youtube.com","music.youtube.com","youtube-nocookie.com","www.youtube-nocookie.com"]),Qb="youtu.be",t_=new Set(["shorts","embed","live","v"]);function e_(t){const e=i_(t.trim());if(!e)return{kind:"unknown"};const s=e.pathname.split("/").filter(Boolean);if(e.hostname===Qb)return wo(s[0],e);if(!Zb.has(e.hostname))return{kind:"unknown"};const[i,r]=s;return i==="watch"?e.searchParams.has("v")?wo(e.searchParams.get("v")??void 0,e):{kind:"unknown"}:i!==void 0&&t_.has(i)?wo(r,e):i==="playlist"?s_(e.searchParams.get("list")??void 0):i==="channel"||i==="c"||i==="user"||i?.startsWith("@")?{kind:"channel"}:{kind:"unknown"}}function Bf(t){return t.startsWith(Gb)}function Nf(t){return Bf(t)&&!t.startsWith(Jb)}function wo(t,e){if(t===void 0||!Xb.test(t))return{kind:"unknown"};const s=e.searchParams.get("list");return s!==null&&Nf(s)&&Df.test(s)?{kind:"playlist",listId:s}:{kind:"video",id:t}}function s_(t){return t!==void 0&&Df.test(t)?{kind:"playlist",listId:t}:{kind:"unknown"}}function i_(t){if(t)for(const e of[t,`https://${t}`])try{const s=new URL(e);if(s.protocol==="http:"||s.protocol==="https:")return s}catch(s){if(!(s instanceof TypeError))throw s}}const zr=50,r_=6,n_="YouTube playlist";async function o_(t,e,s){const i=await Bb(t,s.fetchFn);if(!i.ok&&i.reason==="unreachable")return{ok:!1,reason:"unreachable"};if(!i.ok&&!Bf(t))return{ok:!1,reason:"playlist-not-found"};const r=Nf(t);let n;try{n=await s.readIds(t)}catch(y){if(y instanceof Of)return{ok:!1,reason:"playlist-unreadable"};if(y instanceof Zo||y instanceof tl)return{ok:!1,reason:"unreachable"};throw y}const o=l_(n),a=o.slice(0,zr),l=new Map(e.map(y=>[y.id,y])),d=a.filter(({id:y})=>!l.has(y));let h=0;const u=new Map;await c_(d,r_,async({id:y})=>{u.set(y,await Pf(y,s.fetchFn)),h+=1,s.progress?.(h,d.length)});const v=[],f=[];for(const{id:y,place:b}of a){const _=l.get(y);if(_){v.push({kind:"saved",id:y,place:b,video:_});continue}const S=u.get(y);if(S.ok){const{title:$,channel:k}=S.info;v.push({kind:"new",id:y,place:b,videoTitle:$,channel:k,guess:Ff($,k)})}else{if(S.reason==="unreachable")return{ok:!1,reason:"unreachable"};f.push({id:y,place:b,reason:S.reason})}}if(v.length===0)return{ok:!1,reason:"nothing-to-add"};const g=i.ok?i.info.title:r?a_(v[0]):n_;return{ok:!0,playlist:{listId:t,title:g,mix:r,videos:v,leftOut:f,cut:o.length>zr}}}function a_(t){const e=t.kind==="saved"?t.video.artist:t.guess.artist;return e?`Mix – ${e}`:"YouTube Mix"}function l_(t){const e=new Set,s=[];return t.forEach((i,r)=>{e.has(i)||(e.add(i),s.push({id:i,place:r+1}))}),s}async function c_(t,e,s){let i=0;async function r(){for(;i<t.length;){const n=t[i];i+=1,await s(n)}}await Promise.all(Array.from({length:Math.min(e,t.length)},r))}async function d_(t,e,s){const i=e_(t);if(i.kind==="unknown")return{ok:!1,reason:"invalid-link"};if(i.kind==="channel")return{ok:!1,reason:"channel"};if(i.kind==="playlist"){const a=await o_(i.listId,e,s);return a.ok?{ok:!0,kind:"playlist",playlist:a.playlist}:a}if(e.some(a=>a.id===i.id))return{ok:!1,reason:"already-added"};const r=await Pf(i.id,s.fetchFn);if(!r.ok)return{ok:!1,reason:r.reason};const{title:n,channel:o}=r.info;return{ok:!0,kind:"video",video:{id:i.id,channel:o,videoTitle:n,guess:Ff(n,o)}}}const u_={"invalid-link":"That isn’t a YouTube video or playlist link. Paste the address of a video, like youtube.com/watch?v=… or youtu.be/…, or of a playlist, like youtube.com/playlist?list=….",channel:"That link is a channel. Open one of its videos or playlists and paste its link.","already-added":"This video is already in your list.","not-found":"YouTube has no video at that link. It may have been removed or made private.","not-embeddable":"The owner of this video doesn’t allow it to play outside YouTube, so it can’t be added.",unreachable:"Couldn’t reach YouTube to check the link. Check your connection and try again.","playlist-not-found":"YouTube has no playlist at that link. It may have been removed or made private.","playlist-unreadable":"YouTube didn’t give the videos of this playlist. Try again, or add its videos one at a time.","nothing-to-add":"None of the videos in this playlist can play outside YouTube, so there’s nothing to add."},h_={"not-embeddable":"can’t play outside YouTube","not-found":"was removed or made private"};var p_=Object.defineProperty,f_=Object.getOwnPropertyDescriptor,Us=(t,e,s,i)=>{for(var r=i>1?void 0:i?f_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&p_(e,s,r),r};let Je=class extends I{constructor(){super(...arguments),this.seed="",this.station=!1,this.video=!1,this._failed=!1}willUpdate(t){t.has("icon")&&(this._failed=!1)}_handleError(){this._failed=!0}render(){const t=this.video&&this.icon&&!this._failed?c`<img class="ms-cover-img" src=${this.icon} alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" @error=${this._handleError}>`:void 0;return c`
            <span class="ms-cover-tile rl-frame" style=${Y({"--cover-hue":String(Lw(this.seed))})} aria-hidden="true">
                ${t??(this.station?_l:this.video?_f:mi)}
            </span>
        `}};Us([p()],Je.prototype,"seed",2);Us([p({type:Boolean})],Je.prototype,"station",2);Us([p({type:Boolean})],Je.prototype,"video",2);Us([p()],Je.prototype,"icon",2);Us([D()],Je.prototype,"_failed",2);Je=Us([R("ms-cover-tile")],Je);function m_({name:t,videos:e}){return s=>{if(t.trim()){for(const i of e)s(rp(i));return s(hl({name:t,refs:e.map(i=>Ri(i.id))}))}}}var v_=Object.defineProperty,g_=Object.getOwnPropertyDescriptor,$l=(t,e,s,i)=>{for(var r=i>1?void 0:i?g_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&v_(e,s,r),r};let Fr=class extends I{constructor(){super(...arguments),this._name="",this._edits=new Map}willUpdate(){this.hasUpdated||!this.playlist||(this._name=vy(this.playlist.title))}_handleName(t){this._name=t.target.value??""}_handleEdit(t){const e=t.target,{videoId:s,field:i}=e.dataset;s===void 0||i!=="title"&&i!=="artist"||this._edits.set(s,{...this._edits.get(s),[i]:e.value??""})}_handleAdd(t){t.preventDefault();const{playlist:e}=this;if(!e)return;const s=e.videos.map(r=>this._confirmed(r)),i=w.dispatch(m_({name:this._name,videos:s}));i!==void 0&&(this.dispatchEvent(new CustomEvent("ms-playlist-added",{bubbles:!0})),ss(ue(),i))}_handleBack(){this.dispatchEvent(new CustomEvent("ms-playlist-back",{bubbles:!0}))}_confirmed(t){if(t.kind==="saved"){const{id:r,title:n,artist:o,channel:a}=t.video;return{id:r,title:n,artist:o,channel:a}}const e=this._edits.get(t.id)??{},s=(e.title??t.guess.title).trim()||t.videoTitle,i=(e.artist??t.guess.artist??"").trim();return{id:t.id,title:s,artist:i||void 0,channel:t.channel}}render(){const{playlist:t}=this;if(!t)return C;const e=t.videos.length,s=t.videos.some(i=>i.kind==="saved");return c`
            <form class="rl-column rl-gap-l" @submit=${this._handleAdd} novalidate>
                <wa-input
                    label="Playlist name"
                    autocomplete="off"
                    maxlength=${fe}
                    .value=${this._name}
                    @input=${this._handleName}
                ></wa-input>
                <p class="rl-text-m ms-text-muted">
                    ${e.toLocaleString()} ${e===1?"video":"videos"} to add. Each title and artist is made from the
                    video’s name and channel: correct them now, since they can’t be changed once added.
                    ${A(s,()=>"A video already in your list keeps what it has.")}
                </p>
                ${A(t.mix,()=>c`
                    <p class="ms-notice rl-padding-m rl-radius-m rl-text-m">
                        This is a YouTube Mix. YouTube makes a Mix for each viewer, so its videos may differ from those you see on YouTube.
                    </p>
                `)}
                ${A(t.cut,()=>c`
                    <p class="ms-notice rl-padding-m rl-radius-m rl-text-m">This playlist has more than ${zr} videos. Only its first ${zr} come in.</p>
                `)}
                ${A(t.leftOut.length>0,()=>this._renderLeftOut(t.leftOut))}
                <ol class="ms-plain-list rl-column rl-gap-xl">
                    ${t.videos.map(i=>this._renderVideo(i))}
                </ol>
                <div class="rl-row rl-gap-m">
                    <wa-button type="submit" variant="brand" ?disabled=${!this._name.trim()}>Add playlist</wa-button>
                    <wa-button appearance="plain" @click=${this._handleBack}>Back</wa-button>
                </div>
            </form>
        `}_renderLeftOut(t){return c`
            <div class="ms-notice rl-column rl-gap-s rl-padding-m rl-radius-m rl-text-m">
                <p>${t.length===1?"One video is left out:":`${t.length} videos are left out:`}</p>
                <ul class="ms-plain-list rl-column rl-gap-s">
                    ${t.map(e=>c`
                        <li>
                            No. ${e.place} in the playlist ${h_[e.reason]} ·
                            <a class="ms-text-link" href=${il(e.id)} target="_blank" rel="noopener noreferrer">Open on YouTube</a>
                        </li>
                    `)}
                </ul>
            </div>
        `}_renderVideo(t){const e=t.kind==="saved"?t.video.title:t.videoTitle;return c`
            <li class="rl-column rl-gap-m">
                <div class="rl-row rl-nowrap rl-gap-m ms-add-video-found">
                    <ms-cover-tile class="ms-add-video-cover" video .seed=${e} .icon=${rl(t.id)}></ms-cover-tile>
                    ${t.kind==="saved"?c`
                            <div class="rl-column rl-width-fill rl-gap-xs">
                                <p class="rl-font-bold">${t.video.title}</p>
                                <p class="rl-text-m ms-text-muted">${t.video.artist??"Unknown"} · already in your list</p>
                            </div>
                        `:c`
                            <div class="rl-column rl-width-fill rl-gap-xs">
                                <p class="rl-font-bold">${t.videoTitle}</p>
                                <p class="rl-text-m ms-text-muted">${t.channel}</p>
                            </div>
                        `}
                </div>
                ${A(t.kind==="new"?t:void 0,s=>c`
                    <div class="rl-grid rl-grid-fit-l rl-gap-m">
                        <wa-input label="Title" autocomplete="off" data-video-id=${s.id} data-field="title" .value=${s.guess.title} @input=${this._handleEdit}></wa-input>
                        <wa-input label="Artist" autocomplete="off" placeholder="Optional" data-video-id=${s.id} data-field="artist" .value=${s.guess.artist??""} @input=${this._handleEdit}></wa-input>
                    </div>
                `)}
            </li>
        `}};$l([p({attribute:!1})],Fr.prototype,"playlist",2);$l([D()],Fr.prototype,"_name",2);Fr=$l([R("ms-playlist-review")],Fr);var w_=Object.defineProperty,y_=Object.getOwnPropertyDescriptor,Wt=(t,e,s,i)=>{for(var r=i>1?void 0:i?y_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&w_(e,s,r),r};let Ft=class extends I{constructor(){super(...arguments),this._reading=!1,this._checkCount=0}_handleUrlInput(){this._checkCount+=1,this._step=void 0,this._failure=void 0}async _handleSubmit(t){t.preventDefault();const e=this._urlInput?.value??"";if(!e.trim()||this._step||this._reading)return;const s=++this._checkCount;this._step={kind:"checking"},this._failure=void 0;const i=await d_(e,Jw(w.getState()),{readIds:n=>this._readPlaylist(n,s),progress:(n,o)=>{s===this._checkCount&&(this._step={kind:"checking-videos",checked:n,total:o})}});if(s!==this._checkCount)return;if(this._step=void 0,!i.ok){this._failure=i.reason;return}if(i.kind==="playlist"){this._playlist=i.playlist;return}const{video:r}=i;this._found={id:r.id,videoTitle:r.videoTitle,channel:r.channel,title:r.guess.title,artist:r.guess.artist??""}}async _readPlaylist(t,e){if(e!==this._checkCount)return[];this._step={kind:"reading"},this._reading=!0;try{return await this.updateComplete,await Ub(t,{loadApi:Mh,createFrame:()=>this._createReaderFrame()})}finally{this._reading=!1}}_createReaderFrame(){const t=Ph(document,"");return t.title="YouTube player reading the playlist",this._readerSlot?.replaceChildren(t),t}_handleSave(t){t.preventDefault();const e=this._found;if(!e)return;const s=(this._titleInput?.value??e.title).trim()||e.videoTitle,i=(this._artistInput?.value??e.artist).trim();w.dispatch(rp({id:e.id,title:s,artist:i||void 0,channel:e.channel})),this._found=void 0,this._urlInput&&(this._urlInput.value=""),ss(hs(wn(i)),Ri(e.id))}_handleBack(){this._found=void 0,this._playlist=void 0}_handlePlaylistAdded(){this._playlist=void 0}render(){return this._playlist?c`
                <ms-playlist-review
                    .playlist=${this._playlist}
                    @ms-playlist-added=${this._handlePlaylistAdded}
                    @ms-playlist-back=${this._handleBack}
                ></ms-playlist-review>
            `:this._found?this._renderReview(this._found):this._renderLink()}_renderLink(){return c`
            <form class="rl-column rl-gap-m" @submit=${this._handleSubmit} novalidate>
                <wa-input
                    class="ms-add-video-url"
                    label="YouTube link"
                    type="url"
                    inputmode="url"
                    autocomplete="off"
                    spellcheck="false"
                    placeholder="https://youtu.be/…"
                    hint="The address of a video or a playlist. Share it from YouTube, or copy it from the address bar."
                    @input=${this._handleUrlInput}
                ></wa-input>
                ${A(this._failure,t=>c`
                    <div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${u_[t]}</div>
                `)}
                <div class="rl-row rl-gap-m">
                    <wa-button type="submit" variant="brand" ?loading=${this._step!==void 0||this._reading}>Find</wa-button>
                    ${A(this._step,t=>c`<span class="rl-text-m ms-text-muted" role="status">${b_(t)}</span>`)}
                </div>
                ${A(this._reading,()=>c`<div class="ms-add-video-reader"></div>`)}
                <p class="rl-text-s ms-text-muted">
                    Videos play through YouTube. Adding one means you agree to the
                    <a class="ms-text-link" href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer">YouTube Terms of Service</a>
                    and ${ws}’s <a class="ms-text-link" href="/terms/" target="_blank" rel="noopener">Terms of Use</a>
                    and <a class="ms-text-link" href="/privacy/" target="_blank" rel="noopener">Privacy Policy</a>.
                </p>
            </form>
        `}_renderReview(t){return c`
            <form class="rl-column rl-gap-m" @submit=${this._handleSave} novalidate>
                <div class="rl-row rl-nowrap rl-gap-m ms-add-video-found">
                    <ms-cover-tile class="ms-add-video-cover" video .seed=${t.videoTitle} .icon=${rl(t.id)}></ms-cover-tile>
                    <div class="rl-column rl-width-fill rl-gap-xs">
                        <p class="rl-font-bold">${t.videoTitle}</p>
                        <p class="rl-text-m ms-text-muted">${t.channel}</p>
                    </div>
                </div>
                <wa-input class="ms-add-video-title" label="Title" autocomplete="off" .value=${t.title}></wa-input>
                <wa-input class="ms-add-video-artist" label="Artist" autocomplete="off" placeholder="Optional" .value=${t.artist}></wa-input>
                <p class="rl-text-m ms-text-muted">Made from the video’s name and channel. Correct it if it’s wrong.</p>
                <div class="rl-row rl-gap-m">
                    <wa-button type="submit" variant="brand">Add video</wa-button>
                    <wa-button appearance="plain" @click=${this._handleBack}>Back</wa-button>
                </div>
            </form>
        `}};Wt([D()],Ft.prototype,"_step",2);Wt([D()],Ft.prototype,"_failure",2);Wt([D()],Ft.prototype,"_found",2);Wt([D()],Ft.prototype,"_playlist",2);Wt([D()],Ft.prototype,"_reading",2);Wt([B(".ms-add-video-url")],Ft.prototype,"_urlInput",2);Wt([B(".ms-add-video-title")],Ft.prototype,"_titleInput",2);Wt([B(".ms-add-video-artist")],Ft.prototype,"_artistInput",2);Wt([B(".ms-add-video-reader")],Ft.prototype,"_readerSlot",2);Ft=Wt([R("ms-add-video")],Ft);function b_(t){switch(t.kind){case"checking":return"Checking with YouTube…";case"reading":return"Reading the playlist…";case"checking-videos":return`Checking its videos with YouTube: ${t.checked} of ${t.total}…`}}var __=Object.defineProperty,x_=Object.getOwnPropertyDescriptor,Tn=(t,e,s,i)=>{for(var r=i>1?void 0:i?x_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&__(e,s,r),r};const $_="https://www.youtube.com/",Ad=new WeakSet;let gi=class extends I{constructor(){super(...arguments),this.view={view:"home"},this._playlistName="",this._connection=new x(this,Yt),this._account=new x(this,kh)}updated(t){const{view:e}=this;!t.has("view")||e.section===void 0||Ad.has(e)||(Ad.add(e),this._scrollTo(e,e.section))}async _scrollTo(t,e){await yf(this);const s=this._body,i=this.querySelector(`#ms-add-${e}`);if(this.view!==t||!s||!i)return;const r=parseFloat(getComputedStyle(s).paddingTop)||0;s.scrollTop+=i.getBoundingClientRect().top-s.getBoundingClientRect().top-r}_handleFindStations(){history.replaceState(history.state,"",Pt(sn("radio"))),U(Be({view:"find"}),{dive:!0})}_handleSettings(t){t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0||(t.preventDefault(),U(Po(),{dive:!0}))}_handlePlaylistName(t){this._playlistName=t.target.value??""}_handleCreatePlaylist(t){t.preventDefault();const e=w.dispatch(hl({name:this._playlistName}));e!==void 0&&(this._playlistName="",ss(ue(),e))}render(){return c`
            <div class="ms-add rl-column">
                ${xt({title:"Add"})}
                <div class="ms-add-body rl-height-fill rl-scroll rl-padding-x-m rl-padding-y-xl">
                    <div class="rl-column rl-gap-xl rl-width-m rl-center-self">
                        ${this._renderSection("library","Library",this._renderLibrary())}
                        ${this._renderSection("radio","Radio",this._renderRadio())}
                        ${this._renderSection("youtube","YouTube",this._renderYoutube())}
                        ${this._renderSection("playlist","Playlist",this._renderPlaylist())}
                    </div>
                </div>
            </div>
        `}_renderSection(t,e,s){return c`
            <section id="ms-add-${t}" class="rl-column rl-gap-m" aria-labelledby="ms-add-${t}-title">
                <h2 id="ms-add-${t}-title" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted">${e}</h2>
                ${s}
            </section>
        `}_renderLibrary(){const t=this._account.value,e=this._connection.value==="connected"&&t!==void 0;return Sf({id:"ms-add-dropbox",connected:e?c`
                    <p class="rl-text-m">
                        Connected as <strong>${t.displayName}</strong> ·
                        <a class="ms-text-link" href=${Pt(Po())} @click=${this._handleSettings}>Manage it in Settings</a>
                    </p>
                `:void 0})}_renderRadio(){return c`
            <div class="ms-card rl-column rl-gap-m rl-padding-l rl-radius-m">
                <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" @click=${this._handleFindStations}>
                    <span class="ms-menu-icon">${Ls}</span>
                    <span class="rl-width-fill">Find stations online</span>
                    <span class="ms-menu-icon">${ie}</span>
                </button>
                <h3 class="rl-text-m rl-font-bold">Or add one by its link</h3>
                <ms-add-station></ms-add-station>
            </div>
        `}_renderYoutube(){return c`
            <div class="ms-card rl-column rl-gap-m rl-padding-l rl-radius-m">
                <a class="ms-menu-item rl-row rl-nowrap rl-gap-m" href=${$_} target="_blank" rel="noopener noreferrer">
                    <span class="ms-menu-icon">${Ls}</span>
                    <span class="rl-width-fill">Search on YouTube</span>
                    <span class="ms-menu-icon" role="img" aria-label="Opens in a new tab">${xf}</span>
                </a>
                <h3 class="rl-text-m rl-font-bold">Add a video or a playlist by its link</h3>
                <ms-add-video></ms-add-video>
            </div>
        `}_renderPlaylist(){const t=this._playlistName.trim();return c`
            <form class="ms-card rl-column rl-gap-m rl-padding-l rl-radius-m" @submit=${this._handleCreatePlaylist}>
                <wa-input
                    label="Name"
                    autocomplete="off"
                    maxlength=${fe}
                    .value=${this._playlistName}
                    @input=${this._handlePlaylistName}
                ></wa-input>
                <div>
                    <wa-button type="submit" variant="brand" ?disabled=${!t}>New playlist</wa-button>
                </div>
            </form>
        `}};Tn([p({attribute:!1})],gi.prototype,"view",2);Tn([D()],gi.prototype,"_playlistName",2);Tn([B(".ms-add-body")],gi.prototype,"_body",2);gi=Tn([R("ms-add-page")],gi);var C_=Object.getOwnPropertyDescriptor,k_=(t,e,s,i)=>{for(var r=i>1?void 0:i?C_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=o(r)||r);return r};let Td=class extends I{constructor(){super(...arguments),this._started=!1}connectedCallback(){super.connectedCallback(),!this._started&&(this._started=!0,this._complete())}async _complete(){const t=new URL(Fu,window.location.origin);t.search=Bu().toString(),await w.dispatch(je(t.href)),U(Ke([]),{replace:!0})}render(){return c`
            <div class="rl-column rl-align-center rl-gap-m rl-padding-y-2xl" role="status">
                <wa-spinner class="ms-page-spinner"></wa-spinner>
                <span class="ms-text-muted">Finishing the Dropbox connection…</span>
            </div>
        `}};Td=k_([R("ms-auth-callback")],Td);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ed=(t,e,s)=>{const i=new Map;for(let r=e;r<=s;r++)i.set(t[r],r);return i},St=ki(class extends Si{constructor(t){if(super(t),t.type!==Gt.CHILD)throw Error("repeat() can only be used in text expressions")}dt(t,e,s){let i;s===void 0?s=e:e!==void 0&&(i=e);const r=[],n=[];let o=0;for(const a of t)r[o]=i?i(a,o):o,n[o]=s(a,o),o++;return{values:n,keys:r}}render(t,e,s){return this.dt(t,e,s).values}update(t,[e,s,i]){const r=O2(t),{values:n,keys:o}=this.dt(e,s,i);if(!Array.isArray(r))return this.ut=o,n;const a=this.ut??=[],l=[];let d,h,u=0,v=r.length-1,f=0,g=n.length-1;for(;u<=v&&f<=g;)if(r[u]===null)u++;else if(r[v]===null)v--;else if(a[u]===o[f])l[f]=Re(r[u],n[f]),u++,f++;else if(a[v]===o[g])l[g]=Re(r[v],n[g]),v--,g--;else if(a[u]===o[g])l[g]=Re(r[u],n[g]),Ks(t,l[g+1],r[u]),u++,g--;else if(a[v]===o[f])l[f]=Re(r[v],n[f]),Ks(t,r[u],r[v]),v--,f++;else if(d===void 0&&(d=Ed(o,f,g),h=Ed(a,u,v)),d.has(a[u]))if(d.has(a[v])){const y=h.get(o[f]),b=y!==void 0?r[y]:null;if(b===null){const _=Ks(t,r[u]);Re(_,n[f]),l[f]=_}else l[f]=Re(b,n[f]),Ks(t,r[u],b),r[y]=null;f++}else Nn(r[v]),v--;else Nn(r[u]),u++;for(;f<=g;){const y=Ks(t,l[g+1]);Re(y,n[f]),l[f++]=y}for(;u<=v;){const y=r[u++];y!==null&&Nn(y)}return this.ut=o,Oa(t,l),pt}});function Cl(t,e=!1){return c`<wa-button size="s" ?disabled=${e} @click=${t}><span slot="start">${bf}</span>Shuffle</wa-button>`}const Rd=8,S_=1e3;function L_({count:t,rowHeight:e,scrollTop:s,viewportHeight:i}){const r=i||S_,n=Math.min(s,Math.max(0,t*e-r));return{first:Math.max(0,Math.floor(n/e)-Rd),end:Math.min(t,Math.ceil((n+r)/e)+Rd)}}class kl{constructor(e,s){this.scrollTop=0,this.height=0,this._host=e,this._shape=s,e.addController(this)}hostDisconnected(){this._observer?.disconnect(),this._observer=void 0}get range(){return this._rangeAt(this.scrollTop)}attach(e){this._observer&&this._scroller===e||(this._observer?.disconnect(),this._scroller=e,this._observer=new ResizeObserver(()=>this._measure()),this._observer.observe(e),this.height=e.clientHeight)}handleScroll(){const e=this.range;this.scrollTop=this._scroller?.scrollTop??0;const s=this.range;(e.first!==s.first||e.end!==s.end)&&this._host.requestUpdate()}_rangeAt(e){return L_({...this._shape(),scrollTop:e,viewportHeight:this.height})}_measure(){const e=this._scroller?.clientHeight??0;e!==this.height&&(this.height=e,this._host.requestUpdate())}}function Ue(t){if(t===void 0||!Number.isFinite(t)||t<0)return"–";const e=Math.floor(t),s=Math.floor(e/3600),i=Math.floor(e%3600/60),r=String(e%60).padStart(2,"0");return s>0?`${s}:${String(i).padStart(2,"0")}:${r}`:`${i}:${r}`}const A_="ms.library.scroll",T_=200;class Vf{constructor(e,s=A_){this._storage=e,this._storageKey=s}get(e){return this._load().get(e)}set(e,s){const i=this._load();i.delete(e);const r=Math.round(s*100)/100;for(r>0&&i.set(e,r);i.size>T_;)i.delete(i.keys().next().value);this._save(i)}_load(){if(this._positions)return this._positions;this._positions=new Map;try{const e=JSON.parse(this._storage.getItem(this._storageKey)??"{}");if(e&&typeof e=="object")for(const[s,i]of Object.entries(e))typeof i=="number"&&Number.isFinite(i)&&i>0&&this._positions.set(s,i)}catch(e){if(!(e instanceof SyntaxError)&&!(e instanceof DOMException))throw e;J.warn("Couldn’t read the remembered scroll positions",{error:e})}return this._positions}_save(e){try{this._storage.setItem(this._storageKey,JSON.stringify(Object.fromEntries(e)))}catch(s){if(!(s instanceof DOMException))throw s;J.warn("Couldn’t save the remembered scroll positions",{error:s})}}}function Sl(t,e={}){const{currentTrackId:s,status:i}=w.getState().player;t===s&&i!=="error"||w.dispatch(It({trackId:t,context:e.context??null,from:e.from})),e.stay||U("/player")}const yo=new Map,jf=H("radio/keepStation",async(t,{getState:e,dispatch:s})=>{const i=K(t);if(i?.kind!=="station")return!1;const{id:r}=i;if(yn(e(),r))return!0;const n=e().radio.found[r];if(!n)return!1;if(e().radio.played.includes(r))return s(Kc({...n,addedAt:Date.now()})),!0;const o=yo.get(r);if(o)return o;const a=(async()=>{s(qw(r));try{const l=await Lf(n.streams[0],Tf());return l.ok?(s(Kc({...n,streams:[l.streamUrl,...n.streams.slice(1)],isHls:l.isHls,addedAt:Date.now()})),!0):(s(Qh(r)),!1)}finally{s(Yw(r)),yo.delete(r)}})();return yo.set(r,a),a}),Uf=H("favorites/toggle",async(t,{getState:e,dispatch:s})=>{const i=K(t);if(i?.kind!=="station"){s(Tp({playlistId:se,ref:t}));return}const r=yn(e(),i.id)?.favorite!==!0;r&&!await s(jf(t)).unwrap()||s(Uw({id:i.id,favorite:r}))}),Hf=N([Ep,Yh],(t,e)=>new Set([...t.entries.map(s=>s.ref),...e]));var E_=Object.defineProperty,R_=Object.getOwnPropertyDescriptor,Di=(t,e,s,i)=>{for(var r=i>1?void 0:i?R_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&E_(e,s,r),r};let Ts=class extends I{constructor(){super(...arguments),this.ref="",this.label="",this.show="both",this._favorites=new x(this,Hf)}_handleHeart(){w.dispatch(Uf(this.ref))}_handleMenu(){w.dispatch(Nt({kind:"item-menu",ref:this.ref,playlistId:this.playlistId}))}render(){const t=this._favorites.value.has(this.ref);return c`
            <span class="ms-item-actions rl-row rl-nowrap rl-gap-xs">
                ${A(this.show!=="more",()=>c`
                    <button
                        class=${T({"ms-icon-btn":!0,"ms-row-heart":!0,"ms-row-heart--on":t})}
                        aria-pressed=${t?"true":"false"}
                        aria-label=${t?`Remove ${this.label} from favorites`:`Add ${this.label} to favorites`}
                        @click=${this._handleHeart}
                    >${t?zi:Cf}</button>
                `)}
                ${A(this.show!=="heart",()=>c`
                    <button class="ms-icon-btn ms-row-more" aria-label="More actions for ${this.label}" @click=${this._handleMenu}>${$f}</button>
                `)}
            </span>
        `}};Di([p()],Ts.prototype,"ref",2);Di([p({attribute:"playlist-id"})],Ts.prototype,"playlistId",2);Di([p()],Ts.prototype,"label",2);Di([p()],Ts.prototype,"show",2);Ts=Di([R("ms-item-actions")],Ts);var P_=Object.defineProperty,M_=Object.getOwnPropertyDescriptor,At=(t,e,s,i)=>{for(var r=i>1?void 0:i?M_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&P_(e,s,r),r};const bo={"ms-row":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-m":!0},Pd=new Vf(sessionStorage),_o={regular:44,compact:56};function O_(t){switch(t.kind){case"folder":return`folder:${t.folder.key}`;case"track":return`track:${t.track.id}`;case"heading":return`heading:${t.key}`}}function I_(t){return t.trackNo===void 0?"":String(t.trackNo).padStart(2,"0")}function z_(t,e){return e?String(t):`${t.toLocaleString()} ${t===1?"track":"tracks"}`}let vt=class extends I{constructor(){super(...arguments),this.rows=[],this.compact=!1,this.narrow=!1,this.viewKey="",this.remember=!1,this.stay=!1,this.levelsUp=0,this.loading=!1,this._currentId=new x(this,dl),this._status=new x(this,Bs),this._viewport=new kl(this,()=>({count:this.rows.length,rowHeight:this._rowHeight})),this._shownRowHeight=_o.regular,this._handScrolled=!1}disconnectedCallback(){super.disconnectedCallback(),this._saveScroll()}willUpdate(t){(t.has("viewKey")||t.has("remember")||t.has("open"))&&(this._handScrolled=!1),t.has("viewKey")||t.has("remember")?(this._saveScroll(),this._shown={key:this.viewKey,remember:this.remember},this._viewport.scrollTop=this.remember?Math.round((Pd.get(this.viewKey)??0)*this._rowHeight):0):t.has("compact")&&(this._viewport.scrollTop=this._top/this._shownRowHeight*this._rowHeight)}updated(t){this._shownRowHeight=this._rowHeight;const e=this._scroller;e&&(this._viewport.attach(e),t.has("viewKey")||t.has("remember")||t.has("compact")?this._scrollTo(e,this._viewport.scrollTop):this._pendingTop!==void 0&&(t.has("rows")||t.has("loading"))&&this._scrollTo(e,this._pendingTop),this.reveal!==void 0&&(t.has("reveal")||t.has("viewKey"))&&this._revealRow(e,this.rows.findIndex(s=>s.kind==="track"&&s.track.id===this.reveal)),this._revealOpen(e))}_revealOpen(t){if(this.open===void 0){this._openShown=void 0;return}const e=`${this.viewKey}
${this.open}`;if(e===this._openShown&&!(this.loading&&!this._handScrolled))return;const s=this.rows.findIndex(i=>i.kind==="folder"&&i.folder.key===this.open);s!==-1&&(this._openShown=e,this._revealRow(t,s))}_scrollTo(t,e){t.scrollTop=e;const s=e>0&&(this.loading||this.rows.length===0&&t.scrollTop<e-1);this._pendingTop=s?e:void 0,this._viewport.handleScroll()}_revealRow(t,e){if(e===-1)return;const s=this._rowHeight,i=e*s,r=t.clientHeight;i>=t.scrollTop&&i+s<=t.scrollTop+r||(this._pendingTop=void 0,t.scrollTop=Math.max(0,i-(r-s)/2),this._viewport.handleScroll())}_saveScroll(){this._shown?.remember&&Pd.set(this._shown.key,this._top/this._shownRowHeight)}get _top(){return this._pendingTop??this._viewport.scrollTop}get _rowHeight(){return this.compact?_o.compact:_o.regular}_handleScroll(){this._scroller&&Math.abs(this._scroller.scrollTop-this._viewport.scrollTop)>1&&(this._handScrolled=!0,this._pendingTop=void 0),this._viewport.handleScroll()}_handleClick(t){const e=t.target;if(t.defaultPrevented||e.closest("ms-item-actions"))return;const s=e.closest(".ms-row");if(s)if(s.dataset.href){if(t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0)return;t.preventDefault(),Na(s.dataset.href,this.levelsUp)}else s.dataset.track&&Sl(s.dataset.track,this.stay?{stay:!0}:{from:"folder"})}_renderRow(t,e,s,i){switch(t.kind){case"folder":return this._renderFolder(t.folder,e);case"track":return this._renderTrack(t.track,e,t.track.id===s,i);case"heading":return this._renderHeading(t,e)}}_renderHeading(t,e){return c`
            <div class=${T({...bo,"ms-row--heading":!0})} role="listitem" aria-posinset=${e} aria-setsize=${this.rows.length}>
                <span class="ms-row-heading rl-text-truncate">${t.title}</span>
                ${t.detail?c`<span class="rl-text-m ms-text-muted">${t.detail}</span>`:C}
            </div>
        `}_renderFolder(t,e){const s=Ke(t.path),i=t.key===this.open;return c`
            <div class=${T({...bo,"ms-row--open":i})} data-href=${s} role="listitem" aria-posinset=${e} aria-setsize=${this.rows.length} aria-current=${i?"true":C}>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class="ms-row-lead ms-row-icon ms-row-icon--folder">${Ln}</span>
                    <a class="ms-row-main rl-text-truncate rl-width-fill" href=${Pt(s)}>${t.name}</a>
                </div>
                <span class="ms-row-meta rl-row rl-nowrap rl-gap-xs rl-text-m ms-text-muted">
                    ${z_(t.trackCount,this.compact||this.narrow)}
                    <span class="ms-row-icon">${ie}</span>
                </span>
            </div>
        `}_renderTrack(t,e,s,i){const r=s?c`<span class=${T({"ms-row-icon":!0,"ms-now-icon":!0,"ms-now-icon--playing":i})}>${mi}</span>`:c`<span class="ms-row-icon ms-row-icon--play">${Ss}</span>`,n=c`<ms-item-actions show="more" .ref=${ut(t.id)} label=${t.title}></ms-item-actions>`,o=T({...bo,"ms-row--current":s}),a={posinset:e,setsize:this.rows.length};return this.narrow?c`
                <div class=${o} data-track=${t.id} title=${t.path} role="listitem" aria-posinset=${a.posinset} aria-setsize=${a.setsize} aria-current=${s?"true":C}>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <span class="ms-row-lead rl-row rl-nowrap">${r}</span>
                        <button class="ms-row-main rl-text-truncate rl-width-fill">${t.title}</button>
                    </div>
                    ${n}
                </div>
            `:this.compact?c`
                <div class=${o} data-track=${t.id} title=${t.path} role="listitem" aria-posinset=${a.posinset} aria-setsize=${a.setsize} aria-current=${s?"true":C}>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <span class="ms-row-lead rl-row rl-nowrap">${r}</span>
                        <div class="rl-column rl-width-fill">
                            <button class="ms-row-main rl-text-truncate">${t.title}</button>
                            <span class="rl-text-s rl-text-truncate ms-text-muted">${[t.artist,Ue(t.durationSec)].filter(Boolean).join(" · ")}</span>
                        </div>
                    </div>
                    ${n}
                </div>
            `:c`
            <div class=${o} data-track=${t.id} title=${t.path} role="listitem" aria-posinset=${a.posinset} aria-setsize=${a.setsize} aria-current=${s?"true":C}>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class="ms-row-lead rl-row rl-nowrap rl-gap-s">
                        ${r}
                        <span class="ms-row-number rl-text-m ms-text-muted">${I_(t)}</span>
                    </span>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <button class="ms-row-main rl-text-truncate rl-width-fill">${t.title}</button>
                        <span class="rl-text-truncate rl-width-fill ms-text-muted">${t.artist??"–"}</span>
                    </div>
                </div>
                <div class="rl-row rl-nowrap rl-gap-m">
                    <span class="ms-row-time rl-text-m ms-text-muted">${Ue(t.durationSec)}</span>
                    ${n}
                </div>
            </div>
        `}render(){const t=this._currentId.value,e=this._status.value==="playing",s=this._rowHeight,{first:i,end:r}=this._viewport.range,n=this.rows.slice(i,r);return c`
            <div
                class=${T({"ms-folder-view":!0,"ms-rows--compact":this.compact,"ms-rows--narrow":this.narrow,"rl-column":!0})}
                style=${Y({"--ms-row-h":`${s}px`})}
            >
                <div class="ms-row-scroller rl-height-fill" @scroll=${this._handleScroll} @click=${this._handleClick}>
                    <div class="ms-row-spacer" style=${Y({height:`${this.rows.length*s}px`})}>
                        <div class="ms-row-window" role="list" style=${Y({transform:`translateY(${i*s}px)`})}>
                            ${St(n,O_,(o,a)=>this._renderRow(o,i+a+1,t,e))}
                        </div>
                    </div>
                </div>
            </div>
        `}};At([p({attribute:!1})],vt.prototype,"rows",2);At([p({type:Boolean})],vt.prototype,"compact",2);At([p({type:Boolean})],vt.prototype,"narrow",2);At([p({attribute:"view-key"})],vt.prototype,"viewKey",2);At([p({type:Boolean})],vt.prototype,"remember",2);At([p({type:Boolean})],vt.prototype,"stay",2);At([p()],vt.prototype,"reveal",2);At([p()],vt.prototype,"open",2);At([p({type:Number,attribute:"levels-up"})],vt.prototype,"levelsUp",2);At([p({type:Boolean})],vt.prototype,"loading",2);At([B(".ms-row-scroller")],vt.prototype,"_scroller",2);vt=At([R("ms-folder-view")],vt);var F_=Object.getOwnPropertyDescriptor,D_=(t,e,s,i)=>{for(var r=i>1?void 0:i?F_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=o(r)||r);return r};const B_={network:"Couldn’t reach Dropbox to list your music. Check your connection.","rate-limited":"Dropbox is busy right now. Try again in a minute."},N_={"missing-scope":"Reading tags needs the files.content.read permission. Enable it in the Dropbox App Console, then disconnect and connect again."};let Md=class extends I{constructor(){super(...arguments),this._scan=new x(this,$n),this._tags=new x(this,$p),this._tagError=new x(this,uy)}_handleRefresh(){w.dispatch(ee())}_handleRetryTags(){w.dispatch(la())}render(){return c`${this._renderScan()}${this._renderTags(this._tags.value)}`}_renderScan(){const t=this._scan.value;return t.status==="scanning"?c`
                <div class="rl-row rl-gap-s rl-padding-x-m rl-padding-y-s rl-text-m ms-text-muted" role="status">
                    <wa-spinner></wa-spinner>
                    Listing your ${Fe} folder… ${t.listed.toLocaleString()} MP3s so far
                </div>
            `:t.status==="error"?c`
                <div class="ms-notice ms-notice--danger rl-row rl-justify-between rl-gap-m rl-padding-m rl-radius-m ms-library-alert" role="alert">
                    <span>${(t.error&&B_[t.error])??"Something went wrong listing your music."}</span>
                    <wa-button size="s" @click=${this._handleRefresh}>Try again</wa-button>
                </div>
            `:C}_renderTags(t){if(t.pending>0)return c`
                <div class="rl-row rl-gap-s rl-padding-x-m rl-padding-y-s rl-text-m ms-text-muted" role="status">
                    <wa-spinner></wa-spinner>
                    Reading tags ${(t.total-t.pending).toLocaleString()} / ${t.total.toLocaleString()}
                </div>
            `;if(t.failed>0){const e=this._tagError.value,s=e&&N_[e],i=`${t.failed.toLocaleString()} ${t.failed===1?"file":"files"}`;return c`
                <div class="ms-notice rl-row rl-justify-between rl-gap-m rl-padding-m rl-radius-m ms-library-alert" role="status">
                    <span>${s??`Couldn’t read the tags of ${i}. Their names come from the file names.`}</span>
                    ${s?C:c`<wa-button size="s" @click=${this._handleRetryTags}>Try again</wa-button>`}
                </div>
            `}return C}};Md=D_([R("ms-scan-status")],Md);var V_=Object.defineProperty,j_=Object.getOwnPropertyDescriptor,En=(t,e,s,i)=>{for(var r=i>1?void 0:i?j_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&V_(e,s,r),r};let wi=class extends I{constructor(){super(...arguments),this.folder=[],this.embedded=!1,this._index=new x(this,Cn),this._total=new x(this,dy),this._scan=new x(this,$n),this._connection=new x(this,Yt),this._compact=new ks(this,Ii),this._columnsWidth=0}connectedCallback(){super.connectedCallback(),this._connection.value==="connected"&&w.dispatch(hi()),this.hasUpdated&&this._followColumns(!1)}disconnectedCallback(){super.disconnectedCallback(),this._columnsSize?.disconnect(),this._observedColumns=void 0}updated(t){this._followColumns(t.has("folder")),this._connection.value==="connected"&&w.dispatch(hi());const e=Me(this.folder),s=this._index.value;if(this._scan.value.status!=="done"||!e||s.nodes.has(e))return;const i=Li(es());if(i?.page!=="library"||i.source!=="dropbox"||Me(i.folder)!==e)return;const r=j1(s,e);Ai(Ke(r.path),this.folder.length-r.path.length)}_followColumns(t){const e=this._columns;if(e!==this._observedColumns){this._columnsSize??=new ResizeObserver(([s])=>this._handleColumnsResize(s)),this._columnsSize.disconnect(),this._columnsWidth=0,e&&this._columnsSize.observe(e),this._observedColumns=e;return}t&&this._showOpenColumn(matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth")}_handleColumnsResize(t){const e=t.contentRect.width;e!==this._columnsWidth&&(this._columnsWidth=e,this._showOpenColumn("instant"))}_showOpenColumn(t){const e=this._columns;e?.scrollTo({left:e.scrollWidth,behavior:t})}_handleRefresh(){w.dispatch(ee())}_handleShuffle(){const t=this._index.value.nodes.get(Me(this.folder));t&&(w.dispatch(ml({refs:V1(t).map(e=>ut(e.id))})),U(Ne("player")))}render(){if(this._scan.value.status==="done"&&this._total.value===0)return this._renderEmpty();const t=Me(this.folder),e=this._index.value.nodes.get(t),s=this._compact.matches,i=this._scan.value.status==="scanning";return c`
            <div class="ms-library rl-column">
                ${A(!this.embedded,()=>this._renderHeader(e))}
                ${A(e&&e.trackCount>0,()=>c`<div class="rl-row rl-padding-x-m rl-padding-y-s">${Cl(this._handleShuffle)}</div>`)}
                <ms-scan-status></ms-scan-status>
                ${s?c`<ms-folder-view class="rl-height-fill" .rows=${this._rows(e)} compact ?loading=${i} view-key=${t} remember></ms-folder-view>`:this._renderColumns(i)}
            </div>
        `}_renderColumns(t){const e=this._index.value,s=this.folder.length,i=Array.from({length:s+1},(r,n)=>this.folder.slice(0,n));return c`
            <div class="ms-columns rl-row rl-nowrap-scroll rl-height-fill" style=${Y({"--ms-parent-columns":String(s)})}>
                ${St(i,r=>Me(r),(r,n)=>{const o=Me(r),a=n===s;return c`
                        <ms-folder-view
                            class=${T({"ms-column":!0,"ms-column--last":a,"rl-height-fill":!0})}
                            .rows=${this._rows(e.nodes.get(o))}
                            .open=${a?void 0:Me(this.folder.slice(0,n+1))}
                            .levelsUp=${s-n}
                            ?narrow=${!a}
                            ?loading=${t}
                            view-key=${o}
                            remember
                        ></ms-folder-view>
                    `})}
            </div>
        `}_rows(t){return t?[...t.folders.map(e=>({kind:"folder",folder:e})),...t.tracks.map(e=>({kind:"track",track:e}))]:[]}_renderHeader(t){const e=this.folder.length===0,s=t?.path??this.folder,i=s.at(-1)??"Dropbox",r=s.at(-2)??"Dropbox";return xt({back:e?void 0:{label:r,path:Ke(this.folder.slice(0,-1))},title:i})}_renderEmpty(){return c`
            <section class="rl-column rl-gap-l rl-width-m rl-center-self rl-padding-x-l rl-padding-y-2xl">
                <h1 class="rl-text-xl rl-font-bold">Your ${Fe} folder is ready</h1>
                <p class="ms-text-muted">
                    Put MP3s in <strong>Dropbox › Apps › ${Fe}</strong> (the folder Dropbox created for ${ws}),
                    in whatever folders you like, then refresh.
                </p>
                <ul class="rl-column rl-gap-xs ms-text-muted ms-empty-list">
                    <li>On the Dropbox website: open the folder and drag files in, or use Upload.</li>
                    <li>Already in your Dropbox: select the files, then ⋯ › Copy or Move to Apps › ${Fe}.</li>
                    <li>With the Dropbox app on this Mac: drag them into the folder in Finder.</li>
                </ul>
                <div>
                    <wa-button variant="brand" @click=${this._handleRefresh}>Refresh</wa-button>
                </div>
            </section>
        `}};En([p({attribute:!1})],wi.prototype,"folder",2);En([p({type:Boolean})],wi.prototype,"embedded",2);En([B(".ms-columns")],wi.prototype,"_columns",2);wi=En([R("ms-dropbox-source")],wi);var U_=Object.defineProperty,H_=Object.getOwnPropertyDescriptor,qf=(t,e,s,i)=>{for(var r=i>1?void 0:i?H_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&U_(e,s,r),r};let ha=class extends I{constructor(){super(...arguments),this.route={page:"library"},this._connection=new x(this,Yt),this._error=new x(this,Sh),this._justConnected=new x(this,R1)}updated(){this.route.source===void 0&&this._connection.value==="connected"&&U(Ke([]),{replace:!0})}_handleDismissNote(){w.dispatch(T1())}render(){const{route:t}=this,s=!(this._connection.value==="connected")||t.source===void 0||t.folder.length===0;return c`
            <div class="ms-library rl-column">
                ${A(s,()=>xt({title:"Library"}))}
                ${A(this._justConnected.value,()=>this._renderConnectedNote())}
                ${this._renderBody(t,s)}
            </div>
        `}_renderConnectedNote(){return c`
            <div class="ms-notice ms-connected-note rl-row rl-nowrap rl-gap-m rl-padding-m rl-radius-m" role="status">
                <span class="rl-text-m rl-width-fill">Dropbox connected. Your MP3s are in Library, and your playlists and stations now sync.</span>
                <button class="ms-icon-btn" aria-label="Dismiss" @click=${this._handleDismissNote}>${ge}</button>
            </div>
        `}_renderBody(t,e){const s=this._connection.value;return s==="connected"&&t.source==="dropbox"?c`<ms-dropbox-source class="rl-height-fill" .folder=${t.folder} ?embedded=${e}></ms-dropbox-source>`:s==="restoring"||s==="connected"?c`
                <div class="rl-column rl-align-center rl-padding-y-2xl" role="status" aria-label="Loading">
                    <wa-spinner class="ms-page-spinner"></wa-spinner>
                </div>
            `:this._renderNotConnected()}_renderNotConnected(){const t=this._connection.value==="error"?this._error.value:void 0;return c`
            <div class="rl-column rl-gap-l rl-padding-y-m rl-height-fill rl-scroll">
                ${A(t,e=>c`
                    <div class="ms-notice ms-notice--danger ms-radio-notice rl-padding-m rl-radius-m" role="alert">${kf(e)}</div>
                `)}
                ${ve("No music in your library",{label:"+ Add music",section:"library"})}
            </div>
        `}};qf([p({attribute:!1})],ha.prototype,"route",2);ha=qf([R("ms-library-page")],ha);var q_=Object.defineProperty,Y_=Object.getOwnPropertyDescriptor,Yf=(t,e,s,i)=>{for(var r=i>1?void 0:i?Y_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&q_(e,s,r),r};let pa=class extends I{constructor(){super(...arguments),this.large=!1,this._status=new x(this,Bs)}_handleClick(){w.dispatch(_n())}render(){const t=this._status.value,e=t==="playing";return c`
            <button class="ms-play-btn" @click=${this._handleClick} aria-label=${e?"Pause":"Play"}>
                ${t==="loading"?c`<wa-spinner></wa-spinner>`:e?db:Ss}
            </button>
        `}};Yf([p({type:Boolean,reflect:!0})],pa.prototype,"large",2);pa=Yf([R("ms-play-button")],pa);var W_=Object.defineProperty,K_=Object.getOwnPropertyDescriptor,Ll=(t,e,s,i)=>{for(var r=i>1?void 0:i?K_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&W_(e,s,r),r};let Dr=class extends I{constructor(){super(...arguments),this._player=new x(this,Ds)}_handleInput(t){this._dragPosition=t.target.value}_handleCommit(t){const e=t.target.value;this._dragPosition=void 0,w.dispatch(ra(e))}render(){const t=this._player.value,e=t.duration??this.fallbackDuration,s=this._dragPosition??t.position;return c`
            <div class="rl-row rl-nowrap rl-gap-m">
                <span class="ms-player-time rl-text-s ms-text-muted">${Ue(s)}</span>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <wa-slider
                        class="ms-progress rl-width-fill"
                        label="Seek"
                        min="0"
                        max=${e??0}
                        step="0.1"
                        .value=${s}
                        .valueFormatter=${Ue}
                        ?disabled=${!e}
                        @input=${this._handleInput}
                        @change=${this._handleCommit}
                    ></wa-slider>
                    <span class="ms-player-time rl-text-s ms-text-muted">${Ue(e)}</span>
                </div>
            </div>
        `}};Ll([p({type:Number})],Dr.prototype,"fallbackDuration",2);Ll([D()],Dr.prototype,"_dragPosition",2);Dr=Ll([R("ms-seek-bar")],Dr);var X_=Object.defineProperty,G_=Object.getOwnPropertyDescriptor,Wf=(t,e,s,i)=>{for(var r=i>1?void 0:i?G_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&X_(e,s,r),r};const J_=4,Z_=200;function Q_(t){switch(t.kind){case"track":return t.track.title;case"station":return t.station.name;case"video":return t.video.title}}let fa=class extends I{constructor(){super(...arguments),this._now=new x(this,ne),this._player=new x(this,Ds),this._order=new x(this,Vs)}updated(){if(!this.isConnected)return;const t=this._videoFrame??void 0;t!==this._docked&&(this._docked&&vs().undock(this._docked),this._docked=t,t&&vs().dock(t))}disconnectedCallback(){super.disconnectedCallback(),this._docked&&vs().undock(this._docked),this._docked=void 0}_handleOpen(){U(Ne("player"))}_handleClose(){w.dispatch(Hp())}_handlePrevious(){w.dispatch(kn())}_handleNext(){w.dispatch(fi())}_handlePointerDown(t){!t.isPrimary||t.button!==0||t.target.closest("button")||(t.currentTarget.setPointerCapture(t.pointerId),this._drag={pointerId:t.pointerId,x:t.clientX,y:t.clientY,from:this.getBoundingClientRect(),moved:!1})}_handlePointerMove(t){const e=this._drag;if(e?.pointerId!==t.pointerId)return;const s=t.clientX-e.x,i=t.clientY-e.y;if(!e.moved&&Math.hypot(s,i)<J_)return;e.moved=!0;const{from:r}=e,n=Math.min(Math.max(s,-r.left),window.innerWidth-r.right),o=Math.min(Math.max(i,-r.top),window.innerHeight-r.bottom);this.style.transform=`translate(${n}px, ${o}px)`}_handlePointerUp(t){const e=this._drag;if(e?.pointerId!==t.pointerId||(this._drag=void 0,!e.moved))return;const s=this.getBoundingClientRect();this.style.removeProperty("transform");const i=(this.parentElement??document.documentElement).getBoundingClientRect(),r=s.top+s.height/2<i.top+i.height/2?"top":"bottom";w.dispatch(fl(r)),this._settle(s)}_settle(t){window.matchMedia("(prefers-reduced-motion: reduce)").matches||requestAnimationFrame(()=>{const e=this.getBoundingClientRect(),s=`translate(${t.left-e.left}px, ${t.top-e.top}px)`;this.animate([{transform:s},{transform:"none"}],{duration:Z_,easing:"cubic-bezier(0.2, 0, 0, 1)"})})}render(){const t=this._now.value;if(!t)return C;const e=Q_(t),s=t.kind==="video"&&this._player.value.status==="error";return c`
            <section class="ms-box rl-column" aria-label="Now playing">
                <div
                    class="ms-box-strip rl-row rl-nowrap rl-gap-xs"
                    @pointerdown=${this._handlePointerDown}
                    @pointermove=${this._handlePointerMove}
                    @pointerup=${this._handlePointerUp}
                    @pointercancel=${this._handlePointerUp}
                >
                    ${s?c`<span class="ms-box-title ms-box-error rl-text-s rl-font-bold rl-text-truncate rl-width-fill" role="alert" title=${e}>Couldn’t play this video</span>`:c`<span class="ms-box-title rl-text-s rl-font-bold rl-text-truncate rl-width-fill" title=${e}>${e}</span>`}
                    <button class="ms-icon-btn ms-box-btn" aria-label="Open the Player" title="Open the Player" @click=${this._handleOpen}>${gb}</button>
                    <button class="ms-icon-btn ms-box-btn" aria-label="Pause and close" title="Pause and close" @click=${this._handleClose}>${ge}</button>
                </div>
                <div class="ms-box-frame">${this._renderFrame(t)}</div>
            </section>
        `}_renderFrame(t){switch(t.kind){case"track":{const{track:e}=t,s=this._player.value.status==="error";return this._renderFile(ut(e.id),e.title,e.album??e.folder,[Dh(e),s?void 0:Fh(e)],s?"Couldn’t play this track":void 0,e.durationSec)}case"station":return this._renderStation(t.station.ref,t.station.name,t.station.subtitle);case"video":return this._renderVideo(t.video.thumbnail)}}_renderFile(t,e,s,i,r,n){const{next:o}=this._order.value;return c`
            <div class="ms-box-card rl-column rl-nowrap rl-justify-between">
                <div class="rl-row rl-nowrap rl-gap-s">
                    <ms-cover-tile class="ms-cover" .seed=${s}></ms-cover-tile>
                    <div class="ms-box-text rl-column rl-width-fill">
                        ${i.filter(Boolean).map(a=>c`<span class="rl-text-s rl-text-truncate ms-text-muted">${a}</span>`)}
                        ${A(r,()=>c`<span class="rl-text-s rl-text-truncate ms-box-error" role="alert">${r}</span>`)}
                    </div>
                </div>
                <ms-seek-bar class="ms-box-seek" .fallbackDuration=${n}></ms-seek-bar>
                <div class="rl-row rl-nowrap rl-justify-center rl-gap-s">
                    <button class="ms-icon-btn ms-box-skip" @click=${this._handlePrevious} aria-label="Previous track">${yl}</button>
                    <ms-play-button></ms-play-button>
                    <button class="ms-icon-btn ms-box-skip" @click=${this._handleNext} ?disabled=${!o} aria-label="Next track">${bl}</button>
                </div>
                ${this._renderActions(t,e)}
            </div>
        `}_renderStation(t,e,s){const i=this._player.value,r=i.status==="error";return c`
            <div class="ms-box-card rl-column rl-nowrap rl-justify-between">
                <div class="rl-row rl-nowrap rl-gap-s">
                    <ms-cover-tile class="ms-cover" station .seed=${e}></ms-cover-tile>
                    <div class="ms-box-text rl-column rl-width-fill">
                        <span class="rl-row rl-nowrap rl-gap-xs">
                            ${A(i.status==="playing",()=>c`<span class="ms-live-badge rl-text-s rl-font-bold rl-text-uppercase">Live</span>`)}
                            <span class=${r?"rl-text-s rl-text-truncate ms-box-error":"rl-text-s rl-text-truncate ms-text-muted"} role=${r?"alert":"status"}>${Ef(i)}</span>
                        </span>
                        <span class="rl-text-s rl-text-truncate ms-text-muted">${s}</span>
                    </div>
                </div>
                <div class="ms-box-station-play rl-row rl-justify-center">
                    <ms-play-button large></ms-play-button>
                </div>
                ${this._renderActions(t,e)}
            </div>
        `}_renderVideo(t){const e=this._player.value.status;return c`
            <div class="ms-box-video">
                ${A(e==="idle"||e==="error",()=>c`
                    <img class="ms-box-thumb" src=${t} alt="" decoding="async" referrerpolicy="no-referrer" @error=${this._handleThumbError}>
                    <div class="ms-box-video-play rl-row rl-justify-center"><ms-play-button large></ms-play-button></div>
                `)}
            </div>
        `}_handleThumbError(t){t.target.hidden=!0}_renderActions(t,e){return c`
            <div class="rl-row rl-nowrap rl-justify-between">
                <ms-item-actions show="heart" .ref=${t} label=${e}></ms-item-actions>
                <ms-item-actions show="more" .ref=${t} label=${e}></ms-item-actions>
            </div>
        `}};Wf([B(".ms-box-video")],fa.prototype,"_videoFrame",2);fa=Wf([R("ms-player-box")],fa);function Kf(t,e,s){return c`
        <p role="alert">Clear all your recent plays? This can’t be undone.</p>
        <div class="rl-row rl-gap-m">
            <wa-button size=${s} @click=${t}>Cancel</wa-button>
            <wa-button size=${s} variant="danger" @click=${e}>Clear recent plays</wa-button>
        </div>
    `}const t6={"playback-failed":"Couldn’t play this file. It may be damaged or not really an MP3.","missing-scope":"Playing needs the files.content.read permission. Enable it in the Dropbox App Console, then disconnect and connect again.",network:"Couldn’t reach Dropbox. Check your connection, then press play.","rate-limited":"Dropbox is busy right now. Press play again in a minute."},e6={"video-unavailable":"This video isn’t available any more. It may have been removed or made private.","video-embedding-blocked":"This video’s owner doesn’t allow it to play outside YouTube. You can still open it there.","playback-failed":"Couldn’t play this video. YouTube’s player may be blocked or offline. Press play to try again."},Xf="Something went wrong. Press play to try again.";function Al(t,e,s,i){return c`
        <div class="ms-now-title-row rl-row rl-nowrap rl-gap-s">
            <h2 class="ms-now-title rl-text-m rl-text-truncate rl-width-fill">
                <span class="rl-font-bold">${t}</span>${e?c`<span class="ms-text-muted"> · ${e}</span>`:C}
            </h2>
            ${i??C}
            <ms-item-actions class="ms-now-actions" .ref=${s} label=${t}></ms-item-actions>
        </div>
    `}function Gf(t){return c`
        <button
            class=${T({"ms-icon-btn":!0,"ms-shuffle-btn":!0,"ms-shuffle-btn--on":t})}
            aria-label="Shuffle"
            aria-pressed=${t?"true":"false"}
            title=${t?"Shuffle is on":"Shuffle"}
            @click=${s6}
        >${bf}</button>
    `}function s6(){w.getState().player.shuffle?w.dispatch(fp()):w.dispatch(hf())}var i6=Object.defineProperty,r6=Object.getOwnPropertyDescriptor,Tl=(t,e,s,i)=>{for(var r=i>1?void 0:i?r6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&i6(e,s,r),r};const Od="ms-volume-popup";let Br=class extends I{constructor(){super(...arguments),this._player=new x(this,Ds),this._open=!1,this._handleOutsidePointer=t=>{t.composedPath().includes(this)||this._setOpen(!1)},this._handleKeydown=t=>{if(t.key!=="Escape")return;const e=this.contains(document.activeElement);this._setOpen(!1),e&&this._speaker?.focus()}}disconnectedCallback(){super.disconnectedCallback(),this._setOpen(!1)}_setOpen(t){this._open=t,t?(document.addEventListener("pointerdown",this._handleOutsidePointer,!0),document.addEventListener("keydown",this._handleKeydown)):(document.removeEventListener("pointerdown",this._handleOutsidePointer,!0),document.removeEventListener("keydown",this._handleKeydown))}_handleToggle(){this._setOpen(!this._open)}_handleVolumeInput(t){w.dispatch(cp(t.target.value))}_handleMute(){w.dispatch(dp())}render(){const t=this._player.value,e=t.muted||t.volume===0,s=e?hb:ub;return c`
            <div class="ms-volume-anchor">
                <button
                    class="ms-icon-btn ms-volume-btn"
                    aria-label="Volume"
                    aria-expanded=${this._open?"true":"false"}
                    aria-controls=${Od}
                    @click=${this._handleToggle}
                >${s}</button>
                ${A(this._open,()=>c`
                    <div id=${Od} class="ms-volume-popup rl-row rl-nowrap rl-gap-s rl-padding-x-s rl-padding-y-xs">
                        <button class="ms-icon-btn" @click=${this._handleMute} aria-label=${e?"Unmute":"Mute"}>${s}</button>
                        <wa-slider
                            class="ms-volume"
                            label="Volume"
                            min="0"
                            max="1"
                            step="0.01"
                            .value=${t.muted?0:t.volume}
                            .valueFormatter=${n6}
                            @input=${this._handleVolumeInput}
                        ></wa-slider>
                    </div>
                `)}
            </div>
        `}};Tl([D()],Br.prototype,"_open",2);Tl([B(".ms-volume-btn")],Br.prototype,"_speaker",2);Br=Tl([R("ms-volume-control")],Br);function n6(t){return`${Math.round(t*100)}%`}var o6=Object.defineProperty,a6=Object.getOwnPropertyDescriptor,Jf=(t,e,s,i)=>{for(var r=i>1?void 0:i?a6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&o6(e,s,r),r};const l6={"ms-now":!0,"rl-column":!0,"rl-gap-s":!0};let ma=class extends I{constructor(){super(...arguments),this.compact=!1,this._player=new x(this,Ds),this._track=new x(this,Ns),this._order=new x(this,Vs),this._shuffle=new x(this,xn)}_handlePrevious(){w.dispatch(kn())}_handleNext(){w.dispatch(fi())}render(){const t=this._track.value;if(!t)return C;const e=this._player.value,s=e.status==="error"?t6[e.error??"playback-failed"]??Xf:void 0,{next:i}=this._order.value,r=this._shuffle.value!==void 0;return c`
            <section class=${T({...l6,"ms-now--compact":this.compact})} aria-label="Now playing">
                <div class="ms-now-panel ms-now-cover ms-cover rl-column">
                    <ms-cover-tile class="rl-height-fill" .seed=${t.album??t.folder}></ms-cover-tile>
                    <div class="ms-now-controls rl-column rl-gap-xs rl-padding-x-m rl-padding-y-s">
                        <ms-seek-bar class="ms-now-meter" .fallbackDuration=${t.durationSec}></ms-seek-bar>
                        <div class="ms-now-transport rl-grid rl-gap-s">
                            ${Gf(r)}
                            <div class="rl-row rl-nowrap rl-gap-l">
                                <button class="ms-icon-btn ms-skip-btn" @click=${this._handlePrevious} aria-label="Previous track">${yl}</button>
                                <ms-play-button large></ms-play-button>
                                <button class="ms-icon-btn ms-skip-btn" @click=${this._handleNext} ?disabled=${!i} aria-label="Next track">${bl}</button>
                            </div>
                            ${A(!this.compact,()=>c`<ms-volume-control></ms-volume-control>`)}
                        </div>
                    </div>
                </div>
                ${Al(t.title,Dh(t),ut(t.id))}
                ${A(s,()=>c`<div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${s}</div>`)}
            </section>
        `}};Jf([p({type:Boolean})],ma.prototype,"compact",2);ma=Jf([R("ms-now-playing")],ma);const c6=["shuffle","playlist","folder","stations","videos","artist","channel","similar","playlists","favorites","recent"],d6={track:["folder","artist","playlists","favorites","recent"],video:["folder","videos","channel","playlists","favorites","recent"],station:["stations","similar","favorites","recent"]},u6={track:"folder",video:"videos",station:"stations"};function va(t,{shuffled:e=!1,playlist:s=!1}={}){const i=d6[t];return t==="station"||!e&&!s?i:[...e?["shuffle"]:[],...s?["playlist"]:[],...i]}function h6(t){return u6[t]}function Id(t,e,s={}){const i=va(e,s);return i.includes(t)?t:i[0]}const Zf="ms.sense.tab",zd="ms.sense.shuffle",Fd="folder";function p6(t){return c6.some(e=>e===t)}function f6(t){try{const e=t.getItem(Zf);return p6(e)?e:Fd}catch{return Fd}}function m6(t,e){try{t.setItem(Zf,e)}catch{}}const Dd=new WeakMap;function v6(t,e){if(Dd.get(t)===e)return!1;Dd.set(t,e);try{if(t.getItem(zd)===e)return!1;t.setItem(zd,e)}catch{}return!0}let Bd;function g6(t){return Bd===t?!1:(Bd=t,!0)}function ti(t){return{kind:"playlist",playlistId:t.id}}function Nd(t){return kt(t)?"favorites":"playlist"}function w6(t,e){return t.find(e)}function Vd(t){if(t.available)switch(t.kind){case"track":return Ke(t.track.folder?t.track.folder.split("/"):[]);case"video":return hs(wn(t.video.artist));case"station":return Ro()}switch(K(t.ref)?.kind){case"video":return hs();case"station":return Ro();default:return}}function Qf(t){switch(t){case"not-connected":return"Dropbox is not connected";case"loading":return"Loading your library…";case"load-failed":return"Couldn’t load your library";case"not-in-library":return"No longer in your library";case"station-removed":return"Station removed";case"video-removed":return"Video removed"}}function El(t,e={}){const{currentStationRef:s,status:i}=w.getState().player;t===s&&(i==="playing"||i==="loading")||w.dispatch(zt({ref:t,context:e.context??null,from:e.from})),e.stay||U("/player")}function tm(t,e={}){const{currentVideoRef:s,status:i}=w.getState().player;t===s&&i!=="error"||w.dispatch(be({ref:t,context:e.context??null,from:e.from})),e.stay||U("/player")}var y6=Object.defineProperty,b6=Object.getOwnPropertyDescriptor,Dt=(t,e,s,i)=>{for(var r=i>1?void 0:i?b6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&y6(e,s,r),r};function _6(t){const e=K(t)?.kind;return e==="station"||e==="video"?e:"track"}const x6={"ms-row":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-m":!0},ei={regular:52,compact:60},Rn=N([t=>t.library.tracks.entities,t=>t.library.scan.status,t=>t.connection.status,t=>t.radio.stations,t=>t.radio.found,t=>t.radio.failed,t=>t.radio.checking,Le],(...t)=>t);let Lt=class extends I{constructor(){super(...arguments),this.items=[],this.compact=!1,this.stay=!1,this.search=!1,this.windowed=!1,this._viewport=new kl(this,()=>({count:this.items.length,rowHeight:this._rowHeight})),this._inputs=new x(this,Rn),this._currentTrackId=new x(this,dl),this._currentStationRef=new x(this,mp),this._currentVideoRef=new x(this,ay),this._status=new x(this,Bs)}get _rowHeight(){return this.compact?ei.compact:ei.regular}updated(t){const e=this._scroller;if(!e)return;const s=this._viewport.height===0;this._viewport.attach(e),(s||t.has("reveal"))&&this._revealItem(e)}_revealItem(t){const e=this.reveal===void 0?-1:this.items.findIndex(n=>n.ref===this.reveal);if(e===-1)return;const s=this._rowHeight,i=e*s,r=t.clientHeight;i>=t.scrollTop&&i+s<=t.scrollTop+r||(t.scrollTop=Math.max(0,i-(r-s)/2),this._viewport.handleScroll())}_handleScroll(){this._viewport.handleScroll()}_handleClick(t){const e=t.target;if(e.closest("ms-item-actions"))return;const s=e.closest(".ms-row")?.dataset.ref;if(!s)return;const i=w.getState(),r=nt(i,s);if(e.closest(".ms-row-go")){const l=Vd(r);l&&U(l,{reveal:s});return}if(!r.available)return;const n=this.context===void 0?{kind:"list",refs:this.items.map(l=>l.ref)}:this.context??void 0,o=this.stay||this.search,a=this.stay?void 0:this.from??h6(r.kind);r.kind==="track"?Sl(r.track.id,{stay:o,context:n,from:a}):r.kind==="video"?tm(s,{stay:o,context:n,from:a}):El(s,{stay:o,context:n,from:a})}render(){this._inputs.value;const t=w.getState(),e=this._rowHeight;if(!this.windowed)return c`
                <div
                    class=${T({"ms-item-list":!0,"ms-rows--compact":this.compact})}
                    style=${Y({"--ms-row-h":`${e}px`})}
                    role="list"
                    @click=${this._handleClick}
                >
                    ${St(this.items,r=>r.ref,r=>this._renderRow(r,nt(t,r.ref)))}
                </div>
            `;const{first:s,end:i}=this._viewport.range;return c`
            <div
                class=${T({"ms-item-list":!0,"ms-item-list--windowed":!0,"ms-rows--compact":this.compact,"rl-column":!0})}
                style=${Y({"--ms-row-h":`${e}px`})}
            >
                <div class="ms-row-scroller rl-height-fill" @scroll=${this._handleScroll} @click=${this._handleClick}>
                    <div class="ms-row-spacer" style=${Y({height:`${this.items.length*e}px`})}>
                        <div class="ms-row-window" role="list" style=${Y({transform:`translateY(${s*e}px)`})}>
                            ${St(this.items.slice(s,i),r=>r.ref,(r,n)=>this._renderRow(r,nt(t,r.ref),s+n+1))}
                        </div>
                    </div>
                </div>
            </div>
        `}_renderRow(t,e,s){const i=e.available?e.kind:t.snapshot?.kind??_6(t.ref),r=e.available&&this._isCurrent(e),n=r&&this._status.value==="playing";let o,a,l;return e.available?e.kind==="track"?(o=e.track.title,a=this.compact?[e.track.artist,Ue(e.track.durationSec)].filter(Boolean).join(" · "):e.track.artist??"–",l=this.compact?void 0:Ue(e.track.durationSec)):e.kind==="video"?(o=e.video.title,a=e.video.subtitle):(o=e.station.name,a=Rf(tp(w.getState(),e.station.id))??e.station.subtitle):(o=t.snapshot?.title||(i==="station"?"A station":"A track"),a=Qf(e.reason)),c`
            <div
                class=${T({...x6,"ms-row--current":r,"ms-row--unavailable":!e.available})}
                data-ref=${t.ref}
                role="listitem"
                aria-posinset=${s??C}
                aria-setsize=${s===void 0?C:this.items.length}
                aria-current=${r?"true":C}
                aria-disabled=${e.available?C:"true"}
            >
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    ${this._renderLead(e,i,r,n,o)}
                    ${this.compact?c`
                            <div class="rl-column rl-width-fill">
                                <button class="ms-row-main rl-text-truncate" ?disabled=${!e.available}>${o}</button>
                                <span class="rl-text-s rl-text-truncate ms-text-muted">${a}</span>
                            </div>
                        `:c`
                            <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                                <button class="ms-row-main rl-text-truncate rl-width-fill" ?disabled=${!e.available}>${o}</button>
                                <span class="rl-text-truncate rl-width-fill ms-text-muted">${a}</span>
                            </div>
                        `}
                </div>
                ${this.search?this._renderSearchActions(e,o):c`
                        <div class="rl-row rl-nowrap rl-gap-m">
                            ${A(l,d=>c`<span class="ms-row-time rl-text-m ms-text-muted">${d}</span>`)}
                            <ms-item-actions show="more" .ref=${t.ref} label=${o} playlist-id=${this.playlistId??C}></ms-item-actions>
                        </div>
                    `}
            </div>
        `}_renderSearchActions(t,e){return c`
            <div class="ms-row-actions rl-row rl-nowrap rl-gap-xs">
                <button class="ms-icon-btn ms-row-play" aria-label="Play ${e}" ?disabled=${!t.available}>${Ss}</button>
                <button class="ms-icon-btn ms-row-go" aria-label="Show where ${e} is" ?disabled=${Vd(t)===void 0}>${ie}</button>
            </div>
        `}_isCurrent(t){switch(t.kind){case"track":return t.track.id===this._currentTrackId.value;case"station":return t.ref===this._currentStationRef.value;case"video":return t.ref===this._currentVideoRef.value}}_renderLead(t,e,s,i,r){if(e==="video"){const o=t.available&&t.kind==="video"?t.video:void 0;return c`
                <span class="ms-row-lead">
                    <ms-cover-tile
                        class=${T({"ms-row-cover":!0,"ms-now-icon--playing":i})}
                        video
                        .seed=${r}
                        .icon=${o?.thumbnail}
                    ></ms-cover-tile>
                </span>
            `}if(e==="station")return c`
                <span class="ms-row-lead">
                    <ms-cover-tile class=${T({"ms-row-cover":!0,"ms-now-icon--playing":i})} station .seed=${r}></ms-cover-tile>
                </span>
            `;const n=s?c`<span class=${T({"ms-row-icon":!0,"ms-now-icon":!0,"ms-now-icon--playing":i})}>${mi}</span>`:c`<span class="ms-row-icon ms-row-icon--play">${t.available&&!this.search?Ss:mi}</span>`;return c`<span class="ms-row-lead rl-row rl-nowrap">${n}</span>`}};Dt([p({attribute:!1})],Lt.prototype,"items",2);Dt([p({type:Boolean})],Lt.prototype,"compact",2);Dt([p({type:Boolean})],Lt.prototype,"stay",2);Dt([p({type:Boolean})],Lt.prototype,"search",2);Dt([p({attribute:!1})],Lt.prototype,"context",2);Dt([p({attribute:!1})],Lt.prototype,"from",2);Dt([p({attribute:"playlist-id"})],Lt.prototype,"playlistId",2);Dt([p({type:Boolean})],Lt.prototype,"windowed",2);Dt([p({attribute:!1})],Lt.prototype,"reveal",2);Dt([B(".ms-row-scroller")],Lt.prototype,"_scroller",2);Lt=Dt([R("ms-item-list")],Lt);const $6=new Intl.Collator(void 0,{sensitivity:"base"});function C6(t,e){const s=new Set(t.tags);return e.filter(i=>i.ref!==t.ref).map(i=>({other:i,shared:i.tags.filter(r=>s.has(r)).length,sameCountry:t.country!==void 0&&i.country===t.country})).filter(({shared:i,sameCountry:r})=>i>0||r).sort((i,r)=>r.shared-i.shared||Number(r.sameCountry)-Number(i.sameCountry)||$6.compare(i.other.name,r.other.name)).map(({other:i})=>i)}function ga(t){const[e]=t.tags,{country:s}=t;if(!(e===void 0&&s===void 0))return{...e===void 0?{}:{genre:e},...s===void 0?{}:{country:s}}}var k6=Object.defineProperty,S6=Object.getOwnPropertyDescriptor,Hs=(t,e,s,i)=>{for(var r=i>1?void 0:i?S6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&k6(e,s,r),r};const L6={"ms-row":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-m":!0},jd={regular:52,compact:60},A6=t=>t.radio;let Ze=class extends I{constructor(){super(...arguments),this.stations=[],this.compact=!1,this.stay=!1,this.results=!1,this._currentRef=new x(this,mp),this._status=new x(this,Bs),this._notes=new x(this,A6)}_handleClick(t){const e=t.target;if(e.closest("ms-item-actions"))return;const s=e.closest(".ms-row")?.dataset.ref;if(!s)return;const i=this.context??{kind:"list",refs:this.stations.map(r=>r.ref)};El(s,this.stay?{stay:!0,context:i}:{context:i,from:"stations"})}render(){const t=this.compact?jd.compact:jd.regular;return c`
            <div
                class=${T({"ms-station-list":!0,"ms-rows--compact":this.compact})}
                style=${Y({"--ms-row-h":`${t}px`})}
                role="list"
                @click=${this._handleClick}
            >
                ${St(this.stations,e=>e.ref,e=>this._renderRow(e))}
            </div>
        `}_detail(t){this._notes.value;const e=Rf(tp(w.getState(),t.id));return e||(this.results?[t.kept?"In your stations":void 0,t.subtitle,t.format].filter(Boolean).join(" · "):t.subtitle)}_renderRow(t){const e=t.ref===this._currentRef.value,s=e&&this._status.value==="playing",i=this._detail(t);return c`
            <div
                class=${T({...L6,"ms-row--current":e})}
                data-ref=${t.ref}
                title=${t.name}
                role="listitem"
                aria-current=${e?"true":C}
            >
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <ms-cover-tile class=${T({"ms-row-cover":!0,"ms-now-icon--playing":s})} station .seed=${t.name}></ms-cover-tile>
                    ${this.compact?c`
                            <div class="rl-column rl-width-fill">
                                <button class="ms-row-main rl-text-truncate">${t.name}</button>
                                <span class="rl-text-s rl-text-truncate ms-text-muted">${i}</span>
                            </div>
                        `:c`
                            <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                                <button class="ms-row-main rl-text-truncate rl-width-fill">${t.name}</button>
                                <span class="rl-text-truncate rl-width-fill ms-text-muted">${i}</span>
                            </div>
                        `}
                </div>
                <ms-item-actions show="more" .ref=${t.ref} label=${t.name}></ms-item-actions>
            </div>
        `}};Hs([p({attribute:!1})],Ze.prototype,"stations",2);Hs([p({type:Boolean})],Ze.prototype,"compact",2);Hs([p({type:Boolean})],Ze.prototype,"stay",2);Hs([p({attribute:!1})],Ze.prototype,"context",2);Hs([p({type:Boolean})],Ze.prototype,"results",2);Ze=Hs([R("ms-station-list")],Ze);var T6=Object.defineProperty,E6=Object.getOwnPropertyDescriptor,Pn=(t,e,s,i)=>{for(var r=i>1?void 0:i?E6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&T6(e,s,r),r};let yi=class extends I{constructor(){super(...arguments),this.ref="",this.compact=!1,this.sheet=!1,this._kept=new x(this,Fs)}_handleListClick(t){const e=t.target;this.sheet&&e.closest(".ms-row")&&!e.closest("ms-item-actions")&&w.dispatch(me())}_handleFindMore(){const t=di(w.getState(),this.ref),e=t&&ga(t);e&&(this.sheet&&w.dispatch(me()),U(Be({view:"stations",filter:e}),{dive:!0}))}render(){this._kept.value;const t=di(w.getState(),this.ref);if(!t||!ga(t))return c`<p class="ms-text-muted rl-padding-x-m">A station added by its link has no genre or country to find others by.</p>`;const e=C6(t,this._kept.value);return c`
            ${this.sheet?c`
                    <div class="rl-column rl-gap-xs ms-sheet-head">
                        <h2 class="rl-text-l rl-font-bold rl-text-truncate">More like ${t.name}</h2>
                        <p class="rl-text-m rl-text-truncate ms-text-muted">Your stations that share a genre or the country</p>
                    </div>
                `:C}
            <div class="rl-column rl-gap-s">
                ${e.length>0?c`<ms-station-list .stations=${e} ?compact=${this.compact} ?stay=${!this.sheet} @click=${this._handleListClick}></ms-station-list>`:c`<p class="ms-text-muted rl-padding-x-m">None of your stations share a genre or the country with this one yet.</p>`}
                <div class="ms-nav-list" role="list">
                    <button class="ms-row ms-nav-row rl-row rl-nowrap rl-gap-m rl-padding-x-m" role="listitem" @click=${this._handleFindMore}>
                        <span class="ms-row-icon">${Ls}</span>
                        <span class="ms-row-main rl-text-truncate rl-width-fill">Find more online</span>
                        <span class="ms-row-icon ms-text-muted">${ie}</span>
                    </button>
                </div>
            </div>
        `}};Pn([p()],yi.prototype,"ref",2);Pn([p({type:Boolean})],yi.prototype,"compact",2);Pn([p({type:Boolean})],yi.prototype,"sheet",2);yi=Pn([R("ms-more-like-this")],yi);const R6=1440*60*1e3,P6=6;function M6(t,e){const s=Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()),i=Date.UTC(e.getFullYear(),e.getMonth(),e.getDate());return Math.round((i-s)/R6)}function O6(t,e,s){const i=new Date(t),r=new Date(e),n=M6(i,r);if(n<=0)return i.toLocaleTimeString(s,{hour:"2-digit",minute:"2-digit"});if(n===1)return"Yesterday";if(n<=P6)return i.toLocaleDateString(s,{weekday:"short"});const o=i.getFullYear()===r.getFullYear();return i.toLocaleDateString(s,o?{day:"numeric",month:"short"}:{day:"numeric",month:"short",year:"numeric"})}var I6=Object.defineProperty,z6=Object.getOwnPropertyDescriptor,rs=(t,e,s,i)=>{for(var r=i>1?void 0:i?z6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&I6(e,s,r),r};const xo={"ms-row":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-m":!0},Ud={regular:44,compact:56},F6=4;let _e=class extends I{constructor(){super(),this.rows=[],this.compact=!1,this.viewKey="",this.stay=!1,this._atEnd=!0,this._status=new x(this,Bs),this._viewport=new kl(this,()=>({count:this.rows.length,rowHeight:this._rowHeight})),this._viewport.scrollTop=Number.POSITIVE_INFINITY}willUpdate(t){t.has("viewKey")&&(this._atEnd=!0,this._viewport.scrollTop=Number.POSITIVE_INFINITY)}updated(){const t=this._scroller;t&&(this._viewport.attach(t),this._atEnd&&(t.scrollTop=t.scrollHeight))}get _rowHeight(){return this.compact?Ud.compact:Ud.regular}_handleScroll(){this._viewport.handleScroll();const t=this._scroller;t&&(this._atEnd=t.scrollHeight-t.scrollTop-t.clientHeight<=F6)}_handleLatest(){this._atEnd=!0,this._scroller&&(this._scroller.scrollTop=this._scroller.scrollHeight)}_handleClick(t){const e=t.target;if(t.defaultPrevented||e.closest("ms-item-actions"))return;const s=e.closest(".ms-row"),{track:i,ref:r}=s?.dataset??{},n={stay:this.stay,from:"recent"};i?Sl(i,n):r&&K(r)?.kind==="video"?tm(r,n):r&&El(r,n)}_renderRow(t,e,s,i){const r=O6(t.playedAt,s);if(t.kind==="station")return this._renderStation(t,t.station,e,r,i);if(t.kind==="video")return this._renderVideo(t,t.video,e,r,i);const{track:n}=t,o=t.current?c`<span class=${T({"ms-row-icon":!0,"ms-now-icon":!0,"ms-now-icon--playing":i})}>${mi}</span>`:c`<span class="ms-row-icon ms-row-icon--play">${Ss}</span>`,a=c`<ms-item-actions show="more" .ref=${ut(n.id)} label=${n.title}></ms-item-actions>`,l=T({...xo,"ms-row--current":t.current});return this.compact?c`
                <div class=${l} data-track=${n.id} title=${n.path} role="listitem" aria-posinset=${e} aria-setsize=${this.rows.length} aria-current=${t.current?"true":C}>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <span class="ms-row-lead rl-row rl-nowrap">${o}</span>
                        <div class="rl-column rl-width-fill">
                            <button class="ms-row-main rl-text-truncate">${n.title}</button>
                            <span class="rl-text-s rl-text-truncate ms-text-muted">${[n.artist,r].filter(Boolean).join(" · ")}</span>
                        </div>
                    </div>
                    ${a}
                </div>
            `:c`
            <div class=${l} data-track=${n.id} title=${n.path} role="listitem" aria-posinset=${e} aria-setsize=${this.rows.length} aria-current=${t.current?"true":C}>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class="ms-row-lead rl-row rl-nowrap">${o}</span>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <button class="ms-row-main rl-text-truncate rl-width-fill">${n.title}</button>
                        <span class="rl-text-truncate rl-width-fill ms-text-muted">${n.artist??"–"}</span>
                        <span class="rl-text-truncate rl-width-fill ms-text-muted">${n.album??"–"}</span>
                    </div>
                </div>
                <div class="rl-row rl-nowrap rl-gap-m">
                    <span class="ms-row-when rl-text-m ms-text-muted">${r}</span>
                    ${a}
                </div>
            </div>
        `}_renderStation(t,e,s,i,r){const n=T({...xo,"ms-row--current":t.current}),o=c`
            <span class="ms-row-lead">
                <ms-cover-tile class=${T({"ms-row-cover":!0,"ms-now-icon--playing":t.current&&r})} station .seed=${e.name}></ms-cover-tile>
            </span>
        `,a=c`<ms-item-actions show="more" .ref=${e.ref} label=${e.name}></ms-item-actions>`;return this.compact?c`
                <div class=${n} data-ref=${e.ref} title=${e.name} role="listitem" aria-posinset=${s} aria-setsize=${this.rows.length} aria-current=${t.current?"true":C}>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        ${o}
                        <div class="rl-column rl-width-fill">
                            <button class="ms-row-main rl-text-truncate">${e.name}</button>
                            <span class="rl-text-s rl-text-truncate ms-text-muted">${["Live radio",i].join(" · ")}</span>
                        </div>
                    </div>
                    ${a}
                </div>
            `:c`
            <div class=${n} data-ref=${e.ref} title=${e.name} role="listitem" aria-posinset=${s} aria-setsize=${this.rows.length} aria-current=${t.current?"true":C}>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    ${o}
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <button class="ms-row-main rl-text-truncate rl-width-fill">${e.name}</button>
                        <span class="rl-text-truncate rl-width-fill ms-text-muted">Live radio</span>
                        <span class="rl-text-truncate rl-width-fill ms-text-muted">${e.subtitle}</span>
                    </div>
                </div>
                <div class="rl-row rl-nowrap rl-gap-m">
                    <span class="ms-row-when rl-text-m ms-text-muted">${i}</span>
                    ${a}
                </div>
            </div>
        `}_renderVideo(t,e,s,i,r){const n=T({...xo,"ms-row--current":t.current}),o=c`
            <span class="ms-row-lead">
                <ms-cover-tile class=${T({"ms-row-cover":!0,"ms-now-icon--playing":t.current&&r})} video .seed=${e.title} .icon=${e.thumbnail}></ms-cover-tile>
            </span>
        `,a=c`<ms-item-actions show="more" .ref=${e.ref} label=${e.title}></ms-item-actions>`;return this.compact?c`
                <div class=${n} data-ref=${e.ref} title=${e.title} role="listitem" aria-posinset=${s} aria-setsize=${this.rows.length} aria-current=${t.current?"true":C}>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        ${o}
                        <div class="rl-column rl-width-fill">
                            <button class="ms-row-main rl-text-truncate">${e.title}</button>
                            <span class="rl-text-s rl-text-truncate ms-text-muted">${[e.artist??e.channel,i].filter(Boolean).join(" · ")}</span>
                        </div>
                    </div>
                    ${a}
                </div>
            `:c`
            <div class=${n} data-ref=${e.ref} title=${e.title} role="listitem" aria-posinset=${s} aria-setsize=${this.rows.length} aria-current=${t.current?"true":C}>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    ${o}
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <button class="ms-row-main rl-text-truncate rl-width-fill">${e.title}</button>
                        <span class="rl-text-truncate rl-width-fill ms-text-muted">${e.artist??"–"}</span>
                        <span class="rl-text-truncate rl-width-fill ms-text-muted">YouTube</span>
                    </div>
                </div>
                <div class="rl-row rl-nowrap rl-gap-m">
                    <span class="ms-row-when rl-text-m ms-text-muted">${i}</span>
                    ${a}
                </div>
            </div>
        `}render(){const t=this._status.value==="playing",e=this._rowHeight,{first:s,end:i}=this._viewport.range,r=Date.now();return c`
            <div class=${T({"ms-recent-list":!0,"ms-rows--compact":this.compact,"rl-column":!0})} style=${Y({"--ms-row-h":`${e}px`})}>
                <div class="ms-row-scroller rl-height-fill" @scroll=${this._handleScroll} @click=${this._handleClick}>
                    <div class="ms-row-spacer" style=${Y({height:`${this.rows.length*e}px`})}>
                        <div class="ms-row-window" role="list" style=${Y({transform:`translateY(${s*e}px)`})}>
                            ${St(this.rows.slice(s,i),n=>n.key,(n,o)=>this._renderRow(n,s+o+1,r,t))}
                        </div>
                    </div>
                </div>
                ${this._atEnd?C:c`
                    <button class="ms-latest-btn rl-row rl-nowrap rl-gap-xs" @click=${this._handleLatest}>
                        ${vb}
                        Latest
                    </button>
                `}
            </div>
        `}};rs([p({attribute:!1})],_e.prototype,"rows",2);rs([p({type:Boolean})],_e.prototype,"compact",2);rs([p({attribute:"view-key"})],_e.prototype,"viewKey",2);rs([p({type:Boolean})],_e.prototype,"stay",2);rs([D()],_e.prototype,"_atEnd",2);rs([B(".ms-row-scroller")],_e.prototype,"_scroller",2);_e=rs([R("ms-recent-list")],_e);var D6=Object.defineProperty,B6=Object.getOwnPropertyDescriptor,qs=(t,e,s,i)=>{for(var r=i>1?void 0:i?B6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&D6(e,s,r),r};const N6={shuffle:{label:"Shuffle",short:"Shuffle"},playlist:{label:"Playlist",short:"Playlist"},folder:{label:"This folder",short:"Folder"},stations:{label:"Stations",short:"Stations"},videos:{label:"Videos",short:"Videos"},artist:{label:"Artist",short:"Artist"},channel:{label:"Channel",short:"Channel"},similar:{label:"More like this",short:"More like this"},playlists:{label:"Playlists",short:"Lists"},favorites:{label:"Favorites",short:"Favs"},recent:{label:"Recent",short:"Recent"}},em=[],V6={kind:"shuffle"},j6=N([xn],t=>t?t.refs.map(e=>({ref:e})):em),U6=N([nl],({favorites:t,others:e})=>[...t,...e].map(s=>({ref:s.ref}))),H6=N([nl],({context:t})=>t),q6=N([Le],t=>t.map(e=>({ref:e.ref}))),Y6=N([Iy],t=>t?t.videos.map(e=>({ref:e.ref})):em),Hd=t=>t.map(e=>({kind:"track",track:e}));function W6(t){return`${t.toLocaleString()} ${t===1?"track":"tracks"}`}function sm(t){return t.by==="artist"?`by ${t.label}`:`from ${t.label}`}function K6(t){return t?`No favorites ${sm(t)} yet`:"No favorites yet"}function X6(t){return t?`Nothing ${sm(t)} played yet`:"Nothing played yet"}let Qe=class extends I{constructor(){super(...arguments),this.compact=!1,this._tab=f6(sessionStorage),this._favoritesScope="narrowed",this._recentScope="all",this._confirmingClear=!1,this._now=new x(this,ne),this._shuffle=new x(this,xn),this._shuffleItems=new x(this,j6),this._playedFrom=new x(this,ry),this._playedPlaylist=new x(this,Dy),this._stationItems=new x(this,U6),this._stationsContext=new x(this,H6),this._videoItems=new x(this,q6),this._videoFolderItems=new x(this,Y6),this._siblings=new x(this,My),this._albums=new x(this,Oy),this._channel=new x(this,zy),this._playlists=new x(this,Fy),this._favorites=new x(this,Up),this._narrowedFavorites=new x(this,Vy),this._favoritesNarrowing=new x(this,jp),this._favoriteStations=new x(this,Yh),this._recent=new x(this,pl),this._narrowedRecent=new x(this,Ny),this._recentNarrowing=new x(this,Vp),this._stored=new x(this,Fp),this._awaitsListing=new x(this,zp)}_select(t){this._tab=t,m6(sessionStorage,t)}get _shuffled(){return this._shuffle.value!==void 0&&this._now.value?.kind!=="station"}get _tabOptions(){return{shuffled:this._shuffle.value!==void 0,playlist:this._playedPlaylist.value!==void 0}}willUpdate(){const t=this._playedFrom.value;t&&g6(t.id)&&(this._select(t.tab),t.tab==="favorites"&&(this._favoritesScope="all"));const e=this._shuffle.value;e&&this._shuffled&&v6(sessionStorage,e.id)&&this._select("shuffle")}_handleKeydown(t){const e=this._now.value;if(!e)return;const s=va(e.kind,this._tabOptions),i=s.indexOf(Id(this._tab,e.kind,this._tabOptions)),r=t.key==="ArrowRight"?i+1:t.key==="ArrowLeft"?i-1:t.key==="Home"?0:t.key==="End"?s.length-1:void 0;r!==void 0&&(t.preventDefault(),this._select(s[(r+s.length)%s.length]),this.updateComplete.then(()=>this.querySelector("[role=tab][aria-selected=true]")?.focus()))}_handleAskClear(){this._confirmingClear=!0}_handleCancelClear(){this._confirmingClear=!1}_handleClear(){w.dispatch(Ip()),this._confirmingClear=!1}render(){const t=this._now.value;if(!t)return C;const e=Id(this._tab,t.kind,this._tabOptions);return c`
            <div class="ms-sense rl-column">
                <div class="ms-sense-strip rl-row rl-nowrap rl-gap-xs" role="tablist" aria-label="What to play next" @keydown=${this._handleKeydown}>
                    ${va(t.kind,this._tabOptions).map(s=>this._renderTab(s,s===e,t))}
                </div>
                <div class="ms-sense-panel rl-column rl-height-fill" role="tabpanel" id="ms-sense-panel" aria-labelledby="ms-sense-tab-${e}">
                    ${this._renderPanel(e,t)}
                </div>
            </div>
        `}_renderTab(t,e,s){const i=N6[t],r=t==="artist"&&s.kind==="track"?s.track.artist:t==="channel"&&s.kind==="video"?s.video.channel:void 0,o=(t==="playlist"?this._playedPlaylist.value?.name:void 0)??(r&&!this.compact?r:this.compact?i.short:i.label);return c`
            <button
                class=${T({"ms-sense-tab":!0,"ms-sense-tab--selected":e})}
                role="tab"
                id="ms-sense-tab-${t}"
                aria-selected=${e?"true":"false"}
                aria-controls="ms-sense-panel"
                tabindex=${e?"0":"-1"}
                @click=${()=>this._select(t)}
            ><span class="rl-text-truncate">${o}</span></button>
        `}_renderPanel(t,e){switch(t){case"shuffle":return this._renderShuffle(e);case"playlist":return this._renderPlayedPlaylist(e);case"folder":return e.kind==="track"?this._renderFolder(e.track):e.kind==="video"?this._renderVideoFolder(e):C;case"stations":return this._renderStations(e);case"videos":return this._renderVideos(e);case"artist":return e.kind==="track"?this._renderArtist(e.track):C;case"channel":return e.kind==="video"?this._renderChannel(e.video.channel):C;case"similar":return this._renderSimilar(e);case"playlists":return this._renderPlaylists();case"favorites":return e.kind==="station"?this._renderFavoriteStations():this._renderFavorites();case"recent":return this._renderRecent()}}_renderTrackList(t,e,s){return c`
            <ms-folder-view
                class="rl-height-fill"
                .rows=${t}
                ?compact=${this.compact}
                view-key=${e}
                reveal=${s.id}
                stay
            ></ms-folder-view>
        `}_renderItems(t){return c`
            <div class="rl-scroll rl-height-fill">
                <ms-item-list .items=${t} ?compact=${this.compact} stay></ms-item-list>
            </div>
        `}_renderEmpty(t,e){return c`
            <div class="rl-column rl-align-center rl-gap-s rl-padding-x-m rl-padding-y-xl">
                <p class="rl-font-bold">${t}</p>
                <p class="ms-text-muted ms-sense-empty">${e}</p>
            </div>
        `}_renderWholeList(t,e,s,i){return c`
            <ms-item-list
                class="rl-height-fill"
                .items=${t}
                .context=${s}
                .reveal=${Dp(e)}
                playlist-id=${i??C}
                ?compact=${this.compact}
                windowed
                stay
            ></ms-item-list>
        `}_renderShuffle(t){return this._renderWholeList(this._shuffleItems.value,t,V6)}_renderPlayedPlaylist(t){const e=this._playedPlaylist.value;return e?e.entries.length===0?this._renderEmpty("Nothing in this playlist","Use ⋯ › Add to playlist to put something in it."):this._renderWholeList(e.entries,t,ti(e),e.id):C}_renderStations(t){const e=this._stationItems.value;return e.length===0?this._renderEmpty("No stations of your own yet","Stations you add show up here, as in Radio."):this._renderWholeList(e,t,this._stationsContext.value)}_renderVideos(t){const e=this._videoItems.value;return e.length===0?this._renderEmpty("No videos yet","Videos you add show up here, as in YouTube."):this._renderWholeList(e,t)}_renderVideoFolder(t){return this._renderWholeList(this._videoFolderItems.value,t)}_renderFolder(t){return this._renderTrackList(Hd(this._siblings.value),`sense/folder/${t.folderKey}`,t)}_renderArtist(t){const e=this._albums.value;if(e.length===0)return this._renderEmpty("No artist known for this track","A file named “Artist - Title” gives its artist. Reading the tags will find more.");const s=e.flatMap(i=>[{kind:"heading",key:i.key,title:[i.year,i.name].filter(r=>r!==void 0).join(" · "),detail:W6(i.tracks.length)},...Hd(i.tracks)]);return this._renderTrackList(s,`sense/artist/${t.artist?.toLowerCase()??""}`,t)}_renderChannel(t){const e=this._channel.value;return e.length===0?this._renderEmpty(`No other videos from ${t}`,"Videos you add from this channel show up here."):this._renderItems(e.map(s=>({ref:s.ref})))}_renderSimilar(t){return t.kind!=="station"?C:c`
            <div class="rl-scroll rl-height-fill">
                <div class="rl-padding-y-s">
                    <ms-more-like-this .ref=${t.station.ref} ?compact=${this.compact}></ms-more-like-this>
                </div>
            </div>
        `}_renderPlaylists(){const t=this._playlists.value;return t.length===0?this._renderEmpty("Not in a playlist yet","Use ⋯ › Add to playlist to put it in one. Each playlist it is in shows up here."):c`
            <div class="rl-scroll rl-height-fill">
                <div class="rl-column rl-gap-l rl-padding-y-s">
                    ${St(t,e=>e.id,e=>c`
                        <section class="rl-column rl-gap-xs" aria-labelledby="ms-sense-list-${e.id}">
                            <h3 id="ms-sense-list-${e.id}" class="ms-section-title rl-row rl-nowrap rl-gap-s rl-text-s rl-padding-x-m">
                                <span class="rl-font-bold rl-text-uppercase rl-text-truncate">${e.name}</span>
                                <span class="ms-text-muted">${ul(e)}</span>
                            </h3>
                            <ms-item-list
                                .items=${e.entries}
                                .context=${ti(e)}
                                playlist-id=${e.id}
                                ?compact=${this.compact}
                                stay
                            ></ms-item-list>
                        </section>
                    `)}
                </div>
            </div>
        `}_renderFavorites(){const t=this._favoritesNarrowing.value,e=t?this._favoritesScope:"all",s=t?this._renderChips(t,e,["narrowed","all"],"All favorites",n=>{this._favoritesScope=n}):C,i=e==="narrowed"?this._narrowedFavorites.value:this._favorites.value,r=i.length>0?this._renderItems(i):this._renderEmpty(K6(e==="narrowed"?t:void 0),"Tap the heart to add one.");return c`
            ${A(t,()=>c`<div class="ms-chips rl-row rl-gap-s rl-padding-x-m rl-padding-y-s">${s}</div>`)}
            ${r}
        `}_renderFavoriteStations(){const t=this._favoriteStations.value;return t.length===0?this._renderEmpty("No favorite stations yet","Tap the heart to add one."):this._renderItems(t.map(e=>({ref:e})))}_renderRecent(){const t=this._recentNarrowing.value,e=t?this._recentScope:"all",s=e==="narrowed"?this._narrowedRecent.value:this._recent.value,i=this._stored.value>0,r=this._awaitsListing.value,n=s.length>0?c`<ms-recent-list class="rl-height-fill" .rows=${s} ?compact=${this.compact} view-key=${e==="all"?"all":t?.label??""} stay></ms-recent-list>`:r?C:this._renderEmpty(X6(e==="narrowed"?t:void 0),"What you play shows up here once you’ve listened for 15 seconds, or 30 to a station.");let o=C;return this._confirmingClear&&i?o=c`<div class="rl-column rl-gap-s rl-padding-x-m rl-padding-y-s">${Kf(this._handleCancelClear,this._handleClear,"s")}</div>`:(t||i)&&(o=c`
                <div class="ms-chips rl-row rl-nowrap rl-gap-s rl-padding-x-m rl-padding-y-s">
                    <div class="rl-row rl-gap-s rl-width-fill">
                        ${t?this._renderChips(t,e,["all","narrowed"],"All recent",a=>{this._recentScope=a}):C}
                    </div>
                    ${A(i,()=>c`<wa-button size="s" @click=${this._handleAskClear}>Clear</wa-button>`)}
                </div>
            `),c`${o}${A(r,()=>c`<ms-scan-status></ms-scan-status>`)}${n}`}_renderChips(t,e,s,i,r){const n={narrowed:t.label,all:i};return c`
            <div class="rl-row rl-gap-s" role="radiogroup">
                ${s.map(o=>c`
                    <button
                        class=${T({"ms-chip":!0,"ms-chip--on":o===e})}
                        role="radio"
                        aria-checked=${o===e?"true":"false"}
                        @click=${()=>r(o)}
                    ><span class="rl-text-truncate">${n[o]}</span></button>
                `)}
            </div>
        `}};qs([p({type:Boolean})],Qe.prototype,"compact",2);qs([D()],Qe.prototype,"_tab",2);qs([D()],Qe.prototype,"_favoritesScope",2);qs([D()],Qe.prototype,"_recentScope",2);qs([D()],Qe.prototype,"_confirmingClear",2);Qe=qs([R("ms-sense-tabs")],Qe);var G6=Object.defineProperty,J6=Object.getOwnPropertyDescriptor,im=(t,e,s,i)=>{for(var r=i>1?void 0:i?J6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&G6(e,s,r),r};const Z6={"ms-now":!0,"rl-column":!0,"rl-gap-s":!0};let wa=class extends I{constructor(){super(...arguments),this.compact=!1,this._player=new x(this,Ds),this._station=new x(this,vp),this._order=new x(this,Vs)}_handlePrevious(){w.dispatch(kn())}_handleNext(){w.dispatch(fi())}render(){const t=this._station.value;if(!t)return C;const e=this._player.value,{previous:s,next:i}=this._order.value;return c`
            <section class=${T({...Z6,"ms-now--compact":this.compact})} aria-label="Now playing">
                <div class="ms-now-panel ms-now-cover ms-cover rl-column">
                    <ms-cover-tile class="rl-height-fill" station .seed=${t.name}></ms-cover-tile>
                    <div class="ms-now-controls rl-column rl-gap-xs rl-padding-x-m rl-padding-y-s">
                        <p class="ms-now-meter rl-row rl-nowrap rl-gap-s rl-justify-center">
                            ${A(e.status==="playing",()=>c`<span class="ms-live-badge rl-text-s rl-font-bold rl-text-uppercase">Live</span>`)}
                            <span class="rl-text-truncate ms-text-muted" role="status">${Ef(e)}</span>
                        </p>
                        <div class="ms-now-transport rl-grid rl-gap-s">
                            <span></span>
                            <div class="rl-row rl-nowrap rl-gap-l">
                                <button class="ms-icon-btn ms-skip-btn" @click=${this._handlePrevious} ?disabled=${!s} aria-label="Previous station">${yl}</button>
                                <ms-play-button large></ms-play-button>
                                <button class="ms-icon-btn ms-skip-btn" @click=${this._handleNext} ?disabled=${!i} aria-label="Next station">${bl}</button>
                            </div>
                            ${A(!this.compact,()=>c`<ms-volume-control></ms-volume-control>`)}
                        </div>
                    </div>
                </div>
                ${Al(t.name,t.subtitle||void 0,t.ref)}
                ${A(e.status==="error",()=>c`<div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${Ob}</div>`)}
            </section>
        `}};im([p({type:Boolean})],wa.prototype,"compact",2);wa=im([R("ms-station-now-playing")],wa);var Q6=Object.defineProperty,t5=Object.getOwnPropertyDescriptor,Rl=(t,e,s,i)=>{for(var r=i>1?void 0:i?t5(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&Q6(e,s,r),r};const e5={"ms-now":!0,"rl-column":!0,"rl-gap-s":!0};let Nr=class extends I{constructor(){super(...arguments),this.compact=!1,this._player=new x(this,Ds),this._video=new x(this,gp),this._shuffle=new x(this,xn)}updated(){this._stage&&this.isConnected&&vs().dock(this._stage)}disconnectedCallback(){super.disconnectedCallback(),this._stage&&vs().undock(this._stage)}render(){const t=this._video.value;if(!t)return C;const e=this._player.value,s=e.status==="error"?e6[e.error??"playback-failed"]??Xf:void 0;return c`
            <section class=${T({...e5,"ms-now--compact":this.compact})} aria-label="Now playing">
                <div class="ms-now-panel ms-now-video rl-frame">
                    <div class="ms-video-stage" role="img" aria-label="The video, ${t.title}"></div>
                    ${A(e.status==="idle"||e.status==="error",()=>c`<ms-play-button large></ms-play-button>`)}
                </div>
                ${Al(t.title,t.artist??t.channel,t.ref,Gf(this._shuffle.value!==void 0))}
                ${A(s,()=>c`<div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${s}</div>`)}
            </section>
        `}};Rl([p({type:Boolean})],Nr.prototype,"compact",2);Rl([B(".ms-video-stage")],Nr.prototype,"_stage",2);Nr=Rl([R("ms-video-now-playing")],Nr);var s5=Object.defineProperty,i5=Object.getOwnPropertyDescriptor,rm=(t,e,s,i)=>{for(var r=i>1?void 0:i?i5(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&s5(e,s,r),r};let ya=class extends I{constructor(){super(...arguments),this._now=new x(this,ne),this._recent=new x(this,pl),this._awaitsListing=new x(this,zp),this._stored=new x(this,Fp),this._awaitingLibrary=new x(this,oy),this._connection=new x(this,Yt),this._compact=new ks(this,Ii),this._sideBySide=new ks(this,Q4),this._confirmingClear=!1}updated(){this._connection.value==="connected"&&w.dispatch(hi())}_handleAskClear(){this._confirmingClear=!0}_handleCancelClear(){this._confirmingClear=!1}_handleClear(){w.dispatch(Ip()),this._confirmingClear=!1}render(){const t=this._now.value;return c`
            <div class="ms-player rl-column">
                <ms-page-title .heading=${"Player"}></ms-page-title>
                ${t?this._sideBySide.matches?this._renderSideBySide(t):this._renderStacked(t):this._awaitingLibrary.value?this._renderLoading():this._renderNothing()}
            </div>
        `}_renderStacked(t){const e=this._compact.matches;return c`
            <div class="ms-player-body rl-column rl-gap-l rl-padding-x-m rl-padding-y-m rl-height-fill rl-scroll">
                ${this._renderTop(t,e)}
                <ms-sense-tabs class="ms-sense-host rl-height-fill" ?compact=${e}></ms-sense-tabs>
            </div>
        `}_renderSideBySide(t){return c`
            <div class="ms-player-body ms-player-side rl-row rl-nowrap rl-align-stretch rl-gap-l rl-padding-x-m rl-padding-y-xs rl-height-fill">
                <div class="ms-player-now rl-scroll">${this._renderTop(t,!0)}</div>
                <ms-sense-tabs class="ms-sense-host rl-width-fill" compact></ms-sense-tabs>
            </div>
        `}_renderTop(t,e){switch(t.kind){case"track":return c`<ms-now-playing ?compact=${e}></ms-now-playing>`;case"video":return c`<ms-video-now-playing ?compact=${e}></ms-video-now-playing>`;case"station":return c`<ms-station-now-playing ?compact=${e}></ms-station-now-playing>`}}_renderLoading(){return c`<p class="ms-text-muted rl-text-center rl-padding-y-2xl" role="status">Loading your library…</p>`}_renderNothing(){const t=this._recent.value,e=this._awaitsListing.value,s=this._stored.value>0;return t.length===0&&!e?c`<div class="rl-column rl-height-fill">${ve("Nothing playing")}</div>`:c`
            <div class="ms-player-body rl-column rl-gap-m rl-padding-y-m rl-height-fill">
                <p class="ms-text-muted rl-text-center rl-padding-x-m rl-padding-y-l">Nothing playing</p>
                <section class="ms-player-recent rl-column rl-height-fill" aria-labelledby="ms-player-recent">
                    <div class="rl-row rl-nowrap rl-gap-s rl-padding-x-m rl-padding-y-xs">
                        <h2 id="ms-player-recent" class="ms-section-title rl-width-fill rl-text-s rl-font-bold rl-text-uppercase ms-text-muted">Recent</h2>
                        ${A(s&&!this._confirmingClear,()=>c`<wa-button size="s" @click=${this._handleAskClear}>Clear</wa-button>`)}
                    </div>
                    ${A(s&&this._confirmingClear,()=>c`
                        <div class="rl-column rl-gap-s rl-padding-x-m rl-padding-y-s">${Kf(this._handleCancelClear,this._handleClear,"s")}</div>
                    `)}
                    ${A(e,()=>c`<ms-scan-status></ms-scan-status>`)}
                    ${A(t.length>0,()=>c`<ms-recent-list class="rl-height-fill" .rows=${t} ?compact=${this._compact.matches} stay></ms-recent-list>`)}
                </section>
            </div>
        `}};rm([D()],ya.prototype,"_confirmingClear",2);ya=rm([R("ms-player-page")],ya);const qd=new WeakSet;function Pl(t){if(!(t.reveal===void 0||qd.has(t)))return qd.add(t),t.reveal}function Ml(t,e){if(!t||!e)return;const s=t.getBoundingClientRect(),{top:i,bottom:r}=e.getBoundingClientRect();i>=s.top&&r<=s.bottom||(t.scrollTop+=i-s.top-(s.height-(r-i))/2)}var r5=Object.defineProperty,n5=Object.getOwnPropertyDescriptor,Ol=(t,e,s,i)=>{for(var r=i>1?void 0:i?n5(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&r5(e,s,r),r};let Vr=class extends I{constructor(){super(...arguments),this.route={page:"playlists"},this._playlists=new x(this,is),this._inputs=new x(this,Rn),this._connection=new x(this,Yt),this._compact=new ks(this,Ii)}get _playlistId(){return this.route.playlistId}updated(t){if(this._connection.value==="connected"&&w.dispatch(hi()),!t.has("route")||this.route.playlistId!==void 0)return;const e=Pl(this.route);e!==void 0&&Ml(this._body,this.querySelector(`[data-playlist="${CSS.escape(e)}"]`))}_handleOpen(t){const e=t.currentTarget.dataset.playlist;e&&Na(ue(e),this._playlistId===void 0?0:1)}_handleBack(){Ai(ue())}_handleMenu(){const t=this._playlistId;t&&w.dispatch(Nt({kind:"playlist-menu",playlistId:t}))}_handleConnect(){ss(sn("library"))}_handlePlay(){const t=Ht(w.getState(),this._playlistId);if(!t)return;const e=t.entries.map(i=>i.ref),s=w6(e,i=>nt(w.getState(),i).available);s&&(w.dispatch(fp()),w.dispatch(ui({ref:s,context:ti(t),from:Nd(t)})),U("/player"))}_handleShuffle(){const t=Ht(w.getState(),this._playlistId);t&&(w.dispatch(ml({refs:t.entries.map(e=>e.ref),from:ti(t)})),U("/player"))}render(){const t=this._playlistId;return this._compact.matches?t===void 0?this._renderList():this._renderOpen(t):c`
            <div class="ms-playlists rl-row rl-nowrap">
                <div class="ms-column rl-height-fill">${this._renderList()}</div>
                <div class="rl-width-fill rl-height-fill">
                    ${t===void 0?c`<div class="ms-playlists rl-column">${ve("Pick a playlist")}</div>`:this._renderOpen(t)}
                </div>
            </div>
        `}_renderOpen(t){const e=this._playlists.value.find(s=>s.id===t);return e?this._renderPlaylist(e):this._renderMissing()}_renderList(){const t=this._playlists.value,e=t.length===1;return c`
            <div class="ms-playlists rl-column">
                ${A(this._playlistId===void 0,()=>xt({title:"Playlists"}))}
                <div class="ms-playlists-body rl-column rl-gap-0 rl-height-fill rl-scroll">
                    <div class="ms-nav-list" role="list">
                        ${St(t,s=>s.id,s=>this._renderRow(s))}
                    </div>
                    ${A(e,()=>ve("No playlists",{label:"+ New playlist",section:"playlist"}))}
                </div>
            </div>
        `}_renderRow(t){const e=kt(t),s=t.entries.length,i=t.id===this._playlistId;return c`
            <button
                class=${T({"ms-row":!0,"ms-nav-row":!0,"ms-playlist-row":!0,"ms-row--open":i,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-m":!0})}
                role="listitem"
                aria-current=${i?"true":C}
                data-playlist=${t.id}
                @click=${this._handleOpen}
            >
                <span class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class=${T({"ms-row-lead":!0,"ms-row-icon":!0,"ms-row-heart--on":e})}>${e?zi:js}</span>
                    <span class="ms-row-main rl-text-truncate rl-width-fill">${t.name}</span>
                </span>
                <span class="ms-playlist-count ms-text-muted" aria-label="${s.toLocaleString()} ${s===1?"item":"items"}">${s.toLocaleString()}</span>
                <span class="ms-row-icon">${ie}</span>
            </button>
        `}_renderPlaylist(t){this._inputs.value;const e=kt(t),{entries:s}=t,i=w.getState(),r=s.some(a=>nt(i,a.ref).available),n=s.some(a=>{const l=nt(i,a.ref);return!l.available&&l.reason==="not-connected"}),o=xt({back:{label:"Playlists",path:ue()},title:t.name,actions:A(!e,()=>c`<button class="ms-icon-btn" aria-label="Actions for ${t.name}" @click=${this._handleMenu}>${$f}</button>`)});return t.entries.length===0?c`
                <div class="ms-playlists rl-column">
                    ${o}
                    <div class="rl-column rl-height-fill rl-scroll">${ve(e?"No favorites":"Nothing in this playlist")}</div>
                </div>
            `:c`
            <div class="ms-playlists rl-column">
                ${o}
                <div class="rl-height-fill rl-scroll">
                    <div class="rl-column rl-gap-s rl-padding-x-m rl-padding-y-s">
                        <p class="rl-text-m ms-text-muted">${ul(t)}</p>
                        <div class="rl-row rl-gap-s">
                            <wa-button variant="brand" size="s" ?disabled=${!r} @click=${this._handlePlay}><span slot="start">${Ss}</span>Play</wa-button>
                            ${Cl(this._handleShuffle,!r)}
                        </div>
                    </div>
                    ${A(n&&this._connection.value!=="restoring",()=>c`
                        <div class="ms-notice rl-row rl-nowrap rl-gap-m rl-padding-m rl-radius-m ms-radio-notice" role="status">
                            <span class="rl-text-m rl-width-fill">Some tracks here are in your Dropbox, which isn’t connected.</span>
                            <wa-button size="s" @click=${this._handleConnect}>Connect</wa-button>
                        </div>
                    `)}
                    <ms-item-list
                        .items=${s}
                        .context=${ti(t)}
                        .from=${Nd(t)}
                        playlist-id=${t.id}
                        ?compact=${this._compact.matches}
                    ></ms-item-list>
                </div>
            </div>
        `}_renderMissing(){return c`
            <div class="rl-column rl-align-center rl-gap-m rl-padding-y-2xl rl-padding-x-l">
                <p class="rl-text-l rl-font-bold">This playlist doesn’t exist any more</p>
                <wa-button @click=${this._handleBack}>Back to playlists</wa-button>
            </div>
        `}};Ol([p({attribute:!1})],Vr.prototype,"route",2);Ol([B(".ms-playlists-body")],Vr.prototype,"_body",2);Vr=Ol([R("ms-playlists-page")],Vr);var o5=Object.defineProperty,a5=Object.getOwnPropertyDescriptor,Mn=(t,e,s,i)=>{for(var r=i>1?void 0:i?a5(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&o5(e,s,r),r};let bi=class extends I{constructor(){super(...arguments),this.route={page:"radio"},this.compact=!1,this._stations=new x(this,nl)}updated(t){if(!t.has("route"))return;const e=Pl(this.route);e!==void 0&&this._reveal(e)}async _reveal(t){await Promise.all([...this.querySelectorAll("ms-station-list")].map(e=>e.updateComplete)),Ml(this._body,this.querySelector(`.ms-row[data-ref="${CSS.escape(t)}"]`))}render(){const{favorites:t,others:e,context:s}=this._stations.value;return c`
            <div class="ms-radio rl-column">
                ${xt({title:"Radio"})}
                <div class="ms-radio-body rl-column rl-gap-l rl-padding-y-m rl-height-fill rl-scroll">
                    ${t.length+e.length>0?c`
                            ${this._renderSection("favorites","Favorites",t,s)}
                            ${this._renderSection("yours",t.length>0?"Other stations":"Your stations",e,s)}
                        `:ve("No radio stations",{label:"+ Add station",section:"radio"})}
                </div>
            </div>
        `}_renderSection(t,e,s,i){return s.length===0?C:c`
            <section class="rl-column rl-gap-xs" aria-labelledby="ms-radio-${t}">
                <h2 id="ms-radio-${t}" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted rl-padding-x-m">
                    ${e} · ${s.length.toLocaleString()}
                </h2>
                <ms-station-list .stations=${s} .context=${i} ?compact=${this.compact}></ms-station-list>
            </section>
        `}};Mn([p({attribute:!1})],bi.prototype,"route",2);Mn([p({type:Boolean})],bi.prototype,"compact",2);Mn([B(".ms-radio-body")],bi.prototype,"_body",2);bi=Mn([R("ms-radio-source")],bi);const l5="https://all.api.radio-browser.info/json/servers",c5=100,d5=100,u5=1e4;class jr extends Error{constructor(){super("No server of the station directory answered."),this.name="DirectoryUnavailableError"}}class h5{constructor(e){this._deps=e}async stations(e){const s=new URLSearchParams({hidebroken:"true",is_https:"true",order:"votes",reverse:"true",limit:String(c5)});e.name&&s.set("name",e.name),e.country&&s.set("countrycode",e.country),e.genre&&(s.set("tag",e.genre),s.set("tagExact","true")),e.language&&(s.set("language",e.language),s.set("languageExact","true"));const i=await this._get("/json/stations/search",s);return m5(i)}async countries(){const e=await this._get("/json/countries",new URLSearchParams({hidebroken:"true",order:"name"}));return $o(e,"iso_3166_1").filter(s=>/^[A-Z]{2}$/.test(s.key))}async genres(){return $o(await this._get("/json/tags",Yd()),"name")}async languages(){return $o(await this._get("/json/languages",Yd()),"name")}async _get(e,s){const i=await this._serverList(),r=this._preferred&&i.includes(this._preferred)?[this._preferred,...i.filter(n=>n!==this._preferred)]:i;for(const n of r){const o=await this._fetchJson(`https://${n}${e}?${s}`);if(o!==void 0)return this._preferred=n,o}throw new jr}_serverList(){return this._servers??=this._fetchJson(l5).then(e=>{const s=Array.isArray(e)?[...new Set(e.map(i=>i?.name).filter(p5))]:[];if(s.length===0)throw new jr;return f5(s,this._deps.random??Math.random)}),this._servers.catch(()=>{this._servers=void 0}),this._servers}async _fetchJson(e){try{const s=await this._deps.fetch(e,{signal:AbortSignal.timeout(u5)});return s.ok?await s.json():void 0}catch{return}}}function Yd(){return new URLSearchParams({hidebroken:"true",order:"stationcount",reverse:"true",limit:String(d5)})}function p5(t){return typeof t=="string"&&/^[a-z0-9-]+\.api\.radio-browser\.info$/.test(t)}function f5(t,e){const s=[...t];for(let i=s.length-1;i>0;i--){const r=Math.floor(e()*(i+1));[s[i],s[r]]=[s[r],s[i]]}return s}function $o(t,e){return Array.isArray(t)?t.flatMap(s=>{const i=s??{},r=typeof i[e]=="string"?i[e].trim():"",n=typeof i.stationcount=="number"?i.stationcount:0;return r&&n>0?[{key:r,count:n}]:[]}):[]}function m5(t){if(!Array.isArray(t))return[];const e=new Set;return t.flatMap(s=>{const i=v5(s);return!i||e.has(i.id)?[]:(e.add(i.id),[i])})}const Ie=t=>typeof t=="string"?t.trim():"";function Wd(t){return[...new Set(Ie(t).toLowerCase().split(",").map(e=>e.trim()).filter(Boolean))]}function v5(t){const e=t??{},s=Ie(e.stationuuid),i=ci(Ie(e.url_resolved));if(!s||e.lastcheckok!==1||i?.protocol!=="https:")return;const r=Ie(e.countrycode).toUpperCase(),n=Ie(e.codec),o=typeof e.bitrate=="number"&&e.bitrate>0?e.bitrate:void 0,a=ci(Ie(e.homepage)),[l]=Wd(e.language);return{id:s,name:Ie(e.name)||i.hostname,streams:[i.href],isHls:e.hls===1||ia(i),source:"directory",directoryId:s,.../^[A-Z]{2}$/.test(r)?{country:r}:{},tags:Wd(e.tags),...l?{language:l}:{},...n&&n.toUpperCase()!=="UNKNOWN"?{codec:n}:{},...o?{bitrate:o}:{},...a?{homepage:a.href}:{}}}let Kd;function Xd(){return Kd??=new h5({fetch:(t,e)=>fetch(t,e)}),Kd}var g5=Object.defineProperty,w5=Object.getOwnPropertyDescriptor,ns=(t,e,s,i)=>{for(var r=i>1?void 0:i?w5(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&g5(e,s,r),r};const y5=400,Co=new Map;function Gd(t,e){let s=Co.get(t);return s||(s=e(),Co.set(t,s),s.catch(()=>Co.delete(t))),s}const pr={countries:"Countries",genres:"Genres",languages:"Languages"};function ba(t){return t.charAt(0).toUpperCase()+t.slice(1)}function b5(t){return[t.genre&&ba(t.genre),t.country&&Pi(t.country),t.language&&ba(t.language)].filter(Boolean).join(" · ")}function _5(t){if(t.view==="find")return{label:"Add",path:sn("radio")};if(t.view==="stations"){const e=Object.keys(t.filter),s=e.length!==1?void 0:e[0]==="country"?"countries":e[0]==="genre"?"genres":"languages";if(s)return{label:pr[s],path:Be({view:"list",list:s})}}return{label:"Find stations online",path:Be({view:"find"})}}function x5(){return Bu().get("q")?.trim()??""}let xe=class extends I{constructor(){super(...arguments),this.view={view:"find"},this.compact=!1,this._typed="",this._query="",this._stations={state:"idle"},this._list={state:"idle"},this._kept=new x(this,Fs),this._repick={handleEvent:t=>this._handleRepick(t),capture:!0},this._request=0}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._searchTimer)}willUpdate(t){t.has("view")&&this._open()}_open(){clearTimeout(this._searchTimer);const{view:t}=this;switch(t.view){case"find":this._query=x5(),this._typed=this._query,this._search(this._query);break;case"list":this._loadList(t.list);break;case"stations":this._loadStations(t.filter);break}}_search(t){t?this._loadStations({name:t}):(this._request+=1,this._stations={state:"idle"})}async _loadStations(t){const e=++this._request;this._stations={state:"loading"};try{const s=await Gd(`stations:${JSON.stringify(t)}`,()=>Xd().stations(t));if(e!==this._request)return;w.dispatch(Xc(s)),this._stations={state:"done",value:s}}catch(s){if(!(s instanceof jr))throw s;e===this._request&&(this._stations={state:"unavailable"})}}async _loadList(t){const e=++this._request;this._list={state:"loading"};try{const s=Xd(),i=await Gd(`list:${t}`,()=>t==="countries"?s.countries():t==="genres"?s.genres():s.languages());e===this._request&&(this._list={state:"done",value:i})}catch(s){if(!(s instanceof jr))throw s;e===this._request&&(this._list={state:"unavailable"})}}_handleInput(t){this._typed=t.target.value??"";const e=this._typed.trim();e!==this._query&&(this._query=e,clearTimeout(this._searchTimer),this._searchTimer=setTimeout(()=>this._sendSearch(),y5))}_handleKeydown(t){t.key==="Enter"&&(clearTimeout(this._searchTimer),this._sendSearch())}_sendSearch(){const t=this._query,e=Be({view:"find"})+(t?`?${new URLSearchParams({q:t})}`:"");history.replaceState(history.state,"",Pt(e)),this._search(t)}_handleWay(t){const e=t.currentTarget.dataset.list;U(Be({view:"list",list:e}),{dive:!0})}_handleEntry(t){const e=t.currentTarget.dataset.key??"";if(this.view.view!=="list"||!e)return;const s=this.view.list==="countries"?{country:e}:this.view.list==="genres"?{genre:e}:{language:e};U(Be({view:"stations",filter:s}),{dive:!0})}_handleRepick(t){const e=t.target.closest(".ms-row")?.dataset.ref;if(!e||this._stations.state!=="done")return;const s=this._stations.value.find(i=>Ei(i.id)===e);s&&w.getState().radio.found[s.id]===void 0&&w.dispatch(Xc([s]))}_handleRetry(){this._open()}render(){const{view:t}=this,e=t.view==="find"?"Find stations online":t.view==="list"?pr[t.list]:b5(t.filter);return c`
            <div class="ms-radio rl-column">
                ${xt({back:_5(t),title:e})}
                <div class="ms-radio-body rl-column rl-gap-l rl-padding-y-m rl-height-fill rl-scroll">
                    ${t.view==="find"?this._renderFind():t.view==="list"?this._renderList():this._renderStations()}
                    <p class="rl-text-m ms-text-muted rl-padding-x-m">
                        ${t.view==="find"?"Searching sends what you type to radio-browser.info, a free directory of stations kept by volunteers.":"This list comes from radio-browser.info, a free directory of stations kept by volunteers."}
                    </p>
                </div>
            </div>
        `}_renderFind(){return c`
            <div class="rl-column rl-gap-m rl-padding-x-m">
                <wa-input
                    class="ms-directory-search"
                    type="search"
                    label="Search stations by name"
                    autocomplete="off"
                    spellcheck="false"
                    enterkeyhint="search"
                    with-clear
                    .value=${this._typed}
                    @input=${this._handleInput}
                    @wa-clear=${this._handleInput}
                    @keydown=${this._handleKeydown}
                >
                    <span slot="start" class="ms-top-search-icon">${Ls}</span>
                </wa-input>
                <div class="ms-directory-ways rl-row rl-gap-s" role="list" aria-label="Browse the directory">
                    ${Object.keys(pr).map(t=>c`
                        <button class="ms-show-all rl-row rl-nowrap rl-gap-xs" role="listitem" data-list=${t} @click=${this._handleWay}>
                            ${pr[t]} ${ie}
                        </button>
                    `)}
                </div>
            </div>
            ${this._query?c`
                    <section class="rl-column rl-gap-xs" aria-labelledby="ms-directory-results">
                        <h2 id="ms-directory-results" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted rl-padding-x-m">Results</h2>
                        ${this._renderAnswer(this._stations,t=>this._renderResults(t,`No stations called “${this._query}”.`))}
                    </section>
                `:C}
        `}_renderList(){return this._renderAnswer(this._list,t=>{if(t.length===0)return c`<p class="ms-text-muted rl-padding-x-m">The directory lists none.</p>`;const e=this.view.view==="list"&&this.view.list==="countries",s=t.map(i=>({...i,name:e?Pi(i.key):ba(i.key)}));return e&&s.sort((i,r)=>i.name.localeCompare(r.name)),c`
                <div class="ms-nav-list" role="list">
                    ${St(s,i=>i.key,i=>c`
                        <button class="ms-row ms-nav-row rl-row rl-nowrap rl-gap-m rl-padding-x-m" role="listitem" data-key=${i.key} @click=${this._handleEntry}>
                            <span class="ms-row-main rl-text-truncate rl-width-fill">${i.name}</span>
                            <span class="ms-row-icon ms-text-muted">${ie}</span>
                        </button>
                    `)}
                </div>
            `})}_renderStations(){return this._renderAnswer(this._stations,t=>this._renderResults(t,"The directory has no stations here that play in a browser."))}_renderResults(t,e){if(t.length===0)return c`<p class="ms-text-muted rl-padding-x-m">${e}</p>`;const s=new Map(this._kept.value.map(r=>[r.id,r])),i=t.map(r=>s.get(r.id)??sl(r,!1));return c`<ms-station-list .stations=${i} ?compact=${this.compact} results @click=${this._repick}></ms-station-list>`}_renderAnswer(t,e){switch(t.state){case"idle":return C;case"loading":return c`
                    <div class="rl-column rl-align-center rl-padding-y-xl" role="status" aria-label="Asking the directory">
                        <wa-spinner class="ms-page-spinner"></wa-spinner>
                    </div>
                `;case"unavailable":return c`
                    <div class="ms-notice ms-notice--danger rl-column rl-gap-m rl-padding-m rl-radius-m ms-radio-notice" role="alert">
                        <p>The station directory isn’t answering. Check your connection, or try again later. Your stations still play.</p>
                        <div><wa-button size="s" @click=${this._handleRetry}>Try again</wa-button></div>
                    </div>
                `;case"done":return e(t.value)}}};ns([p({attribute:!1})],xe.prototype,"view",2);ns([p({type:Boolean})],xe.prototype,"compact",2);ns([D()],xe.prototype,"_typed",2);ns([D()],xe.prototype,"_query",2);ns([D()],xe.prototype,"_stations",2);ns([D()],xe.prototype,"_list",2);xe=ns([R("ms-station-directory")],xe);function $5(t,e){const s=ye(e).split(/\s+/).filter(Boolean);return s.length===0?[]:t.filter(i=>{const r=Ja([i.name,i.subtitle,...i.tags,i.country&&Pi(i.country)]);return s.every(n=>r.includes(n))})}function C5(t,e){const s=ye(e).split(/\s+/).filter(Boolean);return s.length===0?[]:t.filter(i=>{const r=ye([i.title,i.artist,i.channel].filter(Boolean).join(`
`));return s.every(n=>r.includes(n))})}const _a=200;function Jd(t){return t.slice(0,_a)}function k5(t){const e=ye(t.query).split(/\s+/).filter(Boolean),s=i=>e.length>0&&e.every(r=>ye(i).includes(r));return{dropbox:S5(t.dropbox,t.query,e.length>0),radio:{matches:$5(t.stations,t.query)},youtube:{matches:C5(t.videos,t.query)},playlists:{matches:t.playlists.filter(i=>s(i.name))}}}function S5({connection:t,scan:e,tracks:s},i,r){if(t!=="connected"&&t!=="restoring")return;let n="loading";return t==="connected"&&e==="done"?n="done":t==="connected"&&e==="error"&&(n="failed"),{matches:r?q1(s,i):[],state:n}}function L5(t){return t.map(e=>ut(e.id))}var A5=Object.defineProperty,T5=Object.getOwnPropertyDescriptor,nm=(t,e,s,i)=>{for(var r=i>1?void 0:i?T5(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&A5(e,s,r),r};const E5={loading:"Loading your library…",failed:"Couldn’t list your Dropbox library.",done:void 0};let xa=class extends I{constructor(){super(...arguments),this.compact=!1,this._query=new x(this,Zy),this._connection=new x(this,Yt),this._tracks=new x(this,$s),this._scan=new x(this,$n),this._stations=new x(this,Fs),this._videos=new x(this,Le),this._playlists=new x(this,is)}updated(){this._connection.value==="connected"&&w.dispatch(hi())}_search(){return k5({query:this._query.value,dropbox:{connection:this._connection.value,scan:this._scan.value.status,tracks:this._tracks.value},stations:this._stations.value,videos:this._videos.value,playlists:this._playlists.value})}_handleBackdropClick(t){t.target===t.currentTarget&&Ir()}_handleKeydown(t){t.key==="Escape"&&Ir()}_handleOpenPlaylist(t){const e=t.currentTarget.dataset.playlist;e&&U(ue(e))}render(){const t=this._query.value.trim();return c`
            <div class="ms-search-overlay" @click=${this._handleBackdropClick} @keydown=${this._handleKeydown}>
                <div class="ms-search-panel rl-column rl-gap-xl rl-padding-y-m rl-scroll" role="region" aria-label="Search results">
                    ${t?this._renderResults():c`
                        <p class="ms-text-muted rl-padding-x-m">Search your music, stations, videos and playlists.</p>
                    `}
                </div>
            </div>
        `}_renderResults(){const{dropbox:t,radio:e,youtube:s,playlists:i}=this._search(),r=[...t?[{id:"dropbox",title:"Dropbox",refs:L5(t.matches),followsFolder:!0,note:E5[t.state]}]:[],{id:"radio",title:"Radio",refs:e.matches.map(o=>o.ref)},{id:"youtube",title:"YouTube",refs:s.matches.map(o=>o.ref)}];return r.every(o=>o.refs.length===0&&!o.note)&&i.matches.length===0?c`<p class="ms-text-muted rl-padding-x-m" role="status">Nothing matches “${this._query.value.trim()}”.</p>`:c`
            ${r.map(o=>this._renderItemGroup(o))}
            ${A(i.matches.length>0,()=>this._renderPlaylists(i.matches))}
        `}_renderGroup(t,e,s,i){const r=s>_a;return c`
            <section class="rl-column rl-gap-xs" aria-labelledby="ms-results-${t}">
                <h2 id="ms-results-${t}" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted rl-padding-x-m">
                    ${s>0?`${e} · ${s.toLocaleString()}`:e}
                </h2>
                ${i}
                ${A(r,()=>c`
                    <p class="rl-text-m ms-text-muted rl-padding-x-m" role="status">
                        Showing ${_a.toLocaleString()} of ${s.toLocaleString()}. Type more to narrow it.
                    </p>
                `)}
            </section>
        `}_renderItemGroup(t){const{id:e,title:s,refs:i,note:r}=t;if(i.length===0&&!r)return C;const n=t.followsFolder?null:{kind:"list",refs:i},o=c`
            ${A(r,a=>c`<p class="rl-text-m ms-text-muted rl-padding-x-m" role="status">${a}</p>`)}
            ${A(i.length>0,()=>c`
                <ms-item-list
                    search
                    .items=${Jd(i).map(a=>({ref:a}))}
                    .context=${n}
                    ?compact=${this.compact}
                ></ms-item-list>
            `)}
        `;return this._renderGroup(e,s,i.length,o)}_renderPlaylists(t){const e=c`
            <div class="ms-nav-list" role="list">
                ${St(Jd(t),s=>s.id,s=>c`
                    <button class="ms-row ms-nav-row ms-playlist-row rl-row rl-nowrap rl-gap-m rl-padding-x-m" role="listitem" data-playlist=${s.id} @click=${this._handleOpenPlaylist}>
                        <span class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                            <span class="ms-row-lead ms-row-icon">${kt(s)?zi:js}</span>
                            <span class="rl-column rl-width-fill">
                                <span class="ms-row-main rl-text-truncate">${s.name}</span>
                                <span class="rl-text-s rl-text-truncate ms-text-muted">${ul(s)}</span>
                            </span>
                        </span>
                        <span class="ms-row-icon">${ie}</span>
                    </button>
                `)}
            </div>
        `;return this._renderGroup("playlists","Playlists",t.length,e)}};nm([p({type:Boolean})],xa.prototype,"compact",2);xa=nm([R("ms-search-overlay")],xa);var R5=Object.defineProperty,P5=Object.getOwnPropertyDescriptor,Il=(t,e,s,i)=>{for(var r=i>1?void 0:i?P5(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&R5(e,s,r),r};const M5=150;function O5(t){const e=t.composedPath()[0];return e instanceof HTMLElement&&(e.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(e.tagName))}let Ur=class extends I{constructor(){super(...arguments),this.compact=!1,this._open=new x(this,Gp),this._newBuild=new x(this,Ah),this._title=new x(this,l3),this._wasOpen=!1,this._handleShortcut=t=>{t.key!=="/"||t.metaKey||t.ctrlKey||t.altKey||O5(t)||(t.preventDefault(),this._handleOpen())}}connectedCallback(){super.connectedCallback(),document.addEventListener("keydown",this._handleShortcut)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this._handleShortcut),clearTimeout(this._debounce)}updated(t){super.updated(t);const e=this._open.value;this._wasOpen&&!e&&this._field&&(clearTimeout(this._debounce),this._field.blur(),this._field.value=""),this._wasOpen=e}_handleOpen(){const t=this._field;t&&(t.hidden=!1,t.focus())}_handleFocus(){_d()}_handleInput(t){const e=t.target.value??"";_d(),clearTimeout(this._debounce),this._debounce=setTimeout(()=>w.dispatch(Gy(e)),M5)}_handleKeydown(t){t.key==="Escape"&&(t.preventDefault(),Ir())}_handleClose(){Ir()}_handleBack(){const t=this._title.value?.back;t&&Ai(t.path)}_handleSettings(){U(Po(),{dive:!0})}render(){const t=this._open.value,e=this._title.value,s=this._newBuild.value;return c`
            <header class="ms-top-bar rl-row rl-nowrap rl-gap-s rl-padding-x-m rl-padding-y-s">
                ${A(!t&&e?.back,i=>c`
                    <button class="ms-icon-btn ms-back-btn" aria-label="Back to ${i.label}" @click=${this._handleBack}>${mb}</button>
                `)}
                ${A(!t,()=>c`
                    <h1 class="ms-top-title rl-text-xl rl-font-bold rl-text-truncate rl-width-fill">${e?.text??C}</h1>
                `)}
                <wa-input
                    class="ms-top-search rl-width-fill"
                    type="search"
                    pill
                    aria-label="Search everything"
                    placeholder=${this.compact?"Search everything":"Search everything   ( / )"}
                    autocomplete="off"
                    ?hidden=${!t}
                    @focus=${this._handleFocus}
                    @input=${this._handleInput}
                    @keydown=${this._handleKeydown}
                >
                    <span slot="start" class="ms-top-search-icon">${Ls}</span>
                </wa-input>
                ${t?c`
                        <button class="ms-icon-btn ms-top-bar-btn" aria-label="Close search" @click=${this._handleClose}>${ge}</button>
                    `:c`
                        <button class="ms-icon-btn ms-top-bar-btn" aria-label="Search everything" aria-keyshortcuts="/" @click=${this._handleOpen}>${Ls}</button>
                        <button
                            class="ms-icon-btn ms-top-bar-btn ms-settings-btn"
                            aria-label=${s?"Settings, a new version is available":"Settings"}
                            @click=${this._handleSettings}
                        >
                            ${fb}
                            ${A(s,()=>c`<span class="ms-settings-badge" aria-hidden="true"></span>`)}
                        </button>
                    `}
            </header>
        `}};Il([p({type:Boolean})],Ur.prototype,"compact",2);Il([B(".ms-top-search")],Ur.prototype,"_field",2);Ur=Il([R("ms-top-bar")],Ur);const I5=320,z5=240;function Zd(t,e){return{width:Math.max(0,t.width-e.left-e.right),height:Math.max(0,t.height-e.top-e.bottom)}}function F5(t,e,s){const i=[{top:0,right:0,bottom:t.height-e.top+s,left:0},{top:e.bottom+s,right:0,bottom:0,left:0},{top:0,right:t.width-e.left+s,bottom:0,left:0},{top:0,right:0,bottom:0,left:e.right+s}],r=o=>{const{width:a,height:l}=Zd(t,o);return a*l},n=i.filter(o=>{const{width:a,height:l}=Zd(t,o);return a>=I5&&l>=z5});return(n.length>0?n:i).reduce((o,a)=>r(a)>r(o)?a:o)}function D5(t,e,s){const{top:i,left:r,bottom:n,right:o}=e,a=Math.max(0,Math.min(s,(o-r)/2,(n-i)/2)),l=`A${a} ${a} 0 0 1`,d=`M${r+a} ${i}H${o-a}${l} ${o} ${i+a}V${n-a}${l} ${o-a} ${n}H${r+a}${l} ${r} ${n-a}V${i+a}${l} ${r+a} ${i}Z`;return`path(evenodd, "M0 0H${t.width}V${t.height}H0Z${d}")`}class B5{constructor(e,s,i=window){this._key="",this._check=()=>{this._measure()&&this._host.requestUpdate(),this._frame=this._window.requestAnimationFrame(this._check)},this._host=e,this._findArea=s,this._window=i,e.addController(this)}start(){this._frame===void 0&&(this._measure(),this._frame=this._window.requestAnimationFrame(this._check))}stop(){this._frame!==void 0&&this._window.cancelAnimationFrame(this._frame),this._frame=void 0,this.placement=void 0,this._key=""}hostDisconnected(){this.stop()}_measure(){const e=this._findArea(),s=e?this._placementFor(e):void 0,i=s?JSON.stringify(s):"";return i===this._key?!1:(this._key=i,this.placement=s,!0)}_placementFor(e){const{top:s,left:i,bottom:r,right:n}=e.getBoundingClientRect(),o={top:s,left:i,bottom:r,right:n},a={width:this._window.innerWidth,height:this._window.innerHeight};return{inset:F5(a,o,this._gapFor(a)),dimming:D5(a,o,this._radiusOf(e))}}_gapFor(e){const s=`${e.width}x${e.height}`;if(this._gap?.view!==s){const i=Number.parseFloat(this._window.getComputedStyle(this._host).getPropertyValue("--ms-box-gap"));this._gap={view:s,value:Number.isNaN(i)?0:i}}return this._gap.value}_radiusOf(e){if(this._radius?.element!==e){const s=Number.parseFloat(this._window.getComputedStyle(e).borderTopLeftRadius);this._radius={element:e,value:Number.isNaN(s)?0:s}}return this._radius.value}}var N5=Object.defineProperty,V5=Object.getOwnPropertyDescriptor,zl=(t,e,s,i)=>{for(var r=i>1?void 0:i?V5(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&N5(e,s,r),r};const j5={"ms-menu-item":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0};let Hr=class extends I{constructor(){super(...arguments),this.ref="",this._inputs=new x(this,Rn),this._favorites=new x(this,Hf),this._playlists=new x(this,is)}_close(){w.dispatch(me())}_handleFavorite(){w.dispatch(Uf(this.ref)),this._close()}_handleAddToPlaylist(){w.dispatch(Nt({kind:"add-to-playlist",ref:this.ref}))}_handleShowFolder(t){const e=t.currentTarget.dataset.folder??"";this._close(),U(Ke(e?e.split("/"):[]))}_handleKeepStation(){w.dispatch(jf(this.ref)),this._close()}_handleMoreLikeThis(){w.dispatch(Nt({kind:"more-like-station",ref:this.ref}))}_handleRemoveFromPlaylist(){this.playlistId&&w.dispatch(Lp({playlistId:this.playlistId,ref:this.ref})),this._close()}_handleRemoveStation(){w.dispatch(Nt({kind:"remove-station",ref:this.ref}))}_handleRemoveVideo(){w.dispatch(Nt({kind:"remove-video",ref:this.ref}))}_handleOpenOnYouTube(t){const e=t.currentTarget.dataset.url;this._close(),e&&window.open(e,"_blank","noopener,noreferrer")}_snapshot(){for(const t of this._playlists.value){const e=t.entries.find(s=>s.ref===this.ref);if(e)return e.snapshot}}render(){this._inputs.value;const t=nt(w.getState(),this.ref),e=this._favorites.value.has(this.ref),s=Ht(w.getState(),this.playlistId);let r=this._snapshot()?.title||"This item",n=t.available?"":Qf(t.reason);t.available&&t.kind==="track"?(r=t.track.title,n=Bh(t.track)):t.available&&t.kind==="video"?(r=t.video.title,n=t.video.subtitle):t.available&&(r=t.station.name,n=`${t.station.subtitle} · Live radio`);const o=t.available&&t.kind==="video"?t.video:void 0,a=t.available&&t.kind==="station"?t.station:void 0,l=K(this.ref),d=a!==void 0&&ga(a)!==void 0;return c`
            <div class="rl-column rl-gap-xs ms-sheet-head">
                <h2 class="rl-text-l rl-font-bold rl-text-truncate">${r}</h2>
                <p class="rl-text-m rl-text-truncate ms-text-muted">${n}</p>
            </div>
            <div class="ms-menu rl-column" role="menu">
                ${t.available||e?this._renderEntry(e?zi:Cf,e?"Remove from favorites":"Add to favorites",this._handleFavorite):C}
                ${t.available&&Oi(this.ref)?this._renderEntry(js,"Add to playlist…",this._handleAddToPlaylist):C}
                ${t.available&&t.kind==="track"?c`
                        <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" role="menuitem" data-folder=${t.track.folder} @click=${this._handleShowFolder}>
                            <span class="ms-menu-icon">${Ln}</span>
                            <span class="rl-text-truncate rl-width-fill">Show in folder · ${t.track.folder?t.track.folder.split("/").join(" › "):"Dropbox"}</span>
                        </button>
                    `:C}
                ${o?c`
                        <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" role="menuitem" data-url=${o.watchUrl} @click=${this._handleOpenOnYouTube}>
                            <span class="ms-menu-icon">${xf}</span>
                            <span class="rl-text-truncate rl-width-fill">Open on YouTube</span>
                        </button>
                    `:C}
                ${a&&!a.kept?this._renderEntry(xl,"Add to my stations",this._handleKeepStation):C}
                ${d?this._renderEntry(_l,"More like this",this._handleMoreLikeThis):C}
                ${s&&!kt(s)?this._renderEntry(ge,`Remove from ${s.name}`,this._handleRemoveFromPlaylist):C}
                ${a?.kept?this._renderEntry(ge,"Remove station…",this._handleRemoveStation,!0):C}
                ${l?.kind==="video"?this._renderEntry(ge,"Remove video…",this._handleRemoveVideo,!0):C}
            </div>
            ${A(o,()=>c`
                <p class="rl-text-m ms-text-muted rl-padding-x-s rl-padding-y-s">Plays while the app is open. YouTube pauses the video when the screen locks.</p>
            `)}
        `}_renderEntry(t,e,s,i=!1){return c`
            <button class=${T({...j5,"ms-menu-item--danger":i})} role="menuitem" @click=${s}>
                <span class="ms-menu-icon">${t}</span>
                <span class="rl-text-truncate rl-width-fill">${e}</span>
            </button>
        `}};zl([p()],Hr.prototype,"ref",2);zl([p({attribute:"playlist-id"})],Hr.prototype,"playlistId",2);Hr=zl([R("ms-item-menu")],Hr);var U5=Object.defineProperty,H5=Object.getOwnPropertyDescriptor,Ys=(t,e,s,i)=>{for(var r=i>1?void 0:i?H5(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&U5(e,s,r),r};let ts=class extends I{constructor(){super(...arguments),this.mode="create",this.ref="",this._name=""}connectedCallback(){super.connectedCallback(),this.mode==="rename"&&(this._name=Ht(w.getState(),this.playlistId)?.name??"")}async firstUpdated(){await this._input?.updateComplete,this._input?.focus()}_handleInput(t){this._name=t.target.value??""}_handleSubmit(t){t.preventDefault();const e=this._name.trim();if(e){if(this.mode==="rename"){this.playlistId&&w.dispatch(wy({id:this.playlistId,name:e})),w.dispatch(me());return}w.dispatch(hl({name:e,refs:[this.ref]})),w.dispatch(me())}}_handleCancel(){this.mode==="create"?w.dispatch(Nt({kind:"add-to-playlist",ref:this.ref})):w.dispatch(me())}render(){const t=this.mode==="rename";return c`
            <form class="rl-column rl-gap-m" @submit=${this._handleSubmit}>
                <div class="rl-column rl-gap-xs ms-sheet-head">
                    <h2 class="rl-text-l rl-font-bold">${t?"Rename playlist":"New playlist"}</h2>
                    ${t?C:c`<p class="rl-text-m ms-text-muted">What you were adding goes in it.</p>`}
                </div>
                <wa-input
                    label="Name"
                    autocomplete="off"
                    maxlength=${fe}
                    .value=${this._name}
                    @input=${this._handleInput}
                ></wa-input>
                <div class="rl-row rl-gap-m ms-sheet-actions">
                    <wa-button appearance="plain" @click=${this._handleCancel}>Cancel</wa-button>
                    <wa-button type="submit" variant="brand" ?disabled=${!this._name.trim()}>${t?"Save":"Create"}</wa-button>
                </div>
            </form>
        `}};Ys([p()],ts.prototype,"mode",2);Ys([p()],ts.prototype,"ref",2);Ys([p({attribute:"playlist-id"})],ts.prototype,"playlistId",2);Ys([D()],ts.prototype,"_name",2);Ys([B("wa-input")],ts.prototype,"_input",2);ts=Ys([R("ms-playlist-name-form")],ts);var q5=Object.defineProperty,Y5=Object.getOwnPropertyDescriptor,om=(t,e,s,i)=>{for(var r=i>1?void 0:i?Y5(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&q5(e,s,r),r};let $a=class extends I{constructor(){super(...arguments),this.ref="",this._playlists=new x(this,is),this._inputs=new x(this,Rn)}_handleToggle(t){const e=t.target.dataset.playlist;e&&w.dispatch(Tp({playlistId:e,ref:this.ref}))}_handleNew(){w.dispatch(Nt({kind:"new-playlist",ref:this.ref}))}_handleDone(){w.dispatch(me())}render(){this._inputs.value;const t=nt(w.getState(),this.ref),e=t.available?Nw(t):"";return c`
            <div class="rl-column rl-gap-xs ms-sheet-head">
                <h2 class="rl-text-l rl-font-bold">Add to playlist</h2>
                <p class="rl-text-m rl-text-truncate ms-text-muted">${e}</p>
            </div>
            <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" @click=${this._handleNew}>
                <span class="ms-menu-icon">${xl}</span>
                <span class="rl-width-fill">New playlist…</span>
            </button>
            <div class="ms-check-list rl-column" role="group" aria-label="Playlists">
                ${St(this._playlists.value,s=>s.id,s=>c`
                    <label class="ms-check-row rl-row rl-nowrap rl-gap-m">
                        <span class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                            <input
                                type="checkbox"
                                data-playlist=${s.id}
                                .checked=${$u(Cs(s,this.ref))}
                                ?disabled=${!t.available&&!Cs(s,this.ref)}
                                @change=${this._handleToggle}
                            >
                            <span class="ms-menu-icon">${kt(s)?zi:js}</span>
                            <span class="rl-text-truncate rl-width-fill">${s.name}</span>
                        </span>
                        <span class="rl-text-m ms-text-muted">${s.entries.length.toLocaleString()}</span>
                    </label>
                `)}
            </div>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button variant="brand" @click=${this._handleDone}>Done</wa-button>
            </div>
        `}};om([p()],$a.prototype,"ref",2);$a=om([R("ms-playlist-picker")],$a);var W5=Object.defineProperty,K5=Object.getOwnPropertyDescriptor,am=(t,e,s,i)=>{for(var r=i>1?void 0:i?K5(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&W5(e,s,r),r};const X5={"item-menu":"Actions","add-to-playlist":"Add to playlist","new-playlist":"New playlist","playlist-menu":"Playlist actions","rename-playlist":"Rename playlist","delete-playlist":"Delete playlist","more-like-station":"More like this","remove-station":"Remove station","remove-video":"Remove video"};function G5(){const t=vs().shownOver();return t?.closest(".ms-box")??t}let Ca=class extends I{constructor(){super(...arguments),this._sheet=new x(this,Qc),this._playlists=new x(this,is),this._compact=new ks(this,Ii),this._clear=new B5(this,G5)}willUpdate(){this._sheet.value?this._clear.start():this._clear.stop()}updated(){const t=this._dialog;t&&(this._sheet.value&&!t.open?t.showModal():!this._sheet.value&&t.open&&t.close())}_close(){w.dispatch(me())}_handleDialogClose(){Qc(w.getState())&&this._close()}_handleDialogClick(t){t.target===this._dialog&&this._close()}_handleRename(){const t=this._sheet.value;t?.kind==="playlist-menu"&&w.dispatch(Nt({kind:"rename-playlist",playlistId:t.playlistId}))}_handleAskDelete(){const t=this._sheet.value;t?.kind==="playlist-menu"&&w.dispatch(Nt({kind:"delete-playlist",playlistId:t.playlistId}))}_handleDelete(){const t=this._sheet.value;t?.kind==="delete-playlist"&&(w.dispatch(yy(t.playlistId)),this._close(),es()===ue(t.playlistId)&&U(ue(),{replace:!0}))}_handleRemoveStation(){const t=this._sheet.value;if(t?.kind!=="remove-station")return;const e=K(t.ref);e?.kind==="station"&&w.dispatch(ll(e.id)),this._close()}_handleRemoveVideo(){const t=this._sheet.value;if(t?.kind!=="remove-video")return;const e=K(t.ref);e?.kind==="video"&&w.dispatch(cl(e.id)),this._close()}render(){const t=this._sheet.value,e=this._compact.matches,s=this._clear.placement;return c`
            <dialog
                class=${T({"ms-sheet":!0,"ms-sheet--bottom":e,"ms-sheet--clear":s!==void 0,"ms-sheet--lifted":e&&s!==void 0&&s.inset.bottom>0})}
                style=${Y(s?{"--ms-sheet-top":`${s.inset.top}px`,"--ms-sheet-right":`${s.inset.right}px`,"--ms-sheet-bottom":`${s.inset.bottom}px`,"--ms-sheet-left":`${s.inset.left}px`,"--ms-sheet-dimming":s.dimming}:{})}
                aria-label=${t?X5[t.kind]:"Sheet"}
                @close=${this._handleDialogClose}
                @click=${this._handleDialogClick}
            >
                <div class="ms-sheet-body rl-column rl-gap-m">
                    ${t?this._renderContent(t):C}
                </div>
            </dialog>
        `}_renderContent(t){switch(t.kind){case"item-menu":return c`<ms-item-menu .ref=${t.ref} .playlistId=${t.playlistId}></ms-item-menu>`;case"add-to-playlist":return c`<ms-playlist-picker .ref=${t.ref}></ms-playlist-picker>`;case"new-playlist":return c`<ms-playlist-name-form mode="create" .ref=${t.ref}></ms-playlist-name-form>`;case"rename-playlist":return c`<ms-playlist-name-form mode="rename" .playlistId=${t.playlistId}></ms-playlist-name-form>`;case"playlist-menu":return this._renderPlaylistMenu(t.playlistId);case"delete-playlist":return this._renderDeletePlaylist(t.playlistId);case"more-like-station":return c`<ms-more-like-this .ref=${t.ref} ?compact=${this._compact.matches} sheet></ms-more-like-this>`;case"remove-station":return this._renderRemoveStation(t.ref);case"remove-video":return this._renderRemoveVideo(t.ref)}}_renderPlaylistMenu(t){const e=Ht(w.getState(),t);return c`
            <h2 class="rl-text-l rl-font-bold rl-text-truncate ms-sheet-head">${e?.name??"Playlist"}</h2>
            <div class="ms-menu rl-column" role="menu">
                <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" role="menuitem" @click=${this._handleRename}>
                    <span class="ms-menu-icon">${js}</span><span class="rl-width-fill">Rename…</span>
                </button>
                <button class="ms-menu-item ms-menu-item--danger rl-row rl-nowrap rl-gap-m" role="menuitem" @click=${this._handleAskDelete}>
                    <span class="ms-menu-icon">${ge}</span><span class="rl-width-fill">Delete…</span>
                </button>
            </div>
        `}_renderDeletePlaylist(t){const e=Ht(w.getState(),t);return c`
            <h2 class="rl-text-l rl-font-bold ms-sheet-head">Delete “${e?.name??"this playlist"}”?</h2>
            <p class="ms-text-muted">The tracks and videos in it stay where they are; only the playlist goes. This can’t be undone.</p>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button appearance="plain" @click=${this._close}>Cancel</wa-button>
                <wa-button variant="danger" @click=${this._handleDelete}>Delete playlist</wa-button>
            </div>
        `}_renderRemoveStation(t){const e=di(w.getState(),t);return c`
            <h2 class="rl-text-l rl-font-bold ms-sheet-head">Remove “${e?.name??"this station"}”?</h2>
            <p class="ms-text-muted">${e?.source==="directory"?"You can find it again online.":"You can add it again with its stream link."}</p>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button appearance="plain" @click=${this._close}>Cancel</wa-button>
                <wa-button variant="danger" @click=${this._handleRemoveStation}>Remove station</wa-button>
            </div>
        `}_renderRemoveVideo(t){const e=al(w.getState(),t),s=this._playlists.value.filter(i=>Cs(i,t)).length;return c`
            <h2 class="rl-text-l rl-font-bold ms-sheet-head">Remove “${e?.title??"this video"}”?</h2>
            <p class="ms-text-muted">
                ${s>0?`It is in ${s===1?"a playlist":`${s} playlists`}, which will keep it, shown as removed.`:"You can add it again with its link."}
            </p>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button appearance="plain" @click=${this._close}>Cancel</wa-button>
                <wa-button variant="danger" @click=${this._handleRemoveVideo}>Remove video</wa-button>
            </div>
        `}};am([B("dialog")],Ca.prototype,"_dialog",2);Ca=am([R("ms-sheets")],Ca);function J5(t,e,s={}){const i=t.lastSyncedAt===void 0?void 0:`Last synced ${Z5(t.lastSyncedAt,e,s)}.`;return t.status==="failed"?["Couldn’t sync with Dropbox. It tries again later.",i].filter(Boolean).join(" "):t.status==="synced"&&i?i:"Syncing…"}function Z5(t,e,{locale:s,timeZone:i}){const r=new Intl.DateTimeFormat(s,{dateStyle:"short",timeZone:i});return r.format(t)===r.format(e)?`at ${new Intl.DateTimeFormat(s,{timeStyle:"short",timeZone:i}).format(t)}`:`on ${new Intl.DateTimeFormat(s,{dateStyle:"medium",timeStyle:"short",timeZone:i}).format(t)}`}const Q5="0.1.0";var t8=Object.defineProperty,e8=Object.getOwnPropertyDescriptor,lm=(t,e,s,i)=>{for(var r=i>1?void 0:i?e8(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&t8(e,s,r),r};const s8={"rl-column":!0,"rl-gap-m":!0,"rl-padding-l":!0,"rl-radius-m":!0},i8=[{value:"system",label:"System"},{value:"dark",label:"Dark"},{value:"light",label:"Light"}];let ka=class extends I{constructor(){super(...arguments),this._newBuild=new x(this,Ah),this._connection=new x(this,Yt),this._account=new x(this,kh),this._sync=new x(this,r3),this._scan=new x(this,$n),this._theme=iu()}_handleClose(){Ai(_s)}connectedCallback(){super.connectedCallback(),w.dispatch(ms()),w.dispatch(Zp()),this._stopFollowingTheme=hm(t=>{this._theme=t})}disconnectedCallback(){super.disconnectedCallback(),this._stopFollowingTheme?.(),this._stopFollowingTheme=void 0}_handleReload(){location.reload()}_handleRefresh(){w.dispatch(ee())}_handleDisconnect(){w.dispatch(dt())}_handleThemeChange(t){const{value:e}=t.target;this._theme=pm(typeof e=="string"?e:void 0),fm(this._theme)}render(){return c`
            <div class="ms-settings rl-column">
                ${xt({title:"Settings",keepTitle:!0,actions:c`<button class="ms-icon-btn ms-settings-close" aria-label="Close settings" @click=${this._handleClose}>${ge}</button>`})}
                <div class="rl-column rl-gap-xl rl-padding-x-m rl-padding-y-xl rl-height-fill rl-scroll">
                    ${this._renderSection("about","About",this._renderAbout(),this._newBuild.value)}
                    ${this._renderDropbox()}
                    ${this._renderSection("appearance","Appearance",this._renderAppearance())}
                </div>
            </div>
        `}_renderSection(t,e,s,i=!1){return this._renderHeading(t,e,c`<div class=${T({...s8,"ms-card":!i,"ms-notice":i})}>${s}</div>`)}_renderHeading(t,e,s){return c`
            <section class="rl-column rl-gap-m" aria-labelledby="ms-settings-${t}">
                <h2 id="ms-settings-${t}" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted">${e}</h2>
                ${s}
            </section>
        `}_renderAbout(){return c`
            <div class="rl-row rl-justify-between rl-gap-m">
                <div class="rl-column rl-gap-xs">
                    <strong>${$m(location.hostname)}</strong>
                    <span class="rl-text-m ms-text-muted">${Q5} · ${Lh.commit}</span>
                    <span class="rl-text-m ms-text-muted">
                        <a class="ms-text-link" href="/terms/" target="_blank" rel="noopener">Terms of Use</a>
                        ·
                        <a class="ms-text-link" href="/privacy/" target="_blank" rel="noopener">Privacy Policy</a>
                    </span>
                </div>
                ${A(this._newBuild.value,()=>c`
                    <div class="rl-column rl-align-end rl-gap-xs" role="status">
                        <span>New version available</span>
                        <wa-button size="s" variant="brand" @click=${this._handleReload}>Update</wa-button>
                    </div>
                `)}
            </div>
        `}_renderDropbox(){const t=this._account.value,e=this._connection.value==="connected"&&t!==void 0;return this._renderHeading("dropbox","Dropbox",Sf({id:"ms-settings-dropbox-box",connected:e?c`
                    <div class="rl-column rl-gap-xs">
                        <span>${t.displayName}</span>
                        <span class="rl-text-m ms-text-muted">${t.email}</span>
                    </div>
                    <p class="rl-text-m" role="status">${J5(this._sync.value,Date.now())}</p>
                    <div class="rl-row rl-gap-m">
                        <wa-button size="s" ?loading=${this._scan.value.status==="scanning"} @click=${this._handleRefresh}>Refresh library</wa-button>
                        <wa-button size="s" variant="danger" appearance="outlined" @click=${this._handleDisconnect}>Disconnect</wa-button>
                    </div>
                `:void 0}))}_renderAppearance(){return c`
            <wa-radio-group label="Theme" name="theme" orientation="horizontal" .value=${this._theme} @change=${this._handleThemeChange}>
                ${i8.map(t=>c`
                    <wa-radio appearance="button" value=${t.value}>${t.label}</wa-radio>
                `)}
            </wa-radio-group>
            <p class="rl-text-m ms-text-muted">System follows your device’s light or dark setting.</p>
        `}};lm([D()],ka.prototype,"_theme",2);ka=lm([R("ms-settings-page")],ka);/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Qd=ki(class extends Si{constructor(){super(...arguments),this.key=C}render(t,e){return this.key=t,e}update(t,[e,s]){return e!==this.key&&(Oa(t),this.key=e),s}});var r8=Object.defineProperty,n8=Object.getOwnPropertyDescriptor,On=(t,e,s,i)=>{for(var r=i>1?void 0:i?n8(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&r8(e,s,r),r};const o8={"ms-row":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-m":!0},tu=new WeakMap;function a8(t){let e=tu.get(t);return e||(e=t.videos.map(s=>({ref:s.ref})),tu.set(t,e)),e}function l8(t,e){return e?String(t):`${t.toLocaleString()} ${t===1?"video":"videos"}`}const eu=new Vf(sessionStorage,"ms.youtube.scroll");let _i=class extends I{constructor(){super(...arguments),this.route={page:"youtube"},this.compact=!1,this._videos=new x(this,Le),this._folders=new x(this,Kh),this._placing=Promise.resolve(),this._shownRowHeight=ei.regular,this._tops=new Map}get _open(){const{artist:t}=this.route;return t===void 0?void 0:qh(this._folders.value,t)}get _rowHeight(){return this.compact?ei.compact:ei.regular}disconnectedCallback(){super.disconnectedCallback(),this._saveScroll()}willUpdate(t){(t.has("route")||t.has("compact"))&&this._saveScroll()}updated(t){this._shownRowHeight=this._rowHeight,(t.has("route")||t.has("compact"))&&(this._placing=this._placeLists(Pl(this.route))),this._leaveMissingFolder()}_saveScroll(){for(const[t,e]of this._tops)eu.set(t,e);this._tops.clear()}_handleScroll(t){const e=t.currentTarget;this._tops.set(e.dataset.view??"",e.scrollTop/this._shownRowHeight)}async getUpdateComplete(){const t=await super.getUpdateComplete();return await this._placing,t}async _placeLists(t){await Promise.all([...this.querySelectorAll("ms-item-list")].map(s=>s.updateComplete));const e=this._rowHeight;for(const s of this._lists??[])s.scrollTop=Math.round((eu.get(s.dataset.view??"")??0)*e);this._showRow(this.querySelector(".ms-row--open")),t!==void 0&&this._showRow(this.querySelector(`.ms-row[data-ref="${CSS.escape(t)}"]`))}_showRow(t){Ml(t?.closest(".ms-youtube-list"),t)}_leaveMissingFolder(){const{artist:t}=this.route;if(t===void 0||this._open)return;const e=Li(es());e?.page!=="youtube"||e.artist!==t||Ai(hs())}_handleShuffle(){const e=(this._open?.videos??this._videos.value).map(s=>s.ref);w.dispatch(ml({refs:e,from:{kind:"list",refs:e}})),U(Ne("player"))}_handleFolderClick(t){const e=t.target.closest(".ms-row[data-href]"),s=e?.dataset.href;!e||!s||t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0||(t.preventDefault(),!e.classList.contains("ms-row--open")&&Na(s,this._open===void 0?0:1))}render(){if(this._videos.value.length===0)return c`
                <div class="ms-youtube rl-column">
                    ${xt({title:"YouTube"})}
                    <div class="rl-column rl-padding-y-m rl-height-fill rl-scroll">
                        ${ve("No YouTube videos",{label:"+ Add video",section:"youtube"})}
                    </div>
                </div>
            `;const t=this._open;return c`
            <div class="ms-youtube rl-column">
                ${xt(t?{back:{label:"YouTube",path:hs()},title:t.name}:{title:"YouTube"})}
                <div class="rl-row rl-padding-x-m rl-padding-y-s">${Cl(this._handleShuffle)}</div>
                ${this.compact?this._renderList(t):this._renderColumns(t)}
            </div>
        `}_renderList(t){const e=t?.key??"";return Qd(e,c`
            <div class="ms-youtube-list rl-height-fill rl-scroll" data-view=${e} @scroll=${this._handleScroll}>
                ${t?this._renderFolder(t):this._renderTop(void 0,!1)}
            </div>
        `)}_renderColumns(t){return c`
            <div class="ms-columns rl-row rl-nowrap-scroll rl-height-fill" style=${Y({"--ms-parent-columns":t?"1":"0"})}>
                <div
                    class=${T({"ms-youtube-list":!0,"ms-column":!0,"ms-column--last":!t,"rl-height-fill":!0,"rl-scroll":!0})}
                    data-view=""
                    @scroll=${this._handleScroll}
                >
                    ${this._renderTop(t,t!==void 0)}
                </div>
                ${t?Qd(t.key,c`
                        <div class="ms-youtube-list ms-column ms-column--last rl-height-fill rl-scroll" data-view=${t.key} @scroll=${this._handleScroll}>
                            ${this._renderFolder(t)}
                        </div>
                    `):C}
            </div>
        `}_renderTop(t,e){return c`
            <div
                class=${T({"ms-video-folders":!0,"ms-rows--compact":this.compact,"ms-rows--narrow":e})}
                style=${Y({"--ms-row-h":`${this._rowHeight}px`})}
                role="list"
                @click=${this._handleFolderClick}
            >
                ${St(this._folders.value,s=>s.key,s=>this._renderFolderRow(s,s.key===t?.key,e))}
            </div>
        `}_renderFolderRow(t,e,s){const i=hs(t.name);return c`
            <div class=${T({...o8,"ms-row--open":e})} data-href=${i} role="listitem" aria-current=${e?"true":C}>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class="ms-row-lead ms-row-icon ms-row-icon--folder">${Ln}</span>
                    <a class="ms-row-main rl-text-truncate rl-width-fill" href=${Pt(i)}>${t.name}</a>
                </div>
                <span class="ms-row-meta rl-row rl-nowrap rl-gap-xs rl-text-m ms-text-muted">
                    ${l8(t.videos.length,this.compact||s)}
                    <span class="ms-row-icon">${ie}</span>
                </span>
            </div>
        `}_renderFolder(t){return c`<ms-item-list .items=${a8(t)} .from=${"folder"} ?compact=${this.compact}></ms-item-list>`}};On([p({attribute:!1})],_i.prototype,"route",2);On([p({type:Boolean})],_i.prototype,"compact",2);On([e2(".ms-youtube-list")],_i.prototype,"_lists",2);_i=On([R("ms-youtube-source")],_i);var c8=Object.defineProperty,d8=Object.getOwnPropertyDescriptor,Fl=(t,e,s,i)=>{for(var r=i>1?void 0:i?d8(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&c8(e,s,r),r};function su(){return c`
        <div class="rl-column rl-align-center rl-padding-y-2xl" role="status" aria-label="Loading">
            <wa-spinner class="ms-page-spinner"></wa-spinner>
        </div>
    `}function u8(){const[t]=performance.getEntriesByType("navigation");return t===void 0||t.type==="navigate"}let qr=class extends I{constructor(){super(...arguments),this._route={page:"library"},this._libraryHref=Ne("library"),this._restored=new x(this,Ky),this._status=new x(this,Yt),this._currentTrackId=new x(this,dl),this._compact=new ks(this,Ii),this._searchOpen=new x(this,Gp),this._boxShown=new x(this,qy),this._boxCorner=new x(this,Hy),this._target=this._route,this._opened=!1,this._started=!1,this._bars=new Map,this._handleRouteChange=()=>{if(!this._opened)return;lb();const t=es(),e=this._started?void 0:cv(t,{fresh:u8(),picksUp:wp(w.getState())});if(e){U(e,{replace:!0});return}const s=fv();if(t==="/"){U(_s,{replace:!0});return}const i=(t===this._under?.path&&s===void 0?this._under.route:Li(t))??{page:"not-found"},r=uv(i,s);r.page==="library"&&(this._libraryHref=t),r.page!=="settings"&&(this._under={path:t,route:r});const n=this._started?this._transitionFor(this._target,r):void 0;this._started=!0,this._target=r,n?eb(n,()=>this._showTarget()):this._route=r},this._handlePageShow=t=>{t.persisted&&this._route.page!=="auth-callback"&&w.dispatch(fs())}}connectedCallback(){super.connectedCallback(),window.addEventListener("popstate",this._handleRouteChange),window.addEventListener("pageshow",this._handlePageShow)}_open(){this._opened=!0,this._handleRouteChange(),this._route.page!=="auth-callback"&&w.dispatch(fs())}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("popstate",this._handleRouteChange),window.removeEventListener("pageshow",this._handlePageShow),this._barSize?.disconnect(),this._bars.clear()}_transitionFor(t,e){if(t.page==="settings"||e.page==="settings")return;const s=this._compact.matches?av(t,e):void 0;if(s&&t.page==="youtube")return s;if(this._status.value==="connected")return s||(lv(t,e)&&this._currentTrackId.value!==void 0?"player":void 0)}async _showTarget(){this._route=this._target,await this.updateComplete,await yf(this)}willUpdate(){!this._opened&&this._restored.value&&this._open(),this.dataset.layout=this._compact.matches?"compact":"regular",this._boxFloats()?this.dataset.box=this._boxCorner.value:delete this.dataset.box}_boxFloats(){if(!this._boxShown.value||this._route.page==="auth-callback")return!1;const t=this._route.page==="settings";return(t?this._under?.route:this._route)?.page!=="player"||t||this._searchOpen.value}updated(){const t=new Map,e=this.querySelector("ms-top-bar");if(e&&t.set(e,"--ms-top-bar-height"),!(t.size===this._bars.size&&[...t.keys()].every(s=>this._bars.has(s)))){this._bars=t,this._barSize??=new ResizeObserver(s=>{for(const{target:i}of s){const r=this._bars.get(i);r&&this.style.setProperty(r,`${i.offsetHeight}px`)}}),this._barSize.disconnect();for(const s of t.keys())this._barSize.observe(s)}}render(){if(!this._opened)return c`<main class="ms-shell ms-main">${su()}</main>`;if(this._route.page==="auth-callback")return c`
                <main class="ms-shell ms-main">
                    <ms-auth-callback></ms-auth-callback>
                </main>
            `;const t=this._compact.matches,{page:e}=this._route,s=e==="settings",i=this._searchOpen.value,r=s?this._under?.route:this._route,n=t&&(s||i),o=c`
            <ms-tab-bar
                .active=${s||e==="not-found"?void 0:e}
                .libraryHref=${this._libraryHref}
                ?compact=${t}
                ?inert=${n}
            ></ms-tab-bar>
        `;return c`
            <ms-sheets></ms-sheets>
            <div class=${T({"ms-shell":!0,"rl-nowrap":!0,"rl-align-stretch":!0,"rl-column":t,"rl-row":!t})}>
                ${t?C:o}
                <div class="ms-content rl-column rl-width-fill rl-height-fill">
                    <ms-top-bar ?compact=${t} ?inert=${s}></ms-top-bar>
                    <div class="ms-stage rl-height-fill">
                        <main class="ms-main" ?inert=${s||i}>
                            <div class="ms-page">${A(r,a=>this._renderPage(a))}</div>
                        </main>
                        ${A(i,()=>c`<ms-search-overlay ?compact=${t}></ms-search-overlay>`)}
                        ${A(this._boxFloats(),()=>c`<ms-player-box></ms-player-box>`)}
                    </div>
                    ${A(s,()=>c`
                        <div class="ms-settings-overlay"><div class="ms-page"><ms-settings-page></ms-settings-page></div></div>
                    `)}
                </div>
                ${t?o:C}
            </div>
        `}_renderPage(t){if(this._status.value==="restoring")return su();switch(t.page){case"library":return c`<ms-library-page .route=${t}></ms-library-page>`;case"radio":return c`<ms-radio-source .route=${t} ?compact=${this._compact.matches}></ms-radio-source>`;case"youtube":return c`<ms-youtube-source .route=${t} ?compact=${this._compact.matches}></ms-youtube-source>`;case"playlists":return c`<ms-playlists-page .route=${t}></ms-playlists-page>`;case"player":return c`<ms-player-page></ms-player-page>`;case"add":return t.add.view==="home"?c`<ms-add-page .view=${t.add}></ms-add-page>`:c`<ms-station-directory .view=${t.add} ?compact=${this._compact.matches}></ms-station-directory>`;case"not-found":return c`
                    <div class="rl-column rl-height-fill">
                        ${xt({title:"Not found",back:{label:"Library",path:_s}})}
                        ${ve("Nothing is at this address")}
                    </div>
                `;case"settings":case"auth-callback":return C}}};Fl([D()],qr.prototype,"_route",2);Fl([D()],qr.prototype,"_libraryHref",2);qr=Fl([R("ms-app")],qr);mm();vm();Q0();h8();async function h8(){const t=await N4();$4(t.plays),G3(t.volume),Z3(t.boxCorner),f4(t.stations),y4(t.playlists),L4(t.videos),V3(),d3(),M1(),G4(t.sync,t.volume),u4(t.shuffle),n4(t.resumePoint),w.dispatch(Yy())}export{Rh as _};
