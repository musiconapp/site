import{o as Ym,a as qm,g as Cu,b as Km,s as Wm,t as Xm,c as Gm,f as Zm}from"./theme-DsTOtm95.js";import{D as Jm,c as Qm,a as t2,s as e2,t as s2,f as i2,b as Ve,A as ye,d as n2}from"./count-installs-BqJ3xqex.js";/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ku=()=>({checkValidity(t){const e=t.input,s={message:"",isValid:!0,invalidKeys:[]};if(!e)return s;let i=!0;if("checkValidity"in e&&(i=e.checkValidity()),i)return s;if(s.isValid=!1,"validationMessage"in e&&(s.message=e.validationMessage),!("validity"in e))return s.invalidKeys.push("customError"),s;for(const n in e.validity){if(n==="valid")continue;const r=n;e.validity[r]&&s.invalidKeys.push(r)}return s}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Su=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var r2=Object.defineProperty,o2=Object.getOwnPropertyDescriptor,Lu=t=>{throw TypeError(t)},w=(t,e,s,i)=>{for(var n=i>1?void 0:i?o2(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&r2(e,s,n),n},Au=(t,e,s)=>e.has(t)||Lu("Cannot "+s),a2=(t,e,s)=>(Au(t,e,"read from private field"),e.get(t)),l2=(t,e,s)=>e.has(t)?Lu("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,s),c2=(t,e,s,i)=>(Au(t,e,"write to private field"),e.set(t,s),s);/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const un=globalThis,Na=un.ShadowRoot&&(un.ShadyCSS===void 0||un.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Va=Symbol(),ec=new WeakMap;let Tu=class{constructor(e,s,i){if(this._$cssResult$=!0,i!==Va)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=s}get styleSheet(){let e=this.o;const s=this.t;if(Na&&e===void 0){const i=s!==void 0&&s.length===1;i&&(e=ec.get(s)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&ec.set(s,e))}return e}toString(){return this.cssText}};const d2=t=>new Tu(typeof t=="string"?t:t+"",void 0,Va),Dt=(t,...e)=>{const s=t.length===1?t[0]:e.reduce((i,n,r)=>i+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+t[r+1],t[0]);return new Tu(s,t,Va)},u2=(t,e)=>{if(Na)t.adoptedStyleSheets=e.map(s=>s instanceof CSSStyleSheet?s:s.styleSheet);else for(const s of e){const i=document.createElement("style"),n=un.litNonce;n!==void 0&&i.setAttribute("nonce",n),i.textContent=s.cssText,t.appendChild(i)}},sc=Na?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let s="";for(const i of e.cssRules)s+=i.cssText;return d2(s)})(t):t;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:h2,defineProperty:p2,getOwnPropertyDescriptor:f2,getOwnPropertyNames:m2,getOwnPropertySymbols:v2,getPrototypeOf:g2}=Object,or=globalThis,ic=or.trustedTypes,w2=ic?ic.emptyScript:"",y2=or.reactiveElementPolyfillSupport,ti=(t,e)=>t,$n={toAttribute(t,e){switch(e){case Boolean:t=t?w2:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=t!==null;break;case Number:s=t===null?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch{s=null}}return s}},ja=(t,e)=>!h2(t,e),nc={attribute:!0,type:String,converter:$n,reflect:!1,useDefault:!1,hasChanged:ja};Symbol.metadata??=Symbol("metadata"),or.litPropertyMetadata??=new WeakMap;let us=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,s=nc){if(s.state&&(s.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((s=Object.create(s)).wrapped=!0),this.elementProperties.set(e,s),!s.noAccessor){const i=Symbol(),n=this.getPropertyDescriptor(e,i,s);n!==void 0&&p2(this.prototype,e,n)}}static getPropertyDescriptor(e,s,i){const{get:n,set:r}=f2(this.prototype,e)??{get(){return this[s]},set(o){this[s]=o}};return{get:n,set(o){const a=n?.call(this);r?.call(this,o),this.requestUpdate(e,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??nc}static _$Ei(){if(this.hasOwnProperty(ti("elementProperties")))return;const e=g2(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(ti("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ti("properties"))){const s=this.properties,i=[...m2(s),...v2(s)];for(const n of i)this.createProperty(n,s[n])}const e=this[Symbol.metadata];if(e!==null){const s=litPropertyMetadata.get(e);if(s!==void 0)for(const[i,n]of s)this.elementProperties.set(i,n)}this._$Eh=new Map;for(const[s,i]of this.elementProperties){const n=this._$Eu(s,i);n!==void 0&&this._$Eh.set(n,s)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const s=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const n of i)s.unshift(sc(n))}else e!==void 0&&s.push(sc(e));return s}static _$Eu(e,s){const i=s.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return u2(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,s,i){this._$AK(e,i)}_$ET(e,s){const i=this.constructor.elementProperties.get(e),n=this.constructor._$Eu(e,i);if(n!==void 0&&i.reflect===!0){const r=(i.converter?.toAttribute!==void 0?i.converter:$n).toAttribute(s,i.type);this._$Em=e,r==null?this.removeAttribute(n):this.setAttribute(n,r),this._$Em=null}}_$AK(e,s){const i=this.constructor,n=i._$Eh.get(e);if(n!==void 0&&this._$Em!==n){const r=i.getPropertyOptions(n),o=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:$n;this._$Em=n;const a=o.fromAttribute(s,r.type);this[n]=a??this._$Ej?.get(n)??a,this._$Em=null}}requestUpdate(e,s,i,n=!1,r){if(e!==void 0){const o=this.constructor;if(n===!1&&(r=this[e]),i??=o.getPropertyOptions(e),!((i.hasChanged??ja)(r,s)||i.useDefault&&i.reflect&&r===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,i))))return;this.C(e,s,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,s,{useDefault:i,reflect:n,wrapped:r},o){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??s??this[e]),r!==!0||o!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(s=void 0),this._$AL.set(e,s)),n===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(s){Promise.reject(s)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[n,r]of this._$Ep)this[n]=r;this._$Ep=void 0}const i=this.constructor.elementProperties;if(i.size>0)for(const[n,r]of i){const{wrapped:o}=r,a=this[n];o!==!0||this._$AL.has(n)||a===void 0||this.C(n,void 0,r,a)}}let e=!1;const s=this._$AL;try{e=this.shouldUpdate(s),e?(this.willUpdate(s),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(s)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(s)}willUpdate(e){}_$AE(e){this._$EO?.forEach(s=>s.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(s=>this._$ET(s,this[s])),this._$EM()}updated(e){}firstUpdated(e){}};us.elementStyles=[],us.shadowRootOptions={mode:"open"},us[ti("elementProperties")]=new Map,us[ti("finalized")]=new Map,y2?.({ReactiveElement:us}),(or.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ua=globalThis,rc=t=>t,Cn=Ua.trustedTypes,oc=Cn?Cn.createPolicy("lit-html",{createHTML:t=>t}):void 0,Eu="$lit$",fe=`lit$${Math.random().toFixed(9).slice(2)}$`,Pu="?"+fe,b2=`<${Pu}>`,Xe=document,ni=()=>Xe.createComment(""),ri=t=>t===null||typeof t!="object"&&typeof t!="function",Ha=Array.isArray,_2=t=>Ha(t)||typeof t?.[Symbol.iterator]=="function",Kr=`[ 	
\f\r]`,Xs=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ac=/-->/g,lc=/>/g,Ie=RegExp(`>|${Kr}(?:([^\\s"'>=/]+)(${Kr}*=${Kr}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),cc=/'/g,dc=/"/g,Ru=/^(?:script|style|textarea|title)$/i,x2=t=>(e,...s)=>({_$litType$:t,strings:e,values:s}),c=x2(1),ht=Symbol.for("lit-noChange"),$=Symbol.for("lit-nothing"),uc=new WeakMap,Ne=Xe.createTreeWalker(Xe,129);function Mu(t,e){if(!Ha(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return oc!==void 0?oc.createHTML(e):e}const $2=(t,e)=>{const s=t.length-1,i=[];let n,r=e===2?"<svg>":e===3?"<math>":"",o=Xs;for(let a=0;a<s;a++){const l=t[a];let d,h,u=-1,v=0;for(;v<l.length&&(o.lastIndex=v,h=o.exec(l),h!==null);)v=o.lastIndex,o===Xs?h[1]==="!--"?o=ac:h[1]!==void 0?o=lc:h[2]!==void 0?(Ru.test(h[2])&&(n=RegExp("</"+h[2],"g")),o=Ie):h[3]!==void 0&&(o=Ie):o===Ie?h[0]===">"?(o=n??Xs,u=-1):h[1]===void 0?u=-2:(u=o.lastIndex-h[2].length,d=h[1],o=h[3]===void 0?Ie:h[3]==='"'?dc:cc):o===dc||o===cc?o=Ie:o===ac||o===lc?o=Xs:(o=Ie,n=void 0);const p=o===Ie&&t[a+1].startsWith("/>")?" ":"";r+=o===Xs?l+b2:u>=0?(i.push(d),l.slice(0,u)+Eu+l.slice(u)+fe+p):l+fe+(u===-2?a:p)}return[Mu(t,r+(t[s]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]};class oi{constructor({strings:e,_$litType$:s},i){let n;this.parts=[];let r=0,o=0;const a=e.length-1,l=this.parts,[d,h]=$2(e,s);if(this.el=oi.createElement(d,i),Ne.currentNode=this.el.content,s===2||s===3){const u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(n=Ne.nextNode())!==null&&l.length<a;){if(n.nodeType===1){if(n.hasAttributes())for(const u of n.getAttributeNames())if(u.endsWith(Eu)){const v=h[o++],p=n.getAttribute(u).split(fe),g=/([.?@])?(.*)/.exec(v);l.push({type:1,index:r,name:g[2],strings:p,ctor:g[1]==="."?k2:g[1]==="?"?S2:g[1]==="@"?L2:ar}),n.removeAttribute(u)}else u.startsWith(fe)&&(l.push({type:6,index:r}),n.removeAttribute(u));if(Ru.test(n.tagName)){const u=n.textContent.split(fe),v=u.length-1;if(v>0){n.textContent=Cn?Cn.emptyScript:"";for(let p=0;p<v;p++)n.append(u[p],ni()),Ne.nextNode(),l.push({type:2,index:++r});n.append(u[v],ni())}}}else if(n.nodeType===8)if(n.data===Pu)l.push({type:2,index:r});else{let u=-1;for(;(u=n.data.indexOf(fe,u+1))!==-1;)l.push({type:7,index:r}),u+=fe.length-1}r++}}static createElement(e,s){const i=Xe.createElement("template");return i.innerHTML=e,i}}function _s(t,e,s=t,i){if(e===ht)return e;let n=i!==void 0?s._$Co?.[i]:s._$Cl;const r=ri(e)?void 0:e._$litDirective$;return n?.constructor!==r&&(n?._$AO?.(!1),r===void 0?n=void 0:(n=new r(t),n._$AT(t,s,i)),i!==void 0?(s._$Co??=[])[i]=n:s._$Cl=n),n!==void 0&&(e=_s(t,n._$AS(t,e.values),n,i)),e}class C2{constructor(e,s){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=s}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:s},parts:i}=this._$AD,n=(e?.creationScope??Xe).importNode(s,!0);Ne.currentNode=n;let r=Ne.nextNode(),o=0,a=0,l=i[0];for(;l!==void 0;){if(o===l.index){let d;l.type===2?d=new Ps(r,r.nextSibling,this,e):l.type===1?d=new l.ctor(r,l.name,l.strings,this,e):l.type===6&&(d=new A2(r,this,e)),this._$AV.push(d),l=i[++a]}o!==l?.index&&(r=Ne.nextNode(),o++)}return Ne.currentNode=Xe,n}p(e){let s=0;for(const i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,s),s+=i.strings.length-2):i._$AI(e[s])),s++}}class Ps{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,s,i,n){this.type=2,this._$AH=$,this._$AN=void 0,this._$AA=e,this._$AB=s,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const s=this._$AM;return s!==void 0&&e?.nodeType===11&&(e=s.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,s=this){e=_s(this,e,s),ri(e)?e===$||e==null||e===""?(this._$AH!==$&&this._$AR(),this._$AH=$):e!==this._$AH&&e!==ht&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):_2(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==$&&ri(this._$AH)?this._$AA.nextSibling.data=e:this.T(Xe.createTextNode(e)),this._$AH=e}$(e){const{values:s,_$litType$:i}=e,n=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=oi.createElement(Mu(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(s);else{const r=new C2(n,this),o=r.u(this.options);r.p(s),this.T(o),this._$AH=r}}_$AC(e){let s=uc.get(e.strings);return s===void 0&&uc.set(e.strings,s=new oi(e)),s}k(e){Ha(this._$AH)||(this._$AH=[],this._$AR());const s=this._$AH;let i,n=0;for(const r of e)n===s.length?s.push(i=new Ps(this.O(ni()),this.O(ni()),this,this.options)):i=s[n],i._$AI(r),n++;n<s.length&&(this._$AR(i&&i._$AB.nextSibling,n),s.length=n)}_$AR(e=this._$AA.nextSibling,s){for(this._$AP?.(!1,!0,s);e!==this._$AB;){const i=rc(e).nextSibling;rc(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}}class ar{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,s,i,n,r){this.type=1,this._$AH=$,this._$AN=void 0,this.element=e,this.name=s,this._$AM=n,this.options=r,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=$}_$AI(e,s=this,i,n){const r=this.strings;let o=!1;if(r===void 0)e=_s(this,e,s,0),o=!ri(e)||e!==this._$AH&&e!==ht,o&&(this._$AH=e);else{const a=e;let l,d;for(e=r[0],l=0;l<r.length-1;l++)d=_s(this,a[i+l],s,l),d===ht&&(d=this._$AH[l]),o||=!ri(d)||d!==this._$AH[l],d===$?e=$:e!==$&&(e+=(d??"")+r[l+1]),this._$AH[l]=d}o&&!n&&this.j(e)}j(e){e===$?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class k2 extends ar{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===$?void 0:e}}class S2 extends ar{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==$)}}class L2 extends ar{constructor(e,s,i,n,r){super(e,s,i,n,r),this.type=5}_$AI(e,s=this){if((e=_s(this,e,s,0)??$)===ht)return;const i=this._$AH,n=e===$&&i!==$||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,r=e!==$&&(i===$||n);n&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class A2{constructor(e,s,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=s,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){_s(this,e)}}const T2={I:Ps},E2=Ua.litHtmlPolyfillSupport;E2?.(oi,Ps),(Ua.litHtmlVersions??=[]).push("3.3.2");const P2=(t,e,s)=>{const i=s?.renderBefore??e;let n=i._$litPart$;if(n===void 0){const r=s?.renderBefore??null;i._$litPart$=n=new Ps(e.insertBefore(ni(),r),r,void 0,s??{})}return n._$AI(t),n};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ya=globalThis;let ms=class extends us{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const s=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=P2(s,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ht}};ms._$litElement$=!0,ms.finalized=!0,Ya.litElementHydrateSupport?.({LitElement:ms});const R2=Ya.litElementPolyfillSupport;R2?.({LitElement:ms});(Ya.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const E=t=>(e,s)=>{s!==void 0?s.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const M2={attribute:!0,type:String,converter:$n,reflect:!1,hasChanged:ja},O2=(t=M2,e,s)=>{const{kind:i,metadata:n}=s;let r=globalThis.litPropertyMetadata.get(n);if(r===void 0&&globalThis.litPropertyMetadata.set(n,r=new Map),i==="setter"&&((t=Object.create(t)).wrapped=!0),r.set(s.name,t),i==="accessor"){const{name:o}=s;return{set(a){const l=e.get.call(this);e.set.call(this,a),this.requestUpdate(o,l,t,!0,a)},init(a){return a!==void 0&&this.C(o,void 0,t,a),a}}}if(i==="setter"){const{name:o}=s;return function(a){const l=this[o];e.call(this,a),this.requestUpdate(o,l,t,!0,a)}}throw Error("Unsupported decorator location: "+i)};function f(t){return(e,s)=>typeof s=="object"?O2(t,e,s):((i,n,r)=>{const o=n.hasOwnProperty(r);return n.constructor.createProperty(r,i),o?Object.getOwnPropertyDescriptor(n,r):void 0})(t,e,s)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function D(t){return f({...t,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ou=(t,e,s)=>(s.configurable=!0,s.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,s),s);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function z(t,e){return(s,i,n)=>{const r=o=>o.renderRoot?.querySelector(t)??null;return Ou(s,i,{get(){return r(this)}})}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let I2;function Iu(t){return(e,s)=>Ou(e,s,{get(){return(this.renderRoot??(I2??=document.createDocumentFragment())).querySelectorAll(t)}})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var z2=Dt`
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
`,F2=/;\s+$/;function D2(t){return t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}function hc(t){const{property:e,value:s,element:i}=t;if(s){let n=i.getAttribute("style")||"";n&&(n.match(F2)||(n+=";"),n+=" ");const r=`${e}: ${s}`;return n.includes(r)?void 0:`${n}${r};`}return null}var hn,Se=class extends ms{constructor(){super(),l2(this,hn,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(e,s)=>{if(this.internals?.states)try{s?this.internals.states.add(e):this.internals.states.delete(e)}catch(i){if(String(i).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw i}},has:e=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(e)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let t=this.constructor;for(let[e,s]of t.elementProperties)s.default==="inherit"&&s.initial!==void 0&&typeof e=="string"&&this.customStates.set(`initial-${e}-${s.initial}`,!0)}static get styles(){const t=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[z2,...t]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(t,e,s){a2(this,hn)||(this.constructor.elementProperties.forEach((i,n)=>{i.reflect&&this[n]!=null&&this.initialReflectedProperties.set(n,this[n])}),c2(this,hn,!0)),super.attributeChangedCallback(t,e,s)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,s)=>{t.has(s)&&this[s]==null&&(this[s]=e)})}firstUpdated(t){super.firstUpdated(t),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(e=>{e.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(t){try{super.update(t)}catch(e){if(this.didSSR&&!this.hasUpdated){const s=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});s.error=e,this.dispatchEvent(s)}throw e}}setStyle(t,e){if(!this.style){const s=hc({property:D2(t),value:e,element:this});s&&this.setAttribute("style",s);return}this.style[t]=e}setStyleProperty(t,e){if(!this.style){const s=hc({property:t,value:e,element:this});s&&this.setAttribute("style",s);return}this.style.setProperty(t,e)}relayNativeEvent(t,e){t.stopImmediatePropagation(),this.dispatchEvent(new t.constructor(t.type,{...t,...e}))}};hn=new WeakMap;w([f()],Se.prototype,"dir",2);w([f()],Se.prototype,"lang",2);w([f({type:Boolean,reflect:!0,attribute:"did-ssr"})],Se.prototype,"didSSR",2);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var B2=()=>({observedAttributes:["custom-error"],checkValidity(t){const e={message:"",isValid:!0,invalidKeys:[]};return t.customError&&(e.message=t.customError,e.isValid=!1,e.invalidKeys=["customError"]),e}}),Lt=class extends Se{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=t=>{t.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new Su))},this.handleInteraction=t=>{const e=this.emittedEvents;e.includes(t.type)||e.push(t.type),e.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[B2()]}static get observedAttributes(){const t=new Set(super.observedAttributes||[]);for(const e of this.validators)if(e.observedAttributes)for(const s of e.observedAttributes)t.add(s);return[...t]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(t=>{this.addEventListener?.(t,this.handleInteraction)})}firstUpdated(...t){super.firstUpdated(...t),this.updateValidity()}willUpdate(t){if(t.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),t.has("value")||t.has("disabled")||t.has("defaultValue")){const e=this.value;this.updateFormValue(e)}t.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(t),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(t){if(Array.isArray(t)){if(this.name){const e=new FormData;for(const s of t)e.append(this.name,s);this.setValue(e,e)}}else this.setValue(t,t)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(t){t?this.setAttribute("form",t):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...t){const e=t[0],s=t[1];let i=t[2];i||(i=this.validationTarget),this.internals.setValidity(e,s,i||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){const t=!!this.required,e=this.internals.validity.valid,s=this.hasInteracted;this.customStates.set("required",t),this.customStates.set("optional",!t),this.customStates.set("invalid",!e),this.customStates.set("valid",e),this.customStates.set("user-invalid",!e&&s),this.customStates.set("user-valid",e&&s)}setCustomValidity(t){if(!t){this.customError=null,this.setValidity({});return}this.customError=t,this.setValidity({customError:!0},t,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(t){this.disabled=t,this.updateValidity()}formStateRestoreCallback(t,e){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...t){const[e,s]=t;this.internals.setFormValue(e,s)}get allValidators(){const t=this.constructor.validators||[],e=this.validators||[];return[...t,...e]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}const t=this.allValidators;if(!t?.length)return;const e={customError:!!this.customError},s=this.validationTarget||this.input||void 0;let i="";for(const n of t){const{isValid:r,message:o,invalidKeys:a}=n.checkValidity(this);r||(i||(i=o),a?.length>=0&&a.forEach(l=>e[l]=!0))}i||(i=this.validationMessage),this.setValidity(e,i,s)}};Lt.formAssociated=!0;w([f({reflect:!0})],Lt.prototype,"name",2);w([f({type:Boolean})],Lt.prototype,"disabled",2);w([f({state:!0,attribute:!1})],Lt.prototype,"valueHasChanged",2);w([f({state:!0,attribute:!1})],Lt.prototype,"hasInteracted",2);w([f({attribute:"custom-error",reflect:!0})],Lt.prototype,"customError",2);w([f({attribute:!1,state:!0,type:Object})],Lt.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var pc={small:"s",medium:"m",large:"l"},fc=new Set;function qa(t,e){e in pc&&!fc.has(`${t}:${e}`)&&(fc.add(`${t}:${e}`),console.warn(`[${t}] size="${e}" is deprecated. Use size="${pc[e]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ka=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=s=>{const i=s.target;(this.slotNames.includes("[default]")&&!i.name||i.name&&this.slotNames.includes(i.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(t=>{if(t.nodeType===Node.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===Node.ELEMENT_NODE){const e=t;if(e.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(t){return this.host.querySelector?.(`:scope > [slot="${t}"]`)!==null}test(t,e){return e&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[e]:t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){const t=this.host.shadowRoot;t&&"addEventListener"in t&&t.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){const t=this.host.shadowRoot;t&&"removeEventListener"in t&&t.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Wa=Dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var N2=Dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var V2=Dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function gt(t,e){const s={waitUntilFirstUpdate:!1,...e};return(i,n)=>{const{update:r}=i,o=Array.isArray(t)?t:[t];i.update=function(a){o.forEach(l=>{const d=l;if(a.has(d)){const h=a.get(d),u=this[d];h!==u&&(!s.waitUntilFirstUpdate||this.hasUpdated)&&this[n](h,u)}}),r.call(this,a)}}}const zo=new Set,ps=new Map;let Zt,Xa="ltr",Ga="en";const zu=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(zu){const t=new MutationObserver(Du);Xa=document.documentElement.dir||"ltr",Ga=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Fu(...t){t.map(e=>{const s=e.$code.toLowerCase();ps.has(s)?ps.set(s,Object.assign(Object.assign({},ps.get(s)),e)):ps.set(s,e),Zt||(Zt=e)}),Du()}function Du(){zu&&(Xa=document.documentElement.dir||"ltr",Ga=document.documentElement.lang||navigator.language),[...zo.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}let j2=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){zo.add(this.host)}hostDisconnected(){zo.delete(this.host)}dir(){return`${this.host.dir||Xa}`.toLowerCase()}lang(){const e=`${this.host.lang||Ga}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return Zt?Zt.$code.toLowerCase():"en"}}getTranslationData(e){var s,i;let n;try{n=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}const r=n.language.toLowerCase(),o=(i=(s=n.region)===null||s===void 0?void 0:s.toLowerCase())!==null&&i!==void 0?i:"",a=ps.get(`${r}-${o}`),l=ps.get(r);return{locale:n,language:r,region:o,primary:a,secondary:l}}exists(e,s){var i;const{primary:n,secondary:r}=this.getTranslationData((i=s.lang)!==null&&i!==void 0?i:this.lang());return s=Object.assign({includeFallback:!1},s),!!(n&&n[e]||r&&r[e]||s.includeFallback&&Zt&&Zt[e])}term(e,...s){const{primary:i,secondary:n}=this.getTranslationData(this.lang());let r;if(i&&i[e])r=i[e];else if(n&&n[e])r=n[e];else if(Zt&&Zt[e])r=Zt[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof r=="function"?r(...s):r}date(e,s){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),s).format(e)}number(e,s){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),s).format(e)}relativeTime(e,s,i){return new Intl.RelativeTimeFormat(this.lang(),i).format(e,s)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Bu={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(t,e,s)=>`${t} moved to position ${e} of ${s}`,columns:"Columns",compactPageXOfY:(t,e)=>`${t} of ${e}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:t=>`Create "${t}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:t=>`Enter at least ${t} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:t=>`Enter up to ${t} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:t=>`Filter by ${t}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,heading:"Heading",headingLevel:t=>`Heading ${t}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(t,e)=>`Insert ${t} by ${e} table`,italic:"Italic",jumpBackwardX:t=>`Jump back ${t} pages`,jumpForwardX:t=>`Jump forward ${t} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:t=>t===1?"1 character":`${t} characters`,numCharactersRemaining:t=>t===1?"1 character remaining":`${t} characters remaining`,numOptionsAvailable:t=>t===0?"No options available":t===1?"1 option available":`${t} options available`,numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,numRowsCopied:t=>t===1?"1 row copied":`${t} rows copied`,numRowsSelected:t=>t===1?"1 row selected":`${t} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(t,e,s)=>`${t}, ${e} of ${s}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(t,e)=>`Page ${t} of ${e}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:t=>t===1?"Select a range no longer than 1 day":`Select a range no longer than ${t} days`,rangeTooShort:t=>t===1?"Select a range at least 1 day long":`Select a range at least ${t} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(t,e)=>`${t} rows, ${e} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(t,e)=>`${t} of ${e}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:t=>`Selected: ${t}`,selectedRangeLabel:t=>`Selected range: ${t}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(t,e)=>`Showing ${t} of ${e} rows`,showingXtoYofZ:(t,e,s)=>`${t}–${e} of ${s}`,showPassword:"Show password",slideNum:t=>`Slide ${t}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(t,e)=>`Step ${t} of ${e}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:t=>t===1?"1 suggestion available":`${t} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:t=>`${t} added`,tagAlreadyAdded:t=>`${t} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:t=>`${t} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:t=>t===1?"Add at least 1 tag":`Add at least ${t} tags`,tooManyTags:t=>t===1?"Add no more than 1 tag":`Add no more than ${t} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};Fu(Bu);var U2=Bu;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Li=class extends j2{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};Fu(U2);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Jt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4},Ai=t=>(...e)=>({_$litDirective$:t,values:e});let Ti=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,s,i){this._$Ct=e,this._$AM=s,this._$Ci=i}_$AS(e,s){return this.update(e,s)}update(e,s){return this.render(...s)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const T=Ai(class extends Ti{constructor(t){if(super(t),t.type!==Jt.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(i=>i!=="")));for(const i in e)e[i]&&!this.nt?.has(i)&&this.st.add(i);return this.render(e)}const s=t.element.classList;for(const i of this.st)i in e||(s.remove(i),this.st.delete(i));for(const i in e){const n=!!e[i];n===this.st.has(i)||this.nt?.has(i)||(n?(s.add(i),this.st.add(i)):(s.remove(i),this.st.delete(i)))}return ht}});/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Y=t=>t??$;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Nu=Symbol.for(""),H2=t=>{if(t?.r===Nu)return t?._$litStatic$},mc=(t,...e)=>({_$litStatic$:e.reduce((s,i,n)=>s+(r=>{if(r._$litStatic$!==void 0)return r._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${r}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(i)+t[n+1],t[0]),r:Nu}),vc=new Map,Y2=t=>(e,...s)=>{const i=s.length;let n,r;const o=[],a=[];let l,d=0,h=!1;for(;d<i;){for(l=e[d];d<i&&(r=s[d],(n=H2(r))!==void 0);)l+=n+e[++d],h=!0;d!==i&&a.push(r),o.push(l),d++}if(d===i&&o.push(e[i]),h){const u=o.join("$$lit$$");(e=vc.get(u))===void 0&&(o.raw=o,vc.set(u,e=o)),s=a}return t(e,...s)},Wr=Y2(c);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var B=class extends Lt{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new Ka(this,"[default]","start","end"),this.localize=new Li(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,ku()]}handleSizeChange(){qa(this.localName,this.size)}constructLightDOMButton(){const t=document.createElement("button");for(const e of this.attributes)e.name!=="style"&&t.setAttribute(e.name,e.value);return t.type=this.type,t.style.position="absolute !important",t.style.width="0 !important",t.style.height="0 !important",t.style.clipPath="inset(50%) !important",t.style.overflow="hidden !important",t.style.whiteSpace="nowrap !important",this.name&&(t.name=this.name),t.value=this.value||"",t}handleClick(t){if(this.disabled||this.loading){t.preventDefault(),t.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let s=!1;const i=()=>{if(s||(s=!0,window.removeEventListener("click",n),t.defaultPrevented))return;const r=this.constructLightDOMButton();this.parentElement?.append(r),r.click(),r.remove()},n=r=>{r===t&&i()};window.addEventListener("click",n),setTimeout(i)}handleInvalid(){this.dispatchEvent(new Su)}handleLabelSlotChange(){const t=this.labelSlot.assignedNodes({flatten:!0});let e=!1,s=!1,i=!1,n=!1;[...t].forEach(r=>{if(r.nodeType===Node.ELEMENT_NODE){const o=r;o.localName==="wa-icon"?(s=!0,e||(e=o.label!==void 0)):n=!0}else r.nodeType===Node.TEXT_NODE&&(r.textContent?.trim()||"").length>0&&(i=!0)}),this.isIconButton=s&&!i&&!n,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!e&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...t){}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}render(){const t=this.isLink(),e=t?mc`a`:mc`button`;return Wr`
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
        ${this.withCaret?Wr`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?Wr`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${e}>
    `}};B.shadowRootOptions={...Lt.shadowRootOptions,delegatesFocus:!0};B.css=[N2,V2,Wa];w([z(".button")],B.prototype,"button",2);w([z("slot:not([name])")],B.prototype,"labelSlot",2);w([D()],B.prototype,"invalid",2);w([D()],B.prototype,"isIconButton",2);w([f()],B.prototype,"title",2);w([f({reflect:!0})],B.prototype,"variant",2);w([f({reflect:!0})],B.prototype,"appearance",2);w([f({reflect:!0})],B.prototype,"size",2);w([gt("size")],B.prototype,"handleSizeChange",1);w([f({attribute:"with-caret",type:Boolean,reflect:!0})],B.prototype,"withCaret",2);w([f({attribute:"with-start",type:Boolean})],B.prototype,"withStart",2);w([f({attribute:"with-end",type:Boolean})],B.prototype,"withEnd",2);w([f({type:Boolean})],B.prototype,"disabled",2);w([f({type:Boolean,reflect:!0})],B.prototype,"loading",2);w([f({type:Boolean,reflect:!0})],B.prototype,"pill",2);w([f()],B.prototype,"type",2);w([f({reflect:!0})],B.prototype,"name",2);w([f({reflect:!0})],B.prototype,"value",2);w([f({reflect:!0})],B.prototype,"href",2);w([f()],B.prototype,"target",2);w([f()],B.prototype,"rel",2);w([f()],B.prototype,"download",2);w([f({attribute:"formaction"})],B.prototype,"formAction",2);w([f({attribute:"formenctype"})],B.prototype,"formEnctype",2);w([f({attribute:"formmethod"})],B.prototype,"formMethod",2);w([f({attribute:"formnovalidate",type:Boolean})],B.prototype,"formNoValidate",2);w([f({attribute:"formtarget"})],B.prototype,"formTarget",2);w([gt("disabled",{waitUntilFirstUpdate:!0})],B.prototype,"handleDisabledChange",1);w([gt("href")],B.prototype,"handleHrefChange",1);w([gt("loading",{waitUntilFirstUpdate:!0})],B.prototype,"handleLoadingChange",1);B=w([E("wa-button")],B);B.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var q2=Dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Fo=class extends Se{constructor(){super(...arguments),this.localize=new Li(this)}render(){return c`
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
    `}};Fo.css=q2;Fo=w([E("wa-spinner")],Fo);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var K2=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var W2=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var X2=Dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xr="",Gr="";function kn(){return Xr||(Xr=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),Xr}function Vu(){return Gr||(Gr=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),Gr}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var G2="",Do="";function Z2(){return G2.replace(/\/$/,"")}function J2(t){Do=t}function Q2(){if(!Do){const t=document.querySelector("[data-fa-kit-code]");t&&J2(t.getAttribute("data-fa-kit-code")||"")}return Do}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gc="7.3.0";function ju(t,e,s){let i="solid";return e==="chisel"&&(i="chisel-regular"),e==="etch"&&(i="etch-solid"),e==="graphite"&&(i="graphite-thin"),e==="jelly"&&(i="jelly-regular",s==="duo-regular"&&(i="jelly-duo-regular"),s==="fill-regular"&&(i="jelly-fill-regular")),e==="jelly-duo"&&(i="jelly-duo-regular"),e==="jelly-fill"&&(i="jelly-fill-regular"),e==="notdog"&&(s==="solid"&&(i="notdog-solid"),s==="duo-solid"&&(i="notdog-duo-solid")),e==="notdog-duo"&&(i="notdog-duo-solid"),e==="slab"&&((s==="solid"||s==="regular")&&(i="slab-regular"),s==="press-regular"&&(i="slab-press-regular")),e==="slab-press"&&(i="slab-press-regular"),e==="slab-duo"&&(i="slab-duo-regular"),e==="slab-press-duo"&&(i="slab-press-duo-regular"),e==="thumbprint"&&(i="thumbprint-light"),e==="utility"&&(i="utility-semibold"),e==="utility-duo"&&(i="utility-duo-semibold"),e==="utility-fill"&&(i="utility-fill-semibold"),e==="whiteboard"&&(i="whiteboard-semibold"),e==="mosaic"&&(i="mosaic-solid"),e==="pixel"&&(i="pixel-regular"),e==="vellum"&&(i="vellum-solid"),e==="classic"&&(s==="thin"&&(i="thin"),s==="light"&&(i="light"),s==="regular"&&(i="regular"),s==="solid"&&(i="solid")),e==="duotone"&&(s==="thin"&&(i="duotone-thin"),s==="light"&&(i="duotone-light"),s==="regular"&&(i="duotone-regular"),s==="solid"&&(i="duotone")),e==="sharp"&&(s==="thin"&&(i="sharp-thin"),s==="light"&&(i="sharp-light"),s==="regular"&&(i="sharp-regular"),s==="solid"&&(i="sharp-solid")),e==="sharp-duotone"&&(s==="thin"&&(i="sharp-duotone-thin"),s==="light"&&(i="sharp-duotone-light"),s==="regular"&&(i="sharp-duotone-regular"),s==="solid"&&(i="sharp-duotone-solid")),e==="brands"&&(i="brands"),i}function t0(t,e,s){const i=ju(t,e,s),n=Z2();if(n)return`${n}/${i}/${t}.svg`;const r=Q2();return r.length>0?`https://ka-p.fontawesome.com/releases/v${gc}/svgs/${i}/${t}.svg?token=${encodeURIComponent(r)}`:`https://ka-f.fontawesome.com/releases/v${gc}/svgs/${i}/${t}.svg`}var e0={name:"default",resolver:(t,e,s)=>t0(t,e||kn(),s||Vu()),mutator:(t,e)=>{if(t.hasAttribute("fill")||t.setAttribute("fill","currentColor"),e&&!t.hasAttribute("data-duotone-initialized")){const s=e.family||kn(),{variant:i}=e;if(s==="duotone"||s==="sharp-duotone"||s==="notdog-duo"||s==="notdog"&&i==="duo-solid"||s==="jelly-duo"||s==="jelly"&&i==="duo-regular"||s==="utility-duo"||s==="slab-duo"||s==="slab-press-duo"||s==="thumbprint"){const n=[...t.querySelectorAll("path")],r=n.find(a=>!a.hasAttribute("opacity")),o=n.find(a=>a.hasAttribute("opacity"));if(!r||!o)return;if(r.setAttribute("data-duotone-primary",""),o.setAttribute("data-duotone-secondary",""),e.swapOpacity&&r&&o){const a=o.getAttribute("opacity")||"0.4";r.style.setProperty("--path-opacity",a),o.style.setProperty("--path-opacity","1")}t.setAttribute("data-duotone-initialized","")}}}},s0=e0;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var i0={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function n0(t){return`data:image/svg+xml,${encodeURIComponent(t)}`}var qi={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},wc=new Map,r0={name:"system",resolver:(t,e="classic",s="solid")=>{const i=a=>{const l=a?.[s]?.[t]??(qi[s]??qi.solid)[t]??qi.regular[t]??qi.regular["circle-question"];return l?n0(l):""},n=ju(t,kn(),Vu()),r=i0[n];if(!r)return i();let o=wc.get(n);return o||(o=r().then(a=>a.default,()=>{}),wc.set(n,o)),o.then(i)},mutator:t=>{t.hasAttribute("fill")||t.setAttribute("fill","currentColor")}},o0=r0;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var a0=[s0,o0],Uu=new Set;function l0(t){Uu.add(t)}function c0(t){Uu.delete(t)}function Zr(t){return a0.find(e=>e.name===t)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{I:d0}=T2,yc=t=>t,u0=(t,e)=>t?._$litType$!==void 0,h0=t=>t.strings===void 0,bc=()=>document.createComment(""),Gs=(t,e,s)=>{const i=t._$AA.parentNode,n=e===void 0?t._$AB:e._$AA;if(s===void 0){const r=i.insertBefore(bc(),n),o=i.insertBefore(bc(),n);s=new d0(r,o,t,t.options)}else{const r=s._$AB.nextSibling,o=s._$AM,a=o!==t;if(a){let l;s._$AQ?.(t),s._$AM=t,s._$AP!==void 0&&(l=t._$AU)!==o._$AU&&s._$AP(l)}if(r!==n||a){let l=s._$AA;for(;l!==r;){const d=yc(l).nextSibling;yc(i).insertBefore(l,n),l=d}}}return s},ze=(t,e,s=t)=>(t._$AI(e,s),t),p0={},Za=(t,e=p0)=>t._$AH=e,f0=t=>t._$AH,Jr=t=>{t._$AR(),t._$AA.remove()};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Zs=Symbol(),Ki=Symbol(),Qr,to=new Map,Q=class extends Se{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(t,e)=>{let s;if(e?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=c`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,await this.updateComplete;const i=this.shadowRoot.querySelector("[part='svg']");return typeof e.mutator=="function"&&e.mutator(i,this),this.svg}try{if(s=await fetch(t,{mode:"cors"}),!s.ok)return s.status===410?Zs:Ki}catch{return Ki}try{const i=document.createElement("div");i.innerHTML=await s.text();const n=i.firstElementChild;if(n?.tagName?.toLowerCase()!=="svg")return Zs;Qr||(Qr=new DOMParser);const o=Qr.parseFromString(n.outerHTML,"text/html").body.querySelector("svg");return o?(o.part.add("svg"),document.adoptNode(o)):Zs}catch{return Zs}}}connectedCallback(){super.connectedCallback(),l0(this)}firstUpdated(t){super.firstUpdated(t),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),c0(this)}async getIconSource(){const t=Zr(this.library),e=this.family||kn();if(this.name&&t){const s=this.canvas==="auto"||this.autoWidth;let i;try{i=await t.resolver(this.name,e,this.variant,s)}catch{i=void 0}return{url:i,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){const{url:t,fromLibrary:e}=await this.getIconSource(),s=e?Zr(this.library):void 0;if(!t){this.svg=null;return}let i=to.get(t);i||(i=this.resolveIcon(t,s),to.set(t,i));const n=await i;n===Ki&&to.delete(t);const r=await this.getIconSource();if(t===r.url){if(u0(n)){this.svg=n;return}switch(n){case Ki:case Zs:this.svg=null,this.dispatchEvent(new K2);break;default:this.svg=n.cloneNode(!0),s?.mutator?.(this.svg,this),this.dispatchEvent(new W2)}}}willUpdate(t){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(t)}updated(t){super.updated(t);const e=Zr(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);const s=this.shadowRoot?.querySelector("svg");s&&e?.mutator?.(s,this)}render(){return this.hasUpdated?this.svg:c`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};Q.css=X2;w([D()],Q.prototype,"svg",2);w([f({reflect:!0})],Q.prototype,"name",2);w([f({reflect:!0})],Q.prototype,"family",2);w([f({reflect:!0})],Q.prototype,"variant",2);w([f({reflect:!0})],Q.prototype,"canvas",2);w([f({attribute:"auto-width",type:Boolean,reflect:!0})],Q.prototype,"autoWidth",2);w([f({attribute:"swap-opacity",type:Boolean,reflect:!0})],Q.prototype,"swapOpacity",2);w([f()],Q.prototype,"src",2);w([f()],Q.prototype,"label",2);w([f({reflect:!0})],Q.prototype,"library",2);w([f({type:Number,reflect:!0})],Q.prototype,"rotate",2);w([f({type:String,reflect:!0})],Q.prototype,"flip",2);w([f({type:String,reflect:!0})],Q.prototype,"animation",2);w([gt("label")],Q.prototype,"handleLabelChange",1);w([gt(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],Q.prototype,"setIcon",1);Q=w([E("wa-icon")],Q);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var m0=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Hu(t,e){const s=t.metaKey||t.ctrlKey||t.shiftKey||t.altKey;t.key==="Enter"&&!s&&setTimeout(()=>{!t.defaultPrevented&&!t.isComposing&&y0(e)})}var v0=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),g0=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),w0=t=>{const e=t?.localName;if(!e||!!!v0.get(e))return!1;if(e!=="input"&&e!=="wa-input")return!0;const i=t.type;return!!g0.get(i)};function y0(t){let e=null;if("form"in t&&(e=t.form),!e&&"getForm"in t&&(e=t.getForm()),!e)return;const s=Array.from(e.elements),i=s.find(n=>n.type==="submit");if(i){if(i.matches(":disabled"))return;["input","button"].includes(i.localName)?e.requestSubmit(i):i.click();return}s.filter(w0).length===1&&e.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var b0=Dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Yu=Dt`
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
 */const qu=Ai(class extends Ti{constructor(t){if(super(t),t.type!==Jt.PROPERTY&&t.type!==Jt.ATTRIBUTE&&t.type!==Jt.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!h0(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===ht||e===$)return e;const s=t.element,i=t.name;if(t.type===Jt.PROPERTY){if(e===s[i])return ht}else if(t.type===Jt.BOOLEAN_ATTRIBUTE){if(!!e===s.hasAttribute(i))return ht}else if(t.type===Jt.ATTRIBUTE&&s.getAttribute(i)===e+"")return ht;return Za(t),e}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var I=class extends Lt{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.hasSlotController=new Ka(this,"hint","label"),this.localize=new Li(this),this.title="",this.type="text",this._value=null,this.defaultValue=this.getAttribute("value")||null,this.size="m",this.appearance="outlined",this.pill=!1,this.label="",this.hint="",this.withClear=!1,this.placeholder="",this.readonly=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.withoutSpinButtons=!1,this.required=!1,this.spellcheck=!0,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,ku()]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(t){this._value!==t&&(this.valueHasChanged=!0,this._value=t)}updateFormValue(t){if(t==null){this.setValue("",null);return}super.updateFormValue(t)}handleSizeChange(){qa(this.localName,this.size)}handleChange(t){this.value=this.input.value,this.relayNativeEvent(t,{bubbles:!0,composed:!0})}handleClearClick(t){t.preventDefault(),this.value!==""&&(this.value="",this.updateComplete.then(()=>{this.dispatchEvent(new m0),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})),this.input.focus()}handleInput(){this.value=this.input.value}handleKeyDown(t){Hu(t,this)}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}updated(t){if(super.updated(t),t.has("value")||t.has("defaultValue")||t.has("type")){const s=["number","date","time","datetime-local"];this.input&&s.includes(this.type)&&this.value&&this.input.value!==this.value&&(this._value=this.input.value),this.customStates.set("blank",!this.value),this.updateValidity()}t.size===1&&t.has("validity")||this.updateValidity()}handleStepChange(){this.input.step=String(this.step),this.updateValidity()}focus(t){this.input.focus(t)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(t,e,s="none"){this.input.setSelectionRange(t,e,s)}setRangeText(t,e,s,i="preserve"){const n=e??this.input.selectionStart,r=s??this.input.selectionEnd;this.input.setRangeText(t,n,r,i),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){"showPicker"in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}formResetCallback(){this.value=null,this.input&&(this.input.value=this.value),super.formResetCallback()}render(){const t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),s=this.label?!0:!!t,i=this.hint?!0:!!e,n=this.withClear&&!this.disabled&&!this.readonly,r=(!this.didSSR||this.hasUpdated)&&n&&(typeof this.value=="number"||this.value&&this.value.length>0);return c`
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
          .value=${qu(this.value??"")}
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

        ${r?c`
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
    `}};I.css=[Wa,Yu,b0];I.shadowRootOptions={...Lt.shadowRootOptions,delegatesFocus:!0};w([z("input")],I.prototype,"input",2);w([f()],I.prototype,"title",2);w([f({reflect:!0})],I.prototype,"type",2);w([D()],I.prototype,"value",1);w([f({attribute:"value",reflect:!0})],I.prototype,"defaultValue",2);w([f({reflect:!0})],I.prototype,"size",2);w([gt("size")],I.prototype,"handleSizeChange",1);w([f({reflect:!0})],I.prototype,"appearance",2);w([f({type:Boolean,reflect:!0})],I.prototype,"pill",2);w([f()],I.prototype,"label",2);w([f({attribute:"hint"})],I.prototype,"hint",2);w([f({attribute:"with-clear",type:Boolean})],I.prototype,"withClear",2);w([f()],I.prototype,"placeholder",2);w([f({type:Boolean,reflect:!0})],I.prototype,"readonly",2);w([f({attribute:"password-toggle",type:Boolean})],I.prototype,"passwordToggle",2);w([f({attribute:"password-visible",type:Boolean})],I.prototype,"passwordVisible",2);w([f({attribute:"without-spin-buttons",type:Boolean,reflect:!0})],I.prototype,"withoutSpinButtons",2);w([f({type:Boolean,reflect:!0})],I.prototype,"required",2);w([f()],I.prototype,"pattern",2);w([f({type:Number})],I.prototype,"minlength",2);w([f({type:Number})],I.prototype,"maxlength",2);w([f()],I.prototype,"min",2);w([f()],I.prototype,"max",2);w([f()],I.prototype,"step",2);w([f()],I.prototype,"autocapitalize",2);w([f({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="off"),toAttribute:t=>t?"on":"off"}})],I.prototype,"autocorrect",2);w([f()],I.prototype,"autocomplete",2);w([f({type:Boolean})],I.prototype,"autofocus",2);w([f()],I.prototype,"enterkeyhint",2);w([f({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="false"),toAttribute:t=>t?"true":"false"}})],I.prototype,"spellcheck",2);w([f()],I.prototype,"inputmode",2);w([f({attribute:"with-label",type:Boolean})],I.prototype,"withLabel",2);w([f({attribute:"with-hint",type:Boolean})],I.prototype,"withHint",2);w([gt("step",{waitUntilFirstUpdate:!0})],I.prototype,"handleStepChange",1);I=w([E("wa-input")],I);I.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _0=Dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*Ku(t=document.activeElement){t!=null&&(yield t,"shadowRoot"in t&&t.shadowRoot&&t.shadowRoot.mode!=="closed"&&(yield*Ku(t.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function x0(t,e){try{t.setPointerCapture(e.pointerId)}catch{}}var eo=typeof window<"u"&&"ontouchstart"in window,Wi=class{constructor(t,e){this.isActive=!1,this.isDragging=!1,this.handleDragStart=s=>{const i="touches"in s?s.touches[0].clientX:s.clientX,n="touches"in s?s.touches[0].clientY:s.clientY;this.isDragging||!eo&&s.buttons>1||(this.isDragging=!0,s instanceof PointerEvent&&x0(this.element,s),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(i,n))},this.handleDragStop=s=>{const i="changedTouches"in s?s.changedTouches[0].clientX:s.clientX,n="changedTouches"in s?s.changedTouches[0].clientY:s.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(i,n)},this.handleDragMove=s=>{const i="touches"in s?s.touches[0].clientX:s.clientX,n="touches"in s?s.touches[0].clientY:s.clientY;window.getSelection()?.removeAllRanges(),this.options.move(i,n)},this.element=t,this.options={start:()=>{},stop:()=>{},move:()=>{},...e},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),eo&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),eo&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(t){(t!==void 0?t:!this.isActive)?this.start():this.stop()}};let $0="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict",C0=(t=21)=>{let e="",s=crypto.getRandomValues(new Uint8Array(t|=0));for(;t--;)e+=$0[s[t]&63];return e};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function wt(t,e,s){const i=n=>Object.is(n,-0)?0:n;return t<e?i(e):t>s?i(s):i(t)}function k0(t=""){return`${t}${C0()}`}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Wu="important",S0=" !"+Wu,K=Ai(class extends Ti{constructor(t){if(super(t),t.type!==Jt.ATTRIBUTE||t.name!=="style"||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,s)=>{const i=t[s];return i==null?e:e+`${s=s.includes("-")?s:s.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${i};`},"")}update(t,[e]){const{style:s}=t.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(const i of this.ft)e[i]==null&&(this.ft.delete(i),i.includes("-")?s.removeProperty(i):s[i]=null);for(const i in e){const n=e[i];if(n!=null){this.ft.add(i);const r=typeof n=="string"&&n.endsWith(S0);i.includes("-")||r?s.setProperty(i,r?n.slice(0,-11):n,r?Wu:""):s[i]=n}}return ht}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function so(t,e,s){const i=(t-e)/s;return Math.abs(i-Math.round(i))>1e-9}var L0=()=>({observedAttributes:["min","max","step"],checkValidity(t){const e={message:"",isValid:!0,invalidKeys:[]},s=(i,n,r,o)=>{if(typeof document>"u")return"";const a=document.createElement("input");return a.type="range",a.min=String(n),a.max=String(r),a.step=String(o),a.value=String(i),a.checkValidity(),a.validationMessage};if(t.isRange){const i=t.minValue,n=t.maxValue;if(i<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=s(i,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(n>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=s(n,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1){const r=so(i,t.min,t.step),o=so(n,t.min,t.step);if(r||o){e.isValid=!1,e.invalidKeys.push("stepMismatch");const a=r?i:n;return e.message=s(a,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}}}else{const i=t.value;if(i<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=s(i,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(i>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=s(i,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1&&so(i,t.min,t.step))return e.isValid=!1,e.invalidKeys.push("stepMismatch"),e.message=s(i,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}return e}}),F=class extends Lt{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new Ka(this,"hint","label"),this.localize=new Li(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,L0()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){const e=this._value??this.minValue??0;return wt(e,this.min,this.max)}const t=this._value??this.defaultValue;return wt(t,this.min,this.max)}set value(t){t=Number(t)??this.minValue,this._value!==t&&(this.valueHasChanged=!0,this._value=t)}get isRange(){return this.range}handleSizeChange(){qa(this.localName,this.size)}firstUpdated(t){super.firstUpdated(t),this.isRange?(this.draggableThumbMin=new Wi(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,s)=>{this.setThumbValueFromCoordinates(e,s,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new Wi(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,s)=>{this.setThumbValueFromCoordinates(e,s,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new Wi(this.track,{start:(e,s)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{const i=this.getValueFromCoordinates(e,s),n=Math.abs(i-this.minValue),r=Math.abs(i-this.maxValue);if(n===r)if(i>this.maxValue)this.activeThumb="max";else if(i<this.minValue)this.activeThumb="min";else{const o=this.localize.dir()==="rtl",a=this.orientation==="vertical",l=a?s:e,d=this.lastTrackPosition||l;this.lastTrackPosition=l;const h=l>d!==o&&!a||l<d&&a;this.activeThumb=h?"max":"min"}else this.activeThumb=n<=r?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(e,s,this.activeThumb),this.showRangeTooltips()},move:(e,s)=>{this.activeThumb&&this.setThumbValueFromCoordinates(e,s,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new Wi(this.slider,{start:(e,s)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(e,s),this.showTooltip()},move:(e,s)=>{this.setValueFromCoordinates(e,s)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(t){this.isRange&&(t.has("minValue")||t.has("maxValue")||t.has("min")||t.has("max"))&&(this.minValue=wt(this.minValue,this.min,this.maxValue),this.maxValue=wt(this.maxValue,this.minValue,this.max)),super.willUpdate(t)}updated(t){if(this.isRange&&(t.has("minValue")||t.has("maxValue"))&&this.updateFormValue(),t.has("disabled")||t.has("readonly")){const e=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(e),this.draggableThumbMax&&this.draggableThumbMax.toggle(e)),this.draggableTrack&&this.draggableTrack.toggle(e)}super.updated(t)}formDisabledCallback(t){this.disabled=t}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(t){const e=Number(this.step),s=Number(this.min),i=Number(this.max);t=Math.round((t-s)/e)*e+s,t=wt(t,s,i);const n=r=>(String(r).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(t.toFixed(Math.max(n(e),n(s))))}getPercentageFromValue(t){return(t-this.min)/(this.max-this.min)*100}getValueFromCoordinates(t,e){const s=this.localize.dir()==="rtl",i=this.orientation==="vertical",{top:n,right:r,bottom:o,left:a,height:l,width:d}=this.trackBoundingClientRect,h=i?e:t,u=i?{start:n,end:o,size:l}:{start:a,end:r,size:d},p=(i||s?u.end-h:h-u.start)/u.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*p)}handleBlur(){this.isRange?requestAnimationFrame(()=>{const t=this.shadowRoot?.activeElement;t===this.thumbMin||t===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(t){const e=t.target;this.isRange?(e===this.thumbMin?this.activeThumb="min":e===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(t){const e=this.localize.dir()==="rtl",s=t.target;if(this.disabled||this.readonly||this.isRange&&(s===this.thumbMin?this.activeThumb="min":s===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;const i=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value;let n=i;switch(t.key){case"ArrowUp":case(e?"ArrowLeft":"ArrowRight"):t.preventDefault(),n=this.clampAndRoundToStep(i+this.step);break;case"ArrowDown":case(e?"ArrowRight":"ArrowLeft"):t.preventDefault(),n=this.clampAndRoundToStep(i-this.step);break;case"Home":t.preventDefault(),n=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":t.preventDefault(),n=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":t.preventDefault();const r=Math.max(i+(this.max-this.min)/10,i+this.step);n=this.clampAndRoundToStep(r);break;case"PageDown":t.preventDefault();const o=Math.min(i-(this.max-this.min)/10,i-this.step);n=this.clampAndRoundToStep(o);break;case"Enter":Hu(t,this);return}n!==i&&(this.isRange?(this.activeThumb==="min"?n>this.maxValue?(this.maxValue=n,this.minValue=n):this.minValue=Math.max(this.min,n):n<this.minValue?(this.minValue=n,this.maxValue=n):this.maxValue=Math.min(this.max,n),this.updateFormValue()):this.value=wt(n,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(t){t.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(t,e){const s=this.value;this.value=this.getValueFromCoordinates(t,e),this.value!==s&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(t,e,s){const i=this.getValueFromCoordinates(t,e),n=s==="min"?this.minValue:this.maxValue;s==="min"?i>this.maxValue?(this.maxValue=i,this.minValue=i):this.minValue=Math.max(this.min,i):i<this.minValue?(this.minValue=i,this.maxValue=i):this.maxValue=Math.min(this.max,i),n!==(s==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;const t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(t&&(t.open=!0),e&&(e.open=!1)):this.activeThumb==="max"&&(e&&(e.open=!0),t&&(t.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;const t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");t&&(t.open=!1),e&&(e.open=!1)}updateFormValue(t){if(this.isRange){const e=new FormData;e.append(this.name||"",String(this.minValue)),e.append(this.name||"",String(this.maxValue)),this.setValue(e,e);return}super.updateFormValue(t)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(const t of Ku())if(t===this.thumbMin){this.thumbMin.blur();break}else if(t===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){const t=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=wt(t,this.min,this.maxValue),this.updateFormValue()}else{const t=this.clampAndRoundToStep(this.value-this.step);this.value=t}}stepUp(){if(this.isRange){const t=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=wt(t,this.minValue,this.max),this.updateFormValue()}else{const t=this.clampAndRoundToStep(this.value+this.step);this.value=t}}render(){const t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),s=this.label?!0:!!t,i=this.hint?!0:!!e,n=this.hasSlotController.test("reference"),r=T({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),o=[];if(this.withMarkers)for(let v=this.min;v<=this.max;v+=this.step)o.push(this.getPercentageFromValue(v));const a=c`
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
        `:"",h=n?c`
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

        <div id="slider" part="slider" class=${r}>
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
          class=${r}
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
      `}}};F.formAssociated=!0;F.observeSlots=!0;F.css=[Wa,Yu,_0];w([z("#slider")],F.prototype,"slider",2);w([z("#thumb")],F.prototype,"thumb",2);w([z("#thumb-min")],F.prototype,"thumbMin",2);w([z("#thumb-max")],F.prototype,"thumbMax",2);w([z("#track")],F.prototype,"track",2);w([z("#tooltip")],F.prototype,"tooltip",2);w([f()],F.prototype,"label",2);w([f({attribute:"hint"})],F.prototype,"hint",2);w([f({reflect:!0})],F.prototype,"name",2);w([f({type:Number,attribute:"min-value"})],F.prototype,"minValue",2);w([f({type:Number,attribute:"max-value"})],F.prototype,"maxValue",2);w([f({attribute:"value",reflect:!0,type:Number})],F.prototype,"defaultValue",2);w([D()],F.prototype,"value",1);w([f({type:Boolean,reflect:!0})],F.prototype,"range",2);w([f({type:Boolean})],F.prototype,"disabled",2);w([f({type:Boolean,reflect:!0})],F.prototype,"readonly",2);w([f({reflect:!0})],F.prototype,"orientation",2);w([f({reflect:!0})],F.prototype,"size",2);w([gt("size")],F.prototype,"handleSizeChange",1);w([f({attribute:"indicator-offset",type:Number})],F.prototype,"indicatorOffset",2);w([f({type:Number})],F.prototype,"min",2);w([f({type:Number})],F.prototype,"max",2);w([f({type:Number})],F.prototype,"step",2);w([f({type:Boolean})],F.prototype,"autofocus",2);w([f({attribute:"tooltip-distance",type:Number})],F.prototype,"tooltipDistance",2);w([f({attribute:"tooltip-placement",reflect:!0})],F.prototype,"tooltipPlacement",2);w([f({attribute:"with-markers",type:Boolean})],F.prototype,"withMarkers",2);w([f({attribute:"with-tooltip",type:Boolean})],F.prototype,"withTooltip",2);w([f({attribute:"with-label",type:Boolean})],F.prototype,"withLabel",2);w([f({attribute:"with-hint",type:Boolean})],F.prototype,"withHint",2);w([f({attribute:!1})],F.prototype,"valueFormatter",2);F=w([E("wa-slider")],F);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var A0=Dt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var T0=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var E0=class extends Event{constructor(t){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=t}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var P0=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var R0=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var M0=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var O0=Dt`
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
`;const be=Math.min,se=Math.max,Sn=Math.round,Xi=Math.floor,ie=t=>({x:t,y:t}),I0={left:"right",right:"left",bottom:"top",top:"bottom"};function Xu(t,e,s){return se(t,be(e,s))}function Rs(t,e){return typeof t=="function"?t(e):t}function Ge(t){return t.split("-")[0]}function Ms(t){return t.split("-")[1]}function Gu(t){return t==="x"?"y":"x"}function Ja(t){return t==="y"?"height":"width"}function te(t){const e=t[0];return e==="t"||e==="b"?"y":"x"}function Qa(t){return Gu(te(t))}function z0(t,e,s){s===void 0&&(s=!1);const i=Ms(t),n=Qa(t),r=Ja(n);let o=n==="x"?i===(s?"end":"start")?"right":"left":i==="start"?"bottom":"top";return e.reference[r]>e.floating[r]&&(o=Ln(o)),[o,Ln(o)]}function F0(t){const e=Ln(t);return[Bo(t),e,Bo(e)]}function Bo(t){return t.includes("start")?t.replace("start","end"):t.replace("end","start")}const _c=["left","right"],xc=["right","left"],D0=["top","bottom"],B0=["bottom","top"];function N0(t,e,s){switch(t){case"top":case"bottom":return s?e?xc:_c:e?_c:xc;case"left":case"right":return e?D0:B0;default:return[]}}function V0(t,e,s,i){const n=Ms(t);let r=N0(Ge(t),s==="start",i);return n&&(r=r.map(o=>o+"-"+n),e&&(r=r.concat(r.map(Bo)))),r}function Ln(t){const e=Ge(t);return I0[e]+t.slice(e.length)}function j0(t){var e,s,i,n;return{top:(e=t.top)!=null?e:0,right:(s=t.right)!=null?s:0,bottom:(i=t.bottom)!=null?i:0,left:(n=t.left)!=null?n:0}}function Zu(t){return typeof t!="number"?j0(t):{top:t,right:t,bottom:t,left:t}}function An(t){const{x:e,y:s,width:i,height:n}=t;return{width:i,height:n,top:s,left:e,right:e+i,bottom:s+n,x:e,y:s}}function $c(t,e,s){let{reference:i,floating:n}=t;const r=te(e),o=Qa(e),a=Ja(o),l=Ge(e),d=r==="y",h=i.x+i.width/2-n.width/2,u=i.y+i.height/2-n.height/2,v=i[a]/2-n[a]/2;let p;switch(l){case"top":p={x:h,y:i.y-n.height};break;case"bottom":p={x:h,y:i.y+i.height};break;case"right":p={x:i.x+i.width,y:u};break;case"left":p={x:i.x-n.width,y:u};break;default:p={x:i.x,y:i.y}}const g=Ms(e);return g&&(p[o]+=v*(g==="end"?1:-1)*(s&&d?-1:1)),p}async function U0(t,e){var s;e===void 0&&(e={});const{x:i,y:n,platform:r,rects:o,elements:a,strategy:l}=t,{boundary:d="clippingAncestors",rootBoundary:h="viewport",elementContext:u="floating",altBoundary:v=!1,padding:p=0}=Rs(e,t),g=Zu(p),b=a[v?u==="floating"?"reference":"floating":u],_=An(await r.getClippingRect({element:(s=await(r.isElement==null?void 0:r.isElement(b)))==null||s?b:b.contextElement||await(r.getDocumentElement==null?void 0:r.getDocumentElement(a.floating)),boundary:d,rootBoundary:h,strategy:l})),S=u==="floating"?{x:i,y:n,width:o.floating.width,height:o.floating.height}:o.reference,C=await(r.getOffsetParent==null?void 0:r.getOffsetParent(a.floating)),k=await(r.isElement==null?void 0:r.isElement(C))&&await(r.getScale==null?void 0:r.getScale(C))||{x:1,y:1},L=An(r.convertOffsetParentRelativeRectToViewportRelativeRect?await r.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:S,offsetParent:C,strategy:l}):S);return{top:(_.top-L.top+g.top)/k.y,bottom:(L.bottom-_.bottom+g.bottom)/k.y,left:(_.left-L.left+g.left)/k.x,right:(L.right-_.right+g.right)/k.x}}const H0=50,Y0=async(t,e,s)=>{const{placement:i="bottom",strategy:n="absolute",middleware:r=[],platform:o}=s,a=o.detectOverflow?o:{...o,detectOverflow:U0},l=await(o.isRTL==null?void 0:o.isRTL(e));let d=await o.getElementRects({reference:t,floating:e,strategy:n}),{x:h,y:u}=$c(d,i,l),v=i,p=0;const g={};for(let y=0;y<r.length;y++){const b=r[y];if(!b)continue;const{name:_,fn:S}=b,{x:C,y:k,data:L,reset:R}=await S({x:h,y:u,initialPlacement:i,placement:v,strategy:n,middlewareData:g,rects:d,platform:a,elements:{reference:t,floating:e}});h=C??h,u=k??u,g[_]={...g[_],...L},R&&p<H0&&(p++,typeof R=="object"&&(R.placement&&(v=R.placement),R.rects&&(d=R.rects===!0?await o.getElementRects({reference:t,floating:e,strategy:n}):R.rects),{x:h,y:u}=$c(d,v,l)),y=-1)}return{x:h,y:u,placement:v,strategy:n,middlewareData:g}},q0=t=>({name:"arrow",options:t,async fn(e){const{x:s,y:i,placement:n,rects:r,platform:o,elements:a,middlewareData:l}=e,{element:d,padding:h=0}=Rs(t,e)||{};if(d==null)return{};const u=Zu(h),v={x:s,y:i},p=Qa(n),g=Ja(p),y=await o.getDimensions(d),b=p==="y",_=b?"top":"left",S=b?"bottom":"right",C=b?"clientHeight":"clientWidth",k=r.reference[g]+r.reference[p]-v[p]-r.floating[g],L=v[p]-r.reference[p],R=await(o.getOffsetParent==null?void 0:o.getOffsetParent(d));let P=R?R[C]:0;(!P||!await(o.isElement==null?void 0:o.isElement(R)))&&(P=a.floating[C]||r.floating[g]);const O=k/2-L/2,st=P/2-y[g]/2-1,X=be(u[_],st),ut=be(u[S],st),ce=P-y[g]-ut,Nt=P/2-y[g]/2+O,Tt=Xu(X,Nt,ce),Me=!l.arrow&&Ms(n)!=null&&Nt!==Tt&&r.reference[g]/2-(Nt<X?X:ut)-y[g]/2<0,Gt=Me?Nt<X?Nt-X:Nt-ce:0;return{[p]:v[p]+Gt,data:{[p]:Tt,centerOffset:Nt-Tt-Gt,...Me&&{alignmentOffset:Gt}},reset:Me}}}),K0=function(t){return t===void 0&&(t={}),{name:"flip",options:t,async fn(e){var s,i;const{placement:n,middlewareData:r,rects:o,initialPlacement:a,platform:l,elements:d}=e,{mainAxis:h=!0,crossAxis:u=!0,fallbackPlacements:v,fallbackStrategy:p="bestFit",fallbackAxisSideDirection:g="none",flipAlignment:y=!0,...b}=Rs(t,e);if((s=r.arrow)!=null&&s.alignmentOffset)return{};const _=Ge(n),S=te(a),C=Ge(a)===a,k=await(l.isRTL==null?void 0:l.isRTL(d.floating)),L=v||(C||!y?[Ln(a)]:F0(a)),R=g!=="none";!v&&R&&L.push(...V0(a,y,g,k));const P=[a,...L],O=await l.detectOverflow(e,b),st=[];let X=((i=r.flip)==null?void 0:i.overflows)||[];if(h&&st.push(O[_]),u){const Tt=z0(n,o,k);st.push(O[Tt[0]],O[Tt[1]])}if(X=[...X,{placement:n,overflows:st}],!st.every(Tt=>Tt<=0)){var ut,ce;const Tt=(((ut=r.flip)==null?void 0:ut.index)||0)+1,Me=P[Tt];if(Me&&(!(u==="alignment"?S!==te(Me):!1)||X.every(Et=>te(Et.placement)===S?Et.overflows[0]>0:!0)))return{data:{index:Tt,overflows:X},reset:{placement:Me}};let Gt=(ce=X.filter(Oe=>Oe.overflows[0]<=0).sort((Oe,Et)=>Oe.overflows[1]-Et.overflows[1])[0])==null?void 0:ce.placement;if(!Gt)switch(p){case"bestFit":{var Nt;const Oe=(Nt=X.filter(Et=>{if(R){const de=te(Et.placement);return de===S||de==="y"}return!0}).map(Et=>[Et.placement,Et.overflows.filter(de=>de>0).reduce((de,Hm)=>de+Hm,0)]).sort((Et,de)=>Et[1]-de[1])[0])==null?void 0:Nt[0];Oe&&(Gt=Oe);break}case"initialPlacement":Gt=a;break}if(n!==Gt)return{reset:{placement:Gt}}}return{}}}},W0=new Set(["left","top"]);async function X0(t,e){const{placement:s,platform:i,elements:n}=t,r=await(i.isRTL==null?void 0:i.isRTL(n.floating)),o=Ge(s),a=Ms(s),l=te(s)==="y",d=W0.has(o)?-1:1,h=r&&l?-1:1,u=Rs(e,t);let{mainAxis:v,crossAxis:p,alignmentAxis:g}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return a&&typeof g=="number"&&(p=a==="end"?g*-1:g),l?{x:p*h,y:v*d}:{x:v*d,y:p*h}}const G0=function(t){return t===void 0&&(t=0),{name:"offset",options:t,async fn(e){var s,i;const{x:n,y:r,placement:o,middlewareData:a}=e,l=await X0(e,t);return o===((s=a.offset)==null?void 0:s.placement)&&(i=a.arrow)!=null&&i.alignmentOffset?{}:{x:n+l.x,y:r+l.y,data:{...l,placement:o}}}}},Z0=function(t){return t===void 0&&(t={}),{name:"shift",options:t,async fn(e){const{x:s,y:i,placement:n,platform:r}=e,{mainAxis:o=!0,crossAxis:a=!1,limiter:l={fn:S=>{let{x:C,y:k}=S;return{x:C,y:k}}},...d}=Rs(t,e),h={x:s,y:i},u=await r.detectOverflow(e,d),v=te(n),p=Gu(v);let g=h[p],y=h[v];const b=(S,C)=>Xu(C+u[S==="y"?"top":"left"],C,C-u[S==="y"?"bottom":"right"]);o&&(g=b(p,g)),a&&(y=b(v,y));const _=l.fn({...e,[p]:g,[v]:y});return{..._,data:{x:_.x-s,y:_.y-i,enabled:{[p]:o,[v]:a}}}}}},J0=function(t){return t===void 0&&(t={}),{name:"size",options:t,async fn(e){const{placement:s,rects:i,platform:n,elements:r}=e,{apply:o=()=>{},...a}=Rs(t,e),l=await n.detectOverflow(e,a),d=Ge(s),h=Ms(s),u=te(s)==="y",{width:v,height:p}=i.floating;let g,y;d==="top"||d==="bottom"?(g=d,y=h===(await(n.isRTL==null?void 0:n.isRTL(r.floating))?"start":"end")?"left":"right"):(y=d,g=h==="end"?"top":"bottom");const b=p-l.top-l.bottom,_=v-l.left-l.right,S=be(p-l[g],b),C=be(v-l[y],_),k=e.middlewareData.shift,L=!k;let R=S,P=C;k!=null&&k.enabled.x&&(P=_),k!=null&&k.enabled.y&&(R=b),L&&!h&&(u?P=v-2*se(l.left,l.right):R=p-2*se(l.top,l.bottom)),await o({...e,availableWidth:P,availableHeight:R});const O=await n.getDimensions(r.floating);return v!==O.width||p!==O.height?{reset:{rects:!0}}:{}}}};function lr(){return typeof window<"u"}function Os(t){return Ju(t)?(t.nodeName||"").toLowerCase():"#document"}function at(t){var e;return(t==null||(e=t.ownerDocument)==null?void 0:e.defaultView)||window}function ae(t){var e;return(e=(Ju(t)?t.ownerDocument:t.document)||window.document)==null?void 0:e.documentElement}function Ju(t){return lr()?t instanceof Node||t instanceof at(t).Node:!1}function Ht(t){return lr()?t instanceof Element||t instanceof at(t).Element:!1}function Le(t){return lr()?t instanceof HTMLElement||t instanceof at(t).HTMLElement:!1}function Cc(t){return!lr()||typeof ShadowRoot>"u"?!1:t instanceof ShadowRoot||t instanceof at(t).ShadowRoot}function cr(t){const{overflow:e,overflowX:s,overflowY:i,display:n}=Yt(t);return/auto|scroll|overlay|hidden|clip/.test(e+i+s)&&n!=="inline"&&n!=="contents"}function Q0(t){return/^(table|td|th)$/.test(Os(t))}function dr(t){try{if(t.matches(":popover-open"))return!0}catch{}try{return t.matches(":modal")}catch{return!1}}const t1=/transform|translate|scale|rotate|perspective|filter/,e1=/paint|layout|strict|content/,Fe=t=>!!t&&t!=="none";let io;function ur(t){const e=Ht(t)?Yt(t):t;return Fe(e.transform)||Fe(e.translate)||Fe(e.scale)||Fe(e.rotate)||Fe(e.perspective)||!tl()&&(Fe(e.backdropFilter)||Fe(e.filter))||t1.test(e.willChange||"")||e1.test(e.contain||"")}function s1(t){let e=Ze(t);for(;Le(e)&&!ai(e);){if(ur(e))return e;if(dr(e))return null;e=Ze(e)}return null}function tl(){return io==null&&(io=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),io}function ai(t){return/^(html|body|#document)$/.test(Os(t))}function Yt(t){return at(t).getComputedStyle(t)}function hr(t){return Ht(t)?{scrollLeft:t.scrollLeft,scrollTop:t.scrollTop}:{scrollLeft:t.scrollX,scrollTop:t.scrollY}}function Ze(t){if(Os(t)==="html")return t;const e=t.assignedSlot||t.parentNode||Cc(t)&&t.host||ae(t);return Cc(e)?e.host:e}function Qu(t){const e=Ze(t);return ai(e)?(t.ownerDocument||t).body:Le(e)&&cr(e)?e:Qu(e)}function xs(t,e,s){var i;e===void 0&&(e=[]),s===void 0&&(s=!0);const n=Qu(t),r=n===((i=t.ownerDocument)==null?void 0:i.body),o=at(n);if(r){const a=No(o);return e.concat(o,o.visualViewport||[],cr(n)?n:[],a&&s?xs(a):[])}else return e.concat(n,xs(n,[],s))}function No(t){return t.parent&&Object.getPrototypeOf(t.parent)?t.frameElement:null}function th(t){const e=Yt(t);let s=parseFloat(e.width)||0,i=parseFloat(e.height)||0;const n=Le(t),r=n?t.offsetWidth:s,o=n?t.offsetHeight:i,a=Sn(s)!==r||Sn(i)!==o;return a&&(s=r,i=o),{width:s,height:i,$:a}}function el(t){return Ht(t)?t:t.contextElement}function vs(t){const e=el(t);if(!Le(e))return ie(1);const s=e.getBoundingClientRect(),{width:i,height:n,$:r}=th(e);let o=(r?Sn(s.width):s.width)/i,a=(r?Sn(s.height):s.height)/n;return(!o||!Number.isFinite(o))&&(o=1),(!a||!Number.isFinite(a))&&(a=1),{x:o,y:a}}const i1=ie(0);function eh(t){const e=at(t);return!tl()||!e.visualViewport?i1:{x:e.visualViewport.offsetLeft,y:e.visualViewport.offsetTop}}function n1(t,e,s){return e===void 0&&(e=!1),!!s&&e&&s===at(t)}function Je(t,e,s,i){e===void 0&&(e=!1),s===void 0&&(s=!1);const n=t.getBoundingClientRect(),r=el(t);let o=ie(1);e&&(i?Ht(i)&&(o=vs(i)):o=vs(t));const a=n1(r,s,i)?eh(r):ie(0);let l=(n.left+a.x)/o.x,d=(n.top+a.y)/o.y,h=n.width/o.x,u=n.height/o.y;if(r&&i){const v=at(r),p=Ht(i)?at(i):i;let g=v,y=No(g);for(;y&&p!==g;){const b=vs(y),_=y.getBoundingClientRect(),S=Yt(y),C=_.left+(y.clientLeft+parseFloat(S.paddingLeft))*b.x,k=_.top+(y.clientTop+parseFloat(S.paddingTop))*b.y;l*=b.x,d*=b.y,h*=b.x,u*=b.y,l+=C,d+=k,g=at(y),y=No(g)}}return An({width:h,height:u,x:l,y:d})}function pr(t,e){const s=hr(t).scrollLeft;return e?e.left+s:Je(ae(t)).left+s}function sh(t,e){const s=t.getBoundingClientRect(),i=s.left+e.scrollLeft-pr(t,s),n=s.top+e.scrollTop;return{x:i,y:n}}function r1(t){let{elements:e,rect:s,offsetParent:i,strategy:n}=t;const r=n==="fixed",o=ae(i),a=e?dr(e.floating):!1;if(i===o||a&&r)return s;let l={scrollLeft:0,scrollTop:0},d=ie(1);const h=ie(0),u=Le(i);if((u||!r)&&((Os(i)!=="body"||cr(o))&&(l=hr(i)),u)){const p=Je(i);d=vs(i),h.x=p.x+i.clientLeft,h.y=p.y+i.clientTop}const v=o&&!u&&!r?sh(o,l):ie(0);return{width:s.width*d.x,height:s.height*d.y,x:s.x*d.x-l.scrollLeft*d.x+h.x+v.x,y:s.y*d.y-l.scrollTop*d.y+h.y+v.y}}function o1(t){return t.getClientRects?Array.from(t.getClientRects()):[]}function a1(t){const e=hr(t),s=t.ownerDocument.body,i=se(t.scrollWidth,t.clientWidth,s.scrollWidth,s.clientWidth),n=se(t.scrollHeight,t.clientHeight,s.scrollHeight,s.clientHeight);let r=-e.scrollLeft+pr(t);const o=-e.scrollTop;return Yt(s).direction==="rtl"&&(r+=se(t.clientWidth,s.clientWidth)-i),{width:i,height:n,x:r,y:o}}const l1=25;function c1(t,e,s){s===void 0&&(s="viewport");const i=s==="layoutViewport",n=at(t),r=ae(t),o=n.visualViewport;let a=r.clientWidth,l=r.clientHeight,d=0,h=0;if(o){const v=!tl()||e==="fixed";i?v||(d=-o.offsetLeft,h=-o.offsetTop):(a=o.width,l=o.height,v&&(d=o.offsetLeft,h=o.offsetTop))}if(pr(r)<=0){const v=r.ownerDocument,p=v.body,g=getComputedStyle(p),y=v.compatMode==="CSS1Compat"&&parseFloat(g.marginLeft)+parseFloat(g.marginRight)||0,b=Math.abs(r.clientWidth-p.clientWidth-y),_=getComputedStyle(r).scrollbarGutter==="stable both-edges"?b/2:b;_<=l1&&(a-=_)}return{width:a,height:l,x:d,y:h}}function d1(t,e){const s=Je(t,!0,e==="fixed"),i=s.top+t.clientTop,n=s.left+t.clientLeft,r=vs(t),o=t.clientWidth*r.x,a=t.clientHeight*r.y,l=n*r.x,d=i*r.y;return{width:o,height:a,x:l,y:d}}function kc(t,e,s){let i;if(e==="viewport"||e==="layoutViewport")i=c1(t,s,e);else if(e==="document")i=a1(ae(t));else if(Ht(e))i=d1(e,s);else{const n=eh(t);i={x:e.x-n.x,y:e.y-n.y,width:e.width,height:e.height}}return An(i)}function u1(t,e){const s=e.get(t);if(s)return s;let i=xs(t,[],!1).filter(a=>Ht(a)&&Os(a)!=="body"),n=null;const r=Yt(t).position==="fixed";let o=r?Ze(t):t;for(;Ht(o)&&!ai(o);){const a=Yt(o),l=ur(o),d=n?n.position:r?"fixed":"";!l&&(d==="fixed"||d==="absolute"&&a.position==="static")?i=i.filter(u=>u!==o):n=a,o=Ze(o)}return e.set(t,i),i}function h1(t){let{element:e,boundary:s,rootBoundary:i,strategy:n}=t;const o=[...s==="clippingAncestors"?dr(e)?[]:u1(e,this._c):[].concat(s),i],a=kc(e,o[0],n);let l=a.top,d=a.right,h=a.bottom,u=a.left;for(let v=1;v<o.length;v++){const p=kc(e,o[v],n);l=se(p.top,l),d=be(p.right,d),h=be(p.bottom,h),u=se(p.left,u)}return{width:d-u,height:h-l,x:u,y:l}}function p1(t){const{width:e,height:s}=th(t);return{width:e,height:s}}function f1(t,e,s){const i=Le(e),n=ae(e),r=s==="fixed",o=Je(t,!0,r,e);let a={scrollLeft:0,scrollTop:0};const l=ie(0);if((i||!r)&&((Os(e)!=="body"||cr(n))&&(a=hr(e)),i)){const v=Je(e,!0,r,e);l.x=v.x+e.clientLeft,l.y=v.y+e.clientTop}!i&&n&&(l.x=pr(n));const d=n&&!i&&!r?sh(n,a):ie(0),h=o.left+a.scrollLeft-l.x-d.x,u=o.top+a.scrollTop-l.y-d.y;return{x:h,y:u,width:o.width,height:o.height}}function no(t){return Yt(t).position==="static"}function Sc(t,e){if(!Le(t)||Yt(t).position==="fixed")return null;if(e)return e(t);let s=t.offsetParent;return ae(t)===s&&(s=s.ownerDocument.body),s}function ih(t,e){const s=at(t);if(dr(t))return s;if(!Le(t)){let n=Ze(t);for(;n&&!ai(n);){if(Ht(n)&&!no(n))return n;n=Ze(n)}return s}let i=Sc(t,e);for(;i&&Q0(i)&&no(i);)i=Sc(i,e);return i&&ai(i)&&no(i)&&!ur(i)?s:i||s1(t)||s}const m1=async function(t){const e=this.getOffsetParent||ih,s=this.getDimensions,i=await s(t.floating);return{reference:f1(t.reference,await e(t.floating),t.strategy),floating:{x:0,y:0,width:i.width,height:i.height}}};function v1(t){return Yt(t).direction==="rtl"}const pn={convertOffsetParentRelativeRectToViewportRelativeRect:r1,getDocumentElement:ae,getClippingRect:h1,getOffsetParent:ih,getElementRects:m1,getClientRects:o1,getDimensions:p1,getScale:vs,isElement:Ht,isRTL:v1};function nh(t,e){return t.x===e.x&&t.y===e.y&&t.width===e.width&&t.height===e.height}function g1(t,e,s){let i=null,n;const r=ae(t);function o(){var h;clearTimeout(n),(h=i)==null||h.disconnect(),i=null}function a(h,u){h===void 0&&(h=!1),u===void 0&&(u=1),o();const v=t.getBoundingClientRect(),{left:p,top:g,width:y,height:b}=v;if(h||e(),!y||!b)return;const _=Xi(g),S=Xi(r.clientWidth-(p+y)),C=Xi(r.clientHeight-(g+b)),k=Xi(p),R={rootMargin:-_+"px "+-S+"px "+-C+"px "+-k+"px",threshold:se(0,be(1,u))||1};let P=!0;function O(st){const X=st[0].intersectionRatio;if(!nh(v,t.getBoundingClientRect()))return a();if(X!==u){if(!P)return a();X?a(!1,X):n=setTimeout(()=>{a(!1,1e-7)},1e3)}P=!1}try{i=new IntersectionObserver(O,{...R,root:r.ownerDocument})}catch{i=new IntersectionObserver(O,R)}i.observe(t)}const l=at(t),d=()=>a(s);return l.addEventListener("resize",d),a(!0),()=>{l.removeEventListener("resize",d),o()}}function w1(t,e,s,i){i===void 0&&(i={});const{ancestorScroll:n=!0,ancestorResize:r=!0,elementResize:o=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=i,d=el(t),h=n||r?[...d?xs(d):[],...e?xs(e):[]]:[];h.forEach(_=>{n&&_.addEventListener("scroll",s),r&&_.addEventListener("resize",s)});const u=d&&a?g1(d,s,r):null;let v=-1,p=null;o&&(p=new ResizeObserver(_=>{let[S]=_;S&&S.target===d&&p&&e&&(p.unobserve(e),cancelAnimationFrame(v),v=requestAnimationFrame(()=>{var C;(C=p)==null||C.observe(e)})),s()}),d&&!l&&p.observe(d),e&&p.observe(e));let g,y=l?Je(t):null;l&&b();function b(){const _=Je(t);y&&!nh(y,_)&&s(),y=_,g=requestAnimationFrame(b)}return s(),()=>{var _;h.forEach(S=>{n&&S.removeEventListener("scroll",s),r&&S.removeEventListener("resize",s)}),u?.(),(_=p)==null||_.disconnect(),p=null,l&&cancelAnimationFrame(g)}}const y1=G0,b1=Z0,_1=K0,Lc=J0,x1=q0,$1=(t,e,s)=>{const i=new Map,n=s??{},r={...pn,...n.platform,_c:i};return Y0(t,e,{...n,platform:r})};function C1(t){return k1(t)}function ro(t){return t.assignedSlot?t.assignedSlot:t.parentNode instanceof ShadowRoot?t.parentNode.host:t.parentNode}function k1(t){for(let e=t;e;e=ro(e))if(e instanceof Element&&getComputedStyle(e).display==="none")return null;for(let e=ro(t);e;e=ro(e)){if(!(e instanceof Element))continue;const s=getComputedStyle(e);if(s.display!=="contents"&&(s.position!=="static"||ur(s)||e.tagName==="BODY"))return e}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ac(t){return t!==null&&typeof t=="object"&&"getBoundingClientRect"in t&&("contextElement"in t?t instanceof Element:!0)}var S1=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),j=class extends Se{constructor(){super(...arguments),this.localize=new Li(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){const t=this.anchorEl.getBoundingClientRect(),e=this.popup.getBoundingClientRect(),s=this.placement.includes("top")||this.placement.includes("bottom");let i=0,n=0,r=0,o=0,a=0,l=0,d=0,h=0;s?t.top<e.top?(i=t.left,n=t.bottom,r=t.right,o=t.bottom,a=e.left,l=e.top,d=e.right,h=e.top):(i=e.left,n=e.bottom,r=e.right,o=e.bottom,a=t.left,l=t.top,d=t.right,h=t.top):t.left<e.left?(i=t.right,n=t.top,r=e.left,o=e.top,a=t.right,l=t.bottom,d=e.left,h=e.bottom):(i=e.right,n=e.top,r=t.left,o=t.top,a=e.right,l=e.bottom,d=t.left,h=t.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${i}px`),this.style.setProperty("--hover-bridge-top-left-y",`${n}px`),this.style.setProperty("--hover-bridge-top-right-x",`${r}px`),this.style.setProperty("--hover-bridge-top-right-y",`${o}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${d}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${h}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=S1,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(t){super.updated(t),t.has("active")&&(this.active?this.start():this.stop()),t.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){const t=this.getRootNode();this.anchorEl=t.getElementById(this.anchor)}else this.anchor instanceof Element||Ac(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();const t=w1(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){t();return}this.cleanup=t}async stop(){return new Promise(t=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>t())):t()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;const t=[y1({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?t.push(Lc({apply:({rects:i})=>{const n=this.sync==="width"||this.sync==="both",r=this.sync==="height"||this.sync==="both";this.popup.style.width=n?`${i.reference.width}px`:"",this.popup.style.height=r?`${i.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let e;this.SUPPORTS_POPOVER&&!Ac(this.anchor)&&this.boundary==="scroll"&&(e=xs(this.anchorEl).filter(i=>i instanceof Element)),this.flip&&t.push(_1({boundary:this.flipBoundary||e,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&t.push(b1({boundary:this.shiftBoundary||e,padding:this.shiftPadding})),this.autoSize?t.push(Lc({boundary:this.autoSizeBoundary||e,padding:this.autoSizePadding,apply:({availableWidth:i,availableHeight:n})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${n}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${i}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&t.push(x1({element:this.arrowEl,padding:this.arrowPadding}));const s=this.SUPPORTS_POPOVER?i=>pn.getOffsetParent(i,C1):pn.getOffsetParent;$1(this.anchorEl,this.popup,{placement:this.placement,middleware:t,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...pn,getOffsetParent:s}}).then(({x:i,y:n,middlewareData:r,placement:o})=>{const a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[o.split("-")[0]];if(this.setAttribute("data-current-placement",o),Object.assign(this.popup.style,{left:`${i}px`,top:`${n}px`}),this.arrow){const d=r.arrow.x,h=r.arrow.y;let u="",v="",p="",g="";if(this.arrowPlacement==="start"){const y=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=typeof h=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",v=a?y:"",g=a?"":y}else if(this.arrowPlacement==="end"){const y=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";v=a?"":y,g=a?y:"",p=typeof h=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(g=typeof d=="number"?"calc(50% - var(--arrow-size-diagonal))":"",u=typeof h=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(g=typeof d=="number"?`${d}px`:"",u=typeof h=="number"?`${h}px`:"");Object.assign(this.arrowEl.style,{top:u,right:v,bottom:p,left:g,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new M0)}render(){return c`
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
    `}};j.css=O0;w([z(".popup")],j.prototype,"popup",2);w([z(".arrow")],j.prototype,"arrowEl",2);w([f({attribute:!1,type:Boolean})],j.prototype,"SUPPORTS_POPOVER",2);w([f()],j.prototype,"anchor",2);w([f({type:Boolean,reflect:!0})],j.prototype,"active",2);w([f({reflect:!0})],j.prototype,"placement",2);w([f()],j.prototype,"boundary",2);w([f({type:Number})],j.prototype,"distance",2);w([f({type:Number})],j.prototype,"skidding",2);w([f({type:Boolean})],j.prototype,"arrow",2);w([f({attribute:"arrow-placement"})],j.prototype,"arrowPlacement",2);w([f({attribute:"arrow-padding",type:Number})],j.prototype,"arrowPadding",2);w([f({type:Boolean})],j.prototype,"flip",2);w([f({attribute:"flip-fallback-placements",converter:{fromAttribute:t=>t.split(" ").map(e=>e.trim()).filter(e=>e!==""),toAttribute:t=>t.join(" ")}})],j.prototype,"flipFallbackPlacements",2);w([f({attribute:"flip-fallback-strategy"})],j.prototype,"flipFallbackStrategy",2);w([f({type:Object})],j.prototype,"flipBoundary",2);w([f({attribute:"flip-padding",type:Number})],j.prototype,"flipPadding",2);w([f({type:Boolean})],j.prototype,"shift",2);w([f({type:Object})],j.prototype,"shiftBoundary",2);w([f({attribute:"shift-padding",type:Number})],j.prototype,"shiftPadding",2);w([f({attribute:"auto-size"})],j.prototype,"autoSize",2);w([f()],j.prototype,"sync",2);w([f({type:Object})],j.prototype,"autoSizeBoundary",2);w([f({attribute:"auto-size-padding",type:Number})],j.prototype,"autoSizePadding",2);w([f({attribute:"hover-bridge",type:Boolean})],j.prototype,"hoverBridge",2);j=w([E("wa-popup")],j);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var je=[];function L1(t){Vo(t),je.push(t)}function Vo(t){for(let e=je.length-1;e>=0;e--)if(je[e]===t){je.splice(e,1);break}}function A1(t){return je.length>0&&je[je.length-1]===t}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Tc(t,e){return new Promise(s=>{function i(n){n.target===t&&(t.removeEventListener(e,i),s())}t.addEventListener(e,i)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function Ec(t,e){t.getAnimations(),t.classList.add(e),await new Promise(i=>requestAnimationFrame(()=>i()));const s=[];for(const i of t.getAnimations())i instanceof CSSAnimation&&i.effect?.getComputedTiming().endTime!==1/0&&s.push(i.finished);await Promise.allSettled(s),t.classList.remove(e)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Pc(t,e){for(;e;){if(e===t)return!0;e instanceof Element&&e.assignedSlot?e=e.assignedSlot:e.parentNode?e=e.parentNode:e instanceof ShadowRoot?e=e.host:e=null}return!1}var W=class extends Se{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=t=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||t.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=t=>{t.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=t=>{this.hasTrigger("manual")||t.key==="Escape"&&this.open&&A1(this)&&(t.preventDefault(),t.stopPropagation(),this.hide())},this.handleDocumentClick=t=>{this.hasTrigger("manual")||this.anchor&&t.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=t=>{const e=t.relatedTarget,s=!!(e&&this.anchor&&Pc(this.anchor,e)),i=!!(e&&Pc(this,e));s||i||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=k0("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Vo(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(t){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(t)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(t){return this.trigger.split(" ").includes(t)}addToAriaLabelledBy(t,e){const i=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);i.includes(e)||(i.push(e),t.setAttribute("aria-labelledby",i.join(" ")))}removeFromAriaLabelledBy(t,e){const n=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(r=>r!==e);n.length>0?t.setAttribute("aria-labelledby",n.join(" ")):t.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}const t=new T0;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),L1(this)),this.body.hidden=!1,this.popup.active=!0,await Ec(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new R0)}else{const t=new E0;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Vo(this),await Ec(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new P0)}}handleForChange(){const t=this.getRootNode?.();if(!t)return;const e=this.for?t.getElementById?.(this.for):null,s=this.anchor;if(e===s)return;this.dismissedByPress=!1;const{signal:i}=this.eventController;e&&(this.addToAriaLabelledBy(e,this.id),e.addEventListener("blur",this.handleBlur,{capture:!0,signal:i}),e.addEventListener("focus",this.handleFocus,{capture:!0,signal:i}),e.addEventListener("click",this.handleClick,{signal:i}),e.addEventListener("pointerdown",this.handlePointerDown,{signal:i}),e.addEventListener("mouseover",this.handleMouseOver,{signal:i}),e.addEventListener("mouseout",this.handleMouseOut,{signal:i})),s&&(this.removeFromAriaLabelledBy(s,this.id),s.removeEventListener("blur",this.handleBlur,{capture:!0}),s.removeEventListener("focus",this.handleFocus,{capture:!0}),s.removeEventListener("click",this.handleClick),s.removeEventListener("pointerdown",this.handlePointerDown),s.removeEventListener("mouseover",this.handleMouseOver),s.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=e}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,Tc(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,Tc(this,"wa-after-hide")}render(){return c`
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
    `}};W.css=A0;W.dependencies={"wa-popup":j};w([z("slot:not([name])")],W.prototype,"defaultSlot",2);w([z(".body")],W.prototype,"body",2);w([z("wa-popup")],W.prototype,"popup",2);w([f()],W.prototype,"placement",2);w([f({type:Boolean,reflect:!0})],W.prototype,"disabled",2);w([f({type:Number})],W.prototype,"distance",2);w([f({type:Boolean,reflect:!0})],W.prototype,"open",2);w([f({type:Number})],W.prototype,"skidding",2);w([f({attribute:"show-delay",type:Number})],W.prototype,"showDelay",2);w([f({attribute:"hide-delay",type:Number})],W.prototype,"hideDelay",2);w([f()],W.prototype,"trigger",2);w([f({attribute:"without-arrow",type:Boolean,reflect:!0})],W.prototype,"withoutArrow",2);w([f()],W.prototype,"for",2);w([D()],W.prototype,"anchor",2);w([gt("open",{waitUntilFirstUpdate:!0})],W.prototype,"handleOpenChange",1);w([gt("for")],W.prototype,"handleForChange",1);w([gt(["distance","placement","skidding"])],W.prototype,"handleOptionsChange",1);w([gt("disabled")],W.prototype,"handleDisabledChange",1);W=w([E("wa-tooltip")],W);const rh="ms-row-menu";function oh(t){if(t instanceof CustomEvent&&t.type===rh)return t.detail;const{top:e,left:s,bottom:i,right:n}=t.currentTarget.getBoundingClientRect();return{top:e,left:s,bottom:i,right:n}}function T1(){document.addEventListener("contextmenu",t=>{if(t.pointerType==="touch")return;const s=(t.target instanceof Element?t.target:void 0)?.closest(".ms-row")?.querySelector(".ms-row-more");if(!s)return;t.preventDefault();const i={top:t.clientY,left:t.clientX,bottom:t.clientY,right:t.clientX};s.dispatchEvent(new CustomEvent(rh,{detail:i}))})}const E1='input, textarea, wa-input, wa-textarea, [contenteditable="true"]';function P1(){return navigator.standalone===!0&&navigator.maxTouchPoints>0?Math.max(innerHeight,outerHeight):innerHeight}function R1(){const t=document.documentElement,e=()=>{if(visualViewport&&visualViewport.scale!==1)return;t.style.setProperty("--ms-app-height",`${P1()}px`),(scrollX!==0||scrollY!==0)&&!document.activeElement?.closest(E1)&&scrollTo(0,0)};e(),addEventListener("resize",e),addEventListener("scroll",e),addEventListener("focusout",()=>setTimeout(e))}const ah="/auth/dropbox/",M1="/auth/dropbox",$s="/library",it={radio:"/radio",youtube:"/youtube",playlists:"/playlists",player:"/player",settings:"/settings",dropbox:"/dropbox"},oo=`${it.radio}/find`,O1=["countries","genres","languages"],lh=["country","genre","language"];function Ae(){const[t]=location.hash.slice(1).split("?");return t.startsWith("/")?t:"/"}function ch(){const t=location.hash.slice(1),e=t.indexOf("?");return new URLSearchParams(e===-1?"":t.slice(e+1))}function Vt(t){return`#${t}`}function I1(t){return t.startsWith("#")?t.slice(1):t}function Is(t){const e=t.replace(/\/+$/,"");switch(e){case M1:return{page:"auth-callback"};case it.player:return{page:"player"};case it.settings:return{page:"settings"};case it.dropbox:return{page:"dropbox"};case it.playlists:return{page:"playlists"};case it.youtube:return{page:"youtube"};case it.radio:return{page:"radio"}}const s=H1(e.split("/").slice(1));if(!s)return;const[i,...n]=s;switch(i){case"playlists":return n.length===1?{page:"playlists",playlistId:n[0]}:void 0;case"youtube":return n.length===1?{page:"youtube",artist:n[0]}:void 0;case"radio":{const[r,...o]=n,a=r==="find"?F1(o):void 0;return a&&{page:"radio",directory:a}}case"library":return z1(n);default:return}}function z1([t,...e]){switch(t){case void 0:return{page:"library"};case"dropbox":return{page:"library",source:"dropbox",folder:e};default:return}}function F1(t){if(t.length===0)return{view:"find"};if(t.length===1)return O1.includes(t[0])?{view:"list",list:t[0]}:void 0;const e=D1(t);return e&&{view:"stations",filter:e}}function D1(t){if(t.length%2!==0)return;const e={};for(let s=0;s<t.length;s+=2){const i=lh.find(r=>r===t[s]),n=t[s+1];if(!i||e[i]!==void 0||!n||i==="country"&&!/^[A-Z]{2}$/.test(n))return;e[i]=n}return e}function Qe(t){return`${$s}/dropbox${t.map(e=>`/${encodeURIComponent(e)}`).join("")}`}function li(){return it.radio}function Ue(t){switch(t.view){case"find":return oo;case"list":return`${oo}/${t.list}`;case"stations":{const{filter:e}=t,s=lh.flatMap(i=>{const n=e[i];return n?[`/${i}/${encodeURIComponent(n)}`]:[]});return`${oo}${s.join("")}`}}}function gs(t){const e=t?.trim();return e?`${it.youtube}/${encodeURIComponent(e)}`:it.youtube}function B1(){return it.settings}function N1(){return it.dropbox}function he(t){return t.page==="settings"||t.page==="dropbox"}function Tn(){Pi($s)}function fr(){Is(Ae())?.page!=="dropbox"&&H(N1(),{dive:!0})}function ee(t){return t===void 0?it.playlists:`${it.playlists}/${encodeURIComponent(t)}`}function V1(t,e){if(t.page==="youtube"&&e.page==="youtube"){const s=t.artist===void 0?0:1,i=e.artist===void 0?0:1;return i===s?void 0:i>s?"dive":"back"}if(!(t.page!=="library"||e.page!=="library"||t.source!=="dropbox"||e.source!=="dropbox")&&e.folder.length!==t.folder.length)return e.folder.length>t.folder.length?"dive":"back"}function j1(t,e){return t.page==="player"!=(e.page==="player")}function He(t,e=$s){return t==="library"?e:it[t]}function U1(t,e){const s=t.replace(/\/+$/,"")||"/";return(s==="/"||s===$s)&&e.fresh&&e.picksUp?it.player:void 0}function H1(t){try{return t.filter(Boolean).map(decodeURIComponent)}catch(e){if(e instanceof URIError)return;throw e}}function Y1(t,e){if(e===void 0)return t;switch(t.page){case"radio":return t.directory===void 0?{...t,reveal:e}:t;case"youtube":return{...t,reveal:e};case"playlists":return t.playlistId===void 0?{...t,reveal:e}:t;default:return t}}function sl(){const t=history.state;return typeof t?.dive=="number"?t.dive:0}function H(t,e={}){const s=zs(),i={};e.dive&&(i.dive=sl()+1),e.reveal!==void 0&&(i.reveal=e.reveal),s&&e.replace&&(i.overlay=!0),e.replace||s?history.replaceState(i,"",Vt(t)):history.pushState(i,"",Vt(t)),window.dispatchEvent(new PopStateEvent("popstate"))}function Ei(t,e){const s={replace:!0,reveal:e};if(!zs()){H(t,s);return}window.addEventListener("popstate",()=>H(t,s),{once:!0}),history.back()}function q1(t,e){const s=()=>{history.replaceState({},"",Vt(t)),H(e,{dive:!0})};if(!zs()){s();return}window.addEventListener("popstate",s,{once:!0}),history.back()}function K1(){if(zs())return;const t={overlay:!0};history.pushState(t,"",location.href)}function zs(){return history.state?.overlay===!0}function W1(){const t=history.state;if(typeof t?.reveal!="string")return;const{reveal:e,...s}=t;return history.replaceState(s,"",location.href),e}let En=!1;function dh(t,e){if(t===0){e();return}En=!0,window.addEventListener("popstate",()=>{En=!1,e()},{once:!0}),history.go(-t)}function Pi(t,e=1){if(En)return;const s=Math.min(e,sl());dh(s,()=>{s<e&&H(t,{replace:!0})})}function il(t,e){const s=Ae().replace(/\/+$/,"");if(En||t===s)return;if(e<=0){H(t,{dive:!0});return}const i=Math.min(e,sl()),n=i<e?s.split("/").slice(0,-e).join("/"):void 0;dh(i,()=>{n!==void 0&&H(n,{replace:!0}),H(t,{dive:!0})})}function tt(t){return`Minified Redux error #${t}; visit https://redux.js.org/Errors?code=${t} for the full message or use the non-minified dev environment for full errors. `}var X1=typeof Symbol=="function"&&Symbol.observable||"@@observable",Rc=X1,ao=()=>Math.random().toString(36).substring(7).split("").join("."),G1={INIT:`@@redux/INIT${ao()}`,REPLACE:`@@redux/REPLACE${ao()}`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${ao()}`},Pn=G1;function nl(t){if(typeof t!="object"||t===null)return!1;let e=t;for(;Object.getPrototypeOf(e)!==null;)e=Object.getPrototypeOf(e);return Object.getPrototypeOf(t)===e||Object.getPrototypeOf(t)===null}function uh(t,e,s){if(typeof t!="function")throw new Error(tt(2));if(typeof e=="function"&&typeof s=="function"||typeof s=="function"&&typeof arguments[3]=="function")throw new Error(tt(0));if(typeof e=="function"&&typeof s>"u"&&(s=e,e=void 0),typeof s<"u"){if(typeof s!="function")throw new Error(tt(1));return s(uh)(t,e)}let i=t,n=e,r=new Map,o=r,a=0,l=!1;function d(){o===r&&(o=new Map,r.forEach((b,_)=>{o.set(_,b)}))}function h(){if(l)throw new Error(tt(3));return n}function u(b){if(typeof b!="function")throw new Error(tt(4));if(l)throw new Error(tt(5));let _=!0;d();const S=a++;return o.set(S,b),function(){if(_){if(l)throw new Error(tt(6));_=!1,d(),o.delete(S),r=null}}}function v(b){if(!nl(b))throw new Error(tt(7));if(typeof b.type>"u")throw new Error(tt(8));if(typeof b.type!="string")throw new Error(tt(17));if(l)throw new Error(tt(9));try{l=!0,n=i(n,b)}finally{l=!1}return(r=o).forEach(S=>{S()}),b}function p(b){if(typeof b!="function")throw new Error(tt(10));i=b,v({type:Pn.REPLACE})}function g(){const b=u;return{subscribe(_){if(typeof _!="object"||_===null)throw new Error(tt(11));function S(){const k=_;k.next&&k.next(h())}return S(),{unsubscribe:b(S)}},[Rc](){return this}}}return v({type:Pn.INIT}),{dispatch:v,subscribe:u,getState:h,replaceReducer:p,[Rc]:g}}function Z1(t){Object.keys(t).forEach(e=>{const s=t[e];if(typeof s(void 0,{type:Pn.INIT})>"u")throw new Error(tt(12));if(typeof s(void 0,{type:Pn.PROBE_UNKNOWN_ACTION()})>"u")throw new Error(tt(13))})}function J1(t){const e=Object.keys(t),s={};for(let r=0;r<e.length;r++){const o=e[r];typeof t[o]=="function"&&(s[o]=t[o])}const i=Object.keys(s);let n;try{Z1(s)}catch(r){n=r}return function(o={},a){if(n)throw n;let l=!1;const d={};for(let h=0;h<i.length;h++){const u=i[h],v=s[u],p=o[u],g=v(p,a);if(typeof g>"u")throw a&&a.type,new Error(tt(14));d[u]=g,l=l||g!==p}return l=l||i.length!==Object.keys(o).length,l?d:o}}function Rn(...t){return t.length===0?e=>e:t.length===1?t[0]:t.reduce((e,s)=>(...i)=>e(s(...i)))}function Q1(...t){return e=>(s,i)=>{const n=e(s,i);let r=()=>{throw new Error(tt(15))};const o={getState:n.getState,dispatch:(l,...d)=>r(l,...d)},a=t.map(l=>l(o));return r=Rn(...a)(n.dispatch),{...n,dispatch:r}}}function rl(t){return nl(t)&&"type"in t&&typeof t.type=="string"}var hh=Symbol.for("immer-nothing"),Mc=Symbol.for("immer-draftable"),ot=Symbol.for("immer-state");function Rt(t,...e){throw new Error(`[Immer] minified error nr: ${t}. Full error at: https://bit.ly/3cXEKWf`)}var pt=Object,Cs=pt.getPrototypeOf,Mn="constructor",mr="prototype",jo="configurable",On="enumerable",fn="writable",ci="value",$t=t=>!!t&&!!t[ot];function Mt(t){return t?ph(t)||gr(t)||!!t[Mc]||!!t[Mn]?.[Mc]||wr(t)||yr(t):!1}var tv=pt[mr][Mn].toString(),Oc=new WeakMap;function ph(t){if(!t||!ol(t))return!1;const e=Cs(t);if(e===null||e===pt[mr])return!0;const s=pt.hasOwnProperty.call(e,Mn)&&e[Mn];if(s===Object)return!0;if(!hs(s))return!1;let i=Oc.get(s);return i===void 0&&(i=Function.toString.call(s),Oc.set(s,i)),i===tv}function vr(t,e,s=!0){Ri(t)===0?(s?Reflect.ownKeys(t):pt.keys(t)).forEach(n=>{e(n,t[n],t)}):t.forEach((i,n)=>e(n,i,t))}function Ri(t){const e=t[ot];return e?e.type_:gr(t)?1:wr(t)?2:yr(t)?3:0}var Ic=(t,e,s=Ri(t))=>s===2?t.has(e):pt[mr].hasOwnProperty.call(t,e),Uo=(t,e,s=Ri(t))=>s===2?t.get(e):t[e],In=(t,e,s,i=Ri(t))=>{i===2?t.set(e,s):i===3?t.add(s):t[e]=s};function ev(t,e){return t===e?t!==0||1/t===1/e:t!==t&&e!==e}var gr=Array.isArray,wr=t=>t instanceof Map,yr=t=>t instanceof Set,ol=t=>typeof t=="object",hs=t=>typeof t=="function",lo=t=>typeof t=="boolean";function sv(t){const e=+t;return Number.isInteger(e)&&String(e)===t}var Qt=t=>t.copy_||t.base_,al=t=>t.modified_?t.copy_:t.base_;function Ho(t,e){if(wr(t))return new Map(t);if(yr(t))return new Set(t);if(gr(t))return Array[mr].slice.call(t);const s=ph(t);if(e===!0||e==="class_only"&&!s){const i=pt.getOwnPropertyDescriptors(t);delete i[ot];let n=Reflect.ownKeys(i);for(let r=0;r<n.length;r++){const o=n[r],a=i[o];a[fn]===!1&&(a[fn]=!0,a[jo]=!0),(a.get||a.set)&&(i[o]={[jo]:!0,[fn]:!0,[On]:a[On],[ci]:t[o]})}return pt.create(Cs(t),i)}else{const i=Cs(t);if(i!==null&&s)return{...t};const n=pt.create(i);return pt.assign(n,t)}}function ll(t,e=!1){return br(t)||$t(t)||!Mt(t)||(Ri(t)>1&&pt.defineProperties(t,{set:Gi,add:Gi,clear:Gi,delete:Gi}),pt.freeze(t),e&&vr(t,(s,i)=>{ll(i,!0)},!1)),t}function iv(){Rt(2)}var Gi={[ci]:iv};function br(t){return t===null||!ol(t)?!0:pt.isFrozen(t)}var zn="MapSet",Yo="Patches",zc="ArrayMethods",fh={};function ts(t){const e=fh[t];return e||Rt(0,t),e}var Fc=t=>!!fh[t],di,mh=()=>di,nv=(t,e)=>({drafts_:[],parent_:t,immer_:e,canAutoFreeze_:!0,unfinalizedDrafts_:0,handledSet_:new Set,processedForPatches_:new Set,mapSetPlugin_:Fc(zn)?ts(zn):void 0,arrayMethodsPlugin_:Fc(zc)?ts(zc):void 0});function Dc(t,e){e&&(t.patchPlugin_=ts(Yo),t.patches_=[],t.inversePatches_=[],t.patchListener_=e)}function qo(t){Ko(t),t.drafts_.forEach(rv),t.drafts_=null}function Ko(t){t===di&&(di=t.parent_)}var Bc=t=>di=nv(di,t);function rv(t){const e=t[ot];e.type_===0||e.type_===1?e.revoke_():e.revoked_=!0}function Nc(t,e){e.unfinalizedDrafts_=e.drafts_.length;const s=e.drafts_[0];if(t!==void 0&&t!==s){s[ot].modified_&&(qo(e),Rt(4)),Mt(t)&&(t=Vc(e,t));const{patchPlugin_:n}=e;n&&n.generateReplacementPatches_(s[ot].base_,t,e)}else t=Vc(e,s);return ov(e,t,!0),qo(e),e.patches_&&e.patchListener_(e.patches_,e.inversePatches_),t!==hh?t:void 0}function Vc(t,e){if(br(e))return e;const s=e[ot];if(!s)return Fn(e,t.handledSet_,t);if(!_r(s,t))return e;if(!s.modified_)return s.base_;if(!s.finalized_){const{callbacks_:i}=s;if(i)for(;i.length>0;)i.pop()(t);wh(s,t)}return s.copy_}function ov(t,e,s=!1){!t.parent_&&t.immer_.autoFreeze_&&t.canAutoFreeze_&&ll(e,s)}function vh(t){t.finalized_=!0,t.scope_.unfinalizedDrafts_--}var _r=(t,e)=>t.scope_===e,av=[];function gh(t,e,s,i){const n=Qt(t),r=t.type_;if(i!==void 0&&Uo(n,i,r)===e){In(n,i,s,r);return}if(!t.draftLocations_){const a=t.draftLocations_=new Map;vr(n,(l,d)=>{if($t(d)){const h=a.get(d)||[];h.push(l),a.set(d,h)}})}const o=t.draftLocations_.get(e)??av;for(const a of o)In(n,a,s,r)}function lv(t,e,s){t.callbacks_.push(function(n){const r=e;if(!r||!_r(r,n))return;n.mapSetPlugin_?.fixSetContents(r);const o=al(r);gh(t,r.draft_??r,o,s),wh(r,n)})}function wh(t,e){if(t.modified_&&!t.finalized_&&(t.type_===3||t.type_===1&&t.allIndicesReassigned_||(t.assigned_?.size??0)>0)){const{patchPlugin_:i}=e;if(i){const n=i.getPath(t);n&&i.generatePatches_(t,n,e)}vh(t)}}function cv(t,e,s){const{scope_:i}=t;if($t(s)){const n=s[ot];_r(n,i)&&n.callbacks_.push(function(){mn(t);const o=al(n);gh(t,s,o,e)})}else Mt(s)&&t.callbacks_.push(function(){const r=Qt(t);t.type_===3?r.has(s)&&Fn(s,i.handledSet_,i):Uo(r,e,t.type_)===s&&i.drafts_.length>1&&(t.assigned_.get(e)??!1)===!0&&t.copy_&&Fn(Uo(t.copy_,e,t.type_),i.handledSet_,i)})}function Fn(t,e,s){return!s.immer_.autoFreeze_&&s.unfinalizedDrafts_<1||$t(t)||e.has(t)||!Mt(t)||br(t)||(e.add(t),vr(t,(i,n)=>{if($t(n)){const r=n[ot];if(_r(r,s)){const o=al(r);In(t,i,o,t.type_),vh(r)}}else Mt(n)&&Fn(n,e,s)})),t}function dv(t,e){const s=gr(t),i={type_:s?1:0,scope_:e?e.scope_:mh(),modified_:!1,finalized_:!1,assigned_:void 0,parent_:e,base_:t,draft_:null,copy_:null,revoke_:null,isManual_:!1,callbacks_:void 0};let n=i,r=Dn;s&&(n=[i],r=ui);const{revoke:o,proxy:a}=Proxy.revocable(n,r);return i.draft_=a,i.revoke_=o,[a,i]}var Dn={get(t,e){if(e===ot)return t;let s=t.scope_.arrayMethodsPlugin_;const i=t.type_===1&&typeof e=="string";if(i&&s?.isArrayOperationMethod(e))return s.createMethodInterceptor(t,e);const n=Qt(t);if(!Ic(n,e,t.type_))return uv(t,n,e);const r=n[e];if(t.finalized_||!Mt(r)||i&&t.operationMethod&&s?.isMutatingArrayMethod(t.operationMethod)&&sv(e))return r;if(r===co(t.base_,e)){mn(t);const o=t.type_===1?+e:e,a=Xo(t.scope_,r,t,o);return t.copy_[o]=a}return r},has(t,e){return e in Qt(t)},ownKeys(t){return Reflect.ownKeys(Qt(t))},set(t,e,s){const i=yh(Qt(t),e);if(i?.set)return i.set.call(t.draft_,s),!0;if(!t.modified_){const n=co(Qt(t),e),r=n?.[ot];if(r&&r.base_===s)return t.copy_[e]=s,t.assigned_.set(e,!1),!0;if(ev(s,n)&&(s!==void 0||Ic(t.base_,e,t.type_)))return!0;mn(t),Wo(t)}return t.copy_[e]===s&&(s!==void 0||e in t.copy_)||Number.isNaN(s)&&Number.isNaN(t.copy_[e])||(t.copy_[e]=s,t.assigned_.set(e,!0),cv(t,e,s)),!0},deleteProperty(t,e){return mn(t),co(t.base_,e)!==void 0||e in t.base_?(t.assigned_.set(e,!1),Wo(t)):t.assigned_.delete(e),t.copy_&&delete t.copy_[e],!0},getOwnPropertyDescriptor(t,e){const s=Qt(t),i=Reflect.getOwnPropertyDescriptor(s,e);return i&&{[fn]:!0,[jo]:t.type_!==1||e!=="length",[On]:i[On],[ci]:s[e]}},defineProperty(){Rt(11)},getPrototypeOf(t){return Cs(t.base_)},setPrototypeOf(){Rt(12)}},ui={};for(let t in Dn){let e=Dn[t];ui[t]=function(){const s=arguments;return s[0]=s[0][0],e.apply(this,s)}}ui.deleteProperty=function(t,e){return ui.set.call(this,t,e,void 0)};ui.set=function(t,e,s){return Dn.set.call(this,t[0],e,s,t[0])};function co(t,e){const s=t[ot];return(s?Qt(s):t)[e]}function uv(t,e,s){const i=yh(e,s);return i?ci in i?i[ci]:i.get?.call(t.draft_):void 0}function yh(t,e){if(!(e in t))return;let s=Cs(t);for(;s;){const i=Object.getOwnPropertyDescriptor(s,e);if(i)return i;s=Cs(s)}}function Wo(t){t.modified_||(t.modified_=!0,t.parent_&&Wo(t.parent_))}function mn(t){t.copy_||(t.assigned_=new Map,t.copy_=Ho(t.base_,t.scope_.immer_.useStrictShallowCopy_))}var hv=class{constructor(t){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.useStrictIteration_=!1,this.produce=(e,s,i)=>{if(hs(e)&&!hs(s)){const r=s;s=e;const o=this;return function(l=r,...d){return o.produce(l,h=>s.call(this,h,...d))}}hs(s)||Rt(6),i!==void 0&&!hs(i)&&Rt(7);let n;if(Mt(e)){const r=Bc(this),o=Xo(r,e,void 0);let a=!0;try{n=s(o),a=!1}finally{a?qo(r):Ko(r)}return Dc(r,i),Nc(n,r)}else if(!e||!ol(e)){if(n=s(e),n===void 0&&(n=e),n===hh&&(n=void 0),this.autoFreeze_&&ll(n,!0),i){const r=[],o=[];ts(Yo).generateReplacementPatches_(e,n,{patches_:r,inversePatches_:o}),i(r,o)}return n}else Rt(1,e)},this.produceWithPatches=(e,s)=>{if(hs(e))return(o,...a)=>this.produceWithPatches(o,l=>e(l,...a));let i,n;return[this.produce(e,s,(o,a)=>{i=o,n=a}),i,n]},lo(t?.autoFreeze)&&this.setAutoFreeze(t.autoFreeze),lo(t?.useStrictShallowCopy)&&this.setUseStrictShallowCopy(t.useStrictShallowCopy),lo(t?.useStrictIteration)&&this.setUseStrictIteration(t.useStrictIteration)}createDraft(t){Mt(t)||Rt(8),$t(t)&&(t=cl(t));const e=Bc(this),s=Xo(e,t,void 0);return s[ot].isManual_=!0,Ko(e),s}finishDraft(t,e){const s=t&&t[ot];(!s||!s.isManual_)&&Rt(9);const{scope_:i}=s;return Dc(i,e),Nc(void 0,i)}setAutoFreeze(t){this.autoFreeze_=t}setUseStrictShallowCopy(t){this.useStrictShallowCopy_=t}setUseStrictIteration(t){this.useStrictIteration_=t}shouldUseStrictIteration(){return this.useStrictIteration_}applyPatches(t,e){let s;for(s=e.length-1;s>=0;s--){const n=e[s];if(n.path.length===0&&n.op==="replace"){t=n.value;break}}s>-1&&(e=e.slice(s+1));const i=ts(Yo).applyPatches_;return $t(t)?i(t,e):this.produce(t,n=>i(n,e))}};function Xo(t,e,s,i){const[n,r]=wr(e)?ts(zn).proxyMap_(e,s):yr(e)?ts(zn).proxySet_(e,s):dv(e,s);return(s?.scope_??mh()).drafts_.push(n),r.callbacks_=s?.callbacks_??[],r.key_=i,s&&i!==void 0?lv(s,r,i):r.callbacks_.push(function(l){l.mapSetPlugin_?.fixSetContents(r);const{patchPlugin_:d}=l;r.modified_&&d&&d.generatePatches_(r,[],l)}),n}function cl(t){return $t(t)||Rt(10,t),bh(t)}function bh(t){if(!Mt(t)||br(t))return t;const e=t[ot];let s,i=!0;if(e){if(!e.modified_)return e.base_;e.finalized_=!0,s=Ho(t,e.scope_.immer_.useStrictShallowCopy_),i=e.scope_.immer_.shouldUseStrictIteration()}else s=Ho(t,!0);return vr(s,(n,r)=>{In(s,n,bh(r))},i),e&&(e.finalized_=!1),s}var pv=new hv,dl=pv.produce;function fv(t,e=`expected a function, instead received ${typeof t}`){if(typeof t!="function")throw new TypeError(e)}function mv(t,e=`expected an object, instead received ${typeof t}`){if(typeof t!="object")throw new TypeError(e)}function vv(t,e="expected all items to be functions, instead received the following types: "){if(!t.every(s=>typeof s=="function")){const s=t.map(i=>typeof i=="function"?`function ${i.name||"unnamed"}()`:typeof i).join(", ");throw new TypeError(`${e}[${s}]`)}}var jc=t=>Array.isArray(t)?t:[t];function gv(t){const e=Array.isArray(t[0])?t[0]:t;return vv(e,"createSelector expects all input-selectors to be functions, but received the following types: "),e}function wv(t,e){const s=[],{length:i}=t;for(let n=0;n<i;n++)s.push(t[n].apply(null,e));return s}var yv=class{constructor(t){this.value=t}deref(){return this.value}},bv=typeof WeakRef<"u"?WeakRef:yv,_v=0,Uc=1;function Zi(){return{s:_v,v:void 0,o:null,p:null}}function ul(t,e={}){let s=Zi();const{resultEqualityCheck:i}=e;let n,r=0;function o(){let a=s;const{length:l}=arguments;for(let u=0,v=l;u<v;u++){const p=arguments[u];if(typeof p=="function"||typeof p=="object"&&p!==null){let g=a.o;g===null&&(a.o=g=new WeakMap);const y=g.get(p);y===void 0?(a=Zi(),g.set(p,a)):a=y}else{let g=a.p;g===null&&(a.p=g=new Map);const y=g.get(p);y===void 0?(a=Zi(),g.set(p,a)):a=y}}const d=a;let h;if(a.s===Uc)h=a.v;else if(h=t.apply(null,arguments),r++,i){const u=n?.deref?.()??n;u!=null&&i(u,h)&&(h=u,r!==0&&r--),n=typeof h=="object"&&h!==null||typeof h=="function"?new bv(h):h}return d.s=Uc,d.v=h,h}return o.clearCache=()=>{s=Zi(),o.resetResultsCount()},o.resultsCount=()=>r,o.resetResultsCount=()=>{r=0},o}function _h(t,...e){const s=typeof t=="function"?{memoize:t,memoizeOptions:e}:t,i=(...n)=>{let r=0,o=0,a,l={},d=n.pop();typeof d=="object"&&(l=d,d=n.pop()),fv(d,`createSelector expects an output function after the inputs, but received: [${typeof d}]`);const h={...s,...l},{memoize:u,memoizeOptions:v=[],argsMemoize:p=ul,argsMemoizeOptions:g=[]}=h,y=jc(v),b=jc(g),_=gv(n),S=u(function(){return r++,d.apply(null,arguments)},...y),C=p(function(){o++;const L=wv(_,arguments);return a=S.apply(null,L),a},...b);return Object.assign(C,{resultFunc:d,memoizedResultFunc:S,dependencies:_,dependencyRecomputations:()=>o,resetDependencyRecomputations:()=>{o=0},lastResult:()=>a,recomputations:()=>r,resetRecomputations:()=>{r=0},memoize:u,argsMemoize:p})};return Object.assign(i,{withTypes:()=>i}),i}var N=_h(ul),xv=Object.assign((t,e=N)=>{mv(t,`createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof t}`);const s=Object.keys(t),i=s.map(r=>t[r]);return e(i,(...r)=>r.reduce((o,a,l)=>(o[s[l]]=a,o),{}))},{withTypes:()=>xv});function xh(t){return({dispatch:s,getState:i})=>n=>r=>typeof r=="function"?r(s,i,t):n(r)}var $v=xh(),Cv=xh,kv=(...t)=>{const e=_h(...t),s=Object.assign((...i)=>{const n=e(...i),r=(o,...a)=>n($t(o)?cl(o):o,...a);return Object.assign(r,n),r},{withTypes:()=>s});return s},Sv=kv(ul),Lv=typeof window<"u"&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){if(arguments.length!==0)return typeof arguments[0]=="object"?Rn:Rn.apply(null,arguments)},Av=t=>t&&typeof t.match=="function";function jt(t,e){function s(...i){if(e){let n=e(...i);if(!n)throw new Error(ft(0));return{type:t,payload:n.payload,..."meta"in n&&{meta:n.meta},..."error"in n&&{error:n.error}}}return{type:t,payload:i[0]}}return s.toString=()=>`${t}`,s.type=t,s.match=i=>rl(i)&&i.type===t,s}function Tv(t){return rl(t)&&Object.keys(t).every(Ev)}function Ev(t){return["type","payload","error","meta"].indexOf(t)>-1}var $h=class Qs extends Array{constructor(...e){super(...e),Object.setPrototypeOf(this,Qs.prototype)}static get[Symbol.species](){return Qs}concat(...e){return super.concat.apply(this,e)}prepend(...e){return e.length===1&&Array.isArray(e[0])?new Qs(...e[0].concat(this)):new Qs(...e.concat(this))}};function Hc(t){return Mt(t)?dl(t,()=>{}):t}function Ji(t,e,s){return t.has(e)?t.get(e):t.set(e,s(e)).get(e)}function Pv(t){return typeof t=="boolean"}var Rv=()=>function(e){const{thunk:s=!0,immutableCheck:i=!0,serializableCheck:n=!0,actionCreatorCheck:r=!0}=e??{};let o=new $h;return s&&(Pv(s)?o.push($v):o.push(Cv(s.extraArgument))),o},Mv="RTK_autoBatch",Yc=t=>e=>{setTimeout(e,t)},Ov=(t={type:"raf"})=>e=>(...s)=>{const i=e(...s);let n=!0,r=!1,o=!1;const a=new Set,l=t.type==="tick"?queueMicrotask:t.type==="raf"?typeof window<"u"&&window.requestAnimationFrame?window.requestAnimationFrame:Yc(10):t.type==="callback"?t.queueNotification:Yc(t.timeout),d=()=>{o=!1,r&&(r=!1,a.forEach(h=>h()))};return Object.assign({},i,{subscribe(h){const u=()=>n&&h(),v=i.subscribe(u);return a.add(h),()=>{v(),a.delete(h)}},dispatch(h){try{return n=!h?.meta?.[Mv],r=!n,r&&(o||(o=!0,l(d))),i.dispatch(h)}finally{n=!0}}})},Iv=t=>function(s){const{autoBatch:i=!0}=s??{};let n=new $h(t);return i&&n.push(Ov(typeof i=="object"?i:void 0)),n};function zv(t){const e=Rv(),{reducer:s=void 0,middleware:i,devTools:n=!0,preloadedState:r=void 0,enhancers:o=void 0}=t||{};let a;if(typeof s=="function")a=s;else if(nl(s))a=J1(s);else throw new Error(ft(1));let l;typeof i=="function"?l=i(e):l=e();let d=Rn;n&&(d=Lv({trace:!1,...typeof n=="object"&&n}));const h=Q1(...l),u=Iv(h);let v=typeof o=="function"?o(u):u();const p=d(...v);return uh(a,r,p)}function Ch(t){const e={},s=[];let i;const n={addCase(r,o){const a=typeof r=="string"?r:r.type;if(!a)throw new Error(ft(28));if(a in e)throw new Error(ft(29));return e[a]=o,n},addAsyncThunk(r,o){return o.pending&&(e[r.pending.type]=o.pending),o.rejected&&(e[r.rejected.type]=o.rejected),o.fulfilled&&(e[r.fulfilled.type]=o.fulfilled),o.settled&&s.push({matcher:r.settled,reducer:o.settled}),n},addMatcher(r,o){return s.push({matcher:r,reducer:o}),n},addDefaultCase(r){return i=r,n}};return t(n),[e,s,i]}function Fv(t){return typeof t=="function"}function Dv(t,e){let[s,i,n]=Ch(e),r;if(Fv(t))r=()=>Hc(t());else{const a=Hc(t);r=()=>a}function o(a=r(),l){let d=[s[l.type],...i.filter(({matcher:h})=>h(l)).map(({reducer:h})=>h)];return d.filter(h=>!!h).length===0&&(d=[n]),d.reduce((h,u)=>{if(u)if($t(h)){const p=u(h,l);return p===void 0?h:p}else{if(Mt(h))return dl(h,v=>u(v,l));{const v=u(h,l);if(v===void 0){if(h===null)return h;throw Error("A case reducer on a non-draftable value must not return undefined")}return v}}return h},a)}return o.getInitialState=r,o}var Bv=(t,e)=>Av(t)?t.match(e):t(e);function bt(...t){return e=>t.some(s=>Bv(s,e))}var Nv="ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW",Fs=(t=21)=>{let e="",s=t;for(;s--;)e+=Nv[Math.random()*64|0];return e},Vv=["name","message","stack","code"],uo=class{constructor(t,e){this.payload=t,this.meta=e}_type},qc=class{constructor(t,e){this.payload=t,this.meta=e}_type},jv=t=>{if(typeof t=="object"&&t!==null){const e={};for(const s of Vv)typeof t[s]=="string"&&(e[s]=t[s]);return e}return{message:String(t)}},Kc="External signal was aborted",U=(()=>{function t(e,s,i){const n=jt(e+"/fulfilled",(l,d,h,u)=>({payload:l,meta:{...u||{},arg:h,requestId:d,requestStatus:"fulfilled"}})),r=jt(e+"/pending",(l,d,h)=>({payload:void 0,meta:{...h||{},arg:d,requestId:l,requestStatus:"pending"}})),o=jt(e+"/rejected",(l,d,h,u,v)=>({payload:u,error:(i&&i.serializeError||jv)(l||"Rejected"),meta:{...v||{},arg:h,requestId:d,rejectedWithValue:!!u,requestStatus:"rejected",aborted:l?.name==="AbortError",condition:l?.name==="ConditionError"}}));function a(l,{signal:d}={}){return(h,u,v)=>{const p=i?.idGenerator?i.idGenerator(l):Fs(),g=new AbortController;let y,b;function _(C){b=C,g.abort()}d&&(d.aborted?_(Kc):d.addEventListener("abort",()=>_(Kc),{once:!0}));const S=(async function(){let C;try{let L=i?.condition?.(l,{getState:u,extra:v});if(Hv(L)&&(L=await L),L===!1||g.signal.aborted)throw{name:"ConditionError",message:"Aborted due to condition callback returning false."};const R=new Promise((P,O)=>{y=()=>{O({name:"AbortError",message:b||"Aborted"})},g.signal.addEventListener("abort",y,{once:!0})});h(r(p,l,i?.getPendingMeta?.({requestId:p,arg:l},{getState:u,extra:v}))),C=await Promise.race([R,Promise.resolve(s(l,{dispatch:h,getState:u,extra:v,requestId:p,signal:g.signal,abort:_,rejectWithValue:(P,O)=>new uo(P,O),fulfillWithValue:(P,O)=>new qc(P,O)})).then(P=>{if(P instanceof uo)throw P;return P instanceof qc?n(P.payload,p,l,P.meta):n(P,p,l)})])}catch(L){C=L instanceof uo?o(null,p,l,L.payload,L.meta):o(L,p,l)}finally{y&&g.signal.removeEventListener("abort",y)}return i&&!i.dispatchConditionRejection&&o.match(C)&&C.meta.condition||h(C),C})();return Object.assign(S,{abort:_,requestId:p,arg:l,unwrap(){return S.then(Uv)}})}}return Object.assign(a,{pending:r,rejected:o,fulfilled:n,settled:bt(o,n),typePrefix:e})}return t.withTypes=()=>t,t})();function Uv(t){if(t.meta&&t.meta.rejectedWithValue)throw t.payload;if(t.error)throw t.error;return t.payload}function Hv(t){return t!==null&&typeof t=="object"&&typeof t.then=="function"}var Yv=Symbol.for("rtk-slice-createasyncthunk");function qv(t,e){return`${t}/${e}`}function Kv({creators:t}={}){const e=t?.asyncThunk?.[Yv];return function(i){const{name:n,reducerPath:r=n}=i;if(!n)throw new Error(ft(11));const o=(typeof i.reducers=="function"?i.reducers(Xv()):i.reducers)||{},a=Object.keys(o),l={sliceCaseReducersByName:{},sliceCaseReducersByType:{},actionCreators:{},sliceMatchers:[]},d={addCase(C,k){const L=typeof C=="string"?C:C.type;if(!L)throw new Error(ft(12));if(L in l.sliceCaseReducersByType)throw new Error(ft(13));return l.sliceCaseReducersByType[L]=k,d},addMatcher(C,k){return l.sliceMatchers.push({matcher:C,reducer:k}),d},exposeAction(C,k){return l.actionCreators[C]=k,d},exposeCaseReducer(C,k){return l.sliceCaseReducersByName[C]=k,d}};a.forEach(C=>{const k=o[C],L={reducerName:C,type:qv(n,C),createNotation:typeof i.reducers=="function"};Zv(k)?Qv(L,k,d,e):Gv(L,k,d)});function h(){const[C={},k=[],L=void 0]=typeof i.extraReducers=="function"?Ch(i.extraReducers):[i.extraReducers],R={...C,...l.sliceCaseReducersByType};return Dv(i.initialState,P=>{for(let O in R)P.addCase(O,R[O]);for(let O of l.sliceMatchers)P.addMatcher(O.matcher,O.reducer);for(let O of k)P.addMatcher(O.matcher,O.reducer);L&&P.addDefaultCase(L)})}const u=C=>C,v=new Map,p=new WeakMap;let g;function y(C,k){return g||(g=h()),g(C,k)}function b(){return g||(g=h()),g.getInitialState()}function _(C,k=!1){function L(P){let O=P[C];return typeof O>"u"&&k&&(O=Ji(p,L,b)),O}function R(P=u){const O=Ji(v,k,()=>new WeakMap);return Ji(O,P,()=>{const st={};for(const[X,ut]of Object.entries(i.selectors??{}))st[X]=Wv(ut,P,()=>Ji(p,P,b),k);return st})}return{reducerPath:C,getSelectors:R,get selectors(){return R(L)},selectSlice:L}}const S={name:n,reducer:y,actions:l.actionCreators,caseReducers:l.sliceCaseReducersByName,getInitialState:b,..._(r),injectInto(C,{reducerPath:k,...L}={}){const R=k??r;return C.inject({reducerPath:R,reducer:y},L),{...S,..._(R,!0)}}};return S}}function Wv(t,e,s,i){function n(r,...o){let a=e(r);return typeof a>"u"&&i&&(a=s()),t(a,...o)}return n.unwrapped=t,n}var dt=Kv();function Xv(){function t(e,s){return{_reducerDefinitionType:"asyncThunk",payloadCreator:e,...s}}return t.withTypes=()=>t,{reducer(e){return Object.assign({[e.name](...s){return e(...s)}}[e.name],{_reducerDefinitionType:"reducer"})},preparedReducer(e,s){return{_reducerDefinitionType:"reducerWithPrepare",prepare:e,reducer:s}},asyncThunk:t}}function Gv({type:t,reducerName:e,createNotation:s},i,n){let r,o;if("reducer"in i){if(s&&!Jv(i))throw new Error(ft(17));r=i.reducer,o=i.prepare}else r=i;n.addCase(t,r).exposeCaseReducer(e,r).exposeAction(e,o?jt(t,o):jt(t))}function Zv(t){return t._reducerDefinitionType==="asyncThunk"}function Jv(t){return t._reducerDefinitionType==="reducerWithPrepare"}function Qv({type:t,reducerName:e},s,i,n){if(!n)throw new Error(ft(18));const{payloadCreator:r,fulfilled:o,pending:a,rejected:l,settled:d,options:h}=s,u=n(t,r,h);i.exposeAction(e,u),o&&i.addCase(u.fulfilled,o),a&&i.addCase(u.pending,a),l&&i.addCase(u.rejected,l),d&&i.addMatcher(u.settled,d),i.exposeCaseReducer(e,{fulfilled:o||Qi,pending:a||Qi,rejected:l||Qi,settled:d||Qi})}function Qi(){}function tg(){return{ids:[],entities:{}}}function eg(t){function e(s={},i){const n=Object.assign(tg(),s);return i?t.setAll(n,i):n}return{getInitialState:e}}function sg(){function t(e,s={}){const{createSelector:i=Sv}=s,n=u=>u.ids,r=u=>u.entities,o=i(n,r,(u,v)=>u.map(p=>v[p])),a=(u,v)=>v,l=(u,v)=>u[v],d=i(n,u=>u.length);if(!e)return{selectIds:n,selectEntities:r,selectAll:o,selectTotal:d,selectById:i(r,a,l)};const h=i(e,r);return{selectIds:i(e,n),selectEntities:h,selectAll:i(e,o),selectTotal:i(e,d),selectById:i(h,a,l)}}return{getSelectors:t}}var ig=$t;function ng(t){const e=G((s,i)=>t(i));return function(i){return e(i,void 0)}}function G(t){return function(s,i){function n(o){return Tv(o)}const r=o=>{n(i)?t(i.payload,o):t(i,o)};return ig(s)?(r(s),s):dl(s,r)}}function fs(t,e){return e(t)}function me(t){return Array.isArray(t)||(t=Object.values(t)),t}function vn(t){return $t(t)?cl(t):t}function kh(t,e,s){t=me(t);const i=vn(s.ids),n=new Set(i),r=[],o=new Set([]),a=[];for(const l of t){const d=fs(l,e);n.has(d)||o.has(d)?a.push({id:d,changes:l}):(o.add(d),r.push(l))}return[r,a,i]}function Sh(t){function e(g,y){const b=fs(g,t);b in y.entities||(y.ids.push(b),y.entities[b]=g)}function s(g,y){g=me(g);for(const b of g)e(b,y)}function i(g,y){const b=fs(g,t);b in y.entities||y.ids.push(b),y.entities[b]=g}function n(g,y){g=me(g);for(const b of g)i(b,y)}function r(g,y){g=me(g),y.ids=[],y.entities={},s(g,y)}function o(g,y){return a([g],y)}function a(g,y){let b=!1;g.forEach(_=>{_ in y.entities&&(delete y.entities[_],b=!0)}),b&&(y.ids=y.ids.filter(_=>_ in y.entities))}function l(g){Object.assign(g,{ids:[],entities:{}})}function d(g,y,b){const _=b.entities[y.id];if(_===void 0)return!1;const S=Object.assign({},_,y.changes),C=fs(S,t),k=C!==y.id;return k&&(g[y.id]=C,delete b.entities[y.id]),b.entities[C]=S,k}function h(g,y){return u([g],y)}function u(g,y){const b={},_={};g.forEach(C=>{C.id in y.entities&&(_[C.id]={id:C.id,changes:{..._[C.id]?.changes,...C.changes}})}),g=Object.values(_),g.length>0&&g.filter(k=>d(b,k,y)).length>0&&(y.ids=Object.values(y.entities).map(k=>fs(k,t)))}function v(g,y){return p([g],y)}function p(g,y){const[b,_]=kh(g,t,y);s(b,y),u(_,y)}return{removeAll:ng(l),addOne:G(e),addMany:G(s),setOne:G(i),setMany:G(n),setAll:G(r),updateOne:G(h),updateMany:G(u),upsertOne:G(v),upsertMany:G(p),removeOne:G(o),removeMany:G(a)}}function rg(t,e,s){let i=0,n=t.length;for(;i<n;){let r=i+n>>>1;const o=t[r];s(e,o)>=0?i=r+1:n=r}return i}function og(t,e,s){const i=rg(t,e,s);return t.splice(i,0,e),t}function ag(t,e){const{removeOne:s,removeMany:i,removeAll:n}=Sh(t);function r(b,_){return o([b],_)}function o(b,_,S){b=me(b);const C=new Set(S??vn(_.ids)),k=new Set,L=b.filter(R=>{const P=fs(R,t),O=!k.has(P);return O&&k.add(P),!C.has(P)&&O});L.length!==0&&y(_,L)}function a(b,_){return l([b],_)}function l(b,_){let S={};if(b=me(b),b.length!==0){for(const C of b){const k=t(C);S[k]=C,delete _.entities[k]}b=me(S),y(_,b)}}function d(b,_){b=me(b),_.entities={},_.ids=[],o(b,_,[])}function h(b,_){return u([b],_)}function u(b,_){let S=!1,C=!1;for(let k of b){const L=_.entities[k.id];if(!L)continue;S=!0,Object.assign(L,k.changes);const R=t(L);if(k.id!==R){C=!0,delete _.entities[k.id];const P=_.ids.indexOf(k.id);_.ids[P]=R,_.entities[R]=L}}S&&y(_,[],S,C)}function v(b,_){return p([b],_)}function p(b,_){const[S,C,k]=kh(b,t,_);S.length&&o(S,_,k),C.length&&u(C,_)}function g(b,_){if(b.length!==_.length)return!1;for(let S=0;S<b.length;S++)if(b[S]!==_[S])return!1;return!0}const y=(b,_,S,C)=>{const k=vn(b.entities),L=vn(b.ids),R=b.entities;let P=L;C&&(P=new Set(L));let O=[];for(const ut of P){const ce=k[ut];ce&&O.push(ce)}const st=O.length===0;for(const ut of _)R[t(ut)]=ut,st||og(O,ut,e);st?O=_.slice().sort(e):S&&O.sort(e);const X=O.map(t);g(L,X)||(b.ids=X)};return{removeOne:s,removeMany:i,removeAll:n,addOne:G(r),updateOne:G(h),upsertOne:G(v),setOne:G(a),setMany:G(l),setAll:G(d),addMany:G(o),updateMany:G(u),upsertMany:G(p)}}function lg(t={}){const{selectId:e,sortComparer:s}={sortComparer:!1,selectId:o=>o.id,...t},i=s?ag(e,s):Sh(e),n=eg(i),r=sg();return{selectId:e,sortComparer:s,...n,...r,...i}}var cg="task",Lh="listener",Ah="completed",hl="cancelled",dg=`task-${hl}`,ug=`task-${Ah}`,Go=`${Lh}-${hl}`,hg=`${Lh}-${Ah}`,xr=class{constructor(t){this.code=t,this.message=`${cg} ${hl} (reason: ${t})`}name="TaskAbortError";message},pl=(t,e)=>{if(typeof t!="function")throw new TypeError(ft(32))},Bn=()=>{},Th=(t,e=Bn)=>(t.catch(e),t),Eh=(t,e)=>(t.addEventListener("abort",e,{once:!0}),()=>t.removeEventListener("abort",e)),Ye=t=>{if(t.aborted)throw new xr(t.reason)};function Ph(t,e){let s=Bn;return new Promise((i,n)=>{const r=()=>n(new xr(t.reason));if(t.aborted){r();return}s=Eh(t,r),e.finally(()=>s()).then(i,n)}).finally(()=>{s=Bn})}var pg=async(t,e)=>{try{return await Promise.resolve(),{status:"ok",value:await t()}}catch(s){return{status:s instanceof xr?"cancelled":"rejected",error:s}}finally{e?.()}},Nn=t=>e=>Th(Ph(t,e).then(s=>(Ye(t),s))),Rh=t=>{const e=Nn(t);return s=>e(new Promise(i=>setTimeout(i,s)))},{assign:ws}=Object,Wc={},$r="listenerMiddleware",fg=(t,e)=>{const s=i=>Eh(t,()=>i.abort(t.reason));return(i,n)=>{pl(i);const r=new AbortController;s(r);const o=pg(async()=>{Ye(t),Ye(r.signal);const a=await i({pause:Nn(r.signal),delay:Rh(r.signal),signal:r.signal});return Ye(r.signal),a},()=>r.abort(ug));return n?.autoJoin&&e.push(o.catch(Bn)),{result:Nn(t)(o),cancel(){r.abort(dg)}}}},mg=(t,e)=>{const s=async(i,n)=>{Ye(e);let r=()=>{};const a=[new Promise((l,d)=>{let h=t({predicate:i,effect:(u,v)=>{v.unsubscribe(),l([u,v.getState(),v.getOriginalState()])}});r=()=>{h(),d()}})];n!=null&&a.push(new Promise(l=>setTimeout(l,n,null)));try{const l=await Ph(e,Promise.race(a));return Ye(e),l}finally{r()}};return(i,n)=>Th(s(i,n))},Mh=t=>{let{type:e,actionCreator:s,matcher:i,predicate:n,effect:r}=t;if(e)n=jt(e).match;else if(s)e=s.type,n=s.match;else if(i)n=i;else if(!n)throw new Error(ft(21));return pl(r),{predicate:n,type:e,effect:r}},Oh=ws(t=>{const{type:e,predicate:s,effect:i}=Mh(t);return{id:Fs(),effect:i,type:e,predicate:s,pending:new Set,unsubscribe:()=>{throw new Error(ft(22))}}},{withTypes:()=>Oh}),Xc=(t,e)=>{const{type:s,effect:i,predicate:n}=Mh(e);return Array.from(t.values()).find(r=>(typeof s=="string"?r.type===s:r.predicate===n)&&r.effect===i)},Zo=t=>{t.pending.forEach(e=>{e.abort(Go)})},vg=(t,e)=>()=>{for(const s of e.keys())Zo(s);t.clear()},Gc=(t,e,s)=>{try{t(e,s)}catch(i){setTimeout(()=>{throw i},0)}},Ih=ws(jt(`${$r}/add`),{withTypes:()=>Ih}),gg=jt(`${$r}/removeAll`),zh=ws(jt(`${$r}/remove`),{withTypes:()=>zh}),wg=(...t)=>{console.error(`${$r}/error`,...t)},yg=(t={})=>{const e=new Map,s=new Map,i=p=>{const g=s.get(p)??0;s.set(p,g+1)},n=p=>{const g=s.get(p)??1;g===1?s.delete(p):s.set(p,g-1)},{extra:r,onError:o=wg}=t;pl(o);const a=p=>(p.unsubscribe=()=>e.delete(p.id),e.set(p.id,p),g=>{p.unsubscribe(),g?.cancelActive&&Zo(p)}),l=p=>{const g=Xc(e,p)??Oh(p);return a(g)};ws(l,{withTypes:()=>l});const d=p=>{const g=Xc(e,p);return g&&(g.unsubscribe(),p.cancelActive&&Zo(g)),!!g};ws(d,{withTypes:()=>d});const h=async(p,g,y,b)=>{const _=new AbortController,S=mg(l,_.signal),C=[];try{p.pending.add(_),i(p),await Promise.resolve(p.effect(g,ws({},y,{getOriginalState:b,condition:(k,L)=>S(k,L).then(Boolean),take:S,delay:Rh(_.signal),pause:Nn(_.signal),extra:r,signal:_.signal,fork:fg(_.signal,C),unsubscribe:p.unsubscribe,subscribe:()=>{e.set(p.id,p)},cancelActiveListeners:()=>{p.pending.forEach((k,L,R)=>{k!==_&&(k.abort(Go),R.delete(k))})},cancel:()=>{_.abort(Go),p.pending.delete(_)},throwIfCancelled:()=>{Ye(_.signal)}})))}catch(k){k instanceof xr||Gc(o,k,{raisedBy:"effect"})}finally{await Promise.all(C),_.abort(hg),n(p),p.pending.delete(_)}},u=vg(e,s);return{middleware:p=>g=>y=>{if(!rl(y))return g(y);if(Ih.match(y))return l(y.payload);if(gg.match(y)){u();return}if(zh.match(y))return d(y.payload);let b=p.getState();const _=()=>{if(b===Wc)throw new Error(ft(23));return b};let S;try{if(S=g(y),e.size>0){const C=p.getState(),k=Array.from(e.values());for(const L of k){let R=!1;try{R=L.predicate(y,C,b)}catch(P){R=!1,Gc(o,P,{raisedBy:"predicate"})}R&&h(L,y,p,_)}}}finally{b=Wc}return S},startListening:l,stopListening:d,clearListeners:u}};function ft(t){return`Minified Redux Toolkit error #${t}; visit https://redux-toolkit.js.org/Errors?code=${t} for the full message or use the non-minified dev environment for full errors. `}class V extends Error{constructor(e,s,i){super(s,i),this.name="ProviderError",this.code=e}}function ve(t,e){return t instanceof V&&(e===void 0||t.code===e)}function Zc(t,e,s){console[t](`[musicon] ${e}`,...s?[s]:[])}const Z={warn(t,e){Zc("warn",t,e)},error(t,e){Zc("error",t,e)}};async function Fh(t,e,s){const i=s-e;if(i<=0)return await t.body?.cancel(),new Uint8Array;if(t.status===206){const l=new Uint8Array(await t.arrayBuffer());return l.length>i?l.subarray(0,i):l}const n=t.body?.getReader();if(!n)return new Uint8Array(await t.arrayBuffer()).slice(e,s);const r=new Uint8Array(i);let o=e,a=0;for(;a<i;){const{done:l,value:d}=await n.read();if(l)break;let h=d;if(o>0){const v=Math.min(o,h.length);o-=v,h=h.subarray(v)}const u=Math.min(h.length,i-a);r.set(h.subarray(0,u),a),a+=u}return await n.cancel(),a===i?r:r.subarray(0,a)}class Jo extends Error{constructor(){super(...arguments),this.name="DataFileConflictError"}}function Dh(t){let e="";for(const s of t)e+=String.fromCharCode(s);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Bh(t){return Dh(crypto.getRandomValues(new Uint8Array(t)))}function bg(){return Bh(48)}async function _g(t){const e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return Dh(new Uint8Array(e))}const xg="https://www.dropbox.com/oauth2/authorize",$g="https://api.dropboxapi.com/oauth2/token",Qo="ms.dropbox.pending-authorization";function Cg(t){const e=new URLSearchParams({client_id:t.appKey,response_type:"code",code_challenge:t.codeChallenge,code_challenge_method:"S256",token_access_type:"offline",redirect_uri:t.redirectUri,state:t.state});return`${xg}?${e}`}async function kg(t,e){const s={verifier:bg(),state:Bh(16)};return e.setItem(Qo,JSON.stringify(s)),Cg({...t,codeChallenge:await _g(s.verifier),state:s.state})}async function Sg(t,e,s,i,n){const r=Ag(s),o=t.searchParams,a=o.get("error");if(a==="access_denied")throw new V("access-denied","The user declined access on the Dropbox consent page.");if(a)throw new V("token-exchange-failed",`Dropbox redirected back with error "${a}".`);if(!r||o.get("state")!==r.state)throw new V("state-mismatch","The callback state does not match an authorization started in this tab.");const l=o.get("code");if(!l)throw new V("missing-code","The Dropbox callback carried no authorization code.");const d=await Nh(i,{code:l,grant_type:"authorization_code",code_verifier:r.verifier,client_id:e.appKey,redirect_uri:e.redirectUri});if(!d.ok)throw new V("token-exchange-failed",`The Dropbox code exchange failed with HTTP ${d.status}.`);const h=Vh(await d.json());if(!h.refreshToken)throw new V("token-exchange-failed","Dropbox returned no refresh token; token_access_type=offline was not honoured.");return{accessToken:h.accessToken,accessTokenExpiresAt:n()+h.expiresInSeconds*1e3,refreshToken:h.refreshToken}}async function Lg(t,e,s,i){const n=await Nh(s,{grant_type:"refresh_token",refresh_token:t.refreshToken,client_id:e});if(!n.ok){const o=await n.json().catch(()=>{});throw(typeof o=="object"&&o!==null?o.error:void 0)==="invalid_grant"?new V("auth-revoked","Dropbox rejected the refresh token (revoked or expired)."):new V("unexpected",`The Dropbox token refresh failed with HTTP ${n.status}.`)}const r=Vh(await n.json());return{accessToken:r.accessToken,accessTokenExpiresAt:i()+r.expiresInSeconds*1e3,refreshToken:r.refreshToken??t.refreshToken}}function Ag(t){const e=t.getItem(Qo);if(t.removeItem(Qo),e!==null)try{const s=JSON.parse(e);if(typeof s=="object"&&s!==null){const{verifier:i,state:n}=s;if(typeof i=="string"&&typeof n=="string")return{verifier:i,state:n}}}catch{}}async function Nh(t,e){try{return await t($g,{method:"POST",body:new URLSearchParams(e)})}catch(s){throw new V("network","Could not reach the Dropbox token endpoint.",{cause:s})}}function Vh(t){if(typeof t=="object"&&t!==null){const{access_token:e,expires_in:s,refresh_token:i}=t;if(typeof e=="string"&&typeof s=="number")return{accessToken:e,expiresInSeconds:s,refreshToken:typeof i=="string"?i:void 0}}throw new V("token-exchange-failed","The Dropbox token response is missing access_token or expires_in.")}const Tg="https://api.dropboxapi.com/2/",ho="https://content.dropboxapi.com/2/",Eg="https://notify.dropboxapi.com/2/",Pg=300*1e3,Rg=3,Mg=1;class jh extends V{constructor(e,s){super("unexpected",`Dropbox ${e} failed with HTTP 409: ${s}`),this.name="DropboxEndpointError",this.summary=s}}class Og{constructor(e,s){this._appKey=e,this._deps=s}async rpc(e,s){const i=await this._authorized(e,n=>{const r={Authorization:`Bearer ${n}`},o={method:"POST",headers:r};return s!==void 0&&(r["Content-Type"]="application/json",o.body=JSON.stringify(s)),this._send(Tg+e,o,e)});return fo(e,await i.text())}async downloadRange(e,s,i){const n=await this._authorized("files/download",r=>this._send(`${ho}files/download`,{method:"POST",headers:{Authorization:`Bearer ${r}`,"Dropbox-API-Arg":po({path:e}),Range:`bytes=${s}-${i-1}`}},"files/download"));return Fh(n,s,i)}async download(e){return(await this._authorized("files/download",i=>this._send(`${ho}files/download`,{method:"POST",headers:{Authorization:`Bearer ${i}`,"Dropbox-API-Arg":po({path:e})}},"files/download"))).text()}async upload(e,s){const i=await this._authorized("files/upload",n=>this._send(`${ho}files/upload`,{method:"POST",headers:{Authorization:`Bearer ${n}`,"Content-Type":"application/octet-stream","Dropbox-API-Arg":po(e)},body:s},"files/upload"));return fo("files/upload",await i.text())}async longpoll(e,s,i){let n;try{n=await this._deps.fetch(`${Eg}files/list_folder/longpoll`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({cursor:e,timeout:s}),signal:i})}catch(l){throw i.aborted?i.reason:new V("network","Could not reach Dropbox (files/list_folder/longpoll).",{cause:l})}if(!n.ok){const l=await Jc(n);throw new V("unexpected",`Dropbox files/list_folder/longpoll failed with HTTP ${n.status}: ${l.summary}`)}const r=fo("files/list_folder/longpoll",await n.text()),{changes:o,backoff:a}=typeof r=="object"&&r!==null?r:{};if(typeof o!="boolean")throw new V("unexpected","files/list_folder/longpoll returned no changes flag.");return{changes:o,backoff:typeof a=="number"&&a>0?a:0}}async _authorized(e,s){let i=await this._currentAccessToken(),n=!1,r=0;for(;;){const o=await s(i);if(o.ok)return o;const a=await Jc(o);if(o.status===401&&a.tag==="expired_access_token"&&!n){n=!0,i=(await this._refresh()).accessToken;continue}if(o.status===401&&a.tag==="missing_scope")throw new V("missing-scope",`Dropbox ${e} needs a permission this connection doesn't have (${a.summary}).`);if(o.status===401)throw new V("auth-revoked",`Dropbox rejected the access token on ${e} (${a.summary}).`);if(o.status===429){if(r>=Rg)throw new V("rate-limited",`Dropbox kept rate-limiting ${e} after ${r} retries.`);r++,await this._deps.sleep(a.retryAfterSeconds*1e3);continue}throw o.status===409?new jh(e,a.summary):new V("unexpected",`Dropbox ${e} failed with HTTP ${o.status}: ${a.summary}`)}}async _currentAccessToken(){const e=await this._deps.tokenStore.load();if(!e)throw new V("auth-revoked","There is no stored Dropbox session.");return e.accessTokenExpiresAt-Pg>this._deps.now()?e.accessToken:(await this._refresh()).accessToken}_refresh(){return this._refreshing??=this._refreshAndStore().finally(()=>{this._refreshing=void 0}),this._refreshing}async _refreshAndStore(){const e=await this._deps.tokenStore.load();if(!e)throw new V("auth-revoked","There is no stored Dropbox session to refresh.");const s=await Lg(e,this._appKey,this._deps.fetch,this._deps.now);return await this._deps.tokenStore.save(s),s}async _send(e,s,i){try{return await this._deps.fetch(e,s)}catch(n){throw new V("network",`Could not reach Dropbox (${i}).`,{cause:n})}}}function po(t){return JSON.stringify(t).replace(/[\u007f-\uffff]/g,e=>`\\u${e.charCodeAt(0).toString(16).padStart(4,"0")}`)}function fo(t,e){if(e)try{return JSON.parse(e)}catch(s){throw new V("unexpected",`Dropbox ${t} returned a body that isn't JSON.`,{cause:s})}}async function Jc(t){const e=Number(t.headers.get("Retry-After")),s=Number.isFinite(e)&&e>0?e:Mg,i=await t.text().catch(()=>"");let n;try{n=JSON.parse(i)}catch{return{summary:i.slice(0,200)||t.statusText,retryAfterSeconds:s}}const r=typeof n=="object"&&n!==null?n:{},o=typeof r.error=="object"&&r.error!==null?r.error:{},a=typeof o[".tag"]=="string"?o[".tag"]:void 0,l=typeof o.retry_after=="number"&&o.retry_after>0?o.retry_after:s;return{tag:a,summary:typeof r.error_summary=="string"?r.error_summary:t.statusText,retryAfterSeconds:l}}const Ig={path:"",recursive:!0,limit:2e3,include_non_downloadable_files:!1};function zg(t){return t.toLowerCase().endsWith(".mp3")}function Qc(t){return t.startsWith("/")?t.slice(1):t}function td(t){const e=typeof t=="object"&&t!==null?t:void 0;if(!e||!Array.isArray(e.entries)||typeof e.cursor!="string"||typeof e.has_more!="boolean")throw new V("unexpected","files/list_folder returned no entries, cursor or has_more.");const s=[];for(const i of e.entries){if(typeof i!="object"||i===null)continue;const n=i;n[".tag"]==="file"&&(typeof n.name!="string"||!zg(n.name)||typeof n.id!="string"||typeof n.path_display!="string"||typeof n.path_lower!="string"||typeof n.size!="number"||typeof n.rev!="string"||typeof n.server_modified!="string"||s.push({id:n.id,path:Qc(n.path_display),pathKey:Qc(n.path_lower),name:n.name,size:n.size,rev:n.rev,modified:n.server_modified}))}return{files:s,cursor:e.cursor,hasMore:e.has_more}}const ta=(t,e)=>e.some(s=>t instanceof s);let ed,sd;function Fg(){return ed||(ed=[IDBIndex,IDBObjectStore,IDBCursor,IDBDatabase,IDBTransaction])}function Dg(){return sd||(sd=["advance","continue","continuePrimaryKey"].map(t=>IDBCursor.prototype[t]))}const ea=new WeakMap,mo=new WeakMap,Cr=new WeakMap;function Bg(t){const e=new Promise((s,i)=>{const n=()=>{t.removeEventListener("success",r),t.removeEventListener("error",o)},r=()=>{s(ge(t.result)),n()},o=()=>{i(t.error),n()};t.addEventListener("success",r),t.addEventListener("error",o)});return Cr.set(e,t),e}function Ng(t){if(ea.has(t))return;const e=new Promise((s,i)=>{const n=()=>{t.removeEventListener("complete",r),t.removeEventListener("error",o),t.removeEventListener("abort",o)},r=()=>{s(),n()},o=()=>{i(t.error||new DOMException("AbortError","AbortError")),n()};t.addEventListener("complete",r),t.addEventListener("error",o),t.addEventListener("abort",o)});ea.set(t,e)}let sa={get(t,e,s){if(t instanceof IDBTransaction){if(e==="done")return ea.get(t);if(e==="store")return s.objectStoreNames[1]?void 0:s.objectStore(s.objectStoreNames[0])}return ge(t[e])},set(t,e,s){return t[e]=s,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function Uh(t){sa=t(sa)}function Vg(t){return Dg().includes(t)?function(...e){return t.apply(ia(this),e),ge(this.request)}:function(...e){return ge(t.apply(ia(this),e))}}function jg(t){return typeof t=="function"?Vg(t):(t instanceof IDBTransaction&&Ng(t),ta(t,Fg())?new Proxy(t,sa):t)}function ge(t){if(t instanceof IDBRequest)return Bg(t);if(mo.has(t))return mo.get(t);const e=jg(t);return Object.is(e,t)||(mo.set(t,e),Cr.set(e,t)),e}const ia=t=>Cr.get(t);function Hh(t,e,{blocked:s,upgrade:i,blocking:n,terminated:r}={}){const o=indexedDB.open(t,e),a=ge(o);return i&&o.addEventListener("upgradeneeded",l=>{i(ge(o.result),l.oldVersion,l.newVersion,ge(o.transaction),l)}),s&&o.addEventListener("blocked",l=>s(l.oldVersion,l.newVersion,l)),a.then(l=>{r&&l.addEventListener("close",()=>r()),n&&l.addEventListener("versionchange",d=>n(d.oldVersion,d.newVersion,d))}).catch(()=>{}),a}function Ug(t,{blocked:e}={}){const s=indexedDB.deleteDatabase(t);return e&&s.addEventListener("blocked",i=>e(i.oldVersion,i)),ge(s).then(()=>{})}const Hg=["get","getKey","getAll","getAllKeys","count"],Yg=["put","add","delete","clear"],vo={};function id(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(vo[e])return vo[e];const s=e.replace(/FromIndex$/,""),i=e!==s,n=Yg.includes(s);if(!(s in(i?IDBIndex:IDBObjectStore).prototype)||!(n||Hg.includes(s)))return;const r=async function(o,...a){const l=this.transaction(o,n?"readwrite":"readonly");let d=l.store;return i&&(d=d.index(a.shift())),(await Promise.all([d[s](...a),n&&l.done]))[0]};return vo[e]=r}Uh(t=>({...t,get:(e,s,i)=>id(e,s)||t.get(e,s,i),has:(e,s)=>!!id(e,s)||t.has(e,s)}));const qg=["advance","continue","continuePrimaryKey"],nd={},na=new WeakMap,Yh=new WeakMap,Kg={get(t,e){if(!qg.includes(e))return t[e];let s=nd[e];return s||(s=nd[e]=function(...i){na.set(this,Yh.get(this)[e](...i))}),s}};async function*Wg(...t){let e=this;if(e instanceof IDBCursor||(e=await e.openCursor(...t)),!e)return;e=e;const s=new Proxy(e,Kg);for(Yh.set(s,e),Cr.set(s,ia(e));e;)yield s,e=await(na.get(s)||e.continue()),na.delete(s)}function rd(t,e){return e===Symbol.asyncIterator&&ta(t,[IDBIndex,IDBObjectStore,IDBCursor])||e==="iterate"&&ta(t,[IDBIndex,IDBObjectStore])}Uh(t=>({...t,get(e,s,i){return rd(e,s)?Wg:t.get(e,s,i)},has(e,s){return rd(e,s)||t.has(e,s)}}));const Xg="musicon",Gg=2;function Zg(t,e){return Hh(Xg,Gg,{terminated:t,upgrade(s,i){i<1&&(e?.(),s.createObjectStore("playlists",{keyPath:"id"}),s.createObjectStore("stations",{keyPath:"id"}),s.createObjectStore("videos",{keyPath:"id"}),s.createObjectStore("plays",{keyPath:"playedAt"}),s.createObjectStore("settings").put(crypto.randomUUID(),"database-id"),s.createObjectStore("sessions")),i<2&&s.createObjectStore("sync")}})}class qh extends Error{constructor(){super("The site’s data was cleared while the app was open; nothing more is saved until a reload."),this.name="SavedDataClearedError"}}let ra,oa;function kr(){return ra??=Jg(),ra}async function Jg(){let t=!1;const e=await Zg(()=>{ra=void 0},()=>{t=!0}),s=await e.get("settings","database-id");if(oa??={id:s,madeNew:t},s===oa.id)return e;throw e.close(),new qh}function Qg(){return oa?.madeNew===!0}async function Sr(t,e,s,i,n){const r=new Map(s.map(h=>[n(h),h])),o=new Set(i.map(n)),a=i.filter(h=>r.get(n(h))!==h),l=[...r.keys()].filter(h=>!o.has(h));if(a.length===0&&l.length===0)return;const d=t.transaction(e,"readwrite");await Promise.all([...a.map(h=>d.store.put(h)),...l.map(h=>d.store.delete(h)),d.done])}async function Ct(t,e){try{await e(await kr())}catch(s){Z.warn(`${t} could not be saved on this device`,{reason:s instanceof Error?s.name:String(s)})}}function tw(t){if(typeof t!="object"||t===null)return!1;const e=t;return typeof e.accessToken=="string"&&typeof e.accessTokenExpiresAt=="number"&&typeof e.refreshToken=="string"}function ew(t){async function e(){try{return await t()}catch(s){if(s instanceof qh)return;throw s}}return{async load(){const s=await e(),i=await s?.get("sessions","dropbox");if(i!==void 0){if(tw(i))return{accessToken:i.accessToken,accessTokenExpiresAt:i.accessTokenExpiresAt,refreshToken:i.refreshToken};await s?.delete("sessions","dropbox")}},async save(s){const{accessToken:i,accessTokenExpiresAt:n,refreshToken:r}=s;await(await t()).put("sessions",{accessToken:i,accessTokenExpiresAt:n,refreshToken:r},"dropbox")},async clear(){await(await e())?.delete("sessions","dropbox")}}}const sw=14400*1e3,tn="/.musicon",iw=90;function nw(){return{tokens:ew(kr),pendingStorage:sessionStorage,fetch:(t,e)=>fetch(t,e),now:()=>Date.now(),sleep:t=>new Promise(e=>setTimeout(e,t)),redirect:t=>window.location.assign(t)}}class rw{constructor(e,s=nw()){this.id="dropbox",this.label="Dropbox",this._config=e,this._deps=s,this._tokens=s.tokens,this._client=new Og(e.appKey,{tokenStore:this._tokens,fetch:s.fetch,now:s.now,sleep:s.sleep})}async beginConnect(){this._deps.redirect(await kg(this._config,this._deps.pendingStorage))}async completeConnect(e){const s=await Sg(e,this._config,this._deps.pendingStorage,this._deps.fetch,this._deps.now);await this._tokens.save(s);try{return await this._currentAccount()}catch(i){throw await this._tokens.clear(),i}}async restore(){if(await this._tokens.load())try{return await this._currentAccount()}catch(e){if(!ve(e,"auth-revoked"))throw e;await this._tokens.clear();return}}async disconnect(){if(await this._tokens.load())try{await this._client.rpc("auth/token/revoke")}catch(e){Z.warn("Dropbox token revoke failed; forgetting the session locally anyway.",{code:ve(e)?e.code:"unknown"})}finally{await this._tokens.clear()}}async listAudioFiles(e){let s=td(await this._client.rpc("files/list_folder",Ig));for(e(s.files);s.hasMore;)s=td(await this._client.rpc("files/list_folder/continue",{cursor:s.cursor})),e(s.files)}async getStreamUrl(e){const s=this._deps.now(),i=await this._client.rpc("files/get_temporary_link",{path:e}),n=typeof i=="object"&&i!==null?i.link:void 0;if(typeof n!="string")throw new V("unexpected","files/get_temporary_link returned no link.");return{url:n,expiresAt:s+sw}}async readRange(e,s,i){if(i<=s)return new Uint8Array;if(this._rangeRoute==="link")return this._readRangeFromLink(e,s,i);try{const r=await this._client.downloadRange(e,s,i);return this._rangeRoute="download",r}catch(r){if(this._rangeRoute==="download"||!ve(r,"network"))throw r;Z.warn("A ranged download from Dropbox got no answer; trying a temporary link instead.")}const n=await this._readRangeFromLink(e,s,i);return this._rangeRoute="link",n}async listDataFolder(){let e;try{e=await this._client.rpc("files/list_folder",{path:tn,recursive:!1})}catch(i){if(!go(i,"path/not_found"))throw i;await this._createDataFolder(),e=await this._client.rpc("files/list_folder",{path:tn,recursive:!1})}const s=new Map;for(;;){const i=ow(e);for(const[n,r]of i.revisions)s.set(n,r);if(!i.hasMore)return{revisions:s,cursor:i.cursor};e=await this._client.rpc("files/list_folder/continue",{cursor:i.cursor})}}readDataFile(e){return this._client.download(`rev:${e}`)}async writeDataFile(e,s,i){let n;try{n=await this._client.upload({path:`${tn}/${e}`,mode:i===void 0?"add":{".tag":"update",update:i},autorename:!1,mute:!0,strict_conflict:!0},s)}catch(o){throw go(o,"path/conflict")?new Jo(`${e} changed in Dropbox since revision ${i??"(none)"}.`,{cause:o}):o}const r=typeof n=="object"&&n!==null?n.rev:void 0;if(typeof r!="string")throw new V("unexpected","files/upload returned no rev.");return r}async waitForDataChange(e,s){const{changes:i,backoff:n}=await this._client.longpoll(e,iw,s);return{changed:i,backoffSeconds:n}}async _createDataFolder(){try{await this._client.rpc("files/create_folder_v2",{path:tn,autorename:!1})}catch(e){if(!go(e,"path/conflict"))throw e}}async _readRangeFromLink(e,s,i){const{url:n}=await this.getStreamUrl(e);let r;try{r=await this._deps.fetch(n,{headers:{Range:`bytes=${s}-${i-1}`}})}catch(o){throw new V("network","Could not read part of a file from its Dropbox link.",{cause:o})}if(!r.ok)throw new V("unexpected",`A Dropbox link answered HTTP ${r.status} to a range read.`);return Fh(r,s,i)}async _currentAccount(){return aw(await this._client.rpc("users/get_current_account"))}}function go(t,e){return t instanceof jh&&t.summary.startsWith(e)}function ow(t){const e=typeof t=="object"&&t!==null?t:void 0;if(!e||!Array.isArray(e.entries)||typeof e.cursor!="string"||typeof e.has_more!="boolean")throw new V("unexpected","files/list_folder returned no entries, cursor or has_more for the data folder.");const s=new Map;for(const i of e.entries){const{".tag":n,name:r,rev:o}=typeof i=="object"&&i!==null?i:{};n==="file"&&typeof r=="string"&&typeof o=="string"&&s.set(r,o)}return{revisions:s,cursor:e.cursor,hasMore:e.has_more}}function aw(t){if(typeof t=="object"&&t!==null){const{account_id:e,name:s,email:i}=t,n=typeof s=="object"&&s!==null?s.display_name:void 0;if(typeof e=="string"&&typeof i=="string")return{providerId:"dropbox",accountId:e,displayName:typeof n=="string"?n:i,email:i}}throw new V("unexpected","users/get_current_account returned no account_id or email.")}let od;function Te(t){switch(t){case"dropbox":return od??=new rw({appKey:Jm,redirectUri:`${window.location.origin}${ah}`}),od}}function Ds(t,e){return ve(e)?(Z.warn(`${t} failed`,{code:e.code,message:e.message}),e.code):(Z.error(`${t} failed unexpectedly`,{error:e}),"unexpected")}const lw={status:"restoring"},qe=U("connection/restore",async(t,{rejectWithValue:e})=>{try{return await Te("dropbox").restore()}catch(s){return e(Ds("Restoring the Dropbox session",s))}}),Vn=U("connection/begin",async(t,{rejectWithValue:e})=>{try{await Te("dropbox").beginConnect()}catch(s){return e(Ds("Starting the Dropbox connection",s))}}),Ke=U("connection/complete",async(t,{rejectWithValue:e})=>{try{return await Te("dropbox").completeConnect(new URL(t))}catch(s){return e(Ds("Completing the Dropbox connection",s))}}),lt=U("connection/disconnect",async(t,{rejectWithValue:e})=>{try{await Te("dropbox").disconnect()}catch(s){return e(Ds("Disconnecting Dropbox",s))}}),Kh=dt({name:"connection",initialState:lw,reducers:{connectionLost(t,e){return{status:"error",error:e.payload,lost:!0}},connectedNoteDismissed(t){delete t.justConnected}},extraReducers:t=>{t.addCase(qe.pending,e=>{e.status="restoring",e.error=void 0,delete e.lost}).addCase(qe.fulfilled,(e,s)=>{e.account=s.payload,e.status=s.payload?"connected":"disconnected"}).addCase(qe.rejected,(e,s)=>{e.account=void 0,e.status="error",e.error=s.payload??"unexpected",e.lost=!0}).addCase(Vn.pending,e=>{e.status="connecting",e.error=void 0,delete e.lost}).addCase(Vn.rejected,(e,s)=>{e.status="error",e.error=s.payload??"unexpected",delete e.lost}).addCase(Ke.pending,e=>{e.status="connecting",e.error=void 0,delete e.lost}).addCase(Ke.fulfilled,(e,s)=>{e.status="connected",e.account=s.payload,e.justConnected=!0}).addCase(Ke.rejected,(e,s)=>{e.status="error",e.account=void 0,e.error=s.payload??"unexpected",delete e.lost}).addCase(lt.fulfilled,()=>({status:"disconnected"})).addCase(lt.rejected,()=>({status:"disconnected"}))}}),{connectionLost:qt,connectedNoteDismissed:cw}=Kh.actions,dw=Kh.reducer;function Kt(t){return t.connection.status}function uw(t){return t.connection.account}function Wh(t){return t.connection.error}function hw(t){return t.connection.status==="connected"&&t.connection.justConnected===!0}const nt=yg();function pw(){return{runsIn:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches?"installed":"tab",fromDropbox:Is(Ae())?.page==="auth-callback",newStorage:Qg(),installEvent:i2()}}function fw(t=e2(),e=pw(),s=s2()){e.fromDropbox||t.pageView({runsIn:e.runsIn}),e.installEvent?Qm(t,s):e.runsIn==="installed"&&e.newStorage&&t2(t,"first-opening");const i=n=>t.track("dropbox_connect",{result:"failed",reason:n??"unexpected"});nt.startListening({actionCreator:Ke.fulfilled,effect:()=>t.track("dropbox_connect",{result:"connected"})}),nt.startListening({actionCreator:Vn.rejected,effect:n=>i(n.payload)}),nt.startListening({actionCreator:Ke.rejected,effect:n=>i(n.payload)})}var mw={builtAt:"2026-12-13T19:47:27.511Z",commit:"fe23134"};const Xh=mw,vw="version.json";function gw(t){if(typeof t!="object"||t===null)return;const{builtAt:e}=t;return typeof e=="string"&&e!==""?e:void 0}async function ww(t,e=fetch){try{const s=await e(`/${vw}`,{cache:"no-store"});if(!s.ok)return!1;const i=gw(await s.json());return i!==void 0&&i!==t}catch{return!1}}const ys=U("appUpdate/check",()=>ww(Xh.builtAt),{condition:(t,{getState:e})=>!e().appUpdate.newBuildReady&&!e().appUpdate.checking}),yw=dt({name:"appUpdate",initialState:{newBuildReady:!1,checking:!1},reducers:{},extraReducers:t=>{t.addCase(ys.pending,e=>{e.checking=!0}).addCase(ys.fulfilled,(e,s)=>{e.checking=!1,s.payload&&(e.newBuildReady=!0)}).addCase(ys.rejected,e=>{e.checking=!1})}}),bw=yw.reducer;function Gh(t){return t.appUpdate.newBuildReady}const Zh=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"});function Jh(t,e){return(t.trackNo??1/0)-(e.trackNo??1/0)||Zh.compare(t.fileName,e.fileName)}function pe(t){return t.join("/").toLowerCase()}function _w(t){const e={key:"",name:"",path:[],trackCount:0,folders:[],tracks:[]},s=new Map([["",e]]);for(const i of t){if(e.trackCount++,!i.folderKey){e.tracks.push(i);continue}const n=i.folderKey.split("/"),r=i.folder.split("/");let o=e;for(let a=0;a<n.length;a++){const l=n.slice(0,a+1).join("/");let d=s.get(l);if(!d){const h=o.path.concat(r[a]??n[a]);d={key:l,name:h[a],path:h,parentKey:o.key,trackCount:0,folders:[],tracks:[]},s.set(l,d),o.folders.push(d)}d.trackCount++,o=d}o.tracks.push(i)}for(const i of s.values())i.folders.sort((n,r)=>Zh.compare(n.name,r.name)),i.tracks.sort(Jh);return{root:e,nodes:s}}function xw(t){const e=[],s=i=>{for(const n of i.tracks)e.push(n);for(const n of i.folders)s(n)};return s(t),e}function $w(t,e){let s=e;for(;s&&!t.nodes.has(s);)s=s.slice(0,Math.max(0,s.lastIndexOf("/")));return t.nodes.get(s)??t.root}const Cw=/^(?:(\d{1,3})\s*[-.)]\s*|(0\d)\s+)(?=\S)/;function kw(t){let e=t.replace(/\.[^./]+$/,"").replace(/_/g," ").replace(/\s+/g," ").trim(),s;const i=Cw.exec(e);i&&(s=Number(i[1]??i[2]),e=e.slice(i[0].length));const n=e.indexOf(" - ");if(n>0){const r=e.slice(0,n).trim(),o=e.slice(n+3).trim();if(r&&o)return{title:o,artist:r,trackNo:s}}return{title:e||t,trackNo:s}}function _e(t){return t.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase()}function fl(t){return _e(t.filter(Boolean).join(`
`))}function Sw(t,e){const s=_e(e).split(/\s+/).filter(Boolean);return t.filter(i=>s.every(n=>i.searchText.includes(n)))}function Lw(t){return fl([t.title,t.artist,t.album,t.genre,t.path])}function ad(t){const e=t.lastIndexOf("/");return e===-1?"":t.slice(0,e)}function Aw(t){const e=kw(t.name),s=ad(t.path),i=s?s.slice(s.lastIndexOf("/")+1):void 0;return{id:t.id,path:t.path,folder:s,folderKey:ad(t.pathKey),fileName:t.name,size:t.size,rev:t.rev,title:e.title,artist:e.artist,album:i,trackNo:e.trackNo,tagStatus:"pending",searchText:fl([e.title,e.artist,i,t.path])}}function Tw(t,e){if(t.tagStatus=e.status,e.status!=="read")return;const{tags:s}=e;t.title=s.title??t.title,t.artist=s.artist??t.artist,t.album=s.album??t.album,t.genre=s.genre??t.genre,t.trackNo=s.trackNo??t.trackNo,t.year=s.year??t.year,t.durationSec??=s.durationSec,t.searchText=Lw(t)}const Ew=[{src:"/icons/icon-192.png",sizes:"192x192",type:"image/png",purpose:"any"},{src:"/icons/icon-512.png",sizes:"512x512",type:"image/png",purpose:"any"},{src:"/icons/icon-maskable-512.png",sizes:"512x512",type:"image/png",purpose:"maskable"}];function ml(){return typeof navigator<"u"&&"mediaSession"in navigator}function ld(t){if(!ml())return;const e=[["play",()=>t.play()],["pause",()=>t.pause()],["seekto",s=>t.seekTo(s.seekTime??0)],["previoustrack",()=>t.previous()],["nexttrack",()=>t.next()],["seekbackward",null],["seekforward",null]];for(const[s,i]of e)try{navigator.mediaSession.setActionHandler(s,i)}catch{}}const Pw=Ew.filter(t=>t.purpose==="any").map(({src:t,sizes:e,type:s})=>({src:t,sizes:e,type:s}));function vl(t){ml()&&(navigator.mediaSession.metadata=new MediaMetadata({title:t.title,artist:t.artist??"",album:t.album??"",artwork:Pw}))}function Rw(t){if(!ml())return;const{mediaSession:e}=navigator;e.playbackState=t.status==="idle"?"none":t.status==="playing"||t.status==="loading"?"playing":"paused";try{const{duration:s,position:i}=t;s!==void 0&&s>0&&Number.isFinite(s)?e.setPositionState({duration:s,position:Math.min(Math.max(i,0),s),playbackRate:1}):e.setPositionState()}catch{}}const Mw="application/vnd.apple.mpegurl";class Ow{constructor(e,s,i,n){this._loadCount=0,this._stopped=!1,this._audio=e,this._events=s,this._attachHls=n,e.volume=wo(i.volume,0,1),e.muted=i.muted;const r=(o,a)=>e.addEventListener(o,()=>{this._stopped||a()});r("playing",()=>s.statusChanged("playing")),r("pause",()=>{e.ended||s.statusChanged("paused")}),r("waiting",()=>s.statusChanged("loading")),r("ended",()=>s.statusChanged("ended")),r("timeupdate",()=>s.positionChanged(e.currentTime)),r("durationchange",()=>{Number.isFinite(e.duration)&&s.durationChanged(e.duration)}),r("error",()=>s.failed()),e.addEventListener("volumechange",()=>s.volumeChanged(e.volume,e.muted))}async load(e,s=0){this._releaseHls(),this._stopped=!1,this._audio.src=e,s>0&&(this._audio.currentTime=s),await this._play()}async loadStream(e,s){if(!s||!this._attachHls||this._audio.canPlayType(Mw)!==""){await this.load(e);return}this._releaseHls(),this._stopped=!1,this._audio.removeAttribute("src"),this._audio.load();const i=this._loadCount,n=()=>i!==this._loadCount;let r;try{r=await this._attachHls(e,()=>{n()||this._events.failed()})}catch(o){Z.warn("HLS stream could not start",{reason:o instanceof Error?o.message:String(o)}),n()||this._events.failed();return}if(n()){r.destroy();return}this._hls=r,await this._play()}async play(){this._stopped=!1,await this._play()}pause(){this._audio.pause()}async toggle(){this._audio.paused||this._audio.ended?(this._stopped=!1,await this._play()):this._audio.pause()}seek(e){const s=Number.isFinite(this._audio.duration)?this._audio.duration:Number.POSITIVE_INFINITY;this._audio.currentTime=wo(e,0,s),this._events.positionChanged(this._audio.currentTime)}setVolume(e){this._audio.volume=wo(e,0,1),e>0&&this._audio.muted&&(this._audio.muted=!1)}setMuted(e){this._audio.muted=e}stop(){this._releaseHls(),this._stopped=!0,this._audio.pause(),this._audio.removeAttribute("src"),this._audio.load(),this._events.statusChanged("idle")}_releaseHls(){this._loadCount+=1,this._hls?.destroy(),this._hls=void 0}async _play(){try{await this._audio.play()}catch(e){const s=e instanceof DOMException?e.name:void 0;if(s==="AbortError")return;if(s==="NotAllowedError"){this._events.statusChanged("paused");return}if(s==="NotSupportedError")return;Z.warn("Audio playback could not start",{name:s??String(e)})}}}function wo(t,e,s){return Math.min(s,Math.max(e,t))}const Iw="modulepreload",zw=function(t){return"/"+t},cd={},Qh=function(e,s,i){let n=Promise.resolve();if(s&&s.length>0){let o=function(d){return Promise.all(d.map(h=>Promise.resolve(h).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");n=o(s.map(d=>{if(d=zw(d),d in cd)return;cd[d]=!0;const h=d.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${u}`))return;const v=document.createElement("link");if(v.rel=h?"stylesheet":Iw,h||(v.as="script"),v.crossOrigin="",v.href=d,l&&v.setAttribute("nonce",l),document.head.appendChild(v),h)return new Promise((p,g)=>{v.addEventListener("load",p),v.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return n.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};class Fw extends Error{constructor(){super("This browser can play neither HLS nor Media Source Extensions."),this.name="HlsUnsupportedError"}}class Dw extends Error{constructor(e){super(`The HLS stream could not be loaded: ${e}.`),this.details=e,this.name="HlsStreamError"}}async function Bw(t,e,s){const{default:i}=await Qh(async()=>{const{default:r}=await import("./hls.light-C7zuJTdl.js");return{default:r}},[]);if(!i.isSupported())throw new Fw;const n=new i;return await new Promise((r,o)=>{let a=!1;n.on(i.Events.MANIFEST_PARSED,()=>{a=!0,r()}),n.on(i.Events.ERROR,(l,d)=>{if(d.fatal){if(!a){n.destroy(),o(new Dw(d.details));return}Z.warn("HLS stream failed",{type:d.type,details:d.details}),s()}}),n.loadSource(e),n.attachMedia(t)}),{destroy:()=>n.destroy()}}const Nw=600*1e3;class Vw{constructor(e){this._links=new Map,this._deps=e}async resolvePlaybackUrl(e){const s=this._links.get(e.id);if(s&&s.rev===e.rev&&s.expiresAt-Nw>this._deps.now())return s.url;const i=await this._deps.getStreamUrl(e.id);return this._links.set(e.id,{...i,rev:e.rev}),i.url}invalidate(e){this._links.delete(e)}clear(){this._links.clear()}}const jw="ms-video-host",Uw="ms-video-frame";class Hw{constructor(e,s=window){this._targets=[],this._loaded=!1,this._placedRect="",this._place=()=>{this._targets.some(n=>!n.isConnected)&&(this._targets=this._targets.filter(n=>n.isConnected));const i=this._loaded?this._uncoveredTarget():void 0;i?this._placeOver(i):this._placeNowhere(),this._frame=this._targets.length>0?this._window.requestAnimationFrame(this._place):void 0},this._host=e,this._window=s}show(){this._loaded=!0,this._restart()}hide(){this._loaded=!1,this._restart()}dock(e){this._targets=[...this._targets.filter(s=>s!==e),e],this._restart()}undock(e){this._targets.includes(e)&&(this._targets=this._targets.filter(s=>s!==e),this._restart())}_restart(){this._frame!==void 0&&this._window.cancelAnimationFrame(this._frame),this._frame=void 0,this._placedOn=void 0,this._place()}_placeOver(e){const{top:s,left:i,width:n,height:r}=e.getBoundingClientRect(),o=`${s}|${i}|${n}|${r}`;if(e===this._placedOn&&o===this._placedRect)return;const{style:a}=this._host;e!==this._placedOn&&(a.borderRadius=this._window.getComputedStyle(e).borderRadius),this._placedOn=e,this._placedRect=o,a.top=`${s}px`,a.left=`${i}px`,a.width=`${n}px`,a.height=`${r}px`,this._host.hidden=!1}_uncoveredTarget(){for(let e=this._targets.length-1;e>=0;e-=1){const s=this._targets[e];if(s.closest("[inert]")===null)return s}}_placeNowhere(){this._placedOn=void 0,this._host.hidden=!0}}function Yw(t=document){const e=t.createElement("div");e.className=jw,e.hidden=!0;const s=t.createElement("div");s.className=Uw,e.append(s),t.body.append(e);const i=new Hw(e);return{surface:{createFrame(r,o){const a=tp(t,r,{autoplay:"1",start:String(Math.max(0,Math.floor(o)))});return s.replaceChildren(a),a},show:()=>i.show(),hide:()=>i.hide()},dock:i}}function tp(t,e,s={}){const i=new URLSearchParams({enablejsapi:"1",origin:t.location.origin,playsinline:"1",rel:"0",...s}),n=t.createElement("iframe");return n.src=`https://www.youtube-nocookie.com/embed/${encodeURIComponent(e)}?${i}`,n.title="YouTube video player",n.setAttribute("referrerpolicy","strict-origin-when-cross-origin"),n.allow="autoplay; encrypted-media; picture-in-picture; fullscreen",n}class aa extends Error{constructor(){super("YouTube’s player script could not be loaded."),this.name="YouTubeApiLoadError"}}const qw="https://www.youtube.com/iframe_api";let yo;function ep(){return yo??=new Promise((t,e)=>{if(window.YT?.Player){t(window.YT);return}const s=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{s?.(),window.YT?.Player?t(window.YT):e(new aa)};const i=document.createElement("script");i.src=qw,i.async=!0,i.addEventListener("error",()=>{yo=void 0,i.remove(),e(new aa)}),document.head.append(i)}),yo}class gl extends Error{constructor(){super("The YouTube player did not become ready in time."),this.name="YouTubePlayerTimeoutError"}}const Kw=-1,Ww=0,Xw=1,Gw=2,Zw=3,Jw=5,Qw=15e3,ty=500,ey=6e3,bo=-2;class sy{constructor(e,s){this._loadCount=0,this._active=!1,this._ended=!1,this._lastState=bo,this._lastDuration=0,this._volume={volume:1,muted:!1},this._deps=e,this._events=s}async load(e,s=0){const i=++this._loadCount;this._active=!0,this._ended=!1,this._lastState=bo,this._lastDuration=0,this._stopPolling(),this._clearStall(),this._deps.surface.show();let n;try{n=await this._ensurePlayer(e,s)}catch(o){if(Z.warn("YouTube player could not start",{reason:o instanceof Error?o.name:String(o)}),i!==this._loadCount)return;this._deps.surface.hide(),this._events.failed("playback-failed");return}if(i!==this._loadCount){this._active||n.stopVideo();return}const r=this._initialId;this._initialId=void 0,r!==e&&n.loadVideoById(e,s),this._applyVolume(n),this._stall=setTimeout(()=>this._handleStall(i),ey)}play(){!this._player||!this._active||(this._ended&&this._player.seekTo(0,!0),this._player.playVideo())}pause(){this._player?.pauseVideo()}seek(e){!this._player||!this._active||(this._player.seekTo(Math.max(0,e),!0),this._events.positionChanged(Math.max(0,e)))}setVolume(e,s){this._volume={volume:e,muted:s},this._player&&this._applyVolume(this._player)}stop(){this._loadCount+=1,this._active=!1,this._stopPolling(),this._clearStall(),this._player?.stopVideo(),this._deps.surface.hide()}_ensurePlayer(e,s){return this._creating||(this._initialId=e,this._creating=this._create(e,s),this._creating.catch(()=>{this._creating=void 0,this._initialId=void 0})),this._creating}async _create(e,s){const i=await this._deps.loadApi(),n=this._deps.surface.createFrame(e,s);return await new Promise((r,o)=>{const a=setTimeout(()=>o(new gl),Qw),l=new i.Player(n,{events:{onReady:()=>{clearTimeout(a),this._player=l,r(l)},onStateChange:d=>this._handleState(d.data),onError:d=>this._handleError(d.data)}})})}_handleState(e){if(this._active)switch(this._lastState=e,e){case Xw:this._clearStall(),this._ended=!1,this._events.statusChanged("playing"),this._startPolling();break;case Zw:this._events.statusChanged("loading");break;case Gw:case Jw:this._clearStall(),this._stopPolling(),this._sample(),this._events.statusChanged("paused");break;case Ww:this._clearStall(),this._stopPolling(),this._ended=!0,this._sample(),this._events.statusChanged("ended");break}}_handleError(e){this._active&&(this._stopPolling(),this._clearStall(),this._events.failed(iy(e)))}_handleStall(e){e!==this._loadCount||!this._active||(this._lastState===Kw||this._lastState===bo)&&this._events.statusChanged("paused")}_startPolling(){this._poll===void 0&&(this._poll=setInterval(()=>this._sample(),ty),this._sample())}_stopPolling(){clearInterval(this._poll),this._poll=void 0}_clearStall(){clearTimeout(this._stall),this._stall=void 0}_sample(){const e=this._player;if(!e||!this._active)return;this._events.positionChanged(e.getCurrentTime());const s=e.getDuration();s>0&&s!==this._lastDuration&&(this._lastDuration=s,this._events.durationChanged(s))}_applyVolume(e){e.setVolume(Math.round(Math.min(1,Math.max(0,this._volume.volume))*100)),this._volume.muted?e.mute():e.unMute()}}function iy(t){switch(t){case 2:case 100:return"unavailable";case 101:case 150:case 153:return"embedding-blocked";default:return"playback-failed"}}class Lr extends Error{constructor(){super("initPlayer() must run before the player is used."),this.name="PlayerNotInitialisedError"}}let la,ca,da,ua;function ny(t,e,s){const i=new Audio;i.preload="auto",la=new Ow(i,t,e,(r,o)=>Bw(i,r,o)),ca=new Vw({getStreamUrl:r=>Te("dropbox").getStreamUrl(r),now:()=>Date.now()});const n=Yw();ua=n.dock,da=new sy({loadApi:ep,surface:n.surface},s)}function et(){if(!la)throw new Lr;return la}function Ar(){if(!ca)throw new Lr;return ca}function _t(){if(!da)throw new Lr;return da}function ei(){if(!ua)throw new Lr;return ua}const sp={volume:.8,muted:!1};async function ip(t){return np(await t.get("settings","volume"))??sp}function np(t){if(typeof t!="object"||t===null)return;const{volume:e,muted:s}=t;return typeof e=="number"&&e>=0&&e<=1&&typeof s=="boolean"?{volume:e,muted:s}:void 0}async function wl(t,e){await t.put("settings",{volume:e.volume,muted:e.muted},"volume")}const gn="dropbox:",wn="radio:",yn="youtube:";function ct(t){return`${gn}${t}`}function Mi(t){return`${wn}${t}`}function Oi(t){return`${yn}${t}`}function q(t){if(t.startsWith(gn)&&t.length>gn.length)return{kind:"track",source:"dropbox",id:t.slice(gn.length)};if(t.startsWith(wn)&&t.length>wn.length)return{kind:"station",id:t.slice(wn.length)};if(t.startsWith(yn)&&t.length>yn.length)return{kind:"video",id:t.slice(yn.length)}}function si(t){return q(t)?.kind==="station"}const ry=[1e3,3e3,8e3],oy=2e4;function ay(t){return ry[t]}function rp(t){if(t.album)return t.year===void 0?t.album:`${t.album} (${t.year})`}function op(t){return t.artist??(t.folder.slice(t.folder.lastIndexOf("/")+1)||void 0)}function ap(t){return[t.artist,rp(t)].filter(Boolean).join(" — ")||t.folder.slice(t.folder.lastIndexOf("/")+1)}function ly(t){let e=2166136261;for(let s=0;s<t.length;s++)e^=t.charCodeAt(s),e=Math.imul(e,16777619);return(e>>>0)%360}let dd;function Ii(t){try{return dd??=new Intl.DisplayNames(void 0,{type:"region"}),dd.of(t)??t}catch(e){if(e instanceof RangeError)return t;throw e}}function hi(t){let e;try{e=new URL(t.trim())}catch(s){if(s instanceof TypeError)return;throw s}return e.protocol==="http:"||e.protocol==="https:"?e:void 0}function ha(t){return t.pathname.toLowerCase().endsWith(".m3u8")}function cy(t){return t.hostname.replace(/^www\./,"")}function dy(t){const e=hi(t);return e?e.host:t}const uy=2;function hy(t){return t.source==="link"?dy(t.streams[0]):[t.country&&Ii(t.country),t.tags.slice(0,uy).join(", ")].filter(Boolean).join(" · ")}function py({codec:t,bitrate:e}){return[t,e].filter(Boolean).join(" ")||void 0}function yl(t,e){return{ref:Mi(t.id),id:t.id,name:t.name,streams:t.streams,isHls:t.isHls,source:t.source,kept:e,favorite:e&&t.favorite===!0,subtitle:hy(t),format:py(t),country:t.country,tags:t.tags}}function bl(t){return`https://www.youtube.com/watch?v=${t}`}function fy(t){return`https://www.youtube.com/playlist?list=${encodeURIComponent(t)}`}function _l(t){return`https://i.ytimg.com/vi/${t}/mqdefault.jpg`}function my(t){return{ref:Oi(t.id),id:t.id,title:t.title,artist:t.artist,channel:t.channel,subtitle:[t.artist??t.channel,"YouTube"].filter(Boolean).join(" · "),thumbnail:_l(t.id),watchUrl:bl(t.id)}}function lp(t){return _e(t).replace(/\s+/g," ").trim()}function Ee(t){return(t.artist?lp(t.artist):"")||void 0}function cp(t){return lp(t.album??t.folder.slice(t.folder.lastIndexOf("/")+1))}const dp=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"});function vy(t,e,s){const i=new Map;for(const r of t){if(Ee(r)!==e)continue;const o=cp(r);let a=i.get(o);a||(a={key:o,name:r.album??r.folder.slice(r.folder.lastIndexOf("/")+1),tracks:[]},i.set(o,a)),a.tracks.push(r),r.year!==void 0&&(a.year===void 0||r.year>a.year)&&(a.year=r.year)}const n=[...i.values()];for(const r of n)r.tracks.sort((o,a)=>dp.compare(o.folderKey,a.folderKey)||Jh(o,a));return n.sort((r,o)=>{const a=r.key===s,l=o.key===s;return a!==l?a?-1:1:gy(r,o)})}function gy(t,e){return t.year!==e.year?t.year===void 0?1:e.year===void 0?-1:e.year-t.year:dp.compare(t.name,e.name)}const up="Unknown",hp=Ee({artist:up}),wy=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"});function Tr(t){const e=t?.trim()??"",s=Ee({artist:e});return s===void 0||s===hp?up:e}function yy(t){const e=new Map;for(const i of t){const n=Tr(i.artist),r=Ee({artist:n}),o=e.get(r);o?(o.videos.push(i),o.name=n):e.set(r,{key:r,name:n,videos:[i]})}const s=i=>+(i.key===hp);return[...e.values()].sort((i,n)=>s(i)-s(n)||wy.compare(i.name,n.name))}function Er(t,e){const s=Ee({artist:Tr(e)});return t.find(i=>i.key===s)}const Bs=N([t=>t.radio.stations],t=>t.map(e=>yl(e,!0))),by=(t,e)=>t.length===e.length&&t.every((s,i)=>s===e[i]),pp=N([Bs],t=>t.filter(e=>e.favorite).map(e=>e.ref),{memoizeOptions:{resultEqualityCheck:by}}),xl=N([Bs],t=>{const e=t.filter(i=>i.favorite),s=t.filter(i=>!i.favorite);return{favorites:e,others:s,context:{kind:"list",refs:[...e,...s].map(i=>i.ref)}}}),fp=N([t=>t.radio.found,Bs],(t,e)=>{const s=new Map;for(const i of Object.values(t)){const n=yl(i,!1);s.set(n.ref,n)}for(const i of e)s.set(i.ref,i);return s}),Wt=N([t=>t.videos.videos],t=>t.map(my).reverse()),Pr=N([Wt],yy),mp=N([t=>t.library.tracks.entities,fp,Wt],(t,e,s)=>{const i=new Map(s.map(n=>[n.ref,n]));return n=>{const r=q(n);switch(r?.kind){case"track":{const o=t[r.id];return o&&{kind:"track",track:o}}case"video":{const o=i.get(n);return o&&{kind:"video",video:o}}case"station":{const o=e.get(n);return o&&{kind:"station",station:o}}default:return}}});function rt(t,e){const s=q(e);if(!s)return{available:!1,ref:e,reason:"not-in-library"};if(s.kind==="video"){const n=Wt(t).find(r=>r.id===s.id);return n?{available:!0,ref:e,kind:"video",video:n}:{available:!1,ref:e,reason:"video-removed"}}if(s.kind==="track"){const n=t.library.tracks.entities[s.id];if(n)return{available:!0,ref:e,kind:"track",track:n};const{status:r}=t.connection;if(r==="restoring")return{available:!1,ref:e,reason:"loading"};if(r!=="connected")return{available:!1,ref:e,reason:"not-connected"};switch(t.library.scan.status){case"done":return{available:!1,ref:e,reason:"not-in-library"};case"error":return{available:!1,ref:e,reason:"load-failed"};default:return{available:!1,ref:e,reason:"loading"}}}const i=fp(t).get(e);return i?{available:!0,ref:e,kind:"station",station:i}:{available:!1,ref:e,reason:"station-removed"}}function _y(t){switch(t.kind){case"track":return t.track.title;case"station":return t.station.name;case"video":return t.video.title}}function $l(t){if(t.available)return t.kind==="track"?{kind:"track",title:t.track.title,subtitle:ap(t.track)}:t.kind==="video"?{kind:"video",title:t.video.title,subtitle:t.video.subtitle}:{kind:"station",title:t.station.name,subtitle:t.station.subtitle}}function es(t,e){const s=rt(t,e);return s.available&&s.kind==="station"?s.station:void 0}function pi(t,e){const s=rt(t,e);return s.available&&s.kind==="video"?s.video:void 0}const xy={stations:[],found:{},played:[],failed:[],checking:[]};function _o(t,e){return t.filter(s=>s!==e)}function xo(t,e){return t.includes(e)?t:[...t,e]}const vp=dt({name:"radio",initialState:xy,reducers:{stationsRestored(t,e){t.stations=e.payload},stationsSynced(t,e){t.stations=e.payload},stationKept(t,e){const s=e.payload;t.stations.some(n=>n.id===s.id||s.directoryId!==void 0&&n.directoryId===s.directoryId)||t.stations.push(s),t.failed=_o(t.failed,s.id)},stationAdded:{reducer(t,e){t.stations.push(e.payload)},prepare:({name:t,streamUrl:e,isHls:s})=>({payload:{id:Fs(),name:t,streams:[e],isHls:s,source:"link",tags:[],addedAt:Date.now()}})},stationRemoved(t,e){t.stations=t.stations.filter(s=>s.id!==e.payload),delete t.found[e.payload]},stationRenamed(t,e){const s=t.stations.find(i=>i.id===e.payload.id);s&&(s.name=e.payload.name)},stationFavoriteSet(t,e){const s=t.stations.find(i=>i.id===e.payload.id);s&&(e.payload.favorite?s.favorite=!0:delete s.favorite)},directoryStationsFound(t,e){for(const s of e.payload)t.found[s.id]=s},stationPlayed(t,e){t.played=xo(t.played,e.payload),t.failed=_o(t.failed,e.payload)},stationFailed(t,e){t.failed=xo(t.failed,e.payload)},stationCheckStarted(t,e){t.checking=xo(t.checking,e.payload)},stationCheckEnded(t,e){t.checking=_o(t.checking,e.payload)}}}),{stationsRestored:gp,stationsSynced:wp,stationKept:ud,stationAdded:$y,stationRemoved:Cl,stationRenamed:Cy,stationFavoriteSet:ky,directoryStationsFound:hd,stationPlayed:Sy,stationFailed:yp,stationCheckStarted:Ly,stationCheckEnded:Ay}=vp.actions,Ty=vp.reducer;function Ey(t){return t.radio.stations}function Rr(t,e){return t.radio.stations.find(s=>s.id===e)}function Py(t,e){const s=q(e);return s?.kind==="station"&&Rr(t,s.id)!==void 0}function bp(t,e){return t.radio.checking.includes(e)?"checking":t.radio.failed.includes(e)?"failed":void 0}const Ry={videos:[]},_p=dt({name:"videos",initialState:Ry,reducers:{videosRestored(t,e){t.videos=e.payload},videosSynced(t,e){t.videos=e.payload},videoAdded:{reducer(t,e){t.videos.some(s=>s.id===e.payload.id)||t.videos.push(e.payload)},prepare:t=>({payload:{...t,addedAt:Date.now()}})},videoRemoved(t,e){t.videos=t.videos.filter(s=>s.id!==e.payload)},videoEdited(t,e){const{id:s,title:i,artist:n}=e.payload,r=t.videos.find(o=>o.id===s);r&&(r.title=i,n?r.artist=n:delete r.artist)}}}),{videosRestored:xp,videosSynced:$p,videoAdded:Cp,videoRemoved:kl,videoEdited:My}=_p.actions,Oy=_p.reducer;function Iy(t){return t.videos.videos}const kp={status:"idle",position:0,volume:.8,muted:!1,retried:!1,stationReconnects:0},Ot=U("player/play",async({trackId:t,startAt:e},{getState:s,dispatch:i,rejectWithValue:n,requestId:r})=>{const o=s().library.tracks.entities[t];if(!o)return n("unexpected");let a;try{a=await Ar().resolvePlaybackUrl(o)}catch(l){const d=Ds("Getting a stream link",l);return d==="auth-revoked"&&i(qt(d)),n(d)}s().player.currentTrackId!==t||s().player.currentStart!==r||(vl(o),await et().load(a,e))}),It=U("player/playStation",async({ref:t,retry:e},{getState:s,rejectWithValue:i})=>{const n=es(s(),t);if(!n)return i("unexpected");const r=e?s().player.stationReconnects%n.streams.length:0;vl({title:n.name,artist:"Live radio"}),await et().loadStream(n.streams[r],n.isHls)}),xe=U("player/playVideo",async({ref:t,startAt:e},{getState:s,rejectWithValue:i})=>{const n=pi(s(),t);if(!n)return i("unexpected");s().player.currentVideoRef===t&&(et().stop(),vl({title:n.title,artist:n.artist??n.channel}),await _t().load(n.id,e))}),fi=U("player/playItem",async({ref:t,context:e,from:s},{dispatch:i})=>{const n=q(t);n?.kind==="track"?await i(Ot({trackId:n.id,context:e,from:s})):n?.kind==="station"?await i(It({ref:t,context:e,from:s})):n?.kind==="video"&&await i(xe({ref:t,context:e,from:s}))});function Sp(t){const{status:e,startingFrom:s,currentStationRef:i,stationReconnects:n}=t.player;return e==="loading"&&(s!==void 0||i!==void 0&&n>0)}const Mr=U("player/giveUpStart",async(t,{getState:e})=>{e().player.currentVideoRef?_t().stop():et().stop()}),Or=U("player/toggle",async(t,{getState:e,dispatch:s})=>{const{currentTrackId:i,currentStationRef:n,currentVideoRef:r,status:o,position:a}=e().player;if(Sp(e())){await s(Mr());return}if(r){o==="playing"||o==="loading"?_t().pause():o==="error"||o==="idle"?await s(xe({ref:r,startAt:a})):_t().play();return}if(n){o==="playing"||o==="loading"?et().pause():await s(It({ref:n}));return}i&&(o==="error"||o==="idle"?await s(Ot({trackId:i,startAt:a})):await et().toggle())}),Lp=U("player/pause",async(t,{getState:e,dispatch:s})=>{Sp(e())?await s(Mr()):e().player.currentVideoRef?_t().pause():et().pause()}),Ap=U("player/resume",async(t,{getState:e,dispatch:s})=>{const{currentStationRef:i,currentVideoRef:n,status:r}=e().player;r==="idle"?await s(Or()):n?_t().play():i?await s(It({ref:i})):await et().play()}),pa=U("player/seek",async(t,{getState:e,dispatch:s})=>{const{currentStationRef:i,currentVideoRef:n,status:r}=e().player;i||(r==="idle"?s(bn(t)):n?_t().seek(t):et().seek(t))}),Tp=U("player/setVolume",async t=>{et().setVolume(t),Ct("The volume",e=>wl(e,{volume:t,muted:!1}))}),Ep=U("player/toggleMute",async(t,{getState:e})=>{const{muted:s}=e().player;et().setMuted(!s),Ct("The volume",async i=>wl(i,{volume:(await ip(i)).volume,muted:!s}))}),$o=U("player/recover",async(t,{getState:e,dispatch:s})=>{const{currentTrackId:i,currentStationRef:n,position:r,retried:o}=e().player;if(n){await s(zy(n));return}if(i){if(o){s(Rp());return}Ar().invalidate(i),await s(Ot({trackId:i,startAt:r,retry:!0}))}}),zy=U("player/reconnectStation",async(t,{getState:e,dispatch:s})=>{const i=e().player.stationReconnects,n=ay(i);if(n===void 0){et().stop(),s(Rp());return}s(va()),await new Promise(o=>setTimeout(o,n));const r=e().player;r.currentStationRef!==t||r.status!=="loading"||r.stationReconnects!==i+1||await s(It({ref:t,retry:!0}))});function Co(t,e){e===null?t.context=void 0:e!==void 0&&(t.context=e)}function ko(t,e,s){e!==void 0&&(t.playedFrom={id:s,tab:e})}function fa(t){return{...kp,volume:t.volume,muted:t.muted,...t.shuffle?{shuffle:t.shuffle}:{}}}function So(t){if(!(t.currentStationRef!==void 0||t.currentVideoRef!==void 0))return fa(t)}const Pp=dt({name:"player",initialState:kp,reducers:{playbackStatusChanged(t,e){t.status=e.payload,e.payload==="playing"&&(t.startingFrom=void 0,t.error=void 0,t.retried=!1,t.stationReconnects=0)},positionChanged(t,e){t.position=e.payload},durationChanged(t,e){e.payload.trackId===t.currentTrackId&&(t.duration=e.payload.seconds)},volumeChanged(t,e){t.volume=e.payload.volume,t.muted=e.payload.muted},playbackFailed(t){t.status="error",t.error="playback-failed"},itemDurationChanged(t,e){t.currentVideoRef!==void 0&&(t.duration=e.payload)},videoFailed(t,e){t.status="error",t.error=e.payload},stationReconnecting(t){t.status="loading",t.error=void 0,t.stationReconnects+=1},playerRestored(t,e){const{ref:s,context:i,position:n,duration:r}=e.payload,o=q(s);o&&(o.kind==="track"?t.currentTrackId=o.id:o.kind==="station"?t.currentStationRef=s:t.currentVideoRef=s,t.context=i?.kind==="shuffle"&&!t.shuffle?void 0:i,t.status="idle",t.position=n,t.duration=r)},shuffleStarted(t,e){t.shuffle=e.payload,t.context={kind:"shuffle"}},shuffleTurnedOff(t){t.shuffle&&(t.context?.kind==="shuffle"&&(t.context=t.shuffle.from),t.shuffle=void 0)},shuffleRestored(t,e){t.shuffle=e.payload}},extraReducers:t=>{t.addCase(Ot.pending,(e,s)=>{const{trackId:i,startAt:n,retry:r,context:o,from:a}=s.meta.arg;e.startingFrom=n??0,e.currentStart=s.meta.requestId,i!==e.currentTrackId&&(e.duration=void 0),e.currentTrackId=i,e.currentStationRef=void 0,e.currentVideoRef=void 0,Co(e,o),ko(e,a,s.meta.requestId),e.status="loading",e.position=n??0,e.error=void 0,e.retried=r??!1,e.stationReconnects=0}).addCase(Ot.rejected,(e,s)=>{s.meta.arg.trackId!==e.currentTrackId||s.meta.requestId!==e.currentStart||(e.status="error",e.error=s.payload??"unexpected")}).addCase(It.pending,(e,s)=>{const{ref:i,retry:n,context:r,from:o}=s.meta.arg;e.startingFrom=0,e.currentStart=s.meta.requestId,e.currentStationRef=i,e.currentTrackId=void 0,e.currentVideoRef=void 0,Co(e,r),ko(e,o,s.meta.requestId),e.status="loading",e.position=0,e.duration=void 0,e.error=void 0,e.retried=!1,n||(e.stationReconnects=0)}).addCase(It.rejected,(e,s)=>{s.meta.arg.ref===e.currentStationRef&&(e.status="error",e.error=s.payload??"unexpected")}).addCase(Mr.pending,e=>{e.status="idle",e.startingFrom!==void 0&&(e.position=e.startingFrom),e.startingFrom=void 0,e.currentStart=void 0}).addCase(xe.pending,(e,s)=>{const{ref:i,startAt:n,context:r,from:o}=s.meta.arg;e.startingFrom=n??0,e.currentStart=s.meta.requestId,e.currentVideoRef=i,e.currentTrackId=void 0,e.currentStationRef=void 0,Co(e,r),ko(e,o,s.meta.requestId),e.status="loading",e.position=n??0,e.duration=void 0,e.error=void 0,e.retried=!1,e.stationReconnects=0}).addCase(xe.rejected,(e,s)=>{s.meta.arg.ref===e.currentVideoRef&&(e.status="error",e.error=s.payload??"unexpected")}).addCase(kl,(e,s)=>Oi(s.payload)===e.currentVideoRef?fa(e):void 0).addCase(Cl,(e,s)=>Mi(s.payload)===e.currentStationRef?fa(e):void 0).addCase(lt.fulfilled,So).addCase(lt.rejected,So).addCase(qt,So)}}),{playbackStatusChanged:De,positionChanged:bn,durationChanged:ma,volumeChanged:Lo,playbackFailed:Rp,stationReconnecting:va,itemDurationChanged:Fy,videoFailed:Dy,playerRestored:By,shuffleStarted:Mp,shuffleTurnedOff:Op,shuffleRestored:Ny}=Pp.actions,Vy=Pp.reducer;function Ns(t){return t.player}function Ir(t){return t.player.shuffle}function jy(t){return t.player.playedFrom}function Uy(t){return t.player.context}function Sl(t){return t.player.currentTrackId}function Vs(t){return t.player.status}function js(t){const e=t.player.currentTrackId;return e===void 0?void 0:t.library.tracks.entities[e]}function Hy(t){const{currentTrackId:e}=t.player;if(e===void 0||t.library.tracks.entities[e])return!1;const s=Kt(t),{status:i}=t.library.scan;return s!=="disconnected"&&s!=="error"&&(i==="idle"||i==="scanning")}function Ip(t){return t.player.currentStationRef}function zp(t){const e=t.player.currentStationRef;return e===void 0?void 0:es(t,e)}function Yy(t){return t.player.currentVideoRef}function Fp(t){const e=t.player.currentVideoRef;return e===void 0?void 0:pi(t,e)}function Dp(t){const{currentTrackId:e,currentStationRef:s,currentVideoRef:i}=t.player;return e!==void 0||s!==void 0||i!==void 0}const qy=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"}),jn=lg({sortComparer:(t,e)=>qy.compare(t.path,e.path)}),en={tracks:jn.getInitialState(),scan:{status:"idle",listed:0},tags:{}},ne=U("library/scan",async(t,{dispatch:e,rejectWithValue:s})=>{const i=[];try{await Te("dropbox").listAudioFiles(n=>{const r=n.map(Aw);for(const o of r)i.push(o.id);e(Np(r))})}catch(n){const r=Ds(`Listing the ${Ve} folder`,n);return r==="auth-revoked"&&e(qt(r)),s(r)}return i},{condition:(t,{getState:e})=>e().library.scan.status!=="scanning"}),mi=U("library/ensureListed",async(t,{dispatch:e})=>{await e(ne())},{condition:(t,{getState:e})=>e().library.scan.status==="idle"}),Bp=dt({name:"library",initialState:en,reducers:{tracksListed(t,e){const s=e.payload.filter(i=>t.tracks.entities[i.id]?.rev!==i.rev);jn.setMany(t.tracks,s),t.scan.listed+=e.payload.length},tagsRead(t,e){let s=0,i;for(const{id:n,rev:r,outcome:o}of e.payload){const a=t.tracks.entities[n];a?.rev===r&&(Tw(a,o),s++,o.status==="failed"&&(i=o.reason??"unexpected"))}s>0&&(t.tags.error=i)},tagRetryRequested(t){for(const e of Object.values(t.tracks.entities))e.tagStatus==="failed"&&(e.tagStatus="pending");t.tags.error=void 0}},extraReducers:t=>{t.addCase(ne.pending,e=>{e.scan={status:"scanning",listed:0}}).addCase(ne.fulfilled,(e,s)=>{const i=new Set(s.payload);jn.removeMany(e.tracks,e.tracks.ids.filter(n=>!i.has(n))),e.scan.status="done"}).addCase(ne.rejected,(e,s)=>{e.scan.status="error",e.scan.error=s.payload??"unexpected"}).addCase(ma,(e,s)=>{const i=e.tracks.entities[s.payload.trackId];i&&(i.durationSec=s.payload.seconds)}).addCase(lt.fulfilled,()=>en).addCase(lt.rejected,()=>en).addCase(qt,()=>en)}}),{tracksListed:Np,tagsRead:Vp,tagRetryRequested:ga}=Bp.actions,Ky=Bp.reducer,jp=jn.getSelectors(t=>t.library.tracks),ks=jp.selectAll,Up=jp.selectTotal;function zr(t){return t.library.scan}function Wy(t){return t.library.tags.error}const Hp=N([ks],t=>{let e=0,s=0;for(const i of t)i.tagStatus==="pending"?e++:i.tagStatus==="failed"&&s++;return{total:t.length,pending:e,failed:s}}),Us=N([ks],t=>_w(t)),Xy={online:!0},Yp=dt({name:"network",initialState:Xy,reducers:{wentOnline:()=>({online:!0}),wentOffline:()=>({online:!1})}}),{wentOnline:wa,wentOffline:pd}=Yp.actions,Gy=Yp.reducer;function Zy(t){return t.network.online}const re="favorites";function zi(){return{id:re,name:"Favorites",createdAt:0,entries:[]}}function mt(t){return t.id===re}function Ss(t,e){return t.entries.some(s=>s.ref===e)}function Fi(t){return!si(t)}function Jy(t,e){return!Fi(e.ref)||Ss(t,e.ref)?!1:(mt(t)?t.entries.unshift(e):t.entries.push(e),!0)}function Qy(t,e){const s=t.entries.findIndex(i=>i.ref===e);return s===-1?!1:(t.entries.splice(s,1),!0)}function t3(t){const e={tracks:0,videos:0};for(const s of t.entries)s.snapshot.kind==="video"?e.videos++:e.tracks++;return e}function Ll(t){const{tracks:e,videos:s}=t3(t),i=[];return e>0&&i.push(`${e.toLocaleString()} ${e===1?"track":"tracks"}`),s>0&&i.push(`${s.toLocaleString()} ${s===1?"video":"videos"}`),i.length>0?i.join(" · "):"Empty"}const e3={playlists:[zi()]},we=80;function s3(t){const e=t.trim();if(e.length<=we)return e;const s=e.lastIndexOf(" ",we);return(s>0?e.slice(0,s):e.slice(0,we)).trimEnd()}const qp=dt({name:"playlists",initialState:e3,reducers:{playlistsRestored(t,e){const s=e.payload.find(i=>i.id===re)??zi();t.playlists=[s,...e.payload.filter(i=>i!==s)]},playlistsSynced(t,e){t.playlists=e.payload},playlistCreated(t,e){t.playlists.some(s=>s.id===e.payload.id)||t.playlists.push(e.payload)},playlistRenamed(t,e){const s=t.playlists.find(n=>n.id===e.payload.id),i=e.payload.name.trim().slice(0,we);s&&!mt(s)&&i&&(s.name=i)},playlistDeleted(t,e){t.playlists=t.playlists.filter(s=>s.id!==e.payload||mt(s))},entryAdded(t,e){const s=t.playlists.find(i=>i.id===e.payload.playlistId);s&&Jy(s,e.payload.entry)},entryRemoved(t,e){const s=t.playlists.find(i=>i.id===e.payload.playlistId);s&&Qy(s,e.payload.ref)},snapshotsRefreshed(t,e){const s=new Map(e.payload.map(({ref:i,snapshot:n})=>[i,n]));for(const i of t.playlists)for(const n of i.entries){const r=s.get(n.ref);r&&!l3(n.snapshot,r)&&(n.snapshot=r)}}}}),{playlistsRestored:Kp,playlistsSynced:Wp,playlistCreated:i3,playlistRenamed:n3,playlistDeleted:r3,entryAdded:o3,entryRemoved:Xp,snapshotsRefreshed:Gp}=qp.actions,a3=qp.reducer;function l3(t,e){return t.kind===e.kind&&t.title===e.title&&t.subtitle===e.subtitle}function Zp({playlistId:t,ref:e}){return(s,i)=>{const n=zt(i(),t);if(!n)return;if(Ss(n,e)){s(Xp({playlistId:t,ref:e}));return}const r=Fi(e)?$l(rt(i(),e)):void 0;r&&s(o3({playlistId:t,entry:{ref:e,addedAt:Date.now(),snapshot:r}}))}}function Al({name:t,refs:e=[]}){return(s,i)=>{const n=t.trim().slice(0,we);if(!n)return;const r=[],o=Date.now();for(const l of new Set(e)){const d=Fi(l)?$l(rt(i(),l)):void 0;d&&r.push({ref:l,addedAt:o,snapshot:d})}const a=Fs();return s(i3({id:a,name:n,createdAt:Date.now(),entries:r})),a}}function Pe(t){return t.playlists.playlists}function zt(t,e){return e===void 0?void 0:t.playlists.playlists.find(s=>s.id===e)}function Jp(t){return zt(t,re)??t.playlists.playlists[0]}function c3(t){const e=new Set,s=[];for(const i of t.playlists.playlists)for(const{ref:n}of i.entries){if(e.has(n))continue;e.add(n);const r=$l(rt(t,n));r&&s.push({ref:n,snapshot:r})}return s}const vi=1e3;function d3(t,e){const s=t.at(-1),i=s?Math.max(e.playedAt,s.playedAt+1):e.playedAt;return[...t,{ref:e.ref,playedAt:i}].slice(-vi)}async function u3(t){return(await t.getAll("plays")).flatMap(s=>Qp(s)??[]).slice(-vi)}function Qp(t){if(typeof t!="object"||t===null)return;const{ref:e,playedAt:s}=t;if(!(typeof e!="string"||q(e)===void 0||typeof s!="number"||!Number.isFinite(s)))return{ref:e,playedAt:s}}function h3(t,e,s){return Sr(t,"plays",e,s,i=>i.playedAt)}const p3={plays:[]},tf=dt({name:"recent",initialState:p3,reducers:{playsRestored(t,e){t.plays=e.payload},playsSynced(t,e){t.plays=e.payload},listeningStarted(t,e){t.current={...e.payload,counted:!1}},playCounted(t){const{current:e}=t;!e||e.counted||(t.plays=d3(t.plays,{ref:e.ref,playedAt:e.startedAt}),e.startedAt=t.plays[t.plays.length-1].playedAt,e.counted=!0)},recentCleared(t){t.plays=[]}},extraReducers:t=>{const e=s=>{const i=s.current&&q(s.current.ref)?.kind;s.current&&i!=="station"&&i!=="video"&&(s.current=void 0)};t.addCase(lt.fulfilled,e).addCase(lt.rejected,e).addCase(qt,e)}}),{playsRestored:ef,playsSynced:sf,listeningStarted:f3,playCounted:m3,recentCleared:nf}=tf.actions,v3=tf.reducer;function fd(t){return`${t.playedAt}:${t.ref}`}const Tl=N([t=>t.recent.plays,t=>t.recent.current,mp],(t,e,s)=>{const i=e&&!e.counted?e:void 0,n=new Map;for(const a of t)si(a.ref)&&n.set(a.ref,a.playedAt);i&&si(i.ref)&&n.set(i.ref,i.startedAt);const r=[];for(const a of t){if(si(a.ref)&&n.get(a.ref)!==a.playedAt)continue;const l=s(a.ref);if(!l)continue;const d=e?.counted===!0&&e.startedAt===a.playedAt&&e.ref===a.ref;r.push({key:fd(a),ref:a.ref,playedAt:a.playedAt,current:d,...l})}const o=i&&s(i.ref);return i&&o&&r.push({key:fd({ref:i.ref,playedAt:i.startedAt}),ref:i.ref,playedAt:i.startedAt,current:!0,...o}),r});function rf(t){return t.recent.plays.length>0&&t.connection.status==="connected"&&t.library.scan.status!=="done"}function of(t){return t.recent.plays.length}const ss=[],le=N([js,Fp,zp],(t,e,s)=>t?{kind:"track",track:t}:e?{kind:"video",video:e}:s&&{kind:"station",station:s});function af(t){switch(t.kind){case"track":return ct(t.track.id);case"video":return t.video.ref;case"station":return t.station.ref}}const g3=N([js],t=>t&&Ee(t)),w3=N([js],t=>t&&cp(t)),y3=N([Us,t=>js(t)?.folderKey],(t,e)=>e===void 0?ss:t.nodes.get(e)?.tracks??ss),b3=N([ks,g3,w3],(t,e,s)=>e===void 0?ss:vy(t,e,s??"")),_3=N([Pr,le],(t,e)=>e?.kind==="video"?Er(t,e.video.artist):void 0),x3=N([Wt,le],(t,e)=>e?.kind==="video"?t.filter(s=>s.channel===e.video.channel&&s.ref!==e.video.ref):ss),$3=N([Pe,le],(t,e)=>{if(!e)return ss;const s=af(e);return t.filter(i=>!mt(i)&&Ss(i,s))}),C3=N([Pe,Uy],(t,e)=>{if(e?.kind!=="playlist")return;const s=t.find(i=>i.id===e.playlistId);return s&&!mt(s)?s:void 0});function lf(t,e){switch(t.by){case"artist":return(e.kind==="track"?Ee(e.track):void 0)===t.key;case"channel":return e.kind==="video"&&e.video.channel===t.key;case"country":return e.kind==="station"&&e.station.country===t.key}}function k3(t){const e=Ee({artist:t});return e===void 0||t===void 0?void 0:{by:"artist",key:e,label:t}}function cf(t){switch(t.kind){case"track":return k3(t.track.artist);case"video":return{by:"channel",key:t.video.channel,label:t.video.channel};case"station":return}}const df=N([le],t=>{if(t?.kind!=="station")return t&&cf(t);const{country:e}=t.station;return e===void 0?void 0:{by:"country",key:e,label:Ii(e)}}),uf=N([le],t=>t&&cf(t)),S3=N([Tl,df],(t,e)=>e===void 0?ss:t.filter(s=>lf(e,s)));function hf(t){return Jp(t).entries}const L3=N([hf,uf,mp],(t,e,s)=>e===void 0?ss:t.filter(i=>{const n=s(i.ref);return n!==void 0&&lf(e,n)})),A3={corner:"bottom",closed:!1},pf=U("playerBox/close",async(t,{getState:e,dispatch:s})=>{const{status:i}=e().player;(i==="playing"||i==="loading")&&await s(Lp())}),ff=dt({name:"playerBox",initialState:A3,reducers:{boxCornerRestored(t,e){t.corner=e.payload},boxMoved(t,e){t.corner=e.payload}},extraReducers:t=>{t.addCase(pf.pending,e=>{e.closed=!0}).addCase(De,(e,s)=>{s.payload==="playing"&&(e.closed=!1)}).addMatcher(bt(Ot.pending,It.pending,xe.pending,Or.pending,Ap.pending),e=>{e.closed=!1})}}),{boxCornerRestored:mf,boxMoved:El}=ff.actions,T3=ff.reducer;function E3(t){return t.playerBox.corner}function P3(t){return!t.playerBox.closed&&le(t)!==void 0}const vf=dt({name:"saved",initialState:{restored:!1},reducers:{savedDataRestored(t){t.restored=!0}}}),{savedDataRestored:R3}=vf.actions,M3=vf.reducer,O3=t=>t.saved.restored,md={open:!1,query:""},gf=dt({name:"search",initialState:md,reducers:{searchOpened(t){t.open=!0},searchQueryChanged(t,e){t.query=e.payload},searchClosed(){return md}}}),{searchOpened:I3,searchQueryChanged:z3,searchClosed:wf}=gf.actions,F3=gf.reducer;function yf(t){return t.search.open}function D3(t){return t.search.query}const vd={status:"off"},bf=dt({name:"sync",initialState:vd,reducers:{syncStarted:()=>({status:"syncing"}),syncStopped:()=>vd,syncSucceeded:(t,e)=>{t.status!=="off"&&(t.status="synced",t.lastSyncedAt=e.payload)},syncFailed:t=>{t.status!=="off"&&(t.status="failed")}}}),{syncStarted:B3,syncStopped:N3,syncSucceeded:V3,syncFailed:j3}=bf.actions,U3=bf.reducer,_f=jt("sync/requested");function H3(t){return t.sync}function gd(t){return t.kind!=="radio"}function Y3(t,e){if(t===void 0||e===void 0)return t===e;switch(t.kind){case"library":return e.kind==="library"&&t.folder.length===e.folder.length&&t.folder.every((s,i)=>s===e.folder[i]);case"youtube":return e.kind==="youtube"&&t.artist===e.artist;case"playlist":return e.kind==="playlist"&&t.playlistId===e.playlistId;case"radio":return e.kind==="radio"}}const xf=dt({name:"ui",initialState:{},reducers:{sheetOpened(t,e){t.sheet=e.payload},sheetClosed(t){t.sheet=void 0},pageTitleShown(t,e){const{owner:s,text:i,back:n,menu:r}=e.payload,o=t.pageTitle;o?.owner===s&&o.text===i&&o.back?.label===n?.label&&o.back?.path===n?.path&&Y3(o.menu,r)||(t.pageTitle=e.payload)},pageTitleGone(t,e){t.pageTitle?.owner===e.payload&&(t.pageTitle=void 0)}}}),{sheetOpened:yt,sheetClosed:J,pageTitleShown:q3,pageTitleGone:K3}=xf.actions,W3=xf.reducer;function wd(t){return t.ui.sheet}function X3(t){return t.ui.pageTitle}const m=zv({reducer:{appUpdate:bw,connection:dw,library:Ky,network:Gy,player:Vy,playerBox:T3,playlists:a3,radio:Ty,recent:v3,saved:M3,search:F3,sync:U3,ui:W3,videos:Oy},middleware:t=>t().prepend(nt.middleware)}),G3=1800*1e3;function Z3(){const t=()=>{document.visibilityState==="visible"&&m.dispatch(ys())};m.dispatch(ys()),document.addEventListener("visibilitychange",t),addEventListener("focus",t),setInterval(t,G3)}const ya=128,J3=new TextDecoder("windows-1252");function sn(t,e,s){const i=t.subarray(e,e+s),n=i.indexOf(0);return J3.decode(n===-1?i:i.subarray(0,n)).replace(/\s+/g," ").trim()||void 0}function Q3(t){if(t.length!==ya||t[0]!==84||t[1]!==65||t[2]!==71)return;const e=sn(t,3,30),s=sn(t,33,30),i=sn(t,63,30);if(!e&&!s&&!i)return;const n=Number(sn(t,93,4)),r=t[125]===0&&t[126]!==0?t[126]:void 0;return{title:e,artist:s,album:i,year:Number.isInteger(n)&&n>0?n:void 0,trackNo:r}}const t4=4,$f=4,e4={1:[0,32,64,96,128,160,192,224,256,288,320,352,384,416,448],2:[0,32,48,56,64,80,96,112,128,160,192,224,256,320,384],3:[0,32,40,48,56,64,80,96,112,128,160,192,224,256,320]},yd=[0,8,16,24,32,40,48,56,64,80,96,112,128,144,160],s4={1:[0,32,48,56,64,80,96,112,128,144,160,176,192,224,256],2:yd,3:yd},i4={1:[44100,48e3,32e3],2:[22050,24e3,16e3],2.5:[11025,12e3,8e3]};function n4(t,e){for(let s=Math.max(0,e);s+$f<=t.length;s++)if(r4(t,s))return s}function r4(t,e){const s=bd(t,e);if(!s)return!1;let i=e+s.frameBytes;for(let n=1;n<t4;n++){const r=bd(t,i);if(!r||r.version!==s.version||r.layer!==s.layer||r.sampleRate!==s.sampleRate)return!1;i+=r.frameBytes}return!0}function bd(t,e){if(e+$f>t.length||t[e]!==255||(t[e+1]&224)!==224)return;const s=t[e+1]>>3&3,i=t[e+1]>>1&3,n=t[e+2]>>4,r=t[e+2]>>2&3,o=t[e+2]>>1&1;if(s===1||i===0||n===0||n===15||r===3)return;const a=s===3?1:s===2?2:2.5,l=4-i,d=(a===1?e4:s4)[l][n]*1e3,h=i4[a][r];return{version:a,layer:l,sampleRate:h,frameBytes:o4(a,l,d,h,o)}}function o4(t,e,s,i,n){return e===1?(Math.floor(12*s/i)+n)*4:Math.floor((e===3&&t!==1?72:144)*s/i)+n}const a4=64*1024,l4=4*1024,c4=2*1024*1024,_d=10,d4=10,u4=16;function Cf(t){if(t.length<_d||t[0]!==73||t[1]!==68||t[2]!==51||((t[6]|t[7]|t[8]|t[9])&128)!==0)return;const e=t[6]<<21|t[7]<<14|t[8]<<7|t[9],s=(t[5]&u4)===0?0:d4;return _d+e+s}async function h4(t,e){if(e<=0)return{status:"missing"};let s=await t(0,Math.min(a4,e));const i=Cf(s);if(i!==void 0){const r=Math.min(i+l4,e);if(r>c4)return{status:"missing"};s.length<r&&(s=Sf(s,await t(s.length,r)))}let n=await p4(s,i,e);if(!g4(n)&&e>=ya){const r=Q3(await t(e-ya,e));r&&(n={...n,...kf(r)})}return n&&Object.keys(n).length>0?{status:"read",tags:n}:{status:"missing"}}async function p4(t,e,s){const i=e??0,n=e===void 0?0:f4(t,e),r=n-i,o=r>0?Sf(t.subarray(0,i),t.subarray(n)):t,a=await xd(o,s-r);if(a)return $d(a,m4(a.format,t.length-n,s-n));if(e===void 0)return;const l=await xd(t.subarray(0,e),e);return l?$d(l,0):void 0}function f4(t,e){return Cf(t.subarray(e))!==void 0?e:n4(t,e)??e}async function xd(t,e){try{const{parseBuffer:s}=await Qh(async()=>{const{parseBuffer:i}=await import("./core-Z8EA1TMH.js").then(n=>n.ax);return{parseBuffer:i}},[]);return await s(t,{mimeType:"audio/mpeg",size:e},{skipCovers:!0,skipPostHeaders:!0})}catch{return}}function $d(t,e){const{common:s}=t,i=Math.floor(e);return kf({title:Js(s.title),artist:Js(s.artist)??Js(s.albumartist),album:Js(s.album),genre:Js(s.genre?.[0]),trackNo:v4(s.track.no),year:Cd(s.year)??Cd(Number(s.date?.slice(0,4))),durationSec:i>0?i:void 0})}function m4(t,e,s){const{duration:i,bitrate:n,codecProfile:r}=t;if(i===void 0||!Number.isFinite(i))return 0;if(r?.startsWith("V")||!n||n<=0)return i;const o=Math.max(0,e)*8/n;return Math.abs(i-o)<=Math.max(1,o*.05)?Math.max(0,s)*8/n:i}function Js(t){return t?.replace(/[\u0000-\u001f]+/g," ").replace(/\s+/g," ").trim()||void 0}function v4(t){return t!=null&&Number.isInteger(t)&&t>0?t:void 0}function Cd(t){return t!==void 0&&Number.isInteger(t)&&t>=1e3&&t<=2999?t:void 0}function g4(t){return t!==void 0&&(t.title!==void 0||t.artist!==void 0||t.album!==void 0)}function kf(t){return Object.fromEntries(Object.entries(t).filter(([,e])=>e!==void 0))}function Sf(t,e){const s=new Uint8Array(t.length+e.length);return s.set(t),s.set(e,t.length),s}const kd=3,_n="tags",w4=1;function bs(t,e){return`${t}:${e}`}function Lf(t){return`musicon-tags:${t}`}async function y4(t){const e=await Hh(Lf(t),w4,{upgrade(s){s.createObjectStore(_n)}});return new _4(e)}function b4(t){return Ug(Lf(t))}const Sd={get:async()=>new Map,put:async()=>{},retain:async()=>{},close:()=>{}};class _4{constructor(e){this._db=e}async get(e){const s=new Map;if(e.length===0)return s;const i=this._db.transaction(_n),n=await Promise.all(e.map(r=>i.store.get(r)));return await i.done,e.forEach((r,o)=>{const a=n[o];a?.parser===kd&&s.set(r,a.outcome)}),s}async put(e){if(e.length===0)return;const s=this._db.transaction(_n,"readwrite");for(const[i,n]of e){const r={parser:kd,outcome:n};s.store.put(r,i)}await s.done}async retain(e){const s=this._db.transaction(_n,"readwrite");for(let i=await s.store.openKeyCursor();i;i=await i.continue())e.has(String(i.key))||s.store.delete(i.key);await s.done}close(){this._db.close()}}class x4{constructor(e){this._waiting=[],this._known=new Set,this._running=0,this._results=[],this._generation=0,this._options=e}get size(){return this._waiting.length+this._running}enqueue(e){for(const s of e){const i=bs(s.id,s.rev);this._known.has(i)||(this._known.add(i),this._waiting.push(s))}this._pump()}prioritize(e){const s=this._waiting.findIndex(i=>i.id===e);s>0&&this._waiting.unshift(...this._waiting.splice(s,1))}reset(){this._generation++,this._waiting.length=0,this._known.clear(),this._results=[],this._running=0,clearTimeout(this._timer),this._timer=void 0}_pump(){for(;this._running<this._options.concurrency;){const e=this._waiting.shift();if(!e)return;this._running++,this._run(e,this._generation)}}async _run(e,s){let i;try{i=await this._options.read(e)}catch(n){i={status:"failed",reason:ve(n)?n.code:"unexpected"}}s===this._generation&&(this._running--,this._known.delete(bs(e.id,e.rev)),this._results.push({id:e.id,rev:e.rev,outcome:i}),this._pump(),this._scheduleFlush())}_scheduleFlush(){if(this._running===0&&this._waiting.length===0){this._flush();return}this._timer??=setTimeout(()=>this._flush(),this._options.flushMs)}_flush(){if(clearTimeout(this._timer),this._timer=void 0,this._results.length===0)return;const e=this._results;this._results=[];try{this._options.deliver(e)}catch(s){Z.error("Handing over tag results failed.",{message:s instanceof Error?s.message:String(s)})}}}const $4=4,C4=250;class k4{constructor(e){this._generation=0,this._deps=e,this._queue=new x4({concurrency:$4,flushMs:C4,read:e.read,deliver:s=>{e.deliver(s),this._remember(s)}})}setAccount(e){e!==this._accountId&&(this._drop(),this._accountId=e)}async handleListed(e){if(e.length===0)return;const s=this._generation,n=await(await this._openCache()).get(e.map(a=>bs(a.id,a.rev))).catch(()=>new Map);if(s!==this._generation)return;const r=[],o=[];for(const a of e){const l=n.get(bs(a.id,a.rev));l?r.push({id:a.id,rev:a.rev,outcome:l}):o.push(a)}r.length>0&&this._deps.deliver(r),this._queue.enqueue(o)}prioritize(e){this._queue.prioritize(e)}async prune(e){try{await(await this._openCache()).retain(e)}catch(s){Z.warn("Pruning the tag cache failed.",{message:nn(s)})}}stop(){this._drop()}async forget(){const e=this._accountId;if(this._drop(),this._accountId=void 0,!!e)try{await this._deps.deleteCache(e)}catch(s){Z.warn("Deleting the tag cache failed.",{message:nn(s)})}}_drop(){this._generation++,this._queue.reset();const e=this._cache;this._cache=void 0,e?.then(s=>s.close())}_openCache(){const e=this._accountId;return e?(this._cache??=this._deps.openCache(e).catch(s=>(Z.warn("Tags can't be kept between visits: the browser's storage isn't available.",{message:nn(s)}),Sd)),this._cache):Promise.resolve(Sd)}async _remember(e){const s=[];for(const{id:i,rev:n,outcome:r}of e)r.status!=="failed"&&s.push([bs(i,n),r]);try{await(await this._openCache()).put(s)}catch(i){Z.warn("Saving tags to the cache failed.",{message:nn(i)})}}}function nn(t){return t instanceof Error?t.message:String(t)}const Ld=new Set;function S4(t,e){Ld.has(t)||(Ld.add(t),Z.warn("Reading a file's tags failed; the files that fail the same way are not logged again.",{code:t,message:e instanceof Error?e.message:String(e)}))}async function L4(t){try{return await h4((e,s)=>Te("dropbox").readRange(t.id,e,s),t.size)}catch(e){const s=ve(e)?e.code:"unexpected";return S4(s,e),s==="auth-revoked"&&m.getState().connection.status==="connected"&&m.dispatch(qt(s)),{status:"failed",reason:s}}}function Ad(t){return t.filter(e=>e.tagStatus==="pending").map(e=>({id:e.id,rev:e.rev,size:e.size}))}function A4(){const t=nt.startListening.withTypes(),e=new k4({openCache:y4,deleteCache:b4,read:L4,deliver:s=>m.dispatch(Vp(s))});e.setAccount(m.getState().connection.account?.accountId),t({actionCreator:qe.fulfilled,effect:s=>e.setAccount(s.payload?.accountId)}),t({actionCreator:Ke.fulfilled,effect:s=>e.setAccount(s.payload.accountId)}),t({actionCreator:Np,effect:(s,i)=>{const{entities:n}=i.getState().library.tracks,r=s.payload.flatMap(o=>n[o.id]??[]);e.handleListed(Ad(r))}}),t({actionCreator:ne.fulfilled,effect:(s,i)=>{const n=i.getState();e.prune(new Set(ks(n).map(r=>bs(r.id,r.rev)))),Hp(n).failed>0&&i.dispatch(ga())}}),t({actionCreator:ga,effect:(s,i)=>void e.handleListed(Ad(ks(i.getState())))}),t({actionCreator:Ot.pending,effect:s=>e.prioritize(s.meta.arg.trackId)}),t({actionCreator:lt.pending,effect:()=>void e.forget()}),t({actionCreator:qt,effect:()=>e.stop()})}function T4(){navigator.onLine||m.dispatch(pd()),window.addEventListener("online",()=>m.dispatch(wa())),window.addEventListener("offline",()=>m.dispatch(pd())),nt.startListening.withTypes()({actionCreator:wa,effect:(t,e)=>{const{connection:s}=e.getState();s.status==="error"&&s.lost&&s.error==="network"&&m.dispatch(qe())}})}const E4=3,P4=N([Us,js],(t,e)=>{if(!e)return{};const s=t.nodes.get(e.folderKey)?.tracks??[],i=s.findIndex(n=>n.id===e.id);return i===-1?{}:{previous:s[i-1],next:s[i+1]}});function R4(t){const{currentTrackId:e,currentStationRef:s,currentVideoRef:i}=t.player;return e===void 0?s??i:ct(e)}function M4(t){const{context:e,shuffle:s}=t.player;switch(e?.kind){case void 0:return;case"list":return e.refs;case"shuffle":return s?.refs;case"playlist":return zt(t,e.playlistId)?.entries.map(i=>i.ref)}}function Td(t,e,s,i){for(let n=s;n>=0&&n<e.length;n+=i)if(rt(t,e[n]).available)return e[n]}function Af(t){const e=R4(t);if(e===void 0)return{};const s=M4(t),i=s?.indexOf(e)??-1;if(s&&i!==-1)return{previous:Td(t,s,i-1,-1),next:Td(t,s,i+1,1)};const{previous:n,next:r}=P4(t);return{previous:n&&ct(n.id),next:r&&ct(r.id)}}let rn={};function Hs(t){const e=Af(t);return(e.previous!==rn.previous||e.next!==rn.next)&&(rn=e),rn}async function Ed(t){const{next:e}=Hs(t),s=e===void 0?void 0:q(e),i=s?.kind==="track"?t.library.tracks.entities[s.id]:void 0;if(i)try{await Ar().resolvePlaybackUrl(i)}catch(n){Z.warn("The next track’s link could not be fetched ahead",{reason:n instanceof Error?n.name:String(n)})}}function O4(t,e){return t.player.status==="playing"&&Pd(t)!==Pd(e)}function Pd(t){const{next:e}=Af(t),s=e===void 0?void 0:q(e),i=s?.kind==="track"?t.library.tracks.entities[s.id]?.rev:void 0;return i===void 0?e:`${e}@${i}`}const gi=U("player/next",async(t,{getState:e,dispatch:s})=>{const{next:i}=Hs(e());i&&await s(fi({ref:i}))}),Fr=U("player/previous",async(t,{getState:e,dispatch:s})=>{const i=e(),{previous:n}=Hs(i);if(i.player.currentStationRef){n&&await s(fi({ref:n}));return}const{position:r,status:o,currentVideoRef:a}=i.player;if(n&&r<=E4){await s(fi({ref:n}));return}if(a){const d=_t();d.seek(0),o==="ended"&&d.play();return}const l=et();l.seek(0),o==="ended"&&await l.play()}),I4="input, textarea, select, button, a, [role=button], [contenteditable], wa-input, wa-slider, wa-button";function z4(t){document.addEventListener("keydown",e=>{if(e.key!==" "||e.repeat||!t.hasTrack())return;const s=e.composedPath()[0];s instanceof Element&&s.closest(I4)||(e.preventDefault(),t.toggle())})}const F4={unavailable:"video-unavailable","embedding-blocked":"video-embedding-blocked","playback-failed":"playback-failed"};function D4(t){const e=nt.startListening.withTypes(),s=()=>m.getState().player.currentVideoRef===void 0;ny({statusChanged:n=>{s()&&m.dispatch(De(n))},positionChanged:n=>{s()&&m.dispatch(bn(n))},durationChanged:n=>{const{currentTrackId:r}=m.getState().player;r&&m.dispatch(ma({trackId:r,seconds:n}))},volumeChanged:(n,r)=>m.dispatch(Lo({volume:n,muted:r})),failed:()=>{s()&&m.dispatch($o())}},t,{statusChanged:n=>m.dispatch(De(n)),positionChanged:n=>m.dispatch(bn(n)),durationChanged:n=>m.dispatch(Fy(n)),failed:n=>m.dispatch(Dy(F4[n]))}),m.dispatch(Lo(t)),_t().setVolume(t.volume,t.muted),e({actionCreator:Lo,effect:n=>_t().setVolume(n.payload.volume,n.payload.muted)}),e({actionCreator:kl,effect:(n,r)=>{r.getOriginalState().player.currentVideoRef===Oi(n.payload)&&_t().stop()}}),e({matcher:bt(Ot.pending,It.pending),effect:()=>_t().stop()});const i={play:()=>void m.dispatch(Ap()),pause:()=>void m.dispatch(Lp()),seekTo:n=>void m.dispatch(pa(n)),previous:()=>void m.dispatch(Fr()),next:()=>void m.dispatch(gi())};ld(i),e({matcher:bt(De,ma,pa.fulfilled,Mr.fulfilled),effect:()=>Rw(m.getState().player)}),z4({hasTrack:()=>Dp(m.getState()),toggle:()=>void m.dispatch(Or())}),e({actionCreator:De,effect:(n,r)=>{n.payload==="playing"&&(ld(i),Ed(r.getState()))}}),e({predicate:(n,r,o)=>!bn.match(n)&&O4(r,o),effect:(n,r)=>void Ed(r.getState())}),e({actionCreator:De,effect:(n,r)=>{n.payload==="ended"&&(r.getState().player.currentStationRef?m.dispatch($o()):m.dispatch(gi()))}}),e({matcher:bt(It.pending,De,va),effect:async(n,r)=>{if(r.cancelActiveListeners(),va.match(n))return;const o=l=>l.player.currentStationRef!==void 0&&l.player.status==="loading";if(!o(r.getState()))return;await r.condition((l,d)=>!o(d),oy)||m.dispatch($o())}}),e({matcher:bt(lt.fulfilled,lt.rejected,qt),effect:(n,r)=>{const{currentStationRef:o,currentVideoRef:a}=r.getState().player;!o&&!a&&et().stop(),Ar().clear()}})}async function B4(t){return await t.get("settings","box-corner")==="top"?"top":"bottom"}async function Tf(t,e){await t.put("settings",e,"box-corner")}function N4(t){const e=nt.startListening.withTypes();m.dispatch(mf(t)),e({actionCreator:El,effect:s=>void Ct("The player box’s corner",i=>Tf(i,s.payload))})}const V4=5;function j4(t){const{currentTrackId:e,currentStationRef:s,currentVideoRef:i,context:n,status:r,position:o,duration:a}=t,l=e===void 0?s??i:ct(e);if(l===void 0)return;const d=s!==void 0;return{ref:l,...n?{context:n}:{},position:d||r==="ended"?0:o,...!d&&a!==void 0?{duration:a}:{}}}function U4(t,e){return t===void 0||e===void 0?t!==e:t.ref!==e.ref||t.context!==e.context||t.duration!==e.duration||Math.abs(t.position-e.position)>=V4}async function H4(t){const e=await t.get("settings","resume-point");return q4(e)?e:void 0}async function Y4(t,e){e===void 0?await t.delete("settings","resume-point"):await t.put("settings",e,"resume-point")}function q4(t){if(typeof t!="object"||t===null)return!1;const{ref:e,context:s,position:i,duration:n}=t;return typeof e=="string"&&q(e)!==void 0&&typeof i=="number"&&Number.isFinite(i)&&i>=0&&(n===void 0||typeof n=="number"&&Number.isFinite(n)&&n>0)&&(s===void 0||Ef(s))}function Ef(t){if(typeof t!="object"||t===null)return!1;const e=t;return e.kind==="playlist"?typeof e.playlistId=="string":e.kind==="shuffle"?!0:e.kind==="list"&&Array.isArray(e.refs)&&e.refs.every(s=>typeof s=="string")}function K4(t){const e=nt.startListening.withTypes();let s=t&&Pf(m.getState(),t)?t:void 0;s&&m.dispatch(By(s));const i=r=>{Ct("Where playback stopped",o=>Y4(o,r)),s=r};e({predicate:(r,o,a)=>o.player!==a.player,effect:(r,o)=>{const{player:a}=o.getState(),l=Rd(o.getState());(a.status!==o.getOriginalState().player.status||U4(s,l))&&i(l)}});const n=()=>i(Rd(m.getState()));addEventListener("pagehide",n),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&n()})}function Pf(t,e){return!si(e.ref)||Py(t,e.ref)}function Rd(t){const e=j4(t.player);return e&&Pf(t,e)?e:void 0}function Rf(t){const e=q(t)?.kind;return e==="track"||e==="video"}function Mf(t,e,s=Math.random){const i=[...new Set(t)].filter(n=>n!==e&&Rf(n));for(let n=i.length-1;n>0;n--){const r=Math.floor(s()*(n+1));[i[n],i[r]]=[i[r],i[n]]}return e===void 0?i:[e,...i]}async function W4(t){const e=await t.get("settings","shuffle");return G4(e)?e:void 0}async function X4(t,e){e===void 0?await t.delete("settings","shuffle"):await t.put("settings",e,"shuffle")}function G4(t){if(typeof t!="object"||t===null)return!1;const{id:e,refs:s,from:i}=t;return typeof e=="string"&&Array.isArray(s)&&s.every(n=>typeof n=="string"&&Rf(n))&&(i===void 0||Ef(i)&&i.kind!=="shuffle")}function Z4(t){const{currentTrackId:e,currentVideoRef:s,context:i}=t.player,n=e===void 0?s:ct(e);if(n!==void 0)switch(i?.kind){case"shuffle":return;case"list":return{ref:n,refs:i.refs,from:i};case"playlist":return{ref:n,refs:zt(t,i.playlistId)?.entries.map(r=>r.ref)??[n],from:i};case void 0:{const r=e===void 0?void 0:t.library.tracks.entities[e],o=r&&Us(t).nodes.get(r.folderKey)?.tracks;return{ref:n,refs:o?o.map(a=>ct(a.id)):[n]}}}}function J4({ref:t,refs:e,from:s}){return{id:Fs(),refs:Mf(e,t),...s?{from:s}:{}}}const Q4=U("player/shufflePlay",async({refs:t,from:e},{getState:s,dispatch:i})=>{const n=Mf(t),r=n.find(o=>rt(s(),o).available);r!==void 0&&(i(Mp({id:Fs(),refs:n,...e?{from:e}:{}})),await i(fi({ref:r,context:{kind:"shuffle"}})))}),Of=U("player/turnShuffleOn",async(t,{getState:e,dispatch:s})=>{const i=Z4(e());i&&s(Mp(J4(i)))});function tb(t){const e=nt.startListening.withTypes();t&&m.dispatch(Ny(t)),e({predicate:(i,n,r)=>n.player.shuffle!==r.player.shuffle,effect:(i,n)=>{const{shuffle:r}=n.getState().player;Ct("The shuffle",o=>X4(o,r))}});const s=(i,n)=>{i===void 0||i?.kind==="shuffle"||!n.getState().player.shuffle||n.dispatch(Of())};e({actionCreator:Ot.pending,effect:(i,n)=>s(i.meta.arg.context,n)}),e({actionCreator:xe.pending,effect:(i,n)=>s(i.meta.arg.context,n)})}async function eb(t){return(await t.getAll("stations")).flatMap(s=>If(s)??[]).sort((s,i)=>(s.addedAt??0)-(i.addedAt??0)||s.id.localeCompare(i.id))}function sb(t,e,s){return Sr(t,"stations",e,s,i=>i.id)}const ue=t=>typeof t=="string"&&t!=="";function If(t){if(typeof t!="object"||t===null)return;const{id:e,name:s,streams:i,isHls:n,source:r,directoryId:o,country:a,tags:l,language:d,codec:h,bitrate:u,homepage:v,addedAt:p,favorite:g}=t;if(!(!ue(e)||typeof s!="string"||typeof n!="boolean")&&!(!Array.isArray(i)||i.length===0||!i.every(ue))&&!(r!=="directory"&&r!=="link")&&!(typeof p!="number"||!Number.isFinite(p)))return{id:e,name:s,streams:i,isHls:n,source:r,...ue(o)?{directoryId:o}:{},...ue(a)?{country:a}:{},tags:Array.isArray(l)?l.filter(ue):[],...ue(d)?{language:d}:{},...ue(h)?{codec:h}:{},...typeof u=="number"&&u>0?{bitrate:u}:{},...ue(v)?{homepage:v}:{},addedAt:p,...g===!0?{favorite:g}:{}}}function ib(t){const e=nt.startListening.withTypes();m.dispatch(gp(t)),e({predicate:(s,i,n)=>i.radio.stations!==n.radio.stations,effect:(s,i)=>{const n=i.getOriginalState().radio.stations,r=i.getState().radio.stations;Ct("Stations",o=>sb(o,n,r))}}),e({actionCreator:Cl,effect:(s,i)=>{i.getOriginalState().player.currentStationRef===Mi(s.payload)&&et().stop()}}),e({predicate:(s,i,n)=>i.player.status!==n.player.status&&i.player.currentStationRef!==void 0,effect:(s,i)=>{const n=i.getState(),{player:r,radio:o}=n,a=q(r.currentStationRef??"");a?.kind==="station"&&(r.status==="playing"?i.dispatch(Sy(a.id)):r.status==="error"&&!o.played.includes(a.id)&&!Rr(n,a.id)&&i.dispatch(yp(a.id)))}})}async function nb(t){const s=(await t.getAll("playlists")).flatMap(r=>zf(r)??[]),i=s.find(r=>r.id===re)??zi(),n=s.filter(r=>r!==i).sort((r,o)=>r.createdAt-o.createdAt||r.id.localeCompare(o.id));return[i,...n]}function rb(t,e,s){return Sr(t,"playlists",e,s,i=>i.id)}function zf(t){if(typeof t!="object"||t===null)return;const{id:e,name:s,createdAt:i,entries:n}=t;if(typeof e!="string"||e===""||typeof i!="number"||!Number.isFinite(i)||e!==re&&(typeof s!="string"||s.trim()===""))return;const r=new Set,o=[];for(const a of Array.isArray(n)?n:[]){const l=ob(a);!l||r.has(l.ref)||(r.add(l.ref),o.push(l))}return{id:e,name:e===re?"Favorites":s.trim(),createdAt:i,entries:o}}function ob(t){if(typeof t!="object"||t===null)return;const{ref:e,addedAt:s,snapshot:i}=t;if(typeof e!="string"||q(e)===void 0||!Fi(e)||typeof s!="number"||!Number.isFinite(s))return;const n=ab(i);return n?{ref:e,addedAt:s,snapshot:n}:void 0}function ab(t){if(typeof t!="object"||t===null)return;const{kind:e,title:s,subtitle:i}=t;if(!(e!=="track"&&e!=="video"||typeof s!="string"||typeof i!="string"))return{kind:e,title:s,subtitle:i}}function lb(t){const e=nt.startListening.withTypes();m.dispatch(Kp(t)),e({predicate:(s,i,n)=>i.playlists.playlists!==n.playlists.playlists,effect:(s,i)=>{const n=i.getOriginalState().playlists.playlists,r=i.getState().playlists.playlists;Ct("Playlists",o=>rb(o,n,r))}}),e({matcher:bt(ne.fulfilled,Vp),effect:(s,i)=>{const n=c3(i.getState());n.some(({ref:o,snapshot:a})=>i.getState().playlists.playlists.some(l=>l.entries.some(d=>d.ref===o&&(d.snapshot.kind!==a.kind||d.snapshot.title!==a.title||d.snapshot.subtitle!==a.subtitle))))&&i.dispatch(Gp(n))}})}const cb=15,db=30;class ub{constructor(e){this._events=e}load(e,s,i=cb){this._stopClock(),!(s&&this._session?.itemId===e)&&this._begin(e,i*1e3)}setPlaying(e){const s=this._session;if(s){if(!e){this._stopClock();return}s.finished&&this._begin(s.itemId,s.countAfterMs),this._startClock()}}finish(e){const s=this._session;s&&(this._stopClock(),s.finished=!0,!s.counted&&e!==void 0&&e*1e3<s.countAfterMs&&this._count(s))}reset(){this._stopClock(),this._session=void 0}_begin(e,s){this._session={itemId:e,countAfterMs:s,listenedMs:0,counted:!1,finished:!1},this._events.started(e,Date.now())}_startClock(){const e=this._session;if(!e||e.playingSince!==void 0||(e.playingSince=performance.now(),e.counted))return;const s=Math.max(0,e.countAfterMs-e.listenedMs);e.timer=setTimeout(()=>this._count(e),s)}_stopClock(){const e=this._session;e&&(clearTimeout(e.timer),e.timer=void 0,e.playingSince!==void 0&&(e.listenedMs+=Math.max(0,performance.now()-e.playingSince),e.playingSince=void 0))}_count(e){e!==this._session||e.counted||(e.counted=!0,clearTimeout(e.timer),e.timer=void 0,this._events.counted())}}function hb(t){const e=nt.startListening.withTypes();m.dispatch(ef(t));const s=new ub({started:(i,n)=>m.dispatch(f3({ref:i,startedAt:n})),counted:()=>m.dispatch(m3())});e({actionCreator:Ot.pending,effect:i=>{const{trackId:n,startAt:r,retry:o}=i.meta.arg;s.load(ct(n),o===!0||r!==void 0)}}),e({predicate:(i,n,r)=>n.player.status!==r.player.status,effect:(i,n)=>{const{status:r,duration:o,currentStationRef:a}=n.getState().player;r==="ended"&&!a?s.finish(o):s.setPlaying(r==="playing")}}),e({actionCreator:It.pending,effect:i=>{const{ref:n,retry:r}=i.meta.arg;s.load(n,r===!0,db)}}),e({actionCreator:xe.pending,effect:i=>{const{ref:n,startAt:r}=i.meta.arg;s.load(n,r!==void 0)}}),e({matcher:bt(lt.fulfilled,lt.rejected,qt),effect:(i,n)=>{const{currentStationRef:r,currentVideoRef:o}=n.getState().player;!r&&!o&&s.reset()}}),e({predicate:(i,n,r)=>n.recent.plays!==r.recent.plays,effect:(i,n)=>{const r=n.getOriginalState().recent.plays,o=n.getState().recent.plays;Ct("Recent plays",a=>h3(a,r,o))}})}async function pb(t){return(await t.getAll("videos")).flatMap(s=>Ff(s)??[]).sort((s,i)=>s.addedAt-i.addedAt||s.id.localeCompare(i.id))}function fb(t,e,s){return Sr(t,"videos",e,s,i=>i.id)}function Ff(t){if(!mb(t))return;const{id:e,title:s,artist:i,channel:n,addedAt:r}=t;return{id:e,title:s,...i!==void 0?{artist:i}:{},channel:n,addedAt:r}}function mb(t){if(typeof t!="object"||t===null)return!1;const{id:e,title:s,artist:i,channel:n,addedAt:r}=t;return typeof e=="string"&&/^[A-Za-z0-9_-]{11}$/.test(e)&&typeof s=="string"&&s!==""&&(i===void 0||typeof i=="string")&&typeof n=="string"&&typeof r=="number"&&Number.isFinite(r)}function vb(t){const e=nt.startListening.withTypes();m.dispatch(xp(t)),e({predicate:(s,i,n)=>i.videos.videos!==n.videos.videos,effect:(s,i)=>{const n=i.getOriginalState().videos.videos,r=i.getState().videos.videos;Ct("Videos",o=>fb(o,n,r))}})}const ba="ms-accent",Un="crimson",Df=[{value:"crimson",label:"Crimson"},{value:"orange",label:"Orange"},{value:"green",label:"Green"},{value:"blue",label:"Blue"},{value:"violet",label:"Violet"}];function Pl(t){return Df.find(e=>e.value===t)?.value??Un}function Bf(){try{return Pl(localStorage.getItem(ba))}catch{return Un}}const _a=new Set,xa=new Set;function gb(t){Nf(t);for(const e of _a)e(t)}function Nf(t){try{t===Un?localStorage.removeItem(ba):localStorage.setItem(ba,t)}catch{}t===Un?document.documentElement.removeAttribute("data-accent"):document.documentElement.setAttribute("data-accent",t);for(const e of xa)e(t)}function wb(t){return _a.add(t),()=>_a.delete(t)}function yb(t){return xa.add(t),()=>xa.delete(t)}const Rl=["playlists","stations","videos","plays","settings"],bb=(t,e)=>{const[s,i]=t.changedAt>e.changedAt?[t,e]:[e,t],n=s.value,r=new Set(n.entries.map(a=>a.ref)),o=[...n.entries,...i.value.entries.filter(a=>!r.has(a.ref))];return mt(n)&&o.sort((a,l)=>l.addedAt-a.addedAt),{value:{...n,entries:o},changedAt:s.changedAt}},on=(t,e)=>(s,i)=>{const n=t(i);return n!==void 0&&e(n)===s?n:void 0},Md={theme:t=>t==="system"||t==="dark"||t==="light"?t:void 0,accent:t=>Pl(t)===t?t:void 0,volume:np,"box-corner":t=>t==="top"||t==="bottom"?t:void 0},an={playlists:{kind:"playlists",file:"playlists.json",readValue:on(zf,t=>t.id),combine:bb},stations:{kind:"stations",file:"stations.json",readValue:on(If,t=>t.id)},videos:{kind:"videos",file:"videos.json",readValue:on(Ff,t=>t.id)},plays:{kind:"plays",file:"history.json",readValue:on(Qp,Ml),trim:_b},settings:{kind:"settings",file:"settings.json",readValue:(t,e)=>Object.hasOwn(Md,t)?Md[t](e):void 0}};function _b(t){if(t.size<=vi)return t;const e=[...t].sort(([,s],[,i])=>s.value.playedAt-i.value.playedAt).slice(-vi);return new Map(e)}function Ml(t){return String(t.playedAt)}function ln(t,e){return new Map(t.map(s=>[e(s),s]))}function xb(t){const e=[...t.values()],s=e.find(n=>n.id===re)??zi(),i=e.filter(n=>n!==s).sort((n,r)=>n.createdAt-r.createdAt||n.id.localeCompare(r.id));return[s,...i]}function $b(t){return[...t.values()].sort((e,s)=>(e.addedAt??0)-(s.addedAt??0)||e.id.localeCompare(s.id))}function Cb(t){return[...t.values()].sort((e,s)=>e.addedAt-s.addedAt||e.id.localeCompare(s.id))}function kb(t){return[...t.values()].sort((e,s)=>e.playedAt-s.playedAt).slice(-vi)}function Sb(t){return new Map(Object.entries(t))}function Lb(t){return new Map([...t].map(([e,s])=>[e,s.value]))}function Vf(){return{playlists:{},stations:{},videos:{},plays:{},settings:{}}}async function Ab(t){const e=new Map;for(const s of Rl){const i=await t.loadBase(s);i&&e.set(s,i)}return{bases:e,changes:await t.loadChangeTimes()}}function Tb(t,e){const s=new Map(t.bases);return{loadBase:async i=>s.get(i),async saveBase(i,n){s.set(i,n),await e.saveBase(i,n)},loadChangeTimes:()=>e.loadChangeTimes(),saveChangeTimes:i=>e.saveChangeTimes(i)}}const Od="changed",Id=t=>`base:${t}`;function jf(t){return{async loadBase(e){return Eb(await(await t()).get("sync",Id(e)))},async saveBase(e,s){const i={accountId:s.accountId,...s.rev!==void 0?{rev:s.rev}:{},records:Object.fromEntries(s.records)};await(await t()).put("sync",i,Id(e))},async loadChangeTimes(){return Pb(await(await t()).get("sync",Od))},async saveChangeTimes(e){await(await t()).put("sync",e,Od)}}}function Eb(t){if(typeof t!="object"||t===null)return;const{accountId:e,rev:s,records:i}=t;if(typeof e!="string"||s!==void 0&&typeof s!="string"||typeof i!="object"||i===null)return;const n=new Map;for(const[r,o]of Object.entries(i)){const{value:a,changedAt:l}=typeof o=="object"&&o!==null?o:{};a!==void 0&&typeof l=="number"&&n.set(r,{value:a,changedAt:l})}return{accountId:e,...s!==void 0?{rev:s}:{},records:n}}function Pb(t){const e=Vf();if(typeof t!="object"||t===null)return e;for(const s of Rl){const i=t[s];if(!(typeof i!="object"||i===null))for(const[n,r]of Object.entries(i))typeof r=="number"&&Number.isFinite(r)&&(e[s][n]=r)}return e}async function Rb(){try{const t=await kr(),[e,s,i,n,r,o,a,l,d]=await Promise.all([nb(t),eb(t),pb(t),u3(t),H4(t),W4(t),ip(t),B4(t),Ab(jf(async()=>t))]);return{playlists:e,stations:s,videos:i,plays:n,...r?{resumePoint:r}:{},...o?{shuffle:o}:{},volume:a,boxCorner:l,sync:d}}catch(t){return Z.warn("What this device keeps could not be read; starting without it",{reason:t instanceof Error?t.name:String(t)}),{playlists:[zi()],stations:[],videos:[],plays:[],volume:sp,boxCorner:"bottom",sync:{bases:new Map,changes:Vf()}}}}class Mb{constructor(e,s){this._times=e,this._save=s}note(e,s,i){let n=!1;for(const r of s)this._times[e][r]=i,n=!0;n&&this._save(this._times)}snapshot(e){return{...this._times[e]}}synced(e,s){let i=!1;for(const[n,r]of Object.entries(s))this._times[e][n]===r&&(delete this._times[e][n],i=!0);i&&this._save(this._times)}}function Ob(t,e,s,i){const n=new Map;for(const r of new Set([...t.keys(),...e.keys(),...s.keys()])){const o=Ib(t.get(r),e.get(r),s.get(r),i);o&&n.set(r,o)}return n}function Ib(t,e,s,i){return Ao(e,s)||Ao(e,t)?s:Ao(s,t)?e:e?s?!t&&i?i(e,s):e.changedAt>s.changedAt?e:s:e:s}function Ao(t,e){return!t||!e?t===e:Dr(t.value,e.value)}function To(t,e){if(t.size!==e.size)return!1;for(const[s,i]of t){const n=e.get(s);if(!n||!Dr(i.value,n.value))return!1}return!0}function Dr(t,e){return zd(t)===zd(e)}function zd(t){return JSON.stringify(t,(e,s)=>{if(typeof s!="object"||s===null||Array.isArray(s))return s;const i={};for(const n of Object.keys(s).sort())i[n]=s[n];return i})}const $a=1;class Ca extends Error{constructor(){super(...arguments),this.name="SyncFileError"}}function zb(t){const e={};for(const s of[...t.keys()].sort())e[s]=t.get(s);return JSON.stringify({format:$a,records:e})}function Fb(t,e){let s;try{s=JSON.parse(t)}catch(o){throw new Ca("The file isn’t JSON.",{cause:o})}const{format:i,records:n}=typeof s=="object"&&s!==null?s:{};if(i!==$a)throw new Ca(`The file is in format ${String(i)}, not ${$a}.`);const r=new Map;if(typeof n!="object"||n===null)return r;for(const[o,a]of Object.entries(n)){if(typeof a!="object"||a===null)continue;const{value:l,changedAt:d}=a;if(typeof d!="number"||!Number.isFinite(d))continue;const h=e(o,l);h!==void 0&&r.set(o,{value:h,changedAt:d})}return r}const Db=2e3,Bb=3,Fd=15e3,Nb=5*6e4;class Vb{constructor(e){this._abort=new AbortController,this._queue=Promise.resolve(),this._pending=new Map,this._merged=new Map,this._left=new Set,this._deps=e}get stopped(){return this._abort.signal.aborted}start(){this._watch()}stop(){this._abort.abort();for(const e of this._pending.values())e();this._pending.clear()}changed(e){this.stopped||(this._pending.get(e)?.(),this._pending.set(e,this._deps.schedule(Db,()=>{this._pending.delete(e),this._push(e)})))}flush(){for(const[e,s]of[...this._pending])s(),this._pending.delete(e),this._push(e)}refresh(){this._enqueue(()=>this._refresh()).catch(e=>this._failed(e))}online(){this.stopped||(this._retryWait?this._retryWait.abort():this.refresh())}async idle(){let e;do e=this._queue,await e;while(e!==this._queue)}_push(e){this._enqueue(async()=>{if(this.stopped)return;const s=await this._base(e);await this._syncChanged(e,s?.rev,s),this._report()}).catch(s=>this._failed(s))}async _refresh(){if(this.stopped)return;const e=await this._deps.provider.listDataFolder();for(const s of Rl){if(this.stopped)return;try{await this._syncChanged(s,e.revisions.get(an[s].file),await this._base(s)),this._left.delete(s)}catch(i){if(!(i instanceof Ca||i instanceof Jo))throw i;Z.warn(`Sync left ${an[s].file} for now`,{reason:i.message}),this._left.add(s)}}if(!this.stopped)return this._report(),e.cursor}async _syncChanged(e,s,i){if(i&&i.rev===s){const n=this._deps.changes.snapshot(e);if(To(this._localRecords(e,n,i),i.records)){this._deps.changes.synced(e,n);return}}await this._sync(e,s)}async _sync(e,s){const i=an[e];let n=s,r;for(let o=1;;o++){const a=await this._base(e),l=n===void 0?new Map:n===a?.rev?a.records:await this._read(e,n);if(this.stopped)return;const d=n===void 0?void 0:r??a?.records,h=this._deps.changes.snapshot(e),u=this._localRecords(e,h,a),v=[...u].filter(([y,b])=>!d?.has(y)&&l.has(y)&&!Dr(b.value,l.get(y)?.value)).map(([y])=>y);let p=Ob(d??new Map,u,l,i.combine);i.trim&&(p=i.trim(p)),this._merged.set(e,p),To(p,u)||this._deps.adapters[e].apply(Lb(p));let g=n;if(n===void 0?p.size>0:!To(p,l))try{g=await this._deps.provider.writeDataFile(i.file,zb(p),n)}catch(y){if(!(y instanceof Jo)||o===Bb)throw y;r=new Map(l);for(const b of v)r.delete(b);n=(await this._deps.provider.listDataFolder()).revisions.get(i.file);continue}await this._deps.store.saveBase(e,{accountId:this._deps.accountId,...g!==void 0?{rev:g}:{},records:p}),this._deps.changes.synced(e,h);return}}_localRecords(e,s,i){const n=this._merged.get(e)??i?.records,r=new Map;for(const[o,a]of this._deps.adapters[e].values())r.set(o,{value:a,changedAt:s[o]??n?.get(o)?.changedAt??0});return r}async _read(e,s){return Fb(await this._deps.provider.readDataFile(s),an[e].readValue)}async _base(e){const s=await this._deps.store.loadBase(e);return s?.accountId===this._deps.accountId?s:void 0}async _watch(){const e=this._abort.signal;let s=Fd,i;for(;!this.stopped;)try{if(i??=await this._enqueue(()=>this._refresh()),i===void 0)return;const n=await this._deps.provider.waitForDataChange(i,e);n.changed&&(i=void 0),s=Fd,n.backoffSeconds>0&&await this._deps.sleep(n.backoffSeconds*1e3,e)}catch(n){if(this._failed(n),this.stopped)return;i=void 0,await this._waitToRetry(s,e),s=Math.min(s*2,Nb)}}async _waitToRetry(e,s){const i=new AbortController,n=()=>i.abort();s.addEventListener("abort",n,{once:!0}),this._retryWait=i;try{await this._deps.sleep(e,i.signal)}finally{this._retryWait=void 0,s.removeEventListener("abort",n)}}_enqueue(e){const s=this._queue.then(e);return this._queue=s.catch(()=>{}),s}_report(){this.stopped||(this._left.size>0?this._deps.failed():this._deps.synced())}_failed(e){if(!this.stopped){if(ve(e,"auth-revoked")||ve(e,"missing-scope")){this.stop(),this._deps.lost(e.code);return}Z.warn("Sync with Dropbox failed; it tries again later",{reason:e instanceof Error?e.message:String(e)}),this._deps.failed()}}}function jb(t,e){const s=nt.startListening.withTypes(),i=jf(kr),n=Tb(t,i),r=new Mb(t.changes,u=>void Ct("What changed since the last sync",()=>i.saveChangeTimes(u)));let o;const a=(u,v)=>{r.note(u,v,Date.now()),o?.changed(u)};cn("playlists",u=>u.playlists.playlists,u=>u.id,bt(Kp,Wp,Gp),a),cn("stations",u=>u.radio.stations,u=>u.id,bt(gp,wp),a),cn("videos",u=>u.videos.videos,u=>u.id,bt(xp,$p),a),cn("plays",u=>u.recent.plays,Ml,bt(ef,sf),a),Ym(()=>a("settings",["theme"])),wb(()=>a("settings",["accent"]));const l={chosen:e};s({actionCreator:Tp.pending,effect:u=>{l.chosen={volume:u.meta.arg,muted:!1},a("settings",["volume"])}}),s({actionCreator:Ep.pending,effect:(u,v)=>{l.chosen={volume:l.chosen.volume,muted:!v.getState().player.muted},a("settings",["volume"])}}),s({actionCreator:El,effect:()=>a("settings",["box-corner"])});const d=()=>{const{connection:u,saved:v}=m.getState();o||u.status!=="connected"||!u.account||!v.restored||(o=new Vb({provider:Te("dropbox"),store:n,changes:r,adapters:Ub(l),accountId:u.account.accountId,lost:p=>m.dispatch(qt(p)),synced:()=>m.dispatch(V3(Date.now())),failed:()=>m.dispatch(j3()),schedule:(p,g)=>{const y=setTimeout(g,p);return()=>clearTimeout(y)},sleep:(p,g)=>new Promise(y=>{const b=setTimeout(y,p);g.addEventListener("abort",()=>{clearTimeout(b),y()},{once:!0})})}),m.dispatch(B3()),o.start())},h=()=>{o&&(o.stop(),o=void 0,m.dispatch(N3()))};s({predicate:(u,v,p)=>v.connection.status!==p.connection.status||v.saved.restored!==p.saved.restored,effect:(u,v)=>{v.getState().connection.status==="connected"?d():h()}}),d(),s({actionCreator:_f,effect:()=>o?.refresh()}),s({actionCreator:wa,effect:()=>o?.online()}),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"?o?.refresh():o?.flush()})}function cn(t,e,s,i,n){nt.startListening.withTypes()({predicate:(r,o,a)=>e(o)!==e(a)&&!i(r),effect:(r,o)=>{const a=new Map(e(o.getOriginalState()).map(u=>[s(u),u])),l=e(o.getState()),d=new Set(l.filter(u=>a.get(s(u))!==u).map(s)),h=new Set(l.map(s));for(const u of a.keys())h.has(u)||d.add(u);n(t,d)}})}function Ub(t){return{playlists:{values:()=>ln(m.getState().playlists.playlists,e=>e.id),apply:e=>m.dispatch(Wp(xb(e)))},stations:{values:()=>ln(m.getState().radio.stations,e=>e.id),apply:e=>m.dispatch(wp($b(e)))},videos:{values:()=>ln(m.getState().videos.videos,e=>e.id),apply:e=>m.dispatch($p(Cb(e)))},plays:{values:()=>ln(m.getState().recent.plays,Ml),apply:e=>m.dispatch(sf(kb(e)))},settings:{values:()=>Sb(Uf(t)),apply:e=>Hb(e,t)}}}function Uf(t){return{theme:Cu(),accent:Bf(),volume:t.chosen,"box-corner":m.getState().playerBox.corner}}function Hb(t,e){const s=Uf(e),i=t.get("theme");i!==void 0&&i!==s.theme&&qm(i);const n=t.get("accent");n!==void 0&&n!==s.accent&&Nf(n);const r=t.get("volume");r!==void 0&&!Dr(r,s.volume)&&(e.chosen=r,et().setVolume(r.volume),et().setMuted(r.muted),Ct("The volume",a=>wl(a,r)));const o=t.get("box-corner");o!==void 0&&o!==s["box-corner"]&&(m.dispatch(mf(o)),Ct("The player box’s corner",a=>Tf(a,o)))}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function A(t,e,s){return t?e(t):s?.(t)}class M extends ms{createRenderRoot(){return this}}class x{constructor(e,s){this._host=e,this._selector=s,this.value=s(m.getState()),e.addController(this)}hostConnected(){this.value=this._selector(m.getState()),this._unsubscribe=m.subscribe(()=>{const e=this._selector(m.getState());e!==this.value&&(this.value=e,this._host.requestUpdate())})}hostDisconnected(){this._unsubscribe?.(),this._unsubscribe=void 0}}class is{constructor(e,s){this._handleChange=i=>{this.matches=i.matches,this._host.requestUpdate()},this._host=e,this._list=matchMedia(s),this.matches=this._list.matches,e.addController(this)}hostConnected(){this.matches=this._list.matches,this._list.addEventListener("change",this._handleChange)}hostDisconnected(){this._list.removeEventListener("change",this._handleChange)}}const Di="(max-width: 719px)",Yb="(orientation: landscape) and (max-height: 500px)",qb="(max-height: 499px)";let Dd=0,Hn,Bd=!1;function Kb(t){if(!Hn||t.target!==document.documentElement)return;const{clientX:e,clientY:s}=t;Hn.skipTransition(),t.stopPropagation();const i=document.elementFromPoint(e,s);i instanceof HTMLElement&&i!==document.documentElement&&i.click()}async function Wb(t,e){if(typeof document.startViewTransition!="function"){await e();return}Bd||(document.addEventListener("click",Kb,!0),Bd=!0);const s=document.documentElement,i=++Dd;s.dataset.nav=t;const n=document.startViewTransition(e);Hn=n;try{await n.finished}finally{i===Dd&&(delete s.dataset.nav,Hn=void 0)}}const Xb=3;async function Gb(t){for(let e=0;e<Xb;e++){const s=[...t.querySelectorAll("*")].map(i=>i.updateComplete);await Promise.all(s)}}function ns(t,e=[]){return c`
        <div class="ms-empty-state rl-column rl-align-center rl-justify-center rl-gap-s rl-text-center rl-height-fill">
            <p>${t}</p>
            ${e.length>0?c`
                    <div class="rl-row rl-justify-center rl-gap-l">
                        ${e.map(s=>c`<button class="ms-text-link ms-link-btn" @click=${s.run}>${s.label}</button>`)}
                    </div>
                `:$}
        </div>
    `}var Zb=Object.defineProperty,Jb=Object.getOwnPropertyDescriptor,Br=(t,e,s,i)=>{for(var n=i>1?void 0:i?Jb(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&Zb(e,s,n),n};let Qb=0,wi=class extends M{constructor(){super(...arguments),this.heading="",this._owner=`page-title-${Qb+=1}`}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this._show()}disconnectedCallback(){super.disconnectedCallback(),m.dispatch(K3(this._owner))}updated(){this._show()}_show(){m.dispatch(q3({owner:this._owner,text:this.heading,back:this.back,menu:this.menu}))}render(){return $}};Br([f({attribute:!1})],wi.prototype,"heading",2);Br([f({attribute:!1})],wi.prototype,"back",2);Br([f({attribute:!1})],wi.prototype,"menu",2);wi=Br([E("ms-page-title")],wi);function t_(t){return t!==void 0&&t!==$}function xt({title:t,keepTitle:e=!1,back:s,menu:i,actions:n}){const r=e||t_(n);return c`
        ${e?$:c`<ms-page-title .heading=${t} .back=${s} .menu=${i}></ms-page-title>`}
        ${A(r,()=>c`
            <header class="ms-page-header rl-column rl-padding-x-l rl-padding-y-s">
                <div class="ms-page-bar rl-row rl-nowrap rl-gap-s">
                    ${e?c`<h1 class="ms-page-title rl-text-xl rl-font-bold rl-text-truncate rl-width-fill">${t}</h1>`:c`<span class="rl-width-fill"></span>`}
                    ${n??$}
                </div>
            </header>
        `)}
    `}function Nd(){m.getState().search.open||(K1(),m.dispatch(I3()))}function Yn(){m.getState().search.open&&(zs()?history.back():m.dispatch(wf()))}function e_(){m.getState().search.open&&!zs()&&m.dispatch(wf())}const yi=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>`,Hf=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="8 8 224 224" aria-hidden="true"><path d="M166 17.88A112 112 0 1 1 136 9.15V84.62A46 42 0 1 0 166 124Z"></path></svg>`,Ls=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"></path></svg>`,s_=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"></path></svg>`,Ol=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M11.75 18V6l-8.5 6 8.5 6zm.5-6l8.5 6V6l-8.5 6z"></path></svg>`,Il=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.25 18l8.5-6L3.25 6v12zm9-12v12l8.5-6L12.25 6z"></path></svg>`,Yf=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"></path></svg>`,i_=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"></path></svg>`,n_=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"></path></svg>`,Bi=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>`,zl=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2"></circle><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"></path></svg>`,qf=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4"></rect><polygon points="10 9 15 12 10 15 10 9"></polygon></svg>`,Kf=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`,r_=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polygon points="10 8 16 12 10 16 10 8"></polygon></svg>`,o_=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>`,Wf=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg>`,Xf=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>`,Ni=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>`,Nr=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>`,Ut=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,$e=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>`,a_=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>`,l_=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>`,c_=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`,bi=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`,d_=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>`,Gf=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,Vi=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,u_=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>`,Vd=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true"><path d="M208,40H48A24,24,0,0,0,24,64V176a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V64A24,24,0,0,0,208,40Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V64a8,8,0,0,1,8-8H208a8,8,0,0,1,8,8Zm-48,48a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,224Z"></path></svg>`,h_=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true"><path d="M160,40A88.09,88.09,0,0,0,81.29,88.67,64,64,0,1,0,72,216h88a88,88,0,0,0,0-176Zm0,160H72a48,48,0,0,1,0-96c1.1,0,2.2,0,3.29.11A88,88,0,0,0,72,128a8,8,0,0,0,16,0,72,72,0,1,1,72,72Zm37.66-93.66a8,8,0,0,1,0,11.32l-48,48a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L144,148.69l42.34-42.35A8,8,0,0,1,197.66,106.34Z"></path></svg>`,jd=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L81.32,88.55l-.06.12A65,65,0,0,0,72,88a64,64,0,0,0,0,128h88a87.34,87.34,0,0,0,31.8-5.93l10.28,11.31a8,8,0,1,0,11.84-10.76ZM160,200H72a48,48,0,0,1,0-96c1.1,0,2.2,0,3.3.12A88.4,88.4,0,0,0,72,128a8,8,0,0,0,16,0,72.25,72.25,0,0,1,5.06-26.54l87,95.7A71.66,71.66,0,0,1,160,200Zm88-72a87.89,87.89,0,0,1-22.35,58.61A8,8,0,0,1,213.71,176,72,72,0,0,0,117.37,70a8,8,0,0,1-9.48-12.89A88,88,0,0,1,248,128Z"></path></svg>`,Ud=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true"><path d="M160,40A88.09,88.09,0,0,0,81.29,88.67,64,64,0,1,0,72,216h88a88,88,0,0,0,0-176Zm0,160H72a48,48,0,0,1,0-96c1.1,0,2.2,0,3.29.11A88,88,0,0,0,72,128a8,8,0,0,0,16,0,72,72,0,1,1,72,72Zm-8-72V88a8,8,0,0,1,16,0v40a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,172,164Z"></path></svg>`,Hd=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" aria-hidden="true"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm8,16.37a86.4,86.4,0,0,1,16,3V212.67a86.4,86.4,0,0,1-16,3Zm32,9.26a87.81,87.81,0,0,1,16,10.54V195.83a87.81,87.81,0,0,1-16,10.54ZM40,128a88.11,88.11,0,0,1,80-87.63V215.63A88.11,88.11,0,0,1,40,128Zm160,50.54V77.46a87.82,87.82,0,0,1,0,101.08Z"></path></svg>`,p_="https://www.youtube.com/",Zf=[{label:"Add URL…",icon:"link",action:{kind:"form",form:"station"}},{label:"Search…",icon:"search",action:{kind:"directory"}}],Jf=[{label:"Add URL…",icon:"link",action:{kind:"form",form:"video"}},{label:"Search on YouTube",icon:"search",action:{kind:"site",href:p_}}];function f_(t){return t.kind==="radio"?Zf:t.kind==="youtube"&&t.artist===void 0?Jf:[]}function m_(t){return[{title:"Library",entries:[t?{label:"Connected to Dropbox",icon:"folder",action:{kind:"none"},disabled:!0}:{label:"Connect Dropbox",icon:"folder",action:{kind:"dropbox-panel"}}]},{title:"Radio",entries:[...Zf]},{title:"YouTube",entries:[...Jf]},{title:"Playlists",entries:[{label:"Create playlist",icon:"plus",action:{kind:"form",form:"playlist"}}]}]}function Vr(t){m.dispatch(yt({kind:"add",form:t}))}function Qf(){q1(li(),Ue({view:"find"}))}const v_={folder:Bi,link:l_,search:bi,plus:Nr};function tm(t,e,s){const i=c`<span class="ms-menu-icon">${v_[t.icon]}</span>`,n=c`<span class="rl-text-truncate rl-width-fill">${t.label}</span>`;return t.action.kind==="site"?c`
            <a
                class=${e}
                role="menuitem"
                href=${t.action.href}
                target="_blank"
                rel="noopener noreferrer"
                .entry=${t}
                @click=${s}
            >
                ${i}${n}
                <span class="ms-menu-icon" role="img" aria-label="Opens in a new tab">${Kf}</span>
            </a>
        `:c`
        <button class=${e} role="menuitem" ?disabled=${t.disabled===!0} .entry=${t} @click=${s}>
            ${i}${n}
            ${t.disabled?c`<span class="ms-menu-icon">${c_}</span>`:$}
        </button>
    `}function em(t){return t.currentTarget.entry}function sm(t){switch(t.kind){case"form":Vr(t.form);break;case"dropbox-panel":fr();break;case"directory":Qf();break}}const Pt=8,dn=4;function g_(t,e,s,i){const n={top:Pt,left:Pt,bottom:t.height-Pt,right:t.width-Pt},r=ka(i?e.left+Pt:e.right+Pt,n.left,n.right-s.width);if(i){const a=Math.min(n.bottom,e.top-Pt),l=Math.max(0,Math.min(s.height,a-n.top));return{top:a-l,left:r,maxHeight:l}}const o=Math.max(0,Math.min(s.height,n.bottom-n.top));return{top:ka(e.top,n.top,n.bottom-o),left:r,maxHeight:o}}function w_(t,e,s){const i={top:Pt,left:Pt,bottom:t.height-Pt,right:t.width-Pt},n=e.left+s.width<=i.right?e.left:e.right-s.width,r=ka(n,i.left,i.right-s.width),o=i.bottom-(e.bottom+dn),a=e.top-dn-i.top;if(s.height<=o||o>=a){const d=Math.max(i.top,e.bottom+dn);return{top:d,left:r,maxHeight:Math.max(0,Math.min(s.height,i.bottom-d))}}const l=Math.max(0,Math.min(s.height,a));return{top:e.top-dn-l,left:r,maxHeight:l}}function ka(t,e,s){return Math.max(e,Math.min(t,s))}var y_=Object.defineProperty,b_=Object.getOwnPropertyDescriptor,Re=(t,e,s,i)=>{for(var n=i>1?void 0:i?b_(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&y_(e,s,n),n};const Sa="ms-add-menu",__="ms-menu-item ms-add-menu-item rl-row rl-nowrap rl-gap-m";let oe=class extends M{constructor(){super(...arguments),this.compact=!1,this.iconsOnly=!1,this._open=!1,this._connection=new x(this,Kt),this._place=()=>{const t=this._button,e=this._menu;if(!t||!e)return;const{top:s,left:i,bottom:n,right:r}=t.getBoundingClientRect(),o={width:window.innerWidth,height:window.innerHeight};this._placement=g_(o,{top:s,left:i,right:r},{width:e.offsetWidth,height:e.scrollHeight},this.compact)}}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("resize",this._place)}async _handleToggle(t){if(this._open=t.newState==="open",!this._open){window.removeEventListener("resize",this._place),this._placement=void 0;return}window.addEventListener("resize",this._place),this._place(),await this.updateComplete,this._items[0]?.focus()}_handleKeydown(t){const e=[...this._items],s=e.indexOf(document.activeElement),i=t.key==="ArrowDown"?s+1:t.key==="ArrowUp"?s-1:t.key==="Home"?0:t.key==="End"?e.length-1:void 0;i===void 0||e.length===0||(t.preventDefault(),e[(i+e.length)%e.length].focus())}_handleEntry(t){const e=em(t);this._menu?.hidePopover(),e&&sm(e.action)}render(){const t=this._placement;return c`
            <button
                class="ms-tab ms-add-button rl-column rl-align-center rl-gap-xs ${T({"rl-width-fill":this.compact,"ms-tab--open":this._open})}"
                popovertarget=${Sa}
                title=${Y(this.iconsOnly?"Add":void 0)}
                aria-haspopup="menu"
            >
                <span class="ms-tab-icon rl-padding-x-l rl-padding-y-xs rl-radius-2xl">${Nr}</span>
                <span class="ms-tab-label rl-text-s">Add</span>
            </button>
            <div
                id=${Sa}
                class="ms-add-menu"
                popover
                role="menu"
                aria-label="Add"
                style=${K(t?{top:`${t.top}px`,left:`${t.left}px`,maxHeight:`${t.maxHeight}px`}:{visibility:"hidden"})}
                @toggle=${this._handleToggle}
                @keydown=${this._handleKeydown}
            >
                ${m_(this._connection.value==="connected").map((e,s)=>c`
                    ${s>0?c`<div class="ms-add-menu-rule" role="separator"></div>`:$}
                    <div class="rl-column" role="group" aria-labelledby="ms-add-menu-${s}">
                        <div id="ms-add-menu-${s}" class="ms-add-menu-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted">${e.title}</div>
                        ${e.entries.map(i=>tm(i,__,this._handleEntry))}
                    </div>
                `)}
            </div>
        `}};Re([f({type:Boolean})],oe.prototype,"compact",2);Re([f({type:Boolean,attribute:"icons-only"})],oe.prototype,"iconsOnly",2);Re([D()],oe.prototype,"_open",2);Re([D()],oe.prototype,"_placement",2);Re([z(".ms-add-button")],oe.prototype,"_button",2);Re([z(`#${Sa}`)],oe.prototype,"_menu",2);Re([Iu(".ms-add-menu-item:not([disabled])")],oe.prototype,"_items",2);oe=Re([E("ms-add-menu")],oe);var x_=Object.defineProperty,$_=Object.getOwnPropertyDescriptor,jr=(t,e,s,i)=>{for(var n=i>1?void 0:i?$_(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&x_(e,s,n),n};const Yd=[{page:"library",label:"Library",icon:Bi},{page:"radio",label:"Radio",icon:zl},{page:"youtube",label:"YouTube",icon:qf},{page:"playlists",label:"Playlists",icon:Ni},{page:"player",label:"Player",icon:r_}];let _i=class extends M{constructor(){super(...arguments),this.libraryHref=He("library"),this.compact=!1,this._playback=new x(this,Vs),this._short=new is(this,qb)}_handleClick(t){if(t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0)return;const e=t.target.closest('a[href^="#"]');e&&(t.preventDefault(),Ei(I1(e.getAttribute("href")??Vt(He("library")))))}render(){return this.compact?c`
                <nav class="ms-tabbar rl-row rl-nowrap" aria-label="Main" @click=${this._handleClick}>
                    <ms-add-menu compact></ms-add-menu>
                    ${Yd.map(t=>this._renderTab(t,!1))}
                </nav>
            `:this._renderRail(this._short.matches)}_renderRail(t){return c`
            <nav
                class="ms-rail rl-column rl-align-center rl-scroll ${T({"ms-rail--icons":t,"rl-gap-m":!t,"rl-padding-y-m":!t,"rl-gap-s":t,"rl-padding-y-s":t})}"
                aria-label="Main"
                @click=${this._handleClick}
            >
                <a class="ms-rail-mark" href=${Vt(this.libraryHref)} aria-label=${ye}>${Hf}</a>
                <ms-add-menu ?icons-only=${t}></ms-add-menu>
                <div class="ms-rail-rule" role="separator"></div>
                ${Yd.map(e=>this._renderTab(e,t))}
            </nav>
        `}_renderTab(t,e){const s=t.page===this.active,i=t.page==="player"&&this._playback.value==="playing";return c`
            <a
                class="ms-tab rl-column rl-align-center rl-gap-xs ${T({"rl-width-fill":this.compact,"ms-tab--selected":s})}"
                href=${Vt(He(t.page,this.libraryHref))}
                title=${Y(e?t.label:void 0)}
                aria-current=${Y(s?"page":void 0)}
            >
                <span class="ms-tab-icon rl-padding-x-l rl-padding-y-xs rl-radius-2xl">
                    ${t.icon}
                    ${A(i,()=>c`<span class="ms-tab-live" role="img" aria-label="Playing"></span>`)}
                </span>
                <span class="ms-tab-label rl-text-s">${t.label}</span>
            </a>
        `}};jr([f({attribute:!1})],_i.prototype,"active",2);jr([f({attribute:"library-href"})],_i.prototype,"libraryHref",2);jr([f({type:Boolean})],_i.prototype,"compact",2);_i=jr([E("ms-tab-bar")],_i);var C_=Object.getOwnPropertyDescriptor,k_=(t,e,s,i)=>{for(var n=i>1?void 0:i?C_(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=o(n)||n);return n};let qd=class extends M{constructor(){super(...arguments),this._started=!1}connectedCallback(){super.connectedCallback(),!this._started&&(this._started=!0,this._complete())}async _complete(){const t=new URL(ah,window.location.origin);t.search=ch().toString(),await m.dispatch(Ke(t.href)),H(Qe([]),{replace:!0})}render(){return c`
            <div class="rl-column rl-align-center rl-gap-m rl-padding-y-2xl" role="status">
                <wa-spinner class="ms-page-spinner"></wa-spinner>
                <span class="ms-text-muted">Finishing the Dropbox connection…</span>
            </div>
        `}};qd=k_([E("ms-auth-callback")],qd);function S_(t,e,s,i={}){const n=t.lastSyncedAt===void 0?void 0:`Last synced ${L_(t.lastSyncedAt,s,i)}.`;return e?t.status==="failed"?["Couldn’t sync with Dropbox. It tries again later.",n].filter(Boolean).join(" "):t.status==="synced"&&n?n:"Syncing…":[`You’re offline. ${ye} syncs again once you’re back online.`,n].filter(Boolean).join(" ")}function L_(t,e,{locale:s,timeZone:i}){const n=new Intl.DateTimeFormat(s,{dateStyle:"short",timeZone:i});return n.format(t)===n.format(e)?`at ${new Intl.DateTimeFormat(s,{timeStyle:"short",timeZone:i}).format(t)}`:`on ${new Intl.DateTimeFormat(s,{dateStyle:"medium",timeStyle:"short",timeZone:i}).format(t)}`}function A_(t,e,s){switch(t.status){case"restoring":return"restoring";case"disconnected":case"connecting":return"disconnected";case"error":return t.lost?s?"attention":"offline":"disconnected";case"connected":return s?e==="failed"?"attention":"connected":"offline"}}function T_(t){return A_(t.connection,t.sync.status,t.network.online)}function E_(t,e){return t.status==="error"&&t.error==="network"&&t.lost===!0&&!e}function im(t){return E_(t.connection,t.network.online)}var P_=Object.getOwnPropertyDescriptor,R_=(t,e,s,i)=>{for(var n=i>1?void 0:i?P_(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=o(n)||n);return n};const M_={"not-configured":"The Dropbox app key is missing from this build.","access-denied":"Dropbox access wasn’t granted. Connect again whenever you’re ready.","state-mismatch":"That Dropbox sign-in didn’t start in this tab, or it was already used. Connect again.","missing-code":"Dropbox sent the browser back without a sign-in code. Connect again.","token-exchange-failed":"Dropbox didn’t accept the sign-in. Connect again.","auth-revoked":`${ye} no longer has access to your Dropbox. Connect again.`,"missing-scope":"The Dropbox app is missing a permission. Enable files.metadata.read, files.content.read and files.content.write in the App Console, then connect again.","rate-limited":"Dropbox is busy right now. Try again in a minute.",network:"Couldn’t reach Dropbox. Check your connection and try again.",unexpected:"Something went wrong talking to Dropbox. Try again."},nm=`You’re offline. ${ye} connects to Dropbox again once you’re back online.`;function rm(t){return M_[t]}let Kd=class extends M{constructor(){super(...arguments),this._status=new x(this,Kt),this._error=new x(this,Wh),this._resumesOnline=new x(this,im)}_handleConnect(){m.dispatch(Vn())}render(){const t=this._status.value==="error"?this._error.value:void 0,e=this._resumesOnline.value;return c`
            <div class="rl-column rl-gap-l">
                ${A(!1,()=>c`
                    <div class="ms-notice rl-column rl-gap-xs rl-padding-m rl-radius-m" role="status">
                        <strong>Dropbox app key missing</strong>
                        <span class="rl-text-m">
                            Set <code>VITE_DROPBOX_APP_KEY</code> in <code>apps/music/.env.local</code>, then restart <code>pnpm dev</code>.
                        </span>
                    </div>
                `)}

                ${e?c`
                        <div class="ms-notice rl-padding-m rl-radius-m" role="status">${nm}</div>
                    `:A(t,s=>c`
                        <div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">
                            ${rm(s)}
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
        `}};Kd=R_([E("ms-connect-actions")],Kd);function O_({id:t,connected:e}){return c`
        <section class="ms-card rl-column rl-gap-m rl-padding-l rl-radius-m" aria-labelledby="${t}-title">
            <div class="rl-row rl-justify-between rl-gap-m">
                <strong id="${t}-title">Dropbox</strong>
                ${e?c`<span class="rl-row rl-gap-s rl-nowrap"><span class="ms-status-dot" aria-hidden="true"></span>Connected</span>`:$}
            </div>
            <dl class="ms-dropbox-jobs rl-column rl-gap-s">
                <div class="rl-column">
                    <dt class="rl-font-bold">Library</dt>
                    <dd class="rl-text-m ms-text-muted">Plays the MP3s you put in Apps › ${Ve}.</dd>
                </div>
                <div class="rl-column">
                    <dt class="rl-font-bold">Sync</dt>
                    <dd class="rl-text-m ms-text-muted">Keeps your playlists, stations, videos, history and settings the same on your devices.</dd>
                </div>
            </dl>
            <div class="rl-column rl-gap-xs">
                <p class="rl-text-m ms-text-muted">${ye} sees only its own folder, Apps › ${Ve}, and nothing else in your Dropbox.</p>
                <p class="rl-text-m ms-text-muted">No ${ye} account: your data stays on your devices and in your Dropbox. Radio and YouTube work without it.</p>
            </div>
            ${e??c`<ms-connect-actions></ms-connect-actions>`}
        </section>
    `}var I_=Object.getOwnPropertyDescriptor,z_=(t,e,s,i)=>{for(var n=i>1?void 0:i?I_(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=o(n)||n);return n};let Wd=class extends M{constructor(){super(...arguments),this._connection=new x(this,Kt),this._account=new x(this,uw),this._sync=new x(this,H3),this._online=new x(this,Zy),this._scan=new x(this,zr)}connectedCallback(){super.connectedCallback(),m.dispatch(_f())}_handleClose(){Tn()}_handleRefresh(){m.dispatch(ne())}_handleDisconnect(){m.dispatch(lt())}render(){const t=this._account.value,e=this._connection.value==="connected"&&t!==void 0;return c`
            <div class="ms-panel rl-column rl-height-fill">
                ${xt({title:"Dropbox",keepTitle:!0,actions:c`<button class="ms-icon-btn" aria-label="Close Dropbox" @click=${this._handleClose}>${Ut}</button>`})}
                <div class="rl-column rl-padding-x-l rl-padding-y-xl rl-height-fill rl-scroll">
                    ${O_({id:"ms-dropbox-panel-box",connected:e?c`
                                <div class="rl-column rl-gap-xs">
                                    <span>${t.displayName}</span>
                                    <span class="rl-text-m ms-text-muted">${t.email}</span>
                                </div>
                                <p class="rl-text-m" role="status">${S_(this._sync.value,this._online.value,Date.now())}</p>
                                <div class="rl-row rl-gap-m">
                                    <wa-button size="s" ?loading=${this._scan.value.status==="scanning"} @click=${this._handleRefresh}>Refresh library</wa-button>
                                    <wa-button size="s" variant="danger" appearance="outlined" @click=${this._handleDisconnect}>Disconnect</wa-button>
                                </div>
                            `:void 0})}
                </div>
            </div>
        `}};Wd=z_([E("ms-dropbox-panel")],Wd);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Xd=(t,e,s)=>{const i=new Map;for(let n=e;n<=s;n++)i.set(t[n],n);return i},kt=Ai(class extends Ti{constructor(t){if(super(t),t.type!==Jt.CHILD)throw Error("repeat() can only be used in text expressions")}dt(t,e,s){let i;s===void 0?s=e:e!==void 0&&(i=e);const n=[],r=[];let o=0;for(const a of t)n[o]=i?i(a,o):o,r[o]=s(a,o),o++;return{values:r,keys:n}}render(t,e,s){return this.dt(t,e,s).values}update(t,[e,s,i]){const n=f0(t),{values:r,keys:o}=this.dt(e,s,i);if(!Array.isArray(n))return this.ut=o,r;const a=this.ut??=[],l=[];let d,h,u=0,v=n.length-1,p=0,g=r.length-1;for(;u<=v&&p<=g;)if(n[u]===null)u++;else if(n[v]===null)v--;else if(a[u]===o[p])l[p]=ze(n[u],r[p]),u++,p++;else if(a[v]===o[g])l[g]=ze(n[v],r[g]),v--,g--;else if(a[u]===o[g])l[g]=ze(n[u],r[g]),Gs(t,l[g+1],n[u]),u++,g--;else if(a[v]===o[p])l[p]=ze(n[v],r[p]),Gs(t,n[u],n[v]),v--,p++;else if(d===void 0&&(d=Xd(o,p,g),h=Xd(a,u,v)),d.has(a[u]))if(d.has(a[v])){const y=h.get(o[p]),b=y!==void 0?n[y]:null;if(b===null){const _=Gs(t,n[u]);ze(_,r[p]),l[p]=_}else l[p]=ze(b,r[p]),Gs(t,n[u],b),n[y]=null;p++}else Jr(n[v]),v--;else Jr(n[u]),u++;for(;p<=g;){const y=Gs(t,l[g+1]);ze(y,r[p]),l[p++]=y}for(;u<=v;){const y=n[u++];y!==null&&Jr(y)}return this.ut=o,Za(t,l),ht}}),Gd=8,F_=1e3;function D_({count:t,rowHeight:e,scrollTop:s,viewportHeight:i}){const n=i||F_,r=Math.min(s,Math.max(0,t*e-n));return{first:Math.max(0,Math.floor(r/e)-Gd),end:Math.min(t,Math.ceil((r+n)/e)+Gd)}}class Fl{constructor(e,s){this.scrollTop=0,this.height=0,this._host=e,this._shape=s,e.addController(this)}hostDisconnected(){this._observer?.disconnect(),this._observer=void 0}get range(){return this._rangeAt(this.scrollTop)}attach(e){this._observer&&this._scroller===e||(this._observer?.disconnect(),this._scroller=e,this._observer=new ResizeObserver(()=>this._measure()),this._observer.observe(e),this.height=e.clientHeight)}handleScroll(){const e=this.range;this.scrollTop=this._scroller?.scrollTop??0;const s=this.range;(e.first!==s.first||e.end!==s.end)&&this._host.requestUpdate()}_rangeAt(e){return D_({...this._shape(),scrollTop:e,viewportHeight:this.height})}_measure(){const e=this._scroller?.clientHeight??0;e!==this.height&&(this.height=e,this._host.requestUpdate())}}function We(t){if(t===void 0||!Number.isFinite(t)||t<0)return"–";const e=Math.floor(t),s=Math.floor(e/3600),i=Math.floor(e%3600/60),n=String(e%60).padStart(2,"0");return s>0?`${s}:${String(i).padStart(2,"0")}:${n}`:`${i}:${n}`}const B_="ms.library.scroll",N_=200;class om{constructor(e,s=B_){this._storage=e,this._storageKey=s}get(e){return this._load().get(e)}set(e,s){const i=this._load();i.delete(e);const n=Math.round(s*100)/100;for(n>0&&i.set(e,n);i.size>N_;)i.delete(i.keys().next().value);this._save(i)}_load(){if(this._positions)return this._positions;this._positions=new Map;try{const e=JSON.parse(this._storage.getItem(this._storageKey)??"{}");if(e&&typeof e=="object")for(const[s,i]of Object.entries(e))typeof i=="number"&&Number.isFinite(i)&&i>0&&this._positions.set(s,i)}catch(e){if(!(e instanceof SyntaxError)&&!(e instanceof DOMException))throw e;Z.warn("Couldn’t read the remembered scroll positions",{error:e})}return this._positions}_save(e){try{this._storage.setItem(this._storageKey,JSON.stringify(Object.fromEntries(e)))}catch(s){if(!(s instanceof DOMException))throw s;Z.warn("Couldn’t save the remembered scroll positions",{error:s})}}}function Dl(t,e={}){const{currentTrackId:s,status:i}=m.getState().player;t===s&&i!=="error"||m.dispatch(Ot({trackId:t,context:e.context??null,from:e.from})),e.stay||H("/player")}function V_(t){const e=t.pathname.toLowerCase();return e.endsWith(".pls")||e.endsWith(".m3u")}function j_(t){return t.includes("#EXT-X-")}function U_(t,e){for(const s of t.split(/\r?\n/)){const i=s.trim();if(!i||i.startsWith("#")||i.startsWith("["))continue;const n=/^File\d+\s*=\s*(.+)$/i.exec(i);if(!n&&/^[A-Za-z]+\d*\s*=/.test(i))continue;const r=H_(n?n[1]:i,e);if(r)return r}}function H_(t,e){let s;try{s=new URL(t.trim(),e)}catch(i){if(i instanceof TypeError)return;throw i}return s.protocol==="http:"||s.protocol==="https:"?s:void 0}async function am(t,e){const s=hi(t);if(!s)return{ok:!1,reason:"invalid-url"};let i=s,n=ha(s);if(V_(s)){let r;try{r=await e.fetchText(s.href)}catch{return{ok:!1,reason:"playlist-unreadable"}}if(j_(r))n=!0;else{const o=U_(r,s);if(!o)return{ok:!1,reason:"playlist-empty"};i=o,n=ha(o)}}if(e.secureContext&&i.protocol==="http:"){const r=new URL(i.href);return r.protocol="https:",await e.probe(r.href,n)?{ok:!0,streamUrl:r.href,isHls:n}:{ok:!1,reason:"insecure"}}return await e.probe(i.href,n)?{ok:!0,streamUrl:i.href,isHls:n}:{ok:!1,reason:"unplayable",stream:{streamUrl:i.href,isHls:n}}}const lm=12e3,Y_="application/vnd.apple.mpegurl";class q_ extends Error{constructor(e){super(`Fetching the playlist file failed with HTTP ${e}.`),this.status=e,this.name="PlaylistFetchError"}}function cm(){return{fetchText:K_,probe:W_,secureContext:location.protocol==="https:"}}async function K_(t){const e=await fetch(t);if(!e.ok)throw new q_(e.status);return e.text()}async function W_(t,e){if(e&&new Audio().canPlayType(Y_)==="")return X_(t);const s=new Audio;s.muted=!0,s.preload="metadata";try{return await new Promise(i=>{const n=setTimeout(()=>i(!1),lm),r=o=>()=>{clearTimeout(n),i(o)};s.addEventListener("loadedmetadata",r(!0),{once:!0}),s.addEventListener("error",r(!1),{once:!0}),s.src=t})}finally{s.removeAttribute("src"),s.load()}}async function X_(t){try{return(await fetch(t,{signal:AbortSignal.timeout(lm)})).ok}catch{return!1}}const Eo=new Map,dm=U("radio/keepStation",async(t,{getState:e,dispatch:s})=>{const i=q(t);if(i?.kind!=="station")return!1;const{id:n}=i;if(Rr(e(),n))return!0;const r=e().radio.found[n];if(!r)return!1;if(e().radio.played.includes(n))return s(ud({...r,addedAt:Date.now()})),!0;const o=Eo.get(n);if(o)return o;const a=(async()=>{s(Ly(n));try{const l=await am(r.streams[0],cm());return l.ok?(s(ud({...r,streams:[l.streamUrl,...r.streams.slice(1)],isHls:l.isHls,addedAt:Date.now()})),!0):(s(yp(n)),!1)}finally{s(Ay(n)),Eo.delete(n)}})();return Eo.set(n,a),a}),um=U("favorites/toggle",async(t,{getState:e,dispatch:s})=>{const i=q(t);if(i?.kind!=="station"){s(Zp({playlistId:re,ref:t}));return}const n=Rr(e(),i.id)?.favorite!==!0;n&&!await s(dm(t)).unwrap()||s(ky({id:i.id,favorite:n}))}),hm=N([Jp,pp],(t,e)=>new Set([...t.entries.map(s=>s.ref),...e]));var G_=Object.defineProperty,Z_=Object.getOwnPropertyDescriptor,ji=(t,e,s,i)=>{for(var n=i>1?void 0:i?Z_(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&G_(e,s,n),n};let As=class extends M{constructor(){super(...arguments),this.ref="",this.label="",this.show="both",this._favorites=new x(this,hm)}_handleHeart(){m.dispatch(um(this.ref))}_handleMenu(t){m.dispatch(yt({kind:"item-menu",ref:this.ref,playlistId:this.playlistId,anchor:oh(t)}))}render(){const t=this._favorites.value.has(this.ref);return c`
            <span class="ms-item-actions rl-row rl-nowrap rl-gap-xs">
                ${A(this.show!=="more",()=>c`
                    <button
                        class="ms-icon-btn ms-row-heart ${T({"ms-row-heart--on":t})}"
                        aria-pressed=${t?"true":"false"}
                        aria-label=${t?`Remove ${this.label} from favorites`:`Add ${this.label} to favorites`}
                        @click=${this._handleHeart}
                    >${t?Vi:Gf}</button>
                `)}
                ${A(this.show!=="heart",()=>c`
                    <button
                        class="ms-icon-btn ms-row-more"
                        aria-label="More actions for ${this.label}"
                        aria-haspopup="menu"
                        @click=${this._handleMenu}
                        @ms-row-menu=${this._handleMenu}
                    >${Wf}</button>
                `)}
            </span>
        `}};ji([f()],As.prototype,"ref",2);ji([f({attribute:"playlist-id"})],As.prototype,"playlistId",2);ji([f()],As.prototype,"label",2);ji([f()],As.prototype,"show",2);As=ji([E("ms-item-actions")],As);var J_=Object.defineProperty,Q_=Object.getOwnPropertyDescriptor,Bl=(t,e,s,i)=>{for(var n=i>1?void 0:i?Q_(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&J_(e,s,n),n};let qn=class extends M{constructor(){super(...arguments),this.label=""}_handleMenu(t){this.list&&m.dispatch(yt({kind:"list-menu",list:this.list,anchor:oh(t)}))}render(){return this.list?c`
            <span class="ms-item-actions rl-row rl-nowrap">
                <button
                    class="ms-icon-btn ms-row-more"
                    aria-label="More actions for ${this.label}"
                    aria-haspopup="menu"
                    @click=${this._handleMenu}
                    @ms-row-menu=${this._handleMenu}
                >${Wf}</button>
            </span>
        `:$}};Bl([f({attribute:!1})],qn.prototype,"list",2);Bl([f()],qn.prototype,"label",2);qn=Bl([E("ms-list-actions")],qn);var t6=Object.defineProperty,e6=Object.getOwnPropertyDescriptor,At=(t,e,s,i)=>{for(var n=i>1?void 0:i?e6(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&t6(e,s,n),n};const Zd=new om(sessionStorage),Po={regular:44,compact:56};function s6(t){switch(t.kind){case"folder":return`folder:${t.folder.key}`;case"track":return`track:${t.track.id}`;case"heading":return`heading:${t.key}`}}function i6(t){return t.trackNo===void 0?"":String(t.trackNo).padStart(2,"0")}function n6(t,e){return e?String(t):`${t.toLocaleString()} ${t===1?"track":"tracks"}`}let vt=class extends M{constructor(){super(...arguments),this.rows=[],this.compact=!1,this.narrow=!1,this.viewKey="",this.remember=!1,this.stay=!1,this.levelsUp=0,this.loading=!1,this._currentId=new x(this,Sl),this._status=new x(this,Vs),this._viewport=new Fl(this,()=>({count:this.rows.length,rowHeight:this._rowHeight})),this._shownRowHeight=Po.regular,this._handScrolled=!1}disconnectedCallback(){super.disconnectedCallback(),this._saveScroll()}willUpdate(t){(t.has("viewKey")||t.has("remember")||t.has("open"))&&(this._handScrolled=!1),t.has("viewKey")||t.has("remember")?(this._saveScroll(),this._shown={key:this.viewKey,remember:this.remember},this._viewport.scrollTop=this.remember?Math.round((Zd.get(this.viewKey)??0)*this._rowHeight):0):t.has("compact")&&(this._viewport.scrollTop=this._top/this._shownRowHeight*this._rowHeight)}updated(t){this._shownRowHeight=this._rowHeight;const e=this._scroller;e&&(this._viewport.attach(e),t.has("viewKey")||t.has("remember")||t.has("compact")?this._scrollTo(e,this._viewport.scrollTop):this._pendingTop!==void 0&&(t.has("rows")||t.has("loading"))&&this._scrollTo(e,this._pendingTop),this.reveal!==void 0&&(t.has("reveal")||t.has("viewKey"))&&this._revealRow(e,this.rows.findIndex(s=>s.kind==="track"&&s.track.id===this.reveal)),this._revealOpen(e))}_revealOpen(t){if(this.open===void 0){this._openShown=void 0;return}const e=`${this.viewKey}
${this.open}`;if(e===this._openShown&&!(this.loading&&!this._handScrolled))return;const s=this.rows.findIndex(i=>i.kind==="folder"&&i.folder.key===this.open);s!==-1&&(this._openShown=e,this._revealRow(t,s))}_scrollTo(t,e){t.scrollTop=e;const s=e>0&&(this.loading||this.rows.length===0&&t.scrollTop<e-1);this._pendingTop=s?e:void 0,this._viewport.handleScroll()}_revealRow(t,e){if(e===-1)return;const s=this._rowHeight,i=e*s,n=t.clientHeight;i>=t.scrollTop&&i+s<=t.scrollTop+n||(this._pendingTop=void 0,t.scrollTop=Math.max(0,i-(n-s)/2),this._viewport.handleScroll())}_saveScroll(){this._shown?.remember&&Zd.set(this._shown.key,this._top/this._shownRowHeight)}get _top(){return this._pendingTop??this._viewport.scrollTop}get _rowHeight(){return this.compact?Po.compact:Po.regular}_handleScroll(){this._scroller&&Math.abs(this._scroller.scrollTop-this._viewport.scrollTop)>1&&(this._handScrolled=!0,this._pendingTop=void 0),this._viewport.handleScroll()}_handleClick(t){const e=t.target;if(t.defaultPrevented||e.closest("ms-item-actions, ms-list-actions"))return;const s=e.closest(".ms-row");if(s)if(s.dataset.href){if(t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0)return;t.preventDefault(),il(s.dataset.href,this.levelsUp)}else s.dataset.track&&Dl(s.dataset.track,this.stay?{stay:!0}:{from:"folder"})}_renderRow(t,e,s,i){switch(t.kind){case"folder":return this._renderFolder(t.folder,e);case"track":return this._renderTrack(t.track,e,t.track.id===s,i);case"heading":return this._renderHeading(t,e)}}_renderHeading(t,e){return c`
            <div class="ms-row rl-row rl-nowrap rl-gap-m rl-padding-x-l ms-row--heading" role="listitem" aria-posinset=${e} aria-setsize=${this.rows.length}>
                <span class="ms-row-heading rl-text-truncate">${t.title}</span>
                ${t.detail?c`<span class="rl-text-m ms-text-muted">${t.detail}</span>`:$}
            </div>
        `}_renderFolder(t,e){const s=Qe(t.path),i=t.key===this.open;return c`
            <div class="ms-row rl-row rl-nowrap rl-gap-m rl-padding-x-l ${T({"ms-row--open":i})}" data-href=${s} role="listitem" aria-posinset=${e} aria-setsize=${this.rows.length} aria-current=${i?"true":$}>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class="ms-row-lead ms-row-icon ms-row-icon--folder">${Bi}</span>
                    <a class="ms-row-main rl-text-truncate rl-width-fill" href=${Vt(s)}>${t.name}</a>
                </div>
                <span class="ms-row-meta rl-row rl-nowrap rl-gap-xs rl-text-m ms-text-muted">
                    ${n6(t.trackCount,this.compact||this.narrow)}
                    <span class="ms-row-icon">${$e}</span>
                </span>
                <ms-list-actions .list=${{kind:"library",folder:[...t.path]}} label=${t.name}></ms-list-actions>
            </div>
        `}_renderTrack(t,e,s,i){const n=s?c`<span class="ms-row-icon ms-now-icon ${T({"ms-now-icon--playing":i})}">${yi}</span>`:c`<span class="ms-row-icon ms-row-icon--play">${Ls}</span>`,r=c`<ms-item-actions show="more" .ref=${ct(t.id)} label=${t.title}></ms-item-actions>`,o=T({"ms-row--current":s}),a={posinset:e,setsize:this.rows.length};return this.narrow?c`
                <div class="ms-row rl-row rl-nowrap rl-gap-m rl-padding-x-l ${o}" data-track=${t.id} title=${t.path} role="listitem" aria-posinset=${a.posinset} aria-setsize=${a.setsize} aria-current=${s?"true":$}>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <span class="ms-row-lead rl-row rl-nowrap">${n}</span>
                        <button class="ms-row-main rl-text-truncate rl-width-fill">${t.title}</button>
                    </div>
                    ${r}
                </div>
            `:this.compact?c`
                <div class="ms-row rl-row rl-nowrap rl-gap-m rl-padding-x-l ${o}" data-track=${t.id} title=${t.path} role="listitem" aria-posinset=${a.posinset} aria-setsize=${a.setsize} aria-current=${s?"true":$}>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <span class="ms-row-lead rl-row rl-nowrap">${n}</span>
                        <div class="rl-column rl-width-fill">
                            <button class="ms-row-main rl-text-truncate">${t.title}</button>
                            <span class="rl-text-s rl-text-truncate ms-text-muted">${[t.artist,We(t.durationSec)].filter(Boolean).join(" · ")}</span>
                        </div>
                    </div>
                    ${r}
                </div>
            `:c`
            <div class="ms-row rl-row rl-nowrap rl-gap-m rl-padding-x-l ${o}" data-track=${t.id} title=${t.path} role="listitem" aria-posinset=${a.posinset} aria-setsize=${a.setsize} aria-current=${s?"true":$}>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class="ms-row-lead rl-row rl-nowrap rl-gap-s">
                        ${n}
                        <span class="ms-row-number rl-text-m ms-text-muted">${i6(t)}</span>
                    </span>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <button class="ms-row-main rl-text-truncate rl-width-fill">${t.title}</button>
                        <span class="rl-text-truncate rl-width-fill ms-text-muted">${t.artist??"–"}</span>
                    </div>
                </div>
                <div class="rl-row rl-nowrap rl-gap-m">
                    <span class="ms-row-time rl-text-m ms-text-muted">${We(t.durationSec)}</span>
                    ${r}
                </div>
            </div>
        `}render(){const t=this._currentId.value,e=this._status.value==="playing",s=this._rowHeight,{first:i,end:n}=this._viewport.range,r=this.rows.slice(i,n);return c`
            <div
                class="ms-folder-view rl-column ${T({"ms-rows--compact":this.compact,"ms-rows--narrow":this.narrow})}"
                style=${K({"--ms-row-h":`${s}px`})}
            >
                <div class="ms-row-scroller rl-height-fill" @scroll=${this._handleScroll} @click=${this._handleClick}>
                    <div class="ms-row-spacer" style=${K({height:`${this.rows.length*s}px`})}>
                        <div class="ms-row-window" role="list" style=${K({transform:`translateY(${i*s}px)`})}>
                            ${kt(r,s6,(o,a)=>this._renderRow(o,i+a+1,t,e))}
                        </div>
                    </div>
                </div>
            </div>
        `}};At([f({attribute:!1})],vt.prototype,"rows",2);At([f({type:Boolean})],vt.prototype,"compact",2);At([f({type:Boolean})],vt.prototype,"narrow",2);At([f({attribute:"view-key"})],vt.prototype,"viewKey",2);At([f({type:Boolean})],vt.prototype,"remember",2);At([f({type:Boolean})],vt.prototype,"stay",2);At([f()],vt.prototype,"reveal",2);At([f()],vt.prototype,"open",2);At([f({type:Number,attribute:"levels-up"})],vt.prototype,"levelsUp",2);At([f({type:Boolean})],vt.prototype,"loading",2);At([z(".ms-row-scroller")],vt.prototype,"_scroller",2);vt=At([E("ms-folder-view")],vt);var r6=Object.getOwnPropertyDescriptor,o6=(t,e,s,i)=>{for(var n=i>1?void 0:i?r6(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=o(n)||n);return n};const a6={network:"Couldn’t reach Dropbox to list your music. Check your connection.","rate-limited":"Dropbox is busy right now. Try again in a minute."},l6={"missing-scope":"Reading tags needs the files.content.read permission. Enable it in the Dropbox App Console, then disconnect and connect again."};let Jd=class extends M{constructor(){super(...arguments),this._scan=new x(this,zr),this._tags=new x(this,Hp),this._tagError=new x(this,Wy)}_handleRefresh(){m.dispatch(ne())}_handleRetryTags(){m.dispatch(ga())}render(){return c`${this._renderScan()}${this._renderTags(this._tags.value)}`}_renderScan(){const t=this._scan.value;return t.status==="scanning"?c`
                <div class="rl-row rl-gap-s rl-padding-x-l rl-padding-y-s rl-text-m ms-text-muted" role="status">
                    <wa-spinner></wa-spinner>
                    Listing your ${Ve} folder… ${t.listed.toLocaleString()} MP3s so far
                </div>
            `:t.status==="error"?c`
                <div class="ms-notice ms-notice--danger rl-row rl-justify-between rl-gap-m rl-padding-m rl-radius-m ms-library-alert" role="alert">
                    <span>${(t.error&&a6[t.error])??"Something went wrong listing your music."}</span>
                    <wa-button size="s" @click=${this._handleRefresh}>Try again</wa-button>
                </div>
            `:$}_renderTags(t){if(t.pending>0)return c`
                <div class="rl-row rl-gap-s rl-padding-x-l rl-padding-y-s rl-text-m ms-text-muted" role="status">
                    <wa-spinner></wa-spinner>
                    Reading tags ${(t.total-t.pending).toLocaleString()} / ${t.total.toLocaleString()}
                </div>
            `;if(t.failed>0){const e=this._tagError.value,s=e&&l6[e],i=`${t.failed.toLocaleString()} ${t.failed===1?"file":"files"}`;return c`
                <div class="ms-notice rl-row rl-justify-between rl-gap-m rl-padding-m rl-radius-m ms-library-alert" role="status">
                    <span>${s??`Couldn’t read the tags of ${i}. Their names come from the file names.`}</span>
                    ${s?$:c`<wa-button size="s" @click=${this._handleRetryTags}>Try again</wa-button>`}
                </div>
            `}return $}};Jd=o6([E("ms-scan-status")],Jd);var c6=Object.defineProperty,d6=Object.getOwnPropertyDescriptor,Ur=(t,e,s,i)=>{for(var n=i>1?void 0:i?d6(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&c6(e,s,n),n};let xi=class extends M{constructor(){super(...arguments),this.folder=[],this.embedded=!1,this._index=new x(this,Us),this._total=new x(this,Up),this._scan=new x(this,zr),this._connection=new x(this,Kt),this._compact=new is(this,Di),this._columnsWidth=0}connectedCallback(){super.connectedCallback(),this._connection.value==="connected"&&m.dispatch(mi()),this.hasUpdated&&this._followColumns(!1)}disconnectedCallback(){super.disconnectedCallback(),this._columnsSize?.disconnect(),this._observedColumns=void 0}updated(t){this._followColumns(t.has("folder")),this._connection.value==="connected"&&m.dispatch(mi());const e=pe(this.folder),s=this._index.value;if(this._scan.value.status!=="done"||!e||s.nodes.has(e))return;const i=Is(Ae());if(i?.page!=="library"||i.source!=="dropbox"||pe(i.folder)!==e)return;const n=$w(s,e);Pi(Qe(n.path),this.folder.length-n.path.length)}_followColumns(t){const e=this._columns;if(e!==this._observedColumns){this._columnsSize??=new ResizeObserver(([s])=>this._handleColumnsResize(s)),this._columnsSize.disconnect(),this._columnsWidth=0,e&&this._columnsSize.observe(e),this._observedColumns=e;return}t&&this._showOpenColumn(matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth")}_handleColumnsResize(t){const e=t.contentRect.width;e!==this._columnsWidth&&(this._columnsWidth=e,this._showOpenColumn("instant"))}_showOpenColumn(t){const e=this._columns;e?.scrollTo({left:e.scrollWidth,behavior:t})}_handleRefresh(){m.dispatch(ne())}render(){if(this._scan.value.status==="done"&&this._total.value===0)return this._renderEmpty();const t=pe(this.folder),e=this._index.value.nodes.get(t),s=this._compact.matches,i=this._scan.value.status==="scanning";return c`
            <div class="ms-library rl-column">
                ${A(!this.embedded,()=>this._renderHeader(e))}
                <ms-scan-status></ms-scan-status>
                ${s?c`<ms-folder-view class="rl-height-fill" .rows=${this._rows(e)} compact ?loading=${i} view-key=${t} remember></ms-folder-view>`:this._renderColumns(i)}
            </div>
        `}_renderColumns(t){const e=this._index.value,s=this.folder.length,i=Array.from({length:s+1},(n,r)=>this.folder.slice(0,r));return c`
            <div class="ms-columns rl-row rl-nowrap-scroll rl-height-fill" style=${K({"--ms-parent-columns":String(s)})}>
                ${kt(i,n=>pe(n),(n,r)=>{const o=pe(n),a=r===s;return c`
                        <ms-folder-view
                            class="ms-column rl-height-fill ${T({"ms-column--last":a})}"
                            .rows=${this._rows(e.nodes.get(o))}
                            .open=${a?void 0:pe(this.folder.slice(0,r+1))}
                            .levelsUp=${s-r}
                            ?narrow=${!a}
                            ?loading=${t}
                            view-key=${o}
                            remember
                        ></ms-folder-view>
                    `})}
            </div>
        `}_rows(t){return t?[...t.folders.map(e=>({kind:"folder",folder:e})),...t.tracks.map(e=>({kind:"track",track:e}))]:[]}_renderHeader(t){const e=this.folder.length===0,s=t?.path??this.folder,i=s.at(-1)??"Dropbox",n=s.at(-2)??"Dropbox";return xt({back:e?void 0:{label:n,path:Qe(this.folder.slice(0,-1))},title:i,menu:t&&t.trackCount>0?{kind:"library",folder:[...t.path]}:void 0})}_renderEmpty(){return c`
            <section class="rl-column rl-gap-l rl-width-m rl-center-self rl-padding-x-l rl-padding-y-2xl">
                <h1 class="rl-text-xl rl-font-bold">Your ${Ve} folder is ready</h1>
                <p class="ms-text-muted">
                    Put MP3s in <strong>Dropbox › Apps › ${Ve}</strong> (the folder Dropbox created for ${ye}),
                    in whatever folders you like, then refresh.
                </p>
                <ul class="rl-column rl-gap-xs ms-text-muted ms-empty-list">
                    <li>On the Dropbox website: open the folder and drag files in, or use Upload.</li>
                    <li>Already in your Dropbox: select the files, then ⋯ › Copy or Move to Apps › ${Ve}.</li>
                    <li>With the Dropbox app on this Mac: drag them into the folder in Finder.</li>
                </ul>
                <div>
                    <wa-button variant="brand" @click=${this._handleRefresh}>Refresh</wa-button>
                </div>
            </section>
        `}};Ur([f({attribute:!1})],xi.prototype,"folder",2);Ur([f({type:Boolean})],xi.prototype,"embedded",2);Ur([z(".ms-columns")],xi.prototype,"_columns",2);xi=Ur([E("ms-dropbox-source")],xi);var u6=Object.defineProperty,h6=Object.getOwnPropertyDescriptor,pm=(t,e,s,i)=>{for(var n=i>1?void 0:i?h6(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&u6(e,s,n),n};const p6=[{label:"+ Add music",run:fr}];let La=class extends M{constructor(){super(...arguments),this.route={page:"library"},this._connection=new x(this,Kt),this._error=new x(this,Wh),this._resumesOnline=new x(this,im),this._justConnected=new x(this,hw),this._total=new x(this,Up),this._handleRouteChange=()=>{this.requestUpdate()}}connectedCallback(){super.connectedCallback(),window.addEventListener("popstate",this._handleRouteChange)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("popstate",this._handleRouteChange)}updated(){this.route.source===void 0&&this._connection.value==="connected"&&!this._underPanel()&&H(Qe([]),{replace:!0})}_underPanel(){const t=Is(Ae());return t!==void 0&&he(t)}_handleDismissNote(){m.dispatch(cw())}render(){const{route:t}=this,e=this._connection.value==="connected",s=!e||t.source===void 0||t.folder.length===0;return c`
            <div class="ms-library rl-column">
                ${A(s,()=>xt({title:"Library",menu:e&&this._total.value>0?{kind:"library",folder:[]}:void 0}))}
                ${A(this._justConnected.value,()=>this._renderConnectedNote())}
                ${this._renderBody(t,s)}
            </div>
        `}_renderConnectedNote(){return c`
            <div class="ms-notice ms-connected-note rl-row rl-nowrap rl-gap-m rl-padding-m rl-radius-m" role="status">
                <span class="rl-text-m rl-width-fill">Dropbox connected. Your MP3s are in Library, and your playlists and stations now sync.</span>
                <button class="ms-icon-btn" aria-label="Dismiss" @click=${this._handleDismissNote}>${Ut}</button>
            </div>
        `}_renderBody(t,e){const s=this._connection.value;return s==="connected"&&t.source==="dropbox"?c`<ms-dropbox-source class="rl-height-fill" .folder=${t.folder} ?embedded=${e}></ms-dropbox-source>`:s==="restoring"||s==="connected"?c`
                <div class="rl-column rl-align-center rl-padding-y-2xl" role="status" aria-label="Loading">
                    <wa-spinner class="ms-page-spinner"></wa-spinner>
                </div>
            `:this._renderNotConnected()}_renderNotConnected(){const t=this._connection.value==="error"?this._error.value:void 0;return c`
            <div class="rl-column rl-gap-l rl-padding-y-m rl-height-fill rl-scroll">
                ${this._resumesOnline.value?c`<div class="ms-notice ms-radio-notice rl-padding-m rl-radius-m" role="status">${nm}</div>`:A(t,e=>c`
                        <div class="ms-notice ms-notice--danger ms-radio-notice rl-padding-m rl-radius-m" role="alert">${rm(e)}</div>
                    `)}
                ${ns("No music in your library",p6)}
            </div>
        `}};pm([f({attribute:!1})],La.prototype,"route",2);La=pm([E("ms-library-page")],La);const f6={"invalid-url":"That isn’t a web link. Paste the stream’s address, starting with http:// or https://.","playlist-unreadable":"Couldn’t open this playlist file: its server doesn’t let other sites read it. Open the link yourself and paste the stream address from inside it.","playlist-empty":"This playlist file doesn’t name a stream.",insecure:"This stream only works over plain http://, which browsers block on a secure page like this one, so it can’t be added. Look for an https:// address for the station.",unplayable:"Couldn’t play this stream here. It may be offline, in a format this browser can’t play, or not a stream at all."},m6="Couldn’t connect to this station. It may be offline, or its stream may not play in this browser. Press play to try again.";function fm(t){switch(t.status){case"error":return"Couldn’t connect to this station";case"loading":return t.stationReconnects>0?"Reconnecting…":"Connecting…";default:return"Live radio"}}function mm(t){switch(t){case"checking":return"Checking that it plays here…";case"failed":return"Doesn’t play here";default:return}}var v6=Object.defineProperty,g6=Object.getOwnPropertyDescriptor,vm=(t,e,s,i)=>{for(var n=i>1?void 0:i?g6(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&v6(e,s,n),n};let Aa=class extends M{constructor(){super(...arguments),this.large=!1,this._status=new x(this,Vs)}_handleClick(){m.dispatch(Or())}render(){const t=this._status.value,e=t==="playing";return c`
            <button class="ms-play-btn" @click=${this._handleClick} aria-label=${e?"Pause":"Play"}>
                ${t==="loading"?c`<wa-spinner></wa-spinner>`:e?s_:Ls}
            </button>
        `}};vm([f({type:Boolean,reflect:!0})],Aa.prototype,"large",2);Aa=vm([E("ms-play-button")],Aa);var w6=Object.defineProperty,y6=Object.getOwnPropertyDescriptor,Nl=(t,e,s,i)=>{for(var n=i>1?void 0:i?y6(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&w6(e,s,n),n};let Kn=class extends M{constructor(){super(...arguments),this._player=new x(this,Ns)}_handleInput(t){this._dragPosition=t.target.value}_handleCommit(t){const e=t.target.value;this._dragPosition=void 0,m.dispatch(pa(e))}render(){const t=this._player.value,e=t.duration??this.fallbackDuration,s=this._dragPosition??t.position;return c`
            <div class="rl-row rl-nowrap rl-gap-m">
                <span class="ms-player-time rl-text-s ms-text-muted">${We(s)}</span>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <wa-slider
                        class="ms-progress rl-width-fill"
                        label="Seek"
                        min="0"
                        max=${e??0}
                        step="0.1"
                        .value=${s}
                        .valueFormatter=${We}
                        ?disabled=${!e}
                        @input=${this._handleInput}
                        @change=${this._handleCommit}
                    ></wa-slider>
                    <span class="ms-player-time rl-text-s ms-text-muted">${We(e)}</span>
                </div>
            </div>
        `}};Nl([f({type:Number})],Kn.prototype,"fallbackDuration",2);Nl([D()],Kn.prototype,"_dragPosition",2);Kn=Nl([E("ms-seek-bar")],Kn);var b6=Object.defineProperty,_6=Object.getOwnPropertyDescriptor,Ys=(t,e,s,i)=>{for(var n=i>1?void 0:i?_6(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&b6(e,s,n),n};let rs=class extends M{constructor(){super(...arguments),this.seed="",this.station=!1,this.video=!1,this._failed=!1}willUpdate(t){t.has("icon")&&(this._failed=!1)}_handleError(){this._failed=!0}render(){const t=this.video&&this.icon&&!this._failed?c`<img class="ms-cover-img" src=${this.icon} alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" @error=${this._handleError}>`:void 0;return c`
            <span class="ms-cover-tile rl-frame" style=${K({"--cover-hue":String(ly(this.seed))})} aria-hidden="true">
                ${t??(this.station?zl:this.video?qf:yi)}
            </span>
        `}};Ys([f()],rs.prototype,"seed",2);Ys([f({type:Boolean})],rs.prototype,"station",2);Ys([f({type:Boolean})],rs.prototype,"video",2);Ys([f()],rs.prototype,"icon",2);Ys([D()],rs.prototype,"_failed",2);rs=Ys([E("ms-cover-tile")],rs);var x6=Object.defineProperty,$6=Object.getOwnPropertyDescriptor,gm=(t,e,s,i)=>{for(var n=i>1?void 0:i?$6(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&x6(e,s,n),n};const C6=4,k6=200;function S6(t){switch(t.kind){case"track":return t.track.title;case"station":return t.station.name;case"video":return t.video.title}}let Ta=class extends M{constructor(){super(...arguments),this._now=new x(this,le),this._player=new x(this,Ns),this._order=new x(this,Hs)}updated(){if(!this.isConnected)return;const t=this._videoFrame??void 0;t!==this._docked&&(this._docked&&ei().undock(this._docked),this._docked=t,t&&ei().dock(t))}disconnectedCallback(){super.disconnectedCallback(),this._docked&&ei().undock(this._docked),this._docked=void 0}_handleOpen(){H(He("player"))}_handleClose(){m.dispatch(pf())}_handlePrevious(){m.dispatch(Fr())}_handleNext(){m.dispatch(gi())}_handlePointerDown(t){!t.isPrimary||t.button!==0||t.target.closest("button")||(t.currentTarget.setPointerCapture(t.pointerId),this._drag={pointerId:t.pointerId,x:t.clientX,y:t.clientY,from:this.getBoundingClientRect(),moved:!1})}_handlePointerMove(t){const e=this._drag;if(e?.pointerId!==t.pointerId)return;const s=t.clientX-e.x,i=t.clientY-e.y;if(!e.moved&&Math.hypot(s,i)<C6)return;e.moved=!0;const{from:n}=e,r=Math.min(Math.max(s,-n.left),window.innerWidth-n.right),o=Math.min(Math.max(i,-n.top),window.innerHeight-n.bottom);this.style.transform=`translate(${r}px, ${o}px)`}_handlePointerUp(t){const e=this._drag;if(e?.pointerId!==t.pointerId||(this._drag=void 0,!e.moved))return;const s=this.getBoundingClientRect();this.style.removeProperty("transform");const i=(this.parentElement??document.documentElement).getBoundingClientRect(),n=s.top+s.height/2<i.top+i.height/2?"top":"bottom";m.dispatch(El(n)),this._settle(s)}_settle(t){window.matchMedia("(prefers-reduced-motion: reduce)").matches||requestAnimationFrame(()=>{const e=this.getBoundingClientRect(),s=`translate(${t.left-e.left}px, ${t.top-e.top}px)`;this.animate([{transform:s},{transform:"none"}],{duration:k6,easing:"cubic-bezier(0.2, 0, 0, 1)"})})}render(){const t=this._now.value;if(!t)return $;const e=S6(t),s=t.kind==="video"&&this._player.value.status==="error";return c`
            <section class="ms-box rl-column" aria-label="Now playing">
                <div
                    class="ms-box-strip rl-row rl-nowrap rl-gap-xs"
                    @pointerdown=${this._handlePointerDown}
                    @pointermove=${this._handlePointerMove}
                    @pointerup=${this._handlePointerUp}
                    @pointercancel=${this._handlePointerUp}
                >
                    ${s?c`<span class="ms-box-title ms-box-error rl-text-s rl-font-bold rl-text-truncate rl-width-fill" role="alert" title=${e}>Couldn’t play this video</span>`:c`<span class="ms-box-title rl-text-s rl-font-bold rl-text-truncate rl-width-fill" title=${e}>${e}</span>`}
                    <button class="ms-icon-btn ms-box-btn" aria-label="Open the Player" title="Open the Player" @click=${this._handleOpen}>${u_}</button>
                    <button class="ms-icon-btn ms-box-btn" aria-label="Pause and close" title="Pause and close" @click=${this._handleClose}>${Ut}</button>
                </div>
                <div class="ms-box-frame">${this._renderFrame(t)}</div>
            </section>
        `}_renderFrame(t){switch(t.kind){case"track":{const{track:e}=t,s=this._player.value.status==="error";return this._renderFile(ct(e.id),e.title,e.album??e.folder,[op(e),s?void 0:rp(e)],s?"Couldn’t play this track":void 0,e.durationSec)}case"station":return this._renderStation(t.station.ref,t.station.name,t.station.subtitle);case"video":return this._renderVideo(t.video.thumbnail)}}_renderFile(t,e,s,i,n,r){const{next:o}=this._order.value;return c`
            <div class="ms-box-card rl-column rl-nowrap rl-justify-between">
                <div class="rl-row rl-nowrap rl-gap-s">
                    <ms-cover-tile class="ms-cover" .seed=${s}></ms-cover-tile>
                    <div class="ms-box-text rl-column rl-width-fill">
                        ${i.filter(Boolean).map(a=>c`<span class="rl-text-s rl-text-truncate ms-text-muted">${a}</span>`)}
                        ${A(n,()=>c`<span class="rl-text-s rl-text-truncate ms-box-error" role="alert">${n}</span>`)}
                    </div>
                </div>
                <ms-seek-bar class="ms-box-seek" .fallbackDuration=${r}></ms-seek-bar>
                <div class="rl-row rl-nowrap rl-justify-center rl-gap-s">
                    <button class="ms-icon-btn ms-box-skip" @click=${this._handlePrevious} aria-label="Previous track">${Ol}</button>
                    <ms-play-button></ms-play-button>
                    <button class="ms-icon-btn ms-box-skip" @click=${this._handleNext} ?disabled=${!o} aria-label="Next track">${Il}</button>
                </div>
                ${this._renderActions(t,e)}
            </div>
        `}_renderStation(t,e,s){const i=this._player.value,n=i.status==="error";return c`
            <div class="ms-box-card rl-column rl-nowrap rl-justify-between">
                <div class="rl-row rl-nowrap rl-gap-s">
                    <ms-cover-tile class="ms-cover" station .seed=${e}></ms-cover-tile>
                    <div class="ms-box-text rl-column rl-width-fill">
                        <span class="rl-row rl-nowrap rl-gap-xs">
                            ${A(i.status==="playing",()=>c`<span class="ms-live-badge rl-text-s rl-font-bold rl-text-uppercase">Live</span>`)}
                            <span class=${n?"rl-text-s rl-text-truncate ms-box-error":"rl-text-s rl-text-truncate ms-text-muted"} role=${n?"alert":"status"}>${fm(i)}</span>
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
        `}};gm([z(".ms-box-video")],Ta.prototype,"_videoFrame",2);Ta=gm([E("ms-player-box")],Ta);function wm(t,e,s){return c`
        <p role="alert">Clear all your recent plays? This can’t be undone.</p>
        <div class="rl-row rl-gap-m">
            <wa-button size=${s} @click=${t}>Cancel</wa-button>
            <wa-button size=${s} variant="danger" @click=${e}>Clear recent plays</wa-button>
        </div>
    `}const L6={"playback-failed":"Couldn’t play this file. It may be damaged or not really an MP3.","missing-scope":"Playing needs the files.content.read permission. Enable it in the Dropbox App Console, then disconnect and connect again.",network:"Couldn’t reach Dropbox. Check your connection, then press play.","rate-limited":"Dropbox is busy right now. Press play again in a minute."},A6={"video-unavailable":"This video isn’t available any more. It may have been removed or made private.","video-embedding-blocked":"This video’s owner doesn’t allow it to play outside YouTube. You can still open it there.","playback-failed":"Couldn’t play this video. YouTube’s player may be blocked or offline. Press play to try again."},ym="Something went wrong. Press play to try again.";function Vl(t,e,s,i){return c`
        <div class="ms-now-title-row rl-row rl-nowrap rl-gap-s">
            <h2 class="ms-now-title rl-text-m rl-text-truncate rl-width-fill">
                <span class="rl-font-bold">${t}</span>${e?c`<span class="ms-text-muted"> · ${e}</span>`:$}
            </h2>
            ${i??$}
            <ms-item-actions class="ms-now-actions" .ref=${s} label=${t}></ms-item-actions>
        </div>
    `}function bm(t){return c`
        <button
            class="ms-icon-btn ms-shuffle-btn ${T({"ms-shuffle-btn--on":t})}"
            aria-label="Shuffle"
            aria-pressed=${t?"true":"false"}
            title=${t?"Shuffle is on":"Shuffle"}
            @click=${T6}
        >${Yf}</button>
    `}function T6(){m.getState().player.shuffle?m.dispatch(Op()):m.dispatch(Of())}var E6=Object.defineProperty,P6=Object.getOwnPropertyDescriptor,jl=(t,e,s,i)=>{for(var n=i>1?void 0:i?P6(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&E6(e,s,n),n};const Qd="ms-volume-popup";let Wn=class extends M{constructor(){super(...arguments),this._player=new x(this,Ns),this._open=!1,this._handleOutsidePointer=t=>{t.composedPath().includes(this)||this._setOpen(!1)},this._handleKeydown=t=>{if(t.key!=="Escape")return;const e=this.contains(document.activeElement);this._setOpen(!1),e&&this._speaker?.focus()}}disconnectedCallback(){super.disconnectedCallback(),this._setOpen(!1)}_setOpen(t){this._open=t,t?(document.addEventListener("pointerdown",this._handleOutsidePointer,!0),document.addEventListener("keydown",this._handleKeydown)):(document.removeEventListener("pointerdown",this._handleOutsidePointer,!0),document.removeEventListener("keydown",this._handleKeydown))}_handleToggle(){this._setOpen(!this._open)}_handleVolumeInput(t){m.dispatch(Tp(t.target.value))}_handleMute(){m.dispatch(Ep())}render(){const t=this._player.value,e=t.muted||t.volume===0,s=e?n_:i_;return c`
            <div class="ms-volume-anchor">
                <button
                    class="ms-icon-btn ms-volume-btn"
                    aria-label="Volume"
                    aria-expanded=${this._open?"true":"false"}
                    aria-controls=${Qd}
                    @click=${this._handleToggle}
                >${s}</button>
                ${A(this._open,()=>c`
                    <div id=${Qd} class="ms-volume-popup rl-row rl-nowrap rl-gap-s rl-padding-x-s rl-padding-y-xs">
                        <button class="ms-icon-btn" @click=${this._handleMute} aria-label=${e?"Unmute":"Mute"}>${s}</button>
                        <wa-slider
                            class="ms-volume"
                            label="Volume"
                            min="0"
                            max="1"
                            step="0.01"
                            .value=${t.muted?0:t.volume}
                            .valueFormatter=${R6}
                            @input=${this._handleVolumeInput}
                        ></wa-slider>
                    </div>
                `)}
            </div>
        `}};jl([D()],Wn.prototype,"_open",2);jl([z(".ms-volume-btn")],Wn.prototype,"_speaker",2);Wn=jl([E("ms-volume-control")],Wn);function R6(t){return`${Math.round(t*100)}%`}var M6=Object.defineProperty,O6=Object.getOwnPropertyDescriptor,_m=(t,e,s,i)=>{for(var n=i>1?void 0:i?O6(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&M6(e,s,n),n};let Ea=class extends M{constructor(){super(...arguments),this.compact=!1,this._player=new x(this,Ns),this._track=new x(this,js),this._order=new x(this,Hs),this._shuffle=new x(this,Ir)}_handlePrevious(){m.dispatch(Fr())}_handleNext(){m.dispatch(gi())}render(){const t=this._track.value;if(!t)return $;const e=this._player.value,s=e.status==="error"?L6[e.error??"playback-failed"]??ym:void 0,{next:i}=this._order.value,n=this._shuffle.value!==void 0;return c`
            <section class="ms-now rl-column rl-gap-s ${T({"ms-now--compact":this.compact})}" aria-label="Now playing">
                <div class="ms-now-panel ms-now-cover ms-cover rl-column">
                    <ms-cover-tile class="rl-height-fill" .seed=${t.album??t.folder}></ms-cover-tile>
                    <div class="ms-now-controls rl-column rl-gap-xs rl-padding-x-m rl-padding-y-s">
                        <ms-seek-bar class="ms-now-meter" .fallbackDuration=${t.durationSec}></ms-seek-bar>
                        <div class="ms-now-transport rl-grid rl-gap-s">
                            ${bm(n)}
                            <div class="rl-row rl-nowrap rl-gap-l">
                                <button class="ms-icon-btn ms-skip-btn" @click=${this._handlePrevious} aria-label="Previous track">${Ol}</button>
                                <ms-play-button large></ms-play-button>
                                <button class="ms-icon-btn ms-skip-btn" @click=${this._handleNext} ?disabled=${!i} aria-label="Next track">${Il}</button>
                            </div>
                            ${A(!this.compact,()=>c`<ms-volume-control></ms-volume-control>`)}
                        </div>
                    </div>
                </div>
                ${Vl(t.title,op(t),ct(t.id))}
                ${A(s,()=>c`<div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${s}</div>`)}
            </section>
        `}};_m([f({type:Boolean})],Ea.prototype,"compact",2);Ea=_m([E("ms-now-playing")],Ea);const I6=["shuffle","playlist","folder","stations","videos","artist","channel","similar","playlists","favorites","recent"],z6={track:["folder","artist","playlists","favorites","recent"],video:["folder","videos","channel","playlists","favorites","recent"],station:["stations","similar","favorites","recent"]},F6={track:"folder",video:"videos",station:"stations"};function Pa(t,{shuffled:e=!1,playlist:s=!1}={}){const i=z6[t];return t==="station"||!e&&!s?i:[...e?["shuffle"]:[],...s?["playlist"]:[],...i]}function D6(t){return F6[t]}function tu(t,e,s={}){const i=Pa(e,s);return i.includes(t)?t:i[0]}const xm="ms.sense.tab",eu="ms.sense.shuffle",su="folder";function B6(t){return I6.some(e=>e===t)}function N6(t){try{const e=t.getItem(xm);return B6(e)?e:su}catch{return su}}function V6(t,e){try{t.setItem(xm,e)}catch{}}const iu=new WeakMap;function j6(t,e){if(iu.get(t)===e)return!1;iu.set(t,e);try{if(t.getItem(eu)===e)return!1;t.setItem(eu,e)}catch{}return!0}let nu;function U6(t){return nu===t?!1:(nu=t,!0)}function $i(t){return{kind:"playlist",playlistId:t.id}}function $m(t){return mt(t)?"favorites":"playlist"}function H6(t,e){return t.find(e)}function ru(t){if(t.available)switch(t.kind){case"track":return Qe(t.track.folder?t.track.folder.split("/"):[]);case"video":return gs(Tr(t.video.artist));case"station":return li()}switch(q(t.ref)?.kind){case"video":return gs();case"station":return li();default:return}}function Cm(t){switch(t){case"not-connected":return"Dropbox is not connected";case"loading":return"Loading your library…";case"load-failed":return"Couldn’t load your library";case"not-in-library":return"No longer in your library";case"station-removed":return"Station removed";case"video-removed":return"Video removed"}}function Ul(t,e={}){const{currentStationRef:s,status:i}=m.getState().player;t===s&&(i==="playing"||i==="loading")||m.dispatch(It({ref:t,context:e.context??null,from:e.from})),e.stay||H("/player")}function km(t,e={}){const{currentVideoRef:s,status:i}=m.getState().player;t===s&&i!=="error"||m.dispatch(xe({ref:t,context:e.context??null,from:e.from})),e.stay||H("/player")}var Y6=Object.defineProperty,q6=Object.getOwnPropertyDescriptor,Bt=(t,e,s,i)=>{for(var n=i>1?void 0:i?q6(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&Y6(e,s,n),n};function K6(t){const e=q(t)?.kind;return e==="station"||e==="video"?e:"track"}const ii={regular:52,compact:60},Ui=N([t=>t.library.tracks.entities,t=>t.library.scan.status,t=>t.connection.status,t=>t.radio.stations,t=>t.radio.found,t=>t.radio.failed,t=>t.radio.checking,Wt],(...t)=>t);let St=class extends M{constructor(){super(...arguments),this.items=[],this.compact=!1,this.stay=!1,this.search=!1,this.windowed=!1,this._viewport=new Fl(this,()=>({count:this.items.length,rowHeight:this._rowHeight})),this._inputs=new x(this,Ui),this._currentTrackId=new x(this,Sl),this._currentStationRef=new x(this,Ip),this._currentVideoRef=new x(this,Yy),this._status=new x(this,Vs)}get _rowHeight(){return this.compact?ii.compact:ii.regular}updated(t){const e=this._scroller;if(!e)return;const s=this._viewport.height===0;this._viewport.attach(e),(s||t.has("reveal"))&&this._revealItem(e)}_revealItem(t){const e=this.reveal===void 0?-1:this.items.findIndex(r=>r.ref===this.reveal);if(e===-1)return;const s=this._rowHeight,i=e*s,n=t.clientHeight;i>=t.scrollTop&&i+s<=t.scrollTop+n||(t.scrollTop=Math.max(0,i-(n-s)/2),this._viewport.handleScroll())}_handleScroll(){this._viewport.handleScroll()}_handleClick(t){const e=t.target;if(e.closest("ms-item-actions"))return;const s=e.closest(".ms-row")?.dataset.ref;if(!s)return;const i=m.getState(),n=rt(i,s);if(e.closest(".ms-row-go")){const l=ru(n);l&&H(l,{reveal:s});return}if(!n.available)return;const r=this.context===void 0?{kind:"list",refs:this.items.map(l=>l.ref)}:this.context??void 0,o=this.stay||this.search,a=this.stay?void 0:this.from??D6(n.kind);n.kind==="track"?Dl(n.track.id,{stay:o,context:r,from:a}):n.kind==="video"?km(s,{stay:o,context:r,from:a}):Ul(s,{stay:o,context:r,from:a})}render(){this._inputs.value;const t=m.getState(),e=this._rowHeight;if(!this.windowed)return c`
                <div
                    class="ms-item-list ${T({"ms-rows--compact":this.compact})}"
                    style=${K({"--ms-row-h":`${e}px`})}
                    role="list"
                    @click=${this._handleClick}
                >
                    ${kt(this.items,n=>n.ref,n=>this._renderRow(n,rt(t,n.ref)))}
                </div>
            `;const{first:s,end:i}=this._viewport.range;return c`
            <div
                class="ms-item-list ms-item-list--windowed rl-column ${T({"ms-rows--compact":this.compact})}"
                style=${K({"--ms-row-h":`${e}px`})}
            >
                <div class="ms-row-scroller rl-height-fill" @scroll=${this._handleScroll} @click=${this._handleClick}>
                    <div class="ms-row-spacer" style=${K({height:`${this.items.length*e}px`})}>
                        <div class="ms-row-window" role="list" style=${K({transform:`translateY(${s*e}px)`})}>
                            ${kt(this.items.slice(s,i),n=>n.ref,(n,r)=>this._renderRow(n,rt(t,n.ref),s+r+1))}
                        </div>
                    </div>
                </div>
            </div>
        `}_renderRow(t,e,s){const i=e.available?e.kind:t.snapshot?.kind??K6(t.ref),n=e.available&&this._isCurrent(e),r=n&&this._status.value==="playing";let o,a,l;return e.available?e.kind==="track"?(o=e.track.title,a=this.compact?[e.track.artist,We(e.track.durationSec)].filter(Boolean).join(" · "):e.track.artist??"–",l=this.compact?void 0:We(e.track.durationSec)):e.kind==="video"?(o=e.video.title,a=e.video.subtitle):(o=e.station.name,a=mm(bp(m.getState(),e.station.id))??e.station.subtitle):(o=t.snapshot?.title||(i==="station"?"A station":"A track"),a=Cm(e.reason)),c`
            <div
                class="ms-row rl-row rl-nowrap rl-gap-m rl-padding-x-l ${T({"ms-row--current":n,"ms-row--unavailable":!e.available})}"
                data-ref=${t.ref}
                role="listitem"
                aria-posinset=${s??$}
                aria-setsize=${s===void 0?$:this.items.length}
                aria-current=${n?"true":$}
                aria-disabled=${e.available?$:"true"}
            >
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    ${this._renderLead(e,i,n,r,o)}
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
                            <ms-item-actions show="more" .ref=${t.ref} label=${o} playlist-id=${this.playlistId??$}></ms-item-actions>
                        </div>
                    `}
            </div>
        `}_renderSearchActions(t,e){return c`
            <div class="ms-row-actions rl-row rl-nowrap rl-gap-xs">
                <button class="ms-icon-btn ms-row-play" aria-label="Play ${e}" ?disabled=${!t.available}>${Ls}</button>
                <button class="ms-icon-btn ms-row-go" aria-label="Show where ${e} is" ?disabled=${ru(t)===void 0}>${$e}</button>
            </div>
        `}_isCurrent(t){switch(t.kind){case"track":return t.track.id===this._currentTrackId.value;case"station":return t.ref===this._currentStationRef.value;case"video":return t.ref===this._currentVideoRef.value}}_renderLead(t,e,s,i,n){if(e==="video"){const o=t.available&&t.kind==="video"?t.video:void 0;return c`
                <span class="ms-row-lead">
                    <ms-cover-tile
                        class="ms-row-cover ${T({"ms-now-icon--playing":i})}"
                        video
                        .seed=${n}
                        .icon=${o?.thumbnail}
                    ></ms-cover-tile>
                </span>
            `}if(e==="station")return c`
                <span class="ms-row-lead">
                    <ms-cover-tile class="ms-row-cover ${T({"ms-now-icon--playing":i})}" station .seed=${n}></ms-cover-tile>
                </span>
            `;const r=s?c`<span class="ms-row-icon ms-now-icon ${T({"ms-now-icon--playing":i})}">${yi}</span>`:c`<span class="ms-row-icon ms-row-icon--play">${t.available&&!this.search?Ls:yi}</span>`;return c`<span class="ms-row-lead rl-row rl-nowrap">${r}</span>`}};Bt([f({attribute:!1})],St.prototype,"items",2);Bt([f({type:Boolean})],St.prototype,"compact",2);Bt([f({type:Boolean})],St.prototype,"stay",2);Bt([f({type:Boolean})],St.prototype,"search",2);Bt([f({attribute:!1})],St.prototype,"context",2);Bt([f({attribute:!1})],St.prototype,"from",2);Bt([f({attribute:"playlist-id"})],St.prototype,"playlistId",2);Bt([f({type:Boolean})],St.prototype,"windowed",2);Bt([f({attribute:!1})],St.prototype,"reveal",2);Bt([z(".ms-row-scroller")],St.prototype,"_scroller",2);St=Bt([E("ms-item-list")],St);const W6=new Intl.Collator(void 0,{sensitivity:"base"});function X6(t,e){const s=new Set(t.tags);return e.filter(i=>i.ref!==t.ref).map(i=>({other:i,shared:i.tags.filter(n=>s.has(n)).length,sameCountry:t.country!==void 0&&i.country===t.country})).filter(({shared:i,sameCountry:n})=>i>0||n).sort((i,n)=>n.shared-i.shared||Number(n.sameCountry)-Number(i.sameCountry)||W6.compare(i.other.name,n.other.name)).map(({other:i})=>i)}function Ra(t){const[e]=t.tags,{country:s}=t;if(!(e===void 0&&s===void 0))return{...e===void 0?{}:{genre:e},...s===void 0?{}:{country:s}}}var G6=Object.defineProperty,Z6=Object.getOwnPropertyDescriptor,qs=(t,e,s,i)=>{for(var n=i>1?void 0:i?Z6(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&G6(e,s,n),n};const ou={regular:52,compact:60},J6=t=>t.radio;let os=class extends M{constructor(){super(...arguments),this.stations=[],this.compact=!1,this.stay=!1,this.results=!1,this._currentRef=new x(this,Ip),this._status=new x(this,Vs),this._notes=new x(this,J6)}_handleClick(t){const e=t.target;if(e.closest("ms-item-actions"))return;const s=e.closest(".ms-row")?.dataset.ref;if(!s)return;const i=this.context??{kind:"list",refs:this.stations.map(n=>n.ref)};Ul(s,this.stay?{stay:!0,context:i}:{context:i,from:"stations"})}render(){const t=this.compact?ou.compact:ou.regular;return c`
            <div
                class="ms-station-list ${T({"ms-rows--compact":this.compact})}"
                style=${K({"--ms-row-h":`${t}px`})}
                role="list"
                @click=${this._handleClick}
            >
                ${kt(this.stations,e=>e.ref,e=>this._renderRow(e))}
            </div>
        `}_detail(t){this._notes.value;const e=mm(bp(m.getState(),t.id));return e||(this.results?[t.kept?"In your stations":void 0,t.subtitle,t.format].filter(Boolean).join(" · "):t.subtitle)}_renderRow(t){const e=t.ref===this._currentRef.value,s=e&&this._status.value==="playing",i=this._detail(t);return c`
            <div
                class="ms-row rl-row rl-nowrap rl-gap-m rl-padding-x-l ${T({"ms-row--current":e})}"
                data-ref=${t.ref}
                title=${t.name}
                role="listitem"
                aria-current=${e?"true":$}
            >
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <ms-cover-tile class="ms-row-cover ${T({"ms-now-icon--playing":s})}" station .seed=${t.name}></ms-cover-tile>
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
        `}};qs([f({attribute:!1})],os.prototype,"stations",2);qs([f({type:Boolean})],os.prototype,"compact",2);qs([f({type:Boolean})],os.prototype,"stay",2);qs([f({attribute:!1})],os.prototype,"context",2);qs([f({type:Boolean})],os.prototype,"results",2);os=qs([E("ms-station-list")],os);var Q6=Object.defineProperty,t5=Object.getOwnPropertyDescriptor,Hr=(t,e,s,i)=>{for(var n=i>1?void 0:i?t5(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&Q6(e,s,n),n};let Ci=class extends M{constructor(){super(...arguments),this.ref="",this.compact=!1,this.sheet=!1,this._kept=new x(this,Bs)}_handleListClick(t){const e=t.target;this.sheet&&e.closest(".ms-row")&&!e.closest("ms-item-actions")&&m.dispatch(J())}_handleFindMore(){const t=es(m.getState(),this.ref),e=t&&Ra(t);e&&(this.sheet&&m.dispatch(J()),H(Ue({view:"stations",filter:e}),{dive:!0}))}render(){this._kept.value;const t=es(m.getState(),this.ref);if(!t||!Ra(t))return c`<p class="ms-text-muted rl-padding-x-l">A station added by its link has no genre or country to find others by.</p>`;const e=X6(t,this._kept.value);return c`
            ${this.sheet?c`
                    <div class="rl-column rl-gap-xs ms-sheet-head">
                        <h2 class="rl-text-l rl-font-bold rl-text-truncate">More like ${t.name}</h2>
                        <p class="rl-text-m rl-text-truncate ms-text-muted">Your stations that share a genre or the country</p>
                    </div>
                `:$}
            <div class="rl-column rl-gap-s">
                ${e.length>0?c`<ms-station-list .stations=${e} ?compact=${this.compact} ?stay=${!this.sheet} @click=${this._handleListClick}></ms-station-list>`:c`<p class="ms-text-muted rl-padding-x-l">None of your stations share a genre or the country with this one yet.</p>`}
                <div class="ms-nav-list" role="list">
                    <button class="ms-row ms-nav-row rl-row rl-nowrap rl-gap-m rl-padding-x-l" role="listitem" @click=${this._handleFindMore}>
                        <span class="ms-row-icon">${bi}</span>
                        <span class="ms-row-main rl-text-truncate rl-width-fill">Find more online</span>
                        <span class="ms-row-icon ms-text-muted">${$e}</span>
                    </button>
                </div>
            </div>
        `}};Hr([f()],Ci.prototype,"ref",2);Hr([f({type:Boolean})],Ci.prototype,"compact",2);Hr([f({type:Boolean})],Ci.prototype,"sheet",2);Ci=Hr([E("ms-more-like-this")],Ci);const e5=1440*60*1e3,s5=6;function i5(t,e){const s=Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()),i=Date.UTC(e.getFullYear(),e.getMonth(),e.getDate());return Math.round((i-s)/e5)}function n5(t,e,s){const i=new Date(t),n=new Date(e),r=i5(i,n);if(r<=0)return i.toLocaleTimeString(s,{hour:"2-digit",minute:"2-digit"});if(r===1)return"Yesterday";if(r<=s5)return i.toLocaleDateString(s,{weekday:"short"});const o=i.getFullYear()===n.getFullYear();return i.toLocaleDateString(s,o?{day:"numeric",month:"short"}:{day:"numeric",month:"short",year:"numeric"})}var r5=Object.defineProperty,o5=Object.getOwnPropertyDescriptor,cs=(t,e,s,i)=>{for(var n=i>1?void 0:i?o5(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&r5(e,s,n),n};const au={regular:44,compact:56},a5=4;let Ce=class extends M{constructor(){super(),this.rows=[],this.compact=!1,this.viewKey="",this.stay=!1,this._atEnd=!0,this._status=new x(this,Vs),this._viewport=new Fl(this,()=>({count:this.rows.length,rowHeight:this._rowHeight})),this._viewport.scrollTop=Number.POSITIVE_INFINITY}willUpdate(t){t.has("viewKey")&&(this._atEnd=!0,this._viewport.scrollTop=Number.POSITIVE_INFINITY)}updated(){const t=this._scroller;t&&(this._viewport.attach(t),this._atEnd&&(t.scrollTop=t.scrollHeight))}get _rowHeight(){return this.compact?au.compact:au.regular}_handleScroll(){this._viewport.handleScroll();const t=this._scroller;t&&(this._atEnd=t.scrollHeight-t.scrollTop-t.clientHeight<=a5)}_handleLatest(){this._atEnd=!0,this._scroller&&(this._scroller.scrollTop=this._scroller.scrollHeight)}_handleClick(t){const e=t.target;if(t.defaultPrevented||e.closest("ms-item-actions"))return;const s=e.closest(".ms-row"),{track:i,ref:n}=s?.dataset??{},r={stay:this.stay,from:"recent"};i?Dl(i,r):n&&q(n)?.kind==="video"?km(n,r):n&&Ul(n,r)}_renderRow(t,e,s,i){const n=n5(t.playedAt,s);if(t.kind==="station")return this._renderStation(t,t.station,e,n,i);if(t.kind==="video")return this._renderVideo(t,t.video,e,n,i);const{track:r}=t,o=t.current?c`<span class="ms-row-icon ms-now-icon ${T({"ms-now-icon--playing":i})}">${yi}</span>`:c`<span class="ms-row-icon ms-row-icon--play">${Ls}</span>`,a=c`<ms-item-actions show="more" .ref=${ct(r.id)} label=${r.title}></ms-item-actions>`,l=T({"ms-row--current":t.current});return this.compact?c`
                <div class="ms-row rl-row rl-nowrap rl-gap-m rl-padding-x-l ${l}" data-track=${r.id} title=${r.path} role="listitem" aria-posinset=${e} aria-setsize=${this.rows.length} aria-current=${t.current?"true":$}>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <span class="ms-row-lead rl-row rl-nowrap">${o}</span>
                        <div class="rl-column rl-width-fill">
                            <button class="ms-row-main rl-text-truncate">${r.title}</button>
                            <span class="rl-text-s rl-text-truncate ms-text-muted">${[r.artist,n].filter(Boolean).join(" · ")}</span>
                        </div>
                    </div>
                    ${a}
                </div>
            `:c`
            <div class="ms-row rl-row rl-nowrap rl-gap-m rl-padding-x-l ${l}" data-track=${r.id} title=${r.path} role="listitem" aria-posinset=${e} aria-setsize=${this.rows.length} aria-current=${t.current?"true":$}>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class="ms-row-lead rl-row rl-nowrap">${o}</span>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <button class="ms-row-main rl-text-truncate rl-width-fill">${r.title}</button>
                        <span class="rl-text-truncate rl-width-fill ms-text-muted">${r.artist??"–"}</span>
                        <span class="rl-text-truncate rl-width-fill ms-text-muted">${r.album??"–"}</span>
                    </div>
                </div>
                <div class="rl-row rl-nowrap rl-gap-m">
                    <span class="ms-row-when rl-text-m ms-text-muted">${n}</span>
                    ${a}
                </div>
            </div>
        `}_renderStation(t,e,s,i,n){const r=T({"ms-row--current":t.current}),o=c`
            <span class="ms-row-lead">
                <ms-cover-tile class="ms-row-cover ${T({"ms-now-icon--playing":t.current&&n})}" station .seed=${e.name}></ms-cover-tile>
            </span>
        `,a=c`<ms-item-actions show="more" .ref=${e.ref} label=${e.name}></ms-item-actions>`;return this.compact?c`
                <div class="ms-row rl-row rl-nowrap rl-gap-m rl-padding-x-l ${r}" data-ref=${e.ref} title=${e.name} role="listitem" aria-posinset=${s} aria-setsize=${this.rows.length} aria-current=${t.current?"true":$}>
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
            <div class="ms-row rl-row rl-nowrap rl-gap-m rl-padding-x-l ${r}" data-ref=${e.ref} title=${e.name} role="listitem" aria-posinset=${s} aria-setsize=${this.rows.length} aria-current=${t.current?"true":$}>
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
        `}_renderVideo(t,e,s,i,n){const r=T({"ms-row--current":t.current}),o=c`
            <span class="ms-row-lead">
                <ms-cover-tile class="ms-row-cover ${T({"ms-now-icon--playing":t.current&&n})}" video .seed=${e.title} .icon=${e.thumbnail}></ms-cover-tile>
            </span>
        `,a=c`<ms-item-actions show="more" .ref=${e.ref} label=${e.title}></ms-item-actions>`;return this.compact?c`
                <div class="ms-row rl-row rl-nowrap rl-gap-m rl-padding-x-l ${r}" data-ref=${e.ref} title=${e.title} role="listitem" aria-posinset=${s} aria-setsize=${this.rows.length} aria-current=${t.current?"true":$}>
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
            <div class="ms-row rl-row rl-nowrap rl-gap-m rl-padding-x-l ${r}" data-ref=${e.ref} title=${e.title} role="listitem" aria-posinset=${s} aria-setsize=${this.rows.length} aria-current=${t.current?"true":$}>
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
        `}render(){const t=this._status.value==="playing",e=this._rowHeight,{first:s,end:i}=this._viewport.range,n=Date.now();return c`
            <div class="ms-recent-list rl-column ${T({"ms-rows--compact":this.compact})}" style=${K({"--ms-row-h":`${e}px`})}>
                <div class="ms-row-scroller rl-height-fill" @scroll=${this._handleScroll} @click=${this._handleClick}>
                    <div class="ms-row-spacer" style=${K({height:`${this.rows.length*e}px`})}>
                        <div class="ms-row-window" role="list" style=${K({transform:`translateY(${s*e}px)`})}>
                            ${kt(this.rows.slice(s,i),r=>r.key,(r,o)=>this._renderRow(r,s+o+1,n,t))}
                        </div>
                    </div>
                </div>
                ${this._atEnd?$:c`
                    <button class="ms-latest-btn rl-row rl-nowrap rl-gap-xs" @click=${this._handleLatest}>
                        ${d_}
                        Latest
                    </button>
                `}
            </div>
        `}};cs([f({attribute:!1})],Ce.prototype,"rows",2);cs([f({type:Boolean})],Ce.prototype,"compact",2);cs([f({attribute:"view-key"})],Ce.prototype,"viewKey",2);cs([f({type:Boolean})],Ce.prototype,"stay",2);cs([D()],Ce.prototype,"_atEnd",2);cs([z(".ms-row-scroller")],Ce.prototype,"_scroller",2);Ce=cs([E("ms-recent-list")],Ce);var l5=Object.defineProperty,c5=Object.getOwnPropertyDescriptor,Ks=(t,e,s,i)=>{for(var n=i>1?void 0:i?c5(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&l5(e,s,n),n};const d5={shuffle:{label:"Shuffle",short:"Shuffle"},playlist:{label:"Playlist",short:"Playlist"},folder:{label:"This folder",short:"Folder"},stations:{label:"Stations",short:"Stations"},videos:{label:"Videos",short:"Videos"},artist:{label:"Artist",short:"Artist"},channel:{label:"Channel",short:"Channel"},similar:{label:"More like this",short:"More like this"},playlists:{label:"Playlists",short:"Lists"},favorites:{label:"Favorites",short:"Favs"},recent:{label:"Recent",short:"Recent"}},Sm=[],u5={kind:"shuffle"},h5=N([Ir],t=>t?t.refs.map(e=>({ref:e})):Sm),p5=N([xl],({favorites:t,others:e})=>[...t,...e].map(s=>({ref:s.ref}))),f5=N([xl],({context:t})=>t),m5=N([Wt],t=>t.map(e=>({ref:e.ref}))),v5=N([_3],t=>t?t.videos.map(e=>({ref:e.ref})):Sm),lu=t=>t.map(e=>({kind:"track",track:e}));function g5(t){return`${t.toLocaleString()} ${t===1?"track":"tracks"}`}function Lm(t){return t.by==="artist"?`by ${t.label}`:`from ${t.label}`}function w5(t){return t?`No favorites ${Lm(t)} yet`:"No favorites yet"}function y5(t){return t?`Nothing ${Lm(t)} played yet`:"Nothing played yet"}let as=class extends M{constructor(){super(...arguments),this.compact=!1,this._tab=N6(sessionStorage),this._favoritesScope="narrowed",this._recentScope="all",this._confirmingClear=!1,this._now=new x(this,le),this._shuffle=new x(this,Ir),this._shuffleItems=new x(this,h5),this._playedFrom=new x(this,jy),this._playedPlaylist=new x(this,C3),this._stationItems=new x(this,p5),this._stationsContext=new x(this,f5),this._videoItems=new x(this,m5),this._videoFolderItems=new x(this,v5),this._siblings=new x(this,y3),this._albums=new x(this,b3),this._channel=new x(this,x3),this._playlists=new x(this,$3),this._favorites=new x(this,hf),this._narrowedFavorites=new x(this,L3),this._favoritesNarrowing=new x(this,uf),this._favoriteStations=new x(this,pp),this._recent=new x(this,Tl),this._narrowedRecent=new x(this,S3),this._recentNarrowing=new x(this,df),this._stored=new x(this,of),this._awaitsListing=new x(this,rf)}_select(t){this._tab=t,V6(sessionStorage,t)}get _shuffled(){return this._shuffle.value!==void 0&&this._now.value?.kind!=="station"}get _tabOptions(){return{shuffled:this._shuffle.value!==void 0,playlist:this._playedPlaylist.value!==void 0}}willUpdate(){const t=this._playedFrom.value;t&&U6(t.id)&&(this._select(t.tab),t.tab==="favorites"&&(this._favoritesScope="all"));const e=this._shuffle.value;e&&this._shuffled&&j6(sessionStorage,e.id)&&this._select("shuffle")}_handleKeydown(t){const e=this._now.value;if(!e)return;const s=Pa(e.kind,this._tabOptions),i=s.indexOf(tu(this._tab,e.kind,this._tabOptions)),n=t.key==="ArrowRight"?i+1:t.key==="ArrowLeft"?i-1:t.key==="Home"?0:t.key==="End"?s.length-1:void 0;n!==void 0&&(t.preventDefault(),this._select(s[(n+s.length)%s.length]),this.updateComplete.then(()=>this.querySelector("[role=tab][aria-selected=true]")?.focus()))}_handleAskClear(){this._confirmingClear=!0}_handleCancelClear(){this._confirmingClear=!1}_handleClear(){m.dispatch(nf()),this._confirmingClear=!1}render(){const t=this._now.value;if(!t)return $;const e=tu(this._tab,t.kind,this._tabOptions);return c`
            <div class="ms-sense rl-column">
                <div class="ms-sense-strip rl-row rl-nowrap rl-gap-xs" role="tablist" aria-label="What to play next" @keydown=${this._handleKeydown}>
                    ${Pa(t.kind,this._tabOptions).map(s=>this._renderTab(s,s===e,t))}
                </div>
                <div class="ms-sense-panel rl-column rl-height-fill" role="tabpanel" id="ms-sense-panel" aria-labelledby="ms-sense-tab-${e}">
                    ${this._renderPanel(e,t)}
                </div>
            </div>
        `}_renderTab(t,e,s){const i=d5[t],n=t==="artist"&&s.kind==="track"?s.track.artist:t==="channel"&&s.kind==="video"?s.video.channel:void 0,o=(t==="playlist"?this._playedPlaylist.value?.name:void 0)??(n&&!this.compact?n:this.compact?i.short:i.label);return c`
            <button
                class="ms-sense-tab ${T({"ms-sense-tab--selected":e})}"
                role="tab"
                id="ms-sense-tab-${t}"
                aria-selected=${e?"true":"false"}
                aria-controls="ms-sense-panel"
                tabindex=${e?"0":"-1"}
                @click=${()=>this._select(t)}
            ><span class="rl-text-truncate">${o}</span></button>
        `}_renderPanel(t,e){switch(t){case"shuffle":return this._renderShuffle(e);case"playlist":return this._renderPlayedPlaylist(e);case"folder":return e.kind==="track"?this._renderFolder(e.track):e.kind==="video"?this._renderVideoFolder(e):$;case"stations":return this._renderStations(e);case"videos":return this._renderVideos(e);case"artist":return e.kind==="track"?this._renderArtist(e.track):$;case"channel":return e.kind==="video"?this._renderChannel(e.video.channel):$;case"similar":return this._renderSimilar(e);case"playlists":return this._renderPlaylists();case"favorites":return e.kind==="station"?this._renderFavoriteStations():this._renderFavorites();case"recent":return this._renderRecent()}}_renderTrackList(t,e,s){return c`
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
                .reveal=${af(e)}
                playlist-id=${i??$}
                ?compact=${this.compact}
                windowed
                stay
            ></ms-item-list>
        `}_renderShuffle(t){return this._renderWholeList(this._shuffleItems.value,t,u5)}_renderPlayedPlaylist(t){const e=this._playedPlaylist.value;return e?e.entries.length===0?this._renderEmpty("Nothing in this playlist","Use ⋮ › Add to playlist to put something in it."):this._renderWholeList(e.entries,t,$i(e),e.id):$}_renderStations(t){const e=this._stationItems.value;return e.length===0?this._renderEmpty("No stations of your own yet","Stations you add show up here, as in Radio."):this._renderWholeList(e,t,this._stationsContext.value)}_renderVideos(t){const e=this._videoItems.value;return e.length===0?this._renderEmpty("No videos yet","Videos you add show up here, as in YouTube."):this._renderWholeList(e,t)}_renderVideoFolder(t){return this._renderWholeList(this._videoFolderItems.value,t)}_renderFolder(t){return this._renderTrackList(lu(this._siblings.value),`sense/folder/${t.folderKey}`,t)}_renderArtist(t){const e=this._albums.value;if(e.length===0)return this._renderEmpty("No artist known for this track","A file named “Artist - Title” gives its artist. Reading the tags will find more.");const s=e.flatMap(i=>[{kind:"heading",key:i.key,title:[i.year,i.name].filter(n=>n!==void 0).join(" · "),detail:g5(i.tracks.length)},...lu(i.tracks)]);return this._renderTrackList(s,`sense/artist/${t.artist?.toLowerCase()??""}`,t)}_renderChannel(t){const e=this._channel.value;return e.length===0?this._renderEmpty(`No other videos from ${t}`,"Videos you add from this channel show up here."):this._renderItems(e.map(s=>({ref:s.ref})))}_renderSimilar(t){return t.kind!=="station"?$:c`
            <div class="rl-scroll rl-height-fill">
                <div class="rl-padding-y-s">
                    <ms-more-like-this .ref=${t.station.ref} ?compact=${this.compact}></ms-more-like-this>
                </div>
            </div>
        `}_renderPlaylists(){const t=this._playlists.value;return t.length===0?this._renderEmpty("Not in a playlist yet","Use ⋮ › Add to playlist to put it in one. Each playlist it is in shows up here."):c`
            <div class="rl-scroll rl-height-fill">
                <div class="rl-column rl-gap-l rl-padding-y-s">
                    ${kt(t,e=>e.id,e=>c`
                        <section class="rl-column rl-gap-xs" aria-labelledby="ms-sense-list-${e.id}">
                            <h3 id="ms-sense-list-${e.id}" class="ms-section-title rl-row rl-nowrap rl-gap-s rl-text-s rl-padding-x-l">
                                <span class="rl-font-bold rl-text-uppercase rl-text-truncate">${e.name}</span>
                                <span class="ms-text-muted">${Ll(e)}</span>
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
        `}_renderFavorites(){const t=this._favoritesNarrowing.value,e=t?this._favoritesScope:"all",s=t?this._renderChips(t,e,["narrowed","all"],"All favorites",r=>{this._favoritesScope=r}):$,i=e==="narrowed"?this._narrowedFavorites.value:this._favorites.value,n=i.length>0?this._renderItems(i):this._renderEmpty(w5(e==="narrowed"?t:void 0),"Tap the heart to add one.");return c`
            ${A(t,()=>c`<div class="ms-chips rl-row rl-gap-s rl-padding-x-l rl-padding-y-s">${s}</div>`)}
            ${n}
        `}_renderFavoriteStations(){const t=this._favoriteStations.value;return t.length===0?this._renderEmpty("No favorite stations yet","Tap the heart to add one."):this._renderItems(t.map(e=>({ref:e})))}_renderRecent(){const t=this._recentNarrowing.value,e=t?this._recentScope:"all",s=e==="narrowed"?this._narrowedRecent.value:this._recent.value,i=this._stored.value>0,n=this._awaitsListing.value,r=s.length>0?c`<ms-recent-list class="rl-height-fill" .rows=${s} ?compact=${this.compact} view-key=${e==="all"?"all":t?.label??""} stay></ms-recent-list>`:n?$:this._renderEmpty(y5(e==="narrowed"?t:void 0),"What you play shows up here once you’ve listened for 15 seconds, or 30 to a station.");let o=$;return this._confirmingClear&&i?o=c`<div class="rl-column rl-gap-s rl-padding-x-l rl-padding-y-s">${wm(this._handleCancelClear,this._handleClear,"s")}</div>`:(t||i)&&(o=c`
                <div class="ms-chips rl-row rl-nowrap rl-gap-s rl-padding-x-l rl-padding-y-s">
                    <div class="rl-row rl-gap-s rl-width-fill">
                        ${t?this._renderChips(t,e,["all","narrowed"],"All recent",a=>{this._recentScope=a}):$}
                    </div>
                    ${A(i,()=>c`<wa-button size="s" @click=${this._handleAskClear}>Clear</wa-button>`)}
                </div>
            `),c`${o}${A(n,()=>c`<ms-scan-status></ms-scan-status>`)}${r}`}_renderChips(t,e,s,i,n){const r={narrowed:t.label,all:i};return c`
            <div class="rl-row rl-gap-s" role="radiogroup">
                ${s.map(o=>c`
                    <button
                        class="ms-chip ${T({"ms-chip--on":o===e})}"
                        role="radio"
                        aria-checked=${o===e?"true":"false"}
                        @click=${()=>n(o)}
                    ><span class="rl-text-truncate">${r[o]}</span></button>
                `)}
            </div>
        `}};Ks([f({type:Boolean})],as.prototype,"compact",2);Ks([D()],as.prototype,"_tab",2);Ks([D()],as.prototype,"_favoritesScope",2);Ks([D()],as.prototype,"_recentScope",2);Ks([D()],as.prototype,"_confirmingClear",2);as=Ks([E("ms-sense-tabs")],as);var b5=Object.defineProperty,_5=Object.getOwnPropertyDescriptor,Am=(t,e,s,i)=>{for(var n=i>1?void 0:i?_5(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&b5(e,s,n),n};let Ma=class extends M{constructor(){super(...arguments),this.compact=!1,this._player=new x(this,Ns),this._station=new x(this,zp),this._order=new x(this,Hs)}_handlePrevious(){m.dispatch(Fr())}_handleNext(){m.dispatch(gi())}render(){const t=this._station.value;if(!t)return $;const e=this._player.value,{previous:s,next:i}=this._order.value;return c`
            <section class="ms-now rl-column rl-gap-s ${T({"ms-now--compact":this.compact})}" aria-label="Now playing">
                <div class="ms-now-panel ms-now-cover ms-cover rl-column">
                    <ms-cover-tile class="rl-height-fill" station .seed=${t.name}></ms-cover-tile>
                    <div class="ms-now-controls rl-column rl-gap-xs rl-padding-x-m rl-padding-y-s">
                        <p class="ms-now-meter rl-row rl-nowrap rl-gap-s rl-justify-center">
                            ${A(e.status==="playing",()=>c`<span class="ms-live-badge rl-text-s rl-font-bold rl-text-uppercase">Live</span>`)}
                            <span class="rl-text-truncate ms-text-muted" role="status">${fm(e)}</span>
                        </p>
                        <div class="ms-now-transport rl-grid rl-gap-s">
                            <span></span>
                            <div class="rl-row rl-nowrap rl-gap-l">
                                <button class="ms-icon-btn ms-skip-btn" @click=${this._handlePrevious} ?disabled=${!s} aria-label="Previous station">${Ol}</button>
                                <ms-play-button large></ms-play-button>
                                <button class="ms-icon-btn ms-skip-btn" @click=${this._handleNext} ?disabled=${!i} aria-label="Next station">${Il}</button>
                            </div>
                            ${A(!this.compact,()=>c`<ms-volume-control></ms-volume-control>`)}
                        </div>
                    </div>
                </div>
                ${Vl(t.name,t.subtitle||void 0,t.ref)}
                ${A(e.status==="error",()=>c`<div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${m6}</div>`)}
            </section>
        `}};Am([f({type:Boolean})],Ma.prototype,"compact",2);Ma=Am([E("ms-station-now-playing")],Ma);var x5=Object.defineProperty,$5=Object.getOwnPropertyDescriptor,Hl=(t,e,s,i)=>{for(var n=i>1?void 0:i?$5(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&x5(e,s,n),n};let Xn=class extends M{constructor(){super(...arguments),this.compact=!1,this._player=new x(this,Ns),this._video=new x(this,Fp),this._shuffle=new x(this,Ir)}updated(){this._stage&&this.isConnected&&ei().dock(this._stage)}disconnectedCallback(){super.disconnectedCallback(),this._stage&&ei().undock(this._stage)}render(){const t=this._video.value;if(!t)return $;const e=this._player.value,s=e.status==="error"?A6[e.error??"playback-failed"]??ym:void 0;return c`
            <section class="ms-now rl-column rl-gap-s ${T({"ms-now--compact":this.compact})}" aria-label="Now playing">
                <div class="ms-now-panel ms-now-video rl-frame">
                    <div class="ms-video-stage" role="img" aria-label="The video, ${t.title}"></div>
                    ${A(e.status==="idle"||e.status==="error",()=>c`<ms-play-button large></ms-play-button>`)}
                </div>
                ${Vl(t.title,t.artist??t.channel,t.ref,bm(this._shuffle.value!==void 0))}
                ${A(s,()=>c`<div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${s}</div>`)}
            </section>
        `}};Hl([f({type:Boolean})],Xn.prototype,"compact",2);Hl([z(".ms-video-stage")],Xn.prototype,"_stage",2);Xn=Hl([E("ms-video-now-playing")],Xn);var C5=Object.defineProperty,k5=Object.getOwnPropertyDescriptor,Tm=(t,e,s,i)=>{for(var n=i>1?void 0:i?k5(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&C5(e,s,n),n};let Oa=class extends M{constructor(){super(...arguments),this._now=new x(this,le),this._recent=new x(this,Tl),this._awaitsListing=new x(this,rf),this._stored=new x(this,of),this._awaitingLibrary=new x(this,Hy),this._connection=new x(this,Kt),this._compact=new is(this,Di),this._sideBySide=new is(this,Yb),this._confirmingClear=!1}updated(){this._connection.value==="connected"&&m.dispatch(mi())}_handleAskClear(){this._confirmingClear=!0}_handleCancelClear(){this._confirmingClear=!1}_handleClear(){m.dispatch(nf()),this._confirmingClear=!1}render(){const t=this._now.value;return c`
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
        `}_renderTop(t,e){switch(t.kind){case"track":return c`<ms-now-playing ?compact=${e}></ms-now-playing>`;case"video":return c`<ms-video-now-playing ?compact=${e}></ms-video-now-playing>`;case"station":return c`<ms-station-now-playing ?compact=${e}></ms-station-now-playing>`}}_renderLoading(){return c`<p class="ms-text-muted rl-text-center rl-padding-y-2xl" role="status">Loading your library…</p>`}_renderNothing(){const t=this._recent.value,e=this._awaitsListing.value,s=this._stored.value>0;return t.length===0&&!e?c`<div class="rl-column rl-height-fill">${ns("Nothing playing")}</div>`:c`
            <div class="ms-player-body rl-column rl-gap-m rl-padding-y-m rl-height-fill">
                <p class="ms-text-muted rl-text-center rl-padding-x-l rl-padding-y-l">Nothing playing</p>
                <section class="ms-player-recent rl-column rl-height-fill" aria-labelledby="ms-player-recent">
                    <div class="rl-row rl-nowrap rl-gap-s rl-padding-x-l rl-padding-y-xs">
                        <h2 id="ms-player-recent" class="ms-section-title rl-width-fill rl-text-s rl-font-bold rl-text-uppercase ms-text-muted">Recent</h2>
                        ${A(s&&!this._confirmingClear,()=>c`<wa-button size="s" @click=${this._handleAskClear}>Clear</wa-button>`)}
                    </div>
                    ${A(s&&this._confirmingClear,()=>c`
                        <div class="rl-column rl-gap-s rl-padding-x-l rl-padding-y-s">${wm(this._handleCancelClear,this._handleClear,"s")}</div>
                    `)}
                    ${A(e,()=>c`<ms-scan-status></ms-scan-status>`)}
                    ${A(t.length>0,()=>c`<ms-recent-list class="rl-height-fill" .rows=${t} ?compact=${this._compact.matches} stay></ms-recent-list>`)}
                </section>
            </div>
        `}};Tm([D()],Oa.prototype,"_confirmingClear",2);Oa=Tm([E("ms-player-page")],Oa);const cu=new WeakSet;function Yl(t){if(!(t.reveal===void 0||cu.has(t)))return cu.add(t),t.reveal}function ql(t,e){if(!t||!e)return;const s=t.getBoundingClientRect(),{top:i,bottom:n}=e.getBoundingClientRect();i>=s.top&&n<=s.bottom||(t.scrollTop+=i-s.top-(s.height-(n-i))/2)}var S5=Object.defineProperty,L5=Object.getOwnPropertyDescriptor,Kl=(t,e,s,i)=>{for(var n=i>1?void 0:i?L5(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&S5(e,s,n),n};const A5=[{label:"+ New playlist",run:()=>Vr("playlist")}];let Gn=class extends M{constructor(){super(...arguments),this.route={page:"playlists"},this._playlists=new x(this,Pe),this._inputs=new x(this,Ui),this._connection=new x(this,Kt),this._compact=new is(this,Di)}get _playlistId(){return this.route.playlistId}updated(t){if(this._connection.value==="connected"&&m.dispatch(mi()),!t.has("route")||this.route.playlistId!==void 0)return;const e=Yl(this.route);e!==void 0&&ql(this._body,this.querySelector(`[data-playlist="${CSS.escape(e)}"]`))}_handleOpen(t){const e=t.target;if(e.closest("ms-list-actions"))return;const s=e.closest(".ms-row")?.dataset.playlist;s&&(t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0||(t.preventDefault(),il(ee(s),this._playlistId===void 0?0:1)))}_handleBack(){Pi(ee())}_handleConnect(){fr()}render(){const t=this._playlistId;if(this._compact.matches)return t===void 0?this._renderList():this._renderOpen(t);const e=t!==void 0;return c`
            <div class="ms-playlists rl-row rl-nowrap">
                <div class="rl-height-fill ${T({"ms-column":e,"rl-width-fill":!e})}">${this._renderList()}</div>
                ${e?c`<div class="rl-width-fill rl-height-fill">${this._renderOpen(t)}</div>`:$}
            </div>
        `}_renderOpen(t){const e=this._playlists.value.find(s=>s.id===t);return e?this._renderPlaylist(e):this._renderMissing()}_renderList(){const t=this._playlists.value,e=t.length===1;return c`
            <div class="ms-playlists rl-column">
                ${A(this._playlistId===void 0,()=>xt({title:"Playlists"}))}
                <div class="ms-playlists-body rl-column rl-gap-0 rl-height-fill rl-scroll">
                    <div class="ms-nav-list" role="list" @click=${this._handleOpen}>
                        ${kt(t,s=>s.id,s=>this._renderRow(s))}
                    </div>
                    ${A(e,()=>ns("No playlists",A5))}
                </div>
            </div>
        `}_renderRow(t){const e=mt(t),s=t.entries.length,i=t.id===this._playlistId;return c`
            <div
                class="ms-row ms-nav-row ms-playlist-row rl-row rl-nowrap rl-gap-m rl-padding-x-l ${T({"ms-row--open":i})}"
                role="listitem"
                aria-current=${i?"true":$}
                data-playlist=${t.id}
            >
                <span class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class="ms-row-lead ms-row-icon ${T({"ms-row-heart--on":e})}">${e?Vi:Ni}</span>
                    <a class="ms-row-main rl-text-truncate rl-width-fill" href=${Vt(ee(t.id))}>${t.name}</a>
                </span>
                <span class="ms-row-meta rl-row rl-nowrap rl-gap-xs ms-text-muted">
                    <span class="ms-playlist-count" aria-label="${s.toLocaleString()} ${s===1?"item":"items"}">${s.toLocaleString()}</span>
                    <span class="ms-row-icon">${$e}</span>
                </span>
                <ms-list-actions .list=${{kind:"playlist",playlistId:t.id}} label=${t.name}></ms-list-actions>
            </div>
        `}_renderPlaylist(t){this._inputs.value;const e=mt(t),{entries:s}=t,i=m.getState(),n=s.some(o=>{const a=rt(i,o.ref);return!a.available&&a.reason==="not-connected"}),r=xt({back:{label:"Playlists",path:ee()},title:t.name,menu:{kind:"playlist",playlistId:t.id}});return t.entries.length===0?c`
                <div class="ms-playlists rl-column">
                    ${r}
                    <div class="rl-column rl-height-fill rl-scroll">${ns(e?"No favorites":"Nothing in this playlist")}</div>
                </div>
            `:c`
            <div class="ms-playlists rl-column">
                ${r}
                <div class="rl-height-fill rl-scroll">
                    ${A(n&&this._connection.value!=="restoring",()=>c`
                        <div class="ms-notice rl-row rl-nowrap rl-gap-m rl-padding-m rl-radius-m ms-radio-notice" role="status">
                            <span class="rl-text-m rl-width-fill">Some tracks here are in your Dropbox, which isn’t connected.</span>
                            <wa-button size="s" @click=${this._handleConnect}>Connect</wa-button>
                        </div>
                    `)}
                    <ms-item-list
                        .items=${s}
                        .context=${$i(t)}
                        .from=${$m(t)}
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
        `}};Kl([f({attribute:!1})],Gn.prototype,"route",2);Kl([z(".ms-playlists-body")],Gn.prototype,"_body",2);Gn=Kl([E("ms-playlists-page")],Gn);var T5=Object.defineProperty,E5=Object.getOwnPropertyDescriptor,Yr=(t,e,s,i)=>{for(var n=i>1?void 0:i?E5(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&T5(e,s,n),n};const P5=[{label:"Search stations",run:Qf},{label:"Add URL…",run:()=>Vr("station")}];let ki=class extends M{constructor(){super(...arguments),this.route={page:"radio"},this.compact=!1,this._stations=new x(this,xl)}updated(t){if(!t.has("route"))return;const e=Yl(this.route);e!==void 0&&this._reveal(e)}async _reveal(t){await Promise.all([...this.querySelectorAll("ms-station-list")].map(e=>e.updateComplete)),ql(this._body,this.querySelector(`.ms-row[data-ref="${CSS.escape(t)}"]`))}render(){const{favorites:t,others:e,context:s}=this._stations.value,i=t.length+e.length>0;return c`
            <div class="ms-radio rl-column">
                ${xt({title:"Radio",menu:i?{kind:"radio"}:void 0})}
                <div class="ms-radio-body rl-column rl-gap-l rl-padding-y-m rl-height-fill rl-scroll">
                    ${i?c`
                            ${this._renderSection("favorites","Favorites",t,s)}
                            ${this._renderSection("yours",t.length>0?"Other stations":"Your stations",e,s)}
                        `:ns("No radio stations",P5)}
                </div>
            </div>
        `}_renderSection(t,e,s,i){return s.length===0?$:c`
            <section class="rl-column rl-gap-xs" aria-labelledby="ms-radio-${t}">
                <h2 id="ms-radio-${t}" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted rl-padding-x-l">
                    ${e} · ${s.length.toLocaleString()}
                </h2>
                <ms-station-list .stations=${s} .context=${i} ?compact=${this.compact}></ms-station-list>
            </section>
        `}};Yr([f({attribute:!1})],ki.prototype,"route",2);Yr([f({type:Boolean})],ki.prototype,"compact",2);Yr([z(".ms-radio-body")],ki.prototype,"_body",2);ki=Yr([E("ms-radio-source")],ki);const R5="https://all.api.radio-browser.info/json/servers",M5=100,O5=100,I5=1e4;class Zn extends Error{constructor(){super("No server of the station directory answered."),this.name="DirectoryUnavailableError"}}class z5{constructor(e){this._deps=e}async stations(e){const s=new URLSearchParams({hidebroken:"true",is_https:"true",order:"votes",reverse:"true",limit:String(M5)});e.name&&s.set("name",e.name),e.country&&s.set("countrycode",e.country),e.genre&&(s.set("tag",e.genre),s.set("tagExact","true")),e.language&&(s.set("language",e.language),s.set("languageExact","true"));const i=await this._get("/json/stations/search",s);return B5(i)}async countries(){const e=await this._get("/json/countries",new URLSearchParams({hidebroken:"true",order:"name"}));return Ro(e,"iso_3166_1").filter(s=>/^[A-Z]{2}$/.test(s.key))}async genres(){return Ro(await this._get("/json/tags",du()),"name")}async languages(){return Ro(await this._get("/json/languages",du()),"name")}async _get(e,s){const i=await this._serverList(),n=this._preferred&&i.includes(this._preferred)?[this._preferred,...i.filter(r=>r!==this._preferred)]:i;for(const r of n){const o=await this._fetchJson(`https://${r}${e}?${s}`);if(o!==void 0)return this._preferred=r,o}throw new Zn}_serverList(){return this._servers??=this._fetchJson(R5).then(e=>{const s=Array.isArray(e)?[...new Set(e.map(i=>i?.name).filter(F5))]:[];if(s.length===0)throw new Zn;return D5(s,this._deps.random??Math.random)}),this._servers.catch(()=>{this._servers=void 0}),this._servers}async _fetchJson(e){try{const s=await this._deps.fetch(e,{signal:AbortSignal.timeout(I5)});return s.ok?await s.json():void 0}catch{return}}}function du(){return new URLSearchParams({hidebroken:"true",order:"stationcount",reverse:"true",limit:String(O5)})}function F5(t){return typeof t=="string"&&/^[a-z0-9-]+\.api\.radio-browser\.info$/.test(t)}function D5(t,e){const s=[...t];for(let i=s.length-1;i>0;i--){const n=Math.floor(e()*(i+1));[s[i],s[n]]=[s[n],s[i]]}return s}function Ro(t,e){return Array.isArray(t)?t.flatMap(s=>{const i=s??{},n=typeof i[e]=="string"?i[e].trim():"",r=typeof i.stationcount=="number"?i.stationcount:0;return n&&r>0?[{key:n,count:r}]:[]}):[]}function B5(t){if(!Array.isArray(t))return[];const e=new Set;return t.flatMap(s=>{const i=N5(s);return!i||e.has(i.id)?[]:(e.add(i.id),[i])})}const Be=t=>typeof t=="string"?t.trim():"";function uu(t){return[...new Set(Be(t).toLowerCase().split(",").map(e=>e.trim()).filter(Boolean))]}function N5(t){const e=t??{},s=Be(e.stationuuid),i=hi(Be(e.url_resolved));if(!s||e.lastcheckok!==1||i?.protocol!=="https:")return;const n=Be(e.countrycode).toUpperCase(),r=Be(e.codec),o=typeof e.bitrate=="number"&&e.bitrate>0?e.bitrate:void 0,a=hi(Be(e.homepage)),[l]=uu(e.language);return{id:s,name:Be(e.name)||i.hostname,streams:[i.href],isHls:e.hls===1||ha(i),source:"directory",directoryId:s,.../^[A-Z]{2}$/.test(n)?{country:n}:{},tags:uu(e.tags),...l?{language:l}:{},...r&&r.toUpperCase()!=="UNKNOWN"?{codec:r}:{},...o?{bitrate:o}:{},...a?{homepage:a.href}:{}}}let hu;function pu(){return hu??=new z5({fetch:(t,e)=>fetch(t,e)}),hu}var V5=Object.defineProperty,j5=Object.getOwnPropertyDescriptor,ds=(t,e,s,i)=>{for(var n=i>1?void 0:i?j5(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&V5(e,s,n),n};const U5=400,Mo=new Map;function fu(t,e){let s=Mo.get(t);return s||(s=e(),Mo.set(t,s),s.catch(()=>Mo.delete(t))),s}const xn={countries:"Countries",genres:"Genres",languages:"Languages"};function Ia(t){return t.charAt(0).toUpperCase()+t.slice(1)}function H5(t){return[t.genre&&Ia(t.genre),t.country&&Ii(t.country),t.language&&Ia(t.language)].filter(Boolean).join(" · ")}function Y5(t){if(t.view==="find")return{label:"Radio",path:li()};if(t.view==="stations"){const e=Object.keys(t.filter),s=e.length!==1?void 0:e[0]==="country"?"countries":e[0]==="genre"?"genres":"languages";if(s)return{label:xn[s],path:Ue({view:"list",list:s})}}return{label:"Find stations online",path:Ue({view:"find"})}}function q5(){return ch().get("q")?.trim()??""}let ke=class extends M{constructor(){super(...arguments),this.view={view:"find"},this.compact=!1,this._typed="",this._query="",this._stations={state:"idle"},this._list={state:"idle"},this._kept=new x(this,Bs),this._repick={handleEvent:t=>this._handleRepick(t),capture:!0},this._request=0}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._searchTimer)}willUpdate(t){t.has("view")&&this._open()}_open(){clearTimeout(this._searchTimer);const{view:t}=this;switch(t.view){case"find":this._query=q5(),this._typed=this._query,this._search(this._query);break;case"list":this._loadList(t.list);break;case"stations":this._loadStations(t.filter);break}}_search(t){t?this._loadStations({name:t}):(this._request+=1,this._stations={state:"idle"})}async _loadStations(t){const e=++this._request;this._stations={state:"loading"};try{const s=await fu(`stations:${JSON.stringify(t)}`,()=>pu().stations(t));if(e!==this._request)return;m.dispatch(hd(s)),this._stations={state:"done",value:s}}catch(s){if(!(s instanceof Zn))throw s;e===this._request&&(this._stations={state:"unavailable"})}}async _loadList(t){const e=++this._request;this._list={state:"loading"};try{const s=pu(),i=await fu(`list:${t}`,()=>t==="countries"?s.countries():t==="genres"?s.genres():s.languages());e===this._request&&(this._list={state:"done",value:i})}catch(s){if(!(s instanceof Zn))throw s;e===this._request&&(this._list={state:"unavailable"})}}_handleInput(t){this._typed=t.target.value??"";const e=this._typed.trim();e!==this._query&&(this._query=e,clearTimeout(this._searchTimer),this._searchTimer=setTimeout(()=>this._sendSearch(),U5))}_handleKeydown(t){t.key==="Enter"&&(clearTimeout(this._searchTimer),this._sendSearch())}_sendSearch(){const t=this._query,e=Ue({view:"find"})+(t?`?${new URLSearchParams({q:t})}`:"");history.replaceState(history.state,"",Vt(e)),this._search(t)}_handleWay(t){const e=t.currentTarget.dataset.list;H(Ue({view:"list",list:e}),{dive:!0})}_handleEntry(t){const e=t.currentTarget.dataset.key??"";if(this.view.view!=="list"||!e)return;const s=this.view.list==="countries"?{country:e}:this.view.list==="genres"?{genre:e}:{language:e};H(Ue({view:"stations",filter:s}),{dive:!0})}_handleRepick(t){const e=t.target.closest(".ms-row")?.dataset.ref;if(!e||this._stations.state!=="done")return;const s=this._stations.value.find(i=>Mi(i.id)===e);s&&m.getState().radio.found[s.id]===void 0&&m.dispatch(hd([s]))}_handleRetry(){this._open()}render(){const{view:t}=this,e=t.view==="find"?"Find stations online":t.view==="list"?xn[t.list]:H5(t.filter);return c`
            <div class="ms-radio rl-column">
                ${xt({back:Y5(t),title:e})}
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
                    <span slot="start" class="ms-top-search-icon">${bi}</span>
                </wa-input>
                <div class="ms-directory-ways rl-row rl-gap-s" role="list" aria-label="Browse the directory">
                    ${Object.keys(xn).map(t=>c`
                        <button class="ms-show-all rl-row rl-nowrap rl-gap-xs" role="listitem" data-list=${t} @click=${this._handleWay}>
                            ${xn[t]} ${$e}
                        </button>
                    `)}
                </div>
            </div>
            ${this._query?c`
                    <section class="rl-column rl-gap-xs" aria-labelledby="ms-directory-results">
                        <h2 id="ms-directory-results" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted rl-padding-x-l">Results</h2>
                        ${this._renderAnswer(this._stations,t=>this._renderResults(t,`No stations called “${this._query}”.`))}
                    </section>
                `:$}
        `}_renderList(){return this._renderAnswer(this._list,t=>{if(t.length===0)return c`<p class="ms-text-muted rl-padding-x-l">The directory lists none.</p>`;const e=this.view.view==="list"&&this.view.list==="countries",s=t.map(i=>({...i,name:e?Ii(i.key):Ia(i.key)}));return e&&s.sort((i,n)=>i.name.localeCompare(n.name)),c`
                <div class="ms-nav-list" role="list">
                    ${kt(s,i=>i.key,i=>c`
                        <button class="ms-row ms-nav-row rl-row rl-nowrap rl-gap-m rl-padding-x-l" role="listitem" data-key=${i.key} @click=${this._handleEntry}>
                            <span class="ms-row-main rl-text-truncate rl-width-fill">${i.name}</span>
                            <span class="ms-row-icon ms-text-muted">${$e}</span>
                        </button>
                    `)}
                </div>
            `})}_renderStations(){return this._renderAnswer(this._stations,t=>this._renderResults(t,"The directory has no stations here that play in a browser."))}_renderResults(t,e){if(t.length===0)return c`<p class="ms-text-muted rl-padding-x-l">${e}</p>`;const s=new Map(this._kept.value.map(n=>[n.id,n])),i=t.map(n=>s.get(n.id)??yl(n,!1));return c`<ms-station-list .stations=${i} ?compact=${this.compact} results @click=${this._repick} @ms-row-menu=${this._repick}></ms-station-list>`}_renderAnswer(t,e){switch(t.state){case"idle":return $;case"loading":return c`
                    <div class="rl-column rl-align-center rl-padding-y-xl" role="status" aria-label="Asking the directory">
                        <wa-spinner class="ms-page-spinner"></wa-spinner>
                    </div>
                `;case"unavailable":return c`
                    <div class="ms-notice ms-notice--danger rl-column rl-gap-m rl-padding-m rl-radius-m ms-radio-notice" role="alert">
                        <p>The station directory isn’t answering. Check your connection, or try again later. Your stations still play.</p>
                        <div><wa-button size="s" @click=${this._handleRetry}>Try again</wa-button></div>
                    </div>
                `;case"done":return e(t.value)}}};ds([f({attribute:!1})],ke.prototype,"view",2);ds([f({type:Boolean})],ke.prototype,"compact",2);ds([D()],ke.prototype,"_typed",2);ds([D()],ke.prototype,"_query",2);ds([D()],ke.prototype,"_stations",2);ds([D()],ke.prototype,"_list",2);ke=ds([E("ms-station-directory")],ke);function K5(t,e){const s=_e(e).split(/\s+/).filter(Boolean);return s.length===0?[]:t.filter(i=>{const n=fl([i.name,i.subtitle,...i.tags,i.country&&Ii(i.country)]);return s.every(r=>n.includes(r))})}function W5(t,e){const s=_e(e).split(/\s+/).filter(Boolean);return s.length===0?[]:t.filter(i=>{const n=_e([i.title,i.artist,i.channel].filter(Boolean).join(`
`));return s.every(r=>n.includes(r))})}const za=200;function mu(t){return t.slice(0,za)}function X5(t){const e=_e(t.query).split(/\s+/).filter(Boolean),s=i=>e.length>0&&e.every(n=>_e(i).includes(n));return{dropbox:G5(t.dropbox,t.query,e.length>0),radio:{matches:K5(t.stations,t.query)},youtube:{matches:W5(t.videos,t.query)},playlists:{matches:t.playlists.filter(i=>s(i.name))}}}function G5({connection:t,scan:e,tracks:s},i,n){if(t!=="connected"&&t!=="restoring")return;let r="loading";return t==="connected"&&e==="done"?r="done":t==="connected"&&e==="error"&&(r="failed"),{matches:n?Sw(s,i):[],state:r}}function Z5(t){return t.map(e=>ct(e.id))}var J5=Object.defineProperty,Q5=Object.getOwnPropertyDescriptor,Em=(t,e,s,i)=>{for(var n=i>1?void 0:i?Q5(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&J5(e,s,n),n};const t8={loading:"Loading your library…",failed:"Couldn’t list your Dropbox library.",done:void 0};let Fa=class extends M{constructor(){super(...arguments),this.compact=!1,this._query=new x(this,D3),this._connection=new x(this,Kt),this._tracks=new x(this,ks),this._scan=new x(this,zr),this._stations=new x(this,Bs),this._videos=new x(this,Wt),this._playlists=new x(this,Pe)}updated(){this._connection.value==="connected"&&m.dispatch(mi())}_search(){return X5({query:this._query.value,dropbox:{connection:this._connection.value,scan:this._scan.value.status,tracks:this._tracks.value},stations:this._stations.value,videos:this._videos.value,playlists:this._playlists.value})}_handleBackdropClick(t){t.target===t.currentTarget&&Yn()}_handleKeydown(t){t.key==="Escape"&&Yn()}_handleOpenPlaylist(t){const e=t.currentTarget.dataset.playlist;e&&H(ee(e))}render(){const t=this._query.value.trim();return c`
            <div class="ms-search-overlay" @click=${this._handleBackdropClick} @keydown=${this._handleKeydown}>
                <div class="ms-search-panel rl-column rl-gap-xl rl-padding-y-m rl-scroll" role="region" aria-label="Search results">
                    ${t?this._renderResults():c`
                        <p class="ms-text-muted rl-padding-x-l">Search your music, stations, videos and playlists.</p>
                    `}
                </div>
            </div>
        `}_renderResults(){const{dropbox:t,radio:e,youtube:s,playlists:i}=this._search(),n=[...t?[{id:"dropbox",title:"Dropbox",refs:Z5(t.matches),followsFolder:!0,note:t8[t.state]}]:[],{id:"radio",title:"Radio",refs:e.matches.map(o=>o.ref)},{id:"youtube",title:"YouTube",refs:s.matches.map(o=>o.ref)}];return n.every(o=>o.refs.length===0&&!o.note)&&i.matches.length===0?c`<p class="ms-text-muted rl-padding-x-l" role="status">Nothing matches “${this._query.value.trim()}”.</p>`:c`
            ${n.map(o=>this._renderItemGroup(o))}
            ${A(i.matches.length>0,()=>this._renderPlaylists(i.matches))}
        `}_renderGroup(t,e,s,i){const n=s>za;return c`
            <section class="rl-column rl-gap-xs" aria-labelledby="ms-results-${t}">
                <h2 id="ms-results-${t}" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted rl-padding-x-l">
                    ${s>0?`${e} · ${s.toLocaleString()}`:e}
                </h2>
                ${i}
                ${A(n,()=>c`
                    <p class="rl-text-m ms-text-muted rl-padding-x-l" role="status">
                        Showing ${za.toLocaleString()} of ${s.toLocaleString()}. Type more to narrow it.
                    </p>
                `)}
            </section>
        `}_renderItemGroup(t){const{id:e,title:s,refs:i,note:n}=t;if(i.length===0&&!n)return $;const r=t.followsFolder?null:{kind:"list",refs:i},o=c`
            ${A(n,a=>c`<p class="rl-text-m ms-text-muted rl-padding-x-l" role="status">${a}</p>`)}
            ${A(i.length>0,()=>c`
                <ms-item-list
                    search
                    .items=${mu(i).map(a=>({ref:a}))}
                    .context=${r}
                    ?compact=${this.compact}
                ></ms-item-list>
            `)}
        `;return this._renderGroup(e,s,i.length,o)}_renderPlaylists(t){const e=c`
            <div class="ms-nav-list" role="list">
                ${kt(mu(t),s=>s.id,s=>c`
                    <button class="ms-row ms-nav-row ms-playlist-row rl-row rl-nowrap rl-gap-m rl-padding-x-l" role="listitem" data-playlist=${s.id} @click=${this._handleOpenPlaylist}>
                        <span class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                            <span class="ms-row-lead ms-row-icon">${mt(s)?Vi:Ni}</span>
                            <span class="rl-column rl-width-fill">
                                <span class="ms-row-main rl-text-truncate">${s.name}</span>
                                <span class="rl-text-s rl-text-truncate ms-text-muted">${Ll(s)}</span>
                            </span>
                        </span>
                        <span class="ms-row-icon">${$e}</span>
                    </button>
                `)}
            </div>
        `;return this._renderGroup("playlists","Playlists",t.length,e)}};Em([f({type:Boolean})],Fa.prototype,"compact",2);Fa=Em([E("ms-search-overlay")],Fa);var e8=Object.defineProperty,s8=Object.getOwnPropertyDescriptor,Wl=(t,e,s,i)=>{for(var n=i>1?void 0:i?s8(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&e8(e,s,n),n};const i8=150,n8={restoring:{icon:jd,label:"Dropbox"},disconnected:{icon:jd,label:"Dropbox, not connected"},connected:{icon:h_,label:"Dropbox, connected"},offline:{icon:Ud,label:"Dropbox, offline"},attention:{icon:Ud,label:"Dropbox, needs attention"}};function r8(t){const e=t.composedPath()[0];return e instanceof HTMLElement&&(e.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(e.tagName))}let Jn=class extends M{constructor(){super(...arguments),this.compact=!1,this._open=new x(this,yf),this._newBuild=new x(this,Gh),this._dropbox=new x(this,T_),this._title=new x(this,X3),this._wasOpen=!1,this._handleShortcut=t=>{t.key!=="/"||t.metaKey||t.ctrlKey||t.altKey||r8(t)||(t.preventDefault(),this._handleOpen())}}connectedCallback(){super.connectedCallback(),document.addEventListener("keydown",this._handleShortcut)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this._handleShortcut),clearTimeout(this._debounce)}updated(t){super.updated(t);const e=this._open.value;this._wasOpen&&!e&&this._field&&(clearTimeout(this._debounce),this._field.blur(),this._field.value=""),this._wasOpen=e}_handleOpen(){const t=this._field;t&&(t.hidden=!1,t.focus())}_handleFocus(){Nd()}_handleInput(t){const e=t.target.value??"";Nd(),clearTimeout(this._debounce),this._debounce=setTimeout(()=>m.dispatch(z3(e)),i8)}_handleKeydown(t){t.key==="Escape"&&(t.preventDefault(),Yn())}_handleClose(){Yn()}_handleBack(){const t=this._title.value?.back;t&&Pi(t.path)}_handleDropbox(){fr()}_handleSettings(){H(B1(),{dive:!0})}render(){const t=this._open.value,e=this._title.value,s=this._newBuild.value,i=this._dropbox.value,n=n8[i];return c`
            <header class="ms-top-bar rl-row rl-nowrap rl-gap-s rl-padding-x-l rl-padding-y-s">
                ${A(!t&&e?.back,r=>c`
                    <button class="ms-icon-btn ms-back-btn" aria-label="Back to ${r.label}" @click=${this._handleBack}>${a_}</button>
                `)}
                ${A(!t,()=>c`
                    <div class="ms-top-heading rl-row rl-nowrap rl-gap-xs rl-width-fill">
                        <h1 class="ms-top-title rl-text-xl rl-font-bold rl-text-truncate">${e?.text??$}</h1>
                        ${A(e?.menu,r=>c`<ms-list-actions class="ms-top-menu" .list=${r} label=${e?.text??""}></ms-list-actions>`)}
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
                    <span slot="start" class="ms-top-search-icon">${bi}</span>
                </wa-input>
                ${t?c`
                        <button class="ms-icon-btn ms-top-bar-btn" aria-label="Close search" @click=${this._handleClose}>${Ut}</button>
                    `:c`
                        <button class="ms-icon-btn ms-top-bar-btn" aria-label="Search everything" aria-keyshortcuts="/" @click=${this._handleOpen}>${bi}</button>
                        <button
                            class="ms-icon-btn ms-top-bar-btn ms-cloud-btn"
                            aria-label=${n.label}
                            ?data-waiting=${i==="restoring"}
                            @click=${this._handleDropbox}
                        >${n.icon}</button>
                        <button
                            class="ms-icon-btn ms-top-bar-btn ms-settings-btn"
                            aria-label=${s?"Settings, a new version is available":"Settings"}
                            @click=${this._handleSettings}
                        >
                            ${o_}
                            ${A(s,()=>c`<span class="ms-settings-badge" aria-hidden="true"></span>`)}
                        </button>
                    `}
            </header>
        `}};Wl([f({type:Boolean})],Jn.prototype,"compact",2);Wl([z(".ms-top-search")],Jn.prototype,"_field",2);Jn=Wl([E("ms-top-bar")],Jn);var o8=Object.defineProperty,a8=Object.getOwnPropertyDescriptor,Hi=(t,e,s,i)=>{for(var n=i>1?void 0:i?a8(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&o8(e,s,n),n};let Ts=class extends M{constructor(){super(...arguments),this._checking=!1,this._checkCount=0}_handleUrlInput(){this._checkCount+=1,this._checking=!1,this._failure=void 0}async _handleSubmit(t){t.preventDefault();const e=this._urlInput?.value??"";if(!e.trim()||this._checking)return;const s=++this._checkCount;this._checking=!0,this._failure=void 0;const i=await am(e,cm());s===this._checkCount&&(this._checking=!1,i.ok?this._add(i):this._failure={reason:i.reason,stream:i.stream})}_handleAddAnyway(){const t=this._failure?.stream;t&&this._add(t)}_handleDismiss(){this._failure=void 0}_add(t){const e=this._nameInput?.value?.trim()??"",s=hi(t.streamUrl),i=e||(s?cy(s):t.streamUrl),n=m.dispatch($y({name:i,streamUrl:t.streamUrl,isHls:t.isHls}));this._failure=void 0,this._urlInput&&(this._urlInput.value=""),this._nameInput&&(this._nameInput.value=""),this.isConnected&&(m.dispatch(J()),Ei(li(),Mi(n.payload.id)))}render(){return c`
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
                ${this._failure?this._renderFailure(this._failure):$}
                <div class="rl-row rl-gap-m">
                    <wa-button type="submit" variant="brand" ?loading=${this._checking}>Add station</wa-button>
                    ${this._checking?c`<span class="rl-text-m ms-text-muted" role="status">Checking the stream…</span>`:$}
                </div>
            </form>
        `}_renderFailure(t){return c`
            <div class="ms-notice ms-notice--danger rl-column rl-gap-m rl-padding-m rl-radius-m" role="alert">
                <p>${f6[t.reason]}</p>
                <div class="rl-row rl-gap-m">
                    ${t.stream?c`<wa-button size="s" @click=${this._handleAddAnyway}>Add anyway</wa-button>`:$}
                    <wa-button size="s" appearance="plain" @click=${this._handleDismiss}>Dismiss</wa-button>
                </div>
            </div>
        `}};Hi([D()],Ts.prototype,"_checking",2);Hi([D()],Ts.prototype,"_failure",2);Hi([z(".ms-add-station-url")],Ts.prototype,"_urlInput",2);Hi([z(".ms-add-station-name")],Ts.prototype,"_nameInput",2);Ts=Hi([E("ms-add-station")],Ts);const l8="https://www.youtube.com/oembed",c8=8e3;function Pm(t,e){return Rm(bl(t),e)}async function d8(t,e){const s=await Rm(fy(t),e);return!s.ok&&s.reason==="not-embeddable"?{ok:!1,reason:"not-found"}:s}async function Rm(t,e=(s,i)=>fetch(s,i)){const s=`${l8}?format=json&url=${encodeURIComponent(t)}`;let i;try{i=await e(s,{signal:AbortSignal.timeout(c8)})}catch(a){if(a instanceof TypeError||a instanceof DOMException)return{ok:!1,reason:"unreachable"};throw a}if(i.status===401)return{ok:!1,reason:"not-embeddable"};if(i.status===404||i.status===403||i.status===400)return{ok:!1,reason:"not-found"};if(!i.ok)return{ok:!1,reason:"unreachable"};let n;try{n=await i.json()}catch(a){if(a instanceof SyntaxError)return{ok:!1,reason:"unreachable"};throw a}const{title:r,author_name:o}=n??{};return typeof r!="string"||r.trim()===""?{ok:!1,reason:"unreachable"}:{ok:!0,info:{title:r.trim(),channel:typeof o=="string"?o.trim():""}}}class Mm extends Error{constructor(){super("YouTube’s player gave no videos for the playlist."),this.name="PlaylistReadError"}}const u8=15e3,h8=4e3,p8=5,vu=100;async function f8(t,e){const s=await e.loadApi(),i=await m8(s,e.createFrame());try{for(let n=0;n<p8;n+=1){i.cuePlaylist({listType:"playlist",list:t,index:n});const r=await v8(i);if(r)return r}throw new Mm}finally{i.destroy()}}function m8(t,e){return new Promise((s,i)=>{const n=setTimeout(()=>i(new gl),u8),r=new t.Player(e,{events:{onReady:()=>{clearTimeout(n),s(r)},onStateChange:()=>{},onError:()=>{}}})})}function v8(t){return new Promise(e=>{let s=0;const i=setInterval(()=>{s+=vu;const r=t.getPlaylist();r&&r.length>0?n(r):s>=h8&&n(void 0)},vu);function n(r){clearInterval(i),e(r)}})}const g8=new Set(["official","music","video","videoclip","clip","lyric","lyrics","audio","visualizer","visualiser","hd","hq","uhd","4k","8k","1080p","720p","remaster","remastered","mv","m/v","with","explicit","full","version"]),w8=/\([^()]*\)|\[[^\[\]]*\]|【[^【】]*】/g,Om=[" - "," – "," — "],Im=" | ";function gu(t){const e=t.toLowerCase().split(/[\s,/&+]+/).filter(Boolean);return e.length>0&&e.every(s=>g8.has(s)||/^(?:19|20)\d{2}$/.test(s))}function y8(t){let e=t.replace(w8,s=>gu(s.slice(1,-1))?"":s);for(const s of[Im,...Om]){const i=e.lastIndexOf(s);i>0&&gu(e.slice(i+s.length))&&(e=e.slice(0,i))}return e.replace(/\s+/g," ").trim()}function wu(t){const e=t.replace(/\s+-\s+Topic$/i,"").replace(/(?<=\S)VEVO$/i,"").trim();return e===""?void 0:e}function yu(t,e){for(const s of e){const i=t.indexOf(s);if(i<=0)continue;const n=t.slice(0,i).trim(),r=t.slice(i+s.length).trim();if(n&&r)return{left:n,right:r}}}function zm(t,e){const s=y8(t);if(s==="")return{title:t.trim(),artist:wu(e)};const i=yu(s,Om)??yu(s,[Im]);return i?{title:i.right,artist:i.left}:{title:s,artist:wu(e)}}const b8=/^[A-Za-z0-9_-]{11}$/,Fm=/^[A-Za-z0-9_-]{2,64}$/,_8="RD",x8="RDCLAK5uy_",$8=new Set(["youtube.com","www.youtube.com","m.youtube.com","music.youtube.com","youtube-nocookie.com","www.youtube-nocookie.com"]),C8="youtu.be",k8=new Set(["shorts","embed","live","v"]);function S8(t){const e=A8(t.trim());if(!e)return{kind:"unknown"};const s=e.pathname.split("/").filter(Boolean);if(e.hostname===C8)return Oo(s[0],e);if(!$8.has(e.hostname))return{kind:"unknown"};const[i,n]=s;return i==="watch"?e.searchParams.has("v")?Oo(e.searchParams.get("v")??void 0,e):{kind:"unknown"}:i!==void 0&&k8.has(i)?Oo(n,e):i==="playlist"?L8(e.searchParams.get("list")??void 0):i==="channel"||i==="c"||i==="user"||i?.startsWith("@")?{kind:"channel"}:{kind:"unknown"}}function Dm(t){return t.startsWith(_8)}function Bm(t){return Dm(t)&&!t.startsWith(x8)}function Oo(t,e){if(t===void 0||!b8.test(t))return{kind:"unknown"};const s=e.searchParams.get("list");return s!==null&&Bm(s)&&Fm.test(s)?{kind:"playlist",listId:s}:{kind:"video",id:t}}function L8(t){return t!==void 0&&Fm.test(t)?{kind:"playlist",listId:t}:{kind:"unknown"}}function A8(t){if(t)for(const e of[t,`https://${t}`])try{const s=new URL(e);if(s.protocol==="http:"||s.protocol==="https:")return s}catch(s){if(!(s instanceof TypeError))throw s}}const Qn=50,T8=6,E8="YouTube playlist";async function P8(t,e,s){const i=await d8(t,s.fetchFn);if(!i.ok&&i.reason==="unreachable")return{ok:!1,reason:"unreachable"};if(!i.ok&&!Dm(t))return{ok:!1,reason:"playlist-not-found"};const n=Bm(t);let r;try{r=await s.readIds(t)}catch(y){if(y instanceof Mm)return{ok:!1,reason:"playlist-unreadable"};if(y instanceof aa||y instanceof gl)return{ok:!1,reason:"unreachable"};throw y}const o=M8(r),a=o.slice(0,Qn),l=new Map(e.map(y=>[y.id,y])),d=a.filter(({id:y})=>!l.has(y));let h=0;const u=new Map;await O8(d,T8,async({id:y})=>{u.set(y,await Pm(y,s.fetchFn)),h+=1,s.progress?.(h,d.length)});const v=[],p=[];for(const{id:y,place:b}of a){const _=l.get(y);if(_){v.push({kind:"saved",id:y,place:b,video:_});continue}const S=u.get(y);if(S.ok){const{title:C,channel:k}=S.info;v.push({kind:"new",id:y,place:b,videoTitle:C,channel:k,guess:zm(C,k)})}else{if(S.reason==="unreachable")return{ok:!1,reason:"unreachable"};p.push({id:y,place:b,reason:S.reason})}}if(v.length===0)return{ok:!1,reason:"nothing-to-add"};const g=i.ok?i.info.title:n?R8(v[0]):E8;return{ok:!0,playlist:{listId:t,title:g,mix:n,videos:v,leftOut:p,cut:o.length>Qn}}}function R8(t){const e=t.kind==="saved"?t.video.artist:t.guess.artist;return e?`Mix – ${e}`:"YouTube Mix"}function M8(t){const e=new Set,s=[];return t.forEach((i,n)=>{e.has(i)||(e.add(i),s.push({id:i,place:n+1}))}),s}async function O8(t,e,s){let i=0;async function n(){for(;i<t.length;){const r=t[i];i+=1,await s(r)}}await Promise.all(Array.from({length:Math.min(e,t.length)},n))}async function I8(t,e,s){const i=S8(t);if(i.kind==="unknown")return{ok:!1,reason:"invalid-link"};if(i.kind==="channel")return{ok:!1,reason:"channel"};if(i.kind==="playlist"){const a=await P8(i.listId,e,s);return a.ok?{ok:!0,kind:"playlist",playlist:a.playlist}:a}if(e.some(a=>a.id===i.id))return{ok:!1,reason:"already-added"};const n=await Pm(i.id,s.fetchFn);if(!n.ok)return{ok:!1,reason:n.reason};const{title:r,channel:o}=n.info;return{ok:!0,kind:"video",video:{id:i.id,channel:o,videoTitle:r,guess:zm(r,o)}}}const z8={"invalid-link":"That isn’t a YouTube video or playlist link. Paste the address of a video, like youtube.com/watch?v=… or youtu.be/…, or of a playlist, like youtube.com/playlist?list=….",channel:"That link is a channel. Open one of its videos or playlists and paste its link.","already-added":"This video is already in your list.","not-found":"YouTube has no video at that link. It may have been removed or made private.","not-embeddable":"The owner of this video doesn’t allow it to play outside YouTube, so it can’t be added.",unreachable:"Couldn’t reach YouTube to check the link. Check your connection and try again.","playlist-not-found":"YouTube has no playlist at that link. It may have been removed or made private.","playlist-unreadable":"YouTube didn’t give the videos of this playlist. Try again, or add its videos one at a time.","nothing-to-add":"None of the videos in this playlist can play outside YouTube, so there’s nothing to add."},F8={"not-embeddable":"can’t play outside YouTube","not-found":"was removed or made private"};function D8({name:t,videos:e}){return s=>{if(t.trim()){for(const i of e)s(Cp(i));return s(Al({name:t,refs:e.map(i=>Oi(i.id))}))}}}var B8=Object.defineProperty,N8=Object.getOwnPropertyDescriptor,Xl=(t,e,s,i)=>{for(var n=i>1?void 0:i?N8(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&B8(e,s,n),n};let tr=class extends M{constructor(){super(...arguments),this._name="",this._edits=new Map}willUpdate(){this.hasUpdated||!this.playlist||(this._name=s3(this.playlist.title))}_handleName(t){this._name=t.target.value??""}_handleEdit(t){const e=t.target,{videoId:s,field:i}=e.dataset;s===void 0||i!=="title"&&i!=="artist"||this._edits.set(s,{...this._edits.get(s),[i]:e.value??""})}_handleAdd(t){t.preventDefault();const{playlist:e}=this;if(!e)return;const s=e.videos.map(n=>this._confirmed(n)),i=m.dispatch(D8({name:this._name,videos:s}));i!==void 0&&(this.dispatchEvent(new CustomEvent("ms-playlist-added",{bubbles:!0})),Ei(ee(),i))}_handleBack(){this.dispatchEvent(new CustomEvent("ms-playlist-back",{bubbles:!0}))}_confirmed(t){if(t.kind==="saved"){const{id:n,title:r,artist:o,channel:a}=t.video;return{id:n,title:r,artist:o,channel:a}}const e=this._edits.get(t.id)??{},s=(e.title??t.guess.title).trim()||t.videoTitle,i=(e.artist??t.guess.artist??"").trim();return{id:t.id,title:s,artist:i||void 0,channel:t.channel}}render(){const{playlist:t}=this;if(!t)return $;const e=t.videos.length,s=t.videos.some(i=>i.kind==="saved");return c`
            <form class="rl-column rl-gap-l" @submit=${this._handleAdd} novalidate>
                <wa-input
                    label="Playlist name"
                    autocomplete="off"
                    maxlength=${we}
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
                    <p class="ms-notice rl-padding-m rl-radius-m rl-text-m">This playlist has more than ${Qn} videos. Only its first ${Qn} come in.</p>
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
                            No. ${e.place} in the playlist ${F8[e.reason]} ·
                            <a class="ms-text-link" href=${bl(e.id)} target="_blank" rel="noopener noreferrer">Open on YouTube</a>
                        </li>
                    `)}
                </ul>
            </div>
        `}_renderVideo(t){const e=t.kind==="saved"?t.video.title:t.videoTitle;return c`
            <li class="rl-column rl-gap-m">
                <div class="rl-row rl-nowrap rl-gap-m ms-add-video-found">
                    <ms-cover-tile class="ms-add-video-cover" video .seed=${e} .icon=${_l(t.id)}></ms-cover-tile>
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
        `}};Xl([f({attribute:!1})],tr.prototype,"playlist",2);Xl([D()],tr.prototype,"_name",2);tr=Xl([E("ms-playlist-review")],tr);var V8=Object.defineProperty,j8=Object.getOwnPropertyDescriptor,Xt=(t,e,s,i)=>{for(var n=i>1?void 0:i?j8(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&V8(e,s,n),n};let Ft=class extends M{constructor(){super(...arguments),this._reading=!1,this._checkCount=0}_handleUrlInput(){this._checkCount+=1,this._step=void 0,this._failure=void 0}async _handleSubmit(t){t.preventDefault();const e=this._urlInput?.value??"";if(!e.trim()||this._step||this._reading)return;const s=++this._checkCount;this._step={kind:"checking"},this._failure=void 0;const i=await I8(e,Iy(m.getState()),{readIds:r=>this._readPlaylist(r,s),progress:(r,o)=>{s===this._checkCount&&(this._step={kind:"checking-videos",checked:r,total:o})}});if(s!==this._checkCount)return;if(this._step=void 0,!i.ok){this._failure=i.reason;return}if(i.kind==="playlist"){this._playlist=i.playlist;return}const{video:n}=i;this._found={id:n.id,videoTitle:n.videoTitle,channel:n.channel,title:n.guess.title,artist:n.guess.artist??""}}async _readPlaylist(t,e){if(e!==this._checkCount)return[];this._step={kind:"reading"},this._reading=!0;try{return await this.updateComplete,await f8(t,{loadApi:ep,createFrame:()=>this._createReaderFrame()})}finally{this._reading=!1}}_createReaderFrame(){const t=tp(document,"");return t.title="YouTube player reading the playlist",this._readerSlot?.replaceChildren(t),t}_handleSave(t){t.preventDefault();const e=this._found;if(!e)return;const s=(this._titleInput?.value??e.title).trim()||e.videoTitle,i=(this._artistInput?.value??e.artist).trim();m.dispatch(Cp({id:e.id,title:s,artist:i||void 0,channel:e.channel})),this._found=void 0,this._urlInput&&(this._urlInput.value=""),m.dispatch(J()),Ei(gs(Tr(i)),Oi(e.id))}_handleBack(){this._found=void 0,this._playlist=void 0}_handlePlaylistAdded(){this._playlist=void 0,m.dispatch(J())}render(){return this._playlist?c`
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
                    <div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${z8[t]}</div>
                `)}
                <div class="rl-row rl-gap-m">
                    <wa-button type="submit" variant="brand" ?loading=${this._step!==void 0||this._reading}>Find</wa-button>
                    ${A(this._step,t=>c`<span class="rl-text-m ms-text-muted" role="status">${U8(t)}</span>`)}
                </div>
                ${A(this._reading,()=>c`<div class="ms-add-video-reader"></div>`)}
                <p class="rl-text-s ms-text-muted">
                    Videos play through YouTube. Adding one means you agree to the
                    <a class="ms-text-link" href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer">YouTube Terms of Service</a>
                    and ${ye}’s <a class="ms-text-link" href="/terms/" target="_blank" rel="noopener">Terms of Use</a>
                    and <a class="ms-text-link" href="/privacy/" target="_blank" rel="noopener">Privacy Policy</a>.
                </p>
            </form>
        `}_renderReview(t){return c`
            <form class="rl-column rl-gap-m" @submit=${this._handleSave} novalidate>
                <div class="rl-row rl-nowrap rl-gap-m ms-add-video-found">
                    <ms-cover-tile class="ms-add-video-cover" video .seed=${t.videoTitle} .icon=${_l(t.id)}></ms-cover-tile>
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
        `}};Xt([D()],Ft.prototype,"_step",2);Xt([D()],Ft.prototype,"_failure",2);Xt([D()],Ft.prototype,"_found",2);Xt([D()],Ft.prototype,"_playlist",2);Xt([D()],Ft.prototype,"_reading",2);Xt([z(".ms-add-video-url")],Ft.prototype,"_urlInput",2);Xt([z(".ms-add-video-title")],Ft.prototype,"_titleInput",2);Xt([z(".ms-add-video-artist")],Ft.prototype,"_artistInput",2);Xt([z(".ms-add-video-reader")],Ft.prototype,"_readerSlot",2);Ft=Xt([E("ms-add-video")],Ft);function U8(t){switch(t.kind){case"checking":return"Checking with YouTube…";case"reading":return"Reading the playlist…";case"checking-videos":return`Checking its videos with YouTube: ${t.checked} of ${t.total}…`}}var H8=Object.defineProperty,Y8=Object.getOwnPropertyDescriptor,Gl=(t,e,s,i)=>{for(var n=i>1?void 0:i?Y8(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&H8(e,s,n),n};const Nm={station:{section:"Radio",title:"Add a station by its URL"},video:{section:"YouTube",title:"Add a video or a playlist by its URL"},playlist:{section:"Playlists",title:"Create a playlist"}};let er=class extends M{constructor(){super(...arguments),this.form="station",this._playlistName=""}async firstUpdated(){await this.querySelector("ms-add-station, ms-add-video")?.updateComplete;const t=this.querySelector("wa-input");await t?.updateComplete,t?.focus()}_handleClose(){m.dispatch(J())}_handlePlaylistName(t){this._playlistName=t.target.value??""}_handleCreatePlaylist(t){t.preventDefault();const e=m.dispatch(Al({name:this._playlistName}));e!==void 0&&(m.dispatch(J()),Ei(ee(),e))}render(){const{section:t,title:e}=Nm[this.form];return c`
            <div class="rl-column rl-gap-m">
                <div class="ms-add-drawer-head rl-row rl-nowrap rl-gap-s">
                    <div class="rl-column rl-width-fill">
                        <span class="rl-text-s rl-font-bold rl-text-uppercase ms-text-muted">${t}</span>
                        <h2 class="rl-text-l rl-font-bold">${e}</h2>
                    </div>
                    <button class="ms-icon-btn" aria-label="Close" @click=${this._handleClose}>${Ut}</button>
                </div>
                ${this._renderForm()}
            </div>
        `}_renderForm(){switch(this.form){case"station":return c`<ms-add-station></ms-add-station>`;case"video":return c`<ms-add-video></ms-add-video>`;case"playlist":return this._renderPlaylist()}}_renderPlaylist(){return c`
            <form class="rl-column rl-gap-m" @submit=${this._handleCreatePlaylist}>
                <wa-input
                    label="Name"
                    autocomplete="off"
                    maxlength=${we}
                    .value=${this._playlistName}
                    @input=${this._handlePlaylistName}
                ></wa-input>
                <div>
                    <wa-button type="submit" variant="brand" ?disabled=${!this._playlistName.trim()}>Create playlist</wa-button>
                </div>
            </form>
        `}};Gl([f()],er.prototype,"form",2);Gl([D()],er.prototype,"_playlistName",2);er=Gl([E("ms-add-drawer")],er);var q8=Object.defineProperty,K8=Object.getOwnPropertyDescriptor,Yi=(t,e,s,i)=>{for(var n=i>1?void 0:i?K8(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&q8(e,s,n),n};let Es=class extends M{constructor(){super(...arguments),this.ref="",this._name=""}connectedCallback(){super.connectedCallback();const t=m.getState();this._name=pi(t,this.ref)?.title??es(t,this.ref)?.name??""}async firstUpdated(){await this._nameInput?.updateComplete,this._nameInput?.focus()}_handleInput(t){this._name=t.target.value??""}_handleSubmit(t){t.preventDefault();const e=this._name.trim(),s=q(this.ref);if(!(!e||!s)){if(s.kind==="video"){const i=(this._artistInput?.value??"").trim();m.dispatch(My({id:s.id,title:e,...i?{artist:i}:{}}))}else s.kind==="station"&&m.dispatch(Cy({id:s.id,name:e}));m.dispatch(J())}}_handleCancel(){m.dispatch(J())}render(){const t=m.getState(),e=pi(t,this.ref),s=e?void 0:es(t,this.ref);return!e&&!s?$:c`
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
                ${e?c`<wa-input class="ms-edit-artist" label="Artist" autocomplete="off" placeholder="Optional" .value=${e.artist??""}></wa-input>`:$}
                <div class="rl-row rl-gap-m ms-sheet-actions">
                    <wa-button appearance="plain" @click=${this._handleCancel}>Cancel</wa-button>
                    <wa-button type="submit" variant="brand" ?disabled=${!this._name.trim()}>Save</wa-button>
                </div>
            </form>
        `}};Yi([f()],Es.prototype,"ref",2);Yi([D()],Es.prototype,"_name",2);Yi([z(".ms-edit-name")],Es.prototype,"_nameInput",2);Yi([z(".ms-edit-artist")],Es.prototype,"_artistInput",2);Es=Yi([E("ms-edit-item-form")],Es);var W8=Object.defineProperty,X8=Object.getOwnPropertyDescriptor,Zl=(t,e,s,i)=>{for(var n=i>1?void 0:i?X8(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&W8(e,s,n),n};let sr=class extends M{constructor(){super(...arguments),this.ref="",this._inputs=new x(this,Ui),this._favorites=new x(this,hm),this._playlists=new x(this,Pe)}_close(){m.dispatch(J())}_handleFavorite(){m.dispatch(um(this.ref)),this._close()}_handleAddToPlaylist(){m.dispatch(yt({kind:"add-to-playlist",ref:this.ref}))}_handleShowFolder(t){const e=t.currentTarget.dataset.folder??"";this._close(),H(Qe(e?e.split("/"):[]))}_handleKeepStation(){m.dispatch(dm(this.ref)),this._close()}_handleMoreLikeThis(){m.dispatch(yt({kind:"more-like-station",ref:this.ref}))}_handleRemoveFromPlaylist(){this.playlistId&&m.dispatch(Xp({playlistId:this.playlistId,ref:this.ref})),this._close()}_handleRemoveStation(){m.dispatch(yt({kind:"remove-station",ref:this.ref}))}_handleRemoveVideo(){m.dispatch(yt({kind:"remove-video",ref:this.ref}))}_handleEdit(){m.dispatch(yt({kind:"edit-item",ref:this.ref}))}_handleOpenOnYouTube(t){const e=t.currentTarget.dataset.url;this._close(),e&&window.open(e,"_blank","noopener,noreferrer")}_snapshot(){for(const t of this._playlists.value){const e=t.entries.find(s=>s.ref===this.ref);if(e)return e.snapshot}}render(){this._inputs.value;const t=rt(m.getState(),this.ref),e=this._favorites.value.has(this.ref),s=zt(m.getState(),this.playlistId);let n=this._snapshot()?.title||"This item",r=t.available?"":Cm(t.reason);t.available&&t.kind==="track"?(n=t.track.title,r=ap(t.track)):t.available&&t.kind==="video"?(n=t.video.title,r=t.video.subtitle):t.available&&(n=t.station.name,r=`${t.station.subtitle} · Live radio`);const o=t.available&&t.kind==="video"?t.video:void 0,a=t.available&&t.kind==="station"?t.station:void 0,l=q(this.ref),d=a!==void 0&&Ra(a)!==void 0;return c`
            <div class="rl-column rl-gap-xs ms-sheet-head">
                <h2 class="rl-text-l rl-font-bold rl-text-truncate">${n}</h2>
                <p class="rl-text-m rl-text-truncate ms-text-muted">${r}</p>
            </div>
            <div class="ms-menu rl-column" role="menu">
                ${t.available||e?this._renderEntry(e?Vi:Gf,e?"Remove from favorites":"Add to favorites",this._handleFavorite):$}
                ${t.available&&Fi(this.ref)?this._renderEntry(Ni,"Add to playlist…",this._handleAddToPlaylist):$}
                ${t.available&&t.kind==="track"?c`
                        <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" role="menuitem" data-folder=${t.track.folder} @click=${this._handleShowFolder}>
                            <span class="ms-menu-icon">${Bi}</span>
                            <span class="rl-text-truncate rl-width-fill">Show in folder · ${t.track.folder?t.track.folder.split("/").join(" › "):"Dropbox"}</span>
                        </button>
                    `:$}
                ${o?c`
                        <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" role="menuitem" data-url=${o.watchUrl} @click=${this._handleOpenOnYouTube}>
                            <span class="ms-menu-icon">${Kf}</span>
                            <span class="rl-text-truncate rl-width-fill">Open on YouTube</span>
                        </button>
                    `:$}
                ${a&&!a.kept?this._renderEntry(Nr,"Add to my stations",this._handleKeepStation):$}
                ${d?this._renderEntry(zl,"More like this",this._handleMoreLikeThis):$}
                ${o||a?.kept?this._renderEntry(Xf,"Edit…",this._handleEdit):$}
                ${s&&!mt(s)?this._renderEntry(Ut,`Remove from ${s.name}`,this._handleRemoveFromPlaylist):$}
                ${a?.kept?this._renderEntry(Ut,"Remove station…",this._handleRemoveStation,!0):$}
                ${l?.kind==="video"?this._renderEntry(Ut,"Remove video…",this._handleRemoveVideo,!0):$}
            </div>
            ${A(o,()=>c`
                <p class="rl-text-m ms-text-muted rl-padding-x-s rl-padding-y-s">Plays while the app is open. YouTube pauses the video when the screen locks.</p>
            `)}
        `}_renderEntry(t,e,s,i=!1){return c`
            <button class="ms-menu-item rl-row rl-nowrap rl-gap-m ${T({"ms-menu-item--danger":i})}" role="menuitem" @click=${s}>
                <span class="ms-menu-icon">${t}</span>
                <span class="rl-text-truncate rl-width-fill">${e}</span>
            </button>
        `}};Zl([f()],sr.prototype,"ref",2);Zl([f({attribute:"playlist-id"})],sr.prototype,"playlistId",2);sr=Zl([E("ms-item-menu")],sr);function Vm(t,e){switch(e.kind){case"library":{const s=Us(t).nodes.get(pe(e.folder));return{refs:s?xw(s).map(i=>ct(i.id)):[]}}case"youtube":{const i=(e.artist===void 0?Wt(t):Er(Pr(t),e.artist)?.videos??[]).map(n=>n.ref);return{refs:i,from:{kind:"list",refs:i}}}case"playlist":{const s=zt(t,e.playlistId);return s?{refs:s.entries.map(i=>i.ref),from:$i(s)}:{refs:[]}}}}function G8(t,e){return Vm(t,e).refs.some(s=>rt(t,s).available)}const Z8=U("player/shuffleList",async(t,{getState:e,dispatch:s})=>{await s(Q4(Vm(e(),t)))}),J8=U("player/playPlaylist",async(t,{getState:e,dispatch:s})=>{const i=zt(e(),t);if(!i)return;const n=H6(i.entries.map(r=>r.ref),r=>rt(e(),r).available);n&&(s(Op()),await s(fi({ref:n,context:$i(i),from:$m(i)})))});var Q8=Object.defineProperty,t7=Object.getOwnPropertyDescriptor,jm=(t,e,s,i)=>{for(var n=i>1?void 0:i?t7(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&Q8(e,s,n),n};const e7="ms-menu-item rl-row rl-nowrap rl-gap-m";function Io(t,e,s){return`${t.toLocaleString()} ${t===1?e:s}`}let Da=class extends M{constructor(){super(...arguments),this._inputs=new x(this,Ui),this._playlists=new x(this,Pe)}_handleShuffle(){!this.list||!gd(this.list)||(m.dispatch(Z8(this.list)),m.dispatch(J()),H(He("player")))}_handlePlay(){this.list?.kind==="playlist"&&(m.dispatch(J8(this.list.playlistId)),m.dispatch(J()),H(He("player")))}_handleRename(){this.list?.kind==="playlist"&&m.dispatch(yt({kind:"rename-playlist",playlistId:this.list.playlistId}))}_handleAskDelete(){this.list?.kind==="playlist"&&m.dispatch(yt({kind:"delete-playlist",playlistId:this.list.playlistId}))}_handleAddEntry(t){const e=em(t);m.dispatch(J()),e&&sm(e.action)}_head(t){const e=m.getState();switch(t.kind){case"radio":return{title:"Radio",subtitle:Io(Ey(e).length,"station","stations")};case"library":{const s=Us(e).nodes.get(pe(t.folder));return{title:s?.path.at(-1)??t.folder.at(-1)??"Library",subtitle:Io(s?.trackCount??0,"track","tracks")}}case"youtube":{const s=t.artist===void 0?void 0:Er(Pr(e),t.artist),i=t.artist===void 0?Wt(e):s?.videos??[];return{title:s?.name??t.artist??"YouTube",subtitle:Io(i.length,"video","videos")}}case"playlist":{const s=zt(e,t.playlistId);return{title:s?.name??"Playlist",subtitle:s?Ll(s):""}}}}render(){const{list:t}=this;if(!t)return $;this._inputs.value,this._playlists.value;const e=m.getState(),s=this._head(t),i=gd(t),n=i&&G8(e,t),r=t.kind==="playlist"?zt(e,t.playlistId):void 0,o=r!==void 0&&!mt(r),a=f_(t);return c`
            <div class="rl-column rl-gap-xs ms-sheet-head">
                <h2 class="rl-text-l rl-font-bold rl-text-truncate">${s.title}</h2>
                <p class="rl-text-m rl-text-truncate ms-text-muted">${s.subtitle}</p>
            </div>
            <div class="ms-menu rl-column" role="menu">
                ${r?this._renderEntry(Ls,"Play",this._handlePlay,{disabled:!n}):$}
                ${i?this._renderEntry(Yf,"Shuffle",this._handleShuffle,{disabled:!n}):$}
                ${o?this._renderEntry(Xf,"Rename…",this._handleRename):$}
                ${o?this._renderEntry(Ut,"Delete…",this._handleAskDelete,{danger:!0}):$}
                ${A(i&&a.length>0,()=>c`<div class="ms-menu-rule" role="separator"></div>`)}
                ${a.map(l=>tm(l,e7,this._handleAddEntry))}
            </div>
        `}_renderEntry(t,e,s,{disabled:i=!1,danger:n=!1}={}){return c`
            <button class="ms-menu-item rl-row rl-nowrap rl-gap-m ${T({"ms-menu-item--danger":n})}" role="menuitem" ?disabled=${i} @click=${s}>
                <span class="ms-menu-icon">${t}</span>
                <span class="rl-text-truncate rl-width-fill">${e}</span>
            </button>
        `}};jm([f({attribute:!1})],Da.prototype,"list",2);Da=jm([E("ms-list-menu")],Da);var s7=Object.defineProperty,i7=Object.getOwnPropertyDescriptor,Ws=(t,e,s,i)=>{for(var n=i>1?void 0:i?i7(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&s7(e,s,n),n};let ls=class extends M{constructor(){super(...arguments),this.mode="create",this.ref="",this._name=""}connectedCallback(){super.connectedCallback(),this.mode==="rename"&&(this._name=zt(m.getState(),this.playlistId)?.name??"")}async firstUpdated(){await this._input?.updateComplete,this._input?.focus()}_handleInput(t){this._name=t.target.value??""}_handleSubmit(t){t.preventDefault();const e=this._name.trim();if(e){if(this.mode==="rename"){this.playlistId&&m.dispatch(n3({id:this.playlistId,name:e})),m.dispatch(J());return}m.dispatch(Al({name:e,refs:[this.ref]})),m.dispatch(J())}}_handleCancel(){this.mode==="create"?m.dispatch(yt({kind:"add-to-playlist",ref:this.ref})):m.dispatch(J())}render(){const t=this.mode==="rename";return c`
            <form class="rl-column rl-gap-m" @submit=${this._handleSubmit}>
                <div class="rl-column rl-gap-xs ms-sheet-head">
                    <h2 class="rl-text-l rl-font-bold">${t?"Rename playlist":"New playlist"}</h2>
                    ${t?$:c`<p class="rl-text-m ms-text-muted">What you were adding goes in it.</p>`}
                </div>
                <wa-input
                    label="Name"
                    autocomplete="off"
                    maxlength=${we}
                    .value=${this._name}
                    @input=${this._handleInput}
                ></wa-input>
                <div class="rl-row rl-gap-m ms-sheet-actions">
                    <wa-button appearance="plain" @click=${this._handleCancel}>Cancel</wa-button>
                    <wa-button type="submit" variant="brand" ?disabled=${!this._name.trim()}>${t?"Save":"Create"}</wa-button>
                </div>
            </form>
        `}};Ws([f()],ls.prototype,"mode",2);Ws([f()],ls.prototype,"ref",2);Ws([f({attribute:"playlist-id"})],ls.prototype,"playlistId",2);Ws([D()],ls.prototype,"_name",2);Ws([z("wa-input")],ls.prototype,"_input",2);ls=Ws([E("ms-playlist-name-form")],ls);var n7=Object.defineProperty,r7=Object.getOwnPropertyDescriptor,Um=(t,e,s,i)=>{for(var n=i>1?void 0:i?r7(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&n7(e,s,n),n};let Ba=class extends M{constructor(){super(...arguments),this.ref="",this._playlists=new x(this,Pe),this._inputs=new x(this,Ui)}_handleToggle(t){const e=t.target.dataset.playlist;e&&m.dispatch(Zp({playlistId:e,ref:this.ref}))}_handleNew(){m.dispatch(yt({kind:"new-playlist",ref:this.ref}))}_handleDone(){m.dispatch(J())}render(){this._inputs.value;const t=rt(m.getState(),this.ref),e=t.available?_y(t):"";return c`
            <div class="rl-column rl-gap-xs ms-sheet-head">
                <h2 class="rl-text-l rl-font-bold">Add to playlist</h2>
                <p class="rl-text-m rl-text-truncate ms-text-muted">${e}</p>
            </div>
            <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" @click=${this._handleNew}>
                <span class="ms-menu-icon">${Nr}</span>
                <span class="rl-width-fill">New playlist…</span>
            </button>
            <div class="ms-check-list rl-column" role="group" aria-label="Playlists">
                ${kt(this._playlists.value,s=>s.id,s=>c`
                    <label class="ms-check-row rl-row rl-nowrap rl-gap-m">
                        <span class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                            <input
                                type="checkbox"
                                data-playlist=${s.id}
                                .checked=${qu(Ss(s,this.ref))}
                                ?disabled=${!t.available&&!Ss(s,this.ref)}
                                @change=${this._handleToggle}
                            >
                            <span class="ms-menu-icon">${mt(s)?Vi:Ni}</span>
                            <span class="rl-text-truncate rl-width-fill">${s.name}</span>
                        </span>
                        <span class="rl-text-m ms-text-muted">${s.entries.length.toLocaleString()}</span>
                    </label>
                `)}
            </div>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button variant="brand" @click=${this._handleDone}>Done</wa-button>
            </div>
        `}};Um([f()],Ba.prototype,"ref",2);Ba=Um([E("ms-playlist-picker")],Ba);var o7=Object.defineProperty,a7=Object.getOwnPropertyDescriptor,Jl=(t,e,s,i)=>{for(var n=i>1?void 0:i?a7(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&o7(e,s,n),n};const l7={"item-menu":"Actions","list-menu":"Actions","add-to-playlist":"Add to playlist","new-playlist":"New playlist","rename-playlist":"Rename playlist","delete-playlist":"Delete playlist","more-like-station":"More like this","remove-station":"Remove station","remove-video":"Remove video","edit-item":"Edit"};function c7(t){return t.kind==="add"?Nm[t.form].title:l7[t.kind]}let ir=class extends M{constructor(){super(...arguments),this._sheet=new x(this,wd),this._playlists=new x(this,Pe),this._compact=new is(this,Di),this._place=()=>{const t=this._dialog;if(!t)return;const e=this._anchor();if(!e){for(const a of["top","left","max-height"])t.style.removeProperty(a);return}const s=t.offsetHeight-t.clientHeight,i={width:window.innerWidth,height:window.innerHeight},{top:n,left:r,maxHeight:o}=w_(i,e,{width:t.offsetWidth,height:t.scrollHeight+s});t.style.top=`${n}px`,t.style.left=`${r}px`,t.style.maxHeight=`${o}px`}}connectedCallback(){super.connectedCallback(),window.addEventListener("resize",this._place)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("resize",this._place),this._bodySize?.disconnect()}firstUpdated(){this._bodySize=new ResizeObserver(this._place),this._body&&this._bodySize.observe(this._body)}_isDrawer(){return this._sheet.value?.kind==="add"&&!this._compact.matches}_anchor(){const t=this._sheet.value;if(!(this._compact.matches||!t||!("anchor"in t)))return t.anchor}updated(){const t=this._dialog;t&&(this._sheet.value&&!t.open?t.showModal():!this._sheet.value&&t.open&&t.close(),this._place())}_close(){m.dispatch(J())}_handleDialogClose(){wd(m.getState())&&this._close()}_handleDialogClick(t){t.target===this._dialog&&this._close()}_handleDelete(){const t=this._sheet.value;t?.kind==="delete-playlist"&&(m.dispatch(r3(t.playlistId)),this._close(),Ae()===ee(t.playlistId)&&H(ee(),{replace:!0}))}_handleRemoveStation(){const t=this._sheet.value;if(t?.kind!=="remove-station")return;const e=q(t.ref);e?.kind==="station"&&m.dispatch(Cl(e.id)),this._close()}_handleRemoveVideo(){const t=this._sheet.value;if(t?.kind!=="remove-video")return;const e=q(t.ref);e?.kind==="video"&&m.dispatch(kl(e.id)),this._close()}render(){const t=this._sheet.value,e=this._compact.matches;return c`
            <dialog
                class="ms-sheet ${T({"ms-sheet--bottom":e,"ms-sheet--drawer":this._isDrawer(),"ms-sheet--anchored":this._anchor()!==void 0})}"
                aria-label=${t?c7(t):"Sheet"}
                @close=${this._handleDialogClose}
                @click=${this._handleDialogClick}
            >
                <div class="ms-sheet-body rl-column rl-gap-m">
                    ${t?this._renderContent(t):$}
                </div>
            </dialog>
        `}_renderContent(t){switch(t.kind){case"item-menu":return c`<ms-item-menu .ref=${t.ref} .playlistId=${t.playlistId}></ms-item-menu>`;case"list-menu":return c`<ms-list-menu .list=${t.list}></ms-list-menu>`;case"add-to-playlist":return c`<ms-playlist-picker .ref=${t.ref}></ms-playlist-picker>`;case"new-playlist":return c`<ms-playlist-name-form mode="create" .ref=${t.ref}></ms-playlist-name-form>`;case"rename-playlist":return c`<ms-playlist-name-form mode="rename" .playlistId=${t.playlistId}></ms-playlist-name-form>`;case"delete-playlist":return this._renderDeletePlaylist(t.playlistId);case"more-like-station":return c`<ms-more-like-this .ref=${t.ref} ?compact=${this._compact.matches} sheet></ms-more-like-this>`;case"remove-station":return this._renderRemoveStation(t.ref);case"remove-video":return this._renderRemoveVideo(t.ref);case"edit-item":return c`<ms-edit-item-form .ref=${t.ref}></ms-edit-item-form>`;case"add":return c`<ms-add-drawer .form=${t.form}></ms-add-drawer>`}}_renderDeletePlaylist(t){const e=zt(m.getState(),t);return c`
            <h2 class="rl-text-l rl-font-bold ms-sheet-head">Delete “${e?.name??"this playlist"}”?</h2>
            <p class="ms-text-muted">The tracks and videos in it stay where they are; only the playlist goes. This can’t be undone.</p>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button appearance="plain" @click=${this._close}>Cancel</wa-button>
                <wa-button variant="danger" @click=${this._handleDelete}>Delete playlist</wa-button>
            </div>
        `}_renderRemoveStation(t){const e=es(m.getState(),t);return c`
            <h2 class="rl-text-l rl-font-bold ms-sheet-head">Remove “${e?.name??"this station"}”?</h2>
            <p class="ms-text-muted">${e?.source==="directory"?"You can find it again online.":"You can add it again with its stream link."}</p>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button appearance="plain" @click=${this._close}>Cancel</wa-button>
                <wa-button variant="danger" @click=${this._handleRemoveStation}>Remove station</wa-button>
            </div>
        `}_renderRemoveVideo(t){const e=pi(m.getState(),t),s=this._playlists.value.filter(i=>Ss(i,t)).length;return c`
            <h2 class="rl-text-l rl-font-bold ms-sheet-head">Remove “${e?.title??"this video"}”?</h2>
            <p class="ms-text-muted">
                ${s>0?`It is in ${s===1?"a playlist":`${s} playlists`}, which will keep it, shown as removed.`:"You can add it again with its link."}
            </p>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button appearance="plain" @click=${this._close}>Cancel</wa-button>
                <wa-button variant="danger" @click=${this._handleRemoveVideo}>Remove video</wa-button>
            </div>
        `}};Jl([z("dialog")],ir.prototype,"_dialog",2);Jl([z(".ms-sheet-body")],ir.prototype,"_body",2);ir=Jl([E("ms-sheets")],ir);const d7="0.1.0";var u7=Object.defineProperty,h7=Object.getOwnPropertyDescriptor,Ql=(t,e,s,i)=>{for(var n=i>1?void 0:i?h7(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&u7(e,s,n),n};let nr=class extends M{constructor(){super(...arguments),this._newBuild=new x(this,Gh),this._theme=Cu(),this._accent=Bf()}_handleClose(){Tn()}connectedCallback(){super.connectedCallback(),m.dispatch(ys()),this._stopFollowingTheme=Km(t=>{this._theme=t}),this._stopFollowingAccent=yb(t=>{this._accent=t})}disconnectedCallback(){super.disconnectedCallback(),this._stopFollowingTheme?.(),this._stopFollowingTheme=void 0,this._stopFollowingAccent?.(),this._stopFollowingAccent=void 0}_handleReload(){location.reload()}_handleSystemTheme(){Wm("system")}_handleThemeSwitch(){Xm()}_handleAccentChange(t){gb(Pl(t.target.value))}render(){return c`
            <div class="ms-panel rl-column rl-height-fill">
                ${xt({title:"Settings",keepTitle:!0,actions:c`<button class="ms-icon-btn ms-settings-close" aria-label="Close settings" @click=${this._handleClose}>${Ut}</button>`})}
                <div class="rl-column rl-gap-xl rl-padding-x-l rl-padding-y-xl rl-height-fill rl-scroll">
                    ${this._renderSection("about","About",this._renderAbout(),this._newBuild.value)}
                    ${this._renderSection("appearance","Appearance",this._renderAppearance())}
                </div>
            </div>
        `}_renderSection(t,e,s,i=!1){return c`
            <section class="rl-column rl-gap-m" aria-labelledby="ms-settings-${t}">
                <h2 id="ms-settings-${t}" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted">${e}</h2>
                <div class="rl-column rl-gap-m rl-padding-l rl-radius-m ${T({"ms-card":!i,"ms-notice":i})}">${s}</div>
            </section>
        `}_renderAbout(){return c`
            <div class="rl-row rl-justify-between rl-gap-m">
                <div class="rl-row rl-align-center rl-gap-l">
                    <span class="ms-about-mark">${Hf}</span>
                    <div class="rl-column rl-gap-xs">
                        <strong>${n2(location.hostname)}</strong>
                        <span class="rl-text-m ms-text-muted">${d7} · ${Xh.commit}</span>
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
        `}_renderAppearance(){const t=this._theme==="system";return c`
            <div class="rl-column rl-gap-s">
                <span id="ms-settings-theme" class="rl-font-bold">Theme</span>
                <div class="ms-segmented rl-row rl-gap-xs rl-padding-xs rl-radius-l" role="group" aria-labelledby="ms-settings-theme">
                    <button class="ms-icon-btn ms-segment" type="button" title="System" aria-label="System" aria-pressed=${t?"true":"false"} @click=${this._handleSystemTheme}>${Vd}</button>
                    <button class="ms-icon-btn ms-segment" type="button" title="Light or dark" aria-label="Light or dark" aria-pressed=${t?"false":"true"} @click=${this._handleThemeSwitch}>${Hd}</button>
                </div>
                <p class="rl-text-m ms-text-muted">
                    <span class="ms-hint-icon" role="img" aria-label="System">${Vd}</span> follows your device’s light or dark setting.
                    <span class="ms-hint-icon" role="img" aria-label="Light or dark">${Hd}</span> switches between light and dark.
                </p>
            </div>
            <div class="rl-column rl-gap-s">
                <span id="ms-settings-accent" class="rl-font-bold">Accent</span>
                <div class="rl-row rl-gap-s" role="radiogroup" aria-labelledby="ms-settings-accent">
                    ${Df.map(e=>c`
                        <label class="ms-swatch" data-accent=${e.value} title=${e.label}>
                            <input type="radio" name="accent" value=${e.value} aria-label=${e.label} .checked=${e.value===this._accent} @change=${this._handleAccentChange} />
                        </label>
                    `)}
                </div>
            </div>
        `}};Ql([D()],nr.prototype,"_theme",2);Ql([D()],nr.prototype,"_accent",2);nr=Ql([E("ms-settings-page")],nr);/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const bu=Ai(class extends Ti{constructor(){super(...arguments),this.key=$}render(t,e){return this.key=t,e}update(t,[e,s]){return e!==this.key&&(Za(t),this.key=e),s}});var p7=Object.defineProperty,f7=Object.getOwnPropertyDescriptor,qr=(t,e,s,i)=>{for(var n=i>1?void 0:i?f7(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&p7(e,s,n),n};const m7=[{label:"+ Add video",run:()=>Vr("video")}],_u=new WeakMap;function v7(t){let e=_u.get(t);return e||(e=t.videos.map(s=>({ref:s.ref})),_u.set(t,e)),e}function g7(t,e){return e?String(t):`${t.toLocaleString()} ${t===1?"video":"videos"}`}const xu=new om(sessionStorage,"ms.youtube.scroll");let Si=class extends M{constructor(){super(...arguments),this.route={page:"youtube"},this.compact=!1,this._videos=new x(this,Wt),this._folders=new x(this,Pr),this._placing=Promise.resolve(),this._shownRowHeight=ii.regular,this._tops=new Map}get _open(){const{artist:t}=this.route;return t===void 0?void 0:Er(this._folders.value,t)}get _rowHeight(){return this.compact?ii.compact:ii.regular}disconnectedCallback(){super.disconnectedCallback(),this._saveScroll()}willUpdate(t){(t.has("route")||t.has("compact"))&&this._saveScroll()}updated(t){this._shownRowHeight=this._rowHeight,(t.has("route")||t.has("compact"))&&(this._placing=this._placeLists(Yl(this.route))),this._leaveMissingFolder()}_saveScroll(){for(const[t,e]of this._tops)xu.set(t,e);this._tops.clear()}_handleScroll(t){const e=t.currentTarget;this._tops.set(e.dataset.view??"",e.scrollTop/this._shownRowHeight)}async getUpdateComplete(){const t=await super.getUpdateComplete();return await this._placing,t}async _placeLists(t){await Promise.all([...this.querySelectorAll("ms-item-list")].map(s=>s.updateComplete));const e=this._rowHeight;for(const s of this._lists??[])s.scrollTop=Math.round((xu.get(s.dataset.view??"")??0)*e);this._showRow(this.querySelector(".ms-row--open")),t!==void 0&&this._showRow(this.querySelector(`.ms-row[data-ref="${CSS.escape(t)}"]`))}_showRow(t){ql(t?.closest(".ms-youtube-list"),t)}_leaveMissingFolder(){const{artist:t}=this.route;if(t===void 0||this._open)return;const e=Is(Ae());e?.page!=="youtube"||e.artist!==t||Pi(gs())}_handleFolderClick(t){const e=t.target;if(e.closest("ms-list-actions"))return;const s=e.closest(".ms-row[data-href]"),i=s?.dataset.href;!s||!i||t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0||(t.preventDefault(),!s.classList.contains("ms-row--open")&&il(i,this._open===void 0?0:1))}render(){if(this._videos.value.length===0)return c`
                <div class="ms-youtube rl-column">
                    ${xt({title:"YouTube"})}
                    <div class="rl-column rl-padding-y-m rl-height-fill rl-scroll">
                        ${ns("No YouTube videos",m7)}
                    </div>
                </div>
            `;const t=this._open;return c`
            <div class="ms-youtube rl-column">
                ${xt(t?{back:{label:"YouTube",path:gs()},title:t.name,menu:{kind:"youtube",artist:t.name}}:{title:"YouTube",menu:{kind:"youtube"}})}
                ${this.compact?this._renderList(t):this._renderColumns(t)}
            </div>
        `}_renderList(t){const e=t?.key??"";return bu(e,c`
            <div class="ms-youtube-list rl-height-fill rl-scroll" data-view=${e} @scroll=${this._handleScroll}>
                ${t?this._renderFolder(t):this._renderTop(void 0,!1)}
            </div>
        `)}_renderColumns(t){return c`
            <div class="ms-columns rl-row rl-nowrap-scroll rl-height-fill" style=${K({"--ms-parent-columns":t?"1":"0"})}>
                <div
                    class="ms-youtube-list ms-column rl-height-fill rl-scroll ${T({"ms-column--last":!t})}"
                    data-view=""
                    @scroll=${this._handleScroll}
                >
                    ${this._renderTop(t,t!==void 0)}
                </div>
                ${t?bu(t.key,c`
                        <div class="ms-youtube-list ms-column ms-column--last rl-height-fill rl-scroll" data-view=${t.key} @scroll=${this._handleScroll}>
                            ${this._renderFolder(t)}
                        </div>
                    `):$}
            </div>
        `}_renderTop(t,e){return c`
            <div
                class="ms-video-folders ${T({"ms-rows--compact":this.compact,"ms-rows--narrow":e})}"
                style=${K({"--ms-row-h":`${this._rowHeight}px`})}
                role="list"
                @click=${this._handleFolderClick}
            >
                ${kt(this._folders.value,s=>s.key,s=>this._renderFolderRow(s,s.key===t?.key,e))}
            </div>
        `}_renderFolderRow(t,e,s){const i=gs(t.name);return c`
            <div class="ms-row rl-row rl-nowrap rl-gap-m rl-padding-x-l ${T({"ms-row--open":e})}" data-href=${i} role="listitem" aria-current=${e?"true":$}>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class="ms-row-lead ms-row-icon ms-row-icon--folder">${Bi}</span>
                    <a class="ms-row-main rl-text-truncate rl-width-fill" href=${Vt(i)}>${t.name}</a>
                </div>
                <span class="ms-row-meta rl-row rl-nowrap rl-gap-xs rl-text-m ms-text-muted">
                    ${g7(t.videos.length,this.compact||s)}
                    <span class="ms-row-icon">${$e}</span>
                </span>
                <ms-list-actions .list=${{kind:"youtube",artist:t.name}} label=${t.name}></ms-list-actions>
            </div>
        `}_renderFolder(t){return c`<ms-item-list .items=${v7(t)} .from=${"folder"} ?compact=${this.compact}></ms-item-list>`}};qr([f({attribute:!1})],Si.prototype,"route",2);qr([f({type:Boolean})],Si.prototype,"compact",2);qr([Iu(".ms-youtube-list")],Si.prototype,"_lists",2);Si=qr([E("ms-youtube-source")],Si);var w7=Object.defineProperty,y7=Object.getOwnPropertyDescriptor,tc=(t,e,s,i)=>{for(var n=i>1?void 0:i?y7(e,s):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(i?o(e,s,n):o(n))||n);return i&&n&&w7(e,s,n),n};function $u(){return c`
        <div class="rl-column rl-align-center rl-padding-y-2xl" role="status" aria-label="Loading">
            <wa-spinner class="ms-page-spinner"></wa-spinner>
        </div>
    `}function b7(){const[t]=performance.getEntriesByType("navigation");return t===void 0||t.type==="navigate"}let rr=class extends M{constructor(){super(...arguments),this._route={page:"library"},this._libraryHref=He("library"),this._restored=new x(this,O3),this._status=new x(this,Kt),this._currentTrackId=new x(this,Sl),this._compact=new is(this,Di),this._searchOpen=new x(this,yf),this._boxShown=new x(this,P3),this._boxCorner=new x(this,E3),this._target=this._route,this._opened=!1,this._started=!1,this._bars=new Map,this._handleRouteChange=()=>{if(!this._opened)return;e_();const t=Ae(),e=this._started?void 0:U1(t,{fresh:b7(),picksUp:Dp(m.getState())});if(e){H(e,{replace:!0});return}const s=W1();if(t==="/"){H($s,{replace:!0});return}const i=(t===this._under?.path&&s===void 0?this._under.route:Is(t))??{page:"not-found"},n=Y1(i,s);n.page==="library"&&(this._libraryHref=t),he(n)||(this._under={path:t,route:n});const r=this._started?this._transitionFor(this._target,n):void 0;this._started=!0,this._target=n,r?Wb(r,()=>this._showTarget()):this._route=n},this._handleKeydown=t=>{t.key!=="Escape"||t.defaultPrevented||!he(this._route)||t.target instanceof Element&&t.target.closest("dialog[open], [popover]")||Tn()},this._handlePageShow=t=>{t.persisted&&this._route.page!=="auth-callback"&&m.dispatch(qe())}}connectedCallback(){super.connectedCallback(),window.addEventListener("popstate",this._handleRouteChange),window.addEventListener("pageshow",this._handlePageShow),window.addEventListener("keydown",this._handleKeydown)}_open(){this._opened=!0,this._handleRouteChange(),this._route.page!=="auth-callback"&&m.dispatch(qe())}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("popstate",this._handleRouteChange),window.removeEventListener("pageshow",this._handlePageShow),window.removeEventListener("keydown",this._handleKeydown),this._barSize?.disconnect(),this._bars.clear()}_transitionFor(t,e){if(he(t)||he(e))return;const s=this._compact.matches?V1(t,e):void 0;if(s&&t.page==="youtube")return s;if(this._status.value==="connected")return s||(j1(t,e)&&this._currentTrackId.value!==void 0?"player":void 0)}async _showTarget(){this._route=this._target,await this.updateComplete,await Gb(this)}_handlePanelBackdrop(t){t.target===t.currentTarget&&Tn()}willUpdate(){!this._opened&&this._restored.value&&this._open(),this.dataset.layout=this._compact.matches?"compact":"regular",this._boxFloats()?this.dataset.box=this._boxCorner.value:delete this.dataset.box}_boxFloats(){if(!this._boxShown.value||this._route.page==="auth-callback")return!1;const t=he(this._route);return(t?this._under?.route:this._route)?.page!=="player"||t||this._searchOpen.value}updated(){const t=new Map,e=this.querySelector("ms-top-bar");if(e&&t.set(e,"--ms-top-bar-height"),!(t.size===this._bars.size&&[...t.keys()].every(s=>this._bars.has(s)))){this._bars=t,this._barSize??=new ResizeObserver(s=>{for(const{target:i}of s){const n=this._bars.get(i);n&&this.style.setProperty(n,`${i.offsetHeight}px`)}}),this._barSize.disconnect();for(const s of t.keys())this._barSize.observe(s)}}render(){if(!this._opened)return c`<main class="ms-shell ms-main">${$u()}</main>`;if(this._route.page==="auth-callback")return c`
                <main class="ms-shell ms-main">
                    <ms-auth-callback></ms-auth-callback>
                </main>
            `;const t=this._compact.matches,e=this._route,s=he(e),i=this._searchOpen.value,n=s?this._under?.route:e,r=t&&(s||i),o=c`
            <ms-tab-bar
                .active=${s||e.page==="not-found"?void 0:e.page}
                .libraryHref=${this._libraryHref}
                ?compact=${t}
                ?inert=${r}
            ></ms-tab-bar>
        `;return c`
            <ms-sheets></ms-sheets>
            <div class="ms-shell rl-nowrap rl-align-stretch ${T({"rl-column":t,"rl-row":!t})}">
                ${t?$:o}
                <div class="ms-content rl-column rl-width-fill rl-height-fill">
                    <ms-top-bar ?compact=${t} ?inert=${s}></ms-top-bar>
                    <div class="ms-stage rl-height-fill">
                        <main class="ms-main" ?inert=${s||i}>
                            <div class="ms-page">${A(n,a=>this._renderPage(a))}</div>
                        </main>
                        ${A(i,()=>c`<ms-search-overlay ?compact=${t}></ms-search-overlay>`)}
                        ${A(this._boxFloats(),()=>c`<ms-player-box></ms-player-box>`)}
                    </div>
                    ${he(e)?this._renderPanel(e.page,t):$}
                </div>
                ${t?o:$}
            </div>
        `}_renderPanel(t,e){const s=!e,i=T({"ms-panel-dialog":s,"rl-column":s,"rl-width-m":s}),n=e?"true":$;return c`
            <div
                class="ms-panel-overlay ${T({"ms-panel-overlay--dialog":s,"rl-frame":s})}"
                @click=${s?this._handlePanelBackdrop:$}
            >
                ${t==="dropbox"?c`<ms-dropbox-panel class=${i} role="dialog" aria-modal=${n} aria-label="Dropbox"></ms-dropbox-panel>`:c`<ms-settings-page class=${i} role="dialog" aria-modal=${n} aria-label="Settings"></ms-settings-page>`}
            </div>
        `}_renderPage(t){if(this._status.value==="restoring")return $u();switch(t.page){case"library":return c`<ms-library-page .route=${t}></ms-library-page>`;case"radio":return t.directory===void 0?c`<ms-radio-source .route=${t} ?compact=${this._compact.matches}></ms-radio-source>`:c`<ms-station-directory .view=${t.directory} ?compact=${this._compact.matches}></ms-station-directory>`;case"youtube":return c`<ms-youtube-source .route=${t} ?compact=${this._compact.matches}></ms-youtube-source>`;case"playlists":return c`<ms-playlists-page .route=${t}></ms-playlists-page>`;case"player":return c`<ms-player-page></ms-player-page>`;case"not-found":return c`
                    <div class="rl-column rl-height-fill">
                        ${xt({title:"Not found",back:{label:"Library",path:$s}})}
                        ${ns("Nothing is at this address")}
                    </div>
                `;case"settings":case"dropbox":case"auth-callback":return $}}};tc([D()],rr.prototype,"_route",2);tc([D()],rr.prototype,"_libraryHref",2);rr=tc([E("ms-app")],rr);Gm();Zm();R1();T1();_7();async function _7(){const t=await Rb();hb(t.plays),D4(t.volume),N4(t.boxCorner),ib(t.stations),lb(t.playlists),vb(t.videos),A4(),Z3(),fw(),T4(),jb(t.sync,t.volume),tb(t.shuffle),K4(t.resumePoint),m.dispatch(R3())}export{Qh as _};
