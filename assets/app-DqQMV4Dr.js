import{o as Mm,a as Om,g as wu,b as Im,s as zm,t as Fm,c as Dm,f as Bm}from"./theme-DsTOtm95.js";import{D as Nm,c as Vm,a as jm,s as Um,t as Hm,f as Ym,b as Fe,A as gs,d as qm}from"./count-installs-BqJ3xqex.js";/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var yu=()=>({checkValidity(t){const e=t.input,s={message:"",isValid:!0,invalidKeys:[]};if(!e)return s;let i=!0;if("checkValidity"in e&&(i=e.checkValidity()),i)return s;if(s.isValid=!1,"validationMessage"in e&&(s.message=e.validationMessage),!("validity"in e))return s.invalidKeys.push("customError"),s;for(const r in e.validity){if(r==="valid")continue;const n=r;e.validity[n]&&s.invalidKeys.push(n)}return s}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var bu=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Km=Object.defineProperty,Wm=Object.getOwnPropertyDescriptor,_u=t=>{throw TypeError(t)},w=(t,e,s,i)=>{for(var r=i>1?void 0:i?Wm(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&Km(e,s,r),r},$u=(t,e,s)=>e.has(t)||_u("Cannot "+s),Xm=(t,e,s)=>($u(t,e,"read from private field"),e.get(t)),Gm=(t,e,s)=>e.has(t)?_u("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,s),Jm=(t,e,s,i)=>($u(t,e,"write to private field"),e.set(t,s),s);/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const cr=globalThis,Da=cr.ShadowRoot&&(cr.ShadyCSS===void 0||cr.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ba=Symbol(),Ql=new WeakMap;let xu=class{constructor(e,s,i){if(this._$cssResult$=!0,i!==Ba)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=s}get styleSheet(){let e=this.o;const s=this.t;if(Da&&e===void 0){const i=s!==void 0&&s.length===1;i&&(e=Ql.get(s)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&Ql.set(s,e))}return e}toString(){return this.cssText}};const Zm=t=>new xu(typeof t=="string"?t:t+"",void 0,Ba),Dt=(t,...e)=>{const s=t.length===1?t[0]:e.reduce((i,r,n)=>i+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+t[n+1],t[0]);return new xu(s,t,Ba)},Qm=(t,e)=>{if(Da)t.adoptedStyleSheets=e.map(s=>s instanceof CSSStyleSheet?s:s.styleSheet);else for(const s of e){const i=document.createElement("style"),r=cr.litNonce;r!==void 0&&i.setAttribute("nonce",r),i.textContent=s.cssText,t.appendChild(i)}},tc=Da?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let s="";for(const i of e.cssRules)s+=i.cssText;return Zm(s)})(t):t;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:t2,defineProperty:e2,getOwnPropertyDescriptor:s2,getOwnPropertyNames:i2,getOwnPropertySymbols:r2,getPrototypeOf:n2}=Object,rn=globalThis,ec=rn.trustedTypes,o2=ec?ec.emptyScript:"",a2=rn.reactiveElementPolyfillSupport,Qs=(t,e)=>t,_r={toAttribute(t,e){switch(e){case Boolean:t=t?o2:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=t!==null;break;case Number:s=t===null?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch{s=null}}return s}},Na=(t,e)=>!t2(t,e),sc={attribute:!0,type:String,converter:_r,reflect:!1,useDefault:!1,hasChanged:Na};Symbol.metadata??=Symbol("metadata"),rn.litPropertyMetadata??=new WeakMap;let os=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,s=sc){if(s.state&&(s.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((s=Object.create(s)).wrapped=!0),this.elementProperties.set(e,s),!s.noAccessor){const i=Symbol(),r=this.getPropertyDescriptor(e,i,s);r!==void 0&&e2(this.prototype,e,r)}}static getPropertyDescriptor(e,s,i){const{get:r,set:n}=s2(this.prototype,e)??{get(){return this[s]},set(o){this[s]=o}};return{get:r,set(o){const a=r?.call(this);n?.call(this,o),this.requestUpdate(e,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??sc}static _$Ei(){if(this.hasOwnProperty(Qs("elementProperties")))return;const e=n2(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Qs("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Qs("properties"))){const s=this.properties,i=[...i2(s),...r2(s)];for(const r of i)this.createProperty(r,s[r])}const e=this[Symbol.metadata];if(e!==null){const s=litPropertyMetadata.get(e);if(s!==void 0)for(const[i,r]of s)this.elementProperties.set(i,r)}this._$Eh=new Map;for(const[s,i]of this.elementProperties){const r=this._$Eu(s,i);r!==void 0&&this._$Eh.set(r,s)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const s=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const r of i)s.unshift(tc(r))}else e!==void 0&&s.push(tc(e));return s}static _$Eu(e,s){const i=s.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Qm(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,s,i){this._$AK(e,i)}_$ET(e,s){const i=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,i);if(r!==void 0&&i.reflect===!0){const n=(i.converter?.toAttribute!==void 0?i.converter:_r).toAttribute(s,i.type);this._$Em=e,n==null?this.removeAttribute(r):this.setAttribute(r,n),this._$Em=null}}_$AK(e,s){const i=this.constructor,r=i._$Eh.get(e);if(r!==void 0&&this._$Em!==r){const n=i.getPropertyOptions(r),o=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:_r;this._$Em=r;const a=o.fromAttribute(s,n.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,s,i,r=!1,n){if(e!==void 0){const o=this.constructor;if(r===!1&&(n=this[e]),i??=o.getPropertyOptions(e),!((i.hasChanged??Na)(n,s)||i.useDefault&&i.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,i))))return;this.C(e,s,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,s,{useDefault:i,reflect:r,wrapped:n},o){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??s??this[e]),n!==!0||o!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(s=void 0),this._$AL.set(e,s)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(s){Promise.reject(s)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[r,n]of this._$Ep)this[r]=n;this._$Ep=void 0}const i=this.constructor.elementProperties;if(i.size>0)for(const[r,n]of i){const{wrapped:o}=n,a=this[r];o!==!0||this._$AL.has(r)||a===void 0||this.C(r,void 0,n,a)}}let e=!1;const s=this._$AL;try{e=this.shouldUpdate(s),e?(this.willUpdate(s),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(s)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(s)}willUpdate(e){}_$AE(e){this._$EO?.forEach(s=>s.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(s=>this._$ET(s,this[s])),this._$EM()}updated(e){}firstUpdated(e){}};os.elementStyles=[],os.shadowRootOptions={mode:"open"},os[Qs("elementProperties")]=new Map,os[Qs("finalized")]=new Map,a2?.({ReactiveElement:os}),(rn.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Va=globalThis,ic=t=>t,$r=Va.trustedTypes,rc=$r?$r.createPolicy("lit-html",{createHTML:t=>t}):void 0,Cu="$lit$",he=`lit$${Math.random().toFixed(9).slice(2)}$`,ku="?"+he,l2=`<${ku}>`,He=document,ii=()=>He.createComment(""),ri=t=>t===null||typeof t!="object"&&typeof t!="function",ja=Array.isArray,c2=t=>ja(t)||typeof t?.[Symbol.iterator]=="function",Hn=`[ 	
\f\r]`,Ws=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,nc=/-->/g,oc=/>/g,Pe=RegExp(`>|${Hn}(?:([^\\s"'>=/]+)(${Hn}*=${Hn}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ac=/'/g,lc=/"/g,Su=/^(?:script|style|textarea|title)$/i,d2=t=>(e,...s)=>({_$litType$:t,strings:e,values:s}),c=d2(1),ut=Symbol.for("lit-noChange"),x=Symbol.for("lit-nothing"),cc=new WeakMap,ze=He.createTreeWalker(He,129);function Lu(t,e){if(!ja(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return rc!==void 0?rc.createHTML(e):e}const u2=(t,e)=>{const s=t.length-1,i=[];let r,n=e===2?"<svg>":e===3?"<math>":"",o=Ws;for(let a=0;a<s;a++){const l=t[a];let d,h,u=-1,v=0;for(;v<l.length&&(o.lastIndex=v,h=o.exec(l),h!==null);)v=o.lastIndex,o===Ws?h[1]==="!--"?o=nc:h[1]!==void 0?o=oc:h[2]!==void 0?(Su.test(h[2])&&(r=RegExp("</"+h[2],"g")),o=Pe):h[3]!==void 0&&(o=Pe):o===Pe?h[0]===">"?(o=r??Ws,u=-1):h[1]===void 0?u=-2:(u=o.lastIndex-h[2].length,d=h[1],o=h[3]===void 0?Pe:h[3]==='"'?lc:ac):o===lc||o===ac?o=Pe:o===nc||o===oc?o=Ws:(o=Pe,r=void 0);const p=o===Pe&&t[a+1].startsWith("/>")?" ":"";n+=o===Ws?l+l2:u>=0?(i.push(d),l.slice(0,u)+Cu+l.slice(u)+he+p):l+he+(u===-2?a:p)}return[Lu(t,n+(t[s]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]};class ni{constructor({strings:e,_$litType$:s},i){let r;this.parts=[];let n=0,o=0;const a=e.length-1,l=this.parts,[d,h]=u2(e,s);if(this.el=ni.createElement(d,i),ze.currentNode=this.el.content,s===2||s===3){const u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(r=ze.nextNode())!==null&&l.length<a;){if(r.nodeType===1){if(r.hasAttributes())for(const u of r.getAttributeNames())if(u.endsWith(Cu)){const v=h[o++],p=r.getAttribute(u).split(he),g=/([.?@])?(.*)/.exec(v);l.push({type:1,index:n,name:g[2],strings:p,ctor:g[1]==="."?p2:g[1]==="?"?f2:g[1]==="@"?m2:nn}),r.removeAttribute(u)}else u.startsWith(he)&&(l.push({type:6,index:n}),r.removeAttribute(u));if(Su.test(r.tagName)){const u=r.textContent.split(he),v=u.length-1;if(v>0){r.textContent=$r?$r.emptyScript:"";for(let p=0;p<v;p++)r.append(u[p],ii()),ze.nextNode(),l.push({type:2,index:++n});r.append(u[v],ii())}}}else if(r.nodeType===8)if(r.data===ku)l.push({type:2,index:n});else{let u=-1;for(;(u=r.data.indexOf(he,u+1))!==-1;)l.push({type:7,index:n}),u+=he.length-1}n++}}static createElement(e,s){const i=He.createElement("template");return i.innerHTML=e,i}}function ws(t,e,s=t,i){if(e===ut)return e;let r=i!==void 0?s._$Co?.[i]:s._$Cl;const n=ri(e)?void 0:e._$litDirective$;return r?.constructor!==n&&(r?._$AO?.(!1),n===void 0?r=void 0:(r=new n(t),r._$AT(t,s,i)),i!==void 0?(s._$Co??=[])[i]=r:s._$Cl=r),r!==void 0&&(e=ws(t,r._$AS(t,e.values),r,i)),e}class h2{constructor(e,s){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=s}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:s},parts:i}=this._$AD,r=(e?.creationScope??He).importNode(s,!0);ze.currentNode=r;let n=ze.nextNode(),o=0,a=0,l=i[0];for(;l!==void 0;){if(o===l.index){let d;l.type===2?d=new Ts(n,n.nextSibling,this,e):l.type===1?d=new l.ctor(n,l.name,l.strings,this,e):l.type===6&&(d=new v2(n,this,e)),this._$AV.push(d),l=i[++a]}o!==l?.index&&(n=ze.nextNode(),o++)}return ze.currentNode=He,r}p(e){let s=0;for(const i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,s),s+=i.strings.length-2):i._$AI(e[s])),s++}}class Ts{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,s,i,r){this.type=2,this._$AH=x,this._$AN=void 0,this._$AA=e,this._$AB=s,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const s=this._$AM;return s!==void 0&&e?.nodeType===11&&(e=s.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,s=this){e=ws(this,e,s),ri(e)?e===x||e==null||e===""?(this._$AH!==x&&this._$AR(),this._$AH=x):e!==this._$AH&&e!==ut&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):c2(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==x&&ri(this._$AH)?this._$AA.nextSibling.data=e:this.T(He.createTextNode(e)),this._$AH=e}$(e){const{values:s,_$litType$:i}=e,r=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=ni.createElement(Lu(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(s);else{const n=new h2(r,this),o=n.u(this.options);n.p(s),this.T(o),this._$AH=n}}_$AC(e){let s=cc.get(e.strings);return s===void 0&&cc.set(e.strings,s=new ni(e)),s}k(e){ja(this._$AH)||(this._$AH=[],this._$AR());const s=this._$AH;let i,r=0;for(const n of e)r===s.length?s.push(i=new Ts(this.O(ii()),this.O(ii()),this,this.options)):i=s[r],i._$AI(n),r++;r<s.length&&(this._$AR(i&&i._$AB.nextSibling,r),s.length=r)}_$AR(e=this._$AA.nextSibling,s){for(this._$AP?.(!1,!0,s);e!==this._$AB;){const i=ic(e).nextSibling;ic(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}}class nn{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,s,i,r,n){this.type=1,this._$AH=x,this._$AN=void 0,this.element=e,this.name=s,this._$AM=r,this.options=n,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=x}_$AI(e,s=this,i,r){const n=this.strings;let o=!1;if(n===void 0)e=ws(this,e,s,0),o=!ri(e)||e!==this._$AH&&e!==ut,o&&(this._$AH=e);else{const a=e;let l,d;for(e=n[0],l=0;l<n.length-1;l++)d=ws(this,a[i+l],s,l),d===ut&&(d=this._$AH[l]),o||=!ri(d)||d!==this._$AH[l],d===x?e=x:e!==x&&(e+=(d??"")+n[l+1]),this._$AH[l]=d}o&&!r&&this.j(e)}j(e){e===x?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class p2 extends nn{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===x?void 0:e}}class f2 extends nn{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==x)}}class m2 extends nn{constructor(e,s,i,r,n){super(e,s,i,r,n),this.type=5}_$AI(e,s=this){if((e=ws(this,e,s,0)??x)===ut)return;const i=this._$AH,r=e===x&&i!==x||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,n=e!==x&&(i===x||r);r&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class v2{constructor(e,s,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=s,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){ws(this,e)}}const g2={I:Ts},w2=Va.litHtmlPolyfillSupport;w2?.(ni,Ts),(Va.litHtmlVersions??=[]).push("3.3.2");const y2=(t,e,s)=>{const i=s?.renderBefore??e;let r=i._$litPart$;if(r===void 0){const n=s?.renderBefore??null;i._$litPart$=r=new Ts(e.insertBefore(ii(),n),n,void 0,s??{})}return r._$AI(t),r};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ua=globalThis;let ds=class extends os{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const s=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=y2(s,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ut}};ds._$litElement$=!0,ds.finalized=!0,Ua.litElementHydrateSupport?.({LitElement:ds});const b2=Ua.litElementPolyfillSupport;b2?.({LitElement:ds});(Ua.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const E=t=>(e,s)=>{s!==void 0?s.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const _2={attribute:!0,type:String,converter:_r,reflect:!1,hasChanged:Na},$2=(t=_2,e,s)=>{const{kind:i,metadata:r}=s;let n=globalThis.litPropertyMetadata.get(r);if(n===void 0&&globalThis.litPropertyMetadata.set(r,n=new Map),i==="setter"&&((t=Object.create(t)).wrapped=!0),n.set(s.name,t),i==="accessor"){const{name:o}=s;return{set(a){const l=e.get.call(this);e.set.call(this,a),this.requestUpdate(o,l,t,!0,a)},init(a){return a!==void 0&&this.C(o,void 0,t,a),a}}}if(i==="setter"){const{name:o}=s;return function(a){const l=this[o];e.call(this,a),this.requestUpdate(o,l,t,!0,a)}}throw Error("Unsupported decorator location: "+i)};function f(t){return(e,s)=>typeof s=="object"?$2(t,e,s):((i,r,n)=>{const o=r.hasOwnProperty(n);return r.constructor.createProperty(n,i),o?Object.getOwnPropertyDescriptor(r,n):void 0})(t,e,s)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function D(t){return f({...t,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Au=(t,e,s)=>(s.configurable=!0,s.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,s),s);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function z(t,e){return(s,i,r)=>{const n=o=>o.renderRoot?.querySelector(t)??null;return Au(s,i,{get(){return n(this)}})}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let x2;function Tu(t){return(e,s)=>Au(e,s,{get(){return(this.renderRoot??(x2??=document.createDocumentFragment())).querySelectorAll(t)}})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var C2=Dt`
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
`,k2=/;\s+$/;function S2(t){return t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}function dc(t){const{property:e,value:s,element:i}=t;if(s){let r=i.getAttribute("style")||"";r&&(r.match(k2)||(r+=";"),r+=" ");const n=`${e}: ${s}`;return r.includes(n)?void 0:`${r}${n};`}return null}var dr,Ce=class extends ds{constructor(){super(),Gm(this,dr,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(e,s)=>{if(this.internals?.states)try{s?this.internals.states.add(e):this.internals.states.delete(e)}catch(i){if(String(i).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw i}},has:e=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(e)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let t=this.constructor;for(let[e,s]of t.elementProperties)s.default==="inherit"&&s.initial!==void 0&&typeof e=="string"&&this.customStates.set(`initial-${e}-${s.initial}`,!0)}static get styles(){const t=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[C2,...t]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(t,e,s){Xm(this,dr)||(this.constructor.elementProperties.forEach((i,r)=>{i.reflect&&this[r]!=null&&this.initialReflectedProperties.set(r,this[r])}),Jm(this,dr,!0)),super.attributeChangedCallback(t,e,s)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,s)=>{t.has(s)&&this[s]==null&&(this[s]=e)})}firstUpdated(t){super.firstUpdated(t),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(e=>{e.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(t){try{super.update(t)}catch(e){if(this.didSSR&&!this.hasUpdated){const s=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});s.error=e,this.dispatchEvent(s)}throw e}}setStyle(t,e){if(!this.style){const s=dc({property:S2(t),value:e,element:this});s&&this.setAttribute("style",s);return}this.style[t]=e}setStyleProperty(t,e){if(!this.style){const s=dc({property:t,value:e,element:this});s&&this.setAttribute("style",s);return}this.style.setProperty(t,e)}relayNativeEvent(t,e){t.stopImmediatePropagation(),this.dispatchEvent(new t.constructor(t.type,{...t,...e}))}};dr=new WeakMap;w([f()],Ce.prototype,"dir",2);w([f()],Ce.prototype,"lang",2);w([f({type:Boolean,reflect:!0,attribute:"did-ssr"})],Ce.prototype,"didSSR",2);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var L2=()=>({observedAttributes:["custom-error"],checkValidity(t){const e={message:"",isValid:!0,invalidKeys:[]};return t.customError&&(e.message=t.customError,e.isValid=!1,e.invalidKeys=["customError"]),e}}),St=class extends Ce{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=t=>{t.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new bu))},this.handleInteraction=t=>{const e=this.emittedEvents;e.includes(t.type)||e.push(t.type),e.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[L2()]}static get observedAttributes(){const t=new Set(super.observedAttributes||[]);for(const e of this.validators)if(e.observedAttributes)for(const s of e.observedAttributes)t.add(s);return[...t]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(t=>{this.addEventListener?.(t,this.handleInteraction)})}firstUpdated(...t){super.firstUpdated(...t),this.updateValidity()}willUpdate(t){if(t.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),t.has("value")||t.has("disabled")||t.has("defaultValue")){const e=this.value;this.updateFormValue(e)}t.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(t),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(t){if(Array.isArray(t)){if(this.name){const e=new FormData;for(const s of t)e.append(this.name,s);this.setValue(e,e)}}else this.setValue(t,t)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(t){t?this.setAttribute("form",t):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...t){const e=t[0],s=t[1];let i=t[2];i||(i=this.validationTarget),this.internals.setValidity(e,s,i||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){const t=!!this.required,e=this.internals.validity.valid,s=this.hasInteracted;this.customStates.set("required",t),this.customStates.set("optional",!t),this.customStates.set("invalid",!e),this.customStates.set("valid",e),this.customStates.set("user-invalid",!e&&s),this.customStates.set("user-valid",e&&s)}setCustomValidity(t){if(!t){this.customError=null,this.setValidity({});return}this.customError=t,this.setValidity({customError:!0},t,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(t){this.disabled=t,this.updateValidity()}formStateRestoreCallback(t,e){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...t){const[e,s]=t;this.internals.setFormValue(e,s)}get allValidators(){const t=this.constructor.validators||[],e=this.validators||[];return[...t,...e]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}const t=this.allValidators;if(!t?.length)return;const e={customError:!!this.customError},s=this.validationTarget||this.input||void 0;let i="";for(const r of t){const{isValid:n,message:o,invalidKeys:a}=r.checkValidity(this);n||(i||(i=o),a?.length>=0&&a.forEach(l=>e[l]=!0))}i||(i=this.validationMessage),this.setValidity(e,i,s)}};St.formAssociated=!0;w([f({reflect:!0})],St.prototype,"name",2);w([f({type:Boolean})],St.prototype,"disabled",2);w([f({state:!0,attribute:!1})],St.prototype,"valueHasChanged",2);w([f({state:!0,attribute:!1})],St.prototype,"hasInteracted",2);w([f({attribute:"custom-error",reflect:!0})],St.prototype,"customError",2);w([f({attribute:!1,state:!0,type:Object})],St.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var uc={small:"s",medium:"m",large:"l"},hc=new Set;function Ha(t,e){e in uc&&!hc.has(`${t}:${e}`)&&(hc.add(`${t}:${e}`),console.warn(`[${t}] size="${e}" is deprecated. Use size="${uc[e]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ya=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=s=>{const i=s.target;(this.slotNames.includes("[default]")&&!i.name||i.name&&this.slotNames.includes(i.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(t=>{if(t.nodeType===Node.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===Node.ELEMENT_NODE){const e=t;if(e.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(t){return this.host.querySelector?.(`:scope > [slot="${t}"]`)!==null}test(t,e){return e&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[e]:t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){const t=this.host.shadowRoot;t&&"addEventListener"in t&&t.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){const t=this.host.shadowRoot;t&&"removeEventListener"in t&&t.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qa=Dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var A2=Dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var T2=Dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function vt(t,e){const s={waitUntilFirstUpdate:!1,...e};return(i,r)=>{const{update:n}=i,o=Array.isArray(t)?t:[t];i.update=function(a){o.forEach(l=>{const d=l;if(a.has(d)){const h=a.get(d),u=this[d];h!==u&&(!s.waitUntilFirstUpdate||this.hasUpdated)&&this[r](h,u)}}),n.call(this,a)}}}const Oo=new Set,ls=new Map;let Gt,Ka="ltr",Wa="en";const Eu=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(Eu){const t=new MutationObserver(Ru);Ka=document.documentElement.dir||"ltr",Wa=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Pu(...t){t.map(e=>{const s=e.$code.toLowerCase();ls.has(s)?ls.set(s,Object.assign(Object.assign({},ls.get(s)),e)):ls.set(s,e),Gt||(Gt=e)}),Ru()}function Ru(){Eu&&(Ka=document.documentElement.dir||"ltr",Wa=document.documentElement.lang||navigator.language),[...Oo.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}let E2=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){Oo.add(this.host)}hostDisconnected(){Oo.delete(this.host)}dir(){return`${this.host.dir||Ka}`.toLowerCase()}lang(){const e=`${this.host.lang||Wa}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return Gt?Gt.$code.toLowerCase():"en"}}getTranslationData(e){var s,i;let r;try{r=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}const n=r.language.toLowerCase(),o=(i=(s=r.region)===null||s===void 0?void 0:s.toLowerCase())!==null&&i!==void 0?i:"",a=ls.get(`${n}-${o}`),l=ls.get(n);return{locale:r,language:n,region:o,primary:a,secondary:l}}exists(e,s){var i;const{primary:r,secondary:n}=this.getTranslationData((i=s.lang)!==null&&i!==void 0?i:this.lang());return s=Object.assign({includeFallback:!1},s),!!(r&&r[e]||n&&n[e]||s.includeFallback&&Gt&&Gt[e])}term(e,...s){const{primary:i,secondary:r}=this.getTranslationData(this.lang());let n;if(i&&i[e])n=i[e];else if(r&&r[e])n=r[e];else if(Gt&&Gt[e])n=Gt[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof n=="function"?n(...s):n}date(e,s){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),s).format(e)}number(e,s){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),s).format(e)}relativeTime(e,s,i){return new Intl.RelativeTimeFormat(this.lang(),i).format(e,s)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Mu={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(t,e,s)=>`${t} moved to position ${e} of ${s}`,columns:"Columns",compactPageXOfY:(t,e)=>`${t} of ${e}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:t=>`Create "${t}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:t=>`Enter at least ${t} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:t=>`Enter up to ${t} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:t=>`Filter by ${t}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,heading:"Heading",headingLevel:t=>`Heading ${t}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(t,e)=>`Insert ${t} by ${e} table`,italic:"Italic",jumpBackwardX:t=>`Jump back ${t} pages`,jumpForwardX:t=>`Jump forward ${t} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:t=>t===1?"1 character":`${t} characters`,numCharactersRemaining:t=>t===1?"1 character remaining":`${t} characters remaining`,numOptionsAvailable:t=>t===0?"No options available":t===1?"1 option available":`${t} options available`,numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,numRowsCopied:t=>t===1?"1 row copied":`${t} rows copied`,numRowsSelected:t=>t===1?"1 row selected":`${t} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(t,e,s)=>`${t}, ${e} of ${s}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(t,e)=>`Page ${t} of ${e}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:t=>t===1?"Select a range no longer than 1 day":`Select a range no longer than ${t} days`,rangeTooShort:t=>t===1?"Select a range at least 1 day long":`Select a range at least ${t} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(t,e)=>`${t} rows, ${e} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(t,e)=>`${t} of ${e}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:t=>`Selected: ${t}`,selectedRangeLabel:t=>`Selected range: ${t}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(t,e)=>`Showing ${t} of ${e} rows`,showingXtoYofZ:(t,e,s)=>`${t}–${e} of ${s}`,showPassword:"Show password",slideNum:t=>`Slide ${t}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(t,e)=>`Step ${t} of ${e}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:t=>t===1?"1 suggestion available":`${t} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:t=>`${t} added`,tagAlreadyAdded:t=>`${t} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:t=>`${t} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:t=>t===1?"Add at least 1 tag":`Add at least ${t} tags`,tooManyTags:t=>t===1?"Add no more than 1 tag":`Add no more than ${t} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};Pu(Mu);var P2=Mu;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Si=class extends E2{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};Pu(P2);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Jt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4},Li=t=>(...e)=>({_$litDirective$:t,values:e});let Ai=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,s,i){this._$Ct=e,this._$AM=s,this._$Ci=i}_$AS(e,s){return this.update(e,s)}update(e,s){return this.render(...s)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const T=Li(class extends Ai{constructor(t){if(super(t),t.type!==Jt.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(i=>i!=="")));for(const i in e)e[i]&&!this.nt?.has(i)&&this.st.add(i);return this.render(e)}const s=t.element.classList;for(const i of this.st)i in e||(s.remove(i),this.st.delete(i));for(const i in e){const r=!!e[i];r===this.st.has(i)||this.nt?.has(i)||(r?(s.add(i),this.st.add(i)):(s.remove(i),this.st.delete(i)))}return ut}});/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Y=t=>t??x;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ou=Symbol.for(""),R2=t=>{if(t?.r===Ou)return t?._$litStatic$},pc=(t,...e)=>({_$litStatic$:e.reduce((s,i,r)=>s+(n=>{if(n._$litStatic$!==void 0)return n._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${n}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(i)+t[r+1],t[0]),r:Ou}),fc=new Map,M2=t=>(e,...s)=>{const i=s.length;let r,n;const o=[],a=[];let l,d=0,h=!1;for(;d<i;){for(l=e[d];d<i&&(n=s[d],(r=R2(n))!==void 0);)l+=r+e[++d],h=!0;d!==i&&a.push(n),o.push(l),d++}if(d===i&&o.push(e[i]),h){const u=o.join("$$lit$$");(e=fc.get(u))===void 0&&(o.raw=o,fc.set(u,e=o)),s=a}return t(e,...s)},Yn=M2(c);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var B=class extends St{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new Ya(this,"[default]","start","end"),this.localize=new Si(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,yu()]}handleSizeChange(){Ha(this.localName,this.size)}constructLightDOMButton(){const t=document.createElement("button");for(const e of this.attributes)e.name!=="style"&&t.setAttribute(e.name,e.value);return t.type=this.type,t.style.position="absolute !important",t.style.width="0 !important",t.style.height="0 !important",t.style.clipPath="inset(50%) !important",t.style.overflow="hidden !important",t.style.whiteSpace="nowrap !important",this.name&&(t.name=this.name),t.value=this.value||"",t}handleClick(t){if(this.disabled||this.loading){t.preventDefault(),t.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let s=!1;const i=()=>{if(s||(s=!0,window.removeEventListener("click",r),t.defaultPrevented))return;const n=this.constructLightDOMButton();this.parentElement?.append(n),n.click(),n.remove()},r=n=>{n===t&&i()};window.addEventListener("click",r),setTimeout(i)}handleInvalid(){this.dispatchEvent(new bu)}handleLabelSlotChange(){const t=this.labelSlot.assignedNodes({flatten:!0});let e=!1,s=!1,i=!1,r=!1;[...t].forEach(n=>{if(n.nodeType===Node.ELEMENT_NODE){const o=n;o.localName==="wa-icon"?(s=!0,e||(e=o.label!==void 0)):r=!0}else n.nodeType===Node.TEXT_NODE&&(n.textContent?.trim()||"").length>0&&(i=!0)}),this.isIconButton=s&&!i&&!r,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!e&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...t){}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}render(){const t=this.isLink(),e=t?pc`a`:pc`button`;return Yn`
      <${e}
        part="base button"
        class=${T({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${Y(t?void 0:this.disabled)}
        type=${Y(t?void 0:this.type)}
        title=${this.title}
        name=${Y(t?void 0:this.name)}
        value=${Y(t?void 0:this.value)}
        href=${Y(t?this.href:void 0)}
        target=${Y(t?this.target:void 0)}
        download=${Y(t?this.download:void 0)}
        rel=${Y(t&&this.rel?this.rel:void 0)}
        role=${Y(t?void 0:"button")}
        aria-disabled=${Y(t&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?Yn`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?Yn`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${e}>
    `}};B.shadowRootOptions={...St.shadowRootOptions,delegatesFocus:!0};B.css=[A2,T2,qa];w([z(".button")],B.prototype,"button",2);w([z("slot:not([name])")],B.prototype,"labelSlot",2);w([D()],B.prototype,"invalid",2);w([D()],B.prototype,"isIconButton",2);w([f()],B.prototype,"title",2);w([f({reflect:!0})],B.prototype,"variant",2);w([f({reflect:!0})],B.prototype,"appearance",2);w([f({reflect:!0})],B.prototype,"size",2);w([vt("size")],B.prototype,"handleSizeChange",1);w([f({attribute:"with-caret",type:Boolean,reflect:!0})],B.prototype,"withCaret",2);w([f({attribute:"with-start",type:Boolean})],B.prototype,"withStart",2);w([f({attribute:"with-end",type:Boolean})],B.prototype,"withEnd",2);w([f({type:Boolean})],B.prototype,"disabled",2);w([f({type:Boolean,reflect:!0})],B.prototype,"loading",2);w([f({type:Boolean,reflect:!0})],B.prototype,"pill",2);w([f()],B.prototype,"type",2);w([f({reflect:!0})],B.prototype,"name",2);w([f({reflect:!0})],B.prototype,"value",2);w([f({reflect:!0})],B.prototype,"href",2);w([f()],B.prototype,"target",2);w([f()],B.prototype,"rel",2);w([f()],B.prototype,"download",2);w([f({attribute:"formaction"})],B.prototype,"formAction",2);w([f({attribute:"formenctype"})],B.prototype,"formEnctype",2);w([f({attribute:"formmethod"})],B.prototype,"formMethod",2);w([f({attribute:"formnovalidate",type:Boolean})],B.prototype,"formNoValidate",2);w([f({attribute:"formtarget"})],B.prototype,"formTarget",2);w([vt("disabled",{waitUntilFirstUpdate:!0})],B.prototype,"handleDisabledChange",1);w([vt("href")],B.prototype,"handleHrefChange",1);w([vt("loading",{waitUntilFirstUpdate:!0})],B.prototype,"handleLoadingChange",1);B=w([E("wa-button")],B);B.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var O2=Dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Io=class extends Ce{constructor(){super(...arguments),this.localize=new Si(this)}render(){return c`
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
    `}};Io.css=O2;Io=w([E("wa-spinner")],Io);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var I2=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var z2=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var F2=Dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var qn="",Kn="";function xr(){return qn||(qn=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),qn}function Iu(){return Kn||(Kn=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),Kn}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var D2="",zo="";function B2(){return D2.replace(/\/$/,"")}function N2(t){zo=t}function V2(){if(!zo){const t=document.querySelector("[data-fa-kit-code]");t&&N2(t.getAttribute("data-fa-kit-code")||"")}return zo}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var mc="7.3.0";function zu(t,e,s){let i="solid";return e==="chisel"&&(i="chisel-regular"),e==="etch"&&(i="etch-solid"),e==="graphite"&&(i="graphite-thin"),e==="jelly"&&(i="jelly-regular",s==="duo-regular"&&(i="jelly-duo-regular"),s==="fill-regular"&&(i="jelly-fill-regular")),e==="jelly-duo"&&(i="jelly-duo-regular"),e==="jelly-fill"&&(i="jelly-fill-regular"),e==="notdog"&&(s==="solid"&&(i="notdog-solid"),s==="duo-solid"&&(i="notdog-duo-solid")),e==="notdog-duo"&&(i="notdog-duo-solid"),e==="slab"&&((s==="solid"||s==="regular")&&(i="slab-regular"),s==="press-regular"&&(i="slab-press-regular")),e==="slab-press"&&(i="slab-press-regular"),e==="slab-duo"&&(i="slab-duo-regular"),e==="slab-press-duo"&&(i="slab-press-duo-regular"),e==="thumbprint"&&(i="thumbprint-light"),e==="utility"&&(i="utility-semibold"),e==="utility-duo"&&(i="utility-duo-semibold"),e==="utility-fill"&&(i="utility-fill-semibold"),e==="whiteboard"&&(i="whiteboard-semibold"),e==="mosaic"&&(i="mosaic-solid"),e==="pixel"&&(i="pixel-regular"),e==="vellum"&&(i="vellum-solid"),e==="classic"&&(s==="thin"&&(i="thin"),s==="light"&&(i="light"),s==="regular"&&(i="regular"),s==="solid"&&(i="solid")),e==="duotone"&&(s==="thin"&&(i="duotone-thin"),s==="light"&&(i="duotone-light"),s==="regular"&&(i="duotone-regular"),s==="solid"&&(i="duotone")),e==="sharp"&&(s==="thin"&&(i="sharp-thin"),s==="light"&&(i="sharp-light"),s==="regular"&&(i="sharp-regular"),s==="solid"&&(i="sharp-solid")),e==="sharp-duotone"&&(s==="thin"&&(i="sharp-duotone-thin"),s==="light"&&(i="sharp-duotone-light"),s==="regular"&&(i="sharp-duotone-regular"),s==="solid"&&(i="sharp-duotone-solid")),e==="brands"&&(i="brands"),i}function j2(t,e,s){const i=zu(t,e,s),r=B2();if(r)return`${r}/${i}/${t}.svg`;const n=V2();return n.length>0?`https://ka-p.fontawesome.com/releases/v${mc}/svgs/${i}/${t}.svg?token=${encodeURIComponent(n)}`:`https://ka-f.fontawesome.com/releases/v${mc}/svgs/${i}/${t}.svg`}var U2={name:"default",resolver:(t,e,s)=>j2(t,e||xr(),s||Iu()),mutator:(t,e)=>{if(t.hasAttribute("fill")||t.setAttribute("fill","currentColor"),e&&!t.hasAttribute("data-duotone-initialized")){const s=e.family||xr(),{variant:i}=e;if(s==="duotone"||s==="sharp-duotone"||s==="notdog-duo"||s==="notdog"&&i==="duo-solid"||s==="jelly-duo"||s==="jelly"&&i==="duo-regular"||s==="utility-duo"||s==="slab-duo"||s==="slab-press-duo"||s==="thumbprint"){const r=[...t.querySelectorAll("path")],n=r.find(a=>!a.hasAttribute("opacity")),o=r.find(a=>a.hasAttribute("opacity"));if(!n||!o)return;if(n.setAttribute("data-duotone-primary",""),o.setAttribute("data-duotone-secondary",""),e.swapOpacity&&n&&o){const a=o.getAttribute("opacity")||"0.4";n.style.setProperty("--path-opacity",a),o.style.setProperty("--path-opacity","1")}t.setAttribute("data-duotone-initialized","")}}}},H2=U2;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Y2={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function q2(t){return`data:image/svg+xml,${encodeURIComponent(t)}`}var Yi={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},vc=new Map,K2={name:"system",resolver:(t,e="classic",s="solid")=>{const i=a=>{const l=a?.[s]?.[t]??(Yi[s]??Yi.solid)[t]??Yi.regular[t]??Yi.regular["circle-question"];return l?q2(l):""},r=zu(t,xr(),Iu()),n=Y2[r];if(!n)return i();let o=vc.get(r);return o||(o=n().then(a=>a.default,()=>{}),vc.set(r,o)),o.then(i)},mutator:t=>{t.hasAttribute("fill")||t.setAttribute("fill","currentColor")}},W2=K2;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var X2=[H2,W2],Fu=new Set;function G2(t){Fu.add(t)}function J2(t){Fu.delete(t)}function Wn(t){return X2.find(e=>e.name===t)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{I:Z2}=g2,gc=t=>t,Q2=(t,e)=>t?._$litType$!==void 0,t0=t=>t.strings===void 0,wc=()=>document.createComment(""),Xs=(t,e,s)=>{const i=t._$AA.parentNode,r=e===void 0?t._$AB:e._$AA;if(s===void 0){const n=i.insertBefore(wc(),r),o=i.insertBefore(wc(),r);s=new Z2(n,o,t,t.options)}else{const n=s._$AB.nextSibling,o=s._$AM,a=o!==t;if(a){let l;s._$AQ?.(t),s._$AM=t,s._$AP!==void 0&&(l=t._$AU)!==o._$AU&&s._$AP(l)}if(n!==r||a){let l=s._$AA;for(;l!==n;){const d=gc(l).nextSibling;gc(i).insertBefore(l,r),l=d}}}return s},Re=(t,e,s=t)=>(t._$AI(e,s),t),e0={},Xa=(t,e=e0)=>t._$AH=e,s0=t=>t._$AH,Xn=t=>{t._$AR(),t._$AA.remove()};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gs=Symbol(),qi=Symbol(),Gn,Jn=new Map,Z=class extends Ce{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(t,e)=>{let s;if(e?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=c`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,await this.updateComplete;const i=this.shadowRoot.querySelector("[part='svg']");return typeof e.mutator=="function"&&e.mutator(i,this),this.svg}try{if(s=await fetch(t,{mode:"cors"}),!s.ok)return s.status===410?Gs:qi}catch{return qi}try{const i=document.createElement("div");i.innerHTML=await s.text();const r=i.firstElementChild;if(r?.tagName?.toLowerCase()!=="svg")return Gs;Gn||(Gn=new DOMParser);const o=Gn.parseFromString(r.outerHTML,"text/html").body.querySelector("svg");return o?(o.part.add("svg"),document.adoptNode(o)):Gs}catch{return Gs}}}connectedCallback(){super.connectedCallback(),G2(this)}firstUpdated(t){super.firstUpdated(t),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),J2(this)}async getIconSource(){const t=Wn(this.library),e=this.family||xr();if(this.name&&t){const s=this.canvas==="auto"||this.autoWidth;let i;try{i=await t.resolver(this.name,e,this.variant,s)}catch{i=void 0}return{url:i,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){const{url:t,fromLibrary:e}=await this.getIconSource(),s=e?Wn(this.library):void 0;if(!t){this.svg=null;return}let i=Jn.get(t);i||(i=this.resolveIcon(t,s),Jn.set(t,i));const r=await i;r===qi&&Jn.delete(t);const n=await this.getIconSource();if(t===n.url){if(Q2(r)){this.svg=r;return}switch(r){case qi:case Gs:this.svg=null,this.dispatchEvent(new I2);break;default:this.svg=r.cloneNode(!0),s?.mutator?.(this.svg,this),this.dispatchEvent(new z2)}}}willUpdate(t){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(t)}updated(t){super.updated(t);const e=Wn(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);const s=this.shadowRoot?.querySelector("svg");s&&e?.mutator?.(s,this)}render(){return this.hasUpdated?this.svg:c`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};Z.css=F2;w([D()],Z.prototype,"svg",2);w([f({reflect:!0})],Z.prototype,"name",2);w([f({reflect:!0})],Z.prototype,"family",2);w([f({reflect:!0})],Z.prototype,"variant",2);w([f({reflect:!0})],Z.prototype,"canvas",2);w([f({attribute:"auto-width",type:Boolean,reflect:!0})],Z.prototype,"autoWidth",2);w([f({attribute:"swap-opacity",type:Boolean,reflect:!0})],Z.prototype,"swapOpacity",2);w([f()],Z.prototype,"src",2);w([f()],Z.prototype,"label",2);w([f({reflect:!0})],Z.prototype,"library",2);w([f({type:Number,reflect:!0})],Z.prototype,"rotate",2);w([f({type:String,reflect:!0})],Z.prototype,"flip",2);w([f({type:String,reflect:!0})],Z.prototype,"animation",2);w([vt("label")],Z.prototype,"handleLabelChange",1);w([vt(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],Z.prototype,"setIcon",1);Z=w([E("wa-icon")],Z);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var i0=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Du(t,e){const s=t.metaKey||t.ctrlKey||t.shiftKey||t.altKey;t.key==="Enter"&&!s&&setTimeout(()=>{!t.defaultPrevented&&!t.isComposing&&a0(e)})}var r0=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),n0=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),o0=t=>{const e=t?.localName;if(!e||!!!r0.get(e))return!1;if(e!=="input"&&e!=="wa-input")return!0;const i=t.type;return!!n0.get(i)};function a0(t){let e=null;if("form"in t&&(e=t.form),!e&&"getForm"in t&&(e=t.getForm()),!e)return;const s=Array.from(e.elements),i=s.find(r=>r.type==="submit");if(i){if(i.matches(":disabled"))return;["input","button"].includes(i.localName)?e.requestSubmit(i):i.click();return}s.filter(o0).length===1&&e.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var l0=Dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Bu=Dt`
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
 */const Nu=Li(class extends Ai{constructor(t){if(super(t),t.type!==Jt.PROPERTY&&t.type!==Jt.ATTRIBUTE&&t.type!==Jt.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!t0(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===ut||e===x)return e;const s=t.element,i=t.name;if(t.type===Jt.PROPERTY){if(e===s[i])return ut}else if(t.type===Jt.BOOLEAN_ATTRIBUTE){if(!!e===s.hasAttribute(i))return ut}else if(t.type===Jt.ATTRIBUTE&&s.getAttribute(i)===e+"")return ut;return Xa(t),e}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var I=class extends St{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.hasSlotController=new Ya(this,"hint","label"),this.localize=new Si(this),this.title="",this.type="text",this._value=null,this.defaultValue=this.getAttribute("value")||null,this.size="m",this.appearance="outlined",this.pill=!1,this.label="",this.hint="",this.withClear=!1,this.placeholder="",this.readonly=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.withoutSpinButtons=!1,this.required=!1,this.spellcheck=!0,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,yu()]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(t){this._value!==t&&(this.valueHasChanged=!0,this._value=t)}updateFormValue(t){if(t==null){this.setValue("",null);return}super.updateFormValue(t)}handleSizeChange(){Ha(this.localName,this.size)}handleChange(t){this.value=this.input.value,this.relayNativeEvent(t,{bubbles:!0,composed:!0})}handleClearClick(t){t.preventDefault(),this.value!==""&&(this.value="",this.updateComplete.then(()=>{this.dispatchEvent(new i0),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})),this.input.focus()}handleInput(){this.value=this.input.value}handleKeyDown(t){Du(t,this)}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}updated(t){if(super.updated(t),t.has("value")||t.has("defaultValue")||t.has("type")){const s=["number","date","time","datetime-local"];this.input&&s.includes(this.type)&&this.value&&this.input.value!==this.value&&(this._value=this.input.value),this.customStates.set("blank",!this.value),this.updateValidity()}t.size===1&&t.has("validity")||this.updateValidity()}handleStepChange(){this.input.step=String(this.step),this.updateValidity()}focus(t){this.input.focus(t)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(t,e,s="none"){this.input.setSelectionRange(t,e,s)}setRangeText(t,e,s,i="preserve"){const r=e??this.input.selectionStart,n=s??this.input.selectionEnd;this.input.setRangeText(t,r,n,i),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){"showPicker"in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}formResetCallback(){this.value=null,this.input&&(this.input.value=this.value),super.formResetCallback()}render(){const t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),s=this.label?!0:!!t,i=this.hint?!0:!!e,r=this.withClear&&!this.disabled&&!this.readonly,n=(!this.didSSR||this.hasUpdated)&&r&&(typeof this.value=="number"||this.value&&this.value.length>0);return c`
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
          name=${Y(this.name)}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          placeholder=${Y(this.placeholder)}
          minlength=${Y(this.minlength)}
          maxlength=${Y(this.maxlength)}
          min=${Y(this.min)}
          max=${Y(this.max)}
          step=${Y(this.step)}
          .value=${Nu(this.value??"")}
          autocapitalize=${Y(this.autocapitalize)}
          autocomplete=${Y(this.autocomplete)}
          autocorrect=${this.autocorrect?"on":"off"}
          ?autofocus=${this.autofocus}
          spellcheck=${this.spellcheck}
          pattern=${Y(this.pattern)}
          enterkeyhint=${Y(this.enterkeyhint)}
          inputmode=${Y(this.inputmode)}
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
    `}};I.css=[qa,Bu,l0];I.shadowRootOptions={...St.shadowRootOptions,delegatesFocus:!0};w([z("input")],I.prototype,"input",2);w([f()],I.prototype,"title",2);w([f({reflect:!0})],I.prototype,"type",2);w([D()],I.prototype,"value",1);w([f({attribute:"value",reflect:!0})],I.prototype,"defaultValue",2);w([f({reflect:!0})],I.prototype,"size",2);w([vt("size")],I.prototype,"handleSizeChange",1);w([f({reflect:!0})],I.prototype,"appearance",2);w([f({type:Boolean,reflect:!0})],I.prototype,"pill",2);w([f()],I.prototype,"label",2);w([f({attribute:"hint"})],I.prototype,"hint",2);w([f({attribute:"with-clear",type:Boolean})],I.prototype,"withClear",2);w([f()],I.prototype,"placeholder",2);w([f({type:Boolean,reflect:!0})],I.prototype,"readonly",2);w([f({attribute:"password-toggle",type:Boolean})],I.prototype,"passwordToggle",2);w([f({attribute:"password-visible",type:Boolean})],I.prototype,"passwordVisible",2);w([f({attribute:"without-spin-buttons",type:Boolean,reflect:!0})],I.prototype,"withoutSpinButtons",2);w([f({type:Boolean,reflect:!0})],I.prototype,"required",2);w([f()],I.prototype,"pattern",2);w([f({type:Number})],I.prototype,"minlength",2);w([f({type:Number})],I.prototype,"maxlength",2);w([f()],I.prototype,"min",2);w([f()],I.prototype,"max",2);w([f()],I.prototype,"step",2);w([f()],I.prototype,"autocapitalize",2);w([f({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="off"),toAttribute:t=>t?"on":"off"}})],I.prototype,"autocorrect",2);w([f()],I.prototype,"autocomplete",2);w([f({type:Boolean})],I.prototype,"autofocus",2);w([f()],I.prototype,"enterkeyhint",2);w([f({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="false"),toAttribute:t=>t?"true":"false"}})],I.prototype,"spellcheck",2);w([f()],I.prototype,"inputmode",2);w([f({attribute:"with-label",type:Boolean})],I.prototype,"withLabel",2);w([f({attribute:"with-hint",type:Boolean})],I.prototype,"withHint",2);w([vt("step",{waitUntilFirstUpdate:!0})],I.prototype,"handleStepChange",1);I=w([E("wa-input")],I);I.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var c0=Dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*Vu(t=document.activeElement){t!=null&&(yield t,"shadowRoot"in t&&t.shadowRoot&&t.shadowRoot.mode!=="closed"&&(yield*Vu(t.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function d0(t,e){try{t.setPointerCapture(e.pointerId)}catch{}}var Zn=typeof window<"u"&&"ontouchstart"in window,Ki=class{constructor(t,e){this.isActive=!1,this.isDragging=!1,this.handleDragStart=s=>{const i="touches"in s?s.touches[0].clientX:s.clientX,r="touches"in s?s.touches[0].clientY:s.clientY;this.isDragging||!Zn&&s.buttons>1||(this.isDragging=!0,s instanceof PointerEvent&&d0(this.element,s),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(i,r))},this.handleDragStop=s=>{const i="changedTouches"in s?s.changedTouches[0].clientX:s.clientX,r="changedTouches"in s?s.changedTouches[0].clientY:s.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(i,r)},this.handleDragMove=s=>{const i="touches"in s?s.touches[0].clientX:s.clientX,r="touches"in s?s.touches[0].clientY:s.clientY;window.getSelection()?.removeAllRanges(),this.options.move(i,r)},this.element=t,this.options={start:()=>{},stop:()=>{},move:()=>{},...e},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),Zn&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),Zn&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(t){(t!==void 0?t:!this.isActive)?this.start():this.stop()}};let u0="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict",h0=(t=21)=>{let e="",s=crypto.getRandomValues(new Uint8Array(t|=0));for(;t--;)e+=u0[s[t]&63];return e};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function wt(t,e,s){const i=r=>Object.is(r,-0)?0:r;return t<e?i(e):t>s?i(s):i(t)}function p0(t=""){return`${t}${h0()}`}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ju="important",f0=" !"+ju,K=Li(class extends Ai{constructor(t){if(super(t),t.type!==Jt.ATTRIBUTE||t.name!=="style"||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,s)=>{const i=t[s];return i==null?e:e+`${s=s.includes("-")?s:s.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${i};`},"")}update(t,[e]){const{style:s}=t.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(const i of this.ft)e[i]==null&&(this.ft.delete(i),i.includes("-")?s.removeProperty(i):s[i]=null);for(const i in e){const r=e[i];if(r!=null){this.ft.add(i);const n=typeof r=="string"&&r.endsWith(f0);i.includes("-")||n?s.setProperty(i,n?r.slice(0,-11):r,n?ju:""):s[i]=r}}return ut}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Qn(t,e,s){const i=(t-e)/s;return Math.abs(i-Math.round(i))>1e-9}var m0=()=>({observedAttributes:["min","max","step"],checkValidity(t){const e={message:"",isValid:!0,invalidKeys:[]},s=(i,r,n,o)=>{if(typeof document>"u")return"";const a=document.createElement("input");return a.type="range",a.min=String(r),a.max=String(n),a.step=String(o),a.value=String(i),a.checkValidity(),a.validationMessage};if(t.isRange){const i=t.minValue,r=t.maxValue;if(i<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=s(i,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(r>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=s(r,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1){const n=Qn(i,t.min,t.step),o=Qn(r,t.min,t.step);if(n||o){e.isValid=!1,e.invalidKeys.push("stepMismatch");const a=n?i:r;return e.message=s(a,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}}}else{const i=t.value;if(i<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=s(i,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(i>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=s(i,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1&&Qn(i,t.min,t.step))return e.isValid=!1,e.invalidKeys.push("stepMismatch"),e.message=s(i,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}return e}}),F=class extends St{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new Ya(this,"hint","label"),this.localize=new Si(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,m0()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){const e=this._value??this.minValue??0;return wt(e,this.min,this.max)}const t=this._value??this.defaultValue;return wt(t,this.min,this.max)}set value(t){t=Number(t)??this.minValue,this._value!==t&&(this.valueHasChanged=!0,this._value=t)}get isRange(){return this.range}handleSizeChange(){Ha(this.localName,this.size)}firstUpdated(t){super.firstUpdated(t),this.isRange?(this.draggableThumbMin=new Ki(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,s)=>{this.setThumbValueFromCoordinates(e,s,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new Ki(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,s)=>{this.setThumbValueFromCoordinates(e,s,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new Ki(this.track,{start:(e,s)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{const i=this.getValueFromCoordinates(e,s),r=Math.abs(i-this.minValue),n=Math.abs(i-this.maxValue);if(r===n)if(i>this.maxValue)this.activeThumb="max";else if(i<this.minValue)this.activeThumb="min";else{const o=this.localize.dir()==="rtl",a=this.orientation==="vertical",l=a?s:e,d=this.lastTrackPosition||l;this.lastTrackPosition=l;const h=l>d!==o&&!a||l<d&&a;this.activeThumb=h?"max":"min"}else this.activeThumb=r<=n?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(e,s,this.activeThumb),this.showRangeTooltips()},move:(e,s)=>{this.activeThumb&&this.setThumbValueFromCoordinates(e,s,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new Ki(this.slider,{start:(e,s)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(e,s),this.showTooltip()},move:(e,s)=>{this.setValueFromCoordinates(e,s)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(t){this.isRange&&(t.has("minValue")||t.has("maxValue")||t.has("min")||t.has("max"))&&(this.minValue=wt(this.minValue,this.min,this.maxValue),this.maxValue=wt(this.maxValue,this.minValue,this.max)),super.willUpdate(t)}updated(t){if(this.isRange&&(t.has("minValue")||t.has("maxValue"))&&this.updateFormValue(),t.has("disabled")||t.has("readonly")){const e=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(e),this.draggableThumbMax&&this.draggableThumbMax.toggle(e)),this.draggableTrack&&this.draggableTrack.toggle(e)}super.updated(t)}formDisabledCallback(t){this.disabled=t}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(t){const e=Number(this.step),s=Number(this.min),i=Number(this.max);t=Math.round((t-s)/e)*e+s,t=wt(t,s,i);const r=n=>(String(n).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(t.toFixed(Math.max(r(e),r(s))))}getPercentageFromValue(t){return(t-this.min)/(this.max-this.min)*100}getValueFromCoordinates(t,e){const s=this.localize.dir()==="rtl",i=this.orientation==="vertical",{top:r,right:n,bottom:o,left:a,height:l,width:d}=this.trackBoundingClientRect,h=i?e:t,u=i?{start:r,end:o,size:l}:{start:a,end:n,size:d},p=(i||s?u.end-h:h-u.start)/u.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*p)}handleBlur(){this.isRange?requestAnimationFrame(()=>{const t=this.shadowRoot?.activeElement;t===this.thumbMin||t===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(t){const e=t.target;this.isRange?(e===this.thumbMin?this.activeThumb="min":e===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(t){const e=this.localize.dir()==="rtl",s=t.target;if(this.disabled||this.readonly||this.isRange&&(s===this.thumbMin?this.activeThumb="min":s===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;const i=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value;let r=i;switch(t.key){case"ArrowUp":case(e?"ArrowLeft":"ArrowRight"):t.preventDefault(),r=this.clampAndRoundToStep(i+this.step);break;case"ArrowDown":case(e?"ArrowRight":"ArrowLeft"):t.preventDefault(),r=this.clampAndRoundToStep(i-this.step);break;case"Home":t.preventDefault(),r=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":t.preventDefault(),r=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":t.preventDefault();const n=Math.max(i+(this.max-this.min)/10,i+this.step);r=this.clampAndRoundToStep(n);break;case"PageDown":t.preventDefault();const o=Math.min(i-(this.max-this.min)/10,i-this.step);r=this.clampAndRoundToStep(o);break;case"Enter":Du(t,this);return}r!==i&&(this.isRange?(this.activeThumb==="min"?r>this.maxValue?(this.maxValue=r,this.minValue=r):this.minValue=Math.max(this.min,r):r<this.minValue?(this.minValue=r,this.maxValue=r):this.maxValue=Math.min(this.max,r),this.updateFormValue()):this.value=wt(r,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(t){t.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(t,e){const s=this.value;this.value=this.getValueFromCoordinates(t,e),this.value!==s&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(t,e,s){const i=this.getValueFromCoordinates(t,e),r=s==="min"?this.minValue:this.maxValue;s==="min"?i>this.maxValue?(this.maxValue=i,this.minValue=i):this.minValue=Math.max(this.min,i):i<this.minValue?(this.minValue=i,this.maxValue=i):this.maxValue=Math.min(this.max,i),r!==(s==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;const t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(t&&(t.open=!0),e&&(e.open=!1)):this.activeThumb==="max"&&(e&&(e.open=!0),t&&(t.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;const t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");t&&(t.open=!1),e&&(e.open=!1)}updateFormValue(t){if(this.isRange){const e=new FormData;e.append(this.name||"",String(this.minValue)),e.append(this.name||"",String(this.maxValue)),this.setValue(e,e);return}super.updateFormValue(t)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(const t of Vu())if(t===this.thumbMin){this.thumbMin.blur();break}else if(t===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){const t=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=wt(t,this.min,this.maxValue),this.updateFormValue()}else{const t=this.clampAndRoundToStep(this.value-this.step);this.value=t}}stepUp(){if(this.isRange){const t=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=wt(t,this.minValue,this.max),this.updateFormValue()}else{const t=this.clampAndRoundToStep(this.value+this.step);this.value=t}}render(){const t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),s=this.label?!0:!!t,i=this.hint?!0:!!e,r=this.hasSlotController.test("reference"),n=T({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),o=[];if(this.withMarkers)for(let v=this.min;v<=this.max;v+=this.step)o.push(this.getPercentageFromValue(v));const a=c`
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
            ${o.map(v=>c`<span part="marker" class="marker" style=${K({"--position":`${v}%`})}></span>`)}
          </div>
        `:"",h=r?c`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        `:"",u=(v,p)=>this.withTooltip?c`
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
                ${typeof this.valueFormatter=="function"?this.valueFormatter(p):this.localize.number(p)}
              </span>
            </wa-tooltip>
          `:"";if(this.isRange){const v=wt(this.getPercentageFromValue(this.minValue),0,100),p=wt(this.getPercentageFromValue(this.maxValue),0,100);return c`
        ${a}

        <div id="slider" part="slider" class=${n}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${K({"--start":`${Math.min(v,p)}%`,"--end":`${Math.max(v,p)}%`})}
            ></div>

            ${d}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${K({"--position":`${v}%`})}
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
              style=${K({"--position":`${p}%`})}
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
      `}else{const v=wt(this.getPercentageFromValue(this.value),0,100),p=wt(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return c`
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
              style=${K({"--start":`${p}%`,"--end":`${v}%`})}
            ></div>

            ${d}
            <span id="thumb" part="thumb" style=${K({"--position":`${v}%`})}></span>
          </div>

          ${h} ${l}
        </div>

        ${u("thumb",this.value)}
      `}}};F.formAssociated=!0;F.observeSlots=!0;F.css=[qa,Bu,c0];w([z("#slider")],F.prototype,"slider",2);w([z("#thumb")],F.prototype,"thumb",2);w([z("#thumb-min")],F.prototype,"thumbMin",2);w([z("#thumb-max")],F.prototype,"thumbMax",2);w([z("#track")],F.prototype,"track",2);w([z("#tooltip")],F.prototype,"tooltip",2);w([f()],F.prototype,"label",2);w([f({attribute:"hint"})],F.prototype,"hint",2);w([f({reflect:!0})],F.prototype,"name",2);w([f({type:Number,attribute:"min-value"})],F.prototype,"minValue",2);w([f({type:Number,attribute:"max-value"})],F.prototype,"maxValue",2);w([f({attribute:"value",reflect:!0,type:Number})],F.prototype,"defaultValue",2);w([D()],F.prototype,"value",1);w([f({type:Boolean,reflect:!0})],F.prototype,"range",2);w([f({type:Boolean})],F.prototype,"disabled",2);w([f({type:Boolean,reflect:!0})],F.prototype,"readonly",2);w([f({reflect:!0})],F.prototype,"orientation",2);w([f({reflect:!0})],F.prototype,"size",2);w([vt("size")],F.prototype,"handleSizeChange",1);w([f({attribute:"indicator-offset",type:Number})],F.prototype,"indicatorOffset",2);w([f({type:Number})],F.prototype,"min",2);w([f({type:Number})],F.prototype,"max",2);w([f({type:Number})],F.prototype,"step",2);w([f({type:Boolean})],F.prototype,"autofocus",2);w([f({attribute:"tooltip-distance",type:Number})],F.prototype,"tooltipDistance",2);w([f({attribute:"tooltip-placement",reflect:!0})],F.prototype,"tooltipPlacement",2);w([f({attribute:"with-markers",type:Boolean})],F.prototype,"withMarkers",2);w([f({attribute:"with-tooltip",type:Boolean})],F.prototype,"withTooltip",2);w([f({attribute:"with-label",type:Boolean})],F.prototype,"withLabel",2);w([f({attribute:"with-hint",type:Boolean})],F.prototype,"withHint",2);w([f({attribute:!1})],F.prototype,"valueFormatter",2);F=w([E("wa-slider")],F);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var v0=Dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var g0=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var w0=class extends Event{constructor(t){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=t}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var y0=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var b0=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _0=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $0=Dt`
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
`;const ge=Math.min,ee=Math.max,Cr=Math.round,Wi=Math.floor,se=t=>({x:t,y:t}),x0={left:"right",right:"left",bottom:"top",top:"bottom"};function Uu(t,e,s){return ee(t,ge(e,s))}function Es(t,e){return typeof t=="function"?t(e):t}function Ye(t){return t.split("-")[0]}function Ps(t){return t.split("-")[1]}function Hu(t){return t==="x"?"y":"x"}function Ga(t){return t==="y"?"height":"width"}function Qt(t){const e=t[0];return e==="t"||e==="b"?"y":"x"}function Ja(t){return Hu(Qt(t))}function C0(t,e,s){s===void 0&&(s=!1);const i=Ps(t),r=Ja(t),n=Ga(r);let o=r==="x"?i===(s?"end":"start")?"right":"left":i==="start"?"bottom":"top";return e.reference[n]>e.floating[n]&&(o=kr(o)),[o,kr(o)]}function k0(t){const e=kr(t);return[Fo(t),e,Fo(e)]}function Fo(t){return t.includes("start")?t.replace("start","end"):t.replace("end","start")}const yc=["left","right"],bc=["right","left"],S0=["top","bottom"],L0=["bottom","top"];function A0(t,e,s){switch(t){case"top":case"bottom":return s?e?bc:yc:e?yc:bc;case"left":case"right":return e?S0:L0;default:return[]}}function T0(t,e,s,i){const r=Ps(t);let n=A0(Ye(t),s==="start",i);return r&&(n=n.map(o=>o+"-"+r),e&&(n=n.concat(n.map(Fo)))),n}function kr(t){const e=Ye(t);return x0[e]+t.slice(e.length)}function E0(t){var e,s,i,r;return{top:(e=t.top)!=null?e:0,right:(s=t.right)!=null?s:0,bottom:(i=t.bottom)!=null?i:0,left:(r=t.left)!=null?r:0}}function Yu(t){return typeof t!="number"?E0(t):{top:t,right:t,bottom:t,left:t}}function Sr(t){const{x:e,y:s,width:i,height:r}=t;return{width:i,height:r,top:s,left:e,right:e+i,bottom:s+r,x:e,y:s}}function _c(t,e,s){let{reference:i,floating:r}=t;const n=Qt(e),o=Ja(e),a=Ga(o),l=Ye(e),d=n==="y",h=i.x+i.width/2-r.width/2,u=i.y+i.height/2-r.height/2,v=i[a]/2-r[a]/2;let p;switch(l){case"top":p={x:h,y:i.y-r.height};break;case"bottom":p={x:h,y:i.y+i.height};break;case"right":p={x:i.x+i.width,y:u};break;case"left":p={x:i.x-r.width,y:u};break;default:p={x:i.x,y:i.y}}const g=Ps(e);return g&&(p[o]+=v*(g==="end"?1:-1)*(s&&d?-1:1)),p}async function P0(t,e){var s;e===void 0&&(e={});const{x:i,y:r,platform:n,rects:o,elements:a,strategy:l}=t,{boundary:d="clippingAncestors",rootBoundary:h="viewport",elementContext:u="floating",altBoundary:v=!1,padding:p=0}=Es(e,t),g=Yu(p),b=a[v?u==="floating"?"reference":"floating":u],_=Sr(await n.getClippingRect({element:(s=await(n.isElement==null?void 0:n.isElement(b)))==null||s?b:b.contextElement||await(n.getDocumentElement==null?void 0:n.getDocumentElement(a.floating)),boundary:d,rootBoundary:h,strategy:l})),S=u==="floating"?{x:i,y:r,width:o.floating.width,height:o.floating.height}:o.reference,C=await(n.getOffsetParent==null?void 0:n.getOffsetParent(a.floating)),k=await(n.isElement==null?void 0:n.isElement(C))&&await(n.getScale==null?void 0:n.getScale(C))||{x:1,y:1},L=Sr(n.convertOffsetParentRelativeRectToViewportRelativeRect?await n.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:S,offsetParent:C,strategy:l}):S);return{top:(_.top-L.top+g.top)/k.y,bottom:(L.bottom-_.bottom+g.bottom)/k.y,left:(_.left-L.left+g.left)/k.x,right:(L.right-_.right+g.right)/k.x}}const R0=50,M0=async(t,e,s)=>{const{placement:i="bottom",strategy:r="absolute",middleware:n=[],platform:o}=s,a=o.detectOverflow?o:{...o,detectOverflow:P0},l=await(o.isRTL==null?void 0:o.isRTL(e));let d=await o.getElementRects({reference:t,floating:e,strategy:r}),{x:h,y:u}=_c(d,i,l),v=i,p=0;const g={};for(let y=0;y<n.length;y++){const b=n[y];if(!b)continue;const{name:_,fn:S}=b,{x:C,y:k,data:L,reset:R}=await S({x:h,y:u,initialPlacement:i,placement:v,strategy:r,middlewareData:g,rects:d,platform:a,elements:{reference:t,floating:e}});h=C??h,u=k??u,g[_]={...g[_],...L},R&&p<R0&&(p++,typeof R=="object"&&(R.placement&&(v=R.placement),R.rects&&(d=R.rects===!0?await o.getElementRects({reference:t,floating:e,strategy:r}):R.rects),{x:h,y:u}=_c(d,v,l)),y=-1)}return{x:h,y:u,placement:v,strategy:r,middlewareData:g}},O0=t=>({name:"arrow",options:t,async fn(e){const{x:s,y:i,placement:r,rects:n,platform:o,elements:a,middlewareData:l}=e,{element:d,padding:h=0}=Es(t,e)||{};if(d==null)return{};const u=Yu(h),v={x:s,y:i},p=Ja(r),g=Ga(p),y=await o.getDimensions(d),b=p==="y",_=b?"top":"left",S=b?"bottom":"right",C=b?"clientHeight":"clientWidth",k=n.reference[g]+n.reference[p]-v[p]-n.floating[g],L=v[p]-n.reference[p],R=await(o.getOffsetParent==null?void 0:o.getOffsetParent(d));let P=R?R[C]:0;(!P||!await(o.isElement==null?void 0:o.isElement(R)))&&(P=a.floating[C]||n.floating[g]);const O=k/2-L/2,st=P/2-y[g]/2-1,X=ge(u[_],st),dt=ge(u[S],st),le=P-y[g]-dt,Vt=P/2-y[g]/2+O,At=Uu(X,Vt,le),Te=!l.arrow&&Ps(r)!=null&&Vt!==At&&n.reference[g]/2-(Vt<X?X:dt)-y[g]/2<0,Xt=Te?Vt<X?Vt-X:Vt-le:0;return{[p]:v[p]+Xt,data:{[p]:At,centerOffset:Vt-At-Xt,...Te&&{alignmentOffset:Xt}},reset:Te}}}),I0=function(t){return t===void 0&&(t={}),{name:"flip",options:t,async fn(e){var s,i;const{placement:r,middlewareData:n,rects:o,initialPlacement:a,platform:l,elements:d}=e,{mainAxis:h=!0,crossAxis:u=!0,fallbackPlacements:v,fallbackStrategy:p="bestFit",fallbackAxisSideDirection:g="none",flipAlignment:y=!0,...b}=Es(t,e);if((s=n.arrow)!=null&&s.alignmentOffset)return{};const _=Ye(r),S=Qt(a),C=Ye(a)===a,k=await(l.isRTL==null?void 0:l.isRTL(d.floating)),L=v||(C||!y?[kr(a)]:k0(a)),R=g!=="none";!v&&R&&L.push(...T0(a,y,g,k));const P=[a,...L],O=await l.detectOverflow(e,b),st=[];let X=((i=n.flip)==null?void 0:i.overflows)||[];if(h&&st.push(O[_]),u){const At=C0(r,o,k);st.push(O[At[0]],O[At[1]])}if(X=[...X,{placement:r,overflows:st}],!st.every(At=>At<=0)){var dt,le;const At=(((dt=n.flip)==null?void 0:dt.index)||0)+1,Te=P[At];if(Te&&(!(u==="alignment"?S!==Qt(Te):!1)||X.every(Tt=>Qt(Tt.placement)===S?Tt.overflows[0]>0:!0)))return{data:{index:At,overflows:X},reset:{placement:Te}};let Xt=(le=X.filter(Ee=>Ee.overflows[0]<=0).sort((Ee,Tt)=>Ee.overflows[1]-Tt.overflows[1])[0])==null?void 0:le.placement;if(!Xt)switch(p){case"bestFit":{var Vt;const Ee=(Vt=X.filter(Tt=>{if(R){const ce=Qt(Tt.placement);return ce===S||ce==="y"}return!0}).map(Tt=>[Tt.placement,Tt.overflows.filter(ce=>ce>0).reduce((ce,Rm)=>ce+Rm,0)]).sort((Tt,ce)=>Tt[1]-ce[1])[0])==null?void 0:Vt[0];Ee&&(Xt=Ee);break}case"initialPlacement":Xt=a;break}if(r!==Xt)return{reset:{placement:Xt}}}return{}}}},z0=new Set(["left","top"]);async function F0(t,e){const{placement:s,platform:i,elements:r}=t,n=await(i.isRTL==null?void 0:i.isRTL(r.floating)),o=Ye(s),a=Ps(s),l=Qt(s)==="y",d=z0.has(o)?-1:1,h=n&&l?-1:1,u=Es(e,t);let{mainAxis:v,crossAxis:p,alignmentAxis:g}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return a&&typeof g=="number"&&(p=a==="end"?g*-1:g),l?{x:p*h,y:v*d}:{x:v*d,y:p*h}}const D0=function(t){return t===void 0&&(t=0),{name:"offset",options:t,async fn(e){var s,i;const{x:r,y:n,placement:o,middlewareData:a}=e,l=await F0(e,t);return o===((s=a.offset)==null?void 0:s.placement)&&(i=a.arrow)!=null&&i.alignmentOffset?{}:{x:r+l.x,y:n+l.y,data:{...l,placement:o}}}}},B0=function(t){return t===void 0&&(t={}),{name:"shift",options:t,async fn(e){const{x:s,y:i,placement:r,platform:n}=e,{mainAxis:o=!0,crossAxis:a=!1,limiter:l={fn:S=>{let{x:C,y:k}=S;return{x:C,y:k}}},...d}=Es(t,e),h={x:s,y:i},u=await n.detectOverflow(e,d),v=Qt(r),p=Hu(v);let g=h[p],y=h[v];const b=(S,C)=>Uu(C+u[S==="y"?"top":"left"],C,C-u[S==="y"?"bottom":"right"]);o&&(g=b(p,g)),a&&(y=b(v,y));const _=l.fn({...e,[p]:g,[v]:y});return{..._,data:{x:_.x-s,y:_.y-i,enabled:{[p]:o,[v]:a}}}}}},N0=function(t){return t===void 0&&(t={}),{name:"size",options:t,async fn(e){const{placement:s,rects:i,platform:r,elements:n}=e,{apply:o=()=>{},...a}=Es(t,e),l=await r.detectOverflow(e,a),d=Ye(s),h=Ps(s),u=Qt(s)==="y",{width:v,height:p}=i.floating;let g,y;d==="top"||d==="bottom"?(g=d,y=h===(await(r.isRTL==null?void 0:r.isRTL(n.floating))?"start":"end")?"left":"right"):(y=d,g=h==="end"?"top":"bottom");const b=p-l.top-l.bottom,_=v-l.left-l.right,S=ge(p-l[g],b),C=ge(v-l[y],_),k=e.middlewareData.shift,L=!k;let R=S,P=C;k!=null&&k.enabled.x&&(P=_),k!=null&&k.enabled.y&&(R=b),L&&!h&&(u?P=v-2*ee(l.left,l.right):R=p-2*ee(l.top,l.bottom)),await o({...e,availableWidth:P,availableHeight:R});const O=await r.getDimensions(n.floating);return v!==O.width||p!==O.height?{reset:{rects:!0}}:{}}}};function on(){return typeof window<"u"}function Rs(t){return qu(t)?(t.nodeName||"").toLowerCase():"#document"}function at(t){var e;return(t==null||(e=t.ownerDocument)==null?void 0:e.defaultView)||window}function oe(t){var e;return(e=(qu(t)?t.ownerDocument:t.document)||window.document)==null?void 0:e.documentElement}function qu(t){return on()?t instanceof Node||t instanceof at(t).Node:!1}function Ht(t){return on()?t instanceof Element||t instanceof at(t).Element:!1}function ke(t){return on()?t instanceof HTMLElement||t instanceof at(t).HTMLElement:!1}function $c(t){return!on()||typeof ShadowRoot>"u"?!1:t instanceof ShadowRoot||t instanceof at(t).ShadowRoot}function an(t){const{overflow:e,overflowX:s,overflowY:i,display:r}=Yt(t);return/auto|scroll|overlay|hidden|clip/.test(e+i+s)&&r!=="inline"&&r!=="contents"}function V0(t){return/^(table|td|th)$/.test(Rs(t))}function ln(t){try{if(t.matches(":popover-open"))return!0}catch{}try{return t.matches(":modal")}catch{return!1}}const j0=/transform|translate|scale|rotate|perspective|filter/,U0=/paint|layout|strict|content/,Me=t=>!!t&&t!=="none";let to;function cn(t){const e=Ht(t)?Yt(t):t;return Me(e.transform)||Me(e.translate)||Me(e.scale)||Me(e.rotate)||Me(e.perspective)||!Za()&&(Me(e.backdropFilter)||Me(e.filter))||j0.test(e.willChange||"")||U0.test(e.contain||"")}function H0(t){let e=qe(t);for(;ke(e)&&!oi(e);){if(cn(e))return e;if(ln(e))return null;e=qe(e)}return null}function Za(){return to==null&&(to=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),to}function oi(t){return/^(html|body|#document)$/.test(Rs(t))}function Yt(t){return at(t).getComputedStyle(t)}function dn(t){return Ht(t)?{scrollLeft:t.scrollLeft,scrollTop:t.scrollTop}:{scrollLeft:t.scrollX,scrollTop:t.scrollY}}function qe(t){if(Rs(t)==="html")return t;const e=t.assignedSlot||t.parentNode||$c(t)&&t.host||oe(t);return $c(e)?e.host:e}function Ku(t){const e=qe(t);return oi(e)?(t.ownerDocument||t).body:ke(e)&&an(e)?e:Ku(e)}function ys(t,e,s){var i;e===void 0&&(e=[]),s===void 0&&(s=!0);const r=Ku(t),n=r===((i=t.ownerDocument)==null?void 0:i.body),o=at(r);if(n){const a=Do(o);return e.concat(o,o.visualViewport||[],an(r)?r:[],a&&s?ys(a):[])}else return e.concat(r,ys(r,[],s))}function Do(t){return t.parent&&Object.getPrototypeOf(t.parent)?t.frameElement:null}function Wu(t){const e=Yt(t);let s=parseFloat(e.width)||0,i=parseFloat(e.height)||0;const r=ke(t),n=r?t.offsetWidth:s,o=r?t.offsetHeight:i,a=Cr(s)!==n||Cr(i)!==o;return a&&(s=n,i=o),{width:s,height:i,$:a}}function Qa(t){return Ht(t)?t:t.contextElement}function us(t){const e=Qa(t);if(!ke(e))return se(1);const s=e.getBoundingClientRect(),{width:i,height:r,$:n}=Wu(e);let o=(n?Cr(s.width):s.width)/i,a=(n?Cr(s.height):s.height)/r;return(!o||!Number.isFinite(o))&&(o=1),(!a||!Number.isFinite(a))&&(a=1),{x:o,y:a}}const Y0=se(0);function Xu(t){const e=at(t);return!Za()||!e.visualViewport?Y0:{x:e.visualViewport.offsetLeft,y:e.visualViewport.offsetTop}}function q0(t,e,s){return e===void 0&&(e=!1),!!s&&e&&s===at(t)}function Ke(t,e,s,i){e===void 0&&(e=!1),s===void 0&&(s=!1);const r=t.getBoundingClientRect(),n=Qa(t);let o=se(1);e&&(i?Ht(i)&&(o=us(i)):o=us(t));const a=q0(n,s,i)?Xu(n):se(0);let l=(r.left+a.x)/o.x,d=(r.top+a.y)/o.y,h=r.width/o.x,u=r.height/o.y;if(n&&i){const v=at(n),p=Ht(i)?at(i):i;let g=v,y=Do(g);for(;y&&p!==g;){const b=us(y),_=y.getBoundingClientRect(),S=Yt(y),C=_.left+(y.clientLeft+parseFloat(S.paddingLeft))*b.x,k=_.top+(y.clientTop+parseFloat(S.paddingTop))*b.y;l*=b.x,d*=b.y,h*=b.x,u*=b.y,l+=C,d+=k,g=at(y),y=Do(g)}}return Sr({width:h,height:u,x:l,y:d})}function un(t,e){const s=dn(t).scrollLeft;return e?e.left+s:Ke(oe(t)).left+s}function Gu(t,e){const s=t.getBoundingClientRect(),i=s.left+e.scrollLeft-un(t,s),r=s.top+e.scrollTop;return{x:i,y:r}}function K0(t){let{elements:e,rect:s,offsetParent:i,strategy:r}=t;const n=r==="fixed",o=oe(i),a=e?ln(e.floating):!1;if(i===o||a&&n)return s;let l={scrollLeft:0,scrollTop:0},d=se(1);const h=se(0),u=ke(i);if((u||!n)&&((Rs(i)!=="body"||an(o))&&(l=dn(i)),u)){const p=Ke(i);d=us(i),h.x=p.x+i.clientLeft,h.y=p.y+i.clientTop}const v=o&&!u&&!n?Gu(o,l):se(0);return{width:s.width*d.x,height:s.height*d.y,x:s.x*d.x-l.scrollLeft*d.x+h.x+v.x,y:s.y*d.y-l.scrollTop*d.y+h.y+v.y}}function W0(t){return t.getClientRects?Array.from(t.getClientRects()):[]}function X0(t){const e=dn(t),s=t.ownerDocument.body,i=ee(t.scrollWidth,t.clientWidth,s.scrollWidth,s.clientWidth),r=ee(t.scrollHeight,t.clientHeight,s.scrollHeight,s.clientHeight);let n=-e.scrollLeft+un(t);const o=-e.scrollTop;return Yt(s).direction==="rtl"&&(n+=ee(t.clientWidth,s.clientWidth)-i),{width:i,height:r,x:n,y:o}}const G0=25;function J0(t,e,s){s===void 0&&(s="viewport");const i=s==="layoutViewport",r=at(t),n=oe(t),o=r.visualViewport;let a=n.clientWidth,l=n.clientHeight,d=0,h=0;if(o){const v=!Za()||e==="fixed";i?v||(d=-o.offsetLeft,h=-o.offsetTop):(a=o.width,l=o.height,v&&(d=o.offsetLeft,h=o.offsetTop))}if(un(n)<=0){const v=n.ownerDocument,p=v.body,g=getComputedStyle(p),y=v.compatMode==="CSS1Compat"&&parseFloat(g.marginLeft)+parseFloat(g.marginRight)||0,b=Math.abs(n.clientWidth-p.clientWidth-y),_=getComputedStyle(n).scrollbarGutter==="stable both-edges"?b/2:b;_<=G0&&(a-=_)}return{width:a,height:l,x:d,y:h}}function Z0(t,e){const s=Ke(t,!0,e==="fixed"),i=s.top+t.clientTop,r=s.left+t.clientLeft,n=us(t),o=t.clientWidth*n.x,a=t.clientHeight*n.y,l=r*n.x,d=i*n.y;return{width:o,height:a,x:l,y:d}}function xc(t,e,s){let i;if(e==="viewport"||e==="layoutViewport")i=J0(t,s,e);else if(e==="document")i=X0(oe(t));else if(Ht(e))i=Z0(e,s);else{const r=Xu(t);i={x:e.x-r.x,y:e.y-r.y,width:e.width,height:e.height}}return Sr(i)}function Q0(t,e){const s=e.get(t);if(s)return s;let i=ys(t,[],!1).filter(a=>Ht(a)&&Rs(a)!=="body"),r=null;const n=Yt(t).position==="fixed";let o=n?qe(t):t;for(;Ht(o)&&!oi(o);){const a=Yt(o),l=cn(o),d=r?r.position:n?"fixed":"";!l&&(d==="fixed"||d==="absolute"&&a.position==="static")?i=i.filter(u=>u!==o):r=a,o=qe(o)}return e.set(t,i),i}function tv(t){let{element:e,boundary:s,rootBoundary:i,strategy:r}=t;const o=[...s==="clippingAncestors"?ln(e)?[]:Q0(e,this._c):[].concat(s),i],a=xc(e,o[0],r);let l=a.top,d=a.right,h=a.bottom,u=a.left;for(let v=1;v<o.length;v++){const p=xc(e,o[v],r);l=ee(p.top,l),d=ge(p.right,d),h=ge(p.bottom,h),u=ee(p.left,u)}return{width:d-u,height:h-l,x:u,y:l}}function ev(t){const{width:e,height:s}=Wu(t);return{width:e,height:s}}function sv(t,e,s){const i=ke(e),r=oe(e),n=s==="fixed",o=Ke(t,!0,n,e);let a={scrollLeft:0,scrollTop:0};const l=se(0);if((i||!n)&&((Rs(e)!=="body"||an(r))&&(a=dn(e)),i)){const v=Ke(e,!0,n,e);l.x=v.x+e.clientLeft,l.y=v.y+e.clientTop}!i&&r&&(l.x=un(r));const d=r&&!i&&!n?Gu(r,a):se(0),h=o.left+a.scrollLeft-l.x-d.x,u=o.top+a.scrollTop-l.y-d.y;return{x:h,y:u,width:o.width,height:o.height}}function eo(t){return Yt(t).position==="static"}function Cc(t,e){if(!ke(t)||Yt(t).position==="fixed")return null;if(e)return e(t);let s=t.offsetParent;return oe(t)===s&&(s=s.ownerDocument.body),s}function Ju(t,e){const s=at(t);if(ln(t))return s;if(!ke(t)){let r=qe(t);for(;r&&!oi(r);){if(Ht(r)&&!eo(r))return r;r=qe(r)}return s}let i=Cc(t,e);for(;i&&V0(i)&&eo(i);)i=Cc(i,e);return i&&oi(i)&&eo(i)&&!cn(i)?s:i||H0(t)||s}const iv=async function(t){const e=this.getOffsetParent||Ju,s=this.getDimensions,i=await s(t.floating);return{reference:sv(t.reference,await e(t.floating),t.strategy),floating:{x:0,y:0,width:i.width,height:i.height}}};function rv(t){return Yt(t).direction==="rtl"}const ur={convertOffsetParentRelativeRectToViewportRelativeRect:K0,getDocumentElement:oe,getClippingRect:tv,getOffsetParent:Ju,getElementRects:iv,getClientRects:W0,getDimensions:ev,getScale:us,isElement:Ht,isRTL:rv};function Zu(t,e){return t.x===e.x&&t.y===e.y&&t.width===e.width&&t.height===e.height}function nv(t,e,s){let i=null,r;const n=oe(t);function o(){var h;clearTimeout(r),(h=i)==null||h.disconnect(),i=null}function a(h,u){h===void 0&&(h=!1),u===void 0&&(u=1),o();const v=t.getBoundingClientRect(),{left:p,top:g,width:y,height:b}=v;if(h||e(),!y||!b)return;const _=Wi(g),S=Wi(n.clientWidth-(p+y)),C=Wi(n.clientHeight-(g+b)),k=Wi(p),R={rootMargin:-_+"px "+-S+"px "+-C+"px "+-k+"px",threshold:ee(0,ge(1,u))||1};let P=!0;function O(st){const X=st[0].intersectionRatio;if(!Zu(v,t.getBoundingClientRect()))return a();if(X!==u){if(!P)return a();X?a(!1,X):r=setTimeout(()=>{a(!1,1e-7)},1e3)}P=!1}try{i=new IntersectionObserver(O,{...R,root:n.ownerDocument})}catch{i=new IntersectionObserver(O,R)}i.observe(t)}const l=at(t),d=()=>a(s);return l.addEventListener("resize",d),a(!0),()=>{l.removeEventListener("resize",d),o()}}function ov(t,e,s,i){i===void 0&&(i={});const{ancestorScroll:r=!0,ancestorResize:n=!0,elementResize:o=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=i,d=Qa(t),h=r||n?[...d?ys(d):[],...e?ys(e):[]]:[];h.forEach(_=>{r&&_.addEventListener("scroll",s),n&&_.addEventListener("resize",s)});const u=d&&a?nv(d,s,n):null;let v=-1,p=null;o&&(p=new ResizeObserver(_=>{let[S]=_;S&&S.target===d&&p&&e&&(p.unobserve(e),cancelAnimationFrame(v),v=requestAnimationFrame(()=>{var C;(C=p)==null||C.observe(e)})),s()}),d&&!l&&p.observe(d),e&&p.observe(e));let g,y=l?Ke(t):null;l&&b();function b(){const _=Ke(t);y&&!Zu(y,_)&&s(),y=_,g=requestAnimationFrame(b)}return s(),()=>{var _;h.forEach(S=>{r&&S.removeEventListener("scroll",s),n&&S.removeEventListener("resize",s)}),u?.(),(_=p)==null||_.disconnect(),p=null,l&&cancelAnimationFrame(g)}}const av=D0,lv=B0,cv=I0,kc=N0,dv=O0,uv=(t,e,s)=>{const i=new Map,r=s??{},n={...ur,...r.platform,_c:i};return M0(t,e,{...r,platform:n})};function hv(t){return pv(t)}function so(t){return t.assignedSlot?t.assignedSlot:t.parentNode instanceof ShadowRoot?t.parentNode.host:t.parentNode}function pv(t){for(let e=t;e;e=so(e))if(e instanceof Element&&getComputedStyle(e).display==="none")return null;for(let e=so(t);e;e=so(e)){if(!(e instanceof Element))continue;const s=getComputedStyle(e);if(s.display!=="contents"&&(s.position!=="static"||cn(s)||e.tagName==="BODY"))return e}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Sc(t){return t!==null&&typeof t=="object"&&"getBoundingClientRect"in t&&("contextElement"in t?t instanceof Element:!0)}var fv=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),j=class extends Ce{constructor(){super(...arguments),this.localize=new Si(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){const t=this.anchorEl.getBoundingClientRect(),e=this.popup.getBoundingClientRect(),s=this.placement.includes("top")||this.placement.includes("bottom");let i=0,r=0,n=0,o=0,a=0,l=0,d=0,h=0;s?t.top<e.top?(i=t.left,r=t.bottom,n=t.right,o=t.bottom,a=e.left,l=e.top,d=e.right,h=e.top):(i=e.left,r=e.bottom,n=e.right,o=e.bottom,a=t.left,l=t.top,d=t.right,h=t.top):t.left<e.left?(i=t.right,r=t.top,n=e.left,o=e.top,a=t.right,l=t.bottom,d=e.left,h=e.bottom):(i=e.right,r=e.top,n=t.left,o=t.top,a=e.right,l=e.bottom,d=t.left,h=t.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${i}px`),this.style.setProperty("--hover-bridge-top-left-y",`${r}px`),this.style.setProperty("--hover-bridge-top-right-x",`${n}px`),this.style.setProperty("--hover-bridge-top-right-y",`${o}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${d}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${h}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=fv,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(t){super.updated(t),t.has("active")&&(this.active?this.start():this.stop()),t.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){const t=this.getRootNode();this.anchorEl=t.getElementById(this.anchor)}else this.anchor instanceof Element||Sc(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();const t=ov(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){t();return}this.cleanup=t}async stop(){return new Promise(t=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>t())):t()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;const t=[av({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?t.push(kc({apply:({rects:i})=>{const r=this.sync==="width"||this.sync==="both",n=this.sync==="height"||this.sync==="both";this.popup.style.width=r?`${i.reference.width}px`:"",this.popup.style.height=n?`${i.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let e;this.SUPPORTS_POPOVER&&!Sc(this.anchor)&&this.boundary==="scroll"&&(e=ys(this.anchorEl).filter(i=>i instanceof Element)),this.flip&&t.push(cv({boundary:this.flipBoundary||e,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&t.push(lv({boundary:this.shiftBoundary||e,padding:this.shiftPadding})),this.autoSize?t.push(kc({boundary:this.autoSizeBoundary||e,padding:this.autoSizePadding,apply:({availableWidth:i,availableHeight:r})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${r}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${i}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&t.push(dv({element:this.arrowEl,padding:this.arrowPadding}));const s=this.SUPPORTS_POPOVER?i=>ur.getOffsetParent(i,hv):ur.getOffsetParent;uv(this.anchorEl,this.popup,{placement:this.placement,middleware:t,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...ur,getOffsetParent:s}}).then(({x:i,y:r,middlewareData:n,placement:o})=>{const a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[o.split("-")[0]];if(this.setAttribute("data-current-placement",o),Object.assign(this.popup.style,{left:`${i}px`,top:`${r}px`}),this.arrow){const d=n.arrow.x,h=n.arrow.y;let u="",v="",p="",g="";if(this.arrowPlacement==="start"){const y=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=typeof h=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",v=a?y:"",g=a?"":y}else if(this.arrowPlacement==="end"){const y=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";v=a?"":y,g=a?y:"",p=typeof h=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(g=typeof d=="number"?"calc(50% - var(--arrow-size-diagonal))":"",u=typeof h=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(g=typeof d=="number"?`${d}px`:"",u=typeof h=="number"?`${h}px`:"");Object.assign(this.arrowEl.style,{top:u,right:v,bottom:p,left:g,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new _0)}render(){return c`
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
    `}};j.css=$0;w([z(".popup")],j.prototype,"popup",2);w([z(".arrow")],j.prototype,"arrowEl",2);w([f({attribute:!1,type:Boolean})],j.prototype,"SUPPORTS_POPOVER",2);w([f()],j.prototype,"anchor",2);w([f({type:Boolean,reflect:!0})],j.prototype,"active",2);w([f({reflect:!0})],j.prototype,"placement",2);w([f()],j.prototype,"boundary",2);w([f({type:Number})],j.prototype,"distance",2);w([f({type:Number})],j.prototype,"skidding",2);w([f({type:Boolean})],j.prototype,"arrow",2);w([f({attribute:"arrow-placement"})],j.prototype,"arrowPlacement",2);w([f({attribute:"arrow-padding",type:Number})],j.prototype,"arrowPadding",2);w([f({type:Boolean})],j.prototype,"flip",2);w([f({attribute:"flip-fallback-placements",converter:{fromAttribute:t=>t.split(" ").map(e=>e.trim()).filter(e=>e!==""),toAttribute:t=>t.join(" ")}})],j.prototype,"flipFallbackPlacements",2);w([f({attribute:"flip-fallback-strategy"})],j.prototype,"flipFallbackStrategy",2);w([f({type:Object})],j.prototype,"flipBoundary",2);w([f({attribute:"flip-padding",type:Number})],j.prototype,"flipPadding",2);w([f({type:Boolean})],j.prototype,"shift",2);w([f({type:Object})],j.prototype,"shiftBoundary",2);w([f({attribute:"shift-padding",type:Number})],j.prototype,"shiftPadding",2);w([f({attribute:"auto-size"})],j.prototype,"autoSize",2);w([f()],j.prototype,"sync",2);w([f({type:Object})],j.prototype,"autoSizeBoundary",2);w([f({attribute:"auto-size-padding",type:Number})],j.prototype,"autoSizePadding",2);w([f({attribute:"hover-bridge",type:Boolean})],j.prototype,"hoverBridge",2);j=w([E("wa-popup")],j);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var De=[];function mv(t){Bo(t),De.push(t)}function Bo(t){for(let e=De.length-1;e>=0;e--)if(De[e]===t){De.splice(e,1);break}}function vv(t){return De.length>0&&De[De.length-1]===t}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Lc(t,e){return new Promise(s=>{function i(r){r.target===t&&(t.removeEventListener(e,i),s())}t.addEventListener(e,i)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function Ac(t,e){t.getAnimations(),t.classList.add(e),await new Promise(i=>requestAnimationFrame(()=>i()));const s=[];for(const i of t.getAnimations())i instanceof CSSAnimation&&i.effect?.getComputedTiming().endTime!==1/0&&s.push(i.finished);await Promise.allSettled(s),t.classList.remove(e)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Tc(t,e){for(;e;){if(e===t)return!0;e instanceof Element&&e.assignedSlot?e=e.assignedSlot:e.parentNode?e=e.parentNode:e instanceof ShadowRoot?e=e.host:e=null}return!1}var W=class extends Ce{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=t=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||t.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=t=>{t.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=t=>{this.hasTrigger("manual")||t.key==="Escape"&&this.open&&vv(this)&&(t.preventDefault(),t.stopPropagation(),this.hide())},this.handleDocumentClick=t=>{this.hasTrigger("manual")||this.anchor&&t.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=t=>{const e=t.relatedTarget,s=!!(e&&this.anchor&&Tc(this.anchor,e)),i=!!(e&&Tc(this,e));s||i||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=p0("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Bo(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(t){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(t)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(t){return this.trigger.split(" ").includes(t)}addToAriaLabelledBy(t,e){const i=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);i.includes(e)||(i.push(e),t.setAttribute("aria-labelledby",i.join(" ")))}removeFromAriaLabelledBy(t,e){const r=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(n=>n!==e);r.length>0?t.setAttribute("aria-labelledby",r.join(" ")):t.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}const t=new g0;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),mv(this)),this.body.hidden=!1,this.popup.active=!0,await Ac(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new b0)}else{const t=new w0;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Bo(this),await Ac(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new y0)}}handleForChange(){const t=this.getRootNode?.();if(!t)return;const e=this.for?t.getElementById?.(this.for):null,s=this.anchor;if(e===s)return;this.dismissedByPress=!1;const{signal:i}=this.eventController;e&&(this.addToAriaLabelledBy(e,this.id),e.addEventListener("blur",this.handleBlur,{capture:!0,signal:i}),e.addEventListener("focus",this.handleFocus,{capture:!0,signal:i}),e.addEventListener("click",this.handleClick,{signal:i}),e.addEventListener("pointerdown",this.handlePointerDown,{signal:i}),e.addEventListener("mouseover",this.handleMouseOver,{signal:i}),e.addEventListener("mouseout",this.handleMouseOut,{signal:i})),s&&(this.removeFromAriaLabelledBy(s,this.id),s.removeEventListener("blur",this.handleBlur,{capture:!0}),s.removeEventListener("focus",this.handleFocus,{capture:!0}),s.removeEventListener("click",this.handleClick),s.removeEventListener("pointerdown",this.handlePointerDown),s.removeEventListener("mouseover",this.handleMouseOver),s.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=e}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,Lc(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,Lc(this,"wa-after-hide")}render(){return c`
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
    `}};W.css=v0;W.dependencies={"wa-popup":j};w([z("slot:not([name])")],W.prototype,"defaultSlot",2);w([z(".body")],W.prototype,"body",2);w([z("wa-popup")],W.prototype,"popup",2);w([f()],W.prototype,"placement",2);w([f({type:Boolean,reflect:!0})],W.prototype,"disabled",2);w([f({type:Number})],W.prototype,"distance",2);w([f({type:Boolean,reflect:!0})],W.prototype,"open",2);w([f({type:Number})],W.prototype,"skidding",2);w([f({attribute:"show-delay",type:Number})],W.prototype,"showDelay",2);w([f({attribute:"hide-delay",type:Number})],W.prototype,"hideDelay",2);w([f()],W.prototype,"trigger",2);w([f({attribute:"without-arrow",type:Boolean,reflect:!0})],W.prototype,"withoutArrow",2);w([f()],W.prototype,"for",2);w([D()],W.prototype,"anchor",2);w([vt("open",{waitUntilFirstUpdate:!0})],W.prototype,"handleOpenChange",1);w([vt("for")],W.prototype,"handleForChange",1);w([vt(["distance","placement","skidding"])],W.prototype,"handleOptionsChange",1);w([vt("disabled")],W.prototype,"handleDisabledChange",1);W=w([E("wa-tooltip")],W);const Qu="ms-row-menu";function th(t){if(t instanceof CustomEvent&&t.type===Qu)return t.detail;const{top:e,left:s,bottom:i,right:r}=t.currentTarget.getBoundingClientRect();return{top:e,left:s,bottom:i,right:r}}function gv(){document.addEventListener("contextmenu",t=>{if(t.pointerType==="touch")return;const s=(t.target instanceof Element?t.target:void 0)?.closest(".ms-row")?.querySelector(".ms-row-more");if(!s)return;t.preventDefault();const i={top:t.clientY,left:t.clientX,bottom:t.clientY,right:t.clientX};s.dispatchEvent(new CustomEvent(Qu,{detail:i}))})}const wv='input, textarea, wa-input, wa-textarea, [contenteditable="true"]';function yv(){return navigator.standalone===!0&&navigator.maxTouchPoints>0?Math.max(innerHeight,outerHeight):innerHeight}function bv(){const t=document.documentElement,e=()=>{if(visualViewport&&visualViewport.scale!==1)return;t.style.setProperty("--ms-app-height",`${yv()}px`),(scrollX!==0||scrollY!==0)&&!document.activeElement?.closest(wv)&&scrollTo(0,0)};e(),addEventListener("resize",e),addEventListener("scroll",e),addEventListener("focusout",()=>setTimeout(e))}const eh="/auth/dropbox/",_v="/auth/dropbox",bs="/library",ot={radio:"/radio",youtube:"/youtube",playlists:"/playlists",player:"/player",settings:"/settings"},io=`${ot.radio}/find`,$v=["countries","genres","languages"],sh=["country","genre","language"];function Ms(){const[t]=location.hash.slice(1).split("?");return t.startsWith("/")?t:"/"}function ih(){const t=location.hash.slice(1),e=t.indexOf("?");return new URLSearchParams(e===-1?"":t.slice(e+1))}function jt(t){return`#${t}`}function xv(t){return t.startsWith("#")?t.slice(1):t}function hn(t){const e=t.replace(/\/+$/,"");switch(e){case _v:return{page:"auth-callback"};case ot.player:return{page:"player"};case ot.settings:return{page:"settings"};case ot.playlists:return{page:"playlists"};case ot.youtube:return{page:"youtube"};case ot.radio:return{page:"radio"}}const s=Pv(e.split("/").slice(1));if(!s)return;const[i,...r]=s;switch(i){case"playlists":return r.length===1?{page:"playlists",playlistId:r[0]}:void 0;case"youtube":return r.length===1?{page:"youtube",artist:r[0]}:void 0;case"radio":{const[n,...o]=r,a=n==="find"?kv(o):void 0;return a&&{page:"radio",directory:a}}case"library":return Cv(r);default:return}}function Cv([t,...e]){switch(t){case void 0:return{page:"library"};case"dropbox":return{page:"library",source:"dropbox",folder:e};default:return}}function kv(t){if(t.length===0)return{view:"find"};if(t.length===1)return $v.includes(t[0])?{view:"list",list:t[0]}:void 0;const e=Sv(t);return e&&{view:"stations",filter:e}}function Sv(t){if(t.length%2!==0)return;const e={};for(let s=0;s<t.length;s+=2){const i=sh.find(n=>n===t[s]),r=t[s+1];if(!i||e[i]!==void 0||!r||i==="country"&&!/^[A-Z]{2}$/.test(r))return;e[i]=r}return e}function We(t){return`${bs}/dropbox${t.map(e=>`/${encodeURIComponent(e)}`).join("")}`}function ai(){return ot.radio}function Be(t){switch(t.view){case"find":return io;case"list":return`${io}/${t.list}`;case"stations":{const{filter:e}=t,s=sh.flatMap(i=>{const r=e[i];return r?[`/${i}/${encodeURIComponent(r)}`]:[]});return`${io}${s.join("")}`}}}function hs(t){const e=t?.trim();return e?`${ot.youtube}/${encodeURIComponent(e)}`:ot.youtube}function Lv(){return ot.settings}function No(){Ei(bs)}function te(t){return t===void 0?ot.playlists:`${ot.playlists}/${encodeURIComponent(t)}`}function Av(t,e){if(t.page==="youtube"&&e.page==="youtube"){const s=t.artist===void 0?0:1,i=e.artist===void 0?0:1;return i===s?void 0:i>s?"dive":"back"}if(!(t.page!=="library"||e.page!=="library"||t.source!=="dropbox"||e.source!=="dropbox")&&e.folder.length!==t.folder.length)return e.folder.length>t.folder.length?"dive":"back"}function Tv(t,e){return t.page==="player"!=(e.page==="player")}function Ne(t,e=bs){return t==="library"?e:ot[t]}function Ev(t,e){const s=t.replace(/\/+$/,"")||"/";return(s==="/"||s===bs)&&e.fresh&&e.picksUp?ot.player:void 0}function Pv(t){try{return t.filter(Boolean).map(decodeURIComponent)}catch(e){if(e instanceof URIError)return;throw e}}function Rv(t,e){if(e===void 0)return t;switch(t.page){case"radio":return t.directory===void 0?{...t,reveal:e}:t;case"youtube":return{...t,reveal:e};case"playlists":return t.playlistId===void 0?{...t,reveal:e}:t;default:return t}}function tl(){const t=history.state;return typeof t?.dive=="number"?t.dive:0}function H(t,e={}){const s=Os(),i={};e.dive&&(i.dive=tl()+1),e.reveal!==void 0&&(i.reveal=e.reveal),s&&e.replace&&(i.overlay=!0),e.replace||s?history.replaceState(i,"",jt(t)):history.pushState(i,"",jt(t)),window.dispatchEvent(new PopStateEvent("popstate"))}function Ti(t,e){const s={replace:!0,reveal:e};if(!Os()){H(t,s);return}window.addEventListener("popstate",()=>H(t,s),{once:!0}),history.back()}function Mv(t,e){const s=()=>{history.replaceState({},"",jt(t)),H(e,{dive:!0})};if(!Os()){s();return}window.addEventListener("popstate",s,{once:!0}),history.back()}function Ov(){if(Os())return;const t={overlay:!0};history.pushState(t,"",location.href)}function Os(){return history.state?.overlay===!0}function Iv(){const t=history.state;if(typeof t?.reveal!="string")return;const{reveal:e,...s}=t;return history.replaceState(s,"",location.href),e}let Lr=!1;function rh(t,e){if(t===0){e();return}Lr=!0,window.addEventListener("popstate",()=>{Lr=!1,e()},{once:!0}),history.go(-t)}function Ei(t,e=1){if(Lr)return;const s=Math.min(e,tl());rh(s,()=>{s<e&&H(t,{replace:!0})})}function el(t,e){const s=Ms().replace(/\/+$/,"");if(Lr||t===s)return;if(e<=0){H(t,{dive:!0});return}const i=Math.min(e,tl()),r=i<e?s.split("/").slice(0,-e).join("/"):void 0;rh(i,()=>{r!==void 0&&H(r,{replace:!0}),H(t,{dive:!0})})}function Q(t){return`Minified Redux error #${t}; visit https://redux.js.org/Errors?code=${t} for the full message or use the non-minified dev environment for full errors. `}var zv=typeof Symbol=="function"&&Symbol.observable||"@@observable",Ec=zv,ro=()=>Math.random().toString(36).substring(7).split("").join("."),Fv={INIT:`@@redux/INIT${ro()}`,REPLACE:`@@redux/REPLACE${ro()}`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${ro()}`},Ar=Fv;function sl(t){if(typeof t!="object"||t===null)return!1;let e=t;for(;Object.getPrototypeOf(e)!==null;)e=Object.getPrototypeOf(e);return Object.getPrototypeOf(t)===e||Object.getPrototypeOf(t)===null}function nh(t,e,s){if(typeof t!="function")throw new Error(Q(2));if(typeof e=="function"&&typeof s=="function"||typeof s=="function"&&typeof arguments[3]=="function")throw new Error(Q(0));if(typeof e=="function"&&typeof s>"u"&&(s=e,e=void 0),typeof s<"u"){if(typeof s!="function")throw new Error(Q(1));return s(nh)(t,e)}let i=t,r=e,n=new Map,o=n,a=0,l=!1;function d(){o===n&&(o=new Map,n.forEach((b,_)=>{o.set(_,b)}))}function h(){if(l)throw new Error(Q(3));return r}function u(b){if(typeof b!="function")throw new Error(Q(4));if(l)throw new Error(Q(5));let _=!0;d();const S=a++;return o.set(S,b),function(){if(_){if(l)throw new Error(Q(6));_=!1,d(),o.delete(S),n=null}}}function v(b){if(!sl(b))throw new Error(Q(7));if(typeof b.type>"u")throw new Error(Q(8));if(typeof b.type!="string")throw new Error(Q(17));if(l)throw new Error(Q(9));try{l=!0,r=i(r,b)}finally{l=!1}return(n=o).forEach(S=>{S()}),b}function p(b){if(typeof b!="function")throw new Error(Q(10));i=b,v({type:Ar.REPLACE})}function g(){const b=u;return{subscribe(_){if(typeof _!="object"||_===null)throw new Error(Q(11));function S(){const k=_;k.next&&k.next(h())}return S(),{unsubscribe:b(S)}},[Ec](){return this}}}return v({type:Ar.INIT}),{dispatch:v,subscribe:u,getState:h,replaceReducer:p,[Ec]:g}}function Dv(t){Object.keys(t).forEach(e=>{const s=t[e];if(typeof s(void 0,{type:Ar.INIT})>"u")throw new Error(Q(12));if(typeof s(void 0,{type:Ar.PROBE_UNKNOWN_ACTION()})>"u")throw new Error(Q(13))})}function Bv(t){const e=Object.keys(t),s={};for(let n=0;n<e.length;n++){const o=e[n];typeof t[o]=="function"&&(s[o]=t[o])}const i=Object.keys(s);let r;try{Dv(s)}catch(n){r=n}return function(o={},a){if(r)throw r;let l=!1;const d={};for(let h=0;h<i.length;h++){const u=i[h],v=s[u],p=o[u],g=v(p,a);if(typeof g>"u")throw a&&a.type,new Error(Q(14));d[u]=g,l=l||g!==p}return l=l||i.length!==Object.keys(o).length,l?d:o}}function Tr(...t){return t.length===0?e=>e:t.length===1?t[0]:t.reduce((e,s)=>(...i)=>e(s(...i)))}function Nv(...t){return e=>(s,i)=>{const r=e(s,i);let n=()=>{throw new Error(Q(15))};const o={getState:r.getState,dispatch:(l,...d)=>n(l,...d)},a=t.map(l=>l(o));return n=Tr(...a)(r.dispatch),{...r,dispatch:n}}}function il(t){return sl(t)&&"type"in t&&typeof t.type=="string"}var oh=Symbol.for("immer-nothing"),Pc=Symbol.for("immer-draftable"),nt=Symbol.for("immer-state");function Pt(t,...e){throw new Error(`[Immer] minified error nr: ${t}. Full error at: https://bit.ly/3cXEKWf`)}var ht=Object,_s=ht.getPrototypeOf,Er="constructor",pn="prototype",Vo="configurable",Pr="enumerable",hr="writable",li="value",$t=t=>!!t&&!!t[nt];function Mt(t){return t?ah(t)||mn(t)||!!t[Pc]||!!t[Er]?.[Pc]||vn(t)||gn(t):!1}var Vv=ht[pn][Er].toString(),Rc=new WeakMap;function ah(t){if(!t||!rl(t))return!1;const e=_s(t);if(e===null||e===ht[pn])return!0;const s=ht.hasOwnProperty.call(e,Er)&&e[Er];if(s===Object)return!0;if(!as(s))return!1;let i=Rc.get(s);return i===void 0&&(i=Function.toString.call(s),Rc.set(s,i)),i===Vv}function fn(t,e,s=!0){Pi(t)===0?(s?Reflect.ownKeys(t):ht.keys(t)).forEach(r=>{e(r,t[r],t)}):t.forEach((i,r)=>e(r,i,t))}function Pi(t){const e=t[nt];return e?e.type_:mn(t)?1:vn(t)?2:gn(t)?3:0}var Mc=(t,e,s=Pi(t))=>s===2?t.has(e):ht[pn].hasOwnProperty.call(t,e),jo=(t,e,s=Pi(t))=>s===2?t.get(e):t[e],Rr=(t,e,s,i=Pi(t))=>{i===2?t.set(e,s):i===3?t.add(s):t[e]=s};function jv(t,e){return t===e?t!==0||1/t===1/e:t!==t&&e!==e}var mn=Array.isArray,vn=t=>t instanceof Map,gn=t=>t instanceof Set,rl=t=>typeof t=="object",as=t=>typeof t=="function",no=t=>typeof t=="boolean";function Uv(t){const e=+t;return Number.isInteger(e)&&String(e)===t}var Zt=t=>t.copy_||t.base_,nl=t=>t.modified_?t.copy_:t.base_;function Uo(t,e){if(vn(t))return new Map(t);if(gn(t))return new Set(t);if(mn(t))return Array[pn].slice.call(t);const s=ah(t);if(e===!0||e==="class_only"&&!s){const i=ht.getOwnPropertyDescriptors(t);delete i[nt];let r=Reflect.ownKeys(i);for(let n=0;n<r.length;n++){const o=r[n],a=i[o];a[hr]===!1&&(a[hr]=!0,a[Vo]=!0),(a.get||a.set)&&(i[o]={[Vo]:!0,[hr]:!0,[Pr]:a[Pr],[li]:t[o]})}return ht.create(_s(t),i)}else{const i=_s(t);if(i!==null&&s)return{...t};const r=ht.create(i);return ht.assign(r,t)}}function ol(t,e=!1){return wn(t)||$t(t)||!Mt(t)||(Pi(t)>1&&ht.defineProperties(t,{set:Xi,add:Xi,clear:Xi,delete:Xi}),ht.freeze(t),e&&fn(t,(s,i)=>{ol(i,!0)},!1)),t}function Hv(){Pt(2)}var Xi={[li]:Hv};function wn(t){return t===null||!rl(t)?!0:ht.isFrozen(t)}var Mr="MapSet",Ho="Patches",Oc="ArrayMethods",lh={};function Xe(t){const e=lh[t];return e||Pt(0,t),e}var Ic=t=>!!lh[t],ci,ch=()=>ci,Yv=(t,e)=>({drafts_:[],parent_:t,immer_:e,canAutoFreeze_:!0,unfinalizedDrafts_:0,handledSet_:new Set,processedForPatches_:new Set,mapSetPlugin_:Ic(Mr)?Xe(Mr):void 0,arrayMethodsPlugin_:Ic(Oc)?Xe(Oc):void 0});function zc(t,e){e&&(t.patchPlugin_=Xe(Ho),t.patches_=[],t.inversePatches_=[],t.patchListener_=e)}function Yo(t){qo(t),t.drafts_.forEach(qv),t.drafts_=null}function qo(t){t===ci&&(ci=t.parent_)}var Fc=t=>ci=Yv(ci,t);function qv(t){const e=t[nt];e.type_===0||e.type_===1?e.revoke_():e.revoked_=!0}function Dc(t,e){e.unfinalizedDrafts_=e.drafts_.length;const s=e.drafts_[0];if(t!==void 0&&t!==s){s[nt].modified_&&(Yo(e),Pt(4)),Mt(t)&&(t=Bc(e,t));const{patchPlugin_:r}=e;r&&r.generateReplacementPatches_(s[nt].base_,t,e)}else t=Bc(e,s);return Kv(e,t,!0),Yo(e),e.patches_&&e.patchListener_(e.patches_,e.inversePatches_),t!==oh?t:void 0}function Bc(t,e){if(wn(e))return e;const s=e[nt];if(!s)return Or(e,t.handledSet_,t);if(!yn(s,t))return e;if(!s.modified_)return s.base_;if(!s.finalized_){const{callbacks_:i}=s;if(i)for(;i.length>0;)i.pop()(t);hh(s,t)}return s.copy_}function Kv(t,e,s=!1){!t.parent_&&t.immer_.autoFreeze_&&t.canAutoFreeze_&&ol(e,s)}function dh(t){t.finalized_=!0,t.scope_.unfinalizedDrafts_--}var yn=(t,e)=>t.scope_===e,Wv=[];function uh(t,e,s,i){const r=Zt(t),n=t.type_;if(i!==void 0&&jo(r,i,n)===e){Rr(r,i,s,n);return}if(!t.draftLocations_){const a=t.draftLocations_=new Map;fn(r,(l,d)=>{if($t(d)){const h=a.get(d)||[];h.push(l),a.set(d,h)}})}const o=t.draftLocations_.get(e)??Wv;for(const a of o)Rr(r,a,s,n)}function Xv(t,e,s){t.callbacks_.push(function(r){const n=e;if(!n||!yn(n,r))return;r.mapSetPlugin_?.fixSetContents(n);const o=nl(n);uh(t,n.draft_??n,o,s),hh(n,r)})}function hh(t,e){if(t.modified_&&!t.finalized_&&(t.type_===3||t.type_===1&&t.allIndicesReassigned_||(t.assigned_?.size??0)>0)){const{patchPlugin_:i}=e;if(i){const r=i.getPath(t);r&&i.generatePatches_(t,r,e)}dh(t)}}function Gv(t,e,s){const{scope_:i}=t;if($t(s)){const r=s[nt];yn(r,i)&&r.callbacks_.push(function(){pr(t);const o=nl(r);uh(t,s,o,e)})}else Mt(s)&&t.callbacks_.push(function(){const n=Zt(t);t.type_===3?n.has(s)&&Or(s,i.handledSet_,i):jo(n,e,t.type_)===s&&i.drafts_.length>1&&(t.assigned_.get(e)??!1)===!0&&t.copy_&&Or(jo(t.copy_,e,t.type_),i.handledSet_,i)})}function Or(t,e,s){return!s.immer_.autoFreeze_&&s.unfinalizedDrafts_<1||$t(t)||e.has(t)||!Mt(t)||wn(t)||(e.add(t),fn(t,(i,r)=>{if($t(r)){const n=r[nt];if(yn(n,s)){const o=nl(n);Rr(t,i,o,t.type_),dh(n)}}else Mt(r)&&Or(r,e,s)})),t}function Jv(t,e){const s=mn(t),i={type_:s?1:0,scope_:e?e.scope_:ch(),modified_:!1,finalized_:!1,assigned_:void 0,parent_:e,base_:t,draft_:null,copy_:null,revoke_:null,isManual_:!1,callbacks_:void 0};let r=i,n=Ir;s&&(r=[i],n=di);const{revoke:o,proxy:a}=Proxy.revocable(r,n);return i.draft_=a,i.revoke_=o,[a,i]}var Ir={get(t,e){if(e===nt)return t;let s=t.scope_.arrayMethodsPlugin_;const i=t.type_===1&&typeof e=="string";if(i&&s?.isArrayOperationMethod(e))return s.createMethodInterceptor(t,e);const r=Zt(t);if(!Mc(r,e,t.type_))return Zv(t,r,e);const n=r[e];if(t.finalized_||!Mt(n)||i&&t.operationMethod&&s?.isMutatingArrayMethod(t.operationMethod)&&Uv(e))return n;if(n===oo(t.base_,e)){pr(t);const o=t.type_===1?+e:e,a=Wo(t.scope_,n,t,o);return t.copy_[o]=a}return n},has(t,e){return e in Zt(t)},ownKeys(t){return Reflect.ownKeys(Zt(t))},set(t,e,s){const i=ph(Zt(t),e);if(i?.set)return i.set.call(t.draft_,s),!0;if(!t.modified_){const r=oo(Zt(t),e),n=r?.[nt];if(n&&n.base_===s)return t.copy_[e]=s,t.assigned_.set(e,!1),!0;if(jv(s,r)&&(s!==void 0||Mc(t.base_,e,t.type_)))return!0;pr(t),Ko(t)}return t.copy_[e]===s&&(s!==void 0||e in t.copy_)||Number.isNaN(s)&&Number.isNaN(t.copy_[e])||(t.copy_[e]=s,t.assigned_.set(e,!0),Gv(t,e,s)),!0},deleteProperty(t,e){return pr(t),oo(t.base_,e)!==void 0||e in t.base_?(t.assigned_.set(e,!1),Ko(t)):t.assigned_.delete(e),t.copy_&&delete t.copy_[e],!0},getOwnPropertyDescriptor(t,e){const s=Zt(t),i=Reflect.getOwnPropertyDescriptor(s,e);return i&&{[hr]:!0,[Vo]:t.type_!==1||e!=="length",[Pr]:i[Pr],[li]:s[e]}},defineProperty(){Pt(11)},getPrototypeOf(t){return _s(t.base_)},setPrototypeOf(){Pt(12)}},di={};for(let t in Ir){let e=Ir[t];di[t]=function(){const s=arguments;return s[0]=s[0][0],e.apply(this,s)}}di.deleteProperty=function(t,e){return di.set.call(this,t,e,void 0)};di.set=function(t,e,s){return Ir.set.call(this,t[0],e,s,t[0])};function oo(t,e){const s=t[nt];return(s?Zt(s):t)[e]}function Zv(t,e,s){const i=ph(e,s);return i?li in i?i[li]:i.get?.call(t.draft_):void 0}function ph(t,e){if(!(e in t))return;let s=_s(t);for(;s;){const i=Object.getOwnPropertyDescriptor(s,e);if(i)return i;s=_s(s)}}function Ko(t){t.modified_||(t.modified_=!0,t.parent_&&Ko(t.parent_))}function pr(t){t.copy_||(t.assigned_=new Map,t.copy_=Uo(t.base_,t.scope_.immer_.useStrictShallowCopy_))}var Qv=class{constructor(t){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.useStrictIteration_=!1,this.produce=(e,s,i)=>{if(as(e)&&!as(s)){const n=s;s=e;const o=this;return function(l=n,...d){return o.produce(l,h=>s.call(this,h,...d))}}as(s)||Pt(6),i!==void 0&&!as(i)&&Pt(7);let r;if(Mt(e)){const n=Fc(this),o=Wo(n,e,void 0);let a=!0;try{r=s(o),a=!1}finally{a?Yo(n):qo(n)}return zc(n,i),Dc(r,n)}else if(!e||!rl(e)){if(r=s(e),r===void 0&&(r=e),r===oh&&(r=void 0),this.autoFreeze_&&ol(r,!0),i){const n=[],o=[];Xe(Ho).generateReplacementPatches_(e,r,{patches_:n,inversePatches_:o}),i(n,o)}return r}else Pt(1,e)},this.produceWithPatches=(e,s)=>{if(as(e))return(o,...a)=>this.produceWithPatches(o,l=>e(l,...a));let i,r;return[this.produce(e,s,(o,a)=>{i=o,r=a}),i,r]},no(t?.autoFreeze)&&this.setAutoFreeze(t.autoFreeze),no(t?.useStrictShallowCopy)&&this.setUseStrictShallowCopy(t.useStrictShallowCopy),no(t?.useStrictIteration)&&this.setUseStrictIteration(t.useStrictIteration)}createDraft(t){Mt(t)||Pt(8),$t(t)&&(t=al(t));const e=Fc(this),s=Wo(e,t,void 0);return s[nt].isManual_=!0,qo(e),s}finishDraft(t,e){const s=t&&t[nt];(!s||!s.isManual_)&&Pt(9);const{scope_:i}=s;return zc(i,e),Dc(void 0,i)}setAutoFreeze(t){this.autoFreeze_=t}setUseStrictShallowCopy(t){this.useStrictShallowCopy_=t}setUseStrictIteration(t){this.useStrictIteration_=t}shouldUseStrictIteration(){return this.useStrictIteration_}applyPatches(t,e){let s;for(s=e.length-1;s>=0;s--){const r=e[s];if(r.path.length===0&&r.op==="replace"){t=r.value;break}}s>-1&&(e=e.slice(s+1));const i=Xe(Ho).applyPatches_;return $t(t)?i(t,e):this.produce(t,r=>i(r,e))}};function Wo(t,e,s,i){const[r,n]=vn(e)?Xe(Mr).proxyMap_(e,s):gn(e)?Xe(Mr).proxySet_(e,s):Jv(e,s);return(s?.scope_??ch()).drafts_.push(r),n.callbacks_=s?.callbacks_??[],n.key_=i,s&&i!==void 0?Xv(s,n,i):n.callbacks_.push(function(l){l.mapSetPlugin_?.fixSetContents(n);const{patchPlugin_:d}=l;n.modified_&&d&&d.generatePatches_(n,[],l)}),r}function al(t){return $t(t)||Pt(10,t),fh(t)}function fh(t){if(!Mt(t)||wn(t))return t;const e=t[nt];let s,i=!0;if(e){if(!e.modified_)return e.base_;e.finalized_=!0,s=Uo(t,e.scope_.immer_.useStrictShallowCopy_),i=e.scope_.immer_.shouldUseStrictIteration()}else s=Uo(t,!0);return fn(s,(r,n)=>{Rr(s,r,fh(n))},i),e&&(e.finalized_=!1),s}var tg=new Qv,ll=tg.produce;function eg(t,e=`expected a function, instead received ${typeof t}`){if(typeof t!="function")throw new TypeError(e)}function sg(t,e=`expected an object, instead received ${typeof t}`){if(typeof t!="object")throw new TypeError(e)}function ig(t,e="expected all items to be functions, instead received the following types: "){if(!t.every(s=>typeof s=="function")){const s=t.map(i=>typeof i=="function"?`function ${i.name||"unnamed"}()`:typeof i).join(", ");throw new TypeError(`${e}[${s}]`)}}var Nc=t=>Array.isArray(t)?t:[t];function rg(t){const e=Array.isArray(t[0])?t[0]:t;return ig(e,"createSelector expects all input-selectors to be functions, but received the following types: "),e}function ng(t,e){const s=[],{length:i}=t;for(let r=0;r<i;r++)s.push(t[r].apply(null,e));return s}var og=class{constructor(t){this.value=t}deref(){return this.value}},ag=typeof WeakRef<"u"?WeakRef:og,lg=0,Vc=1;function Gi(){return{s:lg,v:void 0,o:null,p:null}}function cl(t,e={}){let s=Gi();const{resultEqualityCheck:i}=e;let r,n=0;function o(){let a=s;const{length:l}=arguments;for(let u=0,v=l;u<v;u++){const p=arguments[u];if(typeof p=="function"||typeof p=="object"&&p!==null){let g=a.o;g===null&&(a.o=g=new WeakMap);const y=g.get(p);y===void 0?(a=Gi(),g.set(p,a)):a=y}else{let g=a.p;g===null&&(a.p=g=new Map);const y=g.get(p);y===void 0?(a=Gi(),g.set(p,a)):a=y}}const d=a;let h;if(a.s===Vc)h=a.v;else if(h=t.apply(null,arguments),n++,i){const u=r?.deref?.()??r;u!=null&&i(u,h)&&(h=u,n!==0&&n--),r=typeof h=="object"&&h!==null||typeof h=="function"?new ag(h):h}return d.s=Vc,d.v=h,h}return o.clearCache=()=>{s=Gi(),o.resetResultsCount()},o.resultsCount=()=>n,o.resetResultsCount=()=>{n=0},o}function mh(t,...e){const s=typeof t=="function"?{memoize:t,memoizeOptions:e}:t,i=(...r)=>{let n=0,o=0,a,l={},d=r.pop();typeof d=="object"&&(l=d,d=r.pop()),eg(d,`createSelector expects an output function after the inputs, but received: [${typeof d}]`);const h={...s,...l},{memoize:u,memoizeOptions:v=[],argsMemoize:p=cl,argsMemoizeOptions:g=[]}=h,y=Nc(v),b=Nc(g),_=rg(r),S=u(function(){return n++,d.apply(null,arguments)},...y),C=p(function(){o++;const L=ng(_,arguments);return a=S.apply(null,L),a},...b);return Object.assign(C,{resultFunc:d,memoizedResultFunc:S,dependencies:_,dependencyRecomputations:()=>o,resetDependencyRecomputations:()=>{o=0},lastResult:()=>a,recomputations:()=>n,resetRecomputations:()=>{n=0},memoize:u,argsMemoize:p})};return Object.assign(i,{withTypes:()=>i}),i}var N=mh(cl),cg=Object.assign((t,e=N)=>{sg(t,`createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof t}`);const s=Object.keys(t),i=s.map(n=>t[n]);return e(i,(...n)=>n.reduce((o,a,l)=>(o[s[l]]=a,o),{}))},{withTypes:()=>cg});function vh(t){return({dispatch:s,getState:i})=>r=>n=>typeof n=="function"?n(s,i,t):r(n)}var dg=vh(),ug=vh,hg=(...t)=>{const e=mh(...t),s=Object.assign((...i)=>{const r=e(...i),n=(o,...a)=>r($t(o)?al(o):o,...a);return Object.assign(n,r),n},{withTypes:()=>s});return s},pg=hg(cl),fg=typeof window<"u"&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){if(arguments.length!==0)return typeof arguments[0]=="object"?Tr:Tr.apply(null,arguments)},mg=t=>t&&typeof t.match=="function";function Ut(t,e){function s(...i){if(e){let r=e(...i);if(!r)throw new Error(pt(0));return{type:t,payload:r.payload,..."meta"in r&&{meta:r.meta},..."error"in r&&{error:r.error}}}return{type:t,payload:i[0]}}return s.toString=()=>`${t}`,s.type=t,s.match=i=>il(i)&&i.type===t,s}function vg(t){return il(t)&&Object.keys(t).every(gg)}function gg(t){return["type","payload","error","meta"].indexOf(t)>-1}var gh=class Zs extends Array{constructor(...e){super(...e),Object.setPrototypeOf(this,Zs.prototype)}static get[Symbol.species](){return Zs}concat(...e){return super.concat.apply(this,e)}prepend(...e){return e.length===1&&Array.isArray(e[0])?new Zs(...e[0].concat(this)):new Zs(...e.concat(this))}};function jc(t){return Mt(t)?ll(t,()=>{}):t}function Ji(t,e,s){return t.has(e)?t.get(e):t.set(e,s(e)).get(e)}function wg(t){return typeof t=="boolean"}var yg=()=>function(e){const{thunk:s=!0,immutableCheck:i=!0,serializableCheck:r=!0,actionCreatorCheck:n=!0}=e??{};let o=new gh;return s&&(wg(s)?o.push(dg):o.push(ug(s.extraArgument))),o},bg="RTK_autoBatch",Uc=t=>e=>{setTimeout(e,t)},_g=(t={type:"raf"})=>e=>(...s)=>{const i=e(...s);let r=!0,n=!1,o=!1;const a=new Set,l=t.type==="tick"?queueMicrotask:t.type==="raf"?typeof window<"u"&&window.requestAnimationFrame?window.requestAnimationFrame:Uc(10):t.type==="callback"?t.queueNotification:Uc(t.timeout),d=()=>{o=!1,n&&(n=!1,a.forEach(h=>h()))};return Object.assign({},i,{subscribe(h){const u=()=>r&&h(),v=i.subscribe(u);return a.add(h),()=>{v(),a.delete(h)}},dispatch(h){try{return r=!h?.meta?.[bg],n=!r,n&&(o||(o=!0,l(d))),i.dispatch(h)}finally{r=!0}}})},$g=t=>function(s){const{autoBatch:i=!0}=s??{};let r=new gh(t);return i&&r.push(_g(typeof i=="object"?i:void 0)),r};function xg(t){const e=yg(),{reducer:s=void 0,middleware:i,devTools:r=!0,preloadedState:n=void 0,enhancers:o=void 0}=t||{};let a;if(typeof s=="function")a=s;else if(sl(s))a=Bv(s);else throw new Error(pt(1));let l;typeof i=="function"?l=i(e):l=e();let d=Tr;r&&(d=fg({trace:!1,...typeof r=="object"&&r}));const h=Nv(...l),u=$g(h);let v=typeof o=="function"?o(u):u();const p=d(...v);return nh(a,n,p)}function wh(t){const e={},s=[];let i;const r={addCase(n,o){const a=typeof n=="string"?n:n.type;if(!a)throw new Error(pt(28));if(a in e)throw new Error(pt(29));return e[a]=o,r},addAsyncThunk(n,o){return o.pending&&(e[n.pending.type]=o.pending),o.rejected&&(e[n.rejected.type]=o.rejected),o.fulfilled&&(e[n.fulfilled.type]=o.fulfilled),o.settled&&s.push({matcher:n.settled,reducer:o.settled}),r},addMatcher(n,o){return s.push({matcher:n,reducer:o}),r},addDefaultCase(n){return i=n,r}};return t(r),[e,s,i]}function Cg(t){return typeof t=="function"}function kg(t,e){let[s,i,r]=wh(e),n;if(Cg(t))n=()=>jc(t());else{const a=jc(t);n=()=>a}function o(a=n(),l){let d=[s[l.type],...i.filter(({matcher:h})=>h(l)).map(({reducer:h})=>h)];return d.filter(h=>!!h).length===0&&(d=[r]),d.reduce((h,u)=>{if(u)if($t(h)){const p=u(h,l);return p===void 0?h:p}else{if(Mt(h))return ll(h,v=>u(v,l));{const v=u(h,l);if(v===void 0){if(h===null)return h;throw Error("A case reducer on a non-draftable value must not return undefined")}return v}}return h},a)}return o.getInitialState=n,o}var Sg=(t,e)=>mg(t)?t.match(e):t(e);function bt(...t){return e=>t.some(s=>Sg(s,e))}var Lg="ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW",Is=(t=21)=>{let e="",s=t;for(;s--;)e+=Lg[Math.random()*64|0];return e},Ag=["name","message","stack","code"],ao=class{constructor(t,e){this.payload=t,this.meta=e}_type},Hc=class{constructor(t,e){this.payload=t,this.meta=e}_type},Tg=t=>{if(typeof t=="object"&&t!==null){const e={};for(const s of Ag)typeof t[s]=="string"&&(e[s]=t[s]);return e}return{message:String(t)}},Yc="External signal was aborted",U=(()=>{function t(e,s,i){const r=Ut(e+"/fulfilled",(l,d,h,u)=>({payload:l,meta:{...u||{},arg:h,requestId:d,requestStatus:"fulfilled"}})),n=Ut(e+"/pending",(l,d,h)=>({payload:void 0,meta:{...h||{},arg:d,requestId:l,requestStatus:"pending"}})),o=Ut(e+"/rejected",(l,d,h,u,v)=>({payload:u,error:(i&&i.serializeError||Tg)(l||"Rejected"),meta:{...v||{},arg:h,requestId:d,rejectedWithValue:!!u,requestStatus:"rejected",aborted:l?.name==="AbortError",condition:l?.name==="ConditionError"}}));function a(l,{signal:d}={}){return(h,u,v)=>{const p=i?.idGenerator?i.idGenerator(l):Is(),g=new AbortController;let y,b;function _(C){b=C,g.abort()}d&&(d.aborted?_(Yc):d.addEventListener("abort",()=>_(Yc),{once:!0}));const S=(async function(){let C;try{let L=i?.condition?.(l,{getState:u,extra:v});if(Pg(L)&&(L=await L),L===!1||g.signal.aborted)throw{name:"ConditionError",message:"Aborted due to condition callback returning false."};const R=new Promise((P,O)=>{y=()=>{O({name:"AbortError",message:b||"Aborted"})},g.signal.addEventListener("abort",y,{once:!0})});h(n(p,l,i?.getPendingMeta?.({requestId:p,arg:l},{getState:u,extra:v}))),C=await Promise.race([R,Promise.resolve(s(l,{dispatch:h,getState:u,extra:v,requestId:p,signal:g.signal,abort:_,rejectWithValue:(P,O)=>new ao(P,O),fulfillWithValue:(P,O)=>new Hc(P,O)})).then(P=>{if(P instanceof ao)throw P;return P instanceof Hc?r(P.payload,p,l,P.meta):r(P,p,l)})])}catch(L){C=L instanceof ao?o(null,p,l,L.payload,L.meta):o(L,p,l)}finally{y&&g.signal.removeEventListener("abort",y)}return i&&!i.dispatchConditionRejection&&o.match(C)&&C.meta.condition||h(C),C})();return Object.assign(S,{abort:_,requestId:p,arg:l,unwrap(){return S.then(Eg)}})}}return Object.assign(a,{pending:n,rejected:o,fulfilled:r,settled:bt(o,r),typePrefix:e})}return t.withTypes=()=>t,t})();function Eg(t){if(t.meta&&t.meta.rejectedWithValue)throw t.payload;if(t.error)throw t.error;return t.payload}function Pg(t){return t!==null&&typeof t=="object"&&typeof t.then=="function"}var Rg=Symbol.for("rtk-slice-createasyncthunk");function Mg(t,e){return`${t}/${e}`}function Og({creators:t}={}){const e=t?.asyncThunk?.[Rg];return function(i){const{name:r,reducerPath:n=r}=i;if(!r)throw new Error(pt(11));const o=(typeof i.reducers=="function"?i.reducers(zg()):i.reducers)||{},a=Object.keys(o),l={sliceCaseReducersByName:{},sliceCaseReducersByType:{},actionCreators:{},sliceMatchers:[]},d={addCase(C,k){const L=typeof C=="string"?C:C.type;if(!L)throw new Error(pt(12));if(L in l.sliceCaseReducersByType)throw new Error(pt(13));return l.sliceCaseReducersByType[L]=k,d},addMatcher(C,k){return l.sliceMatchers.push({matcher:C,reducer:k}),d},exposeAction(C,k){return l.actionCreators[C]=k,d},exposeCaseReducer(C,k){return l.sliceCaseReducersByName[C]=k,d}};a.forEach(C=>{const k=o[C],L={reducerName:C,type:Mg(r,C),createNotation:typeof i.reducers=="function"};Dg(k)?Ng(L,k,d,e):Fg(L,k,d)});function h(){const[C={},k=[],L=void 0]=typeof i.extraReducers=="function"?wh(i.extraReducers):[i.extraReducers],R={...C,...l.sliceCaseReducersByType};return kg(i.initialState,P=>{for(let O in R)P.addCase(O,R[O]);for(let O of l.sliceMatchers)P.addMatcher(O.matcher,O.reducer);for(let O of k)P.addMatcher(O.matcher,O.reducer);L&&P.addDefaultCase(L)})}const u=C=>C,v=new Map,p=new WeakMap;let g;function y(C,k){return g||(g=h()),g(C,k)}function b(){return g||(g=h()),g.getInitialState()}function _(C,k=!1){function L(P){let O=P[C];return typeof O>"u"&&k&&(O=Ji(p,L,b)),O}function R(P=u){const O=Ji(v,k,()=>new WeakMap);return Ji(O,P,()=>{const st={};for(const[X,dt]of Object.entries(i.selectors??{}))st[X]=Ig(dt,P,()=>Ji(p,P,b),k);return st})}return{reducerPath:C,getSelectors:R,get selectors(){return R(L)},selectSlice:L}}const S={name:r,reducer:y,actions:l.actionCreators,caseReducers:l.sliceCaseReducersByName,getInitialState:b,..._(n),injectInto(C,{reducerPath:k,...L}={}){const R=k??n;return C.inject({reducerPath:R,reducer:y},L),{...S,..._(R,!0)}}};return S}}function Ig(t,e,s,i){function r(n,...o){let a=e(n);return typeof a>"u"&&i&&(a=s()),t(a,...o)}return r.unwrapped=t,r}var gt=Og();function zg(){function t(e,s){return{_reducerDefinitionType:"asyncThunk",payloadCreator:e,...s}}return t.withTypes=()=>t,{reducer(e){return Object.assign({[e.name](...s){return e(...s)}}[e.name],{_reducerDefinitionType:"reducer"})},preparedReducer(e,s){return{_reducerDefinitionType:"reducerWithPrepare",prepare:e,reducer:s}},asyncThunk:t}}function Fg({type:t,reducerName:e,createNotation:s},i,r){let n,o;if("reducer"in i){if(s&&!Bg(i))throw new Error(pt(17));n=i.reducer,o=i.prepare}else n=i;r.addCase(t,n).exposeCaseReducer(e,n).exposeAction(e,o?Ut(t,o):Ut(t))}function Dg(t){return t._reducerDefinitionType==="asyncThunk"}function Bg(t){return t._reducerDefinitionType==="reducerWithPrepare"}function Ng({type:t,reducerName:e},s,i,r){if(!r)throw new Error(pt(18));const{payloadCreator:n,fulfilled:o,pending:a,rejected:l,settled:d,options:h}=s,u=r(t,n,h);i.exposeAction(e,u),o&&i.addCase(u.fulfilled,o),a&&i.addCase(u.pending,a),l&&i.addCase(u.rejected,l),d&&i.addMatcher(u.settled,d),i.exposeCaseReducer(e,{fulfilled:o||Zi,pending:a||Zi,rejected:l||Zi,settled:d||Zi})}function Zi(){}function Vg(){return{ids:[],entities:{}}}function jg(t){function e(s={},i){const r=Object.assign(Vg(),s);return i?t.setAll(r,i):r}return{getInitialState:e}}function Ug(){function t(e,s={}){const{createSelector:i=pg}=s,r=u=>u.ids,n=u=>u.entities,o=i(r,n,(u,v)=>u.map(p=>v[p])),a=(u,v)=>v,l=(u,v)=>u[v],d=i(r,u=>u.length);if(!e)return{selectIds:r,selectEntities:n,selectAll:o,selectTotal:d,selectById:i(n,a,l)};const h=i(e,n);return{selectIds:i(e,r),selectEntities:h,selectAll:i(e,o),selectTotal:i(e,d),selectById:i(h,a,l)}}return{getSelectors:t}}var Hg=$t;function Yg(t){const e=G((s,i)=>t(i));return function(i){return e(i,void 0)}}function G(t){return function(s,i){function r(o){return vg(o)}const n=o=>{r(i)?t(i.payload,o):t(i,o)};return Hg(s)?(n(s),s):ll(s,n)}}function cs(t,e){return e(t)}function pe(t){return Array.isArray(t)||(t=Object.values(t)),t}function fr(t){return $t(t)?al(t):t}function yh(t,e,s){t=pe(t);const i=fr(s.ids),r=new Set(i),n=[],o=new Set([]),a=[];for(const l of t){const d=cs(l,e);r.has(d)||o.has(d)?a.push({id:d,changes:l}):(o.add(d),n.push(l))}return[n,a,i]}function bh(t){function e(g,y){const b=cs(g,t);b in y.entities||(y.ids.push(b),y.entities[b]=g)}function s(g,y){g=pe(g);for(const b of g)e(b,y)}function i(g,y){const b=cs(g,t);b in y.entities||y.ids.push(b),y.entities[b]=g}function r(g,y){g=pe(g);for(const b of g)i(b,y)}function n(g,y){g=pe(g),y.ids=[],y.entities={},s(g,y)}function o(g,y){return a([g],y)}function a(g,y){let b=!1;g.forEach(_=>{_ in y.entities&&(delete y.entities[_],b=!0)}),b&&(y.ids=y.ids.filter(_=>_ in y.entities))}function l(g){Object.assign(g,{ids:[],entities:{}})}function d(g,y,b){const _=b.entities[y.id];if(_===void 0)return!1;const S=Object.assign({},_,y.changes),C=cs(S,t),k=C!==y.id;return k&&(g[y.id]=C,delete b.entities[y.id]),b.entities[C]=S,k}function h(g,y){return u([g],y)}function u(g,y){const b={},_={};g.forEach(C=>{C.id in y.entities&&(_[C.id]={id:C.id,changes:{..._[C.id]?.changes,...C.changes}})}),g=Object.values(_),g.length>0&&g.filter(k=>d(b,k,y)).length>0&&(y.ids=Object.values(y.entities).map(k=>cs(k,t)))}function v(g,y){return p([g],y)}function p(g,y){const[b,_]=yh(g,t,y);s(b,y),u(_,y)}return{removeAll:Yg(l),addOne:G(e),addMany:G(s),setOne:G(i),setMany:G(r),setAll:G(n),updateOne:G(h),updateMany:G(u),upsertOne:G(v),upsertMany:G(p),removeOne:G(o),removeMany:G(a)}}function qg(t,e,s){let i=0,r=t.length;for(;i<r;){let n=i+r>>>1;const o=t[n];s(e,o)>=0?i=n+1:r=n}return i}function Kg(t,e,s){const i=qg(t,e,s);return t.splice(i,0,e),t}function Wg(t,e){const{removeOne:s,removeMany:i,removeAll:r}=bh(t);function n(b,_){return o([b],_)}function o(b,_,S){b=pe(b);const C=new Set(S??fr(_.ids)),k=new Set,L=b.filter(R=>{const P=cs(R,t),O=!k.has(P);return O&&k.add(P),!C.has(P)&&O});L.length!==0&&y(_,L)}function a(b,_){return l([b],_)}function l(b,_){let S={};if(b=pe(b),b.length!==0){for(const C of b){const k=t(C);S[k]=C,delete _.entities[k]}b=pe(S),y(_,b)}}function d(b,_){b=pe(b),_.entities={},_.ids=[],o(b,_,[])}function h(b,_){return u([b],_)}function u(b,_){let S=!1,C=!1;for(let k of b){const L=_.entities[k.id];if(!L)continue;S=!0,Object.assign(L,k.changes);const R=t(L);if(k.id!==R){C=!0,delete _.entities[k.id];const P=_.ids.indexOf(k.id);_.ids[P]=R,_.entities[R]=L}}S&&y(_,[],S,C)}function v(b,_){return p([b],_)}function p(b,_){const[S,C,k]=yh(b,t,_);S.length&&o(S,_,k),C.length&&u(C,_)}function g(b,_){if(b.length!==_.length)return!1;for(let S=0;S<b.length;S++)if(b[S]!==_[S])return!1;return!0}const y=(b,_,S,C)=>{const k=fr(b.entities),L=fr(b.ids),R=b.entities;let P=L;C&&(P=new Set(L));let O=[];for(const dt of P){const le=k[dt];le&&O.push(le)}const st=O.length===0;for(const dt of _)R[t(dt)]=dt,st||Kg(O,dt,e);st?O=_.slice().sort(e):S&&O.sort(e);const X=O.map(t);g(L,X)||(b.ids=X)};return{removeOne:s,removeMany:i,removeAll:r,addOne:G(n),updateOne:G(h),upsertOne:G(v),setOne:G(a),setMany:G(l),setAll:G(d),addMany:G(o),updateMany:G(u),upsertMany:G(p)}}function Xg(t={}){const{selectId:e,sortComparer:s}={sortComparer:!1,selectId:o=>o.id,...t},i=s?Wg(e,s):bh(e),r=jg(i),n=Ug();return{selectId:e,sortComparer:s,...r,...n,...i}}var Gg="task",_h="listener",$h="completed",dl="cancelled",Jg=`task-${dl}`,Zg=`task-${$h}`,Xo=`${_h}-${dl}`,Qg=`${_h}-${$h}`,bn=class{constructor(t){this.code=t,this.message=`${Gg} ${dl} (reason: ${t})`}name="TaskAbortError";message},ul=(t,e)=>{if(typeof t!="function")throw new TypeError(pt(32))},zr=()=>{},xh=(t,e=zr)=>(t.catch(e),t),Ch=(t,e)=>(t.addEventListener("abort",e,{once:!0}),()=>t.removeEventListener("abort",e)),Ve=t=>{if(t.aborted)throw new bn(t.reason)};function kh(t,e){let s=zr;return new Promise((i,r)=>{const n=()=>r(new bn(t.reason));if(t.aborted){n();return}s=Ch(t,n),e.finally(()=>s()).then(i,r)}).finally(()=>{s=zr})}var t1=async(t,e)=>{try{return await Promise.resolve(),{status:"ok",value:await t()}}catch(s){return{status:s instanceof bn?"cancelled":"rejected",error:s}}finally{e?.()}},Fr=t=>e=>xh(kh(t,e).then(s=>(Ve(t),s))),Sh=t=>{const e=Fr(t);return s=>e(new Promise(i=>setTimeout(i,s)))},{assign:ps}=Object,qc={},_n="listenerMiddleware",e1=(t,e)=>{const s=i=>Ch(t,()=>i.abort(t.reason));return(i,r)=>{ul(i);const n=new AbortController;s(n);const o=t1(async()=>{Ve(t),Ve(n.signal);const a=await i({pause:Fr(n.signal),delay:Sh(n.signal),signal:n.signal});return Ve(n.signal),a},()=>n.abort(Zg));return r?.autoJoin&&e.push(o.catch(zr)),{result:Fr(t)(o),cancel(){n.abort(Jg)}}}},s1=(t,e)=>{const s=async(i,r)=>{Ve(e);let n=()=>{};const a=[new Promise((l,d)=>{let h=t({predicate:i,effect:(u,v)=>{v.unsubscribe(),l([u,v.getState(),v.getOriginalState()])}});n=()=>{h(),d()}})];r!=null&&a.push(new Promise(l=>setTimeout(l,r,null)));try{const l=await kh(e,Promise.race(a));return Ve(e),l}finally{n()}};return(i,r)=>xh(s(i,r))},Lh=t=>{let{type:e,actionCreator:s,matcher:i,predicate:r,effect:n}=t;if(e)r=Ut(e).match;else if(s)e=s.type,r=s.match;else if(i)r=i;else if(!r)throw new Error(pt(21));return ul(n),{predicate:r,type:e,effect:n}},Ah=ps(t=>{const{type:e,predicate:s,effect:i}=Lh(t);return{id:Is(),effect:i,type:e,predicate:s,pending:new Set,unsubscribe:()=>{throw new Error(pt(22))}}},{withTypes:()=>Ah}),Kc=(t,e)=>{const{type:s,effect:i,predicate:r}=Lh(e);return Array.from(t.values()).find(n=>(typeof s=="string"?n.type===s:n.predicate===r)&&n.effect===i)},Go=t=>{t.pending.forEach(e=>{e.abort(Xo)})},i1=(t,e)=>()=>{for(const s of e.keys())Go(s);t.clear()},Wc=(t,e,s)=>{try{t(e,s)}catch(i){setTimeout(()=>{throw i},0)}},Th=ps(Ut(`${_n}/add`),{withTypes:()=>Th}),r1=Ut(`${_n}/removeAll`),Eh=ps(Ut(`${_n}/remove`),{withTypes:()=>Eh}),n1=(...t)=>{console.error(`${_n}/error`,...t)},o1=(t={})=>{const e=new Map,s=new Map,i=p=>{const g=s.get(p)??0;s.set(p,g+1)},r=p=>{const g=s.get(p)??1;g===1?s.delete(p):s.set(p,g-1)},{extra:n,onError:o=n1}=t;ul(o);const a=p=>(p.unsubscribe=()=>e.delete(p.id),e.set(p.id,p),g=>{p.unsubscribe(),g?.cancelActive&&Go(p)}),l=p=>{const g=Kc(e,p)??Ah(p);return a(g)};ps(l,{withTypes:()=>l});const d=p=>{const g=Kc(e,p);return g&&(g.unsubscribe(),p.cancelActive&&Go(g)),!!g};ps(d,{withTypes:()=>d});const h=async(p,g,y,b)=>{const _=new AbortController,S=s1(l,_.signal),C=[];try{p.pending.add(_),i(p),await Promise.resolve(p.effect(g,ps({},y,{getOriginalState:b,condition:(k,L)=>S(k,L).then(Boolean),take:S,delay:Sh(_.signal),pause:Fr(_.signal),extra:n,signal:_.signal,fork:e1(_.signal,C),unsubscribe:p.unsubscribe,subscribe:()=>{e.set(p.id,p)},cancelActiveListeners:()=>{p.pending.forEach((k,L,R)=>{k!==_&&(k.abort(Xo),R.delete(k))})},cancel:()=>{_.abort(Xo),p.pending.delete(_)},throwIfCancelled:()=>{Ve(_.signal)}})))}catch(k){k instanceof bn||Wc(o,k,{raisedBy:"effect"})}finally{await Promise.all(C),_.abort(Qg),r(p),p.pending.delete(_)}},u=i1(e,s);return{middleware:p=>g=>y=>{if(!il(y))return g(y);if(Th.match(y))return l(y.payload);if(r1.match(y)){u();return}if(Eh.match(y))return d(y.payload);let b=p.getState();const _=()=>{if(b===qc)throw new Error(pt(23));return b};let S;try{if(S=g(y),e.size>0){const C=p.getState(),k=Array.from(e.values());for(const L of k){let R=!1;try{R=L.predicate(y,C,b)}catch(P){R=!1,Wc(o,P,{raisedBy:"predicate"})}R&&h(L,y,p,_)}}}finally{b=qc}return S},startListening:l,stopListening:d,clearListeners:u}};function pt(t){return`Minified Redux Toolkit error #${t}; visit https://redux-toolkit.js.org/Errors?code=${t} for the full message or use the non-minified dev environment for full errors. `}class V extends Error{constructor(e,s,i){super(s,i),this.name="ProviderError",this.code=e}}function fe(t,e){return t instanceof V&&(e===void 0||t.code===e)}function Xc(t,e,s){console[t](`[musicon] ${e}`,...s?[s]:[])}const J={warn(t,e){Xc("warn",t,e)},error(t,e){Xc("error",t,e)}};async function Ph(t,e,s){const i=s-e;if(i<=0)return await t.body?.cancel(),new Uint8Array;if(t.status===206){const l=new Uint8Array(await t.arrayBuffer());return l.length>i?l.subarray(0,i):l}const r=t.body?.getReader();if(!r)return new Uint8Array(await t.arrayBuffer()).slice(e,s);const n=new Uint8Array(i);let o=e,a=0;for(;a<i;){const{done:l,value:d}=await r.read();if(l)break;let h=d;if(o>0){const v=Math.min(o,h.length);o-=v,h=h.subarray(v)}const u=Math.min(h.length,i-a);n.set(h.subarray(0,u),a),a+=u}return await r.cancel(),a===i?n:n.subarray(0,a)}class Jo extends Error{constructor(){super(...arguments),this.name="DataFileConflictError"}}function Rh(t){let e="";for(const s of t)e+=String.fromCharCode(s);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Mh(t){return Rh(crypto.getRandomValues(new Uint8Array(t)))}function a1(){return Mh(48)}async function l1(t){const e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return Rh(new Uint8Array(e))}const c1="https://www.dropbox.com/oauth2/authorize",d1="https://api.dropboxapi.com/oauth2/token",Zo="ms.dropbox.pending-authorization";function u1(t){const e=new URLSearchParams({client_id:t.appKey,response_type:"code",code_challenge:t.codeChallenge,code_challenge_method:"S256",token_access_type:"offline",redirect_uri:t.redirectUri,state:t.state});return`${c1}?${e}`}async function h1(t,e){const s={verifier:a1(),state:Mh(16)};return e.setItem(Zo,JSON.stringify(s)),u1({...t,codeChallenge:await l1(s.verifier),state:s.state})}async function p1(t,e,s,i,r){const n=m1(s),o=t.searchParams,a=o.get("error");if(a==="access_denied")throw new V("access-denied","The user declined access on the Dropbox consent page.");if(a)throw new V("token-exchange-failed",`Dropbox redirected back with error "${a}".`);if(!n||o.get("state")!==n.state)throw new V("state-mismatch","The callback state does not match an authorization started in this tab.");const l=o.get("code");if(!l)throw new V("missing-code","The Dropbox callback carried no authorization code.");const d=await Oh(i,{code:l,grant_type:"authorization_code",code_verifier:n.verifier,client_id:e.appKey,redirect_uri:e.redirectUri});if(!d.ok)throw new V("token-exchange-failed",`The Dropbox code exchange failed with HTTP ${d.status}.`);const h=Ih(await d.json());if(!h.refreshToken)throw new V("token-exchange-failed","Dropbox returned no refresh token; token_access_type=offline was not honoured.");return{accessToken:h.accessToken,accessTokenExpiresAt:r()+h.expiresInSeconds*1e3,refreshToken:h.refreshToken}}async function f1(t,e,s,i){const r=await Oh(s,{grant_type:"refresh_token",refresh_token:t.refreshToken,client_id:e});if(!r.ok){const o=await r.json().catch(()=>{});throw(typeof o=="object"&&o!==null?o.error:void 0)==="invalid_grant"?new V("auth-revoked","Dropbox rejected the refresh token (revoked or expired)."):new V("unexpected",`The Dropbox token refresh failed with HTTP ${r.status}.`)}const n=Ih(await r.json());return{accessToken:n.accessToken,accessTokenExpiresAt:i()+n.expiresInSeconds*1e3,refreshToken:n.refreshToken??t.refreshToken}}function m1(t){const e=t.getItem(Zo);if(t.removeItem(Zo),e!==null)try{const s=JSON.parse(e);if(typeof s=="object"&&s!==null){const{verifier:i,state:r}=s;if(typeof i=="string"&&typeof r=="string")return{verifier:i,state:r}}}catch{}}async function Oh(t,e){try{return await t(d1,{method:"POST",body:new URLSearchParams(e)})}catch(s){throw new V("network","Could not reach the Dropbox token endpoint.",{cause:s})}}function Ih(t){if(typeof t=="object"&&t!==null){const{access_token:e,expires_in:s,refresh_token:i}=t;if(typeof e=="string"&&typeof s=="number")return{accessToken:e,expiresInSeconds:s,refreshToken:typeof i=="string"?i:void 0}}throw new V("token-exchange-failed","The Dropbox token response is missing access_token or expires_in.")}const v1="https://api.dropboxapi.com/2/",lo="https://content.dropboxapi.com/2/",g1="https://notify.dropboxapi.com/2/",w1=300*1e3,y1=3,b1=1;class zh extends V{constructor(e,s){super("unexpected",`Dropbox ${e} failed with HTTP 409: ${s}`),this.name="DropboxEndpointError",this.summary=s}}class _1{constructor(e,s){this._appKey=e,this._deps=s}async rpc(e,s){const i=await this._authorized(e,r=>{const n={Authorization:`Bearer ${r}`},o={method:"POST",headers:n};return s!==void 0&&(n["Content-Type"]="application/json",o.body=JSON.stringify(s)),this._send(v1+e,o,e)});return uo(e,await i.text())}async downloadRange(e,s,i){const r=await this._authorized("files/download",n=>this._send(`${lo}files/download`,{method:"POST",headers:{Authorization:`Bearer ${n}`,"Dropbox-API-Arg":co({path:e}),Range:`bytes=${s}-${i-1}`}},"files/download"));return Ph(r,s,i)}async download(e){return(await this._authorized("files/download",i=>this._send(`${lo}files/download`,{method:"POST",headers:{Authorization:`Bearer ${i}`,"Dropbox-API-Arg":co({path:e})}},"files/download"))).text()}async upload(e,s){const i=await this._authorized("files/upload",r=>this._send(`${lo}files/upload`,{method:"POST",headers:{Authorization:`Bearer ${r}`,"Content-Type":"application/octet-stream","Dropbox-API-Arg":co(e)},body:s},"files/upload"));return uo("files/upload",await i.text())}async longpoll(e,s,i){let r;try{r=await this._deps.fetch(`${g1}files/list_folder/longpoll`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({cursor:e,timeout:s}),signal:i})}catch(l){throw i.aborted?i.reason:new V("network","Could not reach Dropbox (files/list_folder/longpoll).",{cause:l})}if(!r.ok){const l=await Gc(r);throw new V("unexpected",`Dropbox files/list_folder/longpoll failed with HTTP ${r.status}: ${l.summary}`)}const n=uo("files/list_folder/longpoll",await r.text()),{changes:o,backoff:a}=typeof n=="object"&&n!==null?n:{};if(typeof o!="boolean")throw new V("unexpected","files/list_folder/longpoll returned no changes flag.");return{changes:o,backoff:typeof a=="number"&&a>0?a:0}}async _authorized(e,s){let i=await this._currentAccessToken(),r=!1,n=0;for(;;){const o=await s(i);if(o.ok)return o;const a=await Gc(o);if(o.status===401&&a.tag==="expired_access_token"&&!r){r=!0,i=(await this._refresh()).accessToken;continue}if(o.status===401&&a.tag==="missing_scope")throw new V("missing-scope",`Dropbox ${e} needs a permission this connection doesn't have (${a.summary}).`);if(o.status===401)throw new V("auth-revoked",`Dropbox rejected the access token on ${e} (${a.summary}).`);if(o.status===429){if(n>=y1)throw new V("rate-limited",`Dropbox kept rate-limiting ${e} after ${n} retries.`);n++,await this._deps.sleep(a.retryAfterSeconds*1e3);continue}throw o.status===409?new zh(e,a.summary):new V("unexpected",`Dropbox ${e} failed with HTTP ${o.status}: ${a.summary}`)}}async _currentAccessToken(){const e=await this._deps.tokenStore.load();if(!e)throw new V("auth-revoked","There is no stored Dropbox session.");return e.accessTokenExpiresAt-w1>this._deps.now()?e.accessToken:(await this._refresh()).accessToken}_refresh(){return this._refreshing??=this._refreshAndStore().finally(()=>{this._refreshing=void 0}),this._refreshing}async _refreshAndStore(){const e=await this._deps.tokenStore.load();if(!e)throw new V("auth-revoked","There is no stored Dropbox session to refresh.");const s=await f1(e,this._appKey,this._deps.fetch,this._deps.now);return await this._deps.tokenStore.save(s),s}async _send(e,s,i){try{return await this._deps.fetch(e,s)}catch(r){throw new V("network",`Could not reach Dropbox (${i}).`,{cause:r})}}}function co(t){return JSON.stringify(t).replace(/[\u007f-\uffff]/g,e=>`\\u${e.charCodeAt(0).toString(16).padStart(4,"0")}`)}function uo(t,e){if(e)try{return JSON.parse(e)}catch(s){throw new V("unexpected",`Dropbox ${t} returned a body that isn't JSON.`,{cause:s})}}async function Gc(t){const e=Number(t.headers.get("Retry-After")),s=Number.isFinite(e)&&e>0?e:b1,i=await t.text().catch(()=>"");let r;try{r=JSON.parse(i)}catch{return{summary:i.slice(0,200)||t.statusText,retryAfterSeconds:s}}const n=typeof r=="object"&&r!==null?r:{},o=typeof n.error=="object"&&n.error!==null?n.error:{},a=typeof o[".tag"]=="string"?o[".tag"]:void 0,l=typeof o.retry_after=="number"&&o.retry_after>0?o.retry_after:s;return{tag:a,summary:typeof n.error_summary=="string"?n.error_summary:t.statusText,retryAfterSeconds:l}}const $1={path:"",recursive:!0,limit:2e3,include_non_downloadable_files:!1};function x1(t){return t.toLowerCase().endsWith(".mp3")}function Jc(t){return t.startsWith("/")?t.slice(1):t}function Zc(t){const e=typeof t=="object"&&t!==null?t:void 0;if(!e||!Array.isArray(e.entries)||typeof e.cursor!="string"||typeof e.has_more!="boolean")throw new V("unexpected","files/list_folder returned no entries, cursor or has_more.");const s=[];for(const i of e.entries){if(typeof i!="object"||i===null)continue;const r=i;r[".tag"]==="file"&&(typeof r.name!="string"||!x1(r.name)||typeof r.id!="string"||typeof r.path_display!="string"||typeof r.path_lower!="string"||typeof r.size!="number"||typeof r.rev!="string"||typeof r.server_modified!="string"||s.push({id:r.id,path:Jc(r.path_display),pathKey:Jc(r.path_lower),name:r.name,size:r.size,rev:r.rev,modified:r.server_modified}))}return{files:s,cursor:e.cursor,hasMore:e.has_more}}const Qo=(t,e)=>e.some(s=>t instanceof s);let Qc,td;function C1(){return Qc||(Qc=[IDBIndex,IDBObjectStore,IDBCursor,IDBDatabase,IDBTransaction])}function k1(){return td||(td=["advance","continue","continuePrimaryKey"].map(t=>IDBCursor.prototype[t]))}const ta=new WeakMap,ho=new WeakMap,$n=new WeakMap;function S1(t){const e=new Promise((s,i)=>{const r=()=>{t.removeEventListener("success",n),t.removeEventListener("error",o)},n=()=>{s(me(t.result)),r()},o=()=>{i(t.error),r()};t.addEventListener("success",n),t.addEventListener("error",o)});return $n.set(e,t),e}function L1(t){if(ta.has(t))return;const e=new Promise((s,i)=>{const r=()=>{t.removeEventListener("complete",n),t.removeEventListener("error",o),t.removeEventListener("abort",o)},n=()=>{s(),r()},o=()=>{i(t.error||new DOMException("AbortError","AbortError")),r()};t.addEventListener("complete",n),t.addEventListener("error",o),t.addEventListener("abort",o)});ta.set(t,e)}let ea={get(t,e,s){if(t instanceof IDBTransaction){if(e==="done")return ta.get(t);if(e==="store")return s.objectStoreNames[1]?void 0:s.objectStore(s.objectStoreNames[0])}return me(t[e])},set(t,e,s){return t[e]=s,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function Fh(t){ea=t(ea)}function A1(t){return k1().includes(t)?function(...e){return t.apply(sa(this),e),me(this.request)}:function(...e){return me(t.apply(sa(this),e))}}function T1(t){return typeof t=="function"?A1(t):(t instanceof IDBTransaction&&L1(t),Qo(t,C1())?new Proxy(t,ea):t)}function me(t){if(t instanceof IDBRequest)return S1(t);if(ho.has(t))return ho.get(t);const e=T1(t);return Object.is(e,t)||(ho.set(t,e),$n.set(e,t)),e}const sa=t=>$n.get(t);function Dh(t,e,{blocked:s,upgrade:i,blocking:r,terminated:n}={}){const o=indexedDB.open(t,e),a=me(o);return i&&o.addEventListener("upgradeneeded",l=>{i(me(o.result),l.oldVersion,l.newVersion,me(o.transaction),l)}),s&&o.addEventListener("blocked",l=>s(l.oldVersion,l.newVersion,l)),a.then(l=>{n&&l.addEventListener("close",()=>n()),r&&l.addEventListener("versionchange",d=>r(d.oldVersion,d.newVersion,d))}).catch(()=>{}),a}function E1(t,{blocked:e}={}){const s=indexedDB.deleteDatabase(t);return e&&s.addEventListener("blocked",i=>e(i.oldVersion,i)),me(s).then(()=>{})}const P1=["get","getKey","getAll","getAllKeys","count"],R1=["put","add","delete","clear"],po={};function ed(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(po[e])return po[e];const s=e.replace(/FromIndex$/,""),i=e!==s,r=R1.includes(s);if(!(s in(i?IDBIndex:IDBObjectStore).prototype)||!(r||P1.includes(s)))return;const n=async function(o,...a){const l=this.transaction(o,r?"readwrite":"readonly");let d=l.store;return i&&(d=d.index(a.shift())),(await Promise.all([d[s](...a),r&&l.done]))[0]};return po[e]=n}Fh(t=>({...t,get:(e,s,i)=>ed(e,s)||t.get(e,s,i),has:(e,s)=>!!ed(e,s)||t.has(e,s)}));const M1=["advance","continue","continuePrimaryKey"],sd={},ia=new WeakMap,Bh=new WeakMap,O1={get(t,e){if(!M1.includes(e))return t[e];let s=sd[e];return s||(s=sd[e]=function(...i){ia.set(this,Bh.get(this)[e](...i))}),s}};async function*I1(...t){let e=this;if(e instanceof IDBCursor||(e=await e.openCursor(...t)),!e)return;e=e;const s=new Proxy(e,O1);for(Bh.set(s,e),$n.set(s,sa(e));e;)yield s,e=await(ia.get(s)||e.continue()),ia.delete(s)}function id(t,e){return e===Symbol.asyncIterator&&Qo(t,[IDBIndex,IDBObjectStore,IDBCursor])||e==="iterate"&&Qo(t,[IDBIndex,IDBObjectStore])}Fh(t=>({...t,get(e,s,i){return id(e,s)?I1:t.get(e,s,i)},has(e,s){return id(e,s)||t.has(e,s)}}));const z1="musicon",F1=2;function D1(t,e){return Dh(z1,F1,{terminated:t,upgrade(s,i){i<1&&(e?.(),s.createObjectStore("playlists",{keyPath:"id"}),s.createObjectStore("stations",{keyPath:"id"}),s.createObjectStore("videos",{keyPath:"id"}),s.createObjectStore("plays",{keyPath:"playedAt"}),s.createObjectStore("settings").put(crypto.randomUUID(),"database-id"),s.createObjectStore("sessions")),i<2&&s.createObjectStore("sync")}})}class Nh extends Error{constructor(){super("The site’s data was cleared while the app was open; nothing more is saved until a reload."),this.name="SavedDataClearedError"}}let ra,na;function xn(){return ra??=B1(),ra}async function B1(){let t=!1;const e=await D1(()=>{ra=void 0},()=>{t=!0}),s=await e.get("settings","database-id");if(na??={id:s,madeNew:t},s===na.id)return e;throw e.close(),new Nh}function N1(){return na?.madeNew===!0}async function Cn(t,e,s,i,r){const n=new Map(s.map(h=>[r(h),h])),o=new Set(i.map(r)),a=i.filter(h=>n.get(r(h))!==h),l=[...n.keys()].filter(h=>!o.has(h));if(a.length===0&&l.length===0)return;const d=t.transaction(e,"readwrite");await Promise.all([...a.map(h=>d.store.put(h)),...l.map(h=>d.store.delete(h)),d.done])}async function xt(t,e){try{await e(await xn())}catch(s){J.warn(`${t} could not be saved on this device`,{reason:s instanceof Error?s.name:String(s)})}}function V1(t){if(typeof t!="object"||t===null)return!1;const e=t;return typeof e.accessToken=="string"&&typeof e.accessTokenExpiresAt=="number"&&typeof e.refreshToken=="string"}function j1(t){async function e(){try{return await t()}catch(s){if(s instanceof Nh)return;throw s}}return{async load(){const s=await e(),i=await s?.get("sessions","dropbox");if(i!==void 0){if(V1(i))return{accessToken:i.accessToken,accessTokenExpiresAt:i.accessTokenExpiresAt,refreshToken:i.refreshToken};await s?.delete("sessions","dropbox")}},async save(s){const{accessToken:i,accessTokenExpiresAt:r,refreshToken:n}=s;await(await t()).put("sessions",{accessToken:i,accessTokenExpiresAt:r,refreshToken:n},"dropbox")},async clear(){await(await e())?.delete("sessions","dropbox")}}}const U1=14400*1e3,Qi="/.musicon",H1=90;function Y1(){return{tokens:j1(xn),pendingStorage:sessionStorage,fetch:(t,e)=>fetch(t,e),now:()=>Date.now(),sleep:t=>new Promise(e=>setTimeout(e,t)),redirect:t=>window.location.assign(t)}}class q1{constructor(e,s=Y1()){this.id="dropbox",this.label="Dropbox",this._config=e,this._deps=s,this._tokens=s.tokens,this._client=new _1(e.appKey,{tokenStore:this._tokens,fetch:s.fetch,now:s.now,sleep:s.sleep})}async beginConnect(){this._deps.redirect(await h1(this._config,this._deps.pendingStorage))}async completeConnect(e){const s=await p1(e,this._config,this._deps.pendingStorage,this._deps.fetch,this._deps.now);await this._tokens.save(s);try{return await this._currentAccount()}catch(i){throw await this._tokens.clear(),i}}async restore(){if(await this._tokens.load())try{return await this._currentAccount()}catch(e){if(!fe(e,"auth-revoked"))throw e;await this._tokens.clear();return}}async disconnect(){if(await this._tokens.load())try{await this._client.rpc("auth/token/revoke")}catch(e){J.warn("Dropbox token revoke failed; forgetting the session locally anyway.",{code:fe(e)?e.code:"unknown"})}finally{await this._tokens.clear()}}async listAudioFiles(e){let s=Zc(await this._client.rpc("files/list_folder",$1));for(e(s.files);s.hasMore;)s=Zc(await this._client.rpc("files/list_folder/continue",{cursor:s.cursor})),e(s.files)}async getStreamUrl(e){const s=this._deps.now(),i=await this._client.rpc("files/get_temporary_link",{path:e}),r=typeof i=="object"&&i!==null?i.link:void 0;if(typeof r!="string")throw new V("unexpected","files/get_temporary_link returned no link.");return{url:r,expiresAt:s+U1}}async readRange(e,s,i){if(i<=s)return new Uint8Array;if(this._rangeRoute==="link")return this._readRangeFromLink(e,s,i);try{const n=await this._client.downloadRange(e,s,i);return this._rangeRoute="download",n}catch(n){if(this._rangeRoute==="download"||!fe(n,"network"))throw n;J.warn("A ranged download from Dropbox got no answer; trying a temporary link instead.")}const r=await this._readRangeFromLink(e,s,i);return this._rangeRoute="link",r}async listDataFolder(){let e;try{e=await this._client.rpc("files/list_folder",{path:Qi,recursive:!1})}catch(i){if(!fo(i,"path/not_found"))throw i;await this._createDataFolder(),e=await this._client.rpc("files/list_folder",{path:Qi,recursive:!1})}const s=new Map;for(;;){const i=K1(e);for(const[r,n]of i.revisions)s.set(r,n);if(!i.hasMore)return{revisions:s,cursor:i.cursor};e=await this._client.rpc("files/list_folder/continue",{cursor:i.cursor})}}readDataFile(e){return this._client.download(`rev:${e}`)}async writeDataFile(e,s,i){let r;try{r=await this._client.upload({path:`${Qi}/${e}`,mode:i===void 0?"add":{".tag":"update",update:i},autorename:!1,mute:!0,strict_conflict:!0},s)}catch(o){throw fo(o,"path/conflict")?new Jo(`${e} changed in Dropbox since revision ${i??"(none)"}.`,{cause:o}):o}const n=typeof r=="object"&&r!==null?r.rev:void 0;if(typeof n!="string")throw new V("unexpected","files/upload returned no rev.");return n}async waitForDataChange(e,s){const{changes:i,backoff:r}=await this._client.longpoll(e,H1,s);return{changed:i,backoffSeconds:r}}async _createDataFolder(){try{await this._client.rpc("files/create_folder_v2",{path:Qi,autorename:!1})}catch(e){if(!fo(e,"path/conflict"))throw e}}async _readRangeFromLink(e,s,i){const{url:r}=await this.getStreamUrl(e);let n;try{n=await this._deps.fetch(r,{headers:{Range:`bytes=${s}-${i-1}`}})}catch(o){throw new V("network","Could not read part of a file from its Dropbox link.",{cause:o})}if(!n.ok)throw new V("unexpected",`A Dropbox link answered HTTP ${n.status} to a range read.`);return Ph(n,s,i)}async _currentAccount(){return W1(await this._client.rpc("users/get_current_account"))}}function fo(t,e){return t instanceof zh&&t.summary.startsWith(e)}function K1(t){const e=typeof t=="object"&&t!==null?t:void 0;if(!e||!Array.isArray(e.entries)||typeof e.cursor!="string"||typeof e.has_more!="boolean")throw new V("unexpected","files/list_folder returned no entries, cursor or has_more for the data folder.");const s=new Map;for(const i of e.entries){const{".tag":r,name:n,rev:o}=typeof i=="object"&&i!==null?i:{};r==="file"&&typeof n=="string"&&typeof o=="string"&&s.set(n,o)}return{revisions:s,cursor:e.cursor,hasMore:e.has_more}}function W1(t){if(typeof t=="object"&&t!==null){const{account_id:e,name:s,email:i}=t,r=typeof s=="object"&&s!==null?s.display_name:void 0;if(typeof e=="string"&&typeof i=="string")return{providerId:"dropbox",accountId:e,displayName:typeof r=="string"?r:i,email:i}}throw new V("unexpected","users/get_current_account returned no account_id or email.")}let rd;function Se(t){switch(t){case"dropbox":return rd??=new q1({appKey:Nm,redirectUri:`${window.location.origin}${eh}`}),rd}}function zs(t,e){return fe(e)?(J.warn(`${t} failed`,{code:e.code,message:e.message}),e.code):(J.error(`${t} failed unexpectedly`,{error:e}),"unexpected")}const X1={status:"restoring"},fs=U("connection/restore",async(t,{rejectWithValue:e})=>{try{return await Se("dropbox").restore()}catch(s){return e(zs("Restoring the Dropbox session",s))}}),Dr=U("connection/begin",async(t,{rejectWithValue:e})=>{try{await Se("dropbox").beginConnect()}catch(s){return e(zs("Starting the Dropbox connection",s))}}),je=U("connection/complete",async(t,{rejectWithValue:e})=>{try{return await Se("dropbox").completeConnect(new URL(t))}catch(s){return e(zs("Completing the Dropbox connection",s))}}),lt=U("connection/disconnect",async(t,{rejectWithValue:e})=>{try{await Se("dropbox").disconnect()}catch(s){return e(zs("Disconnecting Dropbox",s))}}),Vh=gt({name:"connection",initialState:X1,reducers:{connectionLost(t,e){return{status:"error",error:e.payload}},connectedNoteDismissed(t){delete t.justConnected}},extraReducers:t=>{t.addCase(fs.pending,e=>{e.status="restoring",e.error=void 0}).addCase(fs.fulfilled,(e,s)=>{e.account=s.payload,e.status=s.payload?"connected":"disconnected"}).addCase(fs.rejected,(e,s)=>{e.account=void 0,e.status="error",e.error=s.payload??"unexpected"}).addCase(Dr.pending,e=>{e.status="connecting",e.error=void 0}).addCase(Dr.rejected,(e,s)=>{e.status="error",e.error=s.payload??"unexpected"}).addCase(je.pending,e=>{e.status="connecting",e.error=void 0}).addCase(je.fulfilled,(e,s)=>{e.status="connected",e.account=s.payload,e.justConnected=!0}).addCase(je.rejected,(e,s)=>{e.status="error",e.account=void 0,e.error=s.payload??"unexpected"}).addCase(lt.fulfilled,()=>({status:"disconnected"})).addCase(lt.rejected,()=>({status:"disconnected"}))}}),{connectionLost:qt,connectedNoteDismissed:G1}=Vh.actions,J1=Vh.reducer;function Bt(t){return t.connection.status}function jh(t){return t.connection.account}function Uh(t){return t.connection.error}function Z1(t){return t.connection.status==="connected"&&t.connection.justConnected===!0}const it=o1();function Q1(){return{runsIn:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches?"installed":"tab",fromDropbox:hn(Ms())?.page==="auth-callback",newStorage:N1(),installEvent:Ym()}}function tw(t=Um(),e=Q1(),s=Hm()){e.fromDropbox||t.pageView({runsIn:e.runsIn}),e.installEvent?Vm(t,s):e.runsIn==="installed"&&e.newStorage&&jm(t,"first-opening");const i=r=>t.track("dropbox_connect",{result:"failed",reason:r??"unexpected"});it.startListening({actionCreator:je.fulfilled,effect:()=>t.track("dropbox_connect",{result:"connected"})}),it.startListening({actionCreator:Dr.rejected,effect:r=>i(r.payload)}),it.startListening({actionCreator:je.rejected,effect:r=>i(r.payload)})}var ew={builtAt:"2026-12-13T02:31:14.043Z",commit:"eeac5a2"};const Hh=ew,sw="version.json";function iw(t){if(typeof t!="object"||t===null)return;const{builtAt:e}=t;return typeof e=="string"&&e!==""?e:void 0}async function rw(t,e=fetch){try{const s=await e(`/${sw}`,{cache:"no-store"});if(!s.ok)return!1;const i=iw(await s.json());return i!==void 0&&i!==t}catch{return!1}}const ms=U("appUpdate/check",()=>rw(Hh.builtAt),{condition:(t,{getState:e})=>!e().appUpdate.newBuildReady&&!e().appUpdate.checking}),nw=gt({name:"appUpdate",initialState:{newBuildReady:!1,checking:!1},reducers:{},extraReducers:t=>{t.addCase(ms.pending,e=>{e.checking=!0}).addCase(ms.fulfilled,(e,s)=>{e.checking=!1,s.payload&&(e.newBuildReady=!0)}).addCase(ms.rejected,e=>{e.checking=!1})}}),ow=nw.reducer;function Yh(t){return t.appUpdate.newBuildReady}const qh=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"});function Kh(t,e){return(t.trackNo??1/0)-(e.trackNo??1/0)||qh.compare(t.fileName,e.fileName)}function ue(t){return t.join("/").toLowerCase()}function aw(t){const e={key:"",name:"",path:[],trackCount:0,folders:[],tracks:[]},s=new Map([["",e]]);for(const i of t){if(e.trackCount++,!i.folderKey){e.tracks.push(i);continue}const r=i.folderKey.split("/"),n=i.folder.split("/");let o=e;for(let a=0;a<r.length;a++){const l=r.slice(0,a+1).join("/");let d=s.get(l);if(!d){const h=o.path.concat(n[a]??r[a]);d={key:l,name:h[a],path:h,parentKey:o.key,trackCount:0,folders:[],tracks:[]},s.set(l,d),o.folders.push(d)}d.trackCount++,o=d}o.tracks.push(i)}for(const i of s.values())i.folders.sort((r,n)=>qh.compare(r.name,n.name)),i.tracks.sort(Kh);return{root:e,nodes:s}}function lw(t){const e=[],s=i=>{for(const r of i.tracks)e.push(r);for(const r of i.folders)s(r)};return s(t),e}function cw(t,e){let s=e;for(;s&&!t.nodes.has(s);)s=s.slice(0,Math.max(0,s.lastIndexOf("/")));return t.nodes.get(s)??t.root}const dw=/^(?:(\d{1,3})\s*[-.)]\s*|(0\d)\s+)(?=\S)/;function uw(t){let e=t.replace(/\.[^./]+$/,"").replace(/_/g," ").replace(/\s+/g," ").trim(),s;const i=dw.exec(e);i&&(s=Number(i[1]??i[2]),e=e.slice(i[0].length));const r=e.indexOf(" - ");if(r>0){const n=e.slice(0,r).trim(),o=e.slice(r+3).trim();if(n&&o)return{title:o,artist:n,trackNo:s}}return{title:e||t,trackNo:s}}function we(t){return t.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase()}function hl(t){return we(t.filter(Boolean).join(`
`))}function hw(t,e){const s=we(e).split(/\s+/).filter(Boolean);return t.filter(i=>s.every(r=>i.searchText.includes(r)))}function pw(t){return hl([t.title,t.artist,t.album,t.genre,t.path])}function nd(t){const e=t.lastIndexOf("/");return e===-1?"":t.slice(0,e)}function fw(t){const e=uw(t.name),s=nd(t.path),i=s?s.slice(s.lastIndexOf("/")+1):void 0;return{id:t.id,path:t.path,folder:s,folderKey:nd(t.pathKey),fileName:t.name,size:t.size,rev:t.rev,title:e.title,artist:e.artist,album:i,trackNo:e.trackNo,tagStatus:"pending",searchText:hl([e.title,e.artist,i,t.path])}}function mw(t,e){if(t.tagStatus=e.status,e.status!=="read")return;const{tags:s}=e;t.title=s.title??t.title,t.artist=s.artist??t.artist,t.album=s.album??t.album,t.genre=s.genre??t.genre,t.trackNo=s.trackNo??t.trackNo,t.year=s.year??t.year,t.durationSec??=s.durationSec,t.searchText=pw(t)}const vw=[{src:"/icons/icon-192.png",sizes:"192x192",type:"image/png",purpose:"any"},{src:"/icons/icon-512.png",sizes:"512x512",type:"image/png",purpose:"any"},{src:"/icons/icon-maskable-512.png",sizes:"512x512",type:"image/png",purpose:"maskable"}];function pl(){return typeof navigator<"u"&&"mediaSession"in navigator}function od(t){if(!pl())return;const e=[["play",()=>t.play()],["pause",()=>t.pause()],["seekto",s=>t.seekTo(s.seekTime??0)],["previoustrack",()=>t.previous()],["nexttrack",()=>t.next()],["seekbackward",null],["seekforward",null]];for(const[s,i]of e)try{navigator.mediaSession.setActionHandler(s,i)}catch{}}const gw=vw.filter(t=>t.purpose==="any").map(({src:t,sizes:e,type:s})=>({src:t,sizes:e,type:s}));function fl(t){pl()&&(navigator.mediaSession.metadata=new MediaMetadata({title:t.title,artist:t.artist??"",album:t.album??"",artwork:gw}))}function ww(t){if(!pl())return;const{mediaSession:e}=navigator;e.playbackState=t.status==="idle"?"none":t.status==="playing"||t.status==="loading"?"playing":"paused";try{const{duration:s,position:i}=t;s!==void 0&&s>0&&Number.isFinite(s)?e.setPositionState({duration:s,position:Math.min(Math.max(i,0),s),playbackRate:1}):e.setPositionState()}catch{}}const yw="application/vnd.apple.mpegurl";class bw{constructor(e,s,i,r){this._loadCount=0,this._stopped=!1,this._audio=e,this._events=s,this._attachHls=r,e.volume=mo(i.volume,0,1),e.muted=i.muted;const n=(o,a)=>e.addEventListener(o,()=>{this._stopped||a()});n("playing",()=>s.statusChanged("playing")),n("pause",()=>{e.ended||s.statusChanged("paused")}),n("waiting",()=>s.statusChanged("loading")),n("ended",()=>s.statusChanged("ended")),n("timeupdate",()=>s.positionChanged(e.currentTime)),n("durationchange",()=>{Number.isFinite(e.duration)&&s.durationChanged(e.duration)}),n("error",()=>s.failed()),e.addEventListener("volumechange",()=>s.volumeChanged(e.volume,e.muted))}async load(e,s=0){this._releaseHls(),this._stopped=!1,this._audio.src=e,s>0&&(this._audio.currentTime=s),await this._play()}async loadStream(e,s){if(!s||!this._attachHls||this._audio.canPlayType(yw)!==""){await this.load(e);return}this._releaseHls(),this._stopped=!1,this._audio.removeAttribute("src"),this._audio.load();const i=this._loadCount,r=()=>i!==this._loadCount;let n;try{n=await this._attachHls(e,()=>{r()||this._events.failed()})}catch(o){J.warn("HLS stream could not start",{reason:o instanceof Error?o.message:String(o)}),r()||this._events.failed();return}if(r()){n.destroy();return}this._hls=n,await this._play()}async play(){this._stopped=!1,await this._play()}pause(){this._audio.pause()}async toggle(){this._audio.paused||this._audio.ended?(this._stopped=!1,await this._play()):this._audio.pause()}seek(e){const s=Number.isFinite(this._audio.duration)?this._audio.duration:Number.POSITIVE_INFINITY;this._audio.currentTime=mo(e,0,s),this._events.positionChanged(this._audio.currentTime)}setVolume(e){this._audio.volume=mo(e,0,1),e>0&&this._audio.muted&&(this._audio.muted=!1)}setMuted(e){this._audio.muted=e}stop(){this._releaseHls(),this._stopped=!0,this._audio.pause(),this._audio.removeAttribute("src"),this._audio.load(),this._events.statusChanged("idle")}_releaseHls(){this._loadCount+=1,this._hls?.destroy(),this._hls=void 0}async _play(){try{await this._audio.play()}catch(e){const s=e instanceof DOMException?e.name:void 0;if(s==="AbortError")return;if(s==="NotAllowedError"){this._events.statusChanged("paused");return}if(s==="NotSupportedError")return;J.warn("Audio playback could not start",{name:s??String(e)})}}}function mo(t,e,s){return Math.min(s,Math.max(e,t))}const _w="modulepreload",$w=function(t){return"/"+t},ad={},Wh=function(e,s,i){let r=Promise.resolve();if(s&&s.length>0){let o=function(d){return Promise.all(d.map(h=>Promise.resolve(h).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");r=o(s.map(d=>{if(d=$w(d),d in ad)return;ad[d]=!0;const h=d.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${u}`))return;const v=document.createElement("link");if(v.rel=h?"stylesheet":_w,h||(v.as="script"),v.crossOrigin="",v.href=d,l&&v.setAttribute("nonce",l),document.head.appendChild(v),h)return new Promise((p,g)=>{v.addEventListener("load",p),v.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${d}`)))})}))}function n(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return r.then(o=>{for(const a of o||[])a.status==="rejected"&&n(a.reason);return e().catch(n)})};class xw extends Error{constructor(){super("This browser can play neither HLS nor Media Source Extensions."),this.name="HlsUnsupportedError"}}class Cw extends Error{constructor(e){super(`The HLS stream could not be loaded: ${e}.`),this.details=e,this.name="HlsStreamError"}}async function kw(t,e,s){const{default:i}=await Wh(async()=>{const{default:n}=await import("./hls.light-C7zuJTdl.js");return{default:n}},[]);if(!i.isSupported())throw new xw;const r=new i;return await new Promise((n,o)=>{let a=!1;r.on(i.Events.MANIFEST_PARSED,()=>{a=!0,n()}),r.on(i.Events.ERROR,(l,d)=>{if(d.fatal){if(!a){r.destroy(),o(new Cw(d.details));return}J.warn("HLS stream failed",{type:d.type,details:d.details}),s()}}),r.loadSource(e),r.attachMedia(t)}),{destroy:()=>r.destroy()}}const Sw=600*1e3;class Lw{constructor(e){this._links=new Map,this._deps=e}async resolvePlaybackUrl(e){const s=this._links.get(e.id);if(s&&s.rev===e.rev&&s.expiresAt-Sw>this._deps.now())return s.url;const i=await this._deps.getStreamUrl(e.id);return this._links.set(e.id,{...i,rev:e.rev}),i.url}invalidate(e){this._links.delete(e)}clear(){this._links.clear()}}const Aw="ms-video-host",Tw="ms-video-frame";class Ew{constructor(e,s=window){this._targets=[],this._loaded=!1,this._placedRect="",this._place=()=>{this._targets.some(r=>!r.isConnected)&&(this._targets=this._targets.filter(r=>r.isConnected));const i=this._loaded?this._uncoveredTarget():void 0;i?this._placeOver(i):this._placeNowhere(),this._frame=this._targets.length>0?this._window.requestAnimationFrame(this._place):void 0},this._host=e,this._window=s}show(){this._loaded=!0,this._restart()}hide(){this._loaded=!1,this._restart()}dock(e){this._targets=[...this._targets.filter(s=>s!==e),e],this._restart()}undock(e){this._targets.includes(e)&&(this._targets=this._targets.filter(s=>s!==e),this._restart())}_restart(){this._frame!==void 0&&this._window.cancelAnimationFrame(this._frame),this._frame=void 0,this._placedOn=void 0,this._place()}_placeOver(e){const{top:s,left:i,width:r,height:n}=e.getBoundingClientRect(),o=`${s}|${i}|${r}|${n}`;if(e===this._placedOn&&o===this._placedRect)return;const{style:a}=this._host;e!==this._placedOn&&(a.borderRadius=this._window.getComputedStyle(e).borderRadius),this._placedOn=e,this._placedRect=o,a.top=`${s}px`,a.left=`${i}px`,a.width=`${r}px`,a.height=`${n}px`,this._host.hidden=!1}_uncoveredTarget(){for(let e=this._targets.length-1;e>=0;e-=1){const s=this._targets[e];if(s.closest("[inert]")===null)return s}}_placeNowhere(){this._placedOn=void 0,this._host.hidden=!0}}function Pw(t=document){const e=t.createElement("div");e.className=Aw,e.hidden=!0;const s=t.createElement("div");s.className=Tw,e.append(s),t.body.append(e);const i=new Ew(e);return{surface:{createFrame(n,o){const a=Xh(t,n,{autoplay:"1",start:String(Math.max(0,Math.floor(o)))});return s.replaceChildren(a),a},show:()=>i.show(),hide:()=>i.hide()},dock:i}}function Xh(t,e,s={}){const i=new URLSearchParams({enablejsapi:"1",origin:t.location.origin,playsinline:"1",rel:"0",...s}),r=t.createElement("iframe");return r.src=`https://www.youtube-nocookie.com/embed/${encodeURIComponent(e)}?${i}`,r.title="YouTube video player",r.setAttribute("referrerpolicy","strict-origin-when-cross-origin"),r.allow="autoplay; encrypted-media; picture-in-picture; fullscreen",r}class oa extends Error{constructor(){super("YouTube’s player script could not be loaded."),this.name="YouTubeApiLoadError"}}const Rw="https://www.youtube.com/iframe_api";let vo;function Gh(){return vo??=new Promise((t,e)=>{if(window.YT?.Player){t(window.YT);return}const s=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{s?.(),window.YT?.Player?t(window.YT):e(new oa)};const i=document.createElement("script");i.src=Rw,i.async=!0,i.addEventListener("error",()=>{vo=void 0,i.remove(),e(new oa)}),document.head.append(i)}),vo}class ml extends Error{constructor(){super("The YouTube player did not become ready in time."),this.name="YouTubePlayerTimeoutError"}}const Mw=-1,Ow=0,Iw=1,zw=2,Fw=3,Dw=5,Bw=15e3,Nw=500,Vw=6e3,go=-2;class jw{constructor(e,s){this._loadCount=0,this._active=!1,this._ended=!1,this._lastState=go,this._lastDuration=0,this._volume={volume:1,muted:!1},this._deps=e,this._events=s}async load(e,s=0){const i=++this._loadCount;this._active=!0,this._ended=!1,this._lastState=go,this._lastDuration=0,this._stopPolling(),this._clearStall(),this._deps.surface.show();let r;try{r=await this._ensurePlayer(e,s)}catch(o){if(J.warn("YouTube player could not start",{reason:o instanceof Error?o.name:String(o)}),i!==this._loadCount)return;this._deps.surface.hide(),this._events.failed("playback-failed");return}if(i!==this._loadCount){this._active||r.stopVideo();return}const n=this._initialId;this._initialId=void 0,n!==e&&r.loadVideoById(e,s),this._applyVolume(r),this._stall=setTimeout(()=>this._handleStall(i),Vw)}play(){!this._player||!this._active||(this._ended&&this._player.seekTo(0,!0),this._player.playVideo())}pause(){this._player?.pauseVideo()}seek(e){!this._player||!this._active||(this._player.seekTo(Math.max(0,e),!0),this._events.positionChanged(Math.max(0,e)))}setVolume(e,s){this._volume={volume:e,muted:s},this._player&&this._applyVolume(this._player)}stop(){this._loadCount+=1,this._active=!1,this._stopPolling(),this._clearStall(),this._player?.stopVideo(),this._deps.surface.hide()}_ensurePlayer(e,s){return this._creating||(this._initialId=e,this._creating=this._create(e,s),this._creating.catch(()=>{this._creating=void 0,this._initialId=void 0})),this._creating}async _create(e,s){const i=await this._deps.loadApi(),r=this._deps.surface.createFrame(e,s);return await new Promise((n,o)=>{const a=setTimeout(()=>o(new ml),Bw),l=new i.Player(r,{events:{onReady:()=>{clearTimeout(a),this._player=l,n(l)},onStateChange:d=>this._handleState(d.data),onError:d=>this._handleError(d.data)}})})}_handleState(e){if(this._active)switch(this._lastState=e,e){case Iw:this._clearStall(),this._ended=!1,this._events.statusChanged("playing"),this._startPolling();break;case Fw:this._events.statusChanged("loading");break;case zw:case Dw:this._clearStall(),this._stopPolling(),this._sample(),this._events.statusChanged("paused");break;case Ow:this._clearStall(),this._stopPolling(),this._ended=!0,this._sample(),this._events.statusChanged("ended");break}}_handleError(e){this._active&&(this._stopPolling(),this._clearStall(),this._events.failed(Uw(e)))}_handleStall(e){e!==this._loadCount||!this._active||(this._lastState===Mw||this._lastState===go)&&this._events.statusChanged("paused")}_startPolling(){this._poll===void 0&&(this._poll=setInterval(()=>this._sample(),Nw),this._sample())}_stopPolling(){clearInterval(this._poll),this._poll=void 0}_clearStall(){clearTimeout(this._stall),this._stall=void 0}_sample(){const e=this._player;if(!e||!this._active)return;this._events.positionChanged(e.getCurrentTime());const s=e.getDuration();s>0&&s!==this._lastDuration&&(this._lastDuration=s,this._events.durationChanged(s))}_applyVolume(e){e.setVolume(Math.round(Math.min(1,Math.max(0,this._volume.volume))*100)),this._volume.muted?e.mute():e.unMute()}}function Uw(t){switch(t){case 2:case 100:return"unavailable";case 101:case 150:case 153:return"embedding-blocked";default:return"playback-failed"}}class kn extends Error{constructor(){super("initPlayer() must run before the player is used."),this.name="PlayerNotInitialisedError"}}let aa,la,ca,da;function Hw(t,e,s){const i=new Audio;i.preload="auto",aa=new bw(i,t,e,(n,o)=>kw(i,n,o)),la=new Lw({getStreamUrl:n=>Se("dropbox").getStreamUrl(n),now:()=>Date.now()});const r=Pw();da=r.dock,ca=new jw({loadApi:Gh,surface:r.surface},s)}function et(){if(!aa)throw new kn;return aa}function Sn(){if(!la)throw new kn;return la}function _t(){if(!ca)throw new kn;return ca}function ti(){if(!da)throw new kn;return da}const Jh={volume:.8,muted:!1};async function Zh(t){return Qh(await t.get("settings","volume"))??Jh}function Qh(t){if(typeof t!="object"||t===null)return;const{volume:e,muted:s}=t;return typeof e=="number"&&e>=0&&e<=1&&typeof s=="boolean"?{volume:e,muted:s}:void 0}async function vl(t,e){await t.put("settings",{volume:e.volume,muted:e.muted},"volume")}const mr="dropbox:",vr="radio:",gr="youtube:";function ct(t){return`${mr}${t}`}function Ri(t){return`${vr}${t}`}function Mi(t){return`${gr}${t}`}function q(t){if(t.startsWith(mr)&&t.length>mr.length)return{kind:"track",source:"dropbox",id:t.slice(mr.length)};if(t.startsWith(vr)&&t.length>vr.length)return{kind:"station",id:t.slice(vr.length)};if(t.startsWith(gr)&&t.length>gr.length)return{kind:"video",id:t.slice(gr.length)}}function ei(t){return q(t)?.kind==="station"}const Yw=[1e3,3e3,8e3],qw=2e4;function Kw(t){return Yw[t]}function tp(t){if(t.album)return t.year===void 0?t.album:`${t.album} (${t.year})`}function ep(t){return t.artist??(t.folder.slice(t.folder.lastIndexOf("/")+1)||void 0)}function sp(t){return[t.artist,tp(t)].filter(Boolean).join(" — ")||t.folder.slice(t.folder.lastIndexOf("/")+1)}function Ww(t){let e=2166136261;for(let s=0;s<t.length;s++)e^=t.charCodeAt(s),e=Math.imul(e,16777619);return(e>>>0)%360}let ld;function Oi(t){try{return ld??=new Intl.DisplayNames(void 0,{type:"region"}),ld.of(t)??t}catch(e){if(e instanceof RangeError)return t;throw e}}function ui(t){let e;try{e=new URL(t.trim())}catch(s){if(s instanceof TypeError)return;throw s}return e.protocol==="http:"||e.protocol==="https:"?e:void 0}function ua(t){return t.pathname.toLowerCase().endsWith(".m3u8")}function Xw(t){return t.hostname.replace(/^www\./,"")}function Gw(t){const e=ui(t);return e?e.host:t}const Jw=2;function Zw(t){return t.source==="link"?Gw(t.streams[0]):[t.country&&Oi(t.country),t.tags.slice(0,Jw).join(", ")].filter(Boolean).join(" · ")}function Qw({codec:t,bitrate:e}){return[t,e].filter(Boolean).join(" ")||void 0}function gl(t,e){return{ref:Ri(t.id),id:t.id,name:t.name,streams:t.streams,isHls:t.isHls,source:t.source,kept:e,favorite:e&&t.favorite===!0,subtitle:Zw(t),format:Qw(t),country:t.country,tags:t.tags}}function wl(t){return`https://www.youtube.com/watch?v=${t}`}function ty(t){return`https://www.youtube.com/playlist?list=${encodeURIComponent(t)}`}function yl(t){return`https://i.ytimg.com/vi/${t}/mqdefault.jpg`}function ey(t){return{ref:Mi(t.id),id:t.id,title:t.title,artist:t.artist,channel:t.channel,subtitle:[t.artist??t.channel,"YouTube"].filter(Boolean).join(" · "),thumbnail:yl(t.id),watchUrl:wl(t.id)}}function ip(t){return we(t).replace(/\s+/g," ").trim()}function Le(t){return(t.artist?ip(t.artist):"")||void 0}function rp(t){return ip(t.album??t.folder.slice(t.folder.lastIndexOf("/")+1))}const np=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"});function sy(t,e,s){const i=new Map;for(const n of t){if(Le(n)!==e)continue;const o=rp(n);let a=i.get(o);a||(a={key:o,name:n.album??n.folder.slice(n.folder.lastIndexOf("/")+1),tracks:[]},i.set(o,a)),a.tracks.push(n),n.year!==void 0&&(a.year===void 0||n.year>a.year)&&(a.year=n.year)}const r=[...i.values()];for(const n of r)n.tracks.sort((o,a)=>np.compare(o.folderKey,a.folderKey)||Kh(o,a));return r.sort((n,o)=>{const a=n.key===s,l=o.key===s;return a!==l?a?-1:1:iy(n,o)})}function iy(t,e){return t.year!==e.year?t.year===void 0?1:e.year===void 0?-1:e.year-t.year:np.compare(t.name,e.name)}const op="Unknown",ap=Le({artist:op}),ry=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"});function Ln(t){const e=t?.trim()??"",s=Le({artist:e});return s===void 0||s===ap?op:e}function ny(t){const e=new Map;for(const i of t){const r=Ln(i.artist),n=Le({artist:r}),o=e.get(n);o?(o.videos.push(i),o.name=r):e.set(n,{key:n,name:r,videos:[i]})}const s=i=>+(i.key===ap);return[...e.values()].sort((i,r)=>s(i)-s(r)||ry.compare(i.name,r.name))}function An(t,e){const s=Le({artist:Ln(e)});return t.find(i=>i.key===s)}const Fs=N([t=>t.radio.stations],t=>t.map(e=>gl(e,!0))),oy=(t,e)=>t.length===e.length&&t.every((s,i)=>s===e[i]),lp=N([Fs],t=>t.filter(e=>e.favorite).map(e=>e.ref),{memoizeOptions:{resultEqualityCheck:oy}}),bl=N([Fs],t=>{const e=t.filter(i=>i.favorite),s=t.filter(i=>!i.favorite);return{favorites:e,others:s,context:{kind:"list",refs:[...e,...s].map(i=>i.ref)}}}),cp=N([t=>t.radio.found,Fs],(t,e)=>{const s=new Map;for(const i of Object.values(t)){const r=gl(i,!1);s.set(r.ref,r)}for(const i of e)s.set(i.ref,i);return s}),Kt=N([t=>t.videos.videos],t=>t.map(ey).reverse()),Tn=N([Kt],ny),dp=N([t=>t.library.tracks.entities,cp,Kt],(t,e,s)=>{const i=new Map(s.map(r=>[r.ref,r]));return r=>{const n=q(r);switch(n?.kind){case"track":{const o=t[n.id];return o&&{kind:"track",track:o}}case"video":{const o=i.get(r);return o&&{kind:"video",video:o}}case"station":{const o=e.get(r);return o&&{kind:"station",station:o}}default:return}}});function rt(t,e){const s=q(e);if(!s)return{available:!1,ref:e,reason:"not-in-library"};if(s.kind==="video"){const r=Kt(t).find(n=>n.id===s.id);return r?{available:!0,ref:e,kind:"video",video:r}:{available:!1,ref:e,reason:"video-removed"}}if(s.kind==="track"){const r=t.library.tracks.entities[s.id];if(r)return{available:!0,ref:e,kind:"track",track:r};const{status:n}=t.connection;if(n==="restoring")return{available:!1,ref:e,reason:"loading"};if(n!=="connected")return{available:!1,ref:e,reason:"not-connected"};switch(t.library.scan.status){case"done":return{available:!1,ref:e,reason:"not-in-library"};case"error":return{available:!1,ref:e,reason:"load-failed"};default:return{available:!1,ref:e,reason:"loading"}}}const i=cp(t).get(e);return i?{available:!0,ref:e,kind:"station",station:i}:{available:!1,ref:e,reason:"station-removed"}}function ay(t){switch(t.kind){case"track":return t.track.title;case"station":return t.station.name;case"video":return t.video.title}}function _l(t){if(t.available)return t.kind==="track"?{kind:"track",title:t.track.title,subtitle:sp(t.track)}:t.kind==="video"?{kind:"video",title:t.video.title,subtitle:t.video.subtitle}:{kind:"station",title:t.station.name,subtitle:t.station.subtitle}}function Ge(t,e){const s=rt(t,e);return s.available&&s.kind==="station"?s.station:void 0}function hi(t,e){const s=rt(t,e);return s.available&&s.kind==="video"?s.video:void 0}const ly={stations:[],found:{},played:[],failed:[],checking:[]};function wo(t,e){return t.filter(s=>s!==e)}function yo(t,e){return t.includes(e)?t:[...t,e]}const up=gt({name:"radio",initialState:ly,reducers:{stationsRestored(t,e){t.stations=e.payload},stationsSynced(t,e){t.stations=e.payload},stationKept(t,e){const s=e.payload;t.stations.some(r=>r.id===s.id||s.directoryId!==void 0&&r.directoryId===s.directoryId)||t.stations.push(s),t.failed=wo(t.failed,s.id)},stationAdded:{reducer(t,e){t.stations.push(e.payload)},prepare:({name:t,streamUrl:e,isHls:s})=>({payload:{id:Is(),name:t,streams:[e],isHls:s,source:"link",tags:[],addedAt:Date.now()}})},stationRemoved(t,e){t.stations=t.stations.filter(s=>s.id!==e.payload),delete t.found[e.payload]},stationRenamed(t,e){const s=t.stations.find(i=>i.id===e.payload.id);s&&(s.name=e.payload.name)},stationFavoriteSet(t,e){const s=t.stations.find(i=>i.id===e.payload.id);s&&(e.payload.favorite?s.favorite=!0:delete s.favorite)},directoryStationsFound(t,e){for(const s of e.payload)t.found[s.id]=s},stationPlayed(t,e){t.played=yo(t.played,e.payload),t.failed=wo(t.failed,e.payload)},stationFailed(t,e){t.failed=yo(t.failed,e.payload)},stationCheckStarted(t,e){t.checking=yo(t.checking,e.payload)},stationCheckEnded(t,e){t.checking=wo(t.checking,e.payload)}}}),{stationsRestored:hp,stationsSynced:pp,stationKept:cd,stationAdded:cy,stationRemoved:$l,stationRenamed:dy,stationFavoriteSet:uy,directoryStationsFound:dd,stationPlayed:hy,stationFailed:fp,stationCheckStarted:py,stationCheckEnded:fy}=up.actions,my=up.reducer;function En(t,e){return t.radio.stations.find(s=>s.id===e)}function vy(t,e){const s=q(e);return s?.kind==="station"&&En(t,s.id)!==void 0}function mp(t,e){return t.radio.checking.includes(e)?"checking":t.radio.failed.includes(e)?"failed":void 0}const gy={videos:[]},vp=gt({name:"videos",initialState:gy,reducers:{videosRestored(t,e){t.videos=e.payload},videosSynced(t,e){t.videos=e.payload},videoAdded:{reducer(t,e){t.videos.some(s=>s.id===e.payload.id)||t.videos.push(e.payload)},prepare:t=>({payload:{...t,addedAt:Date.now()}})},videoRemoved(t,e){t.videos=t.videos.filter(s=>s.id!==e.payload)},videoEdited(t,e){const{id:s,title:i,artist:r}=e.payload,n=t.videos.find(o=>o.id===s);n&&(n.title=i,r?n.artist=r:delete n.artist)}}}),{videosRestored:gp,videosSynced:wp,videoAdded:yp,videoRemoved:xl,videoEdited:wy}=vp.actions,yy=vp.reducer;function by(t){return t.videos.videos}const bp={status:"idle",position:0,volume:.8,muted:!1,retried:!1,stationReconnects:0},Ot=U("player/play",async({trackId:t,startAt:e},{getState:s,dispatch:i,rejectWithValue:r,requestId:n})=>{const o=s().library.tracks.entities[t];if(!o)return r("unexpected");let a;try{a=await Sn().resolvePlaybackUrl(o)}catch(l){const d=zs("Getting a stream link",l);return d==="auth-revoked"&&i(qt(d)),r(d)}s().player.currentTrackId!==t||s().player.currentStart!==n||(fl(o),await et().load(a,e))}),It=U("player/playStation",async({ref:t,retry:e},{getState:s,rejectWithValue:i})=>{const r=Ge(s(),t);if(!r)return i("unexpected");const n=e?s().player.stationReconnects%r.streams.length:0;fl({title:r.name,artist:"Live radio"}),await et().loadStream(r.streams[n],r.isHls)}),ye=U("player/playVideo",async({ref:t,startAt:e},{getState:s,rejectWithValue:i})=>{const r=hi(s(),t);if(!r)return i("unexpected");s().player.currentVideoRef===t&&(et().stop(),fl({title:r.title,artist:r.artist??r.channel}),await _t().load(r.id,e))}),pi=U("player/playItem",async({ref:t,context:e,from:s},{dispatch:i})=>{const r=q(t);r?.kind==="track"?await i(Ot({trackId:r.id,context:e,from:s})):r?.kind==="station"?await i(It({ref:t,context:e,from:s})):r?.kind==="video"&&await i(ye({ref:t,context:e,from:s}))});function _p(t){const{status:e,startingFrom:s,currentStationRef:i,stationReconnects:r}=t.player;return e==="loading"&&(s!==void 0||i!==void 0&&r>0)}const Pn=U("player/giveUpStart",async(t,{getState:e})=>{e().player.currentVideoRef?_t().stop():et().stop()}),Rn=U("player/toggle",async(t,{getState:e,dispatch:s})=>{const{currentTrackId:i,currentStationRef:r,currentVideoRef:n,status:o,position:a}=e().player;if(_p(e())){await s(Pn());return}if(n){o==="playing"||o==="loading"?_t().pause():o==="error"||o==="idle"?await s(ye({ref:n,startAt:a})):_t().play();return}if(r){o==="playing"||o==="loading"?et().pause():await s(It({ref:r}));return}i&&(o==="error"||o==="idle"?await s(Ot({trackId:i,startAt:a})):await et().toggle())}),$p=U("player/pause",async(t,{getState:e,dispatch:s})=>{_p(e())?await s(Pn()):e().player.currentVideoRef?_t().pause():et().pause()}),xp=U("player/resume",async(t,{getState:e,dispatch:s})=>{const{currentStationRef:i,currentVideoRef:r,status:n}=e().player;n==="idle"?await s(Rn()):r?_t().play():i?await s(It({ref:i})):await et().play()}),ha=U("player/seek",async(t,{getState:e,dispatch:s})=>{const{currentStationRef:i,currentVideoRef:r,status:n}=e().player;i||(n==="idle"?s(wr(t)):r?_t().seek(t):et().seek(t))}),Cp=U("player/setVolume",async t=>{et().setVolume(t),xt("The volume",e=>vl(e,{volume:t,muted:!1}))}),kp=U("player/toggleMute",async(t,{getState:e})=>{const{muted:s}=e().player;et().setMuted(!s),xt("The volume",async i=>vl(i,{volume:(await Zh(i)).volume,muted:!s}))}),bo=U("player/recover",async(t,{getState:e,dispatch:s})=>{const{currentTrackId:i,currentStationRef:r,position:n,retried:o}=e().player;if(r){await s(_y(r));return}if(i){if(o){s(Lp());return}Sn().invalidate(i),await s(Ot({trackId:i,startAt:n,retry:!0}))}}),_y=U("player/reconnectStation",async(t,{getState:e,dispatch:s})=>{const i=e().player.stationReconnects,r=Kw(i);if(r===void 0){et().stop(),s(Lp());return}s(ma()),await new Promise(o=>setTimeout(o,r));const n=e().player;n.currentStationRef!==t||n.status!=="loading"||n.stationReconnects!==i+1||await s(It({ref:t,retry:!0}))});function _o(t,e){e===null?t.context=void 0:e!==void 0&&(t.context=e)}function $o(t,e,s){e!==void 0&&(t.playedFrom={id:s,tab:e})}function pa(t){return{...bp,volume:t.volume,muted:t.muted,...t.shuffle?{shuffle:t.shuffle}:{}}}function xo(t){if(!(t.currentStationRef!==void 0||t.currentVideoRef!==void 0))return pa(t)}const Sp=gt({name:"player",initialState:bp,reducers:{playbackStatusChanged(t,e){t.status=e.payload,e.payload==="playing"&&(t.startingFrom=void 0,t.error=void 0,t.retried=!1,t.stationReconnects=0)},positionChanged(t,e){t.position=e.payload},durationChanged(t,e){e.payload.trackId===t.currentTrackId&&(t.duration=e.payload.seconds)},volumeChanged(t,e){t.volume=e.payload.volume,t.muted=e.payload.muted},playbackFailed(t){t.status="error",t.error="playback-failed"},itemDurationChanged(t,e){t.currentVideoRef!==void 0&&(t.duration=e.payload)},videoFailed(t,e){t.status="error",t.error=e.payload},stationReconnecting(t){t.status="loading",t.error=void 0,t.stationReconnects+=1},playerRestored(t,e){const{ref:s,context:i,position:r,duration:n}=e.payload,o=q(s);o&&(o.kind==="track"?t.currentTrackId=o.id:o.kind==="station"?t.currentStationRef=s:t.currentVideoRef=s,t.context=i?.kind==="shuffle"&&!t.shuffle?void 0:i,t.status="idle",t.position=r,t.duration=n)},shuffleStarted(t,e){t.shuffle=e.payload,t.context={kind:"shuffle"}},shuffleTurnedOff(t){t.shuffle&&(t.context?.kind==="shuffle"&&(t.context=t.shuffle.from),t.shuffle=void 0)},shuffleRestored(t,e){t.shuffle=e.payload}},extraReducers:t=>{t.addCase(Ot.pending,(e,s)=>{const{trackId:i,startAt:r,retry:n,context:o,from:a}=s.meta.arg;e.startingFrom=r??0,e.currentStart=s.meta.requestId,i!==e.currentTrackId&&(e.duration=void 0),e.currentTrackId=i,e.currentStationRef=void 0,e.currentVideoRef=void 0,_o(e,o),$o(e,a,s.meta.requestId),e.status="loading",e.position=r??0,e.error=void 0,e.retried=n??!1,e.stationReconnects=0}).addCase(Ot.rejected,(e,s)=>{s.meta.arg.trackId!==e.currentTrackId||s.meta.requestId!==e.currentStart||(e.status="error",e.error=s.payload??"unexpected")}).addCase(It.pending,(e,s)=>{const{ref:i,retry:r,context:n,from:o}=s.meta.arg;e.startingFrom=0,e.currentStart=s.meta.requestId,e.currentStationRef=i,e.currentTrackId=void 0,e.currentVideoRef=void 0,_o(e,n),$o(e,o,s.meta.requestId),e.status="loading",e.position=0,e.duration=void 0,e.error=void 0,e.retried=!1,r||(e.stationReconnects=0)}).addCase(It.rejected,(e,s)=>{s.meta.arg.ref===e.currentStationRef&&(e.status="error",e.error=s.payload??"unexpected")}).addCase(Pn.pending,e=>{e.status="idle",e.startingFrom!==void 0&&(e.position=e.startingFrom),e.startingFrom=void 0,e.currentStart=void 0}).addCase(ye.pending,(e,s)=>{const{ref:i,startAt:r,context:n,from:o}=s.meta.arg;e.startingFrom=r??0,e.currentStart=s.meta.requestId,e.currentVideoRef=i,e.currentTrackId=void 0,e.currentStationRef=void 0,_o(e,n),$o(e,o,s.meta.requestId),e.status="loading",e.position=r??0,e.duration=void 0,e.error=void 0,e.retried=!1,e.stationReconnects=0}).addCase(ye.rejected,(e,s)=>{s.meta.arg.ref===e.currentVideoRef&&(e.status="error",e.error=s.payload??"unexpected")}).addCase(xl,(e,s)=>Mi(s.payload)===e.currentVideoRef?pa(e):void 0).addCase($l,(e,s)=>Ri(s.payload)===e.currentStationRef?pa(e):void 0).addCase(lt.fulfilled,xo).addCase(lt.rejected,xo).addCase(qt,xo)}}),{playbackStatusChanged:Oe,positionChanged:wr,durationChanged:fa,volumeChanged:Co,playbackFailed:Lp,stationReconnecting:ma,itemDurationChanged:$y,videoFailed:xy,playerRestored:Cy,shuffleStarted:Ap,shuffleTurnedOff:Tp,shuffleRestored:ky}=Sp.actions,Sy=Sp.reducer;function Ds(t){return t.player}function Mn(t){return t.player.shuffle}function Ly(t){return t.player.playedFrom}function Ay(t){return t.player.context}function Cl(t){return t.player.currentTrackId}function Bs(t){return t.player.status}function Ns(t){const e=t.player.currentTrackId;return e===void 0?void 0:t.library.tracks.entities[e]}function Ty(t){const{currentTrackId:e}=t.player;if(e===void 0||t.library.tracks.entities[e])return!1;const s=Bt(t),{status:i}=t.library.scan;return s!=="disconnected"&&s!=="error"&&(i==="idle"||i==="scanning")}function Ep(t){return t.player.currentStationRef}function Pp(t){const e=t.player.currentStationRef;return e===void 0?void 0:Ge(t,e)}function Ey(t){return t.player.currentVideoRef}function Rp(t){const e=t.player.currentVideoRef;return e===void 0?void 0:hi(t,e)}function Mp(t){const{currentTrackId:e,currentStationRef:s,currentVideoRef:i}=t.player;return e!==void 0||s!==void 0||i!==void 0}const Py=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"}),Br=Xg({sortComparer:(t,e)=>Py.compare(t.path,e.path)}),tr={tracks:Br.getInitialState(),scan:{status:"idle",listed:0},tags:{}},ie=U("library/scan",async(t,{dispatch:e,rejectWithValue:s})=>{const i=[];try{await Se("dropbox").listAudioFiles(r=>{const n=r.map(fw);for(const o of n)i.push(o.id);e(Ip(n))})}catch(r){const n=zs(`Listing the ${Fe} folder`,r);return n==="auth-revoked"&&e(qt(n)),s(n)}return i},{condition:(t,{getState:e})=>e().library.scan.status!=="scanning"}),fi=U("library/ensureListed",async(t,{dispatch:e})=>{await e(ie())},{condition:(t,{getState:e})=>e().library.scan.status==="idle"}),Op=gt({name:"library",initialState:tr,reducers:{tracksListed(t,e){const s=e.payload.filter(i=>t.tracks.entities[i.id]?.rev!==i.rev);Br.setMany(t.tracks,s),t.scan.listed+=e.payload.length},tagsRead(t,e){let s=0,i;for(const{id:r,rev:n,outcome:o}of e.payload){const a=t.tracks.entities[r];a?.rev===n&&(mw(a,o),s++,o.status==="failed"&&(i=o.reason??"unexpected"))}s>0&&(t.tags.error=i)},tagRetryRequested(t){for(const e of Object.values(t.tracks.entities))e.tagStatus==="failed"&&(e.tagStatus="pending");t.tags.error=void 0}},extraReducers:t=>{t.addCase(ie.pending,e=>{e.scan={status:"scanning",listed:0}}).addCase(ie.fulfilled,(e,s)=>{const i=new Set(s.payload);Br.removeMany(e.tracks,e.tracks.ids.filter(r=>!i.has(r))),e.scan.status="done"}).addCase(ie.rejected,(e,s)=>{e.scan.status="error",e.scan.error=s.payload??"unexpected"}).addCase(fa,(e,s)=>{const i=e.tracks.entities[s.payload.trackId];i&&(i.durationSec=s.payload.seconds)}).addCase(lt.fulfilled,()=>tr).addCase(lt.rejected,()=>tr).addCase(qt,()=>tr)}}),{tracksListed:Ip,tagsRead:zp,tagRetryRequested:va}=Op.actions,Ry=Op.reducer,Fp=Br.getSelectors(t=>t.library.tracks),$s=Fp.selectAll,Dp=Fp.selectTotal;function On(t){return t.library.scan}function My(t){return t.library.tags.error}const Bp=N([$s],t=>{let e=0,s=0;for(const i of t)i.tagStatus==="pending"?e++:i.tagStatus==="failed"&&s++;return{total:t.length,pending:e,failed:s}}),Vs=N([$s],t=>aw(t)),ne="favorites";function Ii(){return{id:ne,name:"Favorites",createdAt:0,entries:[]}}function ft(t){return t.id===ne}function xs(t,e){return t.entries.some(s=>s.ref===e)}function zi(t){return!ei(t)}function Oy(t,e){return!zi(e.ref)||xs(t,e.ref)?!1:(ft(t)?t.entries.unshift(e):t.entries.push(e),!0)}function Iy(t,e){const s=t.entries.findIndex(i=>i.ref===e);return s===-1?!1:(t.entries.splice(s,1),!0)}function zy(t){const e={tracks:0,videos:0};for(const s of t.entries)s.snapshot.kind==="video"?e.videos++:e.tracks++;return e}function kl(t){const{tracks:e,videos:s}=zy(t),i=[];return e>0&&i.push(`${e.toLocaleString()} ${e===1?"track":"tracks"}`),s>0&&i.push(`${s.toLocaleString()} ${s===1?"video":"videos"}`),i.length>0?i.join(" · "):"Empty"}const Fy={playlists:[Ii()]},ve=80;function Dy(t){const e=t.trim();if(e.length<=ve)return e;const s=e.lastIndexOf(" ",ve);return(s>0?e.slice(0,s):e.slice(0,ve)).trimEnd()}const Np=gt({name:"playlists",initialState:Fy,reducers:{playlistsRestored(t,e){const s=e.payload.find(i=>i.id===ne)??Ii();t.playlists=[s,...e.payload.filter(i=>i!==s)]},playlistsSynced(t,e){t.playlists=e.payload},playlistCreated(t,e){t.playlists.some(s=>s.id===e.payload.id)||t.playlists.push(e.payload)},playlistRenamed(t,e){const s=t.playlists.find(r=>r.id===e.payload.id),i=e.payload.name.trim().slice(0,ve);s&&!ft(s)&&i&&(s.name=i)},playlistDeleted(t,e){t.playlists=t.playlists.filter(s=>s.id!==e.payload||ft(s))},entryAdded(t,e){const s=t.playlists.find(i=>i.id===e.payload.playlistId);s&&Oy(s,e.payload.entry)},entryRemoved(t,e){const s=t.playlists.find(i=>i.id===e.payload.playlistId);s&&Iy(s,e.payload.ref)},snapshotsRefreshed(t,e){const s=new Map(e.payload.map(({ref:i,snapshot:r})=>[i,r]));for(const i of t.playlists)for(const r of i.entries){const n=s.get(r.ref);n&&!Hy(r.snapshot,n)&&(r.snapshot=n)}}}}),{playlistsRestored:Vp,playlistsSynced:jp,playlistCreated:By,playlistRenamed:Ny,playlistDeleted:Vy,entryAdded:jy,entryRemoved:Up,snapshotsRefreshed:Hp}=Np.actions,Uy=Np.reducer;function Hy(t,e){return t.kind===e.kind&&t.title===e.title&&t.subtitle===e.subtitle}function Yp({playlistId:t,ref:e}){return(s,i)=>{const r=zt(i(),t);if(!r)return;if(xs(r,e)){s(Up({playlistId:t,ref:e}));return}const n=zi(e)?_l(rt(i(),e)):void 0;n&&s(jy({playlistId:t,entry:{ref:e,addedAt:Date.now(),snapshot:n}}))}}function Sl({name:t,refs:e=[]}){return(s,i)=>{const r=t.trim().slice(0,ve);if(!r)return;const n=[],o=Date.now();for(const l of new Set(e)){const d=zi(l)?_l(rt(i(),l)):void 0;d&&n.push({ref:l,addedAt:o,snapshot:d})}const a=Is();return s(By({id:a,name:r,createdAt:Date.now(),entries:n})),a}}function Ae(t){return t.playlists.playlists}function zt(t,e){return e===void 0?void 0:t.playlists.playlists.find(s=>s.id===e)}function qp(t){return zt(t,ne)??t.playlists.playlists[0]}function Yy(t){const e=new Set,s=[];for(const i of t.playlists.playlists)for(const{ref:r}of i.entries){if(e.has(r))continue;e.add(r);const n=_l(rt(t,r));n&&s.push({ref:r,snapshot:n})}return s}const mi=1e3;function qy(t,e){const s=t.at(-1),i=s?Math.max(e.playedAt,s.playedAt+1):e.playedAt;return[...t,{ref:e.ref,playedAt:i}].slice(-mi)}async function Ky(t){return(await t.getAll("plays")).flatMap(s=>Kp(s)??[]).slice(-mi)}function Kp(t){if(typeof t!="object"||t===null)return;const{ref:e,playedAt:s}=t;if(!(typeof e!="string"||q(e)===void 0||typeof s!="number"||!Number.isFinite(s)))return{ref:e,playedAt:s}}function Wy(t,e,s){return Cn(t,"plays",e,s,i=>i.playedAt)}const Xy={plays:[]},Wp=gt({name:"recent",initialState:Xy,reducers:{playsRestored(t,e){t.plays=e.payload},playsSynced(t,e){t.plays=e.payload},listeningStarted(t,e){t.current={...e.payload,counted:!1}},playCounted(t){const{current:e}=t;!e||e.counted||(t.plays=qy(t.plays,{ref:e.ref,playedAt:e.startedAt}),e.startedAt=t.plays[t.plays.length-1].playedAt,e.counted=!0)},recentCleared(t){t.plays=[]}},extraReducers:t=>{const e=s=>{const i=s.current&&q(s.current.ref)?.kind;s.current&&i!=="station"&&i!=="video"&&(s.current=void 0)};t.addCase(lt.fulfilled,e).addCase(lt.rejected,e).addCase(qt,e)}}),{playsRestored:Xp,playsSynced:Gp,listeningStarted:Gy,playCounted:Jy,recentCleared:Jp}=Wp.actions,Zy=Wp.reducer;function ud(t){return`${t.playedAt}:${t.ref}`}const Ll=N([t=>t.recent.plays,t=>t.recent.current,dp],(t,e,s)=>{const i=e&&!e.counted?e:void 0,r=new Map;for(const a of t)ei(a.ref)&&r.set(a.ref,a.playedAt);i&&ei(i.ref)&&r.set(i.ref,i.startedAt);const n=[];for(const a of t){if(ei(a.ref)&&r.get(a.ref)!==a.playedAt)continue;const l=s(a.ref);if(!l)continue;const d=e?.counted===!0&&e.startedAt===a.playedAt&&e.ref===a.ref;n.push({key:ud(a),ref:a.ref,playedAt:a.playedAt,current:d,...l})}const o=i&&s(i.ref);return i&&o&&n.push({key:ud({ref:i.ref,playedAt:i.startedAt}),ref:i.ref,playedAt:i.startedAt,current:!0,...o}),n});function Zp(t){return t.recent.plays.length>0&&t.connection.status==="connected"&&t.library.scan.status!=="done"}function Qp(t){return t.recent.plays.length}const Je=[],ae=N([Ns,Rp,Pp],(t,e,s)=>t?{kind:"track",track:t}:e?{kind:"video",video:e}:s&&{kind:"station",station:s});function tf(t){switch(t.kind){case"track":return ct(t.track.id);case"video":return t.video.ref;case"station":return t.station.ref}}const Qy=N([Ns],t=>t&&Le(t)),t3=N([Ns],t=>t&&rp(t)),e3=N([Vs,t=>Ns(t)?.folderKey],(t,e)=>e===void 0?Je:t.nodes.get(e)?.tracks??Je),s3=N([$s,Qy,t3],(t,e,s)=>e===void 0?Je:sy(t,e,s??"")),i3=N([Tn,ae],(t,e)=>e?.kind==="video"?An(t,e.video.artist):void 0),r3=N([Kt,ae],(t,e)=>e?.kind==="video"?t.filter(s=>s.channel===e.video.channel&&s.ref!==e.video.ref):Je),n3=N([Ae,ae],(t,e)=>{if(!e)return Je;const s=tf(e);return t.filter(i=>!ft(i)&&xs(i,s))}),o3=N([Ae,Ay],(t,e)=>{if(e?.kind!=="playlist")return;const s=t.find(i=>i.id===e.playlistId);return s&&!ft(s)?s:void 0});function ef(t,e){switch(t.by){case"artist":return(e.kind==="track"?Le(e.track):void 0)===t.key;case"channel":return e.kind==="video"&&e.video.channel===t.key;case"country":return e.kind==="station"&&e.station.country===t.key}}function a3(t){const e=Le({artist:t});return e===void 0||t===void 0?void 0:{by:"artist",key:e,label:t}}function sf(t){switch(t.kind){case"track":return a3(t.track.artist);case"video":return{by:"channel",key:t.video.channel,label:t.video.channel};case"station":return}}const rf=N([ae],t=>{if(t?.kind!=="station")return t&&sf(t);const{country:e}=t.station;return e===void 0?void 0:{by:"country",key:e,label:Oi(e)}}),nf=N([ae],t=>t&&sf(t)),l3=N([Ll,rf],(t,e)=>e===void 0?Je:t.filter(s=>ef(e,s)));function of(t){return qp(t).entries}const c3=N([of,nf,dp],(t,e,s)=>e===void 0?Je:t.filter(i=>{const r=s(i.ref);return r!==void 0&&ef(e,r)})),d3={corner:"bottom",closed:!1},af=U("playerBox/close",async(t,{getState:e,dispatch:s})=>{const{status:i}=e().player;(i==="playing"||i==="loading")&&await s($p())}),lf=gt({name:"playerBox",initialState:d3,reducers:{boxCornerRestored(t,e){t.corner=e.payload},boxMoved(t,e){t.corner=e.payload}},extraReducers:t=>{t.addCase(af.pending,e=>{e.closed=!0}).addCase(Oe,(e,s)=>{s.payload==="playing"&&(e.closed=!1)}).addMatcher(bt(Ot.pending,It.pending,ye.pending,Rn.pending,xp.pending),e=>{e.closed=!1})}}),{boxCornerRestored:cf,boxMoved:Al}=lf.actions,u3=lf.reducer;function h3(t){return t.playerBox.corner}function p3(t){return!t.playerBox.closed&&ae(t)!==void 0}const df=gt({name:"saved",initialState:{restored:!1},reducers:{savedDataRestored(t){t.restored=!0}}}),{savedDataRestored:f3}=df.actions,m3=df.reducer,v3=t=>t.saved.restored,hd={open:!1,query:""},uf=gt({name:"search",initialState:hd,reducers:{searchOpened(t){t.open=!0},searchQueryChanged(t,e){t.query=e.payload},searchClosed(){return hd}}}),{searchOpened:g3,searchQueryChanged:w3,searchClosed:hf}=uf.actions,y3=uf.reducer;function pf(t){return t.search.open}function b3(t){return t.search.query}const pd={status:"off"},ff=gt({name:"sync",initialState:pd,reducers:{syncStarted:()=>({status:"syncing"}),syncStopped:()=>pd,syncSucceeded:(t,e)=>{t.status!=="off"&&(t.status="synced",t.lastSyncedAt=e.payload)},syncFailed:t=>{t.status!=="off"&&(t.status="failed")}}}),{syncStarted:_3,syncStopped:$3,syncSucceeded:x3,syncFailed:C3}=ff.actions,k3=ff.reducer,mf=Ut("sync/requested");function S3(t){return t.sync}function L3(t,e){if(t===void 0||e===void 0)return t===e;switch(t.kind){case"library":return e.kind==="library"&&t.folder.length===e.folder.length&&t.folder.every((s,i)=>s===e.folder[i]);case"youtube":return e.kind==="youtube"&&t.artist===e.artist;case"playlist":return e.kind==="playlist"&&t.playlistId===e.playlistId}}const vf=gt({name:"ui",initialState:{},reducers:{sheetOpened(t,e){t.sheet=e.payload},sheetClosed(t){t.sheet=void 0},pageTitleShown(t,e){const{owner:s,text:i,back:r,menu:n}=e.payload,o=t.pageTitle;o?.owner===s&&o.text===i&&o.back?.label===r?.label&&o.back?.path===r?.path&&L3(o.menu,n)||(t.pageTitle=e.payload)},pageTitleGone(t,e){t.pageTitle?.owner===e.payload&&(t.pageTitle=void 0)}}}),{sheetOpened:yt,sheetClosed:tt,pageTitleShown:A3,pageTitleGone:T3}=vf.actions,E3=vf.reducer;function fd(t){return t.ui.sheet}function P3(t){return t.ui.pageTitle}const m=xg({reducer:{appUpdate:ow,connection:J1,library:Ry,player:Sy,playerBox:u3,playlists:Uy,radio:my,recent:Zy,saved:m3,search:y3,sync:k3,ui:E3,videos:yy},middleware:t=>t().prepend(it.middleware)}),R3=1800*1e3;function M3(){const t=()=>{document.visibilityState==="visible"&&m.dispatch(ms())};m.dispatch(ms()),document.addEventListener("visibilitychange",t),addEventListener("focus",t),setInterval(t,R3)}const ga=128,O3=new TextDecoder("windows-1252");function er(t,e,s){const i=t.subarray(e,e+s),r=i.indexOf(0);return O3.decode(r===-1?i:i.subarray(0,r)).replace(/\s+/g," ").trim()||void 0}function I3(t){if(t.length!==ga||t[0]!==84||t[1]!==65||t[2]!==71)return;const e=er(t,3,30),s=er(t,33,30),i=er(t,63,30);if(!e&&!s&&!i)return;const r=Number(er(t,93,4)),n=t[125]===0&&t[126]!==0?t[126]:void 0;return{title:e,artist:s,album:i,year:Number.isInteger(r)&&r>0?r:void 0,trackNo:n}}const z3=4,gf=4,F3={1:[0,32,64,96,128,160,192,224,256,288,320,352,384,416,448],2:[0,32,48,56,64,80,96,112,128,160,192,224,256,320,384],3:[0,32,40,48,56,64,80,96,112,128,160,192,224,256,320]},md=[0,8,16,24,32,40,48,56,64,80,96,112,128,144,160],D3={1:[0,32,48,56,64,80,96,112,128,144,160,176,192,224,256],2:md,3:md},B3={1:[44100,48e3,32e3],2:[22050,24e3,16e3],2.5:[11025,12e3,8e3]};function N3(t,e){for(let s=Math.max(0,e);s+gf<=t.length;s++)if(V3(t,s))return s}function V3(t,e){const s=vd(t,e);if(!s)return!1;let i=e+s.frameBytes;for(let r=1;r<z3;r++){const n=vd(t,i);if(!n||n.version!==s.version||n.layer!==s.layer||n.sampleRate!==s.sampleRate)return!1;i+=n.frameBytes}return!0}function vd(t,e){if(e+gf>t.length||t[e]!==255||(t[e+1]&224)!==224)return;const s=t[e+1]>>3&3,i=t[e+1]>>1&3,r=t[e+2]>>4,n=t[e+2]>>2&3,o=t[e+2]>>1&1;if(s===1||i===0||r===0||r===15||n===3)return;const a=s===3?1:s===2?2:2.5,l=4-i,d=(a===1?F3:D3)[l][r]*1e3,h=B3[a][n];return{version:a,layer:l,sampleRate:h,frameBytes:j3(a,l,d,h,o)}}function j3(t,e,s,i,r){return e===1?(Math.floor(12*s/i)+r)*4:Math.floor((e===3&&t!==1?72:144)*s/i)+r}const U3=64*1024,H3=4*1024,Y3=2*1024*1024,gd=10,q3=10,K3=16;function wf(t){if(t.length<gd||t[0]!==73||t[1]!==68||t[2]!==51||((t[6]|t[7]|t[8]|t[9])&128)!==0)return;const e=t[6]<<21|t[7]<<14|t[8]<<7|t[9],s=(t[5]&K3)===0?0:q3;return gd+e+s}async function W3(t,e){if(e<=0)return{status:"missing"};let s=await t(0,Math.min(U3,e));const i=wf(s);if(i!==void 0){const n=Math.min(i+H3,e);if(n>Y3)return{status:"missing"};s.length<n&&(s=bf(s,await t(s.length,n)))}let r=await X3(s,i,e);if(!Q3(r)&&e>=ga){const n=I3(await t(e-ga,e));n&&(r={...r,...yf(n)})}return r&&Object.keys(r).length>0?{status:"read",tags:r}:{status:"missing"}}async function X3(t,e,s){const i=e??0,r=e===void 0?0:G3(t,e),n=r-i,o=n>0?bf(t.subarray(0,i),t.subarray(r)):t,a=await wd(o,s-n);if(a)return yd(a,J3(a.format,t.length-r,s-r));if(e===void 0)return;const l=await wd(t.subarray(0,e),e);return l?yd(l,0):void 0}function G3(t,e){return wf(t.subarray(e))!==void 0?e:N3(t,e)??e}async function wd(t,e){try{const{parseBuffer:s}=await Wh(async()=>{const{parseBuffer:i}=await import("./core-BInJcfKa.js").then(r=>r.ax);return{parseBuffer:i}},[]);return await s(t,{mimeType:"audio/mpeg",size:e},{skipCovers:!0,skipPostHeaders:!0})}catch{return}}function yd(t,e){const{common:s}=t,i=Math.floor(e);return yf({title:Js(s.title),artist:Js(s.artist)??Js(s.albumartist),album:Js(s.album),genre:Js(s.genre?.[0]),trackNo:Z3(s.track.no),year:bd(s.year)??bd(Number(s.date?.slice(0,4))),durationSec:i>0?i:void 0})}function J3(t,e,s){const{duration:i,bitrate:r,codecProfile:n}=t;if(i===void 0||!Number.isFinite(i))return 0;if(n?.startsWith("V")||!r||r<=0)return i;const o=Math.max(0,e)*8/r;return Math.abs(i-o)<=Math.max(1,o*.05)?Math.max(0,s)*8/r:i}function Js(t){return t?.replace(/[\u0000-\u001f]+/g," ").replace(/\s+/g," ").trim()||void 0}function Z3(t){return t!=null&&Number.isInteger(t)&&t>0?t:void 0}function bd(t){return t!==void 0&&Number.isInteger(t)&&t>=1e3&&t<=2999?t:void 0}function Q3(t){return t!==void 0&&(t.title!==void 0||t.artist!==void 0||t.album!==void 0)}function yf(t){return Object.fromEntries(Object.entries(t).filter(([,e])=>e!==void 0))}function bf(t,e){const s=new Uint8Array(t.length+e.length);return s.set(t),s.set(e,t.length),s}const _d=3,yr="tags",t4=1;function vs(t,e){return`${t}:${e}`}function _f(t){return`musicon-tags:${t}`}async function e4(t){const e=await Dh(_f(t),t4,{upgrade(s){s.createObjectStore(yr)}});return new i4(e)}function s4(t){return E1(_f(t))}const $d={get:async()=>new Map,put:async()=>{},retain:async()=>{},close:()=>{}};class i4{constructor(e){this._db=e}async get(e){const s=new Map;if(e.length===0)return s;const i=this._db.transaction(yr),r=await Promise.all(e.map(n=>i.store.get(n)));return await i.done,e.forEach((n,o)=>{const a=r[o];a?.parser===_d&&s.set(n,a.outcome)}),s}async put(e){if(e.length===0)return;const s=this._db.transaction(yr,"readwrite");for(const[i,r]of e){const n={parser:_d,outcome:r};s.store.put(n,i)}await s.done}async retain(e){const s=this._db.transaction(yr,"readwrite");for(let i=await s.store.openKeyCursor();i;i=await i.continue())e.has(String(i.key))||s.store.delete(i.key);await s.done}close(){this._db.close()}}class r4{constructor(e){this._waiting=[],this._known=new Set,this._running=0,this._results=[],this._generation=0,this._options=e}get size(){return this._waiting.length+this._running}enqueue(e){for(const s of e){const i=vs(s.id,s.rev);this._known.has(i)||(this._known.add(i),this._waiting.push(s))}this._pump()}prioritize(e){const s=this._waiting.findIndex(i=>i.id===e);s>0&&this._waiting.unshift(...this._waiting.splice(s,1))}reset(){this._generation++,this._waiting.length=0,this._known.clear(),this._results=[],this._running=0,clearTimeout(this._timer),this._timer=void 0}_pump(){for(;this._running<this._options.concurrency;){const e=this._waiting.shift();if(!e)return;this._running++,this._run(e,this._generation)}}async _run(e,s){let i;try{i=await this._options.read(e)}catch(r){i={status:"failed",reason:fe(r)?r.code:"unexpected"}}s===this._generation&&(this._running--,this._known.delete(vs(e.id,e.rev)),this._results.push({id:e.id,rev:e.rev,outcome:i}),this._pump(),this._scheduleFlush())}_scheduleFlush(){if(this._running===0&&this._waiting.length===0){this._flush();return}this._timer??=setTimeout(()=>this._flush(),this._options.flushMs)}_flush(){if(clearTimeout(this._timer),this._timer=void 0,this._results.length===0)return;const e=this._results;this._results=[];try{this._options.deliver(e)}catch(s){J.error("Handing over tag results failed.",{message:s instanceof Error?s.message:String(s)})}}}const n4=4,o4=250;class a4{constructor(e){this._generation=0,this._deps=e,this._queue=new r4({concurrency:n4,flushMs:o4,read:e.read,deliver:s=>{e.deliver(s),this._remember(s)}})}setAccount(e){e!==this._accountId&&(this._drop(),this._accountId=e)}async handleListed(e){if(e.length===0)return;const s=this._generation,r=await(await this._openCache()).get(e.map(a=>vs(a.id,a.rev))).catch(()=>new Map);if(s!==this._generation)return;const n=[],o=[];for(const a of e){const l=r.get(vs(a.id,a.rev));l?n.push({id:a.id,rev:a.rev,outcome:l}):o.push(a)}n.length>0&&this._deps.deliver(n),this._queue.enqueue(o)}prioritize(e){this._queue.prioritize(e)}async prune(e){try{await(await this._openCache()).retain(e)}catch(s){J.warn("Pruning the tag cache failed.",{message:sr(s)})}}stop(){this._drop()}async forget(){const e=this._accountId;if(this._drop(),this._accountId=void 0,!!e)try{await this._deps.deleteCache(e)}catch(s){J.warn("Deleting the tag cache failed.",{message:sr(s)})}}_drop(){this._generation++,this._queue.reset();const e=this._cache;this._cache=void 0,e?.then(s=>s.close())}_openCache(){const e=this._accountId;return e?(this._cache??=this._deps.openCache(e).catch(s=>(J.warn("Tags can't be kept between visits: the browser's storage isn't available.",{message:sr(s)}),$d)),this._cache):Promise.resolve($d)}async _remember(e){const s=[];for(const{id:i,rev:r,outcome:n}of e)n.status!=="failed"&&s.push([vs(i,r),n]);try{await(await this._openCache()).put(s)}catch(i){J.warn("Saving tags to the cache failed.",{message:sr(i)})}}}function sr(t){return t instanceof Error?t.message:String(t)}const xd=new Set;function l4(t,e){xd.has(t)||(xd.add(t),J.warn("Reading a file's tags failed; the files that fail the same way are not logged again.",{code:t,message:e instanceof Error?e.message:String(e)}))}async function c4(t){try{return await W3((e,s)=>Se("dropbox").readRange(t.id,e,s),t.size)}catch(e){const s=fe(e)?e.code:"unexpected";return l4(s,e),s==="auth-revoked"&&m.getState().connection.status==="connected"&&m.dispatch(qt(s)),{status:"failed",reason:s}}}function Cd(t){return t.filter(e=>e.tagStatus==="pending").map(e=>({id:e.id,rev:e.rev,size:e.size}))}function d4(){const t=it.startListening.withTypes(),e=new a4({openCache:e4,deleteCache:s4,read:c4,deliver:s=>m.dispatch(zp(s))});e.setAccount(m.getState().connection.account?.accountId),t({actionCreator:fs.fulfilled,effect:s=>e.setAccount(s.payload?.accountId)}),t({actionCreator:je.fulfilled,effect:s=>e.setAccount(s.payload.accountId)}),t({actionCreator:Ip,effect:(s,i)=>{const{entities:r}=i.getState().library.tracks,n=s.payload.flatMap(o=>r[o.id]??[]);e.handleListed(Cd(n))}}),t({actionCreator:ie.fulfilled,effect:(s,i)=>{const r=i.getState();e.prune(new Set($s(r).map(n=>vs(n.id,n.rev)))),Bp(r).failed>0&&i.dispatch(va())}}),t({actionCreator:va,effect:(s,i)=>void e.handleListed(Cd($s(i.getState())))}),t({actionCreator:Ot.pending,effect:s=>e.prioritize(s.meta.arg.trackId)}),t({actionCreator:lt.pending,effect:()=>void e.forget()}),t({actionCreator:qt,effect:()=>e.stop()})}const u4=3,h4=N([Vs,Ns],(t,e)=>{if(!e)return{};const s=t.nodes.get(e.folderKey)?.tracks??[],i=s.findIndex(r=>r.id===e.id);return i===-1?{}:{previous:s[i-1],next:s[i+1]}});function p4(t){const{currentTrackId:e,currentStationRef:s,currentVideoRef:i}=t.player;return e===void 0?s??i:ct(e)}function f4(t){const{context:e,shuffle:s}=t.player;switch(e?.kind){case void 0:return;case"list":return e.refs;case"shuffle":return s?.refs;case"playlist":return zt(t,e.playlistId)?.entries.map(i=>i.ref)}}function kd(t,e,s,i){for(let r=s;r>=0&&r<e.length;r+=i)if(rt(t,e[r]).available)return e[r]}function $f(t){const e=p4(t);if(e===void 0)return{};const s=f4(t),i=s?.indexOf(e)??-1;if(s&&i!==-1)return{previous:kd(t,s,i-1,-1),next:kd(t,s,i+1,1)};const{previous:r,next:n}=h4(t);return{previous:r&&ct(r.id),next:n&&ct(n.id)}}let ir={};function js(t){const e=$f(t);return(e.previous!==ir.previous||e.next!==ir.next)&&(ir=e),ir}async function Sd(t){const{next:e}=js(t),s=e===void 0?void 0:q(e),i=s?.kind==="track"?t.library.tracks.entities[s.id]:void 0;if(i)try{await Sn().resolvePlaybackUrl(i)}catch(r){J.warn("The next track’s link could not be fetched ahead",{reason:r instanceof Error?r.name:String(r)})}}function m4(t,e){return t.player.status==="playing"&&Ld(t)!==Ld(e)}function Ld(t){const{next:e}=$f(t),s=e===void 0?void 0:q(e),i=s?.kind==="track"?t.library.tracks.entities[s.id]?.rev:void 0;return i===void 0?e:`${e}@${i}`}const vi=U("player/next",async(t,{getState:e,dispatch:s})=>{const{next:i}=js(e());i&&await s(pi({ref:i}))}),In=U("player/previous",async(t,{getState:e,dispatch:s})=>{const i=e(),{previous:r}=js(i);if(i.player.currentStationRef){r&&await s(pi({ref:r}));return}const{position:n,status:o,currentVideoRef:a}=i.player;if(r&&n<=u4){await s(pi({ref:r}));return}if(a){const d=_t();d.seek(0),o==="ended"&&d.play();return}const l=et();l.seek(0),o==="ended"&&await l.play()}),v4="input, textarea, select, button, a, [role=button], [contenteditable], wa-input, wa-slider, wa-button";function g4(t){document.addEventListener("keydown",e=>{if(e.key!==" "||e.repeat||!t.hasTrack())return;const s=e.composedPath()[0];s instanceof Element&&s.closest(v4)||(e.preventDefault(),t.toggle())})}const w4={unavailable:"video-unavailable","embedding-blocked":"video-embedding-blocked","playback-failed":"playback-failed"};function y4(t){const e=it.startListening.withTypes(),s=()=>m.getState().player.currentVideoRef===void 0;Hw({statusChanged:r=>{s()&&m.dispatch(Oe(r))},positionChanged:r=>{s()&&m.dispatch(wr(r))},durationChanged:r=>{const{currentTrackId:n}=m.getState().player;n&&m.dispatch(fa({trackId:n,seconds:r}))},volumeChanged:(r,n)=>m.dispatch(Co({volume:r,muted:n})),failed:()=>{s()&&m.dispatch(bo())}},t,{statusChanged:r=>m.dispatch(Oe(r)),positionChanged:r=>m.dispatch(wr(r)),durationChanged:r=>m.dispatch($y(r)),failed:r=>m.dispatch(xy(w4[r]))}),m.dispatch(Co(t)),_t().setVolume(t.volume,t.muted),e({actionCreator:Co,effect:r=>_t().setVolume(r.payload.volume,r.payload.muted)}),e({actionCreator:xl,effect:(r,n)=>{n.getOriginalState().player.currentVideoRef===Mi(r.payload)&&_t().stop()}}),e({matcher:bt(Ot.pending,It.pending),effect:()=>_t().stop()});const i={play:()=>void m.dispatch(xp()),pause:()=>void m.dispatch($p()),seekTo:r=>void m.dispatch(ha(r)),previous:()=>void m.dispatch(In()),next:()=>void m.dispatch(vi())};od(i),e({matcher:bt(Oe,fa,ha.fulfilled,Pn.fulfilled),effect:()=>ww(m.getState().player)}),g4({hasTrack:()=>Mp(m.getState()),toggle:()=>void m.dispatch(Rn())}),e({actionCreator:Oe,effect:(r,n)=>{r.payload==="playing"&&(od(i),Sd(n.getState()))}}),e({predicate:(r,n,o)=>!wr.match(r)&&m4(n,o),effect:(r,n)=>void Sd(n.getState())}),e({actionCreator:Oe,effect:(r,n)=>{r.payload==="ended"&&(n.getState().player.currentStationRef?m.dispatch(bo()):m.dispatch(vi()))}}),e({matcher:bt(It.pending,Oe,ma),effect:async(r,n)=>{if(n.cancelActiveListeners(),ma.match(r))return;const o=l=>l.player.currentStationRef!==void 0&&l.player.status==="loading";if(!o(n.getState()))return;await n.condition((l,d)=>!o(d),qw)||m.dispatch(bo())}}),e({matcher:bt(lt.fulfilled,lt.rejected,qt),effect:(r,n)=>{const{currentStationRef:o,currentVideoRef:a}=n.getState().player;!o&&!a&&et().stop(),Sn().clear()}})}async function b4(t){return await t.get("settings","box-corner")==="top"?"top":"bottom"}async function xf(t,e){await t.put("settings",e,"box-corner")}function _4(t){const e=it.startListening.withTypes();m.dispatch(cf(t)),e({actionCreator:Al,effect:s=>void xt("The player box’s corner",i=>xf(i,s.payload))})}const $4=5;function x4(t){const{currentTrackId:e,currentStationRef:s,currentVideoRef:i,context:r,status:n,position:o,duration:a}=t,l=e===void 0?s??i:ct(e);if(l===void 0)return;const d=s!==void 0;return{ref:l,...r?{context:r}:{},position:d||n==="ended"?0:o,...!d&&a!==void 0?{duration:a}:{}}}function C4(t,e){return t===void 0||e===void 0?t!==e:t.ref!==e.ref||t.context!==e.context||t.duration!==e.duration||Math.abs(t.position-e.position)>=$4}async function k4(t){const e=await t.get("settings","resume-point");return L4(e)?e:void 0}async function S4(t,e){e===void 0?await t.delete("settings","resume-point"):await t.put("settings",e,"resume-point")}function L4(t){if(typeof t!="object"||t===null)return!1;const{ref:e,context:s,position:i,duration:r}=t;return typeof e=="string"&&q(e)!==void 0&&typeof i=="number"&&Number.isFinite(i)&&i>=0&&(r===void 0||typeof r=="number"&&Number.isFinite(r)&&r>0)&&(s===void 0||Cf(s))}function Cf(t){if(typeof t!="object"||t===null)return!1;const e=t;return e.kind==="playlist"?typeof e.playlistId=="string":e.kind==="shuffle"?!0:e.kind==="list"&&Array.isArray(e.refs)&&e.refs.every(s=>typeof s=="string")}function A4(t){const e=it.startListening.withTypes();let s=t&&kf(m.getState(),t)?t:void 0;s&&m.dispatch(Cy(s));const i=n=>{xt("Where playback stopped",o=>S4(o,n)),s=n};e({predicate:(n,o,a)=>o.player!==a.player,effect:(n,o)=>{const{player:a}=o.getState(),l=Ad(o.getState());(a.status!==o.getOriginalState().player.status||C4(s,l))&&i(l)}});const r=()=>i(Ad(m.getState()));addEventListener("pagehide",r),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&r()})}function kf(t,e){return!ei(e.ref)||vy(t,e.ref)}function Ad(t){const e=x4(t.player);return e&&kf(t,e)?e:void 0}function Sf(t){const e=q(t)?.kind;return e==="track"||e==="video"}function Lf(t,e,s=Math.random){const i=[...new Set(t)].filter(r=>r!==e&&Sf(r));for(let r=i.length-1;r>0;r--){const n=Math.floor(s()*(r+1));[i[r],i[n]]=[i[n],i[r]]}return e===void 0?i:[e,...i]}async function T4(t){const e=await t.get("settings","shuffle");return P4(e)?e:void 0}async function E4(t,e){e===void 0?await t.delete("settings","shuffle"):await t.put("settings",e,"shuffle")}function P4(t){if(typeof t!="object"||t===null)return!1;const{id:e,refs:s,from:i}=t;return typeof e=="string"&&Array.isArray(s)&&s.every(r=>typeof r=="string"&&Sf(r))&&(i===void 0||Cf(i)&&i.kind!=="shuffle")}function R4(t){const{currentTrackId:e,currentVideoRef:s,context:i}=t.player,r=e===void 0?s:ct(e);if(r!==void 0)switch(i?.kind){case"shuffle":return;case"list":return{ref:r,refs:i.refs,from:i};case"playlist":return{ref:r,refs:zt(t,i.playlistId)?.entries.map(n=>n.ref)??[r],from:i};case void 0:{const n=e===void 0?void 0:t.library.tracks.entities[e],o=n&&Vs(t).nodes.get(n.folderKey)?.tracks;return{ref:r,refs:o?o.map(a=>ct(a.id)):[r]}}}}function M4({ref:t,refs:e,from:s}){return{id:Is(),refs:Lf(e,t),...s?{from:s}:{}}}const O4=U("player/shufflePlay",async({refs:t,from:e},{getState:s,dispatch:i})=>{const r=Lf(t),n=r.find(o=>rt(s(),o).available);n!==void 0&&(i(Ap({id:Is(),refs:r,...e?{from:e}:{}})),await i(pi({ref:n,context:{kind:"shuffle"}})))}),Af=U("player/turnShuffleOn",async(t,{getState:e,dispatch:s})=>{const i=R4(e());i&&s(Ap(M4(i)))});function I4(t){const e=it.startListening.withTypes();t&&m.dispatch(ky(t)),e({predicate:(i,r,n)=>r.player.shuffle!==n.player.shuffle,effect:(i,r)=>{const{shuffle:n}=r.getState().player;xt("The shuffle",o=>E4(o,n))}});const s=(i,r)=>{i===void 0||i?.kind==="shuffle"||!r.getState().player.shuffle||r.dispatch(Af())};e({actionCreator:Ot.pending,effect:(i,r)=>s(i.meta.arg.context,r)}),e({actionCreator:ye.pending,effect:(i,r)=>s(i.meta.arg.context,r)})}async function z4(t){return(await t.getAll("stations")).flatMap(s=>Tf(s)??[]).sort((s,i)=>(s.addedAt??0)-(i.addedAt??0)||s.id.localeCompare(i.id))}function F4(t,e,s){return Cn(t,"stations",e,s,i=>i.id)}const de=t=>typeof t=="string"&&t!=="";function Tf(t){if(typeof t!="object"||t===null)return;const{id:e,name:s,streams:i,isHls:r,source:n,directoryId:o,country:a,tags:l,language:d,codec:h,bitrate:u,homepage:v,addedAt:p,favorite:g}=t;if(!(!de(e)||typeof s!="string"||typeof r!="boolean")&&!(!Array.isArray(i)||i.length===0||!i.every(de))&&!(n!=="directory"&&n!=="link")&&!(typeof p!="number"||!Number.isFinite(p)))return{id:e,name:s,streams:i,isHls:r,source:n,...de(o)?{directoryId:o}:{},...de(a)?{country:a}:{},tags:Array.isArray(l)?l.filter(de):[],...de(d)?{language:d}:{},...de(h)?{codec:h}:{},...typeof u=="number"&&u>0?{bitrate:u}:{},...de(v)?{homepage:v}:{},addedAt:p,...g===!0?{favorite:g}:{}}}function D4(t){const e=it.startListening.withTypes();m.dispatch(hp(t)),e({predicate:(s,i,r)=>i.radio.stations!==r.radio.stations,effect:(s,i)=>{const r=i.getOriginalState().radio.stations,n=i.getState().radio.stations;xt("Stations",o=>F4(o,r,n))}}),e({actionCreator:$l,effect:(s,i)=>{i.getOriginalState().player.currentStationRef===Ri(s.payload)&&et().stop()}}),e({predicate:(s,i,r)=>i.player.status!==r.player.status&&i.player.currentStationRef!==void 0,effect:(s,i)=>{const r=i.getState(),{player:n,radio:o}=r,a=q(n.currentStationRef??"");a?.kind==="station"&&(n.status==="playing"?i.dispatch(hy(a.id)):n.status==="error"&&!o.played.includes(a.id)&&!En(r,a.id)&&i.dispatch(fp(a.id)))}})}async function B4(t){const s=(await t.getAll("playlists")).flatMap(n=>Ef(n)??[]),i=s.find(n=>n.id===ne)??Ii(),r=s.filter(n=>n!==i).sort((n,o)=>n.createdAt-o.createdAt||n.id.localeCompare(o.id));return[i,...r]}function N4(t,e,s){return Cn(t,"playlists",e,s,i=>i.id)}function Ef(t){if(typeof t!="object"||t===null)return;const{id:e,name:s,createdAt:i,entries:r}=t;if(typeof e!="string"||e===""||typeof i!="number"||!Number.isFinite(i)||e!==ne&&(typeof s!="string"||s.trim()===""))return;const n=new Set,o=[];for(const a of Array.isArray(r)?r:[]){const l=V4(a);!l||n.has(l.ref)||(n.add(l.ref),o.push(l))}return{id:e,name:e===ne?"Favorites":s.trim(),createdAt:i,entries:o}}function V4(t){if(typeof t!="object"||t===null)return;const{ref:e,addedAt:s,snapshot:i}=t;if(typeof e!="string"||q(e)===void 0||!zi(e)||typeof s!="number"||!Number.isFinite(s))return;const r=j4(i);return r?{ref:e,addedAt:s,snapshot:r}:void 0}function j4(t){if(typeof t!="object"||t===null)return;const{kind:e,title:s,subtitle:i}=t;if(!(e!=="track"&&e!=="video"||typeof s!="string"||typeof i!="string"))return{kind:e,title:s,subtitle:i}}function U4(t){const e=it.startListening.withTypes();m.dispatch(Vp(t)),e({predicate:(s,i,r)=>i.playlists.playlists!==r.playlists.playlists,effect:(s,i)=>{const r=i.getOriginalState().playlists.playlists,n=i.getState().playlists.playlists;xt("Playlists",o=>N4(o,r,n))}}),e({matcher:bt(ie.fulfilled,zp),effect:(s,i)=>{const r=Yy(i.getState());r.some(({ref:o,snapshot:a})=>i.getState().playlists.playlists.some(l=>l.entries.some(d=>d.ref===o&&(d.snapshot.kind!==a.kind||d.snapshot.title!==a.title||d.snapshot.subtitle!==a.subtitle))))&&i.dispatch(Hp(r))}})}const H4=15,Y4=30;class q4{constructor(e){this._events=e}load(e,s,i=H4){this._stopClock(),!(s&&this._session?.itemId===e)&&this._begin(e,i*1e3)}setPlaying(e){const s=this._session;if(s){if(!e){this._stopClock();return}s.finished&&this._begin(s.itemId,s.countAfterMs),this._startClock()}}finish(e){const s=this._session;s&&(this._stopClock(),s.finished=!0,!s.counted&&e!==void 0&&e*1e3<s.countAfterMs&&this._count(s))}reset(){this._stopClock(),this._session=void 0}_begin(e,s){this._session={itemId:e,countAfterMs:s,listenedMs:0,counted:!1,finished:!1},this._events.started(e,Date.now())}_startClock(){const e=this._session;if(!e||e.playingSince!==void 0||(e.playingSince=performance.now(),e.counted))return;const s=Math.max(0,e.countAfterMs-e.listenedMs);e.timer=setTimeout(()=>this._count(e),s)}_stopClock(){const e=this._session;e&&(clearTimeout(e.timer),e.timer=void 0,e.playingSince!==void 0&&(e.listenedMs+=Math.max(0,performance.now()-e.playingSince),e.playingSince=void 0))}_count(e){e!==this._session||e.counted||(e.counted=!0,clearTimeout(e.timer),e.timer=void 0,this._events.counted())}}function K4(t){const e=it.startListening.withTypes();m.dispatch(Xp(t));const s=new q4({started:(i,r)=>m.dispatch(Gy({ref:i,startedAt:r})),counted:()=>m.dispatch(Jy())});e({actionCreator:Ot.pending,effect:i=>{const{trackId:r,startAt:n,retry:o}=i.meta.arg;s.load(ct(r),o===!0||n!==void 0)}}),e({predicate:(i,r,n)=>r.player.status!==n.player.status,effect:(i,r)=>{const{status:n,duration:o,currentStationRef:a}=r.getState().player;n==="ended"&&!a?s.finish(o):s.setPlaying(n==="playing")}}),e({actionCreator:It.pending,effect:i=>{const{ref:r,retry:n}=i.meta.arg;s.load(r,n===!0,Y4)}}),e({actionCreator:ye.pending,effect:i=>{const{ref:r,startAt:n}=i.meta.arg;s.load(r,n!==void 0)}}),e({matcher:bt(lt.fulfilled,lt.rejected,qt),effect:(i,r)=>{const{currentStationRef:n,currentVideoRef:o}=r.getState().player;!n&&!o&&s.reset()}}),e({predicate:(i,r,n)=>r.recent.plays!==n.recent.plays,effect:(i,r)=>{const n=r.getOriginalState().recent.plays,o=r.getState().recent.plays;xt("Recent plays",a=>Wy(a,n,o))}})}async function W4(t){return(await t.getAll("videos")).flatMap(s=>Pf(s)??[]).sort((s,i)=>s.addedAt-i.addedAt||s.id.localeCompare(i.id))}function X4(t,e,s){return Cn(t,"videos",e,s,i=>i.id)}function Pf(t){if(!G4(t))return;const{id:e,title:s,artist:i,channel:r,addedAt:n}=t;return{id:e,title:s,...i!==void 0?{artist:i}:{},channel:r,addedAt:n}}function G4(t){if(typeof t!="object"||t===null)return!1;const{id:e,title:s,artist:i,channel:r,addedAt:n}=t;return typeof e=="string"&&/^[A-Za-z0-9_-]{11}$/.test(e)&&typeof s=="string"&&s!==""&&(i===void 0||typeof i=="string")&&typeof r=="string"&&typeof n=="number"&&Number.isFinite(n)}function J4(t){const e=it.startListening.withTypes();m.dispatch(gp(t)),e({predicate:(s,i,r)=>i.videos.videos!==r.videos.videos,effect:(s,i)=>{const r=i.getOriginalState().videos.videos,n=i.getState().videos.videos;xt("Videos",o=>X4(o,r,n))}})}const wa="ms-accent",Nr="crimson",Rf=[{value:"crimson",label:"Crimson"},{value:"orange",label:"Orange"},{value:"green",label:"Green"},{value:"blue",label:"Blue"},{value:"violet",label:"Violet"}];function Tl(t){return Rf.find(e=>e.value===t)?.value??Nr}function Mf(){try{return Tl(localStorage.getItem(wa))}catch{return Nr}}const ya=new Set,ba=new Set;function Z4(t){Of(t);for(const e of ya)e(t)}function Of(t){try{t===Nr?localStorage.removeItem(wa):localStorage.setItem(wa,t)}catch{}t===Nr?document.documentElement.removeAttribute("data-accent"):document.documentElement.setAttribute("data-accent",t);for(const e of ba)e(t)}function Q4(t){return ya.add(t),()=>ya.delete(t)}function tb(t){return ba.add(t),()=>ba.delete(t)}const El=["playlists","stations","videos","plays","settings"],eb=(t,e)=>{const[s,i]=t.changedAt>e.changedAt?[t,e]:[e,t],r=s.value,n=new Set(r.entries.map(a=>a.ref)),o=[...r.entries,...i.value.entries.filter(a=>!n.has(a.ref))];return ft(r)&&o.sort((a,l)=>l.addedAt-a.addedAt),{value:{...r,entries:o},changedAt:s.changedAt}},rr=(t,e)=>(s,i)=>{const r=t(i);return r!==void 0&&e(r)===s?r:void 0},Td={theme:t=>t==="system"||t==="dark"||t==="light"?t:void 0,accent:t=>Tl(t)===t?t:void 0,volume:Qh,"box-corner":t=>t==="top"||t==="bottom"?t:void 0},nr={playlists:{kind:"playlists",file:"playlists.json",readValue:rr(Ef,t=>t.id),combine:eb},stations:{kind:"stations",file:"stations.json",readValue:rr(Tf,t=>t.id)},videos:{kind:"videos",file:"videos.json",readValue:rr(Pf,t=>t.id)},plays:{kind:"plays",file:"history.json",readValue:rr(Kp,Pl),trim:sb},settings:{kind:"settings",file:"settings.json",readValue:(t,e)=>Object.hasOwn(Td,t)?Td[t](e):void 0}};function sb(t){if(t.size<=mi)return t;const e=[...t].sort(([,s],[,i])=>s.value.playedAt-i.value.playedAt).slice(-mi);return new Map(e)}function Pl(t){return String(t.playedAt)}function or(t,e){return new Map(t.map(s=>[e(s),s]))}function ib(t){const e=[...t.values()],s=e.find(r=>r.id===ne)??Ii(),i=e.filter(r=>r!==s).sort((r,n)=>r.createdAt-n.createdAt||r.id.localeCompare(n.id));return[s,...i]}function rb(t){return[...t.values()].sort((e,s)=>(e.addedAt??0)-(s.addedAt??0)||e.id.localeCompare(s.id))}function nb(t){return[...t.values()].sort((e,s)=>e.addedAt-s.addedAt||e.id.localeCompare(s.id))}function ob(t){return[...t.values()].sort((e,s)=>e.playedAt-s.playedAt).slice(-mi)}function ab(t){return new Map(Object.entries(t))}function lb(t){return new Map([...t].map(([e,s])=>[e,s.value]))}function If(){return{playlists:{},stations:{},videos:{},plays:{},settings:{}}}async function cb(t){const e=new Map;for(const s of El){const i=await t.loadBase(s);i&&e.set(s,i)}return{bases:e,changes:await t.loadChangeTimes()}}function db(t,e){const s=new Map(t.bases);return{loadBase:async i=>s.get(i),async saveBase(i,r){s.set(i,r),await e.saveBase(i,r)},loadChangeTimes:()=>e.loadChangeTimes(),saveChangeTimes:i=>e.saveChangeTimes(i)}}const Ed="changed",Pd=t=>`base:${t}`;function zf(t){return{async loadBase(e){return ub(await(await t()).get("sync",Pd(e)))},async saveBase(e,s){const i={accountId:s.accountId,...s.rev!==void 0?{rev:s.rev}:{},records:Object.fromEntries(s.records)};await(await t()).put("sync",i,Pd(e))},async loadChangeTimes(){return hb(await(await t()).get("sync",Ed))},async saveChangeTimes(e){await(await t()).put("sync",e,Ed)}}}function ub(t){if(typeof t!="object"||t===null)return;const{accountId:e,rev:s,records:i}=t;if(typeof e!="string"||s!==void 0&&typeof s!="string"||typeof i!="object"||i===null)return;const r=new Map;for(const[n,o]of Object.entries(i)){const{value:a,changedAt:l}=typeof o=="object"&&o!==null?o:{};a!==void 0&&typeof l=="number"&&r.set(n,{value:a,changedAt:l})}return{accountId:e,...s!==void 0?{rev:s}:{},records:r}}function hb(t){const e=If();if(typeof t!="object"||t===null)return e;for(const s of El){const i=t[s];if(!(typeof i!="object"||i===null))for(const[r,n]of Object.entries(i))typeof n=="number"&&Number.isFinite(n)&&(e[s][r]=n)}return e}async function pb(){try{const t=await xn(),[e,s,i,r,n,o,a,l,d]=await Promise.all([B4(t),z4(t),W4(t),Ky(t),k4(t),T4(t),Zh(t),b4(t),cb(zf(async()=>t))]);return{playlists:e,stations:s,videos:i,plays:r,...n?{resumePoint:n}:{},...o?{shuffle:o}:{},volume:a,boxCorner:l,sync:d}}catch(t){return J.warn("What this device keeps could not be read; starting without it",{reason:t instanceof Error?t.name:String(t)}),{playlists:[Ii()],stations:[],videos:[],plays:[],volume:Jh,boxCorner:"bottom",sync:{bases:new Map,changes:If()}}}}class fb{constructor(e,s){this._times=e,this._save=s}note(e,s,i){let r=!1;for(const n of s)this._times[e][n]=i,r=!0;r&&this._save(this._times)}snapshot(e){return{...this._times[e]}}synced(e,s){let i=!1;for(const[r,n]of Object.entries(s))this._times[e][r]===n&&(delete this._times[e][r],i=!0);i&&this._save(this._times)}}function mb(t,e,s,i){const r=new Map;for(const n of new Set([...t.keys(),...e.keys(),...s.keys()])){const o=vb(t.get(n),e.get(n),s.get(n),i);o&&r.set(n,o)}return r}function vb(t,e,s,i){return ko(e,s)||ko(e,t)?s:ko(s,t)?e:e?s?!t&&i?i(e,s):e.changedAt>s.changedAt?e:s:e:s}function ko(t,e){return!t||!e?t===e:zn(t.value,e.value)}function So(t,e){if(t.size!==e.size)return!1;for(const[s,i]of t){const r=e.get(s);if(!r||!zn(i.value,r.value))return!1}return!0}function zn(t,e){return Rd(t)===Rd(e)}function Rd(t){return JSON.stringify(t,(e,s)=>{if(typeof s!="object"||s===null||Array.isArray(s))return s;const i={};for(const r of Object.keys(s).sort())i[r]=s[r];return i})}const _a=1;class $a extends Error{constructor(){super(...arguments),this.name="SyncFileError"}}function gb(t){const e={};for(const s of[...t.keys()].sort())e[s]=t.get(s);return JSON.stringify({format:_a,records:e})}function wb(t,e){let s;try{s=JSON.parse(t)}catch(o){throw new $a("The file isn’t JSON.",{cause:o})}const{format:i,records:r}=typeof s=="object"&&s!==null?s:{};if(i!==_a)throw new $a(`The file is in format ${String(i)}, not ${_a}.`);const n=new Map;if(typeof r!="object"||r===null)return n;for(const[o,a]of Object.entries(r)){if(typeof a!="object"||a===null)continue;const{value:l,changedAt:d}=a;if(typeof d!="number"||!Number.isFinite(d))continue;const h=e(o,l);h!==void 0&&n.set(o,{value:h,changedAt:d})}return n}const yb=2e3,bb=3,Md=15e3,_b=5*6e4;class $b{constructor(e){this._abort=new AbortController,this._queue=Promise.resolve(),this._pending=new Map,this._merged=new Map,this._left=new Set,this._deps=e}get stopped(){return this._abort.signal.aborted}start(){this._watch()}stop(){this._abort.abort();for(const e of this._pending.values())e();this._pending.clear()}changed(e){this.stopped||(this._pending.get(e)?.(),this._pending.set(e,this._deps.schedule(yb,()=>{this._pending.delete(e),this._push(e)})))}flush(){for(const[e,s]of[...this._pending])s(),this._pending.delete(e),this._push(e)}refresh(){this._enqueue(()=>this._refresh()).catch(e=>this._failed(e))}async idle(){let e;do e=this._queue,await e;while(e!==this._queue)}_push(e){this._enqueue(async()=>{if(this.stopped)return;const s=await this._base(e);await this._syncChanged(e,s?.rev,s),this._report()}).catch(s=>this._failed(s))}async _refresh(){if(this.stopped)return;const e=await this._deps.provider.listDataFolder();for(const s of El){if(this.stopped)return;try{await this._syncChanged(s,e.revisions.get(nr[s].file),await this._base(s)),this._left.delete(s)}catch(i){if(!(i instanceof $a||i instanceof Jo))throw i;J.warn(`Sync left ${nr[s].file} for now`,{reason:i.message}),this._left.add(s)}}if(!this.stopped)return this._report(),e.cursor}async _syncChanged(e,s,i){if(i&&i.rev===s){const r=this._deps.changes.snapshot(e);if(So(this._localRecords(e,r,i),i.records)){this._deps.changes.synced(e,r);return}}await this._sync(e,s)}async _sync(e,s){const i=nr[e];let r=s,n;for(let o=1;;o++){const a=await this._base(e),l=r===void 0?new Map:r===a?.rev?a.records:await this._read(e,r);if(this.stopped)return;const d=r===void 0?void 0:n??a?.records,h=this._deps.changes.snapshot(e),u=this._localRecords(e,h,a),v=[...u].filter(([y,b])=>!d?.has(y)&&l.has(y)&&!zn(b.value,l.get(y)?.value)).map(([y])=>y);let p=mb(d??new Map,u,l,i.combine);i.trim&&(p=i.trim(p)),this._merged.set(e,p),So(p,u)||this._deps.adapters[e].apply(lb(p));let g=r;if(r===void 0?p.size>0:!So(p,l))try{g=await this._deps.provider.writeDataFile(i.file,gb(p),r)}catch(y){if(!(y instanceof Jo)||o===bb)throw y;n=new Map(l);for(const b of v)n.delete(b);r=(await this._deps.provider.listDataFolder()).revisions.get(i.file);continue}await this._deps.store.saveBase(e,{accountId:this._deps.accountId,...g!==void 0?{rev:g}:{},records:p}),this._deps.changes.synced(e,h);return}}_localRecords(e,s,i){const r=this._merged.get(e)??i?.records,n=new Map;for(const[o,a]of this._deps.adapters[e].values())n.set(o,{value:a,changedAt:s[o]??r?.get(o)?.changedAt??0});return n}async _read(e,s){return wb(await this._deps.provider.readDataFile(s),nr[e].readValue)}async _base(e){const s=await this._deps.store.loadBase(e);return s?.accountId===this._deps.accountId?s:void 0}async _watch(){const e=this._abort.signal;let s=Md,i;for(;!this.stopped;)try{if(i??=await this._enqueue(()=>this._refresh()),i===void 0)return;const r=await this._deps.provider.waitForDataChange(i,e);r.changed&&(i=void 0),s=Md,r.backoffSeconds>0&&await this._deps.sleep(r.backoffSeconds*1e3,e)}catch(r){if(this._failed(r),this.stopped)return;i=void 0,await this._deps.sleep(s,e),s=Math.min(s*2,_b)}}_enqueue(e){const s=this._queue.then(e);return this._queue=s.catch(()=>{}),s}_report(){this.stopped||(this._left.size>0?this._deps.failed():this._deps.synced())}_failed(e){if(!this.stopped){if(fe(e,"auth-revoked")||fe(e,"missing-scope")){this.stop(),this._deps.lost(e.code);return}J.warn("Sync with Dropbox failed; it tries again later",{reason:e instanceof Error?e.message:String(e)}),this._deps.failed()}}}function xb(t,e){const s=it.startListening.withTypes(),i=zf(xn),r=db(t,i),n=new fb(t.changes,u=>void xt("What changed since the last sync",()=>i.saveChangeTimes(u)));let o;const a=(u,v)=>{n.note(u,v,Date.now()),o?.changed(u)};ar("playlists",u=>u.playlists.playlists,u=>u.id,bt(Vp,jp,Hp),a),ar("stations",u=>u.radio.stations,u=>u.id,bt(hp,pp),a),ar("videos",u=>u.videos.videos,u=>u.id,bt(gp,wp),a),ar("plays",u=>u.recent.plays,Pl,bt(Xp,Gp),a),Mm(()=>a("settings",["theme"])),Q4(()=>a("settings",["accent"]));const l={chosen:e};s({actionCreator:Cp.pending,effect:u=>{l.chosen={volume:u.meta.arg,muted:!1},a("settings",["volume"])}}),s({actionCreator:kp.pending,effect:(u,v)=>{l.chosen={volume:l.chosen.volume,muted:!v.getState().player.muted},a("settings",["volume"])}}),s({actionCreator:Al,effect:()=>a("settings",["box-corner"])});const d=()=>{const{connection:u,saved:v}=m.getState();o||u.status!=="connected"||!u.account||!v.restored||(o=new $b({provider:Se("dropbox"),store:r,changes:n,adapters:Cb(l),accountId:u.account.accountId,lost:p=>m.dispatch(qt(p)),synced:()=>m.dispatch(x3(Date.now())),failed:()=>m.dispatch(C3()),schedule:(p,g)=>{const y=setTimeout(g,p);return()=>clearTimeout(y)},sleep:(p,g)=>new Promise(y=>{const b=setTimeout(y,p);g.addEventListener("abort",()=>{clearTimeout(b),y()},{once:!0})})}),m.dispatch(_3()),o.start())},h=()=>{o&&(o.stop(),o=void 0,m.dispatch($3()))};s({predicate:(u,v,p)=>v.connection.status!==p.connection.status||v.saved.restored!==p.saved.restored,effect:(u,v)=>{v.getState().connection.status==="connected"?d():h()}}),d(),s({actionCreator:mf,effect:()=>o?.refresh()}),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"?o?.refresh():o?.flush()})}function ar(t,e,s,i,r){it.startListening.withTypes()({predicate:(n,o,a)=>e(o)!==e(a)&&!i(n),effect:(n,o)=>{const a=new Map(e(o.getOriginalState()).map(u=>[s(u),u])),l=e(o.getState()),d=new Set(l.filter(u=>a.get(s(u))!==u).map(s)),h=new Set(l.map(s));for(const u of a.keys())h.has(u)||d.add(u);r(t,d)}})}function Cb(t){return{playlists:{values:()=>or(m.getState().playlists.playlists,e=>e.id),apply:e=>m.dispatch(jp(ib(e)))},stations:{values:()=>or(m.getState().radio.stations,e=>e.id),apply:e=>m.dispatch(pp(rb(e)))},videos:{values:()=>or(m.getState().videos.videos,e=>e.id),apply:e=>m.dispatch(wp(nb(e)))},plays:{values:()=>or(m.getState().recent.plays,Pl),apply:e=>m.dispatch(Gp(ob(e)))},settings:{values:()=>ab(Ff(t)),apply:e=>kb(e,t)}}}function Ff(t){return{theme:wu(),accent:Mf(),volume:t.chosen,"box-corner":m.getState().playerBox.corner}}function kb(t,e){const s=Ff(e),i=t.get("theme");i!==void 0&&i!==s.theme&&Om(i);const r=t.get("accent");r!==void 0&&r!==s.accent&&Of(r);const n=t.get("volume");n!==void 0&&!zn(n,s.volume)&&(e.chosen=n,et().setVolume(n.volume),et().setMuted(n.muted),xt("The volume",a=>vl(a,n)));const o=t.get("box-corner");o!==void 0&&o!==s["box-corner"]&&(m.dispatch(cf(o)),xt("The player box’s corner",a=>xf(a,o)))}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function A(t,e,s){return t?e(t):s?.(t)}class M extends ds{createRenderRoot(){return this}}class ${constructor(e,s){this._host=e,this._selector=s,this.value=s(m.getState()),e.addController(this)}hostConnected(){this.value=this._selector(m.getState()),this._unsubscribe=m.subscribe(()=>{const e=this._selector(m.getState());e!==this.value&&(this.value=e,this._host.requestUpdate())})}hostDisconnected(){this._unsubscribe?.(),this._unsubscribe=void 0}}class Cs{constructor(e,s){this._handleChange=i=>{this.matches=i.matches,this._host.requestUpdate()},this._host=e,this._list=matchMedia(s),this.matches=this._list.matches,e.addController(this)}hostConnected(){this.matches=this._list.matches,this._list.addEventListener("change",this._handleChange)}hostDisconnected(){this._list.removeEventListener("change",this._handleChange)}}const Fi="(max-width: 719px)",Sb="(orientation: landscape) and (max-height: 500px)";let Od=0,Vr,Id=!1;function Lb(t){if(!Vr||t.target!==document.documentElement)return;const{clientX:e,clientY:s}=t;Vr.skipTransition(),t.stopPropagation();const i=document.elementFromPoint(e,s);i instanceof HTMLElement&&i!==document.documentElement&&i.click()}async function Ab(t,e){if(typeof document.startViewTransition!="function"){await e();return}Id||(document.addEventListener("click",Lb,!0),Id=!0);const s=document.documentElement,i=++Od;s.dataset.nav=t;const r=document.startViewTransition(e);Vr=r;try{await r.finished}finally{i===Od&&(delete s.dataset.nav,Vr=void 0)}}const Tb=3;async function Eb(t){for(let e=0;e<Tb;e++){const s=[...t.querySelectorAll("*")].map(i=>i.updateComplete);await Promise.all(s)}}function Ze(t,e=[]){return c`
        <div class="ms-empty-state rl-column rl-align-center rl-justify-center rl-gap-s rl-text-center rl-height-fill">
            <p>${t}</p>
            ${e.length>0?c`
                    <div class="rl-row rl-justify-center rl-gap-l">
                        ${e.map(s=>c`<button class="ms-text-link ms-link-btn" @click=${s.run}>${s.label}</button>`)}
                    </div>
                `:x}
        </div>
    `}var Pb=Object.defineProperty,Rb=Object.getOwnPropertyDescriptor,Fn=(t,e,s,i)=>{for(var r=i>1?void 0:i?Rb(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&Pb(e,s,r),r};let Mb=0,gi=class extends M{constructor(){super(...arguments),this.heading="",this._owner=`page-title-${Mb+=1}`}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this._show()}disconnectedCallback(){super.disconnectedCallback(),m.dispatch(T3(this._owner))}updated(){this._show()}_show(){m.dispatch(A3({owner:this._owner,text:this.heading,back:this.back,menu:this.menu}))}render(){return x}};Fn([f({attribute:!1})],gi.prototype,"heading",2);Fn([f({attribute:!1})],gi.prototype,"back",2);Fn([f({attribute:!1})],gi.prototype,"menu",2);gi=Fn([E("ms-page-title")],gi);function Ob(t){return t!==void 0&&t!==x}function Rt({title:t,keepTitle:e=!1,back:s,menu:i,actions:r}){const n=e||Ob(r);return c`
        ${e?x:c`<ms-page-title .heading=${t} .back=${s} .menu=${i}></ms-page-title>`}
        ${A(n,()=>c`
            <header class="ms-page-header rl-column rl-padding-x-l rl-padding-y-s">
                <div class="ms-page-bar rl-row rl-nowrap rl-gap-s">
                    ${e?c`<h1 class="ms-page-title rl-text-xl rl-font-bold rl-text-truncate rl-width-fill">${t}</h1>`:c`<span class="rl-width-fill"></span>`}
                    ${r??x}
                </div>
            </header>
        `)}
    `}function zd(){m.getState().search.open||(Ov(),m.dispatch(g3()))}function jr(){m.getState().search.open&&(Os()?history.back():m.dispatch(hf()))}function Ib(){m.getState().search.open&&!Os()&&m.dispatch(hf())}const wi=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>`,Df=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="8 8 224 224" aria-hidden="true"><path d="M166 17.88A112 112 0 1 1 136 9.15V84.62A46 42 0 1 0 166 124Z"></path></svg>`,ks=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"></path></svg>`,zb=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"></path></svg>`,Rl=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M11.75 18V6l-8.5 6 8.5 6zm.5-6l8.5 6V6l-8.5 6z"></path></svg>`,Ml=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.25 18l8.5-6L3.25 6v12zm9-12v12l8.5-6L12.25 6z"></path></svg>`,Bf=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"></path></svg>`,Fb=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"></path></svg>`,Db=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"></path></svg>`,Di=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>`,Ol=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2"></circle><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"></path></svg>`,Nf=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4"></rect><polygon points="10 9 15 12 10 15 10 9"></polygon></svg>`,Vf=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`,Bb=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polygon points="10 8 16 12 10 16 10 8"></polygon></svg>`,Nb=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>`,jf=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg>`,Uf=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>`,Bi=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>`,Dn=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>`,re=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,be=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>`,Vb=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>`,jb=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>`,Ub=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`,yi=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`,Hb=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>`,Hf=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,Ni=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,Yb=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>`,Fd=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true"><path d="M208,40H48A24,24,0,0,0,24,64V176a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V64A24,24,0,0,0,208,40Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V64a8,8,0,0,1,8-8H208a8,8,0,0,1,8,8Zm-48,48a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,224Z"></path></svg>`,Dd=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm8,16.37a86.4,86.4,0,0,1,16,3V212.67a86.4,86.4,0,0,1-16,3Zm32,9.26a87.81,87.81,0,0,1,16,10.54V195.83a87.81,87.81,0,0,1-16,10.54ZM40,128a88.11,88.11,0,0,1,80-87.63V215.63A88.11,88.11,0,0,1,40,128Zm160,50.54V77.46a87.82,87.82,0,0,1,0,101.08Z"></path></svg>`,qb="https://www.youtube.com/";function Kb(t){return[{title:"Library",entries:[t?{label:"Connected to Dropbox",icon:"folder",action:{kind:"none"},disabled:!0}:{label:"Connect Dropbox",icon:"folder",action:{kind:"form",form:"dropbox"}}]},{title:"Radio",entries:[{label:"Add URL…",icon:"link",action:{kind:"form",form:"station"}},{label:"Search…",icon:"search",action:{kind:"directory"}}]},{title:"YouTube",entries:[{label:"Add URL…",icon:"link",action:{kind:"form",form:"video"}},{label:"Search on YouTube",icon:"search",action:{kind:"site",href:qb}}]},{title:"Playlists",entries:[{label:"Create playlist",icon:"plus",action:{kind:"form",form:"playlist"}}]}]}const Et=8,lr=4;function Wb(t,e,s,i){const r={top:Et,left:Et,bottom:t.height-Et,right:t.width-Et},n=xa(i?e.left+Et:e.right+Et,r.left,r.right-s.width);if(i){const a=Math.min(r.bottom,e.top-Et),l=Math.max(0,Math.min(s.height,a-r.top));return{top:a-l,left:n,maxHeight:l}}const o=Math.max(0,Math.min(s.height,r.bottom-r.top));return{top:xa(e.top,r.top,r.bottom-o),left:n,maxHeight:o}}function Xb(t,e,s){const i={top:Et,left:Et,bottom:t.height-Et,right:t.width-Et},r=e.left+s.width<=i.right?e.left:e.right-s.width,n=xa(r,i.left,i.right-s.width),o=i.bottom-(e.bottom+lr),a=e.top-lr-i.top;if(s.height<=o||o>=a){const d=Math.max(i.top,e.bottom+lr);return{top:d,left:n,maxHeight:Math.max(0,Math.min(s.height,i.bottom-d))}}const l=Math.max(0,Math.min(s.height,a));return{top:e.top-lr-l,left:n,maxHeight:l}}function xa(t,e,s){return Math.max(e,Math.min(t,s))}function Us(t){m.dispatch(yt({kind:"add",form:t}))}function Yf(){Mv(ai(),Be({view:"find"}))}var Gb=Object.defineProperty,Jb=Object.getOwnPropertyDescriptor,is=(t,e,s,i)=>{for(var r=i>1?void 0:i?Jb(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&Gb(e,s,r),r};const Zb={folder:Di,link:jb,search:yi,plus:Dn},Ca="ms-add-menu";let _e=class extends M{constructor(){super(...arguments),this.compact=!1,this._open=!1,this._connection=new $(this,Bt),this._place=()=>{const t=this._button,e=this._menu;if(!t||!e)return;const{top:s,left:i,bottom:r,right:n}=t.getBoundingClientRect(),o={width:window.innerWidth,height:window.innerHeight};this._placement=Wb(o,{top:s,left:i,right:n},{width:e.offsetWidth,height:e.scrollHeight},this.compact)}}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("resize",this._place)}async _handleToggle(t){if(this._open=t.newState==="open",!this._open){window.removeEventListener("resize",this._place),this._placement=void 0;return}window.addEventListener("resize",this._place),this._place(),await this.updateComplete,this._items[0]?.focus()}_handleKeydown(t){const e=[...this._items],s=e.indexOf(document.activeElement),i=t.key==="ArrowDown"?s+1:t.key==="ArrowUp"?s-1:t.key==="Home"?0:t.key==="End"?e.length-1:void 0;i===void 0||e.length===0||(t.preventDefault(),e[(i+e.length)%e.length].focus())}_handleEntry(t){const e=t.currentTarget.entry;switch(this._menu?.hidePopover(),e?.action.kind){case"form":Us(e.action.form);break;case"directory":Yf();break}}render(){const t=this._placement;return c`
            <button
                class=${T({"ms-tab":!0,"ms-add-button":!0,"rl-column":!0,"rl-align-center":!0,"rl-gap-xs":!0,"rl-width-fill":this.compact,"ms-tab--open":this._open})}
                popovertarget=${Ca}
                aria-haspopup="menu"
            >
                <span class="ms-tab-icon rl-padding-x-l rl-padding-y-xs rl-radius-2xl">${Dn}</span>
                <span class="ms-tab-label rl-text-s">Add</span>
            </button>
            <div
                id=${Ca}
                class="ms-add-menu"
                popover
                role="menu"
                aria-label="Add"
                style=${K(t?{top:`${t.top}px`,left:`${t.left}px`,maxHeight:`${t.maxHeight}px`}:{visibility:"hidden"})}
                @toggle=${this._handleToggle}
                @keydown=${this._handleKeydown}
            >
                ${Kb(this._connection.value==="connected").map((e,s)=>c`
                    ${s>0?c`<div class="ms-add-menu-rule" role="separator"></div>`:x}
                    <div class="rl-column" role="group" aria-labelledby="ms-add-menu-${s}">
                        <div id="ms-add-menu-${s}" class="ms-add-menu-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted">${e.title}</div>
                        ${e.entries.map(i=>this._renderEntry(i))}
                    </div>
                `)}
            </div>
        `}_renderEntry(t){const e=c`<span class="ms-menu-icon">${Zb[t.icon]}</span>`;return t.action.kind==="site"?c`
                <a
                    class="ms-menu-item ms-add-menu-item rl-row rl-nowrap rl-gap-m"
                    role="menuitem"
                    href=${t.action.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    .entry=${t}
                    @click=${this._handleEntry}
                >
                    ${e}<span class="rl-width-fill">${t.label}</span>
                    <span class="ms-menu-icon" role="img" aria-label="Opens in a new tab">${Vf}</span>
                </a>
            `:c`
            <button
                class="ms-menu-item ms-add-menu-item rl-row rl-nowrap rl-gap-m"
                role="menuitem"
                ?disabled=${t.disabled===!0}
                .entry=${t}
                @click=${this._handleEntry}
            >
                ${e}<span class="rl-width-fill">${t.label}</span>
                ${t.disabled?c`<span class="ms-menu-icon">${Ub}</span>`:x}
            </button>
        `}};is([f({type:Boolean})],_e.prototype,"compact",2);is([D()],_e.prototype,"_open",2);is([D()],_e.prototype,"_placement",2);is([z(".ms-add-button")],_e.prototype,"_button",2);is([z(`#${Ca}`)],_e.prototype,"_menu",2);is([Tu(".ms-add-menu-item:not([disabled])")],_e.prototype,"_items",2);_e=is([E("ms-add-menu")],_e);var Qb=Object.defineProperty,t_=Object.getOwnPropertyDescriptor,Bn=(t,e,s,i)=>{for(var r=i>1?void 0:i?t_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&Qb(e,s,r),r};const Bd=[{page:"library",label:"Library",icon:Di},{page:"radio",label:"Radio",icon:Ol},{page:"youtube",label:"YouTube",icon:Nf},{page:"playlists",label:"Playlists",icon:Bi},{page:"player",label:"Player",icon:Bb}],e_={"ms-tab":!0,"rl-column":!0,"rl-align-center":!0,"rl-gap-xs":!0};let bi=class extends M{constructor(){super(...arguments),this.libraryHref=Ne("library"),this.compact=!1,this._playback=new $(this,Bs)}_handleClick(t){if(t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0)return;const e=t.target.closest('a[href^="#"]');e&&(t.preventDefault(),Ti(xv(e.getAttribute("href")??jt(Ne("library")))))}render(){return this.compact?c`
                <nav class="ms-tabbar rl-row rl-nowrap" aria-label="Main" @click=${this._handleClick}>
                    <ms-add-menu compact></ms-add-menu>
                    ${Bd.map(t=>this._renderTab(t))}
                </nav>
            `:c`
                <nav class="ms-rail rl-column rl-align-center rl-gap-m rl-padding-y-m" aria-label="Main" @click=${this._handleClick}>
                    <a class="ms-rail-mark" href=${jt(this.libraryHref)} aria-label=${gs}>${Df}</a>
                    <ms-add-menu></ms-add-menu>
                    <div class="ms-rail-rule" role="separator"></div>
                    ${Bd.map(t=>this._renderTab(t))}
                </nav>
            `}_renderTab(t){const e=t.page===this.active,s=t.page==="player"&&this._playback.value==="playing";return c`
            <a
                class=${T({...e_,"rl-width-fill":this.compact,"ms-tab--selected":e})}
                href=${jt(Ne(t.page,this.libraryHref))}
                aria-current=${Y(e?"page":void 0)}
            >
                <span class="ms-tab-icon rl-padding-x-l rl-padding-y-xs rl-radius-2xl">
                    ${t.icon}
                    ${A(s,()=>c`<span class="ms-tab-live" role="img" aria-label="Playing"></span>`)}
                </span>
                <span class="ms-tab-label rl-text-s">${t.label}</span>
            </a>
        `}};Bn([f({attribute:!1})],bi.prototype,"active",2);Bn([f({attribute:"library-href"})],bi.prototype,"libraryHref",2);Bn([f({type:Boolean})],bi.prototype,"compact",2);bi=Bn([E("ms-tab-bar")],bi);var s_=Object.getOwnPropertyDescriptor,i_=(t,e,s,i)=>{for(var r=i>1?void 0:i?s_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=o(r)||r);return r};let Nd=class extends M{constructor(){super(...arguments),this._started=!1}connectedCallback(){super.connectedCallback(),!this._started&&(this._started=!0,this._complete())}async _complete(){const t=new URL(eh,window.location.origin);t.search=ih().toString(),await m.dispatch(je(t.href)),H(We([]),{replace:!0})}render(){return c`
            <div class="rl-column rl-align-center rl-gap-m rl-padding-y-2xl" role="status">
                <wa-spinner class="ms-page-spinner"></wa-spinner>
                <span class="ms-text-muted">Finishing the Dropbox connection…</span>
            </div>
        `}};Nd=i_([E("ms-auth-callback")],Nd);var r_=Object.getOwnPropertyDescriptor,n_=(t,e,s,i)=>{for(var r=i>1?void 0:i?r_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=o(r)||r);return r};const o_={"not-configured":"The Dropbox app key is missing from this build.","access-denied":"Dropbox access wasn’t granted. Connect again whenever you’re ready.","state-mismatch":"That Dropbox sign-in didn’t start in this tab, or it was already used. Connect again.","missing-code":"Dropbox sent the browser back without a sign-in code. Connect again.","token-exchange-failed":"Dropbox didn’t accept the sign-in. Connect again.","auth-revoked":`${gs} no longer has access to your Dropbox. Connect again.`,"missing-scope":"The Dropbox app is missing a permission. Enable files.metadata.read, files.content.read and files.content.write in the App Console, then connect again.","rate-limited":"Dropbox is busy right now. Try again in a minute.",network:"Couldn’t reach Dropbox. Check your connection and try again.",unexpected:"Something went wrong talking to Dropbox. Try again."};function qf(t){return o_[t]}let Vd=class extends M{constructor(){super(...arguments),this._status=new $(this,Bt),this._error=new $(this,Uh)}_handleConnect(){m.dispatch(Dr())}render(){const t=this._status.value==="error"?this._error.value:void 0;return c`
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
                        ${qf(e)}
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
        `}};Vd=n_([E("ms-connect-actions")],Vd);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const jd=(t,e,s)=>{const i=new Map;for(let r=e;r<=s;r++)i.set(t[r],r);return i},Ct=Li(class extends Ai{constructor(t){if(super(t),t.type!==Jt.CHILD)throw Error("repeat() can only be used in text expressions")}dt(t,e,s){let i;s===void 0?s=e:e!==void 0&&(i=e);const r=[],n=[];let o=0;for(const a of t)r[o]=i?i(a,o):o,n[o]=s(a,o),o++;return{values:n,keys:r}}render(t,e,s){return this.dt(t,e,s).values}update(t,[e,s,i]){const r=s0(t),{values:n,keys:o}=this.dt(e,s,i);if(!Array.isArray(r))return this.ut=o,n;const a=this.ut??=[],l=[];let d,h,u=0,v=r.length-1,p=0,g=n.length-1;for(;u<=v&&p<=g;)if(r[u]===null)u++;else if(r[v]===null)v--;else if(a[u]===o[p])l[p]=Re(r[u],n[p]),u++,p++;else if(a[v]===o[g])l[g]=Re(r[v],n[g]),v--,g--;else if(a[u]===o[g])l[g]=Re(r[u],n[g]),Xs(t,l[g+1],r[u]),u++,g--;else if(a[v]===o[p])l[p]=Re(r[v],n[p]),Xs(t,r[u],r[v]),v--,p++;else if(d===void 0&&(d=jd(o,p,g),h=jd(a,u,v)),d.has(a[u]))if(d.has(a[v])){const y=h.get(o[p]),b=y!==void 0?r[y]:null;if(b===null){const _=Xs(t,r[u]);Re(_,n[p]),l[p]=_}else l[p]=Re(b,n[p]),Xs(t,r[u],b),r[y]=null;p++}else Xn(r[v]),v--;else Xn(r[u]),u++;for(;p<=g;){const y=Xs(t,l[g+1]);Re(y,n[p]),l[p++]=y}for(;u<=v;){const y=r[u++];y!==null&&Xn(y)}return this.ut=o,Xa(t,l),ut}}),Ud=8,a_=1e3;function l_({count:t,rowHeight:e,scrollTop:s,viewportHeight:i}){const r=i||a_,n=Math.min(s,Math.max(0,t*e-r));return{first:Math.max(0,Math.floor(n/e)-Ud),end:Math.min(t,Math.ceil((n+r)/e)+Ud)}}class Il{constructor(e,s){this.scrollTop=0,this.height=0,this._host=e,this._shape=s,e.addController(this)}hostDisconnected(){this._observer?.disconnect(),this._observer=void 0}get range(){return this._rangeAt(this.scrollTop)}attach(e){this._observer&&this._scroller===e||(this._observer?.disconnect(),this._scroller=e,this._observer=new ResizeObserver(()=>this._measure()),this._observer.observe(e),this.height=e.clientHeight)}handleScroll(){const e=this.range;this.scrollTop=this._scroller?.scrollTop??0;const s=this.range;(e.first!==s.first||e.end!==s.end)&&this._host.requestUpdate()}_rangeAt(e){return l_({...this._shape(),scrollTop:e,viewportHeight:this.height})}_measure(){const e=this._scroller?.clientHeight??0;e!==this.height&&(this.height=e,this._host.requestUpdate())}}function Ue(t){if(t===void 0||!Number.isFinite(t)||t<0)return"–";const e=Math.floor(t),s=Math.floor(e/3600),i=Math.floor(e%3600/60),r=String(e%60).padStart(2,"0");return s>0?`${s}:${String(i).padStart(2,"0")}:${r}`:`${i}:${r}`}const c_="ms.library.scroll",d_=200;class Kf{constructor(e,s=c_){this._storage=e,this._storageKey=s}get(e){return this._load().get(e)}set(e,s){const i=this._load();i.delete(e);const r=Math.round(s*100)/100;for(r>0&&i.set(e,r);i.size>d_;)i.delete(i.keys().next().value);this._save(i)}_load(){if(this._positions)return this._positions;this._positions=new Map;try{const e=JSON.parse(this._storage.getItem(this._storageKey)??"{}");if(e&&typeof e=="object")for(const[s,i]of Object.entries(e))typeof i=="number"&&Number.isFinite(i)&&i>0&&this._positions.set(s,i)}catch(e){if(!(e instanceof SyntaxError)&&!(e instanceof DOMException))throw e;J.warn("Couldn’t read the remembered scroll positions",{error:e})}return this._positions}_save(e){try{this._storage.setItem(this._storageKey,JSON.stringify(Object.fromEntries(e)))}catch(s){if(!(s instanceof DOMException))throw s;J.warn("Couldn’t save the remembered scroll positions",{error:s})}}}function zl(t,e={}){const{currentTrackId:s,status:i}=m.getState().player;t===s&&i!=="error"||m.dispatch(Ot({trackId:t,context:e.context??null,from:e.from})),e.stay||H("/player")}function u_(t){const e=t.pathname.toLowerCase();return e.endsWith(".pls")||e.endsWith(".m3u")}function h_(t){return t.includes("#EXT-X-")}function p_(t,e){for(const s of t.split(/\r?\n/)){const i=s.trim();if(!i||i.startsWith("#")||i.startsWith("["))continue;const r=/^File\d+\s*=\s*(.+)$/i.exec(i);if(!r&&/^[A-Za-z]+\d*\s*=/.test(i))continue;const n=f_(r?r[1]:i,e);if(n)return n}}function f_(t,e){let s;try{s=new URL(t.trim(),e)}catch(i){if(i instanceof TypeError)return;throw i}return s.protocol==="http:"||s.protocol==="https:"?s:void 0}async function Wf(t,e){const s=ui(t);if(!s)return{ok:!1,reason:"invalid-url"};let i=s,r=ua(s);if(u_(s)){let n;try{n=await e.fetchText(s.href)}catch{return{ok:!1,reason:"playlist-unreadable"}}if(h_(n))r=!0;else{const o=p_(n,s);if(!o)return{ok:!1,reason:"playlist-empty"};i=o,r=ua(o)}}if(e.secureContext&&i.protocol==="http:"){const n=new URL(i.href);return n.protocol="https:",await e.probe(n.href,r)?{ok:!0,streamUrl:n.href,isHls:r}:{ok:!1,reason:"insecure"}}return await e.probe(i.href,r)?{ok:!0,streamUrl:i.href,isHls:r}:{ok:!1,reason:"unplayable",stream:{streamUrl:i.href,isHls:r}}}const Xf=12e3,m_="application/vnd.apple.mpegurl";class v_ extends Error{constructor(e){super(`Fetching the playlist file failed with HTTP ${e}.`),this.status=e,this.name="PlaylistFetchError"}}function Gf(){return{fetchText:g_,probe:w_,secureContext:location.protocol==="https:"}}async function g_(t){const e=await fetch(t);if(!e.ok)throw new v_(e.status);return e.text()}async function w_(t,e){if(e&&new Audio().canPlayType(m_)==="")return y_(t);const s=new Audio;s.muted=!0,s.preload="metadata";try{return await new Promise(i=>{const r=setTimeout(()=>i(!1),Xf),n=o=>()=>{clearTimeout(r),i(o)};s.addEventListener("loadedmetadata",n(!0),{once:!0}),s.addEventListener("error",n(!1),{once:!0}),s.src=t})}finally{s.removeAttribute("src"),s.load()}}async function y_(t){try{return(await fetch(t,{signal:AbortSignal.timeout(Xf)})).ok}catch{return!1}}const Lo=new Map,Jf=U("radio/keepStation",async(t,{getState:e,dispatch:s})=>{const i=q(t);if(i?.kind!=="station")return!1;const{id:r}=i;if(En(e(),r))return!0;const n=e().radio.found[r];if(!n)return!1;if(e().radio.played.includes(r))return s(cd({...n,addedAt:Date.now()})),!0;const o=Lo.get(r);if(o)return o;const a=(async()=>{s(py(r));try{const l=await Wf(n.streams[0],Gf());return l.ok?(s(cd({...n,streams:[l.streamUrl,...n.streams.slice(1)],isHls:l.isHls,addedAt:Date.now()})),!0):(s(fp(r)),!1)}finally{s(fy(r)),Lo.delete(r)}})();return Lo.set(r,a),a}),Zf=U("favorites/toggle",async(t,{getState:e,dispatch:s})=>{const i=q(t);if(i?.kind!=="station"){s(Yp({playlistId:ne,ref:t}));return}const r=En(e(),i.id)?.favorite!==!0;r&&!await s(Jf(t)).unwrap()||s(uy({id:i.id,favorite:r}))}),Qf=N([qp,lp],(t,e)=>new Set([...t.entries.map(s=>s.ref),...e]));var b_=Object.defineProperty,__=Object.getOwnPropertyDescriptor,Vi=(t,e,s,i)=>{for(var r=i>1?void 0:i?__(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&b_(e,s,r),r};let Ss=class extends M{constructor(){super(...arguments),this.ref="",this.label="",this.show="both",this._favorites=new $(this,Qf)}_handleHeart(){m.dispatch(Zf(this.ref))}_handleMenu(t){m.dispatch(yt({kind:"item-menu",ref:this.ref,playlistId:this.playlistId,anchor:th(t)}))}render(){const t=this._favorites.value.has(this.ref);return c`
            <span class="ms-item-actions rl-row rl-nowrap rl-gap-xs">
                ${A(this.show!=="more",()=>c`
                    <button
                        class=${T({"ms-icon-btn":!0,"ms-row-heart":!0,"ms-row-heart--on":t})}
                        aria-pressed=${t?"true":"false"}
                        aria-label=${t?`Remove ${this.label} from favorites`:`Add ${this.label} to favorites`}
                        @click=${this._handleHeart}
                    >${t?Ni:Hf}</button>
                `)}
                ${A(this.show!=="heart",()=>c`
                    <button
                        class="ms-icon-btn ms-row-more"
                        aria-label="More actions for ${this.label}"
                        aria-haspopup="menu"
                        @click=${this._handleMenu}
                        @ms-row-menu=${this._handleMenu}
                    >${jf}</button>
                `)}
            </span>
        `}};Vi([f()],Ss.prototype,"ref",2);Vi([f({attribute:"playlist-id"})],Ss.prototype,"playlistId",2);Vi([f()],Ss.prototype,"label",2);Vi([f()],Ss.prototype,"show",2);Ss=Vi([E("ms-item-actions")],Ss);var $_=Object.defineProperty,x_=Object.getOwnPropertyDescriptor,Fl=(t,e,s,i)=>{for(var r=i>1?void 0:i?x_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&$_(e,s,r),r};let Ur=class extends M{constructor(){super(...arguments),this.label=""}_handleMenu(t){this.list&&m.dispatch(yt({kind:"list-menu",list:this.list,anchor:th(t)}))}render(){return this.list?c`
            <span class="ms-item-actions rl-row rl-nowrap">
                <button
                    class="ms-icon-btn ms-row-more"
                    aria-label="More actions for ${this.label}"
                    aria-haspopup="menu"
                    @click=${this._handleMenu}
                    @ms-row-menu=${this._handleMenu}
                >${jf}</button>
            </span>
        `:x}};Fl([f({attribute:!1})],Ur.prototype,"list",2);Fl([f()],Ur.prototype,"label",2);Ur=Fl([E("ms-list-actions")],Ur);var C_=Object.defineProperty,k_=Object.getOwnPropertyDescriptor,Lt=(t,e,s,i)=>{for(var r=i>1?void 0:i?k_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&C_(e,s,r),r};const Ao={"ms-row":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-l":!0},Hd=new Kf(sessionStorage),To={regular:44,compact:56};function S_(t){switch(t.kind){case"folder":return`folder:${t.folder.key}`;case"track":return`track:${t.track.id}`;case"heading":return`heading:${t.key}`}}function L_(t){return t.trackNo===void 0?"":String(t.trackNo).padStart(2,"0")}function A_(t,e){return e?String(t):`${t.toLocaleString()} ${t===1?"track":"tracks"}`}let mt=class extends M{constructor(){super(...arguments),this.rows=[],this.compact=!1,this.narrow=!1,this.viewKey="",this.remember=!1,this.stay=!1,this.levelsUp=0,this.loading=!1,this._currentId=new $(this,Cl),this._status=new $(this,Bs),this._viewport=new Il(this,()=>({count:this.rows.length,rowHeight:this._rowHeight})),this._shownRowHeight=To.regular,this._handScrolled=!1}disconnectedCallback(){super.disconnectedCallback(),this._saveScroll()}willUpdate(t){(t.has("viewKey")||t.has("remember")||t.has("open"))&&(this._handScrolled=!1),t.has("viewKey")||t.has("remember")?(this._saveScroll(),this._shown={key:this.viewKey,remember:this.remember},this._viewport.scrollTop=this.remember?Math.round((Hd.get(this.viewKey)??0)*this._rowHeight):0):t.has("compact")&&(this._viewport.scrollTop=this._top/this._shownRowHeight*this._rowHeight)}updated(t){this._shownRowHeight=this._rowHeight;const e=this._scroller;e&&(this._viewport.attach(e),t.has("viewKey")||t.has("remember")||t.has("compact")?this._scrollTo(e,this._viewport.scrollTop):this._pendingTop!==void 0&&(t.has("rows")||t.has("loading"))&&this._scrollTo(e,this._pendingTop),this.reveal!==void 0&&(t.has("reveal")||t.has("viewKey"))&&this._revealRow(e,this.rows.findIndex(s=>s.kind==="track"&&s.track.id===this.reveal)),this._revealOpen(e))}_revealOpen(t){if(this.open===void 0){this._openShown=void 0;return}const e=`${this.viewKey}
${this.open}`;if(e===this._openShown&&!(this.loading&&!this._handScrolled))return;const s=this.rows.findIndex(i=>i.kind==="folder"&&i.folder.key===this.open);s!==-1&&(this._openShown=e,this._revealRow(t,s))}_scrollTo(t,e){t.scrollTop=e;const s=e>0&&(this.loading||this.rows.length===0&&t.scrollTop<e-1);this._pendingTop=s?e:void 0,this._viewport.handleScroll()}_revealRow(t,e){if(e===-1)return;const s=this._rowHeight,i=e*s,r=t.clientHeight;i>=t.scrollTop&&i+s<=t.scrollTop+r||(this._pendingTop=void 0,t.scrollTop=Math.max(0,i-(r-s)/2),this._viewport.handleScroll())}_saveScroll(){this._shown?.remember&&Hd.set(this._shown.key,this._top/this._shownRowHeight)}get _top(){return this._pendingTop??this._viewport.scrollTop}get _rowHeight(){return this.compact?To.compact:To.regular}_handleScroll(){this._scroller&&Math.abs(this._scroller.scrollTop-this._viewport.scrollTop)>1&&(this._handScrolled=!0,this._pendingTop=void 0),this._viewport.handleScroll()}_handleClick(t){const e=t.target;if(t.defaultPrevented||e.closest("ms-item-actions, ms-list-actions"))return;const s=e.closest(".ms-row");if(s)if(s.dataset.href){if(t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0)return;t.preventDefault(),el(s.dataset.href,this.levelsUp)}else s.dataset.track&&zl(s.dataset.track,this.stay?{stay:!0}:{from:"folder"})}_renderRow(t,e,s,i){switch(t.kind){case"folder":return this._renderFolder(t.folder,e);case"track":return this._renderTrack(t.track,e,t.track.id===s,i);case"heading":return this._renderHeading(t,e)}}_renderHeading(t,e){return c`
            <div class=${T({...Ao,"ms-row--heading":!0})} role="listitem" aria-posinset=${e} aria-setsize=${this.rows.length}>
                <span class="ms-row-heading rl-text-truncate">${t.title}</span>
                ${t.detail?c`<span class="rl-text-m ms-text-muted">${t.detail}</span>`:x}
            </div>
        `}_renderFolder(t,e){const s=We(t.path),i=t.key===this.open;return c`
            <div class=${T({...Ao,"ms-row--open":i})} data-href=${s} role="listitem" aria-posinset=${e} aria-setsize=${this.rows.length} aria-current=${i?"true":x}>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class="ms-row-lead ms-row-icon ms-row-icon--folder">${Di}</span>
                    <a class="ms-row-main rl-text-truncate rl-width-fill" href=${jt(s)}>${t.name}</a>
                </div>
                <span class="ms-row-meta rl-row rl-nowrap rl-gap-xs rl-text-m ms-text-muted">
                    ${A_(t.trackCount,this.compact||this.narrow)}
                    <span class="ms-row-icon">${be}</span>
                </span>
                <ms-list-actions .list=${{kind:"library",folder:[...t.path]}} label=${t.name}></ms-list-actions>
            </div>
        `}_renderTrack(t,e,s,i){const r=s?c`<span class=${T({"ms-row-icon":!0,"ms-now-icon":!0,"ms-now-icon--playing":i})}>${wi}</span>`:c`<span class="ms-row-icon ms-row-icon--play">${ks}</span>`,n=c`<ms-item-actions show="more" .ref=${ct(t.id)} label=${t.title}></ms-item-actions>`,o=T({...Ao,"ms-row--current":s}),a={posinset:e,setsize:this.rows.length};return this.narrow?c`
                <div class=${o} data-track=${t.id} title=${t.path} role="listitem" aria-posinset=${a.posinset} aria-setsize=${a.setsize} aria-current=${s?"true":x}>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <span class="ms-row-lead rl-row rl-nowrap">${r}</span>
                        <button class="ms-row-main rl-text-truncate rl-width-fill">${t.title}</button>
                    </div>
                    ${n}
                </div>
            `:this.compact?c`
                <div class=${o} data-track=${t.id} title=${t.path} role="listitem" aria-posinset=${a.posinset} aria-setsize=${a.setsize} aria-current=${s?"true":x}>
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
            <div class=${o} data-track=${t.id} title=${t.path} role="listitem" aria-posinset=${a.posinset} aria-setsize=${a.setsize} aria-current=${s?"true":x}>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class="ms-row-lead rl-row rl-nowrap rl-gap-s">
                        ${r}
                        <span class="ms-row-number rl-text-m ms-text-muted">${L_(t)}</span>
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
                style=${K({"--ms-row-h":`${s}px`})}
            >
                <div class="ms-row-scroller rl-height-fill" @scroll=${this._handleScroll} @click=${this._handleClick}>
                    <div class="ms-row-spacer" style=${K({height:`${this.rows.length*s}px`})}>
                        <div class="ms-row-window" role="list" style=${K({transform:`translateY(${i*s}px)`})}>
                            ${Ct(n,S_,(o,a)=>this._renderRow(o,i+a+1,t,e))}
                        </div>
                    </div>
                </div>
            </div>
        `}};Lt([f({attribute:!1})],mt.prototype,"rows",2);Lt([f({type:Boolean})],mt.prototype,"compact",2);Lt([f({type:Boolean})],mt.prototype,"narrow",2);Lt([f({attribute:"view-key"})],mt.prototype,"viewKey",2);Lt([f({type:Boolean})],mt.prototype,"remember",2);Lt([f({type:Boolean})],mt.prototype,"stay",2);Lt([f()],mt.prototype,"reveal",2);Lt([f()],mt.prototype,"open",2);Lt([f({type:Number,attribute:"levels-up"})],mt.prototype,"levelsUp",2);Lt([f({type:Boolean})],mt.prototype,"loading",2);Lt([z(".ms-row-scroller")],mt.prototype,"_scroller",2);mt=Lt([E("ms-folder-view")],mt);var T_=Object.getOwnPropertyDescriptor,E_=(t,e,s,i)=>{for(var r=i>1?void 0:i?T_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=o(r)||r);return r};const P_={network:"Couldn’t reach Dropbox to list your music. Check your connection.","rate-limited":"Dropbox is busy right now. Try again in a minute."},R_={"missing-scope":"Reading tags needs the files.content.read permission. Enable it in the Dropbox App Console, then disconnect and connect again."};let Yd=class extends M{constructor(){super(...arguments),this._scan=new $(this,On),this._tags=new $(this,Bp),this._tagError=new $(this,My)}_handleRefresh(){m.dispatch(ie())}_handleRetryTags(){m.dispatch(va())}render(){return c`${this._renderScan()}${this._renderTags(this._tags.value)}`}_renderScan(){const t=this._scan.value;return t.status==="scanning"?c`
                <div class="rl-row rl-gap-s rl-padding-x-l rl-padding-y-s rl-text-m ms-text-muted" role="status">
                    <wa-spinner></wa-spinner>
                    Listing your ${Fe} folder… ${t.listed.toLocaleString()} MP3s so far
                </div>
            `:t.status==="error"?c`
                <div class="ms-notice ms-notice--danger rl-row rl-justify-between rl-gap-m rl-padding-m rl-radius-m ms-library-alert" role="alert">
                    <span>${(t.error&&P_[t.error])??"Something went wrong listing your music."}</span>
                    <wa-button size="s" @click=${this._handleRefresh}>Try again</wa-button>
                </div>
            `:x}_renderTags(t){if(t.pending>0)return c`
                <div class="rl-row rl-gap-s rl-padding-x-l rl-padding-y-s rl-text-m ms-text-muted" role="status">
                    <wa-spinner></wa-spinner>
                    Reading tags ${(t.total-t.pending).toLocaleString()} / ${t.total.toLocaleString()}
                </div>
            `;if(t.failed>0){const e=this._tagError.value,s=e&&R_[e],i=`${t.failed.toLocaleString()} ${t.failed===1?"file":"files"}`;return c`
                <div class="ms-notice rl-row rl-justify-between rl-gap-m rl-padding-m rl-radius-m ms-library-alert" role="status">
                    <span>${s??`Couldn’t read the tags of ${i}. Their names come from the file names.`}</span>
                    ${s?x:c`<wa-button size="s" @click=${this._handleRetryTags}>Try again</wa-button>`}
                </div>
            `}return x}};Yd=E_([E("ms-scan-status")],Yd);var M_=Object.defineProperty,O_=Object.getOwnPropertyDescriptor,Nn=(t,e,s,i)=>{for(var r=i>1?void 0:i?O_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&M_(e,s,r),r};let _i=class extends M{constructor(){super(...arguments),this.folder=[],this.embedded=!1,this._index=new $(this,Vs),this._total=new $(this,Dp),this._scan=new $(this,On),this._connection=new $(this,Bt),this._compact=new Cs(this,Fi),this._columnsWidth=0}connectedCallback(){super.connectedCallback(),this._connection.value==="connected"&&m.dispatch(fi()),this.hasUpdated&&this._followColumns(!1)}disconnectedCallback(){super.disconnectedCallback(),this._columnsSize?.disconnect(),this._observedColumns=void 0}updated(t){this._followColumns(t.has("folder")),this._connection.value==="connected"&&m.dispatch(fi());const e=ue(this.folder),s=this._index.value;if(this._scan.value.status!=="done"||!e||s.nodes.has(e))return;const i=hn(Ms());if(i?.page!=="library"||i.source!=="dropbox"||ue(i.folder)!==e)return;const r=cw(s,e);Ei(We(r.path),this.folder.length-r.path.length)}_followColumns(t){const e=this._columns;if(e!==this._observedColumns){this._columnsSize??=new ResizeObserver(([s])=>this._handleColumnsResize(s)),this._columnsSize.disconnect(),this._columnsWidth=0,e&&this._columnsSize.observe(e),this._observedColumns=e;return}t&&this._showOpenColumn(matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth")}_handleColumnsResize(t){const e=t.contentRect.width;e!==this._columnsWidth&&(this._columnsWidth=e,this._showOpenColumn("instant"))}_showOpenColumn(t){const e=this._columns;e?.scrollTo({left:e.scrollWidth,behavior:t})}_handleRefresh(){m.dispatch(ie())}render(){if(this._scan.value.status==="done"&&this._total.value===0)return this._renderEmpty();const t=ue(this.folder),e=this._index.value.nodes.get(t),s=this._compact.matches,i=this._scan.value.status==="scanning";return c`
            <div class="ms-library rl-column">
                ${A(!this.embedded,()=>this._renderHeader(e))}
                <ms-scan-status></ms-scan-status>
                ${s?c`<ms-folder-view class="rl-height-fill" .rows=${this._rows(e)} compact ?loading=${i} view-key=${t} remember></ms-folder-view>`:this._renderColumns(i)}
            </div>
        `}_renderColumns(t){const e=this._index.value,s=this.folder.length,i=Array.from({length:s+1},(r,n)=>this.folder.slice(0,n));return c`
            <div class="ms-columns rl-row rl-nowrap-scroll rl-height-fill" style=${K({"--ms-parent-columns":String(s)})}>
                ${Ct(i,r=>ue(r),(r,n)=>{const o=ue(r),a=n===s;return c`
                        <ms-folder-view
                            class=${T({"ms-column":!0,"ms-column--last":a,"rl-height-fill":!0})}
                            .rows=${this._rows(e.nodes.get(o))}
                            .open=${a?void 0:ue(this.folder.slice(0,n+1))}
                            .levelsUp=${s-n}
                            ?narrow=${!a}
                            ?loading=${t}
                            view-key=${o}
                            remember
                        ></ms-folder-view>
                    `})}
            </div>
        `}_rows(t){return t?[...t.folders.map(e=>({kind:"folder",folder:e})),...t.tracks.map(e=>({kind:"track",track:e}))]:[]}_renderHeader(t){const e=this.folder.length===0,s=t?.path??this.folder,i=s.at(-1)??"Dropbox",r=s.at(-2)??"Dropbox";return Rt({back:e?void 0:{label:r,path:We(this.folder.slice(0,-1))},title:i,menu:t&&t.trackCount>0?{kind:"library",folder:[...t.path]}:void 0})}_renderEmpty(){return c`
            <section class="rl-column rl-gap-l rl-width-m rl-center-self rl-padding-x-l rl-padding-y-2xl">
                <h1 class="rl-text-xl rl-font-bold">Your ${Fe} folder is ready</h1>
                <p class="ms-text-muted">
                    Put MP3s in <strong>Dropbox › Apps › ${Fe}</strong> (the folder Dropbox created for ${gs}),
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
        `}};Nn([f({attribute:!1})],_i.prototype,"folder",2);Nn([f({type:Boolean})],_i.prototype,"embedded",2);Nn([z(".ms-columns")],_i.prototype,"_columns",2);_i=Nn([E("ms-dropbox-source")],_i);var I_=Object.defineProperty,z_=Object.getOwnPropertyDescriptor,tm=(t,e,s,i)=>{for(var r=i>1?void 0:i?z_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&I_(e,s,r),r};const F_=[{label:"+ Add music",run:()=>Us("dropbox")}];let ka=class extends M{constructor(){super(...arguments),this.route={page:"library"},this._connection=new $(this,Bt),this._error=new $(this,Uh),this._justConnected=new $(this,Z1),this._total=new $(this,Dp)}updated(){this.route.source===void 0&&this._connection.value==="connected"&&H(We([]),{replace:!0})}_handleDismissNote(){m.dispatch(G1())}render(){const{route:t}=this,e=this._connection.value==="connected",s=!e||t.source===void 0||t.folder.length===0;return c`
            <div class="ms-library rl-column">
                ${A(s,()=>Rt({title:"Library",menu:e&&this._total.value>0?{kind:"library",folder:[]}:void 0}))}
                ${A(this._justConnected.value,()=>this._renderConnectedNote())}
                ${this._renderBody(t,s)}
            </div>
        `}_renderConnectedNote(){return c`
            <div class="ms-notice ms-connected-note rl-row rl-nowrap rl-gap-m rl-padding-m rl-radius-m" role="status">
                <span class="rl-text-m rl-width-fill">Dropbox connected. Your MP3s are in Library, and your playlists and stations now sync.</span>
                <button class="ms-icon-btn" aria-label="Dismiss" @click=${this._handleDismissNote}>${re}</button>
            </div>
        `}_renderBody(t,e){const s=this._connection.value;return s==="connected"&&t.source==="dropbox"?c`<ms-dropbox-source class="rl-height-fill" .folder=${t.folder} ?embedded=${e}></ms-dropbox-source>`:s==="restoring"||s==="connected"?c`
                <div class="rl-column rl-align-center rl-padding-y-2xl" role="status" aria-label="Loading">
                    <wa-spinner class="ms-page-spinner"></wa-spinner>
                </div>
            `:this._renderNotConnected()}_renderNotConnected(){const t=this._connection.value==="error"?this._error.value:void 0;return c`
            <div class="rl-column rl-gap-l rl-padding-y-m rl-height-fill rl-scroll">
                ${A(t,e=>c`
                    <div class="ms-notice ms-notice--danger ms-radio-notice rl-padding-m rl-radius-m" role="alert">${qf(e)}</div>
                `)}
                ${Ze("No music in your library",F_)}
            </div>
        `}};tm([f({attribute:!1})],ka.prototype,"route",2);ka=tm([E("ms-library-page")],ka);const D_={"invalid-url":"That isn’t a web link. Paste the stream’s address, starting with http:// or https://.","playlist-unreadable":"Couldn’t open this playlist file: its server doesn’t let other sites read it. Open the link yourself and paste the stream address from inside it.","playlist-empty":"This playlist file doesn’t name a stream.",insecure:"This stream only works over plain http://, which browsers block on a secure page like this one, so it can’t be added. Look for an https:// address for the station.",unplayable:"Couldn’t play this stream here. It may be offline, in a format this browser can’t play, or not a stream at all."},B_="Couldn’t connect to this station. It may be offline, or its stream may not play in this browser. Press play to try again.";function em(t){switch(t.status){case"error":return"Couldn’t connect to this station";case"loading":return t.stationReconnects>0?"Reconnecting…":"Connecting…";default:return"Live radio"}}function sm(t){switch(t){case"checking":return"Checking that it plays here…";case"failed":return"Doesn’t play here";default:return}}var N_=Object.defineProperty,V_=Object.getOwnPropertyDescriptor,im=(t,e,s,i)=>{for(var r=i>1?void 0:i?V_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&N_(e,s,r),r};let Sa=class extends M{constructor(){super(...arguments),this.large=!1,this._status=new $(this,Bs)}_handleClick(){m.dispatch(Rn())}render(){const t=this._status.value,e=t==="playing";return c`
            <button class="ms-play-btn" @click=${this._handleClick} aria-label=${e?"Pause":"Play"}>
                ${t==="loading"?c`<wa-spinner></wa-spinner>`:e?zb:ks}
            </button>
        `}};im([f({type:Boolean,reflect:!0})],Sa.prototype,"large",2);Sa=im([E("ms-play-button")],Sa);var j_=Object.defineProperty,U_=Object.getOwnPropertyDescriptor,Dl=(t,e,s,i)=>{for(var r=i>1?void 0:i?U_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&j_(e,s,r),r};let Hr=class extends M{constructor(){super(...arguments),this._player=new $(this,Ds)}_handleInput(t){this._dragPosition=t.target.value}_handleCommit(t){const e=t.target.value;this._dragPosition=void 0,m.dispatch(ha(e))}render(){const t=this._player.value,e=t.duration??this.fallbackDuration,s=this._dragPosition??t.position;return c`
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
        `}};Dl([f({type:Number})],Hr.prototype,"fallbackDuration",2);Dl([D()],Hr.prototype,"_dragPosition",2);Hr=Dl([E("ms-seek-bar")],Hr);var H_=Object.defineProperty,Y_=Object.getOwnPropertyDescriptor,Hs=(t,e,s,i)=>{for(var r=i>1?void 0:i?Y_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&H_(e,s,r),r};let Qe=class extends M{constructor(){super(...arguments),this.seed="",this.station=!1,this.video=!1,this._failed=!1}willUpdate(t){t.has("icon")&&(this._failed=!1)}_handleError(){this._failed=!0}render(){const t=this.video&&this.icon&&!this._failed?c`<img class="ms-cover-img" src=${this.icon} alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" @error=${this._handleError}>`:void 0;return c`
            <span class="ms-cover-tile rl-frame" style=${K({"--cover-hue":String(Ww(this.seed))})} aria-hidden="true">
                ${t??(this.station?Ol:this.video?Nf:wi)}
            </span>
        `}};Hs([f()],Qe.prototype,"seed",2);Hs([f({type:Boolean})],Qe.prototype,"station",2);Hs([f({type:Boolean})],Qe.prototype,"video",2);Hs([f()],Qe.prototype,"icon",2);Hs([D()],Qe.prototype,"_failed",2);Qe=Hs([E("ms-cover-tile")],Qe);var q_=Object.defineProperty,K_=Object.getOwnPropertyDescriptor,rm=(t,e,s,i)=>{for(var r=i>1?void 0:i?K_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&q_(e,s,r),r};const W_=4,X_=200;function G_(t){switch(t.kind){case"track":return t.track.title;case"station":return t.station.name;case"video":return t.video.title}}let La=class extends M{constructor(){super(...arguments),this._now=new $(this,ae),this._player=new $(this,Ds),this._order=new $(this,js)}updated(){if(!this.isConnected)return;const t=this._videoFrame??void 0;t!==this._docked&&(this._docked&&ti().undock(this._docked),this._docked=t,t&&ti().dock(t))}disconnectedCallback(){super.disconnectedCallback(),this._docked&&ti().undock(this._docked),this._docked=void 0}_handleOpen(){H(Ne("player"))}_handleClose(){m.dispatch(af())}_handlePrevious(){m.dispatch(In())}_handleNext(){m.dispatch(vi())}_handlePointerDown(t){!t.isPrimary||t.button!==0||t.target.closest("button")||(t.currentTarget.setPointerCapture(t.pointerId),this._drag={pointerId:t.pointerId,x:t.clientX,y:t.clientY,from:this.getBoundingClientRect(),moved:!1})}_handlePointerMove(t){const e=this._drag;if(e?.pointerId!==t.pointerId)return;const s=t.clientX-e.x,i=t.clientY-e.y;if(!e.moved&&Math.hypot(s,i)<W_)return;e.moved=!0;const{from:r}=e,n=Math.min(Math.max(s,-r.left),window.innerWidth-r.right),o=Math.min(Math.max(i,-r.top),window.innerHeight-r.bottom);this.style.transform=`translate(${n}px, ${o}px)`}_handlePointerUp(t){const e=this._drag;if(e?.pointerId!==t.pointerId||(this._drag=void 0,!e.moved))return;const s=this.getBoundingClientRect();this.style.removeProperty("transform");const i=(this.parentElement??document.documentElement).getBoundingClientRect(),r=s.top+s.height/2<i.top+i.height/2?"top":"bottom";m.dispatch(Al(r)),this._settle(s)}_settle(t){window.matchMedia("(prefers-reduced-motion: reduce)").matches||requestAnimationFrame(()=>{const e=this.getBoundingClientRect(),s=`translate(${t.left-e.left}px, ${t.top-e.top}px)`;this.animate([{transform:s},{transform:"none"}],{duration:X_,easing:"cubic-bezier(0.2, 0, 0, 1)"})})}render(){const t=this._now.value;if(!t)return x;const e=G_(t),s=t.kind==="video"&&this._player.value.status==="error";return c`
            <section class="ms-box rl-column" aria-label="Now playing">
                <div
                    class="ms-box-strip rl-row rl-nowrap rl-gap-xs"
                    @pointerdown=${this._handlePointerDown}
                    @pointermove=${this._handlePointerMove}
                    @pointerup=${this._handlePointerUp}
                    @pointercancel=${this._handlePointerUp}
                >
                    ${s?c`<span class="ms-box-title ms-box-error rl-text-s rl-font-bold rl-text-truncate rl-width-fill" role="alert" title=${e}>Couldn’t play this video</span>`:c`<span class="ms-box-title rl-text-s rl-font-bold rl-text-truncate rl-width-fill" title=${e}>${e}</span>`}
                    <button class="ms-icon-btn ms-box-btn" aria-label="Open the Player" title="Open the Player" @click=${this._handleOpen}>${Yb}</button>
                    <button class="ms-icon-btn ms-box-btn" aria-label="Pause and close" title="Pause and close" @click=${this._handleClose}>${re}</button>
                </div>
                <div class="ms-box-frame">${this._renderFrame(t)}</div>
            </section>
        `}_renderFrame(t){switch(t.kind){case"track":{const{track:e}=t,s=this._player.value.status==="error";return this._renderFile(ct(e.id),e.title,e.album??e.folder,[ep(e),s?void 0:tp(e)],s?"Couldn’t play this track":void 0,e.durationSec)}case"station":return this._renderStation(t.station.ref,t.station.name,t.station.subtitle);case"video":return this._renderVideo(t.video.thumbnail)}}_renderFile(t,e,s,i,r,n){const{next:o}=this._order.value;return c`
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
                    <button class="ms-icon-btn ms-box-skip" @click=${this._handlePrevious} aria-label="Previous track">${Rl}</button>
                    <ms-play-button></ms-play-button>
                    <button class="ms-icon-btn ms-box-skip" @click=${this._handleNext} ?disabled=${!o} aria-label="Next track">${Ml}</button>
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
                            <span class=${r?"rl-text-s rl-text-truncate ms-box-error":"rl-text-s rl-text-truncate ms-text-muted"} role=${r?"alert":"status"}>${em(i)}</span>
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
        `}};rm([z(".ms-box-video")],La.prototype,"_videoFrame",2);La=rm([E("ms-player-box")],La);function nm(t,e,s){return c`
        <p role="alert">Clear all your recent plays? This can’t be undone.</p>
        <div class="rl-row rl-gap-m">
            <wa-button size=${s} @click=${t}>Cancel</wa-button>
            <wa-button size=${s} variant="danger" @click=${e}>Clear recent plays</wa-button>
        </div>
    `}const J_={"playback-failed":"Couldn’t play this file. It may be damaged or not really an MP3.","missing-scope":"Playing needs the files.content.read permission. Enable it in the Dropbox App Console, then disconnect and connect again.",network:"Couldn’t reach Dropbox. Check your connection, then press play.","rate-limited":"Dropbox is busy right now. Press play again in a minute."},Z_={"video-unavailable":"This video isn’t available any more. It may have been removed or made private.","video-embedding-blocked":"This video’s owner doesn’t allow it to play outside YouTube. You can still open it there.","playback-failed":"Couldn’t play this video. YouTube’s player may be blocked or offline. Press play to try again."},om="Something went wrong. Press play to try again.";function Bl(t,e,s,i){return c`
        <div class="ms-now-title-row rl-row rl-nowrap rl-gap-s">
            <h2 class="ms-now-title rl-text-m rl-text-truncate rl-width-fill">
                <span class="rl-font-bold">${t}</span>${e?c`<span class="ms-text-muted"> · ${e}</span>`:x}
            </h2>
            ${i??x}
            <ms-item-actions class="ms-now-actions" .ref=${s} label=${t}></ms-item-actions>
        </div>
    `}function am(t){return c`
        <button
            class=${T({"ms-icon-btn":!0,"ms-shuffle-btn":!0,"ms-shuffle-btn--on":t})}
            aria-label="Shuffle"
            aria-pressed=${t?"true":"false"}
            title=${t?"Shuffle is on":"Shuffle"}
            @click=${Q_}
        >${Bf}</button>
    `}function Q_(){m.getState().player.shuffle?m.dispatch(Tp()):m.dispatch(Af())}var t6=Object.defineProperty,e6=Object.getOwnPropertyDescriptor,Nl=(t,e,s,i)=>{for(var r=i>1?void 0:i?e6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&t6(e,s,r),r};const qd="ms-volume-popup";let Yr=class extends M{constructor(){super(...arguments),this._player=new $(this,Ds),this._open=!1,this._handleOutsidePointer=t=>{t.composedPath().includes(this)||this._setOpen(!1)},this._handleKeydown=t=>{if(t.key!=="Escape")return;const e=this.contains(document.activeElement);this._setOpen(!1),e&&this._speaker?.focus()}}disconnectedCallback(){super.disconnectedCallback(),this._setOpen(!1)}_setOpen(t){this._open=t,t?(document.addEventListener("pointerdown",this._handleOutsidePointer,!0),document.addEventListener("keydown",this._handleKeydown)):(document.removeEventListener("pointerdown",this._handleOutsidePointer,!0),document.removeEventListener("keydown",this._handleKeydown))}_handleToggle(){this._setOpen(!this._open)}_handleVolumeInput(t){m.dispatch(Cp(t.target.value))}_handleMute(){m.dispatch(kp())}render(){const t=this._player.value,e=t.muted||t.volume===0,s=e?Db:Fb;return c`
            <div class="ms-volume-anchor">
                <button
                    class="ms-icon-btn ms-volume-btn"
                    aria-label="Volume"
                    aria-expanded=${this._open?"true":"false"}
                    aria-controls=${qd}
                    @click=${this._handleToggle}
                >${s}</button>
                ${A(this._open,()=>c`
                    <div id=${qd} class="ms-volume-popup rl-row rl-nowrap rl-gap-s rl-padding-x-s rl-padding-y-xs">
                        <button class="ms-icon-btn" @click=${this._handleMute} aria-label=${e?"Unmute":"Mute"}>${s}</button>
                        <wa-slider
                            class="ms-volume"
                            label="Volume"
                            min="0"
                            max="1"
                            step="0.01"
                            .value=${t.muted?0:t.volume}
                            .valueFormatter=${s6}
                            @input=${this._handleVolumeInput}
                        ></wa-slider>
                    </div>
                `)}
            </div>
        `}};Nl([D()],Yr.prototype,"_open",2);Nl([z(".ms-volume-btn")],Yr.prototype,"_speaker",2);Yr=Nl([E("ms-volume-control")],Yr);function s6(t){return`${Math.round(t*100)}%`}var i6=Object.defineProperty,r6=Object.getOwnPropertyDescriptor,lm=(t,e,s,i)=>{for(var r=i>1?void 0:i?r6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&i6(e,s,r),r};const n6={"ms-now":!0,"rl-column":!0,"rl-gap-s":!0};let Aa=class extends M{constructor(){super(...arguments),this.compact=!1,this._player=new $(this,Ds),this._track=new $(this,Ns),this._order=new $(this,js),this._shuffle=new $(this,Mn)}_handlePrevious(){m.dispatch(In())}_handleNext(){m.dispatch(vi())}render(){const t=this._track.value;if(!t)return x;const e=this._player.value,s=e.status==="error"?J_[e.error??"playback-failed"]??om:void 0,{next:i}=this._order.value,r=this._shuffle.value!==void 0;return c`
            <section class=${T({...n6,"ms-now--compact":this.compact})} aria-label="Now playing">
                <div class="ms-now-panel ms-now-cover ms-cover rl-column">
                    <ms-cover-tile class="rl-height-fill" .seed=${t.album??t.folder}></ms-cover-tile>
                    <div class="ms-now-controls rl-column rl-gap-xs rl-padding-x-m rl-padding-y-s">
                        <ms-seek-bar class="ms-now-meter" .fallbackDuration=${t.durationSec}></ms-seek-bar>
                        <div class="ms-now-transport rl-grid rl-gap-s">
                            ${am(r)}
                            <div class="rl-row rl-nowrap rl-gap-l">
                                <button class="ms-icon-btn ms-skip-btn" @click=${this._handlePrevious} aria-label="Previous track">${Rl}</button>
                                <ms-play-button large></ms-play-button>
                                <button class="ms-icon-btn ms-skip-btn" @click=${this._handleNext} ?disabled=${!i} aria-label="Next track">${Ml}</button>
                            </div>
                            ${A(!this.compact,()=>c`<ms-volume-control></ms-volume-control>`)}
                        </div>
                    </div>
                </div>
                ${Bl(t.title,ep(t),ct(t.id))}
                ${A(s,()=>c`<div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${s}</div>`)}
            </section>
        `}};lm([f({type:Boolean})],Aa.prototype,"compact",2);Aa=lm([E("ms-now-playing")],Aa);const o6=["shuffle","playlist","folder","stations","videos","artist","channel","similar","playlists","favorites","recent"],a6={track:["folder","artist","playlists","favorites","recent"],video:["folder","videos","channel","playlists","favorites","recent"],station:["stations","similar","favorites","recent"]},l6={track:"folder",video:"videos",station:"stations"};function Ta(t,{shuffled:e=!1,playlist:s=!1}={}){const i=a6[t];return t==="station"||!e&&!s?i:[...e?["shuffle"]:[],...s?["playlist"]:[],...i]}function c6(t){return l6[t]}function Kd(t,e,s={}){const i=Ta(e,s);return i.includes(t)?t:i[0]}const cm="ms.sense.tab",Wd="ms.sense.shuffle",Xd="folder";function d6(t){return o6.some(e=>e===t)}function u6(t){try{const e=t.getItem(cm);return d6(e)?e:Xd}catch{return Xd}}function h6(t,e){try{t.setItem(cm,e)}catch{}}const Gd=new WeakMap;function p6(t,e){if(Gd.get(t)===e)return!1;Gd.set(t,e);try{if(t.getItem(Wd)===e)return!1;t.setItem(Wd,e)}catch{}return!0}let Jd;function f6(t){return Jd===t?!1:(Jd=t,!0)}function $i(t){return{kind:"playlist",playlistId:t.id}}function dm(t){return ft(t)?"favorites":"playlist"}function m6(t,e){return t.find(e)}function Zd(t){if(t.available)switch(t.kind){case"track":return We(t.track.folder?t.track.folder.split("/"):[]);case"video":return hs(Ln(t.video.artist));case"station":return ai()}switch(q(t.ref)?.kind){case"video":return hs();case"station":return ai();default:return}}function um(t){switch(t){case"not-connected":return"Dropbox is not connected";case"loading":return"Loading your library…";case"load-failed":return"Couldn’t load your library";case"not-in-library":return"No longer in your library";case"station-removed":return"Station removed";case"video-removed":return"Video removed"}}function Vl(t,e={}){const{currentStationRef:s,status:i}=m.getState().player;t===s&&(i==="playing"||i==="loading")||m.dispatch(It({ref:t,context:e.context??null,from:e.from})),e.stay||H("/player")}function hm(t,e={}){const{currentVideoRef:s,status:i}=m.getState().player;t===s&&i!=="error"||m.dispatch(ye({ref:t,context:e.context??null,from:e.from})),e.stay||H("/player")}var v6=Object.defineProperty,g6=Object.getOwnPropertyDescriptor,Nt=(t,e,s,i)=>{for(var r=i>1?void 0:i?g6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&v6(e,s,r),r};function w6(t){const e=q(t)?.kind;return e==="station"||e==="video"?e:"track"}const y6={"ms-row":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-l":!0},si={regular:52,compact:60},ji=N([t=>t.library.tracks.entities,t=>t.library.scan.status,t=>t.connection.status,t=>t.radio.stations,t=>t.radio.found,t=>t.radio.failed,t=>t.radio.checking,Kt],(...t)=>t);let kt=class extends M{constructor(){super(...arguments),this.items=[],this.compact=!1,this.stay=!1,this.search=!1,this.windowed=!1,this._viewport=new Il(this,()=>({count:this.items.length,rowHeight:this._rowHeight})),this._inputs=new $(this,ji),this._currentTrackId=new $(this,Cl),this._currentStationRef=new $(this,Ep),this._currentVideoRef=new $(this,Ey),this._status=new $(this,Bs)}get _rowHeight(){return this.compact?si.compact:si.regular}updated(t){const e=this._scroller;if(!e)return;const s=this._viewport.height===0;this._viewport.attach(e),(s||t.has("reveal"))&&this._revealItem(e)}_revealItem(t){const e=this.reveal===void 0?-1:this.items.findIndex(n=>n.ref===this.reveal);if(e===-1)return;const s=this._rowHeight,i=e*s,r=t.clientHeight;i>=t.scrollTop&&i+s<=t.scrollTop+r||(t.scrollTop=Math.max(0,i-(r-s)/2),this._viewport.handleScroll())}_handleScroll(){this._viewport.handleScroll()}_handleClick(t){const e=t.target;if(e.closest("ms-item-actions"))return;const s=e.closest(".ms-row")?.dataset.ref;if(!s)return;const i=m.getState(),r=rt(i,s);if(e.closest(".ms-row-go")){const l=Zd(r);l&&H(l,{reveal:s});return}if(!r.available)return;const n=this.context===void 0?{kind:"list",refs:this.items.map(l=>l.ref)}:this.context??void 0,o=this.stay||this.search,a=this.stay?void 0:this.from??c6(r.kind);r.kind==="track"?zl(r.track.id,{stay:o,context:n,from:a}):r.kind==="video"?hm(s,{stay:o,context:n,from:a}):Vl(s,{stay:o,context:n,from:a})}render(){this._inputs.value;const t=m.getState(),e=this._rowHeight;if(!this.windowed)return c`
                <div
                    class=${T({"ms-item-list":!0,"ms-rows--compact":this.compact})}
                    style=${K({"--ms-row-h":`${e}px`})}
                    role="list"
                    @click=${this._handleClick}
                >
                    ${Ct(this.items,r=>r.ref,r=>this._renderRow(r,rt(t,r.ref)))}
                </div>
            `;const{first:s,end:i}=this._viewport.range;return c`
            <div
                class=${T({"ms-item-list":!0,"ms-item-list--windowed":!0,"ms-rows--compact":this.compact,"rl-column":!0})}
                style=${K({"--ms-row-h":`${e}px`})}
            >
                <div class="ms-row-scroller rl-height-fill" @scroll=${this._handleScroll} @click=${this._handleClick}>
                    <div class="ms-row-spacer" style=${K({height:`${this.items.length*e}px`})}>
                        <div class="ms-row-window" role="list" style=${K({transform:`translateY(${s*e}px)`})}>
                            ${Ct(this.items.slice(s,i),r=>r.ref,(r,n)=>this._renderRow(r,rt(t,r.ref),s+n+1))}
                        </div>
                    </div>
                </div>
            </div>
        `}_renderRow(t,e,s){const i=e.available?e.kind:t.snapshot?.kind??w6(t.ref),r=e.available&&this._isCurrent(e),n=r&&this._status.value==="playing";let o,a,l;return e.available?e.kind==="track"?(o=e.track.title,a=this.compact?[e.track.artist,Ue(e.track.durationSec)].filter(Boolean).join(" · "):e.track.artist??"–",l=this.compact?void 0:Ue(e.track.durationSec)):e.kind==="video"?(o=e.video.title,a=e.video.subtitle):(o=e.station.name,a=sm(mp(m.getState(),e.station.id))??e.station.subtitle):(o=t.snapshot?.title||(i==="station"?"A station":"A track"),a=um(e.reason)),c`
            <div
                class=${T({...y6,"ms-row--current":r,"ms-row--unavailable":!e.available})}
                data-ref=${t.ref}
                role="listitem"
                aria-posinset=${s??x}
                aria-setsize=${s===void 0?x:this.items.length}
                aria-current=${r?"true":x}
                aria-disabled=${e.available?x:"true"}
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
                            <ms-item-actions show="more" .ref=${t.ref} label=${o} playlist-id=${this.playlistId??x}></ms-item-actions>
                        </div>
                    `}
            </div>
        `}_renderSearchActions(t,e){return c`
            <div class="ms-row-actions rl-row rl-nowrap rl-gap-xs">
                <button class="ms-icon-btn ms-row-play" aria-label="Play ${e}" ?disabled=${!t.available}>${ks}</button>
                <button class="ms-icon-btn ms-row-go" aria-label="Show where ${e} is" ?disabled=${Zd(t)===void 0}>${be}</button>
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
            `;const n=s?c`<span class=${T({"ms-row-icon":!0,"ms-now-icon":!0,"ms-now-icon--playing":i})}>${wi}</span>`:c`<span class="ms-row-icon ms-row-icon--play">${t.available&&!this.search?ks:wi}</span>`;return c`<span class="ms-row-lead rl-row rl-nowrap">${n}</span>`}};Nt([f({attribute:!1})],kt.prototype,"items",2);Nt([f({type:Boolean})],kt.prototype,"compact",2);Nt([f({type:Boolean})],kt.prototype,"stay",2);Nt([f({type:Boolean})],kt.prototype,"search",2);Nt([f({attribute:!1})],kt.prototype,"context",2);Nt([f({attribute:!1})],kt.prototype,"from",2);Nt([f({attribute:"playlist-id"})],kt.prototype,"playlistId",2);Nt([f({type:Boolean})],kt.prototype,"windowed",2);Nt([f({attribute:!1})],kt.prototype,"reveal",2);Nt([z(".ms-row-scroller")],kt.prototype,"_scroller",2);kt=Nt([E("ms-item-list")],kt);const b6=new Intl.Collator(void 0,{sensitivity:"base"});function _6(t,e){const s=new Set(t.tags);return e.filter(i=>i.ref!==t.ref).map(i=>({other:i,shared:i.tags.filter(r=>s.has(r)).length,sameCountry:t.country!==void 0&&i.country===t.country})).filter(({shared:i,sameCountry:r})=>i>0||r).sort((i,r)=>r.shared-i.shared||Number(r.sameCountry)-Number(i.sameCountry)||b6.compare(i.other.name,r.other.name)).map(({other:i})=>i)}function Ea(t){const[e]=t.tags,{country:s}=t;if(!(e===void 0&&s===void 0))return{...e===void 0?{}:{genre:e},...s===void 0?{}:{country:s}}}var $6=Object.defineProperty,x6=Object.getOwnPropertyDescriptor,Ys=(t,e,s,i)=>{for(var r=i>1?void 0:i?x6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&$6(e,s,r),r};const C6={"ms-row":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-l":!0},Qd={regular:52,compact:60},k6=t=>t.radio;let ts=class extends M{constructor(){super(...arguments),this.stations=[],this.compact=!1,this.stay=!1,this.results=!1,this._currentRef=new $(this,Ep),this._status=new $(this,Bs),this._notes=new $(this,k6)}_handleClick(t){const e=t.target;if(e.closest("ms-item-actions"))return;const s=e.closest(".ms-row")?.dataset.ref;if(!s)return;const i=this.context??{kind:"list",refs:this.stations.map(r=>r.ref)};Vl(s,this.stay?{stay:!0,context:i}:{context:i,from:"stations"})}render(){const t=this.compact?Qd.compact:Qd.regular;return c`
            <div
                class=${T({"ms-station-list":!0,"ms-rows--compact":this.compact})}
                style=${K({"--ms-row-h":`${t}px`})}
                role="list"
                @click=${this._handleClick}
            >
                ${Ct(this.stations,e=>e.ref,e=>this._renderRow(e))}
            </div>
        `}_detail(t){this._notes.value;const e=sm(mp(m.getState(),t.id));return e||(this.results?[t.kept?"In your stations":void 0,t.subtitle,t.format].filter(Boolean).join(" · "):t.subtitle)}_renderRow(t){const e=t.ref===this._currentRef.value,s=e&&this._status.value==="playing",i=this._detail(t);return c`
            <div
                class=${T({...C6,"ms-row--current":e})}
                data-ref=${t.ref}
                title=${t.name}
                role="listitem"
                aria-current=${e?"true":x}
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
        `}};Ys([f({attribute:!1})],ts.prototype,"stations",2);Ys([f({type:Boolean})],ts.prototype,"compact",2);Ys([f({type:Boolean})],ts.prototype,"stay",2);Ys([f({attribute:!1})],ts.prototype,"context",2);Ys([f({type:Boolean})],ts.prototype,"results",2);ts=Ys([E("ms-station-list")],ts);var S6=Object.defineProperty,L6=Object.getOwnPropertyDescriptor,Vn=(t,e,s,i)=>{for(var r=i>1?void 0:i?L6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&S6(e,s,r),r};let xi=class extends M{constructor(){super(...arguments),this.ref="",this.compact=!1,this.sheet=!1,this._kept=new $(this,Fs)}_handleListClick(t){const e=t.target;this.sheet&&e.closest(".ms-row")&&!e.closest("ms-item-actions")&&m.dispatch(tt())}_handleFindMore(){const t=Ge(m.getState(),this.ref),e=t&&Ea(t);e&&(this.sheet&&m.dispatch(tt()),H(Be({view:"stations",filter:e}),{dive:!0}))}render(){this._kept.value;const t=Ge(m.getState(),this.ref);if(!t||!Ea(t))return c`<p class="ms-text-muted rl-padding-x-l">A station added by its link has no genre or country to find others by.</p>`;const e=_6(t,this._kept.value);return c`
            ${this.sheet?c`
                    <div class="rl-column rl-gap-xs ms-sheet-head">
                        <h2 class="rl-text-l rl-font-bold rl-text-truncate">More like ${t.name}</h2>
                        <p class="rl-text-m rl-text-truncate ms-text-muted">Your stations that share a genre or the country</p>
                    </div>
                `:x}
            <div class="rl-column rl-gap-s">
                ${e.length>0?c`<ms-station-list .stations=${e} ?compact=${this.compact} ?stay=${!this.sheet} @click=${this._handleListClick}></ms-station-list>`:c`<p class="ms-text-muted rl-padding-x-l">None of your stations share a genre or the country with this one yet.</p>`}
                <div class="ms-nav-list" role="list">
                    <button class="ms-row ms-nav-row rl-row rl-nowrap rl-gap-m rl-padding-x-l" role="listitem" @click=${this._handleFindMore}>
                        <span class="ms-row-icon">${yi}</span>
                        <span class="ms-row-main rl-text-truncate rl-width-fill">Find more online</span>
                        <span class="ms-row-icon ms-text-muted">${be}</span>
                    </button>
                </div>
            </div>
        `}};Vn([f()],xi.prototype,"ref",2);Vn([f({type:Boolean})],xi.prototype,"compact",2);Vn([f({type:Boolean})],xi.prototype,"sheet",2);xi=Vn([E("ms-more-like-this")],xi);const A6=1440*60*1e3,T6=6;function E6(t,e){const s=Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()),i=Date.UTC(e.getFullYear(),e.getMonth(),e.getDate());return Math.round((i-s)/A6)}function P6(t,e,s){const i=new Date(t),r=new Date(e),n=E6(i,r);if(n<=0)return i.toLocaleTimeString(s,{hour:"2-digit",minute:"2-digit"});if(n===1)return"Yesterday";if(n<=T6)return i.toLocaleDateString(s,{weekday:"short"});const o=i.getFullYear()===r.getFullYear();return i.toLocaleDateString(s,o?{day:"numeric",month:"short"}:{day:"numeric",month:"short",year:"numeric"})}var R6=Object.defineProperty,M6=Object.getOwnPropertyDescriptor,rs=(t,e,s,i)=>{for(var r=i>1?void 0:i?M6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&R6(e,s,r),r};const Eo={"ms-row":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-l":!0},tu={regular:44,compact:56},O6=4;let $e=class extends M{constructor(){super(),this.rows=[],this.compact=!1,this.viewKey="",this.stay=!1,this._atEnd=!0,this._status=new $(this,Bs),this._viewport=new Il(this,()=>({count:this.rows.length,rowHeight:this._rowHeight})),this._viewport.scrollTop=Number.POSITIVE_INFINITY}willUpdate(t){t.has("viewKey")&&(this._atEnd=!0,this._viewport.scrollTop=Number.POSITIVE_INFINITY)}updated(){const t=this._scroller;t&&(this._viewport.attach(t),this._atEnd&&(t.scrollTop=t.scrollHeight))}get _rowHeight(){return this.compact?tu.compact:tu.regular}_handleScroll(){this._viewport.handleScroll();const t=this._scroller;t&&(this._atEnd=t.scrollHeight-t.scrollTop-t.clientHeight<=O6)}_handleLatest(){this._atEnd=!0,this._scroller&&(this._scroller.scrollTop=this._scroller.scrollHeight)}_handleClick(t){const e=t.target;if(t.defaultPrevented||e.closest("ms-item-actions"))return;const s=e.closest(".ms-row"),{track:i,ref:r}=s?.dataset??{},n={stay:this.stay,from:"recent"};i?zl(i,n):r&&q(r)?.kind==="video"?hm(r,n):r&&Vl(r,n)}_renderRow(t,e,s,i){const r=P6(t.playedAt,s);if(t.kind==="station")return this._renderStation(t,t.station,e,r,i);if(t.kind==="video")return this._renderVideo(t,t.video,e,r,i);const{track:n}=t,o=t.current?c`<span class=${T({"ms-row-icon":!0,"ms-now-icon":!0,"ms-now-icon--playing":i})}>${wi}</span>`:c`<span class="ms-row-icon ms-row-icon--play">${ks}</span>`,a=c`<ms-item-actions show="more" .ref=${ct(n.id)} label=${n.title}></ms-item-actions>`,l=T({...Eo,"ms-row--current":t.current});return this.compact?c`
                <div class=${l} data-track=${n.id} title=${n.path} role="listitem" aria-posinset=${e} aria-setsize=${this.rows.length} aria-current=${t.current?"true":x}>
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
            <div class=${l} data-track=${n.id} title=${n.path} role="listitem" aria-posinset=${e} aria-setsize=${this.rows.length} aria-current=${t.current?"true":x}>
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
        `}_renderStation(t,e,s,i,r){const n=T({...Eo,"ms-row--current":t.current}),o=c`
            <span class="ms-row-lead">
                <ms-cover-tile class=${T({"ms-row-cover":!0,"ms-now-icon--playing":t.current&&r})} station .seed=${e.name}></ms-cover-tile>
            </span>
        `,a=c`<ms-item-actions show="more" .ref=${e.ref} label=${e.name}></ms-item-actions>`;return this.compact?c`
                <div class=${n} data-ref=${e.ref} title=${e.name} role="listitem" aria-posinset=${s} aria-setsize=${this.rows.length} aria-current=${t.current?"true":x}>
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
            <div class=${n} data-ref=${e.ref} title=${e.name} role="listitem" aria-posinset=${s} aria-setsize=${this.rows.length} aria-current=${t.current?"true":x}>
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
        `}_renderVideo(t,e,s,i,r){const n=T({...Eo,"ms-row--current":t.current}),o=c`
            <span class="ms-row-lead">
                <ms-cover-tile class=${T({"ms-row-cover":!0,"ms-now-icon--playing":t.current&&r})} video .seed=${e.title} .icon=${e.thumbnail}></ms-cover-tile>
            </span>
        `,a=c`<ms-item-actions show="more" .ref=${e.ref} label=${e.title}></ms-item-actions>`;return this.compact?c`
                <div class=${n} data-ref=${e.ref} title=${e.title} role="listitem" aria-posinset=${s} aria-setsize=${this.rows.length} aria-current=${t.current?"true":x}>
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
            <div class=${n} data-ref=${e.ref} title=${e.title} role="listitem" aria-posinset=${s} aria-setsize=${this.rows.length} aria-current=${t.current?"true":x}>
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
            <div class=${T({"ms-recent-list":!0,"ms-rows--compact":this.compact,"rl-column":!0})} style=${K({"--ms-row-h":`${e}px`})}>
                <div class="ms-row-scroller rl-height-fill" @scroll=${this._handleScroll} @click=${this._handleClick}>
                    <div class="ms-row-spacer" style=${K({height:`${this.rows.length*e}px`})}>
                        <div class="ms-row-window" role="list" style=${K({transform:`translateY(${s*e}px)`})}>
                            ${Ct(this.rows.slice(s,i),n=>n.key,(n,o)=>this._renderRow(n,s+o+1,r,t))}
                        </div>
                    </div>
                </div>
                ${this._atEnd?x:c`
                    <button class="ms-latest-btn rl-row rl-nowrap rl-gap-xs" @click=${this._handleLatest}>
                        ${Hb}
                        Latest
                    </button>
                `}
            </div>
        `}};rs([f({attribute:!1})],$e.prototype,"rows",2);rs([f({type:Boolean})],$e.prototype,"compact",2);rs([f({attribute:"view-key"})],$e.prototype,"viewKey",2);rs([f({type:Boolean})],$e.prototype,"stay",2);rs([D()],$e.prototype,"_atEnd",2);rs([z(".ms-row-scroller")],$e.prototype,"_scroller",2);$e=rs([E("ms-recent-list")],$e);var I6=Object.defineProperty,z6=Object.getOwnPropertyDescriptor,qs=(t,e,s,i)=>{for(var r=i>1?void 0:i?z6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&I6(e,s,r),r};const F6={shuffle:{label:"Shuffle",short:"Shuffle"},playlist:{label:"Playlist",short:"Playlist"},folder:{label:"This folder",short:"Folder"},stations:{label:"Stations",short:"Stations"},videos:{label:"Videos",short:"Videos"},artist:{label:"Artist",short:"Artist"},channel:{label:"Channel",short:"Channel"},similar:{label:"More like this",short:"More like this"},playlists:{label:"Playlists",short:"Lists"},favorites:{label:"Favorites",short:"Favs"},recent:{label:"Recent",short:"Recent"}},pm=[],D6={kind:"shuffle"},B6=N([Mn],t=>t?t.refs.map(e=>({ref:e})):pm),N6=N([bl],({favorites:t,others:e})=>[...t,...e].map(s=>({ref:s.ref}))),V6=N([bl],({context:t})=>t),j6=N([Kt],t=>t.map(e=>({ref:e.ref}))),U6=N([i3],t=>t?t.videos.map(e=>({ref:e.ref})):pm),eu=t=>t.map(e=>({kind:"track",track:e}));function H6(t){return`${t.toLocaleString()} ${t===1?"track":"tracks"}`}function fm(t){return t.by==="artist"?`by ${t.label}`:`from ${t.label}`}function Y6(t){return t?`No favorites ${fm(t)} yet`:"No favorites yet"}function q6(t){return t?`Nothing ${fm(t)} played yet`:"Nothing played yet"}let es=class extends M{constructor(){super(...arguments),this.compact=!1,this._tab=u6(sessionStorage),this._favoritesScope="narrowed",this._recentScope="all",this._confirmingClear=!1,this._now=new $(this,ae),this._shuffle=new $(this,Mn),this._shuffleItems=new $(this,B6),this._playedFrom=new $(this,Ly),this._playedPlaylist=new $(this,o3),this._stationItems=new $(this,N6),this._stationsContext=new $(this,V6),this._videoItems=new $(this,j6),this._videoFolderItems=new $(this,U6),this._siblings=new $(this,e3),this._albums=new $(this,s3),this._channel=new $(this,r3),this._playlists=new $(this,n3),this._favorites=new $(this,of),this._narrowedFavorites=new $(this,c3),this._favoritesNarrowing=new $(this,nf),this._favoriteStations=new $(this,lp),this._recent=new $(this,Ll),this._narrowedRecent=new $(this,l3),this._recentNarrowing=new $(this,rf),this._stored=new $(this,Qp),this._awaitsListing=new $(this,Zp)}_select(t){this._tab=t,h6(sessionStorage,t)}get _shuffled(){return this._shuffle.value!==void 0&&this._now.value?.kind!=="station"}get _tabOptions(){return{shuffled:this._shuffle.value!==void 0,playlist:this._playedPlaylist.value!==void 0}}willUpdate(){const t=this._playedFrom.value;t&&f6(t.id)&&(this._select(t.tab),t.tab==="favorites"&&(this._favoritesScope="all"));const e=this._shuffle.value;e&&this._shuffled&&p6(sessionStorage,e.id)&&this._select("shuffle")}_handleKeydown(t){const e=this._now.value;if(!e)return;const s=Ta(e.kind,this._tabOptions),i=s.indexOf(Kd(this._tab,e.kind,this._tabOptions)),r=t.key==="ArrowRight"?i+1:t.key==="ArrowLeft"?i-1:t.key==="Home"?0:t.key==="End"?s.length-1:void 0;r!==void 0&&(t.preventDefault(),this._select(s[(r+s.length)%s.length]),this.updateComplete.then(()=>this.querySelector("[role=tab][aria-selected=true]")?.focus()))}_handleAskClear(){this._confirmingClear=!0}_handleCancelClear(){this._confirmingClear=!1}_handleClear(){m.dispatch(Jp()),this._confirmingClear=!1}render(){const t=this._now.value;if(!t)return x;const e=Kd(this._tab,t.kind,this._tabOptions);return c`
            <div class="ms-sense rl-column">
                <div class="ms-sense-strip rl-row rl-nowrap rl-gap-xs" role="tablist" aria-label="What to play next" @keydown=${this._handleKeydown}>
                    ${Ta(t.kind,this._tabOptions).map(s=>this._renderTab(s,s===e,t))}
                </div>
                <div class="ms-sense-panel rl-column rl-height-fill" role="tabpanel" id="ms-sense-panel" aria-labelledby="ms-sense-tab-${e}">
                    ${this._renderPanel(e,t)}
                </div>
            </div>
        `}_renderTab(t,e,s){const i=F6[t],r=t==="artist"&&s.kind==="track"?s.track.artist:t==="channel"&&s.kind==="video"?s.video.channel:void 0,o=(t==="playlist"?this._playedPlaylist.value?.name:void 0)??(r&&!this.compact?r:this.compact?i.short:i.label);return c`
            <button
                class=${T({"ms-sense-tab":!0,"ms-sense-tab--selected":e})}
                role="tab"
                id="ms-sense-tab-${t}"
                aria-selected=${e?"true":"false"}
                aria-controls="ms-sense-panel"
                tabindex=${e?"0":"-1"}
                @click=${()=>this._select(t)}
            ><span class="rl-text-truncate">${o}</span></button>
        `}_renderPanel(t,e){switch(t){case"shuffle":return this._renderShuffle(e);case"playlist":return this._renderPlayedPlaylist(e);case"folder":return e.kind==="track"?this._renderFolder(e.track):e.kind==="video"?this._renderVideoFolder(e):x;case"stations":return this._renderStations(e);case"videos":return this._renderVideos(e);case"artist":return e.kind==="track"?this._renderArtist(e.track):x;case"channel":return e.kind==="video"?this._renderChannel(e.video.channel):x;case"similar":return this._renderSimilar(e);case"playlists":return this._renderPlaylists();case"favorites":return e.kind==="station"?this._renderFavoriteStations():this._renderFavorites();case"recent":return this._renderRecent()}}_renderTrackList(t,e,s){return c`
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
            <div class="rl-column rl-align-center rl-gap-s rl-padding-x-l rl-padding-y-xl">
                <p class="rl-font-bold">${t}</p>
                <p class="ms-text-muted ms-sense-empty">${e}</p>
            </div>
        `}_renderWholeList(t,e,s,i){return c`
            <ms-item-list
                class="rl-height-fill"
                .items=${t}
                .context=${s}
                .reveal=${tf(e)}
                playlist-id=${i??x}
                ?compact=${this.compact}
                windowed
                stay
            ></ms-item-list>
        `}_renderShuffle(t){return this._renderWholeList(this._shuffleItems.value,t,D6)}_renderPlayedPlaylist(t){const e=this._playedPlaylist.value;return e?e.entries.length===0?this._renderEmpty("Nothing in this playlist","Use ⋮ › Add to playlist to put something in it."):this._renderWholeList(e.entries,t,$i(e),e.id):x}_renderStations(t){const e=this._stationItems.value;return e.length===0?this._renderEmpty("No stations of your own yet","Stations you add show up here, as in Radio."):this._renderWholeList(e,t,this._stationsContext.value)}_renderVideos(t){const e=this._videoItems.value;return e.length===0?this._renderEmpty("No videos yet","Videos you add show up here, as in YouTube."):this._renderWholeList(e,t)}_renderVideoFolder(t){return this._renderWholeList(this._videoFolderItems.value,t)}_renderFolder(t){return this._renderTrackList(eu(this._siblings.value),`sense/folder/${t.folderKey}`,t)}_renderArtist(t){const e=this._albums.value;if(e.length===0)return this._renderEmpty("No artist known for this track","A file named “Artist - Title” gives its artist. Reading the tags will find more.");const s=e.flatMap(i=>[{kind:"heading",key:i.key,title:[i.year,i.name].filter(r=>r!==void 0).join(" · "),detail:H6(i.tracks.length)},...eu(i.tracks)]);return this._renderTrackList(s,`sense/artist/${t.artist?.toLowerCase()??""}`,t)}_renderChannel(t){const e=this._channel.value;return e.length===0?this._renderEmpty(`No other videos from ${t}`,"Videos you add from this channel show up here."):this._renderItems(e.map(s=>({ref:s.ref})))}_renderSimilar(t){return t.kind!=="station"?x:c`
            <div class="rl-scroll rl-height-fill">
                <div class="rl-padding-y-s">
                    <ms-more-like-this .ref=${t.station.ref} ?compact=${this.compact}></ms-more-like-this>
                </div>
            </div>
        `}_renderPlaylists(){const t=this._playlists.value;return t.length===0?this._renderEmpty("Not in a playlist yet","Use ⋮ › Add to playlist to put it in one. Each playlist it is in shows up here."):c`
            <div class="rl-scroll rl-height-fill">
                <div class="rl-column rl-gap-l rl-padding-y-s">
                    ${Ct(t,e=>e.id,e=>c`
                        <section class="rl-column rl-gap-xs" aria-labelledby="ms-sense-list-${e.id}">
                            <h3 id="ms-sense-list-${e.id}" class="ms-section-title rl-row rl-nowrap rl-gap-s rl-text-s rl-padding-x-l">
                                <span class="rl-font-bold rl-text-uppercase rl-text-truncate">${e.name}</span>
                                <span class="ms-text-muted">${kl(e)}</span>
                            </h3>
                            <ms-item-list
                                .items=${e.entries}
                                .context=${$i(e)}
                                playlist-id=${e.id}
                                ?compact=${this.compact}
                                stay
                            ></ms-item-list>
                        </section>
                    `)}
                </div>
            </div>
        `}_renderFavorites(){const t=this._favoritesNarrowing.value,e=t?this._favoritesScope:"all",s=t?this._renderChips(t,e,["narrowed","all"],"All favorites",n=>{this._favoritesScope=n}):x,i=e==="narrowed"?this._narrowedFavorites.value:this._favorites.value,r=i.length>0?this._renderItems(i):this._renderEmpty(Y6(e==="narrowed"?t:void 0),"Tap the heart to add one.");return c`
            ${A(t,()=>c`<div class="ms-chips rl-row rl-gap-s rl-padding-x-l rl-padding-y-s">${s}</div>`)}
            ${r}
        `}_renderFavoriteStations(){const t=this._favoriteStations.value;return t.length===0?this._renderEmpty("No favorite stations yet","Tap the heart to add one."):this._renderItems(t.map(e=>({ref:e})))}_renderRecent(){const t=this._recentNarrowing.value,e=t?this._recentScope:"all",s=e==="narrowed"?this._narrowedRecent.value:this._recent.value,i=this._stored.value>0,r=this._awaitsListing.value,n=s.length>0?c`<ms-recent-list class="rl-height-fill" .rows=${s} ?compact=${this.compact} view-key=${e==="all"?"all":t?.label??""} stay></ms-recent-list>`:r?x:this._renderEmpty(q6(e==="narrowed"?t:void 0),"What you play shows up here once you’ve listened for 15 seconds, or 30 to a station.");let o=x;return this._confirmingClear&&i?o=c`<div class="rl-column rl-gap-s rl-padding-x-l rl-padding-y-s">${nm(this._handleCancelClear,this._handleClear,"s")}</div>`:(t||i)&&(o=c`
                <div class="ms-chips rl-row rl-nowrap rl-gap-s rl-padding-x-l rl-padding-y-s">
                    <div class="rl-row rl-gap-s rl-width-fill">
                        ${t?this._renderChips(t,e,["all","narrowed"],"All recent",a=>{this._recentScope=a}):x}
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
        `}};qs([f({type:Boolean})],es.prototype,"compact",2);qs([D()],es.prototype,"_tab",2);qs([D()],es.prototype,"_favoritesScope",2);qs([D()],es.prototype,"_recentScope",2);qs([D()],es.prototype,"_confirmingClear",2);es=qs([E("ms-sense-tabs")],es);var K6=Object.defineProperty,W6=Object.getOwnPropertyDescriptor,mm=(t,e,s,i)=>{for(var r=i>1?void 0:i?W6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&K6(e,s,r),r};const X6={"ms-now":!0,"rl-column":!0,"rl-gap-s":!0};let Pa=class extends M{constructor(){super(...arguments),this.compact=!1,this._player=new $(this,Ds),this._station=new $(this,Pp),this._order=new $(this,js)}_handlePrevious(){m.dispatch(In())}_handleNext(){m.dispatch(vi())}render(){const t=this._station.value;if(!t)return x;const e=this._player.value,{previous:s,next:i}=this._order.value;return c`
            <section class=${T({...X6,"ms-now--compact":this.compact})} aria-label="Now playing">
                <div class="ms-now-panel ms-now-cover ms-cover rl-column">
                    <ms-cover-tile class="rl-height-fill" station .seed=${t.name}></ms-cover-tile>
                    <div class="ms-now-controls rl-column rl-gap-xs rl-padding-x-m rl-padding-y-s">
                        <p class="ms-now-meter rl-row rl-nowrap rl-gap-s rl-justify-center">
                            ${A(e.status==="playing",()=>c`<span class="ms-live-badge rl-text-s rl-font-bold rl-text-uppercase">Live</span>`)}
                            <span class="rl-text-truncate ms-text-muted" role="status">${em(e)}</span>
                        </p>
                        <div class="ms-now-transport rl-grid rl-gap-s">
                            <span></span>
                            <div class="rl-row rl-nowrap rl-gap-l">
                                <button class="ms-icon-btn ms-skip-btn" @click=${this._handlePrevious} ?disabled=${!s} aria-label="Previous station">${Rl}</button>
                                <ms-play-button large></ms-play-button>
                                <button class="ms-icon-btn ms-skip-btn" @click=${this._handleNext} ?disabled=${!i} aria-label="Next station">${Ml}</button>
                            </div>
                            ${A(!this.compact,()=>c`<ms-volume-control></ms-volume-control>`)}
                        </div>
                    </div>
                </div>
                ${Bl(t.name,t.subtitle||void 0,t.ref)}
                ${A(e.status==="error",()=>c`<div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${B_}</div>`)}
            </section>
        `}};mm([f({type:Boolean})],Pa.prototype,"compact",2);Pa=mm([E("ms-station-now-playing")],Pa);var G6=Object.defineProperty,J6=Object.getOwnPropertyDescriptor,jl=(t,e,s,i)=>{for(var r=i>1?void 0:i?J6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&G6(e,s,r),r};const Z6={"ms-now":!0,"rl-column":!0,"rl-gap-s":!0};let qr=class extends M{constructor(){super(...arguments),this.compact=!1,this._player=new $(this,Ds),this._video=new $(this,Rp),this._shuffle=new $(this,Mn)}updated(){this._stage&&this.isConnected&&ti().dock(this._stage)}disconnectedCallback(){super.disconnectedCallback(),this._stage&&ti().undock(this._stage)}render(){const t=this._video.value;if(!t)return x;const e=this._player.value,s=e.status==="error"?Z_[e.error??"playback-failed"]??om:void 0;return c`
            <section class=${T({...Z6,"ms-now--compact":this.compact})} aria-label="Now playing">
                <div class="ms-now-panel ms-now-video rl-frame">
                    <div class="ms-video-stage" role="img" aria-label="The video, ${t.title}"></div>
                    ${A(e.status==="idle"||e.status==="error",()=>c`<ms-play-button large></ms-play-button>`)}
                </div>
                ${Bl(t.title,t.artist??t.channel,t.ref,am(this._shuffle.value!==void 0))}
                ${A(s,()=>c`<div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${s}</div>`)}
            </section>
        `}};jl([f({type:Boolean})],qr.prototype,"compact",2);jl([z(".ms-video-stage")],qr.prototype,"_stage",2);qr=jl([E("ms-video-now-playing")],qr);var Q6=Object.defineProperty,t5=Object.getOwnPropertyDescriptor,vm=(t,e,s,i)=>{for(var r=i>1?void 0:i?t5(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&Q6(e,s,r),r};let Ra=class extends M{constructor(){super(...arguments),this._now=new $(this,ae),this._recent=new $(this,Ll),this._awaitsListing=new $(this,Zp),this._stored=new $(this,Qp),this._awaitingLibrary=new $(this,Ty),this._connection=new $(this,Bt),this._compact=new Cs(this,Fi),this._sideBySide=new Cs(this,Sb),this._confirmingClear=!1}updated(){this._connection.value==="connected"&&m.dispatch(fi())}_handleAskClear(){this._confirmingClear=!0}_handleCancelClear(){this._confirmingClear=!1}_handleClear(){m.dispatch(Jp()),this._confirmingClear=!1}render(){const t=this._now.value;return c`
            <div class="ms-player rl-column">
                <ms-page-title .heading=${"Player"}></ms-page-title>
                ${t?this._sideBySide.matches?this._renderSideBySide(t):this._renderStacked(t):this._awaitingLibrary.value?this._renderLoading():this._renderNothing()}
            </div>
        `}_renderStacked(t){const e=this._compact.matches;return c`
            <div class="ms-player-body rl-column rl-gap-l rl-padding-y-m rl-height-fill rl-scroll">
                <div class="rl-padding-x-l">${this._renderTop(t,e)}</div>
                <ms-sense-tabs class="ms-sense-host rl-height-fill" ?compact=${e}></ms-sense-tabs>
            </div>
        `}_renderSideBySide(t){return c`
            <div class="ms-player-body ms-player-side rl-row rl-nowrap rl-align-stretch rl-padding-y-xs rl-height-fill">
                <div class="ms-player-now rl-padding-x-l rl-scroll">${this._renderTop(t,!0)}</div>
                <ms-sense-tabs class="ms-sense-host rl-width-fill" compact></ms-sense-tabs>
            </div>
        `}_renderTop(t,e){switch(t.kind){case"track":return c`<ms-now-playing ?compact=${e}></ms-now-playing>`;case"video":return c`<ms-video-now-playing ?compact=${e}></ms-video-now-playing>`;case"station":return c`<ms-station-now-playing ?compact=${e}></ms-station-now-playing>`}}_renderLoading(){return c`<p class="ms-text-muted rl-text-center rl-padding-y-2xl" role="status">Loading your library…</p>`}_renderNothing(){const t=this._recent.value,e=this._awaitsListing.value,s=this._stored.value>0;return t.length===0&&!e?c`<div class="rl-column rl-height-fill">${Ze("Nothing playing")}</div>`:c`
            <div class="ms-player-body rl-column rl-gap-m rl-padding-y-m rl-height-fill">
                <p class="ms-text-muted rl-text-center rl-padding-x-l rl-padding-y-l">Nothing playing</p>
                <section class="ms-player-recent rl-column rl-height-fill" aria-labelledby="ms-player-recent">
                    <div class="rl-row rl-nowrap rl-gap-s rl-padding-x-l rl-padding-y-xs">
                        <h2 id="ms-player-recent" class="ms-section-title rl-width-fill rl-text-s rl-font-bold rl-text-uppercase ms-text-muted">Recent</h2>
                        ${A(s&&!this._confirmingClear,()=>c`<wa-button size="s" @click=${this._handleAskClear}>Clear</wa-button>`)}
                    </div>
                    ${A(s&&this._confirmingClear,()=>c`
                        <div class="rl-column rl-gap-s rl-padding-x-l rl-padding-y-s">${nm(this._handleCancelClear,this._handleClear,"s")}</div>
                    `)}
                    ${A(e,()=>c`<ms-scan-status></ms-scan-status>`)}
                    ${A(t.length>0,()=>c`<ms-recent-list class="rl-height-fill" .rows=${t} ?compact=${this._compact.matches} stay></ms-recent-list>`)}
                </section>
            </div>
        `}};vm([D()],Ra.prototype,"_confirmingClear",2);Ra=vm([E("ms-player-page")],Ra);const su=new WeakSet;function Ul(t){if(!(t.reveal===void 0||su.has(t)))return su.add(t),t.reveal}function Hl(t,e){if(!t||!e)return;const s=t.getBoundingClientRect(),{top:i,bottom:r}=e.getBoundingClientRect();i>=s.top&&r<=s.bottom||(t.scrollTop+=i-s.top-(s.height-(r-i))/2)}var e5=Object.defineProperty,s5=Object.getOwnPropertyDescriptor,Yl=(t,e,s,i)=>{for(var r=i>1?void 0:i?s5(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&e5(e,s,r),r};const i5=[{label:"+ New playlist",run:()=>Us("playlist")}];let Kr=class extends M{constructor(){super(...arguments),this.route={page:"playlists"},this._playlists=new $(this,Ae),this._inputs=new $(this,ji),this._connection=new $(this,Bt),this._compact=new Cs(this,Fi)}get _playlistId(){return this.route.playlistId}updated(t){if(this._connection.value==="connected"&&m.dispatch(fi()),!t.has("route")||this.route.playlistId!==void 0)return;const e=Ul(this.route);e!==void 0&&Hl(this._body,this.querySelector(`[data-playlist="${CSS.escape(e)}"]`))}_handleOpen(t){const e=t.target;if(e.closest("ms-list-actions"))return;const s=e.closest(".ms-row")?.dataset.playlist;s&&(t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0||(t.preventDefault(),el(te(s),this._playlistId===void 0?0:1)))}_handleBack(){Ei(te())}_handleConnect(){Us("dropbox")}render(){const t=this._playlistId;if(this._compact.matches)return t===void 0?this._renderList():this._renderOpen(t);const e=t!==void 0;return c`
            <div class="ms-playlists rl-row rl-nowrap">
                <div class=${T({"ms-column":e,"rl-width-fill":!e,"rl-height-fill":!0})}>${this._renderList()}</div>
                ${e?c`<div class="rl-width-fill rl-height-fill">${this._renderOpen(t)}</div>`:x}
            </div>
        `}_renderOpen(t){const e=this._playlists.value.find(s=>s.id===t);return e?this._renderPlaylist(e):this._renderMissing()}_renderList(){const t=this._playlists.value,e=t.length===1;return c`
            <div class="ms-playlists rl-column">
                ${A(this._playlistId===void 0,()=>Rt({title:"Playlists"}))}
                <div class="ms-playlists-body rl-column rl-gap-0 rl-height-fill rl-scroll">
                    <div class="ms-nav-list" role="list" @click=${this._handleOpen}>
                        ${Ct(t,s=>s.id,s=>this._renderRow(s))}
                    </div>
                    ${A(e,()=>Ze("No playlists",i5))}
                </div>
            </div>
        `}_renderRow(t){const e=ft(t),s=t.entries.length,i=t.id===this._playlistId;return c`
            <div
                class=${T({"ms-row":!0,"ms-nav-row":!0,"ms-playlist-row":!0,"ms-row--open":i,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-l":!0})}
                role="listitem"
                aria-current=${i?"true":x}
                data-playlist=${t.id}
            >
                <span class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class=${T({"ms-row-lead":!0,"ms-row-icon":!0,"ms-row-heart--on":e})}>${e?Ni:Bi}</span>
                    <a class="ms-row-main rl-text-truncate rl-width-fill" href=${jt(te(t.id))}>${t.name}</a>
                </span>
                <span class="ms-row-meta rl-row rl-nowrap rl-gap-xs ms-text-muted">
                    <span class="ms-playlist-count" aria-label="${s.toLocaleString()} ${s===1?"item":"items"}">${s.toLocaleString()}</span>
                    <span class="ms-row-icon">${be}</span>
                </span>
                <ms-list-actions .list=${{kind:"playlist",playlistId:t.id}} label=${t.name}></ms-list-actions>
            </div>
        `}_renderPlaylist(t){this._inputs.value;const e=ft(t),{entries:s}=t,i=m.getState(),r=s.some(o=>{const a=rt(i,o.ref);return!a.available&&a.reason==="not-connected"}),n=Rt({back:{label:"Playlists",path:te()},title:t.name,menu:{kind:"playlist",playlistId:t.id}});return t.entries.length===0?c`
                <div class="ms-playlists rl-column">
                    ${n}
                    <div class="rl-column rl-height-fill rl-scroll">${Ze(e?"No favorites":"Nothing in this playlist")}</div>
                </div>
            `:c`
            <div class="ms-playlists rl-column">
                ${n}
                <div class="rl-height-fill rl-scroll">
                    ${A(r&&this._connection.value!=="restoring",()=>c`
                        <div class="ms-notice rl-row rl-nowrap rl-gap-m rl-padding-m rl-radius-m ms-radio-notice" role="status">
                            <span class="rl-text-m rl-width-fill">Some tracks here are in your Dropbox, which isn’t connected.</span>
                            <wa-button size="s" @click=${this._handleConnect}>Connect</wa-button>
                        </div>
                    `)}
                    <ms-item-list
                        .items=${s}
                        .context=${$i(t)}
                        .from=${dm(t)}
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
        `}};Yl([f({attribute:!1})],Kr.prototype,"route",2);Yl([z(".ms-playlists-body")],Kr.prototype,"_body",2);Kr=Yl([E("ms-playlists-page")],Kr);var r5=Object.defineProperty,n5=Object.getOwnPropertyDescriptor,jn=(t,e,s,i)=>{for(var r=i>1?void 0:i?n5(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&r5(e,s,r),r};const o5=[{label:"Search stations",run:Yf},{label:"Add URL…",run:()=>Us("station")}];let Ci=class extends M{constructor(){super(...arguments),this.route={page:"radio"},this.compact=!1,this._stations=new $(this,bl)}updated(t){if(!t.has("route"))return;const e=Ul(this.route);e!==void 0&&this._reveal(e)}async _reveal(t){await Promise.all([...this.querySelectorAll("ms-station-list")].map(e=>e.updateComplete)),Hl(this._body,this.querySelector(`.ms-row[data-ref="${CSS.escape(t)}"]`))}render(){const{favorites:t,others:e,context:s}=this._stations.value;return c`
            <div class="ms-radio rl-column">
                ${Rt({title:"Radio"})}
                <div class="ms-radio-body rl-column rl-gap-l rl-padding-y-m rl-height-fill rl-scroll">
                    ${t.length+e.length>0?c`
                            ${this._renderSection("favorites","Favorites",t,s)}
                            ${this._renderSection("yours",t.length>0?"Other stations":"Your stations",e,s)}
                        `:Ze("No radio stations",o5)}
                </div>
            </div>
        `}_renderSection(t,e,s,i){return s.length===0?x:c`
            <section class="rl-column rl-gap-xs" aria-labelledby="ms-radio-${t}">
                <h2 id="ms-radio-${t}" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted rl-padding-x-l">
                    ${e} · ${s.length.toLocaleString()}
                </h2>
                <ms-station-list .stations=${s} .context=${i} ?compact=${this.compact}></ms-station-list>
            </section>
        `}};jn([f({attribute:!1})],Ci.prototype,"route",2);jn([f({type:Boolean})],Ci.prototype,"compact",2);jn([z(".ms-radio-body")],Ci.prototype,"_body",2);Ci=jn([E("ms-radio-source")],Ci);const a5="https://all.api.radio-browser.info/json/servers",l5=100,c5=100,d5=1e4;class Wr extends Error{constructor(){super("No server of the station directory answered."),this.name="DirectoryUnavailableError"}}class u5{constructor(e){this._deps=e}async stations(e){const s=new URLSearchParams({hidebroken:"true",is_https:"true",order:"votes",reverse:"true",limit:String(l5)});e.name&&s.set("name",e.name),e.country&&s.set("countrycode",e.country),e.genre&&(s.set("tag",e.genre),s.set("tagExact","true")),e.language&&(s.set("language",e.language),s.set("languageExact","true"));const i=await this._get("/json/stations/search",s);return f5(i)}async countries(){const e=await this._get("/json/countries",new URLSearchParams({hidebroken:"true",order:"name"}));return Po(e,"iso_3166_1").filter(s=>/^[A-Z]{2}$/.test(s.key))}async genres(){return Po(await this._get("/json/tags",iu()),"name")}async languages(){return Po(await this._get("/json/languages",iu()),"name")}async _get(e,s){const i=await this._serverList(),r=this._preferred&&i.includes(this._preferred)?[this._preferred,...i.filter(n=>n!==this._preferred)]:i;for(const n of r){const o=await this._fetchJson(`https://${n}${e}?${s}`);if(o!==void 0)return this._preferred=n,o}throw new Wr}_serverList(){return this._servers??=this._fetchJson(a5).then(e=>{const s=Array.isArray(e)?[...new Set(e.map(i=>i?.name).filter(h5))]:[];if(s.length===0)throw new Wr;return p5(s,this._deps.random??Math.random)}),this._servers.catch(()=>{this._servers=void 0}),this._servers}async _fetchJson(e){try{const s=await this._deps.fetch(e,{signal:AbortSignal.timeout(d5)});return s.ok?await s.json():void 0}catch{return}}}function iu(){return new URLSearchParams({hidebroken:"true",order:"stationcount",reverse:"true",limit:String(c5)})}function h5(t){return typeof t=="string"&&/^[a-z0-9-]+\.api\.radio-browser\.info$/.test(t)}function p5(t,e){const s=[...t];for(let i=s.length-1;i>0;i--){const r=Math.floor(e()*(i+1));[s[i],s[r]]=[s[r],s[i]]}return s}function Po(t,e){return Array.isArray(t)?t.flatMap(s=>{const i=s??{},r=typeof i[e]=="string"?i[e].trim():"",n=typeof i.stationcount=="number"?i.stationcount:0;return r&&n>0?[{key:r,count:n}]:[]}):[]}function f5(t){if(!Array.isArray(t))return[];const e=new Set;return t.flatMap(s=>{const i=m5(s);return!i||e.has(i.id)?[]:(e.add(i.id),[i])})}const Ie=t=>typeof t=="string"?t.trim():"";function ru(t){return[...new Set(Ie(t).toLowerCase().split(",").map(e=>e.trim()).filter(Boolean))]}function m5(t){const e=t??{},s=Ie(e.stationuuid),i=ui(Ie(e.url_resolved));if(!s||e.lastcheckok!==1||i?.protocol!=="https:")return;const r=Ie(e.countrycode).toUpperCase(),n=Ie(e.codec),o=typeof e.bitrate=="number"&&e.bitrate>0?e.bitrate:void 0,a=ui(Ie(e.homepage)),[l]=ru(e.language);return{id:s,name:Ie(e.name)||i.hostname,streams:[i.href],isHls:e.hls===1||ua(i),source:"directory",directoryId:s,.../^[A-Z]{2}$/.test(r)?{country:r}:{},tags:ru(e.tags),...l?{language:l}:{},...n&&n.toUpperCase()!=="UNKNOWN"?{codec:n}:{},...o?{bitrate:o}:{},...a?{homepage:a.href}:{}}}let nu;function ou(){return nu??=new u5({fetch:(t,e)=>fetch(t,e)}),nu}var v5=Object.defineProperty,g5=Object.getOwnPropertyDescriptor,ns=(t,e,s,i)=>{for(var r=i>1?void 0:i?g5(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&v5(e,s,r),r};const w5=400,Ro=new Map;function au(t,e){let s=Ro.get(t);return s||(s=e(),Ro.set(t,s),s.catch(()=>Ro.delete(t))),s}const br={countries:"Countries",genres:"Genres",languages:"Languages"};function Ma(t){return t.charAt(0).toUpperCase()+t.slice(1)}function y5(t){return[t.genre&&Ma(t.genre),t.country&&Oi(t.country),t.language&&Ma(t.language)].filter(Boolean).join(" · ")}function b5(t){if(t.view==="find")return{label:"Radio",path:ai()};if(t.view==="stations"){const e=Object.keys(t.filter),s=e.length!==1?void 0:e[0]==="country"?"countries":e[0]==="genre"?"genres":"languages";if(s)return{label:br[s],path:Be({view:"list",list:s})}}return{label:"Find stations online",path:Be({view:"find"})}}function _5(){return ih().get("q")?.trim()??""}let xe=class extends M{constructor(){super(...arguments),this.view={view:"find"},this.compact=!1,this._typed="",this._query="",this._stations={state:"idle"},this._list={state:"idle"},this._kept=new $(this,Fs),this._repick={handleEvent:t=>this._handleRepick(t),capture:!0},this._request=0}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._searchTimer)}willUpdate(t){t.has("view")&&this._open()}_open(){clearTimeout(this._searchTimer);const{view:t}=this;switch(t.view){case"find":this._query=_5(),this._typed=this._query,this._search(this._query);break;case"list":this._loadList(t.list);break;case"stations":this._loadStations(t.filter);break}}_search(t){t?this._loadStations({name:t}):(this._request+=1,this._stations={state:"idle"})}async _loadStations(t){const e=++this._request;this._stations={state:"loading"};try{const s=await au(`stations:${JSON.stringify(t)}`,()=>ou().stations(t));if(e!==this._request)return;m.dispatch(dd(s)),this._stations={state:"done",value:s}}catch(s){if(!(s instanceof Wr))throw s;e===this._request&&(this._stations={state:"unavailable"})}}async _loadList(t){const e=++this._request;this._list={state:"loading"};try{const s=ou(),i=await au(`list:${t}`,()=>t==="countries"?s.countries():t==="genres"?s.genres():s.languages());e===this._request&&(this._list={state:"done",value:i})}catch(s){if(!(s instanceof Wr))throw s;e===this._request&&(this._list={state:"unavailable"})}}_handleInput(t){this._typed=t.target.value??"";const e=this._typed.trim();e!==this._query&&(this._query=e,clearTimeout(this._searchTimer),this._searchTimer=setTimeout(()=>this._sendSearch(),w5))}_handleKeydown(t){t.key==="Enter"&&(clearTimeout(this._searchTimer),this._sendSearch())}_sendSearch(){const t=this._query,e=Be({view:"find"})+(t?`?${new URLSearchParams({q:t})}`:"");history.replaceState(history.state,"",jt(e)),this._search(t)}_handleWay(t){const e=t.currentTarget.dataset.list;H(Be({view:"list",list:e}),{dive:!0})}_handleEntry(t){const e=t.currentTarget.dataset.key??"";if(this.view.view!=="list"||!e)return;const s=this.view.list==="countries"?{country:e}:this.view.list==="genres"?{genre:e}:{language:e};H(Be({view:"stations",filter:s}),{dive:!0})}_handleRepick(t){const e=t.target.closest(".ms-row")?.dataset.ref;if(!e||this._stations.state!=="done")return;const s=this._stations.value.find(i=>Ri(i.id)===e);s&&m.getState().radio.found[s.id]===void 0&&m.dispatch(dd([s]))}_handleRetry(){this._open()}render(){const{view:t}=this,e=t.view==="find"?"Find stations online":t.view==="list"?br[t.list]:y5(t.filter);return c`
            <div class="ms-radio rl-column">
                ${Rt({back:b5(t),title:e})}
                <div class="ms-radio-body rl-column rl-gap-l rl-padding-y-m rl-height-fill rl-scroll">
                    ${t.view==="find"?this._renderFind():t.view==="list"?this._renderList():this._renderStations()}
                    <p class="rl-text-m ms-text-muted rl-padding-x-l">
                        ${t.view==="find"?"Searching sends what you type to radio-browser.info, a free directory of stations kept by volunteers.":"This list comes from radio-browser.info, a free directory of stations kept by volunteers."}
                    </p>
                </div>
            </div>
        `}_renderFind(){return c`
            <div class="rl-column rl-gap-m rl-padding-x-l">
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
                    <span slot="start" class="ms-top-search-icon">${yi}</span>
                </wa-input>
                <div class="ms-directory-ways rl-row rl-gap-s" role="list" aria-label="Browse the directory">
                    ${Object.keys(br).map(t=>c`
                        <button class="ms-show-all rl-row rl-nowrap rl-gap-xs" role="listitem" data-list=${t} @click=${this._handleWay}>
                            ${br[t]} ${be}
                        </button>
                    `)}
                </div>
            </div>
            ${this._query?c`
                    <section class="rl-column rl-gap-xs" aria-labelledby="ms-directory-results">
                        <h2 id="ms-directory-results" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted rl-padding-x-l">Results</h2>
                        ${this._renderAnswer(this._stations,t=>this._renderResults(t,`No stations called “${this._query}”.`))}
                    </section>
                `:x}
        `}_renderList(){return this._renderAnswer(this._list,t=>{if(t.length===0)return c`<p class="ms-text-muted rl-padding-x-l">The directory lists none.</p>`;const e=this.view.view==="list"&&this.view.list==="countries",s=t.map(i=>({...i,name:e?Oi(i.key):Ma(i.key)}));return e&&s.sort((i,r)=>i.name.localeCompare(r.name)),c`
                <div class="ms-nav-list" role="list">
                    ${Ct(s,i=>i.key,i=>c`
                        <button class="ms-row ms-nav-row rl-row rl-nowrap rl-gap-m rl-padding-x-l" role="listitem" data-key=${i.key} @click=${this._handleEntry}>
                            <span class="ms-row-main rl-text-truncate rl-width-fill">${i.name}</span>
                            <span class="ms-row-icon ms-text-muted">${be}</span>
                        </button>
                    `)}
                </div>
            `})}_renderStations(){return this._renderAnswer(this._stations,t=>this._renderResults(t,"The directory has no stations here that play in a browser."))}_renderResults(t,e){if(t.length===0)return c`<p class="ms-text-muted rl-padding-x-l">${e}</p>`;const s=new Map(this._kept.value.map(r=>[r.id,r])),i=t.map(r=>s.get(r.id)??gl(r,!1));return c`<ms-station-list .stations=${i} ?compact=${this.compact} results @click=${this._repick} @ms-row-menu=${this._repick}></ms-station-list>`}_renderAnswer(t,e){switch(t.state){case"idle":return x;case"loading":return c`
                    <div class="rl-column rl-align-center rl-padding-y-xl" role="status" aria-label="Asking the directory">
                        <wa-spinner class="ms-page-spinner"></wa-spinner>
                    </div>
                `;case"unavailable":return c`
                    <div class="ms-notice ms-notice--danger rl-column rl-gap-m rl-padding-m rl-radius-m ms-radio-notice" role="alert">
                        <p>The station directory isn’t answering. Check your connection, or try again later. Your stations still play.</p>
                        <div><wa-button size="s" @click=${this._handleRetry}>Try again</wa-button></div>
                    </div>
                `;case"done":return e(t.value)}}};ns([f({attribute:!1})],xe.prototype,"view",2);ns([f({type:Boolean})],xe.prototype,"compact",2);ns([D()],xe.prototype,"_typed",2);ns([D()],xe.prototype,"_query",2);ns([D()],xe.prototype,"_stations",2);ns([D()],xe.prototype,"_list",2);xe=ns([E("ms-station-directory")],xe);function $5(t,e){const s=we(e).split(/\s+/).filter(Boolean);return s.length===0?[]:t.filter(i=>{const r=hl([i.name,i.subtitle,...i.tags,i.country&&Oi(i.country)]);return s.every(n=>r.includes(n))})}function x5(t,e){const s=we(e).split(/\s+/).filter(Boolean);return s.length===0?[]:t.filter(i=>{const r=we([i.title,i.artist,i.channel].filter(Boolean).join(`
`));return s.every(n=>r.includes(n))})}const Oa=200;function lu(t){return t.slice(0,Oa)}function C5(t){const e=we(t.query).split(/\s+/).filter(Boolean),s=i=>e.length>0&&e.every(r=>we(i).includes(r));return{dropbox:k5(t.dropbox,t.query,e.length>0),radio:{matches:$5(t.stations,t.query)},youtube:{matches:x5(t.videos,t.query)},playlists:{matches:t.playlists.filter(i=>s(i.name))}}}function k5({connection:t,scan:e,tracks:s},i,r){if(t!=="connected"&&t!=="restoring")return;let n="loading";return t==="connected"&&e==="done"?n="done":t==="connected"&&e==="error"&&(n="failed"),{matches:r?hw(s,i):[],state:n}}function S5(t){return t.map(e=>ct(e.id))}var L5=Object.defineProperty,A5=Object.getOwnPropertyDescriptor,gm=(t,e,s,i)=>{for(var r=i>1?void 0:i?A5(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&L5(e,s,r),r};const T5={loading:"Loading your library…",failed:"Couldn’t list your Dropbox library.",done:void 0};let Ia=class extends M{constructor(){super(...arguments),this.compact=!1,this._query=new $(this,b3),this._connection=new $(this,Bt),this._tracks=new $(this,$s),this._scan=new $(this,On),this._stations=new $(this,Fs),this._videos=new $(this,Kt),this._playlists=new $(this,Ae)}updated(){this._connection.value==="connected"&&m.dispatch(fi())}_search(){return C5({query:this._query.value,dropbox:{connection:this._connection.value,scan:this._scan.value.status,tracks:this._tracks.value},stations:this._stations.value,videos:this._videos.value,playlists:this._playlists.value})}_handleBackdropClick(t){t.target===t.currentTarget&&jr()}_handleKeydown(t){t.key==="Escape"&&jr()}_handleOpenPlaylist(t){const e=t.currentTarget.dataset.playlist;e&&H(te(e))}render(){const t=this._query.value.trim();return c`
            <div class="ms-search-overlay" @click=${this._handleBackdropClick} @keydown=${this._handleKeydown}>
                <div class="ms-search-panel rl-column rl-gap-xl rl-padding-y-m rl-scroll" role="region" aria-label="Search results">
                    ${t?this._renderResults():c`
                        <p class="ms-text-muted rl-padding-x-l">Search your music, stations, videos and playlists.</p>
                    `}
                </div>
            </div>
        `}_renderResults(){const{dropbox:t,radio:e,youtube:s,playlists:i}=this._search(),r=[...t?[{id:"dropbox",title:"Dropbox",refs:S5(t.matches),followsFolder:!0,note:T5[t.state]}]:[],{id:"radio",title:"Radio",refs:e.matches.map(o=>o.ref)},{id:"youtube",title:"YouTube",refs:s.matches.map(o=>o.ref)}];return r.every(o=>o.refs.length===0&&!o.note)&&i.matches.length===0?c`<p class="ms-text-muted rl-padding-x-l" role="status">Nothing matches “${this._query.value.trim()}”.</p>`:c`
            ${r.map(o=>this._renderItemGroup(o))}
            ${A(i.matches.length>0,()=>this._renderPlaylists(i.matches))}
        `}_renderGroup(t,e,s,i){const r=s>Oa;return c`
            <section class="rl-column rl-gap-xs" aria-labelledby="ms-results-${t}">
                <h2 id="ms-results-${t}" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted rl-padding-x-l">
                    ${s>0?`${e} · ${s.toLocaleString()}`:e}
                </h2>
                ${i}
                ${A(r,()=>c`
                    <p class="rl-text-m ms-text-muted rl-padding-x-l" role="status">
                        Showing ${Oa.toLocaleString()} of ${s.toLocaleString()}. Type more to narrow it.
                    </p>
                `)}
            </section>
        `}_renderItemGroup(t){const{id:e,title:s,refs:i,note:r}=t;if(i.length===0&&!r)return x;const n=t.followsFolder?null:{kind:"list",refs:i},o=c`
            ${A(r,a=>c`<p class="rl-text-m ms-text-muted rl-padding-x-l" role="status">${a}</p>`)}
            ${A(i.length>0,()=>c`
                <ms-item-list
                    search
                    .items=${lu(i).map(a=>({ref:a}))}
                    .context=${n}
                    ?compact=${this.compact}
                ></ms-item-list>
            `)}
        `;return this._renderGroup(e,s,i.length,o)}_renderPlaylists(t){const e=c`
            <div class="ms-nav-list" role="list">
                ${Ct(lu(t),s=>s.id,s=>c`
                    <button class="ms-row ms-nav-row ms-playlist-row rl-row rl-nowrap rl-gap-m rl-padding-x-l" role="listitem" data-playlist=${s.id} @click=${this._handleOpenPlaylist}>
                        <span class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                            <span class="ms-row-lead ms-row-icon">${ft(s)?Ni:Bi}</span>
                            <span class="rl-column rl-width-fill">
                                <span class="ms-row-main rl-text-truncate">${s.name}</span>
                                <span class="rl-text-s rl-text-truncate ms-text-muted">${kl(s)}</span>
                            </span>
                        </span>
                        <span class="ms-row-icon">${be}</span>
                    </button>
                `)}
            </div>
        `;return this._renderGroup("playlists","Playlists",t.length,e)}};gm([f({type:Boolean})],Ia.prototype,"compact",2);Ia=gm([E("ms-search-overlay")],Ia);var E5=Object.defineProperty,P5=Object.getOwnPropertyDescriptor,ql=(t,e,s,i)=>{for(var r=i>1?void 0:i?P5(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&E5(e,s,r),r};const R5=150;function M5(t){const e=t.composedPath()[0];return e instanceof HTMLElement&&(e.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(e.tagName))}let Xr=class extends M{constructor(){super(...arguments),this.compact=!1,this._open=new $(this,pf),this._newBuild=new $(this,Yh),this._title=new $(this,P3),this._wasOpen=!1,this._handleShortcut=t=>{t.key!=="/"||t.metaKey||t.ctrlKey||t.altKey||M5(t)||(t.preventDefault(),this._handleOpen())}}connectedCallback(){super.connectedCallback(),document.addEventListener("keydown",this._handleShortcut)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this._handleShortcut),clearTimeout(this._debounce)}updated(t){super.updated(t);const e=this._open.value;this._wasOpen&&!e&&this._field&&(clearTimeout(this._debounce),this._field.blur(),this._field.value=""),this._wasOpen=e}_handleOpen(){const t=this._field;t&&(t.hidden=!1,t.focus())}_handleFocus(){zd()}_handleInput(t){const e=t.target.value??"";zd(),clearTimeout(this._debounce),this._debounce=setTimeout(()=>m.dispatch(w3(e)),R5)}_handleKeydown(t){t.key==="Escape"&&(t.preventDefault(),jr())}_handleClose(){jr()}_handleBack(){const t=this._title.value?.back;t&&Ei(t.path)}_handleSettings(){H(Lv(),{dive:!0})}render(){const t=this._open.value,e=this._title.value,s=this._newBuild.value;return c`
            <header class="ms-top-bar rl-row rl-nowrap rl-gap-s rl-padding-x-l rl-padding-y-s">
                ${A(!t&&e?.back,i=>c`
                    <button class="ms-icon-btn ms-back-btn" aria-label="Back to ${i.label}" @click=${this._handleBack}>${Vb}</button>
                `)}
                ${A(!t,()=>c`
                    <div class="ms-top-heading rl-row rl-nowrap rl-gap-xs rl-width-fill">
                        <h1 class="ms-top-title rl-text-xl rl-font-bold rl-text-truncate">${e?.text??x}</h1>
                        ${A(e?.menu,i=>c`<ms-list-actions class="ms-top-menu" .list=${i} label=${e?.text??""}></ms-list-actions>`)}
                    </div>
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
                    <span slot="start" class="ms-top-search-icon">${yi}</span>
                </wa-input>
                ${t?c`
                        <button class="ms-icon-btn ms-top-bar-btn" aria-label="Close search" @click=${this._handleClose}>${re}</button>
                    `:c`
                        <button class="ms-icon-btn ms-top-bar-btn" aria-label="Search everything" aria-keyshortcuts="/" @click=${this._handleOpen}>${yi}</button>
                        <button
                            class="ms-icon-btn ms-top-bar-btn ms-settings-btn"
                            aria-label=${s?"Settings, a new version is available":"Settings"}
                            @click=${this._handleSettings}
                        >
                            ${Nb}
                            ${A(s,()=>c`<span class="ms-settings-badge" aria-hidden="true"></span>`)}
                        </button>
                    `}
            </header>
        `}};ql([f({type:Boolean})],Xr.prototype,"compact",2);ql([z(".ms-top-search")],Xr.prototype,"_field",2);Xr=ql([E("ms-top-bar")],Xr);function wm({id:t,connected:e}){return c`
        <section class="ms-card rl-column rl-gap-m rl-padding-l rl-radius-m" aria-labelledby="${t}-title">
            <div class="rl-row rl-justify-between rl-gap-m">
                <strong id="${t}-title">Dropbox</strong>
                ${e?c`<span class="rl-row rl-gap-s rl-nowrap"><span class="ms-status-dot" aria-hidden="true"></span>Connected</span>`:x}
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
                <p class="rl-text-m ms-text-muted">${gs} sees only its own folder, Apps › ${Fe}, and nothing else in your Dropbox.</p>
                <p class="rl-text-m ms-text-muted">No ${gs} account: your data stays on your devices and in your Dropbox. Radio and YouTube work without it.</p>
            </div>
            ${e??c`<ms-connect-actions></ms-connect-actions>`}
        </section>
    `}var O5=Object.defineProperty,I5=Object.getOwnPropertyDescriptor,Ui=(t,e,s,i)=>{for(var r=i>1?void 0:i?I5(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&O5(e,s,r),r};let Ls=class extends M{constructor(){super(...arguments),this._checking=!1,this._checkCount=0}_handleUrlInput(){this._checkCount+=1,this._checking=!1,this._failure=void 0}async _handleSubmit(t){t.preventDefault();const e=this._urlInput?.value??"";if(!e.trim()||this._checking)return;const s=++this._checkCount;this._checking=!0,this._failure=void 0;const i=await Wf(e,Gf());s===this._checkCount&&(this._checking=!1,i.ok?this._add(i):this._failure={reason:i.reason,stream:i.stream})}_handleAddAnyway(){const t=this._failure?.stream;t&&this._add(t)}_handleDismiss(){this._failure=void 0}_add(t){const e=this._nameInput?.value?.trim()??"",s=ui(t.streamUrl),i=e||(s?Xw(s):t.streamUrl),r=m.dispatch(cy({name:i,streamUrl:t.streamUrl,isHls:t.isHls}));this._failure=void 0,this._urlInput&&(this._urlInput.value=""),this._nameInput&&(this._nameInput.value=""),this.isConnected&&(m.dispatch(tt()),Ti(ai(),Ri(r.payload.id)))}render(){return c`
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
                ${this._failure?this._renderFailure(this._failure):x}
                <div class="rl-row rl-gap-m">
                    <wa-button type="submit" variant="brand" ?loading=${this._checking}>Add station</wa-button>
                    ${this._checking?c`<span class="rl-text-m ms-text-muted" role="status">Checking the stream…</span>`:x}
                </div>
            </form>
        `}_renderFailure(t){return c`
            <div class="ms-notice ms-notice--danger rl-column rl-gap-m rl-padding-m rl-radius-m" role="alert">
                <p>${D_[t.reason]}</p>
                <div class="rl-row rl-gap-m">
                    ${t.stream?c`<wa-button size="s" @click=${this._handleAddAnyway}>Add anyway</wa-button>`:x}
                    <wa-button size="s" appearance="plain" @click=${this._handleDismiss}>Dismiss</wa-button>
                </div>
            </div>
        `}};Ui([D()],Ls.prototype,"_checking",2);Ui([D()],Ls.prototype,"_failure",2);Ui([z(".ms-add-station-url")],Ls.prototype,"_urlInput",2);Ui([z(".ms-add-station-name")],Ls.prototype,"_nameInput",2);Ls=Ui([E("ms-add-station")],Ls);const z5="https://www.youtube.com/oembed",F5=8e3;function ym(t,e){return bm(wl(t),e)}async function D5(t,e){const s=await bm(ty(t),e);return!s.ok&&s.reason==="not-embeddable"?{ok:!1,reason:"not-found"}:s}async function bm(t,e=(s,i)=>fetch(s,i)){const s=`${z5}?format=json&url=${encodeURIComponent(t)}`;let i;try{i=await e(s,{signal:AbortSignal.timeout(F5)})}catch(a){if(a instanceof TypeError||a instanceof DOMException)return{ok:!1,reason:"unreachable"};throw a}if(i.status===401)return{ok:!1,reason:"not-embeddable"};if(i.status===404||i.status===403||i.status===400)return{ok:!1,reason:"not-found"};if(!i.ok)return{ok:!1,reason:"unreachable"};let r;try{r=await i.json()}catch(a){if(a instanceof SyntaxError)return{ok:!1,reason:"unreachable"};throw a}const{title:n,author_name:o}=r??{};return typeof n!="string"||n.trim()===""?{ok:!1,reason:"unreachable"}:{ok:!0,info:{title:n.trim(),channel:typeof o=="string"?o.trim():""}}}class _m extends Error{constructor(){super("YouTube’s player gave no videos for the playlist."),this.name="PlaylistReadError"}}const B5=15e3,N5=4e3,V5=5,cu=100;async function j5(t,e){const s=await e.loadApi(),i=await U5(s,e.createFrame());try{for(let r=0;r<V5;r+=1){i.cuePlaylist({listType:"playlist",list:t,index:r});const n=await H5(i);if(n)return n}throw new _m}finally{i.destroy()}}function U5(t,e){return new Promise((s,i)=>{const r=setTimeout(()=>i(new ml),B5),n=new t.Player(e,{events:{onReady:()=>{clearTimeout(r),s(n)},onStateChange:()=>{},onError:()=>{}}})})}function H5(t){return new Promise(e=>{let s=0;const i=setInterval(()=>{s+=cu;const n=t.getPlaylist();n&&n.length>0?r(n):s>=N5&&r(void 0)},cu);function r(n){clearInterval(i),e(n)}})}const Y5=new Set(["official","music","video","videoclip","clip","lyric","lyrics","audio","visualizer","visualiser","hd","hq","uhd","4k","8k","1080p","720p","remaster","remastered","mv","m/v","with","explicit","full","version"]),q5=/\([^()]*\)|\[[^\[\]]*\]|【[^【】]*】/g,$m=[" - "," – "," — "],xm=" | ";function du(t){const e=t.toLowerCase().split(/[\s,/&+]+/).filter(Boolean);return e.length>0&&e.every(s=>Y5.has(s)||/^(?:19|20)\d{2}$/.test(s))}function K5(t){let e=t.replace(q5,s=>du(s.slice(1,-1))?"":s);for(const s of[xm,...$m]){const i=e.lastIndexOf(s);i>0&&du(e.slice(i+s.length))&&(e=e.slice(0,i))}return e.replace(/\s+/g," ").trim()}function uu(t){const e=t.replace(/\s+-\s+Topic$/i,"").replace(/(?<=\S)VEVO$/i,"").trim();return e===""?void 0:e}function hu(t,e){for(const s of e){const i=t.indexOf(s);if(i<=0)continue;const r=t.slice(0,i).trim(),n=t.slice(i+s.length).trim();if(r&&n)return{left:r,right:n}}}function Cm(t,e){const s=K5(t);if(s==="")return{title:t.trim(),artist:uu(e)};const i=hu(s,$m)??hu(s,[xm]);return i?{title:i.right,artist:i.left}:{title:s,artist:uu(e)}}const W5=/^[A-Za-z0-9_-]{11}$/,km=/^[A-Za-z0-9_-]{2,64}$/,X5="RD",G5="RDCLAK5uy_",J5=new Set(["youtube.com","www.youtube.com","m.youtube.com","music.youtube.com","youtube-nocookie.com","www.youtube-nocookie.com"]),Z5="youtu.be",Q5=new Set(["shorts","embed","live","v"]);function t8(t){const e=s8(t.trim());if(!e)return{kind:"unknown"};const s=e.pathname.split("/").filter(Boolean);if(e.hostname===Z5)return Mo(s[0],e);if(!J5.has(e.hostname))return{kind:"unknown"};const[i,r]=s;return i==="watch"?e.searchParams.has("v")?Mo(e.searchParams.get("v")??void 0,e):{kind:"unknown"}:i!==void 0&&Q5.has(i)?Mo(r,e):i==="playlist"?e8(e.searchParams.get("list")??void 0):i==="channel"||i==="c"||i==="user"||i?.startsWith("@")?{kind:"channel"}:{kind:"unknown"}}function Sm(t){return t.startsWith(X5)}function Lm(t){return Sm(t)&&!t.startsWith(G5)}function Mo(t,e){if(t===void 0||!W5.test(t))return{kind:"unknown"};const s=e.searchParams.get("list");return s!==null&&Lm(s)&&km.test(s)?{kind:"playlist",listId:s}:{kind:"video",id:t}}function e8(t){return t!==void 0&&km.test(t)?{kind:"playlist",listId:t}:{kind:"unknown"}}function s8(t){if(t)for(const e of[t,`https://${t}`])try{const s=new URL(e);if(s.protocol==="http:"||s.protocol==="https:")return s}catch(s){if(!(s instanceof TypeError))throw s}}const Gr=50,i8=6,r8="YouTube playlist";async function n8(t,e,s){const i=await D5(t,s.fetchFn);if(!i.ok&&i.reason==="unreachable")return{ok:!1,reason:"unreachable"};if(!i.ok&&!Sm(t))return{ok:!1,reason:"playlist-not-found"};const r=Lm(t);let n;try{n=await s.readIds(t)}catch(y){if(y instanceof _m)return{ok:!1,reason:"playlist-unreadable"};if(y instanceof oa||y instanceof ml)return{ok:!1,reason:"unreachable"};throw y}const o=a8(n),a=o.slice(0,Gr),l=new Map(e.map(y=>[y.id,y])),d=a.filter(({id:y})=>!l.has(y));let h=0;const u=new Map;await l8(d,i8,async({id:y})=>{u.set(y,await ym(y,s.fetchFn)),h+=1,s.progress?.(h,d.length)});const v=[],p=[];for(const{id:y,place:b}of a){const _=l.get(y);if(_){v.push({kind:"saved",id:y,place:b,video:_});continue}const S=u.get(y);if(S.ok){const{title:C,channel:k}=S.info;v.push({kind:"new",id:y,place:b,videoTitle:C,channel:k,guess:Cm(C,k)})}else{if(S.reason==="unreachable")return{ok:!1,reason:"unreachable"};p.push({id:y,place:b,reason:S.reason})}}if(v.length===0)return{ok:!1,reason:"nothing-to-add"};const g=i.ok?i.info.title:r?o8(v[0]):r8;return{ok:!0,playlist:{listId:t,title:g,mix:r,videos:v,leftOut:p,cut:o.length>Gr}}}function o8(t){const e=t.kind==="saved"?t.video.artist:t.guess.artist;return e?`Mix – ${e}`:"YouTube Mix"}function a8(t){const e=new Set,s=[];return t.forEach((i,r)=>{e.has(i)||(e.add(i),s.push({id:i,place:r+1}))}),s}async function l8(t,e,s){let i=0;async function r(){for(;i<t.length;){const n=t[i];i+=1,await s(n)}}await Promise.all(Array.from({length:Math.min(e,t.length)},r))}async function c8(t,e,s){const i=t8(t);if(i.kind==="unknown")return{ok:!1,reason:"invalid-link"};if(i.kind==="channel")return{ok:!1,reason:"channel"};if(i.kind==="playlist"){const a=await n8(i.listId,e,s);return a.ok?{ok:!0,kind:"playlist",playlist:a.playlist}:a}if(e.some(a=>a.id===i.id))return{ok:!1,reason:"already-added"};const r=await ym(i.id,s.fetchFn);if(!r.ok)return{ok:!1,reason:r.reason};const{title:n,channel:o}=r.info;return{ok:!0,kind:"video",video:{id:i.id,channel:o,videoTitle:n,guess:Cm(n,o)}}}const d8={"invalid-link":"That isn’t a YouTube video or playlist link. Paste the address of a video, like youtube.com/watch?v=… or youtu.be/…, or of a playlist, like youtube.com/playlist?list=….",channel:"That link is a channel. Open one of its videos or playlists and paste its link.","already-added":"This video is already in your list.","not-found":"YouTube has no video at that link. It may have been removed or made private.","not-embeddable":"The owner of this video doesn’t allow it to play outside YouTube, so it can’t be added.",unreachable:"Couldn’t reach YouTube to check the link. Check your connection and try again.","playlist-not-found":"YouTube has no playlist at that link. It may have been removed or made private.","playlist-unreadable":"YouTube didn’t give the videos of this playlist. Try again, or add its videos one at a time.","nothing-to-add":"None of the videos in this playlist can play outside YouTube, so there’s nothing to add."},u8={"not-embeddable":"can’t play outside YouTube","not-found":"was removed or made private"};function h8({name:t,videos:e}){return s=>{if(t.trim()){for(const i of e)s(yp(i));return s(Sl({name:t,refs:e.map(i=>Mi(i.id))}))}}}var p8=Object.defineProperty,f8=Object.getOwnPropertyDescriptor,Kl=(t,e,s,i)=>{for(var r=i>1?void 0:i?f8(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&p8(e,s,r),r};let Jr=class extends M{constructor(){super(...arguments),this._name="",this._edits=new Map}willUpdate(){this.hasUpdated||!this.playlist||(this._name=Dy(this.playlist.title))}_handleName(t){this._name=t.target.value??""}_handleEdit(t){const e=t.target,{videoId:s,field:i}=e.dataset;s===void 0||i!=="title"&&i!=="artist"||this._edits.set(s,{...this._edits.get(s),[i]:e.value??""})}_handleAdd(t){t.preventDefault();const{playlist:e}=this;if(!e)return;const s=e.videos.map(r=>this._confirmed(r)),i=m.dispatch(h8({name:this._name,videos:s}));i!==void 0&&(this.dispatchEvent(new CustomEvent("ms-playlist-added",{bubbles:!0})),Ti(te(),i))}_handleBack(){this.dispatchEvent(new CustomEvent("ms-playlist-back",{bubbles:!0}))}_confirmed(t){if(t.kind==="saved"){const{id:r,title:n,artist:o,channel:a}=t.video;return{id:r,title:n,artist:o,channel:a}}const e=this._edits.get(t.id)??{},s=(e.title??t.guess.title).trim()||t.videoTitle,i=(e.artist??t.guess.artist??"").trim();return{id:t.id,title:s,artist:i||void 0,channel:t.channel}}render(){const{playlist:t}=this;if(!t)return x;const e=t.videos.length,s=t.videos.some(i=>i.kind==="saved");return c`
            <form class="rl-column rl-gap-l" @submit=${this._handleAdd} novalidate>
                <wa-input
                    label="Playlist name"
                    autocomplete="off"
                    maxlength=${ve}
                    .value=${this._name}
                    @input=${this._handleName}
                ></wa-input>
                <p class="rl-text-m ms-text-muted">
                    ${e.toLocaleString()} ${e===1?"video":"videos"} to add. Each title and artist is made from the
                    video’s name and channel: correct them here, or later with Edit… in a video’s ⋮ menu.
                    ${A(s,()=>"A video already in your list keeps what it has.")}
                </p>
                ${A(t.mix,()=>c`
                    <p class="ms-notice rl-padding-m rl-radius-m rl-text-m">
                        This is a YouTube Mix. YouTube makes a Mix for each viewer, so its videos may differ from those you see on YouTube.
                    </p>
                `)}
                ${A(t.cut,()=>c`
                    <p class="ms-notice rl-padding-m rl-radius-m rl-text-m">This playlist has more than ${Gr} videos. Only its first ${Gr} come in.</p>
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
                            No. ${e.place} in the playlist ${u8[e.reason]} ·
                            <a class="ms-text-link" href=${wl(e.id)} target="_blank" rel="noopener noreferrer">Open on YouTube</a>
                        </li>
                    `)}
                </ul>
            </div>
        `}_renderVideo(t){const e=t.kind==="saved"?t.video.title:t.videoTitle;return c`
            <li class="rl-column rl-gap-m">
                <div class="rl-row rl-nowrap rl-gap-m ms-add-video-found">
                    <ms-cover-tile class="ms-add-video-cover" video .seed=${e} .icon=${yl(t.id)}></ms-cover-tile>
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
        `}};Kl([f({attribute:!1})],Jr.prototype,"playlist",2);Kl([D()],Jr.prototype,"_name",2);Jr=Kl([E("ms-playlist-review")],Jr);var m8=Object.defineProperty,v8=Object.getOwnPropertyDescriptor,Wt=(t,e,s,i)=>{for(var r=i>1?void 0:i?v8(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&m8(e,s,r),r};let Ft=class extends M{constructor(){super(...arguments),this._reading=!1,this._checkCount=0}_handleUrlInput(){this._checkCount+=1,this._step=void 0,this._failure=void 0}async _handleSubmit(t){t.preventDefault();const e=this._urlInput?.value??"";if(!e.trim()||this._step||this._reading)return;const s=++this._checkCount;this._step={kind:"checking"},this._failure=void 0;const i=await c8(e,by(m.getState()),{readIds:n=>this._readPlaylist(n,s),progress:(n,o)=>{s===this._checkCount&&(this._step={kind:"checking-videos",checked:n,total:o})}});if(s!==this._checkCount)return;if(this._step=void 0,!i.ok){this._failure=i.reason;return}if(i.kind==="playlist"){this._playlist=i.playlist;return}const{video:r}=i;this._found={id:r.id,videoTitle:r.videoTitle,channel:r.channel,title:r.guess.title,artist:r.guess.artist??""}}async _readPlaylist(t,e){if(e!==this._checkCount)return[];this._step={kind:"reading"},this._reading=!0;try{return await this.updateComplete,await j5(t,{loadApi:Gh,createFrame:()=>this._createReaderFrame()})}finally{this._reading=!1}}_createReaderFrame(){const t=Xh(document,"");return t.title="YouTube player reading the playlist",this._readerSlot?.replaceChildren(t),t}_handleSave(t){t.preventDefault();const e=this._found;if(!e)return;const s=(this._titleInput?.value??e.title).trim()||e.videoTitle,i=(this._artistInput?.value??e.artist).trim();m.dispatch(yp({id:e.id,title:s,artist:i||void 0,channel:e.channel})),this._found=void 0,this._urlInput&&(this._urlInput.value=""),m.dispatch(tt()),Ti(hs(Ln(i)),Mi(e.id))}_handleBack(){this._found=void 0,this._playlist=void 0}_handlePlaylistAdded(){this._playlist=void 0,m.dispatch(tt())}render(){return this._playlist?c`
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
                    <div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${d8[t]}</div>
                `)}
                <div class="rl-row rl-gap-m">
                    <wa-button type="submit" variant="brand" ?loading=${this._step!==void 0||this._reading}>Find</wa-button>
                    ${A(this._step,t=>c`<span class="rl-text-m ms-text-muted" role="status">${g8(t)}</span>`)}
                </div>
                ${A(this._reading,()=>c`<div class="ms-add-video-reader"></div>`)}
                <p class="rl-text-s ms-text-muted">
                    Videos play through YouTube. Adding one means you agree to the
                    <a class="ms-text-link" href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer">YouTube Terms of Service</a>
                    and ${gs}’s <a class="ms-text-link" href="/terms/" target="_blank" rel="noopener">Terms of Use</a>
                    and <a class="ms-text-link" href="/privacy/" target="_blank" rel="noopener">Privacy Policy</a>.
                </p>
            </form>
        `}_renderReview(t){return c`
            <form class="rl-column rl-gap-m" @submit=${this._handleSave} novalidate>
                <div class="rl-row rl-nowrap rl-gap-m ms-add-video-found">
                    <ms-cover-tile class="ms-add-video-cover" video .seed=${t.videoTitle} .icon=${yl(t.id)}></ms-cover-tile>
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
        `}};Wt([D()],Ft.prototype,"_step",2);Wt([D()],Ft.prototype,"_failure",2);Wt([D()],Ft.prototype,"_found",2);Wt([D()],Ft.prototype,"_playlist",2);Wt([D()],Ft.prototype,"_reading",2);Wt([z(".ms-add-video-url")],Ft.prototype,"_urlInput",2);Wt([z(".ms-add-video-title")],Ft.prototype,"_titleInput",2);Wt([z(".ms-add-video-artist")],Ft.prototype,"_artistInput",2);Wt([z(".ms-add-video-reader")],Ft.prototype,"_readerSlot",2);Ft=Wt([E("ms-add-video")],Ft);function g8(t){switch(t.kind){case"checking":return"Checking with YouTube…";case"reading":return"Reading the playlist…";case"checking-videos":return`Checking its videos with YouTube: ${t.checked} of ${t.total}…`}}var w8=Object.defineProperty,y8=Object.getOwnPropertyDescriptor,Wl=(t,e,s,i)=>{for(var r=i>1?void 0:i?y8(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&w8(e,s,r),r};const Am={dropbox:{section:"Library",title:"Connect Dropbox"},station:{section:"Radio",title:"Add a station by its URL"},video:{section:"YouTube",title:"Add a video or a playlist by its URL"},playlist:{section:"Playlists",title:"Create a playlist"}};let Zr=class extends M{constructor(){super(...arguments),this.form="station",this._playlistName="",this._connection=new $(this,Bt),this._account=new $(this,jh)}async firstUpdated(){await this.querySelector("ms-add-station, ms-add-video")?.updateComplete;const t=this.querySelector("wa-input");await t?.updateComplete,t?.focus()}_handleClose(){m.dispatch(tt())}_handlePlaylistName(t){this._playlistName=t.target.value??""}_handleCreatePlaylist(t){t.preventDefault();const e=m.dispatch(Sl({name:this._playlistName}));e!==void 0&&(m.dispatch(tt()),Ti(te(),e))}render(){const{section:t,title:e}=Am[this.form];return c`
            <div class="rl-column rl-gap-m">
                <div class="ms-add-drawer-head rl-row rl-nowrap rl-gap-s">
                    <div class="rl-column rl-width-fill">
                        <span class="rl-text-s rl-font-bold rl-text-uppercase ms-text-muted">${t}</span>
                        <h2 class="rl-text-l rl-font-bold">${e}</h2>
                    </div>
                    <button class="ms-icon-btn" aria-label="Close" @click=${this._handleClose}>${re}</button>
                </div>
                ${this._renderForm()}
            </div>
        `}_renderForm(){switch(this.form){case"dropbox":return this._renderDropbox();case"station":return c`<ms-add-station></ms-add-station>`;case"video":return c`<ms-add-video></ms-add-video>`;case"playlist":return this._renderPlaylist()}}_renderDropbox(){const t=this._account.value,e=this._connection.value==="connected"&&t!==void 0;return wm({id:"ms-add-dropbox",connected:e?c`<p class="rl-text-m">Connected as <strong>${t.displayName}</strong></p>`:void 0})}_renderPlaylist(){return c`
            <form class="rl-column rl-gap-m" @submit=${this._handleCreatePlaylist}>
                <wa-input
                    label="Name"
                    autocomplete="off"
                    maxlength=${ve}
                    .value=${this._playlistName}
                    @input=${this._handlePlaylistName}
                ></wa-input>
                <div>
                    <wa-button type="submit" variant="brand" ?disabled=${!this._playlistName.trim()}>Create playlist</wa-button>
                </div>
            </form>
        `}};Wl([f()],Zr.prototype,"form",2);Wl([D()],Zr.prototype,"_playlistName",2);Zr=Wl([E("ms-add-drawer")],Zr);var b8=Object.defineProperty,_8=Object.getOwnPropertyDescriptor,Hi=(t,e,s,i)=>{for(var r=i>1?void 0:i?_8(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&b8(e,s,r),r};let As=class extends M{constructor(){super(...arguments),this.ref="",this._name=""}connectedCallback(){super.connectedCallback();const t=m.getState();this._name=hi(t,this.ref)?.title??Ge(t,this.ref)?.name??""}async firstUpdated(){await this._nameInput?.updateComplete,this._nameInput?.focus()}_handleInput(t){this._name=t.target.value??""}_handleSubmit(t){t.preventDefault();const e=this._name.trim(),s=q(this.ref);if(!(!e||!s)){if(s.kind==="video"){const i=(this._artistInput?.value??"").trim();m.dispatch(wy({id:s.id,title:e,...i?{artist:i}:{}}))}else s.kind==="station"&&m.dispatch(dy({id:s.id,name:e}));m.dispatch(tt())}}_handleCancel(){m.dispatch(tt())}render(){const t=m.getState(),e=hi(t,this.ref),s=e?void 0:Ge(t,this.ref);return!e&&!s?x:c`
            <form class="rl-column rl-gap-m" @submit=${this._handleSubmit} novalidate>
                <div class="rl-column rl-gap-xs ms-sheet-head">
                    <h2 class="rl-text-l rl-font-bold">${e?"Edit video":"Edit station"}</h2>
                    <p class="rl-text-m rl-text-truncate ms-text-muted">${e?e.channel:s?.subtitle}</p>
                </div>
                <wa-input
                    class="ms-edit-name"
                    label=${e?"Title":"Name"}
                    autocomplete="off"
                    .value=${this._name}
                    @input=${this._handleInput}
                ></wa-input>
                ${e?c`<wa-input class="ms-edit-artist" label="Artist" autocomplete="off" placeholder="Optional" .value=${e.artist??""}></wa-input>`:x}
                <div class="rl-row rl-gap-m ms-sheet-actions">
                    <wa-button appearance="plain" @click=${this._handleCancel}>Cancel</wa-button>
                    <wa-button type="submit" variant="brand" ?disabled=${!this._name.trim()}>Save</wa-button>
                </div>
            </form>
        `}};Hi([f()],As.prototype,"ref",2);Hi([D()],As.prototype,"_name",2);Hi([z(".ms-edit-name")],As.prototype,"_nameInput",2);Hi([z(".ms-edit-artist")],As.prototype,"_artistInput",2);As=Hi([E("ms-edit-item-form")],As);var $8=Object.defineProperty,x8=Object.getOwnPropertyDescriptor,Xl=(t,e,s,i)=>{for(var r=i>1?void 0:i?x8(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&$8(e,s,r),r};const C8={"ms-menu-item":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0};let Qr=class extends M{constructor(){super(...arguments),this.ref="",this._inputs=new $(this,ji),this._favorites=new $(this,Qf),this._playlists=new $(this,Ae)}_close(){m.dispatch(tt())}_handleFavorite(){m.dispatch(Zf(this.ref)),this._close()}_handleAddToPlaylist(){m.dispatch(yt({kind:"add-to-playlist",ref:this.ref}))}_handleShowFolder(t){const e=t.currentTarget.dataset.folder??"";this._close(),H(We(e?e.split("/"):[]))}_handleKeepStation(){m.dispatch(Jf(this.ref)),this._close()}_handleMoreLikeThis(){m.dispatch(yt({kind:"more-like-station",ref:this.ref}))}_handleRemoveFromPlaylist(){this.playlistId&&m.dispatch(Up({playlistId:this.playlistId,ref:this.ref})),this._close()}_handleRemoveStation(){m.dispatch(yt({kind:"remove-station",ref:this.ref}))}_handleRemoveVideo(){m.dispatch(yt({kind:"remove-video",ref:this.ref}))}_handleEdit(){m.dispatch(yt({kind:"edit-item",ref:this.ref}))}_handleOpenOnYouTube(t){const e=t.currentTarget.dataset.url;this._close(),e&&window.open(e,"_blank","noopener,noreferrer")}_snapshot(){for(const t of this._playlists.value){const e=t.entries.find(s=>s.ref===this.ref);if(e)return e.snapshot}}render(){this._inputs.value;const t=rt(m.getState(),this.ref),e=this._favorites.value.has(this.ref),s=zt(m.getState(),this.playlistId);let r=this._snapshot()?.title||"This item",n=t.available?"":um(t.reason);t.available&&t.kind==="track"?(r=t.track.title,n=sp(t.track)):t.available&&t.kind==="video"?(r=t.video.title,n=t.video.subtitle):t.available&&(r=t.station.name,n=`${t.station.subtitle} · Live radio`);const o=t.available&&t.kind==="video"?t.video:void 0,a=t.available&&t.kind==="station"?t.station:void 0,l=q(this.ref),d=a!==void 0&&Ea(a)!==void 0;return c`
            <div class="rl-column rl-gap-xs ms-sheet-head">
                <h2 class="rl-text-l rl-font-bold rl-text-truncate">${r}</h2>
                <p class="rl-text-m rl-text-truncate ms-text-muted">${n}</p>
            </div>
            <div class="ms-menu rl-column" role="menu">
                ${t.available||e?this._renderEntry(e?Ni:Hf,e?"Remove from favorites":"Add to favorites",this._handleFavorite):x}
                ${t.available&&zi(this.ref)?this._renderEntry(Bi,"Add to playlist…",this._handleAddToPlaylist):x}
                ${t.available&&t.kind==="track"?c`
                        <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" role="menuitem" data-folder=${t.track.folder} @click=${this._handleShowFolder}>
                            <span class="ms-menu-icon">${Di}</span>
                            <span class="rl-text-truncate rl-width-fill">Show in folder · ${t.track.folder?t.track.folder.split("/").join(" › "):"Dropbox"}</span>
                        </button>
                    `:x}
                ${o?c`
                        <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" role="menuitem" data-url=${o.watchUrl} @click=${this._handleOpenOnYouTube}>
                            <span class="ms-menu-icon">${Vf}</span>
                            <span class="rl-text-truncate rl-width-fill">Open on YouTube</span>
                        </button>
                    `:x}
                ${a&&!a.kept?this._renderEntry(Dn,"Add to my stations",this._handleKeepStation):x}
                ${d?this._renderEntry(Ol,"More like this",this._handleMoreLikeThis):x}
                ${o||a?.kept?this._renderEntry(Uf,"Edit…",this._handleEdit):x}
                ${s&&!ft(s)?this._renderEntry(re,`Remove from ${s.name}`,this._handleRemoveFromPlaylist):x}
                ${a?.kept?this._renderEntry(re,"Remove station…",this._handleRemoveStation,!0):x}
                ${l?.kind==="video"?this._renderEntry(re,"Remove video…",this._handleRemoveVideo,!0):x}
            </div>
            ${A(o,()=>c`
                <p class="rl-text-m ms-text-muted rl-padding-x-s rl-padding-y-s">Plays while the app is open. YouTube pauses the video when the screen locks.</p>
            `)}
        `}_renderEntry(t,e,s,i=!1){return c`
            <button class=${T({...C8,"ms-menu-item--danger":i})} role="menuitem" @click=${s}>
                <span class="ms-menu-icon">${t}</span>
                <span class="rl-text-truncate rl-width-fill">${e}</span>
            </button>
        `}};Xl([f()],Qr.prototype,"ref",2);Xl([f({attribute:"playlist-id"})],Qr.prototype,"playlistId",2);Qr=Xl([E("ms-item-menu")],Qr);function Tm(t,e){switch(e.kind){case"library":{const s=Vs(t).nodes.get(ue(e.folder));return{refs:s?lw(s).map(i=>ct(i.id)):[]}}case"youtube":{const i=(e.artist===void 0?Kt(t):An(Tn(t),e.artist)?.videos??[]).map(r=>r.ref);return{refs:i,from:{kind:"list",refs:i}}}case"playlist":{const s=zt(t,e.playlistId);return s?{refs:s.entries.map(i=>i.ref),from:$i(s)}:{refs:[]}}}}function k8(t,e){return Tm(t,e).refs.some(s=>rt(t,s).available)}const S8=U("player/shuffleList",async(t,{getState:e,dispatch:s})=>{await s(O4(Tm(e(),t)))}),L8=U("player/playPlaylist",async(t,{getState:e,dispatch:s})=>{const i=zt(e(),t);if(!i)return;const r=m6(i.entries.map(n=>n.ref),n=>rt(e(),n).available);r&&(s(Tp()),await s(pi({ref:r,context:$i(i),from:dm(i)})))});var A8=Object.defineProperty,T8=Object.getOwnPropertyDescriptor,Em=(t,e,s,i)=>{for(var r=i>1?void 0:i?T8(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&A8(e,s,r),r};const E8={"ms-menu-item":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0};function pu(t,e,s){return`${t.toLocaleString()} ${t===1?e:s}`}let za=class extends M{constructor(){super(...arguments),this._inputs=new $(this,ji),this._playlists=new $(this,Ae)}_handleShuffle(){this.list&&(m.dispatch(S8(this.list)),m.dispatch(tt()),H(Ne("player")))}_handlePlay(){this.list?.kind==="playlist"&&(m.dispatch(L8(this.list.playlistId)),m.dispatch(tt()),H(Ne("player")))}_handleRename(){this.list?.kind==="playlist"&&m.dispatch(yt({kind:"rename-playlist",playlistId:this.list.playlistId}))}_handleAskDelete(){this.list?.kind==="playlist"&&m.dispatch(yt({kind:"delete-playlist",playlistId:this.list.playlistId}))}_head(t){const e=m.getState();switch(t.kind){case"library":{const s=Vs(e).nodes.get(ue(t.folder));return{title:s?.path.at(-1)??t.folder.at(-1)??"Library",subtitle:pu(s?.trackCount??0,"track","tracks")}}case"youtube":{const s=t.artist===void 0?void 0:An(Tn(e),t.artist),i=t.artist===void 0?Kt(e):s?.videos??[];return{title:s?.name??t.artist??"YouTube",subtitle:pu(i.length,"video","videos")}}case"playlist":{const s=zt(e,t.playlistId);return{title:s?.name??"Playlist",subtitle:s?kl(s):""}}}}render(){const{list:t}=this;if(!t)return x;this._inputs.value,this._playlists.value;const e=m.getState(),s=this._head(t),i=k8(e,t),r=t.kind==="playlist"?zt(e,t.playlistId):void 0,n=r!==void 0&&!ft(r);return c`
            <div class="rl-column rl-gap-xs ms-sheet-head">
                <h2 class="rl-text-l rl-font-bold rl-text-truncate">${s.title}</h2>
                <p class="rl-text-m rl-text-truncate ms-text-muted">${s.subtitle}</p>
            </div>
            <div class="ms-menu rl-column" role="menu">
                ${r?this._renderEntry(ks,"Play",this._handlePlay,{disabled:!i}):x}
                ${this._renderEntry(Bf,"Shuffle",this._handleShuffle,{disabled:!i})}
                ${n?this._renderEntry(Uf,"Rename…",this._handleRename):x}
                ${n?this._renderEntry(re,"Delete…",this._handleAskDelete,{danger:!0}):x}
            </div>
        `}_renderEntry(t,e,s,{disabled:i=!1,danger:r=!1}={}){return c`
            <button class=${T({...E8,"ms-menu-item--danger":r})} role="menuitem" ?disabled=${i} @click=${s}>
                <span class="ms-menu-icon">${t}</span>
                <span class="rl-text-truncate rl-width-fill">${e}</span>
            </button>
        `}};Em([f({attribute:!1})],za.prototype,"list",2);za=Em([E("ms-list-menu")],za);var P8=Object.defineProperty,R8=Object.getOwnPropertyDescriptor,Ks=(t,e,s,i)=>{for(var r=i>1?void 0:i?R8(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&P8(e,s,r),r};let ss=class extends M{constructor(){super(...arguments),this.mode="create",this.ref="",this._name=""}connectedCallback(){super.connectedCallback(),this.mode==="rename"&&(this._name=zt(m.getState(),this.playlistId)?.name??"")}async firstUpdated(){await this._input?.updateComplete,this._input?.focus()}_handleInput(t){this._name=t.target.value??""}_handleSubmit(t){t.preventDefault();const e=this._name.trim();if(e){if(this.mode==="rename"){this.playlistId&&m.dispatch(Ny({id:this.playlistId,name:e})),m.dispatch(tt());return}m.dispatch(Sl({name:e,refs:[this.ref]})),m.dispatch(tt())}}_handleCancel(){this.mode==="create"?m.dispatch(yt({kind:"add-to-playlist",ref:this.ref})):m.dispatch(tt())}render(){const t=this.mode==="rename";return c`
            <form class="rl-column rl-gap-m" @submit=${this._handleSubmit}>
                <div class="rl-column rl-gap-xs ms-sheet-head">
                    <h2 class="rl-text-l rl-font-bold">${t?"Rename playlist":"New playlist"}</h2>
                    ${t?x:c`<p class="rl-text-m ms-text-muted">What you were adding goes in it.</p>`}
                </div>
                <wa-input
                    label="Name"
                    autocomplete="off"
                    maxlength=${ve}
                    .value=${this._name}
                    @input=${this._handleInput}
                ></wa-input>
                <div class="rl-row rl-gap-m ms-sheet-actions">
                    <wa-button appearance="plain" @click=${this._handleCancel}>Cancel</wa-button>
                    <wa-button type="submit" variant="brand" ?disabled=${!this._name.trim()}>${t?"Save":"Create"}</wa-button>
                </div>
            </form>
        `}};Ks([f()],ss.prototype,"mode",2);Ks([f()],ss.prototype,"ref",2);Ks([f({attribute:"playlist-id"})],ss.prototype,"playlistId",2);Ks([D()],ss.prototype,"_name",2);Ks([z("wa-input")],ss.prototype,"_input",2);ss=Ks([E("ms-playlist-name-form")],ss);var M8=Object.defineProperty,O8=Object.getOwnPropertyDescriptor,Pm=(t,e,s,i)=>{for(var r=i>1?void 0:i?O8(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&M8(e,s,r),r};let Fa=class extends M{constructor(){super(...arguments),this.ref="",this._playlists=new $(this,Ae),this._inputs=new $(this,ji)}_handleToggle(t){const e=t.target.dataset.playlist;e&&m.dispatch(Yp({playlistId:e,ref:this.ref}))}_handleNew(){m.dispatch(yt({kind:"new-playlist",ref:this.ref}))}_handleDone(){m.dispatch(tt())}render(){this._inputs.value;const t=rt(m.getState(),this.ref),e=t.available?ay(t):"";return c`
            <div class="rl-column rl-gap-xs ms-sheet-head">
                <h2 class="rl-text-l rl-font-bold">Add to playlist</h2>
                <p class="rl-text-m rl-text-truncate ms-text-muted">${e}</p>
            </div>
            <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" @click=${this._handleNew}>
                <span class="ms-menu-icon">${Dn}</span>
                <span class="rl-width-fill">New playlist…</span>
            </button>
            <div class="ms-check-list rl-column" role="group" aria-label="Playlists">
                ${Ct(this._playlists.value,s=>s.id,s=>c`
                    <label class="ms-check-row rl-row rl-nowrap rl-gap-m">
                        <span class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                            <input
                                type="checkbox"
                                data-playlist=${s.id}
                                .checked=${Nu(xs(s,this.ref))}
                                ?disabled=${!t.available&&!xs(s,this.ref)}
                                @change=${this._handleToggle}
                            >
                            <span class="ms-menu-icon">${ft(s)?Ni:Bi}</span>
                            <span class="rl-text-truncate rl-width-fill">${s.name}</span>
                        </span>
                        <span class="rl-text-m ms-text-muted">${s.entries.length.toLocaleString()}</span>
                    </label>
                `)}
            </div>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button variant="brand" @click=${this._handleDone}>Done</wa-button>
            </div>
        `}};Pm([f()],Fa.prototype,"ref",2);Fa=Pm([E("ms-playlist-picker")],Fa);var I8=Object.defineProperty,z8=Object.getOwnPropertyDescriptor,Gl=(t,e,s,i)=>{for(var r=i>1?void 0:i?z8(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&I8(e,s,r),r};const F8={"item-menu":"Actions","list-menu":"Actions","add-to-playlist":"Add to playlist","new-playlist":"New playlist","rename-playlist":"Rename playlist","delete-playlist":"Delete playlist","more-like-station":"More like this","remove-station":"Remove station","remove-video":"Remove video","edit-item":"Edit"};function D8(t){return t.kind==="add"?Am[t.form].title:F8[t.kind]}let tn=class extends M{constructor(){super(...arguments),this._sheet=new $(this,fd),this._playlists=new $(this,Ae),this._compact=new Cs(this,Fi),this._place=()=>{const t=this._dialog;if(!t)return;const e=this._anchor();if(!e){for(const a of["top","left","max-height"])t.style.removeProperty(a);return}const s=t.offsetHeight-t.clientHeight,i={width:window.innerWidth,height:window.innerHeight},{top:r,left:n,maxHeight:o}=Xb(i,e,{width:t.offsetWidth,height:t.scrollHeight+s});t.style.top=`${r}px`,t.style.left=`${n}px`,t.style.maxHeight=`${o}px`}}connectedCallback(){super.connectedCallback(),window.addEventListener("resize",this._place)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("resize",this._place),this._bodySize?.disconnect()}firstUpdated(){this._bodySize=new ResizeObserver(this._place),this._body&&this._bodySize.observe(this._body)}_isDrawer(){return this._sheet.value?.kind==="add"&&!this._compact.matches}_anchor(){const t=this._sheet.value;if(!(this._compact.matches||!t||!("anchor"in t)))return t.anchor}updated(){const t=this._dialog;t&&(this._sheet.value&&!t.open?t.showModal():!this._sheet.value&&t.open&&t.close(),this._place())}_close(){m.dispatch(tt())}_handleDialogClose(){fd(m.getState())&&this._close()}_handleDialogClick(t){t.target===this._dialog&&this._close()}_handleDelete(){const t=this._sheet.value;t?.kind==="delete-playlist"&&(m.dispatch(Vy(t.playlistId)),this._close(),Ms()===te(t.playlistId)&&H(te(),{replace:!0}))}_handleRemoveStation(){const t=this._sheet.value;if(t?.kind!=="remove-station")return;const e=q(t.ref);e?.kind==="station"&&m.dispatch($l(e.id)),this._close()}_handleRemoveVideo(){const t=this._sheet.value;if(t?.kind!=="remove-video")return;const e=q(t.ref);e?.kind==="video"&&m.dispatch(xl(e.id)),this._close()}render(){const t=this._sheet.value,e=this._compact.matches;return c`
            <dialog
                class=${T({"ms-sheet":!0,"ms-sheet--bottom":e,"ms-sheet--drawer":this._isDrawer(),"ms-sheet--anchored":this._anchor()!==void 0})}
                aria-label=${t?D8(t):"Sheet"}
                @close=${this._handleDialogClose}
                @click=${this._handleDialogClick}
            >
                <div class="ms-sheet-body rl-column rl-gap-m">
                    ${t?this._renderContent(t):x}
                </div>
            </dialog>
        `}_renderContent(t){switch(t.kind){case"item-menu":return c`<ms-item-menu .ref=${t.ref} .playlistId=${t.playlistId}></ms-item-menu>`;case"list-menu":return c`<ms-list-menu .list=${t.list}></ms-list-menu>`;case"add-to-playlist":return c`<ms-playlist-picker .ref=${t.ref}></ms-playlist-picker>`;case"new-playlist":return c`<ms-playlist-name-form mode="create" .ref=${t.ref}></ms-playlist-name-form>`;case"rename-playlist":return c`<ms-playlist-name-form mode="rename" .playlistId=${t.playlistId}></ms-playlist-name-form>`;case"delete-playlist":return this._renderDeletePlaylist(t.playlistId);case"more-like-station":return c`<ms-more-like-this .ref=${t.ref} ?compact=${this._compact.matches} sheet></ms-more-like-this>`;case"remove-station":return this._renderRemoveStation(t.ref);case"remove-video":return this._renderRemoveVideo(t.ref);case"edit-item":return c`<ms-edit-item-form .ref=${t.ref}></ms-edit-item-form>`;case"add":return c`<ms-add-drawer .form=${t.form}></ms-add-drawer>`}}_renderDeletePlaylist(t){const e=zt(m.getState(),t);return c`
            <h2 class="rl-text-l rl-font-bold ms-sheet-head">Delete “${e?.name??"this playlist"}”?</h2>
            <p class="ms-text-muted">The tracks and videos in it stay where they are; only the playlist goes. This can’t be undone.</p>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button appearance="plain" @click=${this._close}>Cancel</wa-button>
                <wa-button variant="danger" @click=${this._handleDelete}>Delete playlist</wa-button>
            </div>
        `}_renderRemoveStation(t){const e=Ge(m.getState(),t);return c`
            <h2 class="rl-text-l rl-font-bold ms-sheet-head">Remove “${e?.name??"this station"}”?</h2>
            <p class="ms-text-muted">${e?.source==="directory"?"You can find it again online.":"You can add it again with its stream link."}</p>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button appearance="plain" @click=${this._close}>Cancel</wa-button>
                <wa-button variant="danger" @click=${this._handleRemoveStation}>Remove station</wa-button>
            </div>
        `}_renderRemoveVideo(t){const e=hi(m.getState(),t),s=this._playlists.value.filter(i=>xs(i,t)).length;return c`
            <h2 class="rl-text-l rl-font-bold ms-sheet-head">Remove “${e?.title??"this video"}”?</h2>
            <p class="ms-text-muted">
                ${s>0?`It is in ${s===1?"a playlist":`${s} playlists`}, which will keep it, shown as removed.`:"You can add it again with its link."}
            </p>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button appearance="plain" @click=${this._close}>Cancel</wa-button>
                <wa-button variant="danger" @click=${this._handleRemoveVideo}>Remove video</wa-button>
            </div>
        `}};Gl([z("dialog")],tn.prototype,"_dialog",2);Gl([z(".ms-sheet-body")],tn.prototype,"_body",2);tn=Gl([E("ms-sheets")],tn);function B8(t,e,s={}){const i=t.lastSyncedAt===void 0?void 0:`Last synced ${N8(t.lastSyncedAt,e,s)}.`;return t.status==="failed"?["Couldn’t sync with Dropbox. It tries again later.",i].filter(Boolean).join(" "):t.status==="synced"&&i?i:"Syncing…"}function N8(t,e,{locale:s,timeZone:i}){const r=new Intl.DateTimeFormat(s,{dateStyle:"short",timeZone:i});return r.format(t)===r.format(e)?`at ${new Intl.DateTimeFormat(s,{timeStyle:"short",timeZone:i}).format(t)}`:`on ${new Intl.DateTimeFormat(s,{dateStyle:"medium",timeStyle:"short",timeZone:i}).format(t)}`}const V8="0.1.0";var j8=Object.defineProperty,U8=Object.getOwnPropertyDescriptor,Jl=(t,e,s,i)=>{for(var r=i>1?void 0:i?U8(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&j8(e,s,r),r};const H8={"rl-column":!0,"rl-gap-m":!0,"rl-padding-l":!0,"rl-radius-m":!0};let en=class extends M{constructor(){super(...arguments),this._newBuild=new $(this,Yh),this._connection=new $(this,Bt),this._account=new $(this,jh),this._sync=new $(this,S3),this._scan=new $(this,On),this._theme=wu(),this._accent=Mf(),this._handleKeydown=t=>{t.key!=="Escape"||t.defaultPrevented||t.target instanceof Element&&t.target.closest("dialog[open], [popover]")||No()}}_handleClose(){No()}connectedCallback(){super.connectedCallback(),m.dispatch(ms()),m.dispatch(mf()),this._stopFollowingTheme=Im(t=>{this._theme=t}),this._stopFollowingAccent=tb(t=>{this._accent=t}),window.addEventListener("keydown",this._handleKeydown)}disconnectedCallback(){super.disconnectedCallback(),this._stopFollowingTheme?.(),this._stopFollowingTheme=void 0,this._stopFollowingAccent?.(),this._stopFollowingAccent=void 0,window.removeEventListener("keydown",this._handleKeydown)}_handleReload(){location.reload()}_handleRefresh(){m.dispatch(ie())}_handleDisconnect(){m.dispatch(lt())}_handleSystemTheme(){zm("system")}_handleThemeSwitch(){Fm()}_handleAccentChange(t){Z4(Tl(t.target.value))}render(){return c`
            <div class="ms-settings rl-column rl-height-fill">
                ${Rt({title:"Settings",keepTitle:!0,actions:c`<button class="ms-icon-btn ms-settings-close" aria-label="Close settings" @click=${this._handleClose}>${re}</button>`})}
                <div class="rl-column rl-gap-xl rl-padding-x-l rl-padding-y-xl rl-height-fill rl-scroll">
                    ${this._renderSection("about","About",this._renderAbout(),this._newBuild.value)}
                    ${this._renderDropbox()}
                    ${this._renderSection("appearance","Appearance",this._renderAppearance())}
                </div>
            </div>
        `}_renderSection(t,e,s,i=!1){return this._renderHeading(t,e,c`<div class=${T({...H8,"ms-card":!i,"ms-notice":i})}>${s}</div>`)}_renderHeading(t,e,s){return c`
            <section class="rl-column rl-gap-m" aria-labelledby="ms-settings-${t}">
                <h2 id="ms-settings-${t}" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted">${e}</h2>
                ${s}
            </section>
        `}_renderAbout(){return c`
            <div class="rl-row rl-justify-between rl-gap-m">
                <div class="rl-row rl-align-center rl-gap-l">
                    <span class="ms-about-mark">${Df}</span>
                    <div class="rl-column rl-gap-xs">
                        <strong>${qm(location.hostname)}</strong>
                        <span class="rl-text-m ms-text-muted">${V8} · ${Hh.commit}</span>
                        <span class="rl-text-m ms-text-muted">
                            <a class="ms-text-link" href="/terms/" target="_blank" rel="noopener">Terms of Use</a>
                            ·
                            <a class="ms-text-link" href="/privacy/" target="_blank" rel="noopener">Privacy Policy</a>
                        </span>
                    </div>
                </div>
                ${A(this._newBuild.value,()=>c`
                    <div class="rl-column rl-align-end rl-gap-xs" role="status">
                        <span>New version available</span>
                        <wa-button size="s" variant="brand" @click=${this._handleReload}>Update</wa-button>
                    </div>
                `)}
            </div>
        `}_renderDropbox(){const t=this._account.value,e=this._connection.value==="connected"&&t!==void 0;return this._renderHeading("dropbox","Dropbox",wm({id:"ms-settings-dropbox-box",connected:e?c`
                    <div class="rl-column rl-gap-xs">
                        <span>${t.displayName}</span>
                        <span class="rl-text-m ms-text-muted">${t.email}</span>
                    </div>
                    <p class="rl-text-m" role="status">${B8(this._sync.value,Date.now())}</p>
                    <div class="rl-row rl-gap-m">
                        <wa-button size="s" ?loading=${this._scan.value.status==="scanning"} @click=${this._handleRefresh}>Refresh library</wa-button>
                        <wa-button size="s" variant="danger" appearance="outlined" @click=${this._handleDisconnect}>Disconnect</wa-button>
                    </div>
                `:void 0}))}_renderAppearance(){const t=this._theme==="system";return c`
            <div class="rl-column rl-gap-s">
                <span id="ms-settings-theme" class="rl-font-bold">Theme</span>
                <div class="ms-segmented rl-row rl-gap-xs rl-padding-xs rl-radius-l" role="group" aria-labelledby="ms-settings-theme">
                    <button class="ms-icon-btn ms-segment" type="button" title="System" aria-label="System" aria-pressed=${t?"true":"false"} @click=${this._handleSystemTheme}>${Fd}</button>
                    <button class="ms-icon-btn ms-segment" type="button" title="Light or dark" aria-label="Light or dark" aria-pressed=${t?"false":"true"} @click=${this._handleThemeSwitch}>${Dd}</button>
                </div>
                <p class="rl-text-m ms-text-muted">
                    <span class="ms-hint-icon" role="img" aria-label="System">${Fd}</span> follows your device’s light or dark setting.
                    <span class="ms-hint-icon" role="img" aria-label="Light or dark">${Dd}</span> switches between light and dark.
                </p>
            </div>
            <div class="rl-column rl-gap-s">
                <span id="ms-settings-accent" class="rl-font-bold">Accent</span>
                <div class="rl-row rl-gap-s" role="radiogroup" aria-labelledby="ms-settings-accent">
                    ${Rf.map(e=>c`
                        <label class="ms-swatch" data-accent=${e.value} title=${e.label}>
                            <input type="radio" name="accent" value=${e.value} aria-label=${e.label} .checked=${e.value===this._accent} @change=${this._handleAccentChange} />
                        </label>
                    `)}
                </div>
            </div>
        `}};Jl([D()],en.prototype,"_theme",2);Jl([D()],en.prototype,"_accent",2);en=Jl([E("ms-settings-page")],en);/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const fu=Li(class extends Ai{constructor(){super(...arguments),this.key=x}render(t,e){return this.key=t,e}update(t,[e,s]){return e!==this.key&&(Xa(t),this.key=e),s}});var Y8=Object.defineProperty,q8=Object.getOwnPropertyDescriptor,Un=(t,e,s,i)=>{for(var r=i>1?void 0:i?q8(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&Y8(e,s,r),r};const K8=[{label:"+ Add video",run:()=>Us("video")}],W8={"ms-row":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-l":!0},mu=new WeakMap;function X8(t){let e=mu.get(t);return e||(e=t.videos.map(s=>({ref:s.ref})),mu.set(t,e)),e}function G8(t,e){return e?String(t):`${t.toLocaleString()} ${t===1?"video":"videos"}`}const vu=new Kf(sessionStorage,"ms.youtube.scroll");let ki=class extends M{constructor(){super(...arguments),this.route={page:"youtube"},this.compact=!1,this._videos=new $(this,Kt),this._folders=new $(this,Tn),this._placing=Promise.resolve(),this._shownRowHeight=si.regular,this._tops=new Map}get _open(){const{artist:t}=this.route;return t===void 0?void 0:An(this._folders.value,t)}get _rowHeight(){return this.compact?si.compact:si.regular}disconnectedCallback(){super.disconnectedCallback(),this._saveScroll()}willUpdate(t){(t.has("route")||t.has("compact"))&&this._saveScroll()}updated(t){this._shownRowHeight=this._rowHeight,(t.has("route")||t.has("compact"))&&(this._placing=this._placeLists(Ul(this.route))),this._leaveMissingFolder()}_saveScroll(){for(const[t,e]of this._tops)vu.set(t,e);this._tops.clear()}_handleScroll(t){const e=t.currentTarget;this._tops.set(e.dataset.view??"",e.scrollTop/this._shownRowHeight)}async getUpdateComplete(){const t=await super.getUpdateComplete();return await this._placing,t}async _placeLists(t){await Promise.all([...this.querySelectorAll("ms-item-list")].map(s=>s.updateComplete));const e=this._rowHeight;for(const s of this._lists??[])s.scrollTop=Math.round((vu.get(s.dataset.view??"")??0)*e);this._showRow(this.querySelector(".ms-row--open")),t!==void 0&&this._showRow(this.querySelector(`.ms-row[data-ref="${CSS.escape(t)}"]`))}_showRow(t){Hl(t?.closest(".ms-youtube-list"),t)}_leaveMissingFolder(){const{artist:t}=this.route;if(t===void 0||this._open)return;const e=hn(Ms());e?.page!=="youtube"||e.artist!==t||Ei(hs())}_handleFolderClick(t){const e=t.target;if(e.closest("ms-list-actions"))return;const s=e.closest(".ms-row[data-href]"),i=s?.dataset.href;!s||!i||t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0||(t.preventDefault(),!s.classList.contains("ms-row--open")&&el(i,this._open===void 0?0:1))}render(){if(this._videos.value.length===0)return c`
                <div class="ms-youtube rl-column">
                    ${Rt({title:"YouTube"})}
                    <div class="rl-column rl-padding-y-m rl-height-fill rl-scroll">
                        ${Ze("No YouTube videos",K8)}
                    </div>
                </div>
            `;const t=this._open;return c`
            <div class="ms-youtube rl-column">
                ${Rt(t?{back:{label:"YouTube",path:hs()},title:t.name,menu:{kind:"youtube",artist:t.name}}:{title:"YouTube",menu:{kind:"youtube"}})}
                ${this.compact?this._renderList(t):this._renderColumns(t)}
            </div>
        `}_renderList(t){const e=t?.key??"";return fu(e,c`
            <div class="ms-youtube-list rl-height-fill rl-scroll" data-view=${e} @scroll=${this._handleScroll}>
                ${t?this._renderFolder(t):this._renderTop(void 0,!1)}
            </div>
        `)}_renderColumns(t){return c`
            <div class="ms-columns rl-row rl-nowrap-scroll rl-height-fill" style=${K({"--ms-parent-columns":t?"1":"0"})}>
                <div
                    class=${T({"ms-youtube-list":!0,"ms-column":!0,"ms-column--last":!t,"rl-height-fill":!0,"rl-scroll":!0})}
                    data-view=""
                    @scroll=${this._handleScroll}
                >
                    ${this._renderTop(t,t!==void 0)}
                </div>
                ${t?fu(t.key,c`
                        <div class="ms-youtube-list ms-column ms-column--last rl-height-fill rl-scroll" data-view=${t.key} @scroll=${this._handleScroll}>
                            ${this._renderFolder(t)}
                        </div>
                    `):x}
            </div>
        `}_renderTop(t,e){return c`
            <div
                class=${T({"ms-video-folders":!0,"ms-rows--compact":this.compact,"ms-rows--narrow":e})}
                style=${K({"--ms-row-h":`${this._rowHeight}px`})}
                role="list"
                @click=${this._handleFolderClick}
            >
                ${Ct(this._folders.value,s=>s.key,s=>this._renderFolderRow(s,s.key===t?.key,e))}
            </div>
        `}_renderFolderRow(t,e,s){const i=hs(t.name);return c`
            <div class=${T({...W8,"ms-row--open":e})} data-href=${i} role="listitem" aria-current=${e?"true":x}>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class="ms-row-lead ms-row-icon ms-row-icon--folder">${Di}</span>
                    <a class="ms-row-main rl-text-truncate rl-width-fill" href=${jt(i)}>${t.name}</a>
                </div>
                <span class="ms-row-meta rl-row rl-nowrap rl-gap-xs rl-text-m ms-text-muted">
                    ${G8(t.videos.length,this.compact||s)}
                    <span class="ms-row-icon">${be}</span>
                </span>
                <ms-list-actions .list=${{kind:"youtube",artist:t.name}} label=${t.name}></ms-list-actions>
            </div>
        `}_renderFolder(t){return c`<ms-item-list .items=${X8(t)} .from=${"folder"} ?compact=${this.compact}></ms-item-list>`}};Un([f({attribute:!1})],ki.prototype,"route",2);Un([f({type:Boolean})],ki.prototype,"compact",2);Un([Tu(".ms-youtube-list")],ki.prototype,"_lists",2);ki=Un([E("ms-youtube-source")],ki);var J8=Object.defineProperty,Z8=Object.getOwnPropertyDescriptor,Zl=(t,e,s,i)=>{for(var r=i>1?void 0:i?Z8(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&J8(e,s,r),r};function gu(){return c`
        <div class="rl-column rl-align-center rl-padding-y-2xl" role="status" aria-label="Loading">
            <wa-spinner class="ms-page-spinner"></wa-spinner>
        </div>
    `}function Q8(){const[t]=performance.getEntriesByType("navigation");return t===void 0||t.type==="navigate"}let sn=class extends M{constructor(){super(...arguments),this._route={page:"library"},this._libraryHref=Ne("library"),this._restored=new $(this,v3),this._status=new $(this,Bt),this._currentTrackId=new $(this,Cl),this._compact=new Cs(this,Fi),this._searchOpen=new $(this,pf),this._boxShown=new $(this,p3),this._boxCorner=new $(this,h3),this._target=this._route,this._opened=!1,this._started=!1,this._bars=new Map,this._handleRouteChange=()=>{if(!this._opened)return;Ib();const t=Ms(),e=this._started?void 0:Ev(t,{fresh:Q8(),picksUp:Mp(m.getState())});if(e){H(e,{replace:!0});return}const s=Iv();if(t==="/"){H(bs,{replace:!0});return}const i=(t===this._under?.path&&s===void 0?this._under.route:hn(t))??{page:"not-found"},r=Rv(i,s);r.page==="library"&&(this._libraryHref=t),r.page!=="settings"&&(this._under={path:t,route:r});const n=this._started?this._transitionFor(this._target,r):void 0;this._started=!0,this._target=r,n?Ab(n,()=>this._showTarget()):this._route=r},this._handlePageShow=t=>{t.persisted&&this._route.page!=="auth-callback"&&m.dispatch(fs())}}connectedCallback(){super.connectedCallback(),window.addEventListener("popstate",this._handleRouteChange),window.addEventListener("pageshow",this._handlePageShow)}_open(){this._opened=!0,this._handleRouteChange(),this._route.page!=="auth-callback"&&m.dispatch(fs())}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("popstate",this._handleRouteChange),window.removeEventListener("pageshow",this._handlePageShow),this._barSize?.disconnect(),this._bars.clear()}_transitionFor(t,e){if(t.page==="settings"||e.page==="settings")return;const s=this._compact.matches?Av(t,e):void 0;if(s&&t.page==="youtube")return s;if(this._status.value==="connected")return s||(Tv(t,e)&&this._currentTrackId.value!==void 0?"player":void 0)}async _showTarget(){this._route=this._target,await this.updateComplete,await Eb(this)}_handleSettingsBackdrop(t){t.target===t.currentTarget&&No()}willUpdate(){!this._opened&&this._restored.value&&this._open(),this.dataset.layout=this._compact.matches?"compact":"regular",this._boxFloats()?this.dataset.box=this._boxCorner.value:delete this.dataset.box}_boxFloats(){if(!this._boxShown.value||this._route.page==="auth-callback")return!1;const t=this._route.page==="settings";return(t?this._under?.route:this._route)?.page!=="player"||t||this._searchOpen.value}updated(){const t=new Map,e=this.querySelector("ms-top-bar");if(e&&t.set(e,"--ms-top-bar-height"),!(t.size===this._bars.size&&[...t.keys()].every(s=>this._bars.has(s)))){this._bars=t,this._barSize??=new ResizeObserver(s=>{for(const{target:i}of s){const r=this._bars.get(i);r&&this.style.setProperty(r,`${i.offsetHeight}px`)}}),this._barSize.disconnect();for(const s of t.keys())this._barSize.observe(s)}}render(){if(!this._opened)return c`<main class="ms-shell ms-main">${gu()}</main>`;if(this._route.page==="auth-callback")return c`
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
                ${t?x:o}
                <div class="ms-content rl-column rl-width-fill rl-height-fill">
                    <ms-top-bar ?compact=${t} ?inert=${s}></ms-top-bar>
                    <div class="ms-stage rl-height-fill">
                        <main class="ms-main" ?inert=${s||i}>
                            <div class="ms-page">${A(r,a=>this._renderPage(a))}</div>
                        </main>
                        ${A(i,()=>c`<ms-search-overlay ?compact=${t}></ms-search-overlay>`)}
                        ${A(this._boxFloats(),()=>c`<ms-player-box></ms-player-box>`)}
                    </div>
                    ${A(s,()=>this._renderSettings(t))}
                </div>
                ${t?o:x}
            </div>
        `}_renderSettings(t){const e=!t;return c`
            <div
                class=${T({"ms-settings-overlay":!0,"ms-settings-overlay--dialog":e,"rl-frame":e})}
                @click=${e?this._handleSettingsBackdrop:x}
            >
                <ms-settings-page
                    class=${T({"ms-settings-dialog":e,"rl-column":e,"rl-width-m":e})}
                    role="dialog"
                    aria-modal=${t?"true":x}
                    aria-label="Settings"
                ></ms-settings-page>
            </div>
        `}_renderPage(t){if(this._status.value==="restoring")return gu();switch(t.page){case"library":return c`<ms-library-page .route=${t}></ms-library-page>`;case"radio":return t.directory===void 0?c`<ms-radio-source .route=${t} ?compact=${this._compact.matches}></ms-radio-source>`:c`<ms-station-directory .view=${t.directory} ?compact=${this._compact.matches}></ms-station-directory>`;case"youtube":return c`<ms-youtube-source .route=${t} ?compact=${this._compact.matches}></ms-youtube-source>`;case"playlists":return c`<ms-playlists-page .route=${t}></ms-playlists-page>`;case"player":return c`<ms-player-page></ms-player-page>`;case"not-found":return c`
                    <div class="rl-column rl-height-fill">
                        ${Rt({title:"Not found",back:{label:"Library",path:bs}})}
                        ${Ze("Nothing is at this address")}
                    </div>
                `;case"settings":case"auth-callback":return x}}};Zl([D()],sn.prototype,"_route",2);Zl([D()],sn.prototype,"_libraryHref",2);sn=Zl([E("ms-app")],sn);Dm();Bm();bv();gv();t7();async function t7(){const t=await pb();K4(t.plays),y4(t.volume),_4(t.boxCorner),D4(t.stations),U4(t.playlists),J4(t.videos),d4(),M3(),tw(),xb(t.sync,t.volume),I4(t.shuffle),A4(t.resumePoint),m.dispatch(f3())}export{Wh as _};
