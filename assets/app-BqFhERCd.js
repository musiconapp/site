import{o as km,a as Sm,g as pu,b as Lm,p as Am,s as Em,c as Tm,f as Pm}from"./theme-5r1ANgOa.js";import{D as Rm,c as Mm,a as Om,s as Im,t as zm,f as Fm,b as Be,A as ys,d as Dm}from"./count-installs-BqJ3xqex.js";/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var fu=()=>({checkValidity(t){const e=t.input,s={message:"",isValid:!0,invalidKeys:[]};if(!e)return s;let i=!0;if("checkValidity"in e&&(i=e.checkValidity()),i)return s;if(s.isValid=!1,"validationMessage"in e&&(s.message=e.validationMessage),!("validity"in e))return s.invalidKeys.push("customError"),s;for(const r in e.validity){if(r==="valid")continue;const n=r;e.validity[n]&&s.invalidKeys.push(n)}return s}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var mu=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Bm=Object.defineProperty,Nm=Object.getOwnPropertyDescriptor,vu=t=>{throw TypeError(t)},m=(t,e,s,i)=>{for(var r=i>1?void 0:i?Nm(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&Bm(e,s,r),r},gu=(t,e,s)=>e.has(t)||vu("Cannot "+s),Vm=(t,e,s)=>(gu(t,e,"read from private field"),e.get(t)),jm=(t,e,s)=>e.has(t)?vu("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,s),Um=(t,e,s,i)=>(gu(t,e,"write to private field"),e.set(t,s),s);/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const pr=globalThis,Na=pr.ShadowRoot&&(pr.ShadyCSS===void 0||pr.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Va=Symbol(),Gl=new WeakMap;let wu=class{constructor(e,s,i){if(this._$cssResult$=!0,i!==Va)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=s}get styleSheet(){let e=this.o;const s=this.t;if(Na&&e===void 0){const i=s!==void 0&&s.length===1;i&&(e=Gl.get(s)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&Gl.set(s,e))}return e}toString(){return this.cssText}};const Hm=t=>new wu(typeof t=="string"?t:t+"",void 0,Va),yt=(t,...e)=>{const s=t.length===1?t[0]:e.reduce((i,r,n)=>i+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+t[n+1],t[0]);return new wu(s,t,Va)},qm=(t,e)=>{if(Na)t.adoptedStyleSheets=e.map(s=>s instanceof CSSStyleSheet?s:s.styleSheet);else for(const s of e){const i=document.createElement("style"),r=pr.litNonce;r!==void 0&&i.setAttribute("nonce",r),i.textContent=s.cssText,t.appendChild(i)}},Jl=Na?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let s="";for(const i of e.cssRules)s+=i.cssText;return Hm(s)})(t):t;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:Ym,defineProperty:Km,getOwnPropertyDescriptor:Wm,getOwnPropertyNames:Xm,getOwnPropertySymbols:Gm,getPrototypeOf:Jm}=Object,on=globalThis,Zl=on.trustedTypes,Zm=Zl?Zl.emptyScript:"",Qm=on.reactiveElementPolyfillSupport,ei=(t,e)=>t,kr={toAttribute(t,e){switch(e){case Boolean:t=t?Zm:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=t!==null;break;case Number:s=t===null?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch{s=null}}return s}},ja=(t,e)=>!Ym(t,e),Ql={attribute:!0,type:String,converter:kr,reflect:!1,useDefault:!1,hasChanged:ja};Symbol.metadata??=Symbol("metadata"),on.litPropertyMetadata??=new WeakMap;let ls=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,s=Ql){if(s.state&&(s.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((s=Object.create(s)).wrapped=!0),this.elementProperties.set(e,s),!s.noAccessor){const i=Symbol(),r=this.getPropertyDescriptor(e,i,s);r!==void 0&&Km(this.prototype,e,r)}}static getPropertyDescriptor(e,s,i){const{get:r,set:n}=Wm(this.prototype,e)??{get(){return this[s]},set(o){this[s]=o}};return{get:r,set(o){const a=r?.call(this);n?.call(this,o),this.requestUpdate(e,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Ql}static _$Ei(){if(this.hasOwnProperty(ei("elementProperties")))return;const e=Jm(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(ei("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ei("properties"))){const s=this.properties,i=[...Xm(s),...Gm(s)];for(const r of i)this.createProperty(r,s[r])}const e=this[Symbol.metadata];if(e!==null){const s=litPropertyMetadata.get(e);if(s!==void 0)for(const[i,r]of s)this.elementProperties.set(i,r)}this._$Eh=new Map;for(const[s,i]of this.elementProperties){const r=this._$Eu(s,i);r!==void 0&&this._$Eh.set(r,s)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const s=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const r of i)s.unshift(Jl(r))}else e!==void 0&&s.push(Jl(e));return s}static _$Eu(e,s){const i=s.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return qm(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,s,i){this._$AK(e,i)}_$ET(e,s){const i=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,i);if(r!==void 0&&i.reflect===!0){const n=(i.converter?.toAttribute!==void 0?i.converter:kr).toAttribute(s,i.type);this._$Em=e,n==null?this.removeAttribute(r):this.setAttribute(r,n),this._$Em=null}}_$AK(e,s){const i=this.constructor,r=i._$Eh.get(e);if(r!==void 0&&this._$Em!==r){const n=i.getPropertyOptions(r),o=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:kr;this._$Em=r;const a=o.fromAttribute(s,n.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,s,i,r=!1,n){if(e!==void 0){const o=this.constructor;if(r===!1&&(n=this[e]),i??=o.getPropertyOptions(e),!((i.hasChanged??ja)(n,s)||i.useDefault&&i.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,i))))return;this.C(e,s,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,s,{useDefault:i,reflect:r,wrapped:n},o){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??s??this[e]),n!==!0||o!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(s=void 0),this._$AL.set(e,s)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(s){Promise.reject(s)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[r,n]of this._$Ep)this[r]=n;this._$Ep=void 0}const i=this.constructor.elementProperties;if(i.size>0)for(const[r,n]of i){const{wrapped:o}=n,a=this[r];o!==!0||this._$AL.has(r)||a===void 0||this.C(r,void 0,n,a)}}let e=!1;const s=this._$AL;try{e=this.shouldUpdate(s),e?(this.willUpdate(s),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(s)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(s)}willUpdate(e){}_$AE(e){this._$EO?.forEach(s=>s.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(s=>this._$ET(s,this[s])),this._$EM()}updated(e){}firstUpdated(e){}};ls.elementStyles=[],ls.shadowRootOptions={mode:"open"},ls[ei("elementProperties")]=new Map,ls[ei("finalized")]=new Map,Qm?.({ReactiveElement:ls}),(on.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ua=globalThis,tc=t=>t,Sr=Ua.trustedTypes,ec=Sr?Sr.createPolicy("lit-html",{createHTML:t=>t}):void 0,yu="$lit$",fe=`lit$${Math.random().toFixed(9).slice(2)}$`,bu="?"+fe,t2=`<${bu}>`,Ye=document,ni=()=>Ye.createComment(""),oi=t=>t===null||typeof t!="object"&&typeof t!="function",Ha=Array.isArray,e2=t=>Ha(t)||typeof t?.[Symbol.iterator]=="function",Wn=`[ 	
\f\r]`,Gs=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,sc=/-->/g,ic=/>/g,Me=RegExp(`>|${Wn}(?:([^\\s"'>=/]+)(${Wn}*=${Wn}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),rc=/'/g,nc=/"/g,_u=/^(?:script|style|textarea|title)$/i,s2=t=>(e,...s)=>({_$litType$:t,strings:e,values:s}),c=s2(1),ft=Symbol.for("lit-noChange"),$=Symbol.for("lit-nothing"),oc=new WeakMap,De=Ye.createTreeWalker(Ye,129);function xu(t,e){if(!Ha(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return ec!==void 0?ec.createHTML(e):e}const i2=(t,e)=>{const s=t.length-1,i=[];let r,n=e===2?"<svg>":e===3?"<math>":"",o=Gs;for(let a=0;a<s;a++){const l=t[a];let d,h,u=-1,g=0;for(;g<l.length&&(o.lastIndex=g,h=o.exec(l),h!==null);)g=o.lastIndex,o===Gs?h[1]==="!--"?o=sc:h[1]!==void 0?o=ic:h[2]!==void 0?(_u.test(h[2])&&(r=RegExp("</"+h[2],"g")),o=Me):h[3]!==void 0&&(o=Me):o===Me?h[0]===">"?(o=r??Gs,u=-1):h[1]===void 0?u=-2:(u=o.lastIndex-h[2].length,d=h[1],o=h[3]===void 0?Me:h[3]==='"'?nc:rc):o===nc||o===rc?o=Me:o===sc||o===ic?o=Gs:(o=Me,r=void 0);const f=o===Me&&t[a+1].startsWith("/>")?" ":"";n+=o===Gs?l+t2:u>=0?(i.push(d),l.slice(0,u)+yu+l.slice(u)+fe+f):l+fe+(u===-2?a:f)}return[xu(t,n+(t[s]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]};class ai{constructor({strings:e,_$litType$:s},i){let r;this.parts=[];let n=0,o=0;const a=e.length-1,l=this.parts,[d,h]=i2(e,s);if(this.el=ai.createElement(d,i),De.currentNode=this.el.content,s===2||s===3){const u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(r=De.nextNode())!==null&&l.length<a;){if(r.nodeType===1){if(r.hasAttributes())for(const u of r.getAttributeNames())if(u.endsWith(yu)){const g=h[o++],f=r.getAttribute(u).split(fe),w=/([.?@])?(.*)/.exec(g);l.push({type:1,index:n,name:w[2],strings:f,ctor:w[1]==="."?n2:w[1]==="?"?o2:w[1]==="@"?a2:an}),r.removeAttribute(u)}else u.startsWith(fe)&&(l.push({type:6,index:n}),r.removeAttribute(u));if(_u.test(r.tagName)){const u=r.textContent.split(fe),g=u.length-1;if(g>0){r.textContent=Sr?Sr.emptyScript:"";for(let f=0;f<g;f++)r.append(u[f],ni()),De.nextNode(),l.push({type:2,index:++n});r.append(u[g],ni())}}}else if(r.nodeType===8)if(r.data===bu)l.push({type:2,index:n});else{let u=-1;for(;(u=r.data.indexOf(fe,u+1))!==-1;)l.push({type:7,index:n}),u+=fe.length-1}n++}}static createElement(e,s){const i=Ye.createElement("template");return i.innerHTML=e,i}}function bs(t,e,s=t,i){if(e===ft)return e;let r=i!==void 0?s._$Co?.[i]:s._$Cl;const n=oi(e)?void 0:e._$litDirective$;return r?.constructor!==n&&(r?._$AO?.(!1),n===void 0?r=void 0:(r=new n(t),r._$AT(t,s,i)),i!==void 0?(s._$Co??=[])[i]=r:s._$Cl=r),r!==void 0&&(e=bs(t,r._$AS(t,e.values),r,i)),e}class r2{constructor(e,s){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=s}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:s},parts:i}=this._$AD,r=(e?.creationScope??Ye).importNode(s,!0);De.currentNode=r;let n=De.nextNode(),o=0,a=0,l=i[0];for(;l!==void 0;){if(o===l.index){let d;l.type===2?d=new Ps(n,n.nextSibling,this,e):l.type===1?d=new l.ctor(n,l.name,l.strings,this,e):l.type===6&&(d=new l2(n,this,e)),this._$AV.push(d),l=i[++a]}o!==l?.index&&(n=De.nextNode(),o++)}return De.currentNode=Ye,r}p(e){let s=0;for(const i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,s),s+=i.strings.length-2):i._$AI(e[s])),s++}}class Ps{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,s,i,r){this.type=2,this._$AH=$,this._$AN=void 0,this._$AA=e,this._$AB=s,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const s=this._$AM;return s!==void 0&&e?.nodeType===11&&(e=s.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,s=this){e=bs(this,e,s),oi(e)?e===$||e==null||e===""?(this._$AH!==$&&this._$AR(),this._$AH=$):e!==this._$AH&&e!==ft&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):e2(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==$&&oi(this._$AH)?this._$AA.nextSibling.data=e:this.T(Ye.createTextNode(e)),this._$AH=e}$(e){const{values:s,_$litType$:i}=e,r=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=ai.createElement(xu(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(s);else{const n=new r2(r,this),o=n.u(this.options);n.p(s),this.T(o),this._$AH=n}}_$AC(e){let s=oc.get(e.strings);return s===void 0&&oc.set(e.strings,s=new ai(e)),s}k(e){Ha(this._$AH)||(this._$AH=[],this._$AR());const s=this._$AH;let i,r=0;for(const n of e)r===s.length?s.push(i=new Ps(this.O(ni()),this.O(ni()),this,this.options)):i=s[r],i._$AI(n),r++;r<s.length&&(this._$AR(i&&i._$AB.nextSibling,r),s.length=r)}_$AR(e=this._$AA.nextSibling,s){for(this._$AP?.(!1,!0,s);e!==this._$AB;){const i=tc(e).nextSibling;tc(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}}class an{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,s,i,r,n){this.type=1,this._$AH=$,this._$AN=void 0,this.element=e,this.name=s,this._$AM=r,this.options=n,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=$}_$AI(e,s=this,i,r){const n=this.strings;let o=!1;if(n===void 0)e=bs(this,e,s,0),o=!oi(e)||e!==this._$AH&&e!==ft,o&&(this._$AH=e);else{const a=e;let l,d;for(e=n[0],l=0;l<n.length-1;l++)d=bs(this,a[i+l],s,l),d===ft&&(d=this._$AH[l]),o||=!oi(d)||d!==this._$AH[l],d===$?e=$:e!==$&&(e+=(d??"")+n[l+1]),this._$AH[l]=d}o&&!r&&this.j(e)}j(e){e===$?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class n2 extends an{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===$?void 0:e}}class o2 extends an{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==$)}}class a2 extends an{constructor(e,s,i,r,n){super(e,s,i,r,n),this.type=5}_$AI(e,s=this){if((e=bs(this,e,s,0)??$)===ft)return;const i=this._$AH,r=e===$&&i!==$||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,n=e!==$&&(i===$||r);r&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class l2{constructor(e,s,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=s,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){bs(this,e)}}const c2={I:Ps},d2=Ua.litHtmlPolyfillSupport;d2?.(ai,Ps),(Ua.litHtmlVersions??=[]).push("3.3.2");const u2=(t,e,s)=>{const i=s?.renderBefore??e;let r=i._$litPart$;if(r===void 0){const n=s?.renderBefore??null;i._$litPart$=r=new Ps(e.insertBefore(ni(),n),n,void 0,s??{})}return r._$AI(t),r};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const qa=globalThis;let hs=class extends ls{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const s=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=u2(s,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ft}};hs._$litElement$=!0,hs.finalized=!0,qa.litElementHydrateSupport?.({LitElement:hs});const h2=qa.litElementPolyfillSupport;h2?.({LitElement:hs});(qa.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const T=t=>(e,s)=>{s!==void 0?s.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const p2={attribute:!0,type:String,converter:kr,reflect:!1,hasChanged:ja},f2=(t=p2,e,s)=>{const{kind:i,metadata:r}=s;let n=globalThis.litPropertyMetadata.get(r);if(n===void 0&&globalThis.litPropertyMetadata.set(r,n=new Map),i==="setter"&&((t=Object.create(t)).wrapped=!0),n.set(s.name,t),i==="accessor"){const{name:o}=s;return{set(a){const l=e.get.call(this);e.set.call(this,a),this.requestUpdate(o,l,t,!0,a)},init(a){return a!==void 0&&this.C(o,void 0,t,a),a}}}if(i==="setter"){const{name:o}=s;return function(a){const l=this[o];e.call(this,a),this.requestUpdate(o,l,t,!0,a)}}throw Error("Unsupported decorator location: "+i)};function p(t){return(e,s)=>typeof s=="object"?f2(t,e,s):((i,r,n)=>{const o=r.hasOwnProperty(n);return r.constructor.createProperty(n,i),o?Object.getOwnPropertyDescriptor(r,n):void 0})(t,e,s)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function z(t){return p({...t,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const $u=(t,e,s)=>(s.configurable=!0,s.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,s),s);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function F(t,e){return(s,i,r)=>{const n=o=>o.renderRoot?.querySelector(t)??null;return $u(s,i,{get(){return n(this)}})}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let m2;function Cu(t){return(e,s)=>$u(e,s,{get(){return(this.renderRoot??(m2??=document.createDocumentFragment())).querySelectorAll(t)}})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var v2=yt`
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
`,g2=/;\s+$/;function w2(t){return t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}function ac(t){const{property:e,value:s,element:i}=t;if(s){let r=i.getAttribute("style")||"";r&&(r.match(g2)||(r+=";"),r+=" ");const n=`${e}: ${s}`;return r.includes(n)?void 0:`${r}${n};`}return null}var fr,Se=class extends hs{constructor(){super(),jm(this,fr,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(e,s)=>{if(this.internals?.states)try{s?this.internals.states.add(e):this.internals.states.delete(e)}catch(i){if(String(i).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw i}},has:e=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(e)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let t=this.constructor;for(let[e,s]of t.elementProperties)s.default==="inherit"&&s.initial!==void 0&&typeof e=="string"&&this.customStates.set(`initial-${e}-${s.initial}`,!0)}static get styles(){const t=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[v2,...t]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(t,e,s){Vm(this,fr)||(this.constructor.elementProperties.forEach((i,r)=>{i.reflect&&this[r]!=null&&this.initialReflectedProperties.set(r,this[r])}),Um(this,fr,!0)),super.attributeChangedCallback(t,e,s)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,s)=>{t.has(s)&&this[s]==null&&(this[s]=e)})}firstUpdated(t){super.firstUpdated(t),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(e=>{e.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(t){try{super.update(t)}catch(e){if(this.didSSR&&!this.hasUpdated){const s=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});s.error=e,this.dispatchEvent(s)}throw e}}setStyle(t,e){if(!this.style){const s=ac({property:w2(t),value:e,element:this});s&&this.setAttribute("style",s);return}this.style[t]=e}setStyleProperty(t,e){if(!this.style){const s=ac({property:t,value:e,element:this});s&&this.setAttribute("style",s);return}this.style.setProperty(t,e)}relayNativeEvent(t,e){t.stopImmediatePropagation(),this.dispatchEvent(new t.constructor(t.type,{...t,...e}))}};fr=new WeakMap;m([p()],Se.prototype,"dir",2);m([p()],Se.prototype,"lang",2);m([p({type:Boolean,reflect:!0,attribute:"did-ssr"})],Se.prototype,"didSSR",2);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var y2=()=>({observedAttributes:["custom-error"],checkValidity(t){const e={message:"",isValid:!0,invalidKeys:[]};return t.customError&&(e.message=t.customError,e.isValid=!1,e.invalidKeys=["customError"]),e}}),at=class extends Se{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=t=>{t.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new mu))},this.handleInteraction=t=>{const e=this.emittedEvents;e.includes(t.type)||e.push(t.type),e.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[y2()]}static get observedAttributes(){const t=new Set(super.observedAttributes||[]);for(const e of this.validators)if(e.observedAttributes)for(const s of e.observedAttributes)t.add(s);return[...t]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(t=>{this.addEventListener?.(t,this.handleInteraction)})}firstUpdated(...t){super.firstUpdated(...t),this.updateValidity()}willUpdate(t){if(t.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),t.has("value")||t.has("disabled")||t.has("defaultValue")){const e=this.value;this.updateFormValue(e)}t.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(t),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(t){if(Array.isArray(t)){if(this.name){const e=new FormData;for(const s of t)e.append(this.name,s);this.setValue(e,e)}}else this.setValue(t,t)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(t){t?this.setAttribute("form",t):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...t){const e=t[0],s=t[1];let i=t[2];i||(i=this.validationTarget),this.internals.setValidity(e,s,i||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){const t=!!this.required,e=this.internals.validity.valid,s=this.hasInteracted;this.customStates.set("required",t),this.customStates.set("optional",!t),this.customStates.set("invalid",!e),this.customStates.set("valid",e),this.customStates.set("user-invalid",!e&&s),this.customStates.set("user-valid",e&&s)}setCustomValidity(t){if(!t){this.customError=null,this.setValidity({});return}this.customError=t,this.setValidity({customError:!0},t,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(t){this.disabled=t,this.updateValidity()}formStateRestoreCallback(t,e){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...t){const[e,s]=t;this.internals.setFormValue(e,s)}get allValidators(){const t=this.constructor.validators||[],e=this.validators||[];return[...t,...e]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}const t=this.allValidators;if(!t?.length)return;const e={customError:!!this.customError},s=this.validationTarget||this.input||void 0;let i="";for(const r of t){const{isValid:n,message:o,invalidKeys:a}=r.checkValidity(this);n||(i||(i=o),a?.length>=0&&a.forEach(l=>e[l]=!0))}i||(i=this.validationMessage),this.setValidity(e,i,s)}};at.formAssociated=!0;m([p({reflect:!0})],at.prototype,"name",2);m([p({type:Boolean})],at.prototype,"disabled",2);m([p({state:!0,attribute:!1})],at.prototype,"valueHasChanged",2);m([p({state:!0,attribute:!1})],at.prototype,"hasInteracted",2);m([p({attribute:"custom-error",reflect:!0})],at.prototype,"customError",2);m([p({attribute:!1,state:!0,type:Object})],at.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var lc={small:"s",medium:"m",large:"l"},cc=new Set;function Ai(t,e){e in lc&&!cc.has(`${t}:${e}`)&&(cc.add(`${t}:${e}`),console.warn(`[${t}] size="${e}" is deprecated. Use size="${lc[e]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var ln=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=s=>{const i=s.target;(this.slotNames.includes("[default]")&&!i.name||i.name&&this.slotNames.includes(i.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(t=>{if(t.nodeType===Node.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===Node.ELEMENT_NODE){const e=t;if(e.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(t){return this.host.querySelector?.(`:scope > [slot="${t}"]`)!==null}test(t,e){return e&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[e]:t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){const t=this.host.shadowRoot;t&&"addEventListener"in t&&t.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){const t=this.host.shadowRoot;t&&"removeEventListener"in t&&t.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ei=yt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var b2=yt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _2=yt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function lt(t,e){const s={waitUntilFirstUpdate:!1,...e};return(i,r)=>{const{update:n}=i,o=Array.isArray(t)?t:[t];i.update=function(a){o.forEach(l=>{const d=l;if(a.has(d)){const h=a.get(d),u=this[d];h!==u&&(!s.waitUntilFirstUpdate||this.hasUpdated)&&this[r](h,u)}}),n.call(this,a)}}}const Do=new Set,ds=new Map;let Zt,Ya="ltr",Ka="en";const ku=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(ku){const t=new MutationObserver(Lu);Ya=document.documentElement.dir||"ltr",Ka=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Su(...t){t.map(e=>{const s=e.$code.toLowerCase();ds.has(s)?ds.set(s,Object.assign(Object.assign({},ds.get(s)),e)):ds.set(s,e),Zt||(Zt=e)}),Lu()}function Lu(){ku&&(Ya=document.documentElement.dir||"ltr",Ka=document.documentElement.lang||navigator.language),[...Do.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}let x2=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){Do.add(this.host)}hostDisconnected(){Do.delete(this.host)}dir(){return`${this.host.dir||Ya}`.toLowerCase()}lang(){const e=`${this.host.lang||Ka}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return Zt?Zt.$code.toLowerCase():"en"}}getTranslationData(e){var s,i;let r;try{r=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}const n=r.language.toLowerCase(),o=(i=(s=r.region)===null||s===void 0?void 0:s.toLowerCase())!==null&&i!==void 0?i:"",a=ds.get(`${n}-${o}`),l=ds.get(n);return{locale:r,language:n,region:o,primary:a,secondary:l}}exists(e,s){var i;const{primary:r,secondary:n}=this.getTranslationData((i=s.lang)!==null&&i!==void 0?i:this.lang());return s=Object.assign({includeFallback:!1},s),!!(r&&r[e]||n&&n[e]||s.includeFallback&&Zt&&Zt[e])}term(e,...s){const{primary:i,secondary:r}=this.getTranslationData(this.lang());let n;if(i&&i[e])n=i[e];else if(r&&r[e])n=r[e];else if(Zt&&Zt[e])n=Zt[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof n=="function"?n(...s):n}date(e,s){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),s).format(e)}number(e,s){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),s).format(e)}relativeTime(e,s,i){return new Intl.RelativeTimeFormat(this.lang(),i).format(e,s)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Au={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(t,e,s)=>`${t} moved to position ${e} of ${s}`,columns:"Columns",compactPageXOfY:(t,e)=>`${t} of ${e}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:t=>`Create "${t}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:t=>`Enter at least ${t} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:t=>`Enter up to ${t} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:t=>`Filter by ${t}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,heading:"Heading",headingLevel:t=>`Heading ${t}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(t,e)=>`Insert ${t} by ${e} table`,italic:"Italic",jumpBackwardX:t=>`Jump back ${t} pages`,jumpForwardX:t=>`Jump forward ${t} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:t=>t===1?"1 character":`${t} characters`,numCharactersRemaining:t=>t===1?"1 character remaining":`${t} characters remaining`,numOptionsAvailable:t=>t===0?"No options available":t===1?"1 option available":`${t} options available`,numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,numRowsCopied:t=>t===1?"1 row copied":`${t} rows copied`,numRowsSelected:t=>t===1?"1 row selected":`${t} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(t,e,s)=>`${t}, ${e} of ${s}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(t,e)=>`Page ${t} of ${e}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:t=>t===1?"Select a range no longer than 1 day":`Select a range no longer than ${t} days`,rangeTooShort:t=>t===1?"Select a range at least 1 day long":`Select a range at least ${t} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(t,e)=>`${t} rows, ${e} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(t,e)=>`${t} of ${e}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:t=>`Selected: ${t}`,selectedRangeLabel:t=>`Selected range: ${t}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(t,e)=>`Showing ${t} of ${e} rows`,showingXtoYofZ:(t,e,s)=>`${t}–${e} of ${s}`,showPassword:"Show password",slideNum:t=>`Slide ${t}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(t,e)=>`Step ${t} of ${e}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:t=>t===1?"1 suggestion available":`${t} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:t=>`${t} added`,tagAlreadyAdded:t=>`${t} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:t=>`${t} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:t=>t===1?"Add at least 1 tag":`Add at least ${t} tags`,tooManyTags:t=>t===1?"Add no more than 1 tag":`Add no more than ${t} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};Su(Au);var $2=Au;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ti=class extends x2{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};Su($2);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Qt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4},Pi=t=>(...e)=>({_$litDirective$:t,values:e});let Ri=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,s,i){this._$Ct=e,this._$AM=s,this._$Ci=i}_$AS(e,s){return this.update(e,s)}update(e,s){return this.render(...s)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const A=Pi(class extends Ri{constructor(t){if(super(t),t.type!==Qt.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(i=>i!=="")));for(const i in e)e[i]&&!this.nt?.has(i)&&this.st.add(i);return this.render(e)}const s=t.element.classList;for(const i of this.st)i in e||(s.remove(i),this.st.delete(i));for(const i in e){const r=!!e[i];r===this.st.has(i)||this.nt?.has(i)||(r?(s.add(i),this.st.add(i)):(s.remove(i),this.st.delete(i)))}return ft}});/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const q=t=>t??$;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Eu=Symbol.for(""),C2=t=>{if(t?.r===Eu)return t?._$litStatic$},dc=(t,...e)=>({_$litStatic$:e.reduce((s,i,r)=>s+(n=>{if(n._$litStatic$!==void 0)return n._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${n}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(i)+t[r+1],t[0]),r:Eu}),uc=new Map,k2=t=>(e,...s)=>{const i=s.length;let r,n;const o=[],a=[];let l,d=0,h=!1;for(;d<i;){for(l=e[d];d<i&&(n=s[d],(r=C2(n))!==void 0);)l+=r+e[++d],h=!0;d!==i&&a.push(n),o.push(l),d++}if(d===i&&o.push(e[i]),h){const u=o.join("$$lit$$");(e=uc.get(u))===void 0&&(o.raw=o,uc.set(u,e=o)),s=a}return t(e,...s)},Xn=k2(c);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var B=class extends at{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new ln(this,"[default]","start","end"),this.localize=new Ti(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,fu()]}handleSizeChange(){Ai(this.localName,this.size)}constructLightDOMButton(){const t=document.createElement("button");for(const e of this.attributes)e.name!=="style"&&t.setAttribute(e.name,e.value);return t.type=this.type,t.style.position="absolute !important",t.style.width="0 !important",t.style.height="0 !important",t.style.clipPath="inset(50%) !important",t.style.overflow="hidden !important",t.style.whiteSpace="nowrap !important",this.name&&(t.name=this.name),t.value=this.value||"",t}handleClick(t){if(this.disabled||this.loading){t.preventDefault(),t.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let s=!1;const i=()=>{if(s||(s=!0,window.removeEventListener("click",r),t.defaultPrevented))return;const n=this.constructLightDOMButton();this.parentElement?.append(n),n.click(),n.remove()},r=n=>{n===t&&i()};window.addEventListener("click",r),setTimeout(i)}handleInvalid(){this.dispatchEvent(new mu)}handleLabelSlotChange(){const t=this.labelSlot.assignedNodes({flatten:!0});let e=!1,s=!1,i=!1,r=!1;[...t].forEach(n=>{if(n.nodeType===Node.ELEMENT_NODE){const o=n;o.localName==="wa-icon"?(s=!0,e||(e=o.label!==void 0)):r=!0}else n.nodeType===Node.TEXT_NODE&&(n.textContent?.trim()||"").length>0&&(i=!0)}),this.isIconButton=s&&!i&&!r,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!e&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...t){}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}render(){const t=this.isLink(),e=t?dc`a`:dc`button`;return Xn`
      <${e}
        part="base button"
        class=${A({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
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
        ${this.withCaret?Xn`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?Xn`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${e}>
    `}};B.shadowRootOptions={...at.shadowRootOptions,delegatesFocus:!0};B.css=[b2,_2,Ei];m([F(".button")],B.prototype,"button",2);m([F("slot:not([name])")],B.prototype,"labelSlot",2);m([z()],B.prototype,"invalid",2);m([z()],B.prototype,"isIconButton",2);m([p()],B.prototype,"title",2);m([p({reflect:!0})],B.prototype,"variant",2);m([p({reflect:!0})],B.prototype,"appearance",2);m([p({reflect:!0})],B.prototype,"size",2);m([lt("size")],B.prototype,"handleSizeChange",1);m([p({attribute:"with-caret",type:Boolean,reflect:!0})],B.prototype,"withCaret",2);m([p({attribute:"with-start",type:Boolean})],B.prototype,"withStart",2);m([p({attribute:"with-end",type:Boolean})],B.prototype,"withEnd",2);m([p({type:Boolean})],B.prototype,"disabled",2);m([p({type:Boolean,reflect:!0})],B.prototype,"loading",2);m([p({type:Boolean,reflect:!0})],B.prototype,"pill",2);m([p()],B.prototype,"type",2);m([p({reflect:!0})],B.prototype,"name",2);m([p({reflect:!0})],B.prototype,"value",2);m([p({reflect:!0})],B.prototype,"href",2);m([p()],B.prototype,"target",2);m([p()],B.prototype,"rel",2);m([p()],B.prototype,"download",2);m([p({attribute:"formaction"})],B.prototype,"formAction",2);m([p({attribute:"formenctype"})],B.prototype,"formEnctype",2);m([p({attribute:"formmethod"})],B.prototype,"formMethod",2);m([p({attribute:"formnovalidate",type:Boolean})],B.prototype,"formNoValidate",2);m([p({attribute:"formtarget"})],B.prototype,"formTarget",2);m([lt("disabled",{waitUntilFirstUpdate:!0})],B.prototype,"handleDisabledChange",1);m([lt("href")],B.prototype,"handleHrefChange",1);m([lt("loading",{waitUntilFirstUpdate:!0})],B.prototype,"handleLoadingChange",1);B=m([T("wa-button")],B);B.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var S2=yt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Bo=class extends Se{constructor(){super(...arguments),this.localize=new Ti(this)}render(){return c`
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
    `}};Bo.css=S2;Bo=m([T("wa-spinner")],Bo);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var L2=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var A2=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var E2=yt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gn="",Jn="";function Lr(){return Gn||(Gn=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),Gn}function Tu(){return Jn||(Jn=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),Jn}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var T2="",No="";function P2(){return T2.replace(/\/$/,"")}function R2(t){No=t}function M2(){if(!No){const t=document.querySelector("[data-fa-kit-code]");t&&R2(t.getAttribute("data-fa-kit-code")||"")}return No}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var hc="7.3.0";function Pu(t,e,s){let i="solid";return e==="chisel"&&(i="chisel-regular"),e==="etch"&&(i="etch-solid"),e==="graphite"&&(i="graphite-thin"),e==="jelly"&&(i="jelly-regular",s==="duo-regular"&&(i="jelly-duo-regular"),s==="fill-regular"&&(i="jelly-fill-regular")),e==="jelly-duo"&&(i="jelly-duo-regular"),e==="jelly-fill"&&(i="jelly-fill-regular"),e==="notdog"&&(s==="solid"&&(i="notdog-solid"),s==="duo-solid"&&(i="notdog-duo-solid")),e==="notdog-duo"&&(i="notdog-duo-solid"),e==="slab"&&((s==="solid"||s==="regular")&&(i="slab-regular"),s==="press-regular"&&(i="slab-press-regular")),e==="slab-press"&&(i="slab-press-regular"),e==="slab-duo"&&(i="slab-duo-regular"),e==="slab-press-duo"&&(i="slab-press-duo-regular"),e==="thumbprint"&&(i="thumbprint-light"),e==="utility"&&(i="utility-semibold"),e==="utility-duo"&&(i="utility-duo-semibold"),e==="utility-fill"&&(i="utility-fill-semibold"),e==="whiteboard"&&(i="whiteboard-semibold"),e==="mosaic"&&(i="mosaic-solid"),e==="pixel"&&(i="pixel-regular"),e==="vellum"&&(i="vellum-solid"),e==="classic"&&(s==="thin"&&(i="thin"),s==="light"&&(i="light"),s==="regular"&&(i="regular"),s==="solid"&&(i="solid")),e==="duotone"&&(s==="thin"&&(i="duotone-thin"),s==="light"&&(i="duotone-light"),s==="regular"&&(i="duotone-regular"),s==="solid"&&(i="duotone")),e==="sharp"&&(s==="thin"&&(i="sharp-thin"),s==="light"&&(i="sharp-light"),s==="regular"&&(i="sharp-regular"),s==="solid"&&(i="sharp-solid")),e==="sharp-duotone"&&(s==="thin"&&(i="sharp-duotone-thin"),s==="light"&&(i="sharp-duotone-light"),s==="regular"&&(i="sharp-duotone-regular"),s==="solid"&&(i="sharp-duotone-solid")),e==="brands"&&(i="brands"),i}function O2(t,e,s){const i=Pu(t,e,s),r=P2();if(r)return`${r}/${i}/${t}.svg`;const n=M2();return n.length>0?`https://ka-p.fontawesome.com/releases/v${hc}/svgs/${i}/${t}.svg?token=${encodeURIComponent(n)}`:`https://ka-f.fontawesome.com/releases/v${hc}/svgs/${i}/${t}.svg`}var I2={name:"default",resolver:(t,e,s)=>O2(t,e||Lr(),s||Tu()),mutator:(t,e)=>{if(t.hasAttribute("fill")||t.setAttribute("fill","currentColor"),e&&!t.hasAttribute("data-duotone-initialized")){const s=e.family||Lr(),{variant:i}=e;if(s==="duotone"||s==="sharp-duotone"||s==="notdog-duo"||s==="notdog"&&i==="duo-solid"||s==="jelly-duo"||s==="jelly"&&i==="duo-regular"||s==="utility-duo"||s==="slab-duo"||s==="slab-press-duo"||s==="thumbprint"){const r=[...t.querySelectorAll("path")],n=r.find(a=>!a.hasAttribute("opacity")),o=r.find(a=>a.hasAttribute("opacity"));if(!n||!o)return;if(n.setAttribute("data-duotone-primary",""),o.setAttribute("data-duotone-secondary",""),e.swapOpacity&&n&&o){const a=o.getAttribute("opacity")||"0.4";n.style.setProperty("--path-opacity",a),o.style.setProperty("--path-opacity","1")}t.setAttribute("data-duotone-initialized","")}}}},z2=I2;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var F2={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function D2(t){return`data:image/svg+xml,${encodeURIComponent(t)}`}var Xi={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},pc=new Map,B2={name:"system",resolver:(t,e="classic",s="solid")=>{const i=a=>{const l=a?.[s]?.[t]??(Xi[s]??Xi.solid)[t]??Xi.regular[t]??Xi.regular["circle-question"];return l?D2(l):""},r=Pu(t,Lr(),Tu()),n=F2[r];if(!n)return i();let o=pc.get(r);return o||(o=n().then(a=>a.default,()=>{}),pc.set(r,o)),o.then(i)},mutator:t=>{t.hasAttribute("fill")||t.setAttribute("fill","currentColor")}},N2=B2;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var V2=[z2,N2],Ru=new Set;function j2(t){Ru.add(t)}function U2(t){Ru.delete(t)}function Zn(t){return V2.find(e=>e.name===t)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{I:H2}=c2,fc=t=>t,q2=(t,e)=>t?._$litType$!==void 0,Y2=t=>t.strings===void 0,mc=()=>document.createComment(""),Js=(t,e,s)=>{const i=t._$AA.parentNode,r=e===void 0?t._$AB:e._$AA;if(s===void 0){const n=i.insertBefore(mc(),r),o=i.insertBefore(mc(),r);s=new H2(n,o,t,t.options)}else{const n=s._$AB.nextSibling,o=s._$AM,a=o!==t;if(a){let l;s._$AQ?.(t),s._$AM=t,s._$AP!==void 0&&(l=t._$AU)!==o._$AU&&s._$AP(l)}if(n!==r||a){let l=s._$AA;for(;l!==n;){const d=fc(l).nextSibling;fc(i).insertBefore(l,r),l=d}}}return s},Oe=(t,e,s=t)=>(t._$AI(e,s),t),K2={},Wa=(t,e=K2)=>t._$AH=e,W2=t=>t._$AH,Qn=t=>{t._$AR(),t._$AA.remove()};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Zs=Symbol(),Gi=Symbol(),to,eo=new Map,Z=class extends Se{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(t,e)=>{let s;if(e?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=c`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,await this.updateComplete;const i=this.shadowRoot.querySelector("[part='svg']");return typeof e.mutator=="function"&&e.mutator(i,this),this.svg}try{if(s=await fetch(t,{mode:"cors"}),!s.ok)return s.status===410?Zs:Gi}catch{return Gi}try{const i=document.createElement("div");i.innerHTML=await s.text();const r=i.firstElementChild;if(r?.tagName?.toLowerCase()!=="svg")return Zs;to||(to=new DOMParser);const o=to.parseFromString(r.outerHTML,"text/html").body.querySelector("svg");return o?(o.part.add("svg"),document.adoptNode(o)):Zs}catch{return Zs}}}connectedCallback(){super.connectedCallback(),j2(this)}firstUpdated(t){super.firstUpdated(t),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),U2(this)}async getIconSource(){const t=Zn(this.library),e=this.family||Lr();if(this.name&&t){const s=this.canvas==="auto"||this.autoWidth;let i;try{i=await t.resolver(this.name,e,this.variant,s)}catch{i=void 0}return{url:i,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){const{url:t,fromLibrary:e}=await this.getIconSource(),s=e?Zn(this.library):void 0;if(!t){this.svg=null;return}let i=eo.get(t);i||(i=this.resolveIcon(t,s),eo.set(t,i));const r=await i;r===Gi&&eo.delete(t);const n=await this.getIconSource();if(t===n.url){if(q2(r)){this.svg=r;return}switch(r){case Gi:case Zs:this.svg=null,this.dispatchEvent(new L2);break;default:this.svg=r.cloneNode(!0),s?.mutator?.(this.svg,this),this.dispatchEvent(new A2)}}}willUpdate(t){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(t)}updated(t){super.updated(t);const e=Zn(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);const s=this.shadowRoot?.querySelector("svg");s&&e?.mutator?.(s,this)}render(){return this.hasUpdated?this.svg:c`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};Z.css=E2;m([z()],Z.prototype,"svg",2);m([p({reflect:!0})],Z.prototype,"name",2);m([p({reflect:!0})],Z.prototype,"family",2);m([p({reflect:!0})],Z.prototype,"variant",2);m([p({reflect:!0})],Z.prototype,"canvas",2);m([p({attribute:"auto-width",type:Boolean,reflect:!0})],Z.prototype,"autoWidth",2);m([p({attribute:"swap-opacity",type:Boolean,reflect:!0})],Z.prototype,"swapOpacity",2);m([p()],Z.prototype,"src",2);m([p()],Z.prototype,"label",2);m([p({reflect:!0})],Z.prototype,"library",2);m([p({type:Number,reflect:!0})],Z.prototype,"rotate",2);m([p({type:String,reflect:!0})],Z.prototype,"flip",2);m([p({type:String,reflect:!0})],Z.prototype,"animation",2);m([lt("label")],Z.prototype,"handleLabelChange",1);m([lt(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],Z.prototype,"setIcon",1);Z=m([T("wa-icon")],Z);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var X2=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Mu(t,e){const s=t.metaKey||t.ctrlKey||t.shiftKey||t.altKey;t.key==="Enter"&&!s&&setTimeout(()=>{!t.defaultPrevented&&!t.isComposing&&Q2(e)})}var G2=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),J2=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),Z2=t=>{const e=t?.localName;if(!e||!!!G2.get(e))return!1;if(e!=="input"&&e!=="wa-input")return!0;const i=t.type;return!!J2.get(i)};function Q2(t){let e=null;if("form"in t&&(e=t.form),!e&&"getForm"in t&&(e=t.getForm()),!e)return;const s=Array.from(e.elements),i=s.find(r=>r.type==="submit");if(i){if(i.matches(":disabled"))return;["input","button"].includes(i.localName)?e.requestSubmit(i):i.click();return}s.filter(Z2).length===1&&e.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var t0=yt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var cn=yt`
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
 */const Ou=Pi(class extends Ri{constructor(t){if(super(t),t.type!==Qt.PROPERTY&&t.type!==Qt.ATTRIBUTE&&t.type!==Qt.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Y2(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===ft||e===$)return e;const s=t.element,i=t.name;if(t.type===Qt.PROPERTY){if(e===s[i])return ft}else if(t.type===Qt.BOOLEAN_ATTRIBUTE){if(!!e===s.hasAttribute(i))return ft}else if(t.type===Qt.ATTRIBUTE&&s.getAttribute(i)===e+"")return ft;return Wa(t),e}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var I=class extends at{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.hasSlotController=new ln(this,"hint","label"),this.localize=new Ti(this),this.title="",this.type="text",this._value=null,this.defaultValue=this.getAttribute("value")||null,this.size="m",this.appearance="outlined",this.pill=!1,this.label="",this.hint="",this.withClear=!1,this.placeholder="",this.readonly=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.withoutSpinButtons=!1,this.required=!1,this.spellcheck=!0,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,fu()]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(t){this._value!==t&&(this.valueHasChanged=!0,this._value=t)}updateFormValue(t){if(t==null){this.setValue("",null);return}super.updateFormValue(t)}handleSizeChange(){Ai(this.localName,this.size)}handleChange(t){this.value=this.input.value,this.relayNativeEvent(t,{bubbles:!0,composed:!0})}handleClearClick(t){t.preventDefault(),this.value!==""&&(this.value="",this.updateComplete.then(()=>{this.dispatchEvent(new X2),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})),this.input.focus()}handleInput(){this.value=this.input.value}handleKeyDown(t){Mu(t,this)}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}updated(t){if(super.updated(t),t.has("value")||t.has("defaultValue")||t.has("type")){const s=["number","date","time","datetime-local"];this.input&&s.includes(this.type)&&this.value&&this.input.value!==this.value&&(this._value=this.input.value),this.customStates.set("blank",!this.value),this.updateValidity()}t.size===1&&t.has("validity")||this.updateValidity()}handleStepChange(){this.input.step=String(this.step),this.updateValidity()}focus(t){this.input.focus(t)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(t,e,s="none"){this.input.setSelectionRange(t,e,s)}setRangeText(t,e,s,i="preserve"){const r=e??this.input.selectionStart,n=s??this.input.selectionEnd;this.input.setRangeText(t,r,n,i),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){"showPicker"in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}formResetCallback(){this.value=null,this.input&&(this.input.value=this.value),super.formResetCallback()}render(){const t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),s=this.label?!0:!!t,i=this.hint?!0:!!e,r=this.withClear&&!this.disabled&&!this.readonly,n=(!this.didSSR||this.hasUpdated)&&r&&(typeof this.value=="number"||this.value&&this.value.length>0);return c`
      <label
        part="form-control-label label"
        class=${A({label:!0,"has-label":s})}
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
          .value=${Ou(this.value??"")}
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
        class=${A({"has-slotted":i})}
        aria-hidden=${i?"false":"true"}
        >${this.hint}</slot
      >
    `}};I.css=[Ei,cn,t0];I.shadowRootOptions={...at.shadowRootOptions,delegatesFocus:!0};m([F("input")],I.prototype,"input",2);m([p()],I.prototype,"title",2);m([p({reflect:!0})],I.prototype,"type",2);m([z()],I.prototype,"value",1);m([p({attribute:"value",reflect:!0})],I.prototype,"defaultValue",2);m([p({reflect:!0})],I.prototype,"size",2);m([lt("size")],I.prototype,"handleSizeChange",1);m([p({reflect:!0})],I.prototype,"appearance",2);m([p({type:Boolean,reflect:!0})],I.prototype,"pill",2);m([p()],I.prototype,"label",2);m([p({attribute:"hint"})],I.prototype,"hint",2);m([p({attribute:"with-clear",type:Boolean})],I.prototype,"withClear",2);m([p()],I.prototype,"placeholder",2);m([p({type:Boolean,reflect:!0})],I.prototype,"readonly",2);m([p({attribute:"password-toggle",type:Boolean})],I.prototype,"passwordToggle",2);m([p({attribute:"password-visible",type:Boolean})],I.prototype,"passwordVisible",2);m([p({attribute:"without-spin-buttons",type:Boolean,reflect:!0})],I.prototype,"withoutSpinButtons",2);m([p({type:Boolean,reflect:!0})],I.prototype,"required",2);m([p()],I.prototype,"pattern",2);m([p({type:Number})],I.prototype,"minlength",2);m([p({type:Number})],I.prototype,"maxlength",2);m([p()],I.prototype,"min",2);m([p()],I.prototype,"max",2);m([p()],I.prototype,"step",2);m([p()],I.prototype,"autocapitalize",2);m([p({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="off"),toAttribute:t=>t?"on":"off"}})],I.prototype,"autocorrect",2);m([p()],I.prototype,"autocomplete",2);m([p({type:Boolean})],I.prototype,"autofocus",2);m([p()],I.prototype,"enterkeyhint",2);m([p({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="false"),toAttribute:t=>t?"true":"false"}})],I.prototype,"spellcheck",2);m([p()],I.prototype,"inputmode",2);m([p({attribute:"with-label",type:Boolean})],I.prototype,"withLabel",2);m([p({attribute:"with-hint",type:Boolean})],I.prototype,"withHint",2);m([lt("step",{waitUntilFirstUpdate:!0})],I.prototype,"handleStepChange",1);I=m([T("wa-input")],I);I.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var e0=yt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var It=class extends at{constructor(){super(),this.checked=!1,this.forceDisabled=!1,this.appearance="default",this.disabled=!1,this.handleClick=()=>{!this.disabled&&!this.forceDisabled&&(this.checked=!0)},this.addEventListener("click",this.handleClick)}handleSizeChange(){Ai(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.setInitialAttributes()}setInitialAttributes(){this.setAttribute("role","radio"),this.tabIndex=0,this.setAttribute("aria-disabled",this.disabled||this.forceDisabled?"true":"false")}updated(t){if(super.updated(t),t.has("checked")&&(this.customStates.set("checked",this.checked),this.setAttribute("aria-checked",this.checked?"true":"false"),!this.disabled&&!this.forceDisabled&&(this.tabIndex=this.checked?0:-1)),t.has("disabled")||t.has("forceDisabled")){const e=this.disabled||this.forceDisabled;this.customStates.set("disabled",e),this.setAttribute("aria-disabled",e?"true":"false"),e?this.tabIndex=-1:this.tabIndex=this.checked?0:-1}}setValue(){}render(){return c`
      <span part="control" class="control">
        ${this.checked?c`
              <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" part="checked-icon" class="checked-icon">
                <circle cx="8" cy="8" r="8" />
              </svg>
            `:""}
      </span>

      <slot part="label" class="label"></slot>
    `}};It.css=[cn,Ei,e0];m([z()],It.prototype,"checked",2);m([z()],It.prototype,"forceDisabled",2);m([p({reflect:!0})],It.prototype,"value",2);m([p({reflect:!0})],It.prototype,"appearance",2);m([p({reflect:!0})],It.prototype,"size",2);m([lt("size")],It.prototype,"handleSizeChange",1);m([p({type:Boolean})],It.prototype,"disabled",2);It=m([T("wa-radio")],It);It.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var s0=yt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var i0=(t={})=>{let{validationElement:e,validationProperty:s}=t;e||typeof document<"u"&&"createElement"in document&&(e=Object.assign(document.createElement("input"),{required:!0})),s||(s="value");const i={observedAttributes:["required"],message:e?.validationMessage,checkValidity(r){const n={message:"",isValid:!0,invalidKeys:[]};return(r.required??r.hasAttribute("required"))&&!r[s]&&(n.message=typeof i.message=="function"?i.message(r):i.message||"",n.isValid=!1,n.invalidKeys.push("valueMissing")),n}};return i};let r0="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict",n0=(t=21)=>{let e="",s=crypto.getRandomValues(new Uint8Array(t|=0));for(;t--;)e+=r0[s[t]&63];return e};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function _t(t,e,s){const i=r=>Object.is(r,-0)?0:r;return t<e?i(e):t>s?i(s):i(t)}function Iu(t=""){return`${t}${n0()}`}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Q=class extends at{constructor(){super(),this.hasSlotController=new ln(this,"hint","label"),this.label="",this.hint="",this.name=null,this.disabled=!1,this.orientation="vertical",this._value=null,this.defaultValue=this.getAttribute("value")||null,this.required=!1,this.withLabel=!1,this.withHint=!1,this.handleRadioClick=t=>{const e=t.target.closest("wa-radio");if(!e||e.disabled||e.forceDisabled||this.disabled)return;const s=this.value;this.value=e.value,e.checked=!0;const i=this.getAllRadios();for(const r of i)e!==r&&(r.checked=!1,r.setAttribute("tabindex","-1"));this.value!==s&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})},this.addEventListener("keydown",this.handleKeyDown),this.addEventListener("click",this.handleRadioClick)}static get validators(){const t=[i0({validationElement:Object.assign(document.createElement("input"),{required:!0,type:"radio",name:Iu("__wa-radio")})})];return[...super.validators,...t]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(t){typeof t=="number"&&(t=String(t)),this.valueHasChanged=!0,this._value=t}handleSizeChange(){Ai(this.localName,this.size)}get validationTarget(){const t=this.querySelector(":is(wa-radio):not([disabled])");if(t)return t}updated(t){(t.has("disabled")||t.has("size")||t.has("value")||t.has("defaultValue"))&&this.syncRadioElements()}formResetCallback(...t){this._value=null,super.formResetCallback(...t),this.syncRadioElements()}getAllRadios(){return[...this.querySelectorAll("wa-radio")]}handleLabelClick(){this.focus()}async syncRadioElements(){const t=this.getAllRadios();if(t.forEach((e,s)=>{this.size&&e.setAttribute("size",this.size),e.toggleAttribute("data-wa-radio-horizontal",this.orientation!=="vertical"),e.toggleAttribute("data-wa-radio-vertical",this.orientation==="vertical"),e.toggleAttribute("data-wa-radio-first",s===0),e.toggleAttribute("data-wa-radio-inner",s!==0&&s!==t.length-1),e.toggleAttribute("data-wa-radio-last",s===t.length-1),e.forceDisabled=this.disabled}),await Promise.all(t.map(async e=>{await e.updateComplete,e.value===this.value?e.checked=!0:e.checked=!1})),this.disabled)t.forEach(e=>{e.tabIndex=-1});else{const e=t.filter(i=>!i.disabled),s=e.find(i=>i.checked);e.length>0&&(s?e.forEach(i=>{i.tabIndex=i.checked?0:-1}):e.forEach((i,r)=>{i.tabIndex=r===0?0:-1})),t.filter(i=>i.disabled).forEach(i=>{i.tabIndex=-1})}}handleKeyDown(t){if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(t.key)||this.disabled)return;const e=this.getAllRadios().filter(a=>!a.disabled);if(e.length<=0)return;t.preventDefault();const s=this.value,i=e.find(a=>a.checked)??e[0],r=t.key===" "?0:["ArrowUp","ArrowLeft"].includes(t.key)?-1:1;let n=e.indexOf(i)+r;n||(n=0),n<0&&(n=e.length-1),n>e.length-1&&(n=0);const o=e.some(a=>a.tagName.toLowerCase()==="wa-radio-button");this.getAllRadios().forEach(a=>{a.checked=!1,o||a.setAttribute("tabindex","-1")}),this.value=e[n].value,e[n].checked=!0,o?e[n].shadowRoot.querySelector("button").focus():(e[n].setAttribute("tabindex","0"),e[n].focus()),this.value!==s&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),t.preventDefault()}focus(t){if(this.disabled)return;const e=this.getAllRadios(),s=e.find(n=>n.checked&&!n.disabled),i=e.find(n=>!n.disabled),r=s||i;r&&r.focus(t)}render(){const t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),s=this.label?!0:!!t,i=this.hint?!0:!!e;return c`
      <fieldset
        part="form-control"
        class=${A({"form-control":!0,"form-control-radio-group":!0,"form-control-has-label":s})}
        role="radiogroup"
        aria-labelledby="label"
        aria-describedby="hint"
        aria-errormessage="error-message"
        aria-orientation=${this.orientation}
      >
        <label
          part="form-control-label"
          id="label"
          class=${A({label:!0,"has-label":s})}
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
          class=${A({"has-slotted":i})}
          aria-hidden=${i?"false":"true"}
          >${this.hint}</slot
        >
      </fieldset>
    `}};Q.css=[Ei,cn,s0];Q.shadowRootOptions={...at.shadowRootOptions,delegatesFocus:!0};m([F("slot:not([name])")],Q.prototype,"defaultSlot",2);m([p()],Q.prototype,"label",2);m([p({attribute:"hint"})],Q.prototype,"hint",2);m([p({reflect:!0})],Q.prototype,"name",2);m([p({type:Boolean})],Q.prototype,"disabled",2);m([p({reflect:!0})],Q.prototype,"orientation",2);m([z()],Q.prototype,"value",1);m([p({attribute:"value",reflect:!0})],Q.prototype,"defaultValue",2);m([p({reflect:!0})],Q.prototype,"size",2);m([lt("size")],Q.prototype,"handleSizeChange",1);m([p({type:Boolean,reflect:!0})],Q.prototype,"required",2);m([p({type:Boolean,attribute:"with-label"})],Q.prototype,"withLabel",2);m([p({type:Boolean,attribute:"with-hint"})],Q.prototype,"withHint",2);Q=m([T("wa-radio-group")],Q);Q.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var o0=yt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*zu(t=document.activeElement){t!=null&&(yield t,"shadowRoot"in t&&t.shadowRoot&&t.shadowRoot.mode!=="closed"&&(yield*zu(t.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function a0(t,e){try{t.setPointerCapture(e.pointerId)}catch{}}var so=typeof window<"u"&&"ontouchstart"in window,Ji=class{constructor(t,e){this.isActive=!1,this.isDragging=!1,this.handleDragStart=s=>{const i="touches"in s?s.touches[0].clientX:s.clientX,r="touches"in s?s.touches[0].clientY:s.clientY;this.isDragging||!so&&s.buttons>1||(this.isDragging=!0,s instanceof PointerEvent&&a0(this.element,s),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(i,r))},this.handleDragStop=s=>{const i="changedTouches"in s?s.changedTouches[0].clientX:s.clientX,r="changedTouches"in s?s.changedTouches[0].clientY:s.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(i,r)},this.handleDragMove=s=>{const i="touches"in s?s.touches[0].clientX:s.clientX,r="touches"in s?s.touches[0].clientY:s.clientY;window.getSelection()?.removeAllRanges(),this.options.move(i,r)},this.element=t,this.options={start:()=>{},stop:()=>{},move:()=>{},...e},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),so&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),so&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(t){(t!==void 0?t:!this.isActive)?this.start():this.stop()}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Fu="important",l0=" !"+Fu,K=Pi(class extends Ri{constructor(t){if(super(t),t.type!==Qt.ATTRIBUTE||t.name!=="style"||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,s)=>{const i=t[s];return i==null?e:e+`${s=s.includes("-")?s:s.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${i};`},"")}update(t,[e]){const{style:s}=t.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(const i of this.ft)e[i]==null&&(this.ft.delete(i),i.includes("-")?s.removeProperty(i):s[i]=null);for(const i in e){const r=e[i];if(r!=null){this.ft.add(i);const n=typeof r=="string"&&r.endsWith(l0);i.includes("-")||n?s.setProperty(i,n?r.slice(0,-11):r,n?Fu:""):s[i]=r}}return ft}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function io(t,e,s){const i=(t-e)/s;return Math.abs(i-Math.round(i))>1e-9}var c0=()=>({observedAttributes:["min","max","step"],checkValidity(t){const e={message:"",isValid:!0,invalidKeys:[]},s=(i,r,n,o)=>{if(typeof document>"u")return"";const a=document.createElement("input");return a.type="range",a.min=String(r),a.max=String(n),a.step=String(o),a.value=String(i),a.checkValidity(),a.validationMessage};if(t.isRange){const i=t.minValue,r=t.maxValue;if(i<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=s(i,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(r>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=s(r,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1){const n=io(i,t.min,t.step),o=io(r,t.min,t.step);if(n||o){e.isValid=!1,e.invalidKeys.push("stepMismatch");const a=n?i:r;return e.message=s(a,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}}}else{const i=t.value;if(i<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=s(i,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(i>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=s(i,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1&&io(i,t.min,t.step))return e.isValid=!1,e.invalidKeys.push("stepMismatch"),e.message=s(i,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}return e}}),D=class extends at{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new ln(this,"hint","label"),this.localize=new Ti(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,c0()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){const e=this._value??this.minValue??0;return _t(e,this.min,this.max)}const t=this._value??this.defaultValue;return _t(t,this.min,this.max)}set value(t){t=Number(t)??this.minValue,this._value!==t&&(this.valueHasChanged=!0,this._value=t)}get isRange(){return this.range}handleSizeChange(){Ai(this.localName,this.size)}firstUpdated(t){super.firstUpdated(t),this.isRange?(this.draggableThumbMin=new Ji(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,s)=>{this.setThumbValueFromCoordinates(e,s,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new Ji(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,s)=>{this.setThumbValueFromCoordinates(e,s,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new Ji(this.track,{start:(e,s)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{const i=this.getValueFromCoordinates(e,s),r=Math.abs(i-this.minValue),n=Math.abs(i-this.maxValue);if(r===n)if(i>this.maxValue)this.activeThumb="max";else if(i<this.minValue)this.activeThumb="min";else{const o=this.localize.dir()==="rtl",a=this.orientation==="vertical",l=a?s:e,d=this.lastTrackPosition||l;this.lastTrackPosition=l;const h=l>d!==o&&!a||l<d&&a;this.activeThumb=h?"max":"min"}else this.activeThumb=r<=n?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(e,s,this.activeThumb),this.showRangeTooltips()},move:(e,s)=>{this.activeThumb&&this.setThumbValueFromCoordinates(e,s,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new Ji(this.slider,{start:(e,s)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(e,s),this.showTooltip()},move:(e,s)=>{this.setValueFromCoordinates(e,s)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(t){this.isRange&&(t.has("minValue")||t.has("maxValue")||t.has("min")||t.has("max"))&&(this.minValue=_t(this.minValue,this.min,this.maxValue),this.maxValue=_t(this.maxValue,this.minValue,this.max)),super.willUpdate(t)}updated(t){if(this.isRange&&(t.has("minValue")||t.has("maxValue"))&&this.updateFormValue(),t.has("disabled")||t.has("readonly")){const e=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(e),this.draggableThumbMax&&this.draggableThumbMax.toggle(e)),this.draggableTrack&&this.draggableTrack.toggle(e)}super.updated(t)}formDisabledCallback(t){this.disabled=t}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(t){const e=Number(this.step),s=Number(this.min),i=Number(this.max);t=Math.round((t-s)/e)*e+s,t=_t(t,s,i);const r=n=>(String(n).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(t.toFixed(Math.max(r(e),r(s))))}getPercentageFromValue(t){return(t-this.min)/(this.max-this.min)*100}getValueFromCoordinates(t,e){const s=this.localize.dir()==="rtl",i=this.orientation==="vertical",{top:r,right:n,bottom:o,left:a,height:l,width:d}=this.trackBoundingClientRect,h=i?e:t,u=i?{start:r,end:o,size:l}:{start:a,end:n,size:d},f=(i||s?u.end-h:h-u.start)/u.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*f)}handleBlur(){this.isRange?requestAnimationFrame(()=>{const t=this.shadowRoot?.activeElement;t===this.thumbMin||t===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(t){const e=t.target;this.isRange?(e===this.thumbMin?this.activeThumb="min":e===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(t){const e=this.localize.dir()==="rtl",s=t.target;if(this.disabled||this.readonly||this.isRange&&(s===this.thumbMin?this.activeThumb="min":s===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;const i=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value;let r=i;switch(t.key){case"ArrowUp":case(e?"ArrowLeft":"ArrowRight"):t.preventDefault(),r=this.clampAndRoundToStep(i+this.step);break;case"ArrowDown":case(e?"ArrowRight":"ArrowLeft"):t.preventDefault(),r=this.clampAndRoundToStep(i-this.step);break;case"Home":t.preventDefault(),r=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":t.preventDefault(),r=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":t.preventDefault();const n=Math.max(i+(this.max-this.min)/10,i+this.step);r=this.clampAndRoundToStep(n);break;case"PageDown":t.preventDefault();const o=Math.min(i-(this.max-this.min)/10,i-this.step);r=this.clampAndRoundToStep(o);break;case"Enter":Mu(t,this);return}r!==i&&(this.isRange?(this.activeThumb==="min"?r>this.maxValue?(this.maxValue=r,this.minValue=r):this.minValue=Math.max(this.min,r):r<this.minValue?(this.minValue=r,this.maxValue=r):this.maxValue=Math.min(this.max,r),this.updateFormValue()):this.value=_t(r,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(t){t.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(t,e){const s=this.value;this.value=this.getValueFromCoordinates(t,e),this.value!==s&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(t,e,s){const i=this.getValueFromCoordinates(t,e),r=s==="min"?this.minValue:this.maxValue;s==="min"?i>this.maxValue?(this.maxValue=i,this.minValue=i):this.minValue=Math.max(this.min,i):i<this.minValue?(this.minValue=i,this.maxValue=i):this.maxValue=Math.min(this.max,i),r!==(s==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;const t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(t&&(t.open=!0),e&&(e.open=!1)):this.activeThumb==="max"&&(e&&(e.open=!0),t&&(t.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;const t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");t&&(t.open=!1),e&&(e.open=!1)}updateFormValue(t){if(this.isRange){const e=new FormData;e.append(this.name||"",String(this.minValue)),e.append(this.name||"",String(this.maxValue)),this.setValue(e,e);return}super.updateFormValue(t)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(const t of zu())if(t===this.thumbMin){this.thumbMin.blur();break}else if(t===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){const t=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=_t(t,this.min,this.maxValue),this.updateFormValue()}else{const t=this.clampAndRoundToStep(this.value-this.step);this.value=t}}stepUp(){if(this.isRange){const t=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=_t(t,this.minValue,this.max),this.updateFormValue()}else{const t=this.clampAndRoundToStep(this.value+this.step);this.value=t}}render(){const t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),s=this.label?!0:!!t,i=this.hint?!0:!!e,r=this.hasSlotController.test("reference"),n=A({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),o=[];if(this.withMarkers)for(let g=this.min;g<=this.max;g+=this.step)o.push(this.getPercentageFromValue(g));const a=c`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${A({vh:!s,"has-label":s})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,l=c`
      <div
        id="hint"
        part="hint"
        class=${A({"has-slotted":i})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,d=this.withMarkers?c`
          <div id="markers" part="markers">
            ${o.map(g=>c`<span part="marker" class="marker" style=${K({"--position":`${g}%`})}></span>`)}
          </div>
        `:"",h=r?c`
          <div id="references" part="references" aria-hidden="true">
            <slot name="reference"></slot>
          </div>
        `:"",u=(g,f)=>this.withTooltip?c`
            <wa-tooltip
              id=${`tooltip${g!=="thumb"?"-"+g:""}`}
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
              for=${g}
              activation="manual"
              dir=${this.localize.dir()}
            >
              <span aria-hidden="true">
                ${typeof this.valueFormatter=="function"?this.valueFormatter(f):this.localize.number(f)}
              </span>
            </wa-tooltip>
          `:"";if(this.isRange){const g=_t(this.getPercentageFromValue(this.minValue),0,100),f=_t(this.getPercentageFromValue(this.maxValue),0,100);return c`
        ${a}

        <div id="slider" part="slider" class=${n}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${K({"--start":`${Math.min(g,f)}%`,"--end":`${Math.max(g,f)}%`})}
            ></div>

            ${d}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${K({"--position":`${g}%`})}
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
              style=${K({"--position":`${f}%`})}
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
      `}else{const g=_t(this.getPercentageFromValue(this.value),0,100),f=_t(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return c`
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
              style=${K({"--start":`${f}%`,"--end":`${g}%`})}
            ></div>

            ${d}
            <span id="thumb" part="thumb" style=${K({"--position":`${g}%`})}></span>
          </div>

          ${h} ${l}
        </div>

        ${u("thumb",this.value)}
      `}}};D.formAssociated=!0;D.observeSlots=!0;D.css=[Ei,cn,o0];m([F("#slider")],D.prototype,"slider",2);m([F("#thumb")],D.prototype,"thumb",2);m([F("#thumb-min")],D.prototype,"thumbMin",2);m([F("#thumb-max")],D.prototype,"thumbMax",2);m([F("#track")],D.prototype,"track",2);m([F("#tooltip")],D.prototype,"tooltip",2);m([p()],D.prototype,"label",2);m([p({attribute:"hint"})],D.prototype,"hint",2);m([p({reflect:!0})],D.prototype,"name",2);m([p({type:Number,attribute:"min-value"})],D.prototype,"minValue",2);m([p({type:Number,attribute:"max-value"})],D.prototype,"maxValue",2);m([p({attribute:"value",reflect:!0,type:Number})],D.prototype,"defaultValue",2);m([z()],D.prototype,"value",1);m([p({type:Boolean,reflect:!0})],D.prototype,"range",2);m([p({type:Boolean})],D.prototype,"disabled",2);m([p({type:Boolean,reflect:!0})],D.prototype,"readonly",2);m([p({reflect:!0})],D.prototype,"orientation",2);m([p({reflect:!0})],D.prototype,"size",2);m([lt("size")],D.prototype,"handleSizeChange",1);m([p({attribute:"indicator-offset",type:Number})],D.prototype,"indicatorOffset",2);m([p({type:Number})],D.prototype,"min",2);m([p({type:Number})],D.prototype,"max",2);m([p({type:Number})],D.prototype,"step",2);m([p({type:Boolean})],D.prototype,"autofocus",2);m([p({attribute:"tooltip-distance",type:Number})],D.prototype,"tooltipDistance",2);m([p({attribute:"tooltip-placement",reflect:!0})],D.prototype,"tooltipPlacement",2);m([p({attribute:"with-markers",type:Boolean})],D.prototype,"withMarkers",2);m([p({attribute:"with-tooltip",type:Boolean})],D.prototype,"withTooltip",2);m([p({attribute:"with-label",type:Boolean})],D.prototype,"withLabel",2);m([p({attribute:"with-hint",type:Boolean})],D.prototype,"withHint",2);m([p({attribute:!1})],D.prototype,"valueFormatter",2);D=m([T("wa-slider")],D);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var d0=yt`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var u0=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var h0=class extends Event{constructor(t){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=t}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var p0=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var f0=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var m0=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var v0=yt`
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
`;const ye=Math.min,ie=Math.max,Ar=Math.round,Zi=Math.floor,re=t=>({x:t,y:t}),g0={left:"right",right:"left",bottom:"top",top:"bottom"};function Du(t,e,s){return ie(t,ye(e,s))}function Rs(t,e){return typeof t=="function"?t(e):t}function Ke(t){return t.split("-")[0]}function Ms(t){return t.split("-")[1]}function Bu(t){return t==="x"?"y":"x"}function Xa(t){return t==="y"?"height":"width"}function ee(t){const e=t[0];return e==="t"||e==="b"?"y":"x"}function Ga(t){return Bu(ee(t))}function w0(t,e,s){s===void 0&&(s=!1);const i=Ms(t),r=Ga(t),n=Xa(r);let o=r==="x"?i===(s?"end":"start")?"right":"left":i==="start"?"bottom":"top";return e.reference[n]>e.floating[n]&&(o=Er(o)),[o,Er(o)]}function y0(t){const e=Er(t);return[Vo(t),e,Vo(e)]}function Vo(t){return t.includes("start")?t.replace("start","end"):t.replace("end","start")}const vc=["left","right"],gc=["right","left"],b0=["top","bottom"],_0=["bottom","top"];function x0(t,e,s){switch(t){case"top":case"bottom":return s?e?gc:vc:e?vc:gc;case"left":case"right":return e?b0:_0;default:return[]}}function $0(t,e,s,i){const r=Ms(t);let n=x0(Ke(t),s==="start",i);return r&&(n=n.map(o=>o+"-"+r),e&&(n=n.concat(n.map(Vo)))),n}function Er(t){const e=Ke(t);return g0[e]+t.slice(e.length)}function C0(t){var e,s,i,r;return{top:(e=t.top)!=null?e:0,right:(s=t.right)!=null?s:0,bottom:(i=t.bottom)!=null?i:0,left:(r=t.left)!=null?r:0}}function Nu(t){return typeof t!="number"?C0(t):{top:t,right:t,bottom:t,left:t}}function Tr(t){const{x:e,y:s,width:i,height:r}=t;return{width:i,height:r,top:s,left:e,right:e+i,bottom:s+r,x:e,y:s}}function wc(t,e,s){let{reference:i,floating:r}=t;const n=ee(e),o=Ga(e),a=Xa(o),l=Ke(e),d=n==="y",h=i.x+i.width/2-r.width/2,u=i.y+i.height/2-r.height/2,g=i[a]/2-r[a]/2;let f;switch(l){case"top":f={x:h,y:i.y-r.height};break;case"bottom":f={x:h,y:i.y+i.height};break;case"right":f={x:i.x+i.width,y:u};break;case"left":f={x:i.x-r.width,y:u};break;default:f={x:i.x,y:i.y}}const w=Ms(e);return w&&(f[o]+=g*(w==="end"?1:-1)*(s&&d?-1:1)),f}async function k0(t,e){var s;e===void 0&&(e={});const{x:i,y:r,platform:n,rects:o,elements:a,strategy:l}=t,{boundary:d="clippingAncestors",rootBoundary:h="viewport",elementContext:u="floating",altBoundary:g=!1,padding:f=0}=Rs(e,t),w=Nu(f),b=a[g?u==="floating"?"reference":"floating":u],_=Tr(await n.getClippingRect({element:(s=await(n.isElement==null?void 0:n.isElement(b)))==null||s?b:b.contextElement||await(n.getDocumentElement==null?void 0:n.getDocumentElement(a.floating)),boundary:d,rootBoundary:h,strategy:l})),S=u==="floating"?{x:i,y:r,width:o.floating.width,height:o.floating.height}:o.reference,C=await(n.getOffsetParent==null?void 0:n.getOffsetParent(a.floating)),k=await(n.isElement==null?void 0:n.isElement(C))&&await(n.getScale==null?void 0:n.getScale(C))||{x:1,y:1},L=Tr(n.convertOffsetParentRelativeRectToViewportRelativeRect?await n.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:S,offsetParent:C,strategy:l}):S);return{top:(_.top-L.top+w.top)/k.y,bottom:(L.bottom-_.bottom+w.bottom)/k.y,left:(_.left-L.left+w.left)/k.x,right:(L.right-_.right+w.right)/k.x}}const S0=50,L0=async(t,e,s)=>{const{placement:i="bottom",strategy:r="absolute",middleware:n=[],platform:o}=s,a=o.detectOverflow?o:{...o,detectOverflow:k0},l=await(o.isRTL==null?void 0:o.isRTL(e));let d=await o.getElementRects({reference:t,floating:e,strategy:r}),{x:h,y:u}=wc(d,i,l),g=i,f=0;const w={};for(let y=0;y<n.length;y++){const b=n[y];if(!b)continue;const{name:_,fn:S}=b,{x:C,y:k,data:L,reset:R}=await S({x:h,y:u,initialPlacement:i,placement:g,strategy:r,middlewareData:w,rects:d,platform:a,elements:{reference:t,floating:e}});h=C??h,u=k??u,w[_]={...w[_],...L},R&&f<S0&&(f++,typeof R=="object"&&(R.placement&&(g=R.placement),R.rects&&(d=R.rects===!0?await o.getElementRects({reference:t,floating:e,strategy:r}):R.rects),{x:h,y:u}=wc(d,g,l)),y=-1)}return{x:h,y:u,placement:g,strategy:r,middlewareData:w}},A0=t=>({name:"arrow",options:t,async fn(e){const{x:s,y:i,placement:r,rects:n,platform:o,elements:a,middlewareData:l}=e,{element:d,padding:h=0}=Rs(t,e)||{};if(d==null)return{};const u=Nu(h),g={x:s,y:i},f=Ga(r),w=Xa(f),y=await o.getDimensions(d),b=f==="y",_=b?"top":"left",S=b?"bottom":"right",C=b?"clientHeight":"clientWidth",k=n.reference[w]+n.reference[f]-g[f]-n.floating[w],L=g[f]-n.reference[f],R=await(o.getOffsetParent==null?void 0:o.getOffsetParent(d));let P=R?R[C]:0;(!P||!await(o.isElement==null?void 0:o.isElement(R)))&&(P=a.floating[C]||n.floating[w]);const O=k/2-L/2,it=P/2-y[w]/2-1,X=ye(u[_],it),pt=ye(u[S],it),de=P-y[w]-pt,Ut=P/2-y[w]/2+O,Tt=Du(X,Ut,de),Pe=!l.arrow&&Ms(r)!=null&&Ut!==Tt&&n.reference[w]/2-(Ut<X?X:pt)-y[w]/2<0,Jt=Pe?Ut<X?Ut-X:Ut-de:0;return{[f]:g[f]+Jt,data:{[f]:Tt,centerOffset:Ut-Tt-Jt,...Pe&&{alignmentOffset:Jt}},reset:Pe}}}),E0=function(t){return t===void 0&&(t={}),{name:"flip",options:t,async fn(e){var s,i;const{placement:r,middlewareData:n,rects:o,initialPlacement:a,platform:l,elements:d}=e,{mainAxis:h=!0,crossAxis:u=!0,fallbackPlacements:g,fallbackStrategy:f="bestFit",fallbackAxisSideDirection:w="none",flipAlignment:y=!0,...b}=Rs(t,e);if((s=n.arrow)!=null&&s.alignmentOffset)return{};const _=Ke(r),S=ee(a),C=Ke(a)===a,k=await(l.isRTL==null?void 0:l.isRTL(d.floating)),L=g||(C||!y?[Er(a)]:y0(a)),R=w!=="none";!g&&R&&L.push(...$0(a,y,w,k));const P=[a,...L],O=await l.detectOverflow(e,b),it=[];let X=((i=n.flip)==null?void 0:i.overflows)||[];if(h&&it.push(O[_]),u){const Tt=w0(r,o,k);it.push(O[Tt[0]],O[Tt[1]])}if(X=[...X,{placement:r,overflows:it}],!it.every(Tt=>Tt<=0)){var pt,de;const Tt=(((pt=n.flip)==null?void 0:pt.index)||0)+1,Pe=P[Tt];if(Pe&&(!(u==="alignment"?S!==ee(Pe):!1)||X.every(Pt=>ee(Pt.placement)===S?Pt.overflows[0]>0:!0)))return{data:{index:Tt,overflows:X},reset:{placement:Pe}};let Jt=(de=X.filter(Re=>Re.overflows[0]<=0).sort((Re,Pt)=>Re.overflows[1]-Pt.overflows[1])[0])==null?void 0:de.placement;if(!Jt)switch(f){case"bestFit":{var Ut;const Re=(Ut=X.filter(Pt=>{if(R){const ue=ee(Pt.placement);return ue===S||ue==="y"}return!0}).map(Pt=>[Pt.placement,Pt.overflows.filter(ue=>ue>0).reduce((ue,Cm)=>ue+Cm,0)]).sort((Pt,ue)=>Pt[1]-ue[1])[0])==null?void 0:Ut[0];Re&&(Jt=Re);break}case"initialPlacement":Jt=a;break}if(r!==Jt)return{reset:{placement:Jt}}}return{}}}},T0=new Set(["left","top"]);async function P0(t,e){const{placement:s,platform:i,elements:r}=t,n=await(i.isRTL==null?void 0:i.isRTL(r.floating)),o=Ke(s),a=Ms(s),l=ee(s)==="y",d=T0.has(o)?-1:1,h=n&&l?-1:1,u=Rs(e,t);let{mainAxis:g,crossAxis:f,alignmentAxis:w}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return a&&typeof w=="number"&&(f=a==="end"?w*-1:w),l?{x:f*h,y:g*d}:{x:g*d,y:f*h}}const R0=function(t){return t===void 0&&(t=0),{name:"offset",options:t,async fn(e){var s,i;const{x:r,y:n,placement:o,middlewareData:a}=e,l=await P0(e,t);return o===((s=a.offset)==null?void 0:s.placement)&&(i=a.arrow)!=null&&i.alignmentOffset?{}:{x:r+l.x,y:n+l.y,data:{...l,placement:o}}}}},M0=function(t){return t===void 0&&(t={}),{name:"shift",options:t,async fn(e){const{x:s,y:i,placement:r,platform:n}=e,{mainAxis:o=!0,crossAxis:a=!1,limiter:l={fn:S=>{let{x:C,y:k}=S;return{x:C,y:k}}},...d}=Rs(t,e),h={x:s,y:i},u=await n.detectOverflow(e,d),g=ee(r),f=Bu(g);let w=h[f],y=h[g];const b=(S,C)=>Du(C+u[S==="y"?"top":"left"],C,C-u[S==="y"?"bottom":"right"]);o&&(w=b(f,w)),a&&(y=b(g,y));const _=l.fn({...e,[f]:w,[g]:y});return{..._,data:{x:_.x-s,y:_.y-i,enabled:{[f]:o,[g]:a}}}}}},O0=function(t){return t===void 0&&(t={}),{name:"size",options:t,async fn(e){const{placement:s,rects:i,platform:r,elements:n}=e,{apply:o=()=>{},...a}=Rs(t,e),l=await r.detectOverflow(e,a),d=Ke(s),h=Ms(s),u=ee(s)==="y",{width:g,height:f}=i.floating;let w,y;d==="top"||d==="bottom"?(w=d,y=h===(await(r.isRTL==null?void 0:r.isRTL(n.floating))?"start":"end")?"left":"right"):(y=d,w=h==="end"?"top":"bottom");const b=f-l.top-l.bottom,_=g-l.left-l.right,S=ye(f-l[w],b),C=ye(g-l[y],_),k=e.middlewareData.shift,L=!k;let R=S,P=C;k!=null&&k.enabled.x&&(P=_),k!=null&&k.enabled.y&&(R=b),L&&!h&&(u?P=g-2*ie(l.left,l.right):R=f-2*ie(l.top,l.bottom)),await o({...e,availableWidth:P,availableHeight:R});const O=await r.getDimensions(n.floating);return g!==O.width||f!==O.height?{reset:{rects:!0}}:{}}}};function dn(){return typeof window<"u"}function Os(t){return Vu(t)?(t.nodeName||"").toLowerCase():"#document"}function dt(t){var e;return(t==null||(e=t.ownerDocument)==null?void 0:e.defaultView)||window}function le(t){var e;return(e=(Vu(t)?t.ownerDocument:t.document)||window.document)==null?void 0:e.documentElement}function Vu(t){return dn()?t instanceof Node||t instanceof dt(t).Node:!1}function Yt(t){return dn()?t instanceof Element||t instanceof dt(t).Element:!1}function Le(t){return dn()?t instanceof HTMLElement||t instanceof dt(t).HTMLElement:!1}function yc(t){return!dn()||typeof ShadowRoot>"u"?!1:t instanceof ShadowRoot||t instanceof dt(t).ShadowRoot}function un(t){const{overflow:e,overflowX:s,overflowY:i,display:r}=Kt(t);return/auto|scroll|overlay|hidden|clip/.test(e+i+s)&&r!=="inline"&&r!=="contents"}function I0(t){return/^(table|td|th)$/.test(Os(t))}function hn(t){try{if(t.matches(":popover-open"))return!0}catch{}try{return t.matches(":modal")}catch{return!1}}const z0=/transform|translate|scale|rotate|perspective|filter/,F0=/paint|layout|strict|content/,Ie=t=>!!t&&t!=="none";let ro;function pn(t){const e=Yt(t)?Kt(t):t;return Ie(e.transform)||Ie(e.translate)||Ie(e.scale)||Ie(e.rotate)||Ie(e.perspective)||!Ja()&&(Ie(e.backdropFilter)||Ie(e.filter))||z0.test(e.willChange||"")||F0.test(e.contain||"")}function D0(t){let e=We(t);for(;Le(e)&&!li(e);){if(pn(e))return e;if(hn(e))return null;e=We(e)}return null}function Ja(){return ro==null&&(ro=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),ro}function li(t){return/^(html|body|#document)$/.test(Os(t))}function Kt(t){return dt(t).getComputedStyle(t)}function fn(t){return Yt(t)?{scrollLeft:t.scrollLeft,scrollTop:t.scrollTop}:{scrollLeft:t.scrollX,scrollTop:t.scrollY}}function We(t){if(Os(t)==="html")return t;const e=t.assignedSlot||t.parentNode||yc(t)&&t.host||le(t);return yc(e)?e.host:e}function ju(t){const e=We(t);return li(e)?(t.ownerDocument||t).body:Le(e)&&un(e)?e:ju(e)}function _s(t,e,s){var i;e===void 0&&(e=[]),s===void 0&&(s=!0);const r=ju(t),n=r===((i=t.ownerDocument)==null?void 0:i.body),o=dt(r);if(n){const a=jo(o);return e.concat(o,o.visualViewport||[],un(r)?r:[],a&&s?_s(a):[])}else return e.concat(r,_s(r,[],s))}function jo(t){return t.parent&&Object.getPrototypeOf(t.parent)?t.frameElement:null}function Uu(t){const e=Kt(t);let s=parseFloat(e.width)||0,i=parseFloat(e.height)||0;const r=Le(t),n=r?t.offsetWidth:s,o=r?t.offsetHeight:i,a=Ar(s)!==n||Ar(i)!==o;return a&&(s=n,i=o),{width:s,height:i,$:a}}function Za(t){return Yt(t)?t:t.contextElement}function ps(t){const e=Za(t);if(!Le(e))return re(1);const s=e.getBoundingClientRect(),{width:i,height:r,$:n}=Uu(e);let o=(n?Ar(s.width):s.width)/i,a=(n?Ar(s.height):s.height)/r;return(!o||!Number.isFinite(o))&&(o=1),(!a||!Number.isFinite(a))&&(a=1),{x:o,y:a}}const B0=re(0);function Hu(t){const e=dt(t);return!Ja()||!e.visualViewport?B0:{x:e.visualViewport.offsetLeft,y:e.visualViewport.offsetTop}}function N0(t,e,s){return e===void 0&&(e=!1),!!s&&e&&s===dt(t)}function Xe(t,e,s,i){e===void 0&&(e=!1),s===void 0&&(s=!1);const r=t.getBoundingClientRect(),n=Za(t);let o=re(1);e&&(i?Yt(i)&&(o=ps(i)):o=ps(t));const a=N0(n,s,i)?Hu(n):re(0);let l=(r.left+a.x)/o.x,d=(r.top+a.y)/o.y,h=r.width/o.x,u=r.height/o.y;if(n&&i){const g=dt(n),f=Yt(i)?dt(i):i;let w=g,y=jo(w);for(;y&&f!==w;){const b=ps(y),_=y.getBoundingClientRect(),S=Kt(y),C=_.left+(y.clientLeft+parseFloat(S.paddingLeft))*b.x,k=_.top+(y.clientTop+parseFloat(S.paddingTop))*b.y;l*=b.x,d*=b.y,h*=b.x,u*=b.y,l+=C,d+=k,w=dt(y),y=jo(w)}}return Tr({width:h,height:u,x:l,y:d})}function mn(t,e){const s=fn(t).scrollLeft;return e?e.left+s:Xe(le(t)).left+s}function qu(t,e){const s=t.getBoundingClientRect(),i=s.left+e.scrollLeft-mn(t,s),r=s.top+e.scrollTop;return{x:i,y:r}}function V0(t){let{elements:e,rect:s,offsetParent:i,strategy:r}=t;const n=r==="fixed",o=le(i),a=e?hn(e.floating):!1;if(i===o||a&&n)return s;let l={scrollLeft:0,scrollTop:0},d=re(1);const h=re(0),u=Le(i);if((u||!n)&&((Os(i)!=="body"||un(o))&&(l=fn(i)),u)){const f=Xe(i);d=ps(i),h.x=f.x+i.clientLeft,h.y=f.y+i.clientTop}const g=o&&!u&&!n?qu(o,l):re(0);return{width:s.width*d.x,height:s.height*d.y,x:s.x*d.x-l.scrollLeft*d.x+h.x+g.x,y:s.y*d.y-l.scrollTop*d.y+h.y+g.y}}function j0(t){return t.getClientRects?Array.from(t.getClientRects()):[]}function U0(t){const e=fn(t),s=t.ownerDocument.body,i=ie(t.scrollWidth,t.clientWidth,s.scrollWidth,s.clientWidth),r=ie(t.scrollHeight,t.clientHeight,s.scrollHeight,s.clientHeight);let n=-e.scrollLeft+mn(t);const o=-e.scrollTop;return Kt(s).direction==="rtl"&&(n+=ie(t.clientWidth,s.clientWidth)-i),{width:i,height:r,x:n,y:o}}const H0=25;function q0(t,e,s){s===void 0&&(s="viewport");const i=s==="layoutViewport",r=dt(t),n=le(t),o=r.visualViewport;let a=n.clientWidth,l=n.clientHeight,d=0,h=0;if(o){const g=!Ja()||e==="fixed";i?g||(d=-o.offsetLeft,h=-o.offsetTop):(a=o.width,l=o.height,g&&(d=o.offsetLeft,h=o.offsetTop))}if(mn(n)<=0){const g=n.ownerDocument,f=g.body,w=getComputedStyle(f),y=g.compatMode==="CSS1Compat"&&parseFloat(w.marginLeft)+parseFloat(w.marginRight)||0,b=Math.abs(n.clientWidth-f.clientWidth-y),_=getComputedStyle(n).scrollbarGutter==="stable both-edges"?b/2:b;_<=H0&&(a-=_)}return{width:a,height:l,x:d,y:h}}function Y0(t,e){const s=Xe(t,!0,e==="fixed"),i=s.top+t.clientTop,r=s.left+t.clientLeft,n=ps(t),o=t.clientWidth*n.x,a=t.clientHeight*n.y,l=r*n.x,d=i*n.y;return{width:o,height:a,x:l,y:d}}function bc(t,e,s){let i;if(e==="viewport"||e==="layoutViewport")i=q0(t,s,e);else if(e==="document")i=U0(le(t));else if(Yt(e))i=Y0(e,s);else{const r=Hu(t);i={x:e.x-r.x,y:e.y-r.y,width:e.width,height:e.height}}return Tr(i)}function K0(t,e){const s=e.get(t);if(s)return s;let i=_s(t,[],!1).filter(a=>Yt(a)&&Os(a)!=="body"),r=null;const n=Kt(t).position==="fixed";let o=n?We(t):t;for(;Yt(o)&&!li(o);){const a=Kt(o),l=pn(o),d=r?r.position:n?"fixed":"";!l&&(d==="fixed"||d==="absolute"&&a.position==="static")?i=i.filter(u=>u!==o):r=a,o=We(o)}return e.set(t,i),i}function W0(t){let{element:e,boundary:s,rootBoundary:i,strategy:r}=t;const o=[...s==="clippingAncestors"?hn(e)?[]:K0(e,this._c):[].concat(s),i],a=bc(e,o[0],r);let l=a.top,d=a.right,h=a.bottom,u=a.left;for(let g=1;g<o.length;g++){const f=bc(e,o[g],r);l=ie(f.top,l),d=ye(f.right,d),h=ye(f.bottom,h),u=ie(f.left,u)}return{width:d-u,height:h-l,x:u,y:l}}function X0(t){const{width:e,height:s}=Uu(t);return{width:e,height:s}}function G0(t,e,s){const i=Le(e),r=le(e),n=s==="fixed",o=Xe(t,!0,n,e);let a={scrollLeft:0,scrollTop:0};const l=re(0);if((i||!n)&&((Os(e)!=="body"||un(r))&&(a=fn(e)),i)){const g=Xe(e,!0,n,e);l.x=g.x+e.clientLeft,l.y=g.y+e.clientTop}!i&&r&&(l.x=mn(r));const d=r&&!i&&!n?qu(r,a):re(0),h=o.left+a.scrollLeft-l.x-d.x,u=o.top+a.scrollTop-l.y-d.y;return{x:h,y:u,width:o.width,height:o.height}}function no(t){return Kt(t).position==="static"}function _c(t,e){if(!Le(t)||Kt(t).position==="fixed")return null;if(e)return e(t);let s=t.offsetParent;return le(t)===s&&(s=s.ownerDocument.body),s}function Yu(t,e){const s=dt(t);if(hn(t))return s;if(!Le(t)){let r=We(t);for(;r&&!li(r);){if(Yt(r)&&!no(r))return r;r=We(r)}return s}let i=_c(t,e);for(;i&&I0(i)&&no(i);)i=_c(i,e);return i&&li(i)&&no(i)&&!pn(i)?s:i||D0(t)||s}const J0=async function(t){const e=this.getOffsetParent||Yu,s=this.getDimensions,i=await s(t.floating);return{reference:G0(t.reference,await e(t.floating),t.strategy),floating:{x:0,y:0,width:i.width,height:i.height}}};function Z0(t){return Kt(t).direction==="rtl"}const mr={convertOffsetParentRelativeRectToViewportRelativeRect:V0,getDocumentElement:le,getClippingRect:W0,getOffsetParent:Yu,getElementRects:J0,getClientRects:j0,getDimensions:X0,getScale:ps,isElement:Yt,isRTL:Z0};function Ku(t,e){return t.x===e.x&&t.y===e.y&&t.width===e.width&&t.height===e.height}function Q0(t,e,s){let i=null,r;const n=le(t);function o(){var h;clearTimeout(r),(h=i)==null||h.disconnect(),i=null}function a(h,u){h===void 0&&(h=!1),u===void 0&&(u=1),o();const g=t.getBoundingClientRect(),{left:f,top:w,width:y,height:b}=g;if(h||e(),!y||!b)return;const _=Zi(w),S=Zi(n.clientWidth-(f+y)),C=Zi(n.clientHeight-(w+b)),k=Zi(f),R={rootMargin:-_+"px "+-S+"px "+-C+"px "+-k+"px",threshold:ie(0,ye(1,u))||1};let P=!0;function O(it){const X=it[0].intersectionRatio;if(!Ku(g,t.getBoundingClientRect()))return a();if(X!==u){if(!P)return a();X?a(!1,X):r=setTimeout(()=>{a(!1,1e-7)},1e3)}P=!1}try{i=new IntersectionObserver(O,{...R,root:n.ownerDocument})}catch{i=new IntersectionObserver(O,R)}i.observe(t)}const l=dt(t),d=()=>a(s);return l.addEventListener("resize",d),a(!0),()=>{l.removeEventListener("resize",d),o()}}function tv(t,e,s,i){i===void 0&&(i={});const{ancestorScroll:r=!0,ancestorResize:n=!0,elementResize:o=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=i,d=Za(t),h=r||n?[...d?_s(d):[],...e?_s(e):[]]:[];h.forEach(_=>{r&&_.addEventListener("scroll",s),n&&_.addEventListener("resize",s)});const u=d&&a?Q0(d,s,n):null;let g=-1,f=null;o&&(f=new ResizeObserver(_=>{let[S]=_;S&&S.target===d&&f&&e&&(f.unobserve(e),cancelAnimationFrame(g),g=requestAnimationFrame(()=>{var C;(C=f)==null||C.observe(e)})),s()}),d&&!l&&f.observe(d),e&&f.observe(e));let w,y=l?Xe(t):null;l&&b();function b(){const _=Xe(t);y&&!Ku(y,_)&&s(),y=_,w=requestAnimationFrame(b)}return s(),()=>{var _;h.forEach(S=>{r&&S.removeEventListener("scroll",s),n&&S.removeEventListener("resize",s)}),u?.(),(_=f)==null||_.disconnect(),f=null,l&&cancelAnimationFrame(w)}}const ev=R0,sv=M0,iv=E0,xc=O0,rv=A0,nv=(t,e,s)=>{const i=new Map,r=s??{},n={...mr,...r.platform,_c:i};return L0(t,e,{...r,platform:n})};function ov(t){return av(t)}function oo(t){return t.assignedSlot?t.assignedSlot:t.parentNode instanceof ShadowRoot?t.parentNode.host:t.parentNode}function av(t){for(let e=t;e;e=oo(e))if(e instanceof Element&&getComputedStyle(e).display==="none")return null;for(let e=oo(t);e;e=oo(e)){if(!(e instanceof Element))continue;const s=getComputedStyle(e);if(s.display!=="contents"&&(s.position!=="static"||pn(s)||e.tagName==="BODY"))return e}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function $c(t){return t!==null&&typeof t=="object"&&"getBoundingClientRect"in t&&("contextElement"in t?t instanceof Element:!0)}var lv=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),j=class extends Se{constructor(){super(...arguments),this.localize=new Ti(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){const t=this.anchorEl.getBoundingClientRect(),e=this.popup.getBoundingClientRect(),s=this.placement.includes("top")||this.placement.includes("bottom");let i=0,r=0,n=0,o=0,a=0,l=0,d=0,h=0;s?t.top<e.top?(i=t.left,r=t.bottom,n=t.right,o=t.bottom,a=e.left,l=e.top,d=e.right,h=e.top):(i=e.left,r=e.bottom,n=e.right,o=e.bottom,a=t.left,l=t.top,d=t.right,h=t.top):t.left<e.left?(i=t.right,r=t.top,n=e.left,o=e.top,a=t.right,l=t.bottom,d=e.left,h=e.bottom):(i=e.right,r=e.top,n=t.left,o=t.top,a=e.right,l=e.bottom,d=t.left,h=t.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${i}px`),this.style.setProperty("--hover-bridge-top-left-y",`${r}px`),this.style.setProperty("--hover-bridge-top-right-x",`${n}px`),this.style.setProperty("--hover-bridge-top-right-y",`${o}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${d}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${h}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=lv,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(t){super.updated(t),t.has("active")&&(this.active?this.start():this.stop()),t.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){const t=this.getRootNode();this.anchorEl=t.getElementById(this.anchor)}else this.anchor instanceof Element||$c(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();const t=tv(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){t();return}this.cleanup=t}async stop(){return new Promise(t=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>t())):t()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;const t=[ev({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?t.push(xc({apply:({rects:i})=>{const r=this.sync==="width"||this.sync==="both",n=this.sync==="height"||this.sync==="both";this.popup.style.width=r?`${i.reference.width}px`:"",this.popup.style.height=n?`${i.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let e;this.SUPPORTS_POPOVER&&!$c(this.anchor)&&this.boundary==="scroll"&&(e=_s(this.anchorEl).filter(i=>i instanceof Element)),this.flip&&t.push(iv({boundary:this.flipBoundary||e,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&t.push(sv({boundary:this.shiftBoundary||e,padding:this.shiftPadding})),this.autoSize?t.push(xc({boundary:this.autoSizeBoundary||e,padding:this.autoSizePadding,apply:({availableWidth:i,availableHeight:r})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${r}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${i}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&t.push(rv({element:this.arrowEl,padding:this.arrowPadding}));const s=this.SUPPORTS_POPOVER?i=>mr.getOffsetParent(i,ov):mr.getOffsetParent;nv(this.anchorEl,this.popup,{placement:this.placement,middleware:t,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...mr,getOffsetParent:s}}).then(({x:i,y:r,middlewareData:n,placement:o})=>{const a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[o.split("-")[0]];if(this.setAttribute("data-current-placement",o),Object.assign(this.popup.style,{left:`${i}px`,top:`${r}px`}),this.arrow){const d=n.arrow.x,h=n.arrow.y;let u="",g="",f="",w="";if(this.arrowPlacement==="start"){const y=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=typeof h=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",g=a?y:"",w=a?"":y}else if(this.arrowPlacement==="end"){const y=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";g=a?"":y,w=a?y:"",f=typeof h=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(w=typeof d=="number"?"calc(50% - var(--arrow-size-diagonal))":"",u=typeof h=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(w=typeof d=="number"?`${d}px`:"",u=typeof h=="number"?`${h}px`:"");Object.assign(this.arrowEl.style,{top:u,right:g,bottom:f,left:w,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new m0)}render(){return c`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${A({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${A({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?c`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};j.css=v0;m([F(".popup")],j.prototype,"popup",2);m([F(".arrow")],j.prototype,"arrowEl",2);m([p({attribute:!1,type:Boolean})],j.prototype,"SUPPORTS_POPOVER",2);m([p()],j.prototype,"anchor",2);m([p({type:Boolean,reflect:!0})],j.prototype,"active",2);m([p({reflect:!0})],j.prototype,"placement",2);m([p()],j.prototype,"boundary",2);m([p({type:Number})],j.prototype,"distance",2);m([p({type:Number})],j.prototype,"skidding",2);m([p({type:Boolean})],j.prototype,"arrow",2);m([p({attribute:"arrow-placement"})],j.prototype,"arrowPlacement",2);m([p({attribute:"arrow-padding",type:Number})],j.prototype,"arrowPadding",2);m([p({type:Boolean})],j.prototype,"flip",2);m([p({attribute:"flip-fallback-placements",converter:{fromAttribute:t=>t.split(" ").map(e=>e.trim()).filter(e=>e!==""),toAttribute:t=>t.join(" ")}})],j.prototype,"flipFallbackPlacements",2);m([p({attribute:"flip-fallback-strategy"})],j.prototype,"flipFallbackStrategy",2);m([p({type:Object})],j.prototype,"flipBoundary",2);m([p({attribute:"flip-padding",type:Number})],j.prototype,"flipPadding",2);m([p({type:Boolean})],j.prototype,"shift",2);m([p({type:Object})],j.prototype,"shiftBoundary",2);m([p({attribute:"shift-padding",type:Number})],j.prototype,"shiftPadding",2);m([p({attribute:"auto-size"})],j.prototype,"autoSize",2);m([p()],j.prototype,"sync",2);m([p({type:Object})],j.prototype,"autoSizeBoundary",2);m([p({attribute:"auto-size-padding",type:Number})],j.prototype,"autoSizePadding",2);m([p({attribute:"hover-bridge",type:Boolean})],j.prototype,"hoverBridge",2);j=m([T("wa-popup")],j);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ne=[];function cv(t){Uo(t),Ne.push(t)}function Uo(t){for(let e=Ne.length-1;e>=0;e--)if(Ne[e]===t){Ne.splice(e,1);break}}function dv(t){return Ne.length>0&&Ne[Ne.length-1]===t}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Cc(t,e){return new Promise(s=>{function i(r){r.target===t&&(t.removeEventListener(e,i),s())}t.addEventListener(e,i)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function kc(t,e){t.getAnimations(),t.classList.add(e),await new Promise(i=>requestAnimationFrame(()=>i()));const s=[];for(const i of t.getAnimations())i instanceof CSSAnimation&&i.effect?.getComputedTiming().endTime!==1/0&&s.push(i.finished);await Promise.allSettled(s),t.classList.remove(e)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Sc(t,e){for(;e;){if(e===t)return!0;e instanceof Element&&e.assignedSlot?e=e.assignedSlot:e.parentNode?e=e.parentNode:e instanceof ShadowRoot?e=e.host:e=null}return!1}var W=class extends Se{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=t=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||t.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=t=>{t.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=t=>{this.hasTrigger("manual")||t.key==="Escape"&&this.open&&dv(this)&&(t.preventDefault(),t.stopPropagation(),this.hide())},this.handleDocumentClick=t=>{this.hasTrigger("manual")||this.anchor&&t.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=t=>{const e=t.relatedTarget,s=!!(e&&this.anchor&&Sc(this.anchor,e)),i=!!(e&&Sc(this,e));s||i||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=Iu("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Uo(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(t){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(t)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(t){return this.trigger.split(" ").includes(t)}addToAriaLabelledBy(t,e){const i=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);i.includes(e)||(i.push(e),t.setAttribute("aria-labelledby",i.join(" ")))}removeFromAriaLabelledBy(t,e){const r=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(n=>n!==e);r.length>0?t.setAttribute("aria-labelledby",r.join(" ")):t.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}const t=new u0;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),cv(this)),this.body.hidden=!1,this.popup.active=!0,await kc(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new f0)}else{const t=new h0;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Uo(this),await kc(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new p0)}}handleForChange(){const t=this.getRootNode?.();if(!t)return;const e=this.for?t.getElementById?.(this.for):null,s=this.anchor;if(e===s)return;this.dismissedByPress=!1;const{signal:i}=this.eventController;e&&(this.addToAriaLabelledBy(e,this.id),e.addEventListener("blur",this.handleBlur,{capture:!0,signal:i}),e.addEventListener("focus",this.handleFocus,{capture:!0,signal:i}),e.addEventListener("click",this.handleClick,{signal:i}),e.addEventListener("pointerdown",this.handlePointerDown,{signal:i}),e.addEventListener("mouseover",this.handleMouseOver,{signal:i}),e.addEventListener("mouseout",this.handleMouseOut,{signal:i})),s&&(this.removeFromAriaLabelledBy(s,this.id),s.removeEventListener("blur",this.handleBlur,{capture:!0}),s.removeEventListener("focus",this.handleFocus,{capture:!0}),s.removeEventListener("click",this.handleClick),s.removeEventListener("pointerdown",this.handlePointerDown),s.removeEventListener("mouseover",this.handleMouseOver),s.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=e}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,Cc(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,Cc(this,"wa-after-hide")}render(){return c`
      <wa-popup
        part="base tooltip"
        exportparts="
          popup:base__popup,
          arrow:base__arrow,
          popup:tooltip__popup,
          arrow:tooltip__arrow
        "
        class=${A({tooltip:!0,"tooltip-open":this.open})}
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
    `}};W.css=d0;W.dependencies={"wa-popup":j};m([F("slot:not([name])")],W.prototype,"defaultSlot",2);m([F(".body")],W.prototype,"body",2);m([F("wa-popup")],W.prototype,"popup",2);m([p()],W.prototype,"placement",2);m([p({type:Boolean,reflect:!0})],W.prototype,"disabled",2);m([p({type:Number})],W.prototype,"distance",2);m([p({type:Boolean,reflect:!0})],W.prototype,"open",2);m([p({type:Number})],W.prototype,"skidding",2);m([p({attribute:"show-delay",type:Number})],W.prototype,"showDelay",2);m([p({attribute:"hide-delay",type:Number})],W.prototype,"hideDelay",2);m([p()],W.prototype,"trigger",2);m([p({attribute:"without-arrow",type:Boolean,reflect:!0})],W.prototype,"withoutArrow",2);m([p()],W.prototype,"for",2);m([z()],W.prototype,"anchor",2);m([lt("open",{waitUntilFirstUpdate:!0})],W.prototype,"handleOpenChange",1);m([lt("for")],W.prototype,"handleForChange",1);m([lt(["distance","placement","skidding"])],W.prototype,"handleOptionsChange",1);m([lt("disabled")],W.prototype,"handleDisabledChange",1);W=m([T("wa-tooltip")],W);const Wu="ms-row-menu";function Xu(t){if(t instanceof CustomEvent&&t.type===Wu)return t.detail;const{top:e,left:s,bottom:i,right:r}=t.currentTarget.getBoundingClientRect();return{top:e,left:s,bottom:i,right:r}}function uv(){document.addEventListener("contextmenu",t=>{if(t.pointerType==="touch")return;const s=(t.target instanceof Element?t.target:void 0)?.closest(".ms-row")?.querySelector(".ms-row-more");if(!s)return;t.preventDefault();const i={top:t.clientY,left:t.clientX,bottom:t.clientY,right:t.clientX};s.dispatchEvent(new CustomEvent(Wu,{detail:i}))})}const hv='input, textarea, wa-input, wa-textarea, [contenteditable="true"]';function pv(){return navigator.standalone===!0&&navigator.maxTouchPoints>0?Math.max(innerHeight,outerHeight):innerHeight}function fv(){const t=document.documentElement,e=()=>{if(visualViewport&&visualViewport.scale!==1)return;t.style.setProperty("--ms-app-height",`${pv()}px`),(scrollX!==0||scrollY!==0)&&!document.activeElement?.closest(hv)&&scrollTo(0,0)};e(),addEventListener("resize",e),addEventListener("scroll",e),addEventListener("focusout",()=>setTimeout(e))}const Gu="/auth/dropbox/",mv="/auth/dropbox",xs="/library",ct={radio:"/radio",youtube:"/youtube",playlists:"/playlists",player:"/player",settings:"/settings"},ao=`${ct.radio}/find`,vv=["countries","genres","languages"],Ju=["country","genre","language"];function Is(){const[t]=location.hash.slice(1).split("?");return t.startsWith("/")?t:"/"}function Zu(){const t=location.hash.slice(1),e=t.indexOf("?");return new URLSearchParams(e===-1?"":t.slice(e+1))}function Ht(t){return`#${t}`}function gv(t){return t.startsWith("#")?t.slice(1):t}function vn(t){const e=t.replace(/\/+$/,"");switch(e){case mv:return{page:"auth-callback"};case ct.player:return{page:"player"};case ct.settings:return{page:"settings"};case ct.playlists:return{page:"playlists"};case ct.youtube:return{page:"youtube"};case ct.radio:return{page:"radio"}}const s=kv(e.split("/").slice(1));if(!s)return;const[i,...r]=s;switch(i){case"playlists":return r.length===1?{page:"playlists",playlistId:r[0]}:void 0;case"youtube":return r.length===1?{page:"youtube",artist:r[0]}:void 0;case"radio":{const[n,...o]=r,a=n==="find"?yv(o):void 0;return a&&{page:"radio",directory:a}}case"library":return wv(r);default:return}}function wv([t,...e]){switch(t){case void 0:return{page:"library"};case"dropbox":return{page:"library",source:"dropbox",folder:e};default:return}}function yv(t){if(t.length===0)return{view:"find"};if(t.length===1)return vv.includes(t[0])?{view:"list",list:t[0]}:void 0;const e=bv(t);return e&&{view:"stations",filter:e}}function bv(t){if(t.length%2!==0)return;const e={};for(let s=0;s<t.length;s+=2){const i=Ju.find(n=>n===t[s]),r=t[s+1];if(!i||e[i]!==void 0||!r||i==="country"&&!/^[A-Z]{2}$/.test(r))return;e[i]=r}return e}function Ge(t){return`${xs}/dropbox${t.map(e=>`/${encodeURIComponent(e)}`).join("")}`}function ci(){return ct.radio}function Ve(t){switch(t.view){case"find":return ao;case"list":return`${ao}/${t.list}`;case"stations":{const{filter:e}=t,s=Ju.flatMap(i=>{const r=e[i];return r?[`/${i}/${encodeURIComponent(r)}`]:[]});return`${ao}${s.join("")}`}}}function fs(t){const e=t?.trim();return e?`${ct.youtube}/${encodeURIComponent(e)}`:ct.youtube}function _v(){return ct.settings}function Ho(){Oi(xs)}function se(t){return t===void 0?ct.playlists:`${ct.playlists}/${encodeURIComponent(t)}`}function xv(t,e){if(t.page==="youtube"&&e.page==="youtube"){const s=t.artist===void 0?0:1,i=e.artist===void 0?0:1;return i===s?void 0:i>s?"dive":"back"}if(!(t.page!=="library"||e.page!=="library"||t.source!=="dropbox"||e.source!=="dropbox")&&e.folder.length!==t.folder.length)return e.folder.length>t.folder.length?"dive":"back"}function $v(t,e){return t.page==="player"!=(e.page==="player")}function je(t,e=xs){return t==="library"?e:ct[t]}function Cv(t,e){const s=t.replace(/\/+$/,"")||"/";return(s==="/"||s===xs)&&e.fresh&&e.picksUp?ct.player:void 0}function kv(t){try{return t.filter(Boolean).map(decodeURIComponent)}catch(e){if(e instanceof URIError)return;throw e}}function Sv(t,e){if(e===void 0)return t;switch(t.page){case"radio":return t.directory===void 0?{...t,reveal:e}:t;case"youtube":return{...t,reveal:e};case"playlists":return t.playlistId===void 0?{...t,reveal:e}:t;default:return t}}function Qa(){const t=history.state;return typeof t?.dive=="number"?t.dive:0}function H(t,e={}){const s=zs(),i={};e.dive&&(i.dive=Qa()+1),e.reveal!==void 0&&(i.reveal=e.reveal),s&&e.replace&&(i.overlay=!0),e.replace||s?history.replaceState(i,"",Ht(t)):history.pushState(i,"",Ht(t)),window.dispatchEvent(new PopStateEvent("popstate"))}function Mi(t,e){const s={replace:!0,reveal:e};if(!zs()){H(t,s);return}window.addEventListener("popstate",()=>H(t,s),{once:!0}),history.back()}function Lv(t,e){const s=()=>{history.replaceState({},"",Ht(t)),H(e,{dive:!0})};if(!zs()){s();return}window.addEventListener("popstate",s,{once:!0}),history.back()}function Av(){if(zs())return;const t={overlay:!0};history.pushState(t,"",location.href)}function zs(){return history.state?.overlay===!0}function Ev(){const t=history.state;if(typeof t?.reveal!="string")return;const{reveal:e,...s}=t;return history.replaceState(s,"",location.href),e}let Pr=!1;function Qu(t,e){if(t===0){e();return}Pr=!0,window.addEventListener("popstate",()=>{Pr=!1,e()},{once:!0}),history.go(-t)}function Oi(t,e=1){if(Pr)return;const s=Math.min(e,Qa());Qu(s,()=>{s<e&&H(t,{replace:!0})})}function tl(t,e){const s=Is().replace(/\/+$/,"");if(Pr||t===s)return;if(e<=0){H(t,{dive:!0});return}const i=Math.min(e,Qa()),r=i<e?s.split("/").slice(0,-e).join("/"):void 0;Qu(i,()=>{r!==void 0&&H(r,{replace:!0}),H(t,{dive:!0})})}function tt(t){return`Minified Redux error #${t}; visit https://redux.js.org/Errors?code=${t} for the full message or use the non-minified dev environment for full errors. `}var Tv=typeof Symbol=="function"&&Symbol.observable||"@@observable",Lc=Tv,lo=()=>Math.random().toString(36).substring(7).split("").join("."),Pv={INIT:`@@redux/INIT${lo()}`,REPLACE:`@@redux/REPLACE${lo()}`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${lo()}`},Rr=Pv;function el(t){if(typeof t!="object"||t===null)return!1;let e=t;for(;Object.getPrototypeOf(e)!==null;)e=Object.getPrototypeOf(e);return Object.getPrototypeOf(t)===e||Object.getPrototypeOf(t)===null}function th(t,e,s){if(typeof t!="function")throw new Error(tt(2));if(typeof e=="function"&&typeof s=="function"||typeof s=="function"&&typeof arguments[3]=="function")throw new Error(tt(0));if(typeof e=="function"&&typeof s>"u"&&(s=e,e=void 0),typeof s<"u"){if(typeof s!="function")throw new Error(tt(1));return s(th)(t,e)}let i=t,r=e,n=new Map,o=n,a=0,l=!1;function d(){o===n&&(o=new Map,n.forEach((b,_)=>{o.set(_,b)}))}function h(){if(l)throw new Error(tt(3));return r}function u(b){if(typeof b!="function")throw new Error(tt(4));if(l)throw new Error(tt(5));let _=!0;d();const S=a++;return o.set(S,b),function(){if(_){if(l)throw new Error(tt(6));_=!1,d(),o.delete(S),n=null}}}function g(b){if(!el(b))throw new Error(tt(7));if(typeof b.type>"u")throw new Error(tt(8));if(typeof b.type!="string")throw new Error(tt(17));if(l)throw new Error(tt(9));try{l=!0,r=i(r,b)}finally{l=!1}return(n=o).forEach(S=>{S()}),b}function f(b){if(typeof b!="function")throw new Error(tt(10));i=b,g({type:Rr.REPLACE})}function w(){const b=u;return{subscribe(_){if(typeof _!="object"||_===null)throw new Error(tt(11));function S(){const k=_;k.next&&k.next(h())}return S(),{unsubscribe:b(S)}},[Lc](){return this}}}return g({type:Rr.INIT}),{dispatch:g,subscribe:u,getState:h,replaceReducer:f,[Lc]:w}}function Rv(t){Object.keys(t).forEach(e=>{const s=t[e];if(typeof s(void 0,{type:Rr.INIT})>"u")throw new Error(tt(12));if(typeof s(void 0,{type:Rr.PROBE_UNKNOWN_ACTION()})>"u")throw new Error(tt(13))})}function Mv(t){const e=Object.keys(t),s={};for(let n=0;n<e.length;n++){const o=e[n];typeof t[o]=="function"&&(s[o]=t[o])}const i=Object.keys(s);let r;try{Rv(s)}catch(n){r=n}return function(o={},a){if(r)throw r;let l=!1;const d={};for(let h=0;h<i.length;h++){const u=i[h],g=s[u],f=o[u],w=g(f,a);if(typeof w>"u")throw a&&a.type,new Error(tt(14));d[u]=w,l=l||w!==f}return l=l||i.length!==Object.keys(o).length,l?d:o}}function Mr(...t){return t.length===0?e=>e:t.length===1?t[0]:t.reduce((e,s)=>(...i)=>e(s(...i)))}function Ov(...t){return e=>(s,i)=>{const r=e(s,i);let n=()=>{throw new Error(tt(15))};const o={getState:r.getState,dispatch:(l,...d)=>n(l,...d)},a=t.map(l=>l(o));return n=Mr(...a)(r.dispatch),{...r,dispatch:n}}}function sl(t){return el(t)&&"type"in t&&typeof t.type=="string"}var eh=Symbol.for("immer-nothing"),Ac=Symbol.for("immer-draftable"),ot=Symbol.for("immer-state");function Mt(t,...e){throw new Error(`[Immer] minified error nr: ${t}. Full error at: https://bit.ly/3cXEKWf`)}var mt=Object,$s=mt.getPrototypeOf,Or="constructor",gn="prototype",qo="configurable",Ir="enumerable",vr="writable",di="value",kt=t=>!!t&&!!t[ot];function zt(t){return t?sh(t)||yn(t)||!!t[Ac]||!!t[Or]?.[Ac]||bn(t)||_n(t):!1}var Iv=mt[gn][Or].toString(),Ec=new WeakMap;function sh(t){if(!t||!il(t))return!1;const e=$s(t);if(e===null||e===mt[gn])return!0;const s=mt.hasOwnProperty.call(e,Or)&&e[Or];if(s===Object)return!0;if(!cs(s))return!1;let i=Ec.get(s);return i===void 0&&(i=Function.toString.call(s),Ec.set(s,i)),i===Iv}function wn(t,e,s=!0){Ii(t)===0?(s?Reflect.ownKeys(t):mt.keys(t)).forEach(r=>{e(r,t[r],t)}):t.forEach((i,r)=>e(r,i,t))}function Ii(t){const e=t[ot];return e?e.type_:yn(t)?1:bn(t)?2:_n(t)?3:0}var Tc=(t,e,s=Ii(t))=>s===2?t.has(e):mt[gn].hasOwnProperty.call(t,e),Yo=(t,e,s=Ii(t))=>s===2?t.get(e):t[e],zr=(t,e,s,i=Ii(t))=>{i===2?t.set(e,s):i===3?t.add(s):t[e]=s};function zv(t,e){return t===e?t!==0||1/t===1/e:t!==t&&e!==e}var yn=Array.isArray,bn=t=>t instanceof Map,_n=t=>t instanceof Set,il=t=>typeof t=="object",cs=t=>typeof t=="function",co=t=>typeof t=="boolean";function Fv(t){const e=+t;return Number.isInteger(e)&&String(e)===t}var te=t=>t.copy_||t.base_,rl=t=>t.modified_?t.copy_:t.base_;function Ko(t,e){if(bn(t))return new Map(t);if(_n(t))return new Set(t);if(yn(t))return Array[gn].slice.call(t);const s=sh(t);if(e===!0||e==="class_only"&&!s){const i=mt.getOwnPropertyDescriptors(t);delete i[ot];let r=Reflect.ownKeys(i);for(let n=0;n<r.length;n++){const o=r[n],a=i[o];a[vr]===!1&&(a[vr]=!0,a[qo]=!0),(a.get||a.set)&&(i[o]={[qo]:!0,[vr]:!0,[Ir]:a[Ir],[di]:t[o]})}return mt.create($s(t),i)}else{const i=$s(t);if(i!==null&&s)return{...t};const r=mt.create(i);return mt.assign(r,t)}}function nl(t,e=!1){return xn(t)||kt(t)||!zt(t)||(Ii(t)>1&&mt.defineProperties(t,{set:Qi,add:Qi,clear:Qi,delete:Qi}),mt.freeze(t),e&&wn(t,(s,i)=>{nl(i,!0)},!1)),t}function Dv(){Mt(2)}var Qi={[di]:Dv};function xn(t){return t===null||!il(t)?!0:mt.isFrozen(t)}var Fr="MapSet",Wo="Patches",Pc="ArrayMethods",ih={};function Je(t){const e=ih[t];return e||Mt(0,t),e}var Rc=t=>!!ih[t],ui,rh=()=>ui,Bv=(t,e)=>({drafts_:[],parent_:t,immer_:e,canAutoFreeze_:!0,unfinalizedDrafts_:0,handledSet_:new Set,processedForPatches_:new Set,mapSetPlugin_:Rc(Fr)?Je(Fr):void 0,arrayMethodsPlugin_:Rc(Pc)?Je(Pc):void 0});function Mc(t,e){e&&(t.patchPlugin_=Je(Wo),t.patches_=[],t.inversePatches_=[],t.patchListener_=e)}function Xo(t){Go(t),t.drafts_.forEach(Nv),t.drafts_=null}function Go(t){t===ui&&(ui=t.parent_)}var Oc=t=>ui=Bv(ui,t);function Nv(t){const e=t[ot];e.type_===0||e.type_===1?e.revoke_():e.revoked_=!0}function Ic(t,e){e.unfinalizedDrafts_=e.drafts_.length;const s=e.drafts_[0];if(t!==void 0&&t!==s){s[ot].modified_&&(Xo(e),Mt(4)),zt(t)&&(t=zc(e,t));const{patchPlugin_:r}=e;r&&r.generateReplacementPatches_(s[ot].base_,t,e)}else t=zc(e,s);return Vv(e,t,!0),Xo(e),e.patches_&&e.patchListener_(e.patches_,e.inversePatches_),t!==eh?t:void 0}function zc(t,e){if(xn(e))return e;const s=e[ot];if(!s)return Dr(e,t.handledSet_,t);if(!$n(s,t))return e;if(!s.modified_)return s.base_;if(!s.finalized_){const{callbacks_:i}=s;if(i)for(;i.length>0;)i.pop()(t);ah(s,t)}return s.copy_}function Vv(t,e,s=!1){!t.parent_&&t.immer_.autoFreeze_&&t.canAutoFreeze_&&nl(e,s)}function nh(t){t.finalized_=!0,t.scope_.unfinalizedDrafts_--}var $n=(t,e)=>t.scope_===e,jv=[];function oh(t,e,s,i){const r=te(t),n=t.type_;if(i!==void 0&&Yo(r,i,n)===e){zr(r,i,s,n);return}if(!t.draftLocations_){const a=t.draftLocations_=new Map;wn(r,(l,d)=>{if(kt(d)){const h=a.get(d)||[];h.push(l),a.set(d,h)}})}const o=t.draftLocations_.get(e)??jv;for(const a of o)zr(r,a,s,n)}function Uv(t,e,s){t.callbacks_.push(function(r){const n=e;if(!n||!$n(n,r))return;r.mapSetPlugin_?.fixSetContents(n);const o=rl(n);oh(t,n.draft_??n,o,s),ah(n,r)})}function ah(t,e){if(t.modified_&&!t.finalized_&&(t.type_===3||t.type_===1&&t.allIndicesReassigned_||(t.assigned_?.size??0)>0)){const{patchPlugin_:i}=e;if(i){const r=i.getPath(t);r&&i.generatePatches_(t,r,e)}nh(t)}}function Hv(t,e,s){const{scope_:i}=t;if(kt(s)){const r=s[ot];$n(r,i)&&r.callbacks_.push(function(){gr(t);const o=rl(r);oh(t,s,o,e)})}else zt(s)&&t.callbacks_.push(function(){const n=te(t);t.type_===3?n.has(s)&&Dr(s,i.handledSet_,i):Yo(n,e,t.type_)===s&&i.drafts_.length>1&&(t.assigned_.get(e)??!1)===!0&&t.copy_&&Dr(Yo(t.copy_,e,t.type_),i.handledSet_,i)})}function Dr(t,e,s){return!s.immer_.autoFreeze_&&s.unfinalizedDrafts_<1||kt(t)||e.has(t)||!zt(t)||xn(t)||(e.add(t),wn(t,(i,r)=>{if(kt(r)){const n=r[ot];if($n(n,s)){const o=rl(n);zr(t,i,o,t.type_),nh(n)}}else zt(r)&&Dr(r,e,s)})),t}function qv(t,e){const s=yn(t),i={type_:s?1:0,scope_:e?e.scope_:rh(),modified_:!1,finalized_:!1,assigned_:void 0,parent_:e,base_:t,draft_:null,copy_:null,revoke_:null,isManual_:!1,callbacks_:void 0};let r=i,n=Br;s&&(r=[i],n=hi);const{revoke:o,proxy:a}=Proxy.revocable(r,n);return i.draft_=a,i.revoke_=o,[a,i]}var Br={get(t,e){if(e===ot)return t;let s=t.scope_.arrayMethodsPlugin_;const i=t.type_===1&&typeof e=="string";if(i&&s?.isArrayOperationMethod(e))return s.createMethodInterceptor(t,e);const r=te(t);if(!Tc(r,e,t.type_))return Yv(t,r,e);const n=r[e];if(t.finalized_||!zt(n)||i&&t.operationMethod&&s?.isMutatingArrayMethod(t.operationMethod)&&Fv(e))return n;if(n===uo(t.base_,e)){gr(t);const o=t.type_===1?+e:e,a=Zo(t.scope_,n,t,o);return t.copy_[o]=a}return n},has(t,e){return e in te(t)},ownKeys(t){return Reflect.ownKeys(te(t))},set(t,e,s){const i=lh(te(t),e);if(i?.set)return i.set.call(t.draft_,s),!0;if(!t.modified_){const r=uo(te(t),e),n=r?.[ot];if(n&&n.base_===s)return t.copy_[e]=s,t.assigned_.set(e,!1),!0;if(zv(s,r)&&(s!==void 0||Tc(t.base_,e,t.type_)))return!0;gr(t),Jo(t)}return t.copy_[e]===s&&(s!==void 0||e in t.copy_)||Number.isNaN(s)&&Number.isNaN(t.copy_[e])||(t.copy_[e]=s,t.assigned_.set(e,!0),Hv(t,e,s)),!0},deleteProperty(t,e){return gr(t),uo(t.base_,e)!==void 0||e in t.base_?(t.assigned_.set(e,!1),Jo(t)):t.assigned_.delete(e),t.copy_&&delete t.copy_[e],!0},getOwnPropertyDescriptor(t,e){const s=te(t),i=Reflect.getOwnPropertyDescriptor(s,e);return i&&{[vr]:!0,[qo]:t.type_!==1||e!=="length",[Ir]:i[Ir],[di]:s[e]}},defineProperty(){Mt(11)},getPrototypeOf(t){return $s(t.base_)},setPrototypeOf(){Mt(12)}},hi={};for(let t in Br){let e=Br[t];hi[t]=function(){const s=arguments;return s[0]=s[0][0],e.apply(this,s)}}hi.deleteProperty=function(t,e){return hi.set.call(this,t,e,void 0)};hi.set=function(t,e,s){return Br.set.call(this,t[0],e,s,t[0])};function uo(t,e){const s=t[ot];return(s?te(s):t)[e]}function Yv(t,e,s){const i=lh(e,s);return i?di in i?i[di]:i.get?.call(t.draft_):void 0}function lh(t,e){if(!(e in t))return;let s=$s(t);for(;s;){const i=Object.getOwnPropertyDescriptor(s,e);if(i)return i;s=$s(s)}}function Jo(t){t.modified_||(t.modified_=!0,t.parent_&&Jo(t.parent_))}function gr(t){t.copy_||(t.assigned_=new Map,t.copy_=Ko(t.base_,t.scope_.immer_.useStrictShallowCopy_))}var Kv=class{constructor(t){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.useStrictIteration_=!1,this.produce=(e,s,i)=>{if(cs(e)&&!cs(s)){const n=s;s=e;const o=this;return function(l=n,...d){return o.produce(l,h=>s.call(this,h,...d))}}cs(s)||Mt(6),i!==void 0&&!cs(i)&&Mt(7);let r;if(zt(e)){const n=Oc(this),o=Zo(n,e,void 0);let a=!0;try{r=s(o),a=!1}finally{a?Xo(n):Go(n)}return Mc(n,i),Ic(r,n)}else if(!e||!il(e)){if(r=s(e),r===void 0&&(r=e),r===eh&&(r=void 0),this.autoFreeze_&&nl(r,!0),i){const n=[],o=[];Je(Wo).generateReplacementPatches_(e,r,{patches_:n,inversePatches_:o}),i(n,o)}return r}else Mt(1,e)},this.produceWithPatches=(e,s)=>{if(cs(e))return(o,...a)=>this.produceWithPatches(o,l=>e(l,...a));let i,r;return[this.produce(e,s,(o,a)=>{i=o,r=a}),i,r]},co(t?.autoFreeze)&&this.setAutoFreeze(t.autoFreeze),co(t?.useStrictShallowCopy)&&this.setUseStrictShallowCopy(t.useStrictShallowCopy),co(t?.useStrictIteration)&&this.setUseStrictIteration(t.useStrictIteration)}createDraft(t){zt(t)||Mt(8),kt(t)&&(t=ol(t));const e=Oc(this),s=Zo(e,t,void 0);return s[ot].isManual_=!0,Go(e),s}finishDraft(t,e){const s=t&&t[ot];(!s||!s.isManual_)&&Mt(9);const{scope_:i}=s;return Mc(i,e),Ic(void 0,i)}setAutoFreeze(t){this.autoFreeze_=t}setUseStrictShallowCopy(t){this.useStrictShallowCopy_=t}setUseStrictIteration(t){this.useStrictIteration_=t}shouldUseStrictIteration(){return this.useStrictIteration_}applyPatches(t,e){let s;for(s=e.length-1;s>=0;s--){const r=e[s];if(r.path.length===0&&r.op==="replace"){t=r.value;break}}s>-1&&(e=e.slice(s+1));const i=Je(Wo).applyPatches_;return kt(t)?i(t,e):this.produce(t,r=>i(r,e))}};function Zo(t,e,s,i){const[r,n]=bn(e)?Je(Fr).proxyMap_(e,s):_n(e)?Je(Fr).proxySet_(e,s):qv(e,s);return(s?.scope_??rh()).drafts_.push(r),n.callbacks_=s?.callbacks_??[],n.key_=i,s&&i!==void 0?Uv(s,n,i):n.callbacks_.push(function(l){l.mapSetPlugin_?.fixSetContents(n);const{patchPlugin_:d}=l;n.modified_&&d&&d.generatePatches_(n,[],l)}),r}function ol(t){return kt(t)||Mt(10,t),ch(t)}function ch(t){if(!zt(t)||xn(t))return t;const e=t[ot];let s,i=!0;if(e){if(!e.modified_)return e.base_;e.finalized_=!0,s=Ko(t,e.scope_.immer_.useStrictShallowCopy_),i=e.scope_.immer_.shouldUseStrictIteration()}else s=Ko(t,!0);return wn(s,(r,n)=>{zr(s,r,ch(n))},i),e&&(e.finalized_=!1),s}var Wv=new Kv,al=Wv.produce;function Xv(t,e=`expected a function, instead received ${typeof t}`){if(typeof t!="function")throw new TypeError(e)}function Gv(t,e=`expected an object, instead received ${typeof t}`){if(typeof t!="object")throw new TypeError(e)}function Jv(t,e="expected all items to be functions, instead received the following types: "){if(!t.every(s=>typeof s=="function")){const s=t.map(i=>typeof i=="function"?`function ${i.name||"unnamed"}()`:typeof i).join(", ");throw new TypeError(`${e}[${s}]`)}}var Fc=t=>Array.isArray(t)?t:[t];function Zv(t){const e=Array.isArray(t[0])?t[0]:t;return Jv(e,"createSelector expects all input-selectors to be functions, but received the following types: "),e}function Qv(t,e){const s=[],{length:i}=t;for(let r=0;r<i;r++)s.push(t[r].apply(null,e));return s}var tg=class{constructor(t){this.value=t}deref(){return this.value}},eg=typeof WeakRef<"u"?WeakRef:tg,sg=0,Dc=1;function tr(){return{s:sg,v:void 0,o:null,p:null}}function ll(t,e={}){let s=tr();const{resultEqualityCheck:i}=e;let r,n=0;function o(){let a=s;const{length:l}=arguments;for(let u=0,g=l;u<g;u++){const f=arguments[u];if(typeof f=="function"||typeof f=="object"&&f!==null){let w=a.o;w===null&&(a.o=w=new WeakMap);const y=w.get(f);y===void 0?(a=tr(),w.set(f,a)):a=y}else{let w=a.p;w===null&&(a.p=w=new Map);const y=w.get(f);y===void 0?(a=tr(),w.set(f,a)):a=y}}const d=a;let h;if(a.s===Dc)h=a.v;else if(h=t.apply(null,arguments),n++,i){const u=r?.deref?.()??r;u!=null&&i(u,h)&&(h=u,n!==0&&n--),r=typeof h=="object"&&h!==null||typeof h=="function"?new eg(h):h}return d.s=Dc,d.v=h,h}return o.clearCache=()=>{s=tr(),o.resetResultsCount()},o.resultsCount=()=>n,o.resetResultsCount=()=>{n=0},o}function dh(t,...e){const s=typeof t=="function"?{memoize:t,memoizeOptions:e}:t,i=(...r)=>{let n=0,o=0,a,l={},d=r.pop();typeof d=="object"&&(l=d,d=r.pop()),Xv(d,`createSelector expects an output function after the inputs, but received: [${typeof d}]`);const h={...s,...l},{memoize:u,memoizeOptions:g=[],argsMemoize:f=ll,argsMemoizeOptions:w=[]}=h,y=Fc(g),b=Fc(w),_=Zv(r),S=u(function(){return n++,d.apply(null,arguments)},...y),C=f(function(){o++;const L=Qv(_,arguments);return a=S.apply(null,L),a},...b);return Object.assign(C,{resultFunc:d,memoizedResultFunc:S,dependencies:_,dependencyRecomputations:()=>o,resetDependencyRecomputations:()=>{o=0},lastResult:()=>a,recomputations:()=>n,resetRecomputations:()=>{n=0},memoize:u,argsMemoize:f})};return Object.assign(i,{withTypes:()=>i}),i}var N=dh(ll),ig=Object.assign((t,e=N)=>{Gv(t,`createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof t}`);const s=Object.keys(t),i=s.map(n=>t[n]);return e(i,(...n)=>n.reduce((o,a,l)=>(o[s[l]]=a,o),{}))},{withTypes:()=>ig});function uh(t){return({dispatch:s,getState:i})=>r=>n=>typeof n=="function"?n(s,i,t):r(n)}var rg=uh(),ng=uh,og=(...t)=>{const e=dh(...t),s=Object.assign((...i)=>{const r=e(...i),n=(o,...a)=>r(kt(o)?ol(o):o,...a);return Object.assign(n,r),n},{withTypes:()=>s});return s},ag=og(ll),lg=typeof window<"u"&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){if(arguments.length!==0)return typeof arguments[0]=="object"?Mr:Mr.apply(null,arguments)},cg=t=>t&&typeof t.match=="function";function qt(t,e){function s(...i){if(e){let r=e(...i);if(!r)throw new Error(vt(0));return{type:t,payload:r.payload,..."meta"in r&&{meta:r.meta},..."error"in r&&{error:r.error}}}return{type:t,payload:i[0]}}return s.toString=()=>`${t}`,s.type=t,s.match=i=>sl(i)&&i.type===t,s}function dg(t){return sl(t)&&Object.keys(t).every(ug)}function ug(t){return["type","payload","error","meta"].indexOf(t)>-1}var hh=class ti extends Array{constructor(...e){super(...e),Object.setPrototypeOf(this,ti.prototype)}static get[Symbol.species](){return ti}concat(...e){return super.concat.apply(this,e)}prepend(...e){return e.length===1&&Array.isArray(e[0])?new ti(...e[0].concat(this)):new ti(...e.concat(this))}};function Bc(t){return zt(t)?al(t,()=>{}):t}function er(t,e,s){return t.has(e)?t.get(e):t.set(e,s(e)).get(e)}function hg(t){return typeof t=="boolean"}var pg=()=>function(e){const{thunk:s=!0,immutableCheck:i=!0,serializableCheck:r=!0,actionCreatorCheck:n=!0}=e??{};let o=new hh;return s&&(hg(s)?o.push(rg):o.push(ng(s.extraArgument))),o},fg="RTK_autoBatch",Nc=t=>e=>{setTimeout(e,t)},mg=(t={type:"raf"})=>e=>(...s)=>{const i=e(...s);let r=!0,n=!1,o=!1;const a=new Set,l=t.type==="tick"?queueMicrotask:t.type==="raf"?typeof window<"u"&&window.requestAnimationFrame?window.requestAnimationFrame:Nc(10):t.type==="callback"?t.queueNotification:Nc(t.timeout),d=()=>{o=!1,n&&(n=!1,a.forEach(h=>h()))};return Object.assign({},i,{subscribe(h){const u=()=>r&&h(),g=i.subscribe(u);return a.add(h),()=>{g(),a.delete(h)}},dispatch(h){try{return r=!h?.meta?.[fg],n=!r,n&&(o||(o=!0,l(d))),i.dispatch(h)}finally{r=!0}}})},vg=t=>function(s){const{autoBatch:i=!0}=s??{};let r=new hh(t);return i&&r.push(mg(typeof i=="object"?i:void 0)),r};function gg(t){const e=pg(),{reducer:s=void 0,middleware:i,devTools:r=!0,preloadedState:n=void 0,enhancers:o=void 0}=t||{};let a;if(typeof s=="function")a=s;else if(el(s))a=Mv(s);else throw new Error(vt(1));let l;typeof i=="function"?l=i(e):l=e();let d=Mr;r&&(d=lg({trace:!1,...typeof r=="object"&&r}));const h=Ov(...l),u=vg(h);let g=typeof o=="function"?o(u):u();const f=d(...g);return th(a,n,f)}function ph(t){const e={},s=[];let i;const r={addCase(n,o){const a=typeof n=="string"?n:n.type;if(!a)throw new Error(vt(28));if(a in e)throw new Error(vt(29));return e[a]=o,r},addAsyncThunk(n,o){return o.pending&&(e[n.pending.type]=o.pending),o.rejected&&(e[n.rejected.type]=o.rejected),o.fulfilled&&(e[n.fulfilled.type]=o.fulfilled),o.settled&&s.push({matcher:n.settled,reducer:o.settled}),r},addMatcher(n,o){return s.push({matcher:n,reducer:o}),r},addDefaultCase(n){return i=n,r}};return t(r),[e,s,i]}function wg(t){return typeof t=="function"}function yg(t,e){let[s,i,r]=ph(e),n;if(wg(t))n=()=>Bc(t());else{const a=Bc(t);n=()=>a}function o(a=n(),l){let d=[s[l.type],...i.filter(({matcher:h})=>h(l)).map(({reducer:h})=>h)];return d.filter(h=>!!h).length===0&&(d=[r]),d.reduce((h,u)=>{if(u)if(kt(h)){const f=u(h,l);return f===void 0?h:f}else{if(zt(h))return al(h,g=>u(g,l));{const g=u(h,l);if(g===void 0){if(h===null)return h;throw Error("A case reducer on a non-draftable value must not return undefined")}return g}}return h},a)}return o.getInitialState=n,o}var bg=(t,e)=>cg(t)?t.match(e):t(e);function $t(...t){return e=>t.some(s=>bg(s,e))}var _g="ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW",Fs=(t=21)=>{let e="",s=t;for(;s--;)e+=_g[Math.random()*64|0];return e},xg=["name","message","stack","code"],ho=class{constructor(t,e){this.payload=t,this.meta=e}_type},Vc=class{constructor(t,e){this.payload=t,this.meta=e}_type},$g=t=>{if(typeof t=="object"&&t!==null){const e={};for(const s of xg)typeof t[s]=="string"&&(e[s]=t[s]);return e}return{message:String(t)}},jc="External signal was aborted",U=(()=>{function t(e,s,i){const r=qt(e+"/fulfilled",(l,d,h,u)=>({payload:l,meta:{...u||{},arg:h,requestId:d,requestStatus:"fulfilled"}})),n=qt(e+"/pending",(l,d,h)=>({payload:void 0,meta:{...h||{},arg:d,requestId:l,requestStatus:"pending"}})),o=qt(e+"/rejected",(l,d,h,u,g)=>({payload:u,error:(i&&i.serializeError||$g)(l||"Rejected"),meta:{...g||{},arg:h,requestId:d,rejectedWithValue:!!u,requestStatus:"rejected",aborted:l?.name==="AbortError",condition:l?.name==="ConditionError"}}));function a(l,{signal:d}={}){return(h,u,g)=>{const f=i?.idGenerator?i.idGenerator(l):Fs(),w=new AbortController;let y,b;function _(C){b=C,w.abort()}d&&(d.aborted?_(jc):d.addEventListener("abort",()=>_(jc),{once:!0}));const S=(async function(){let C;try{let L=i?.condition?.(l,{getState:u,extra:g});if(kg(L)&&(L=await L),L===!1||w.signal.aborted)throw{name:"ConditionError",message:"Aborted due to condition callback returning false."};const R=new Promise((P,O)=>{y=()=>{O({name:"AbortError",message:b||"Aborted"})},w.signal.addEventListener("abort",y,{once:!0})});h(n(f,l,i?.getPendingMeta?.({requestId:f,arg:l},{getState:u,extra:g}))),C=await Promise.race([R,Promise.resolve(s(l,{dispatch:h,getState:u,extra:g,requestId:f,signal:w.signal,abort:_,rejectWithValue:(P,O)=>new ho(P,O),fulfillWithValue:(P,O)=>new Vc(P,O)})).then(P=>{if(P instanceof ho)throw P;return P instanceof Vc?r(P.payload,f,l,P.meta):r(P,f,l)})])}catch(L){C=L instanceof ho?o(null,f,l,L.payload,L.meta):o(L,f,l)}finally{y&&w.signal.removeEventListener("abort",y)}return i&&!i.dispatchConditionRejection&&o.match(C)&&C.meta.condition||h(C),C})();return Object.assign(S,{abort:_,requestId:f,arg:l,unwrap(){return S.then(Cg)}})}}return Object.assign(a,{pending:n,rejected:o,fulfilled:r,settled:$t(o,r),typePrefix:e})}return t.withTypes=()=>t,t})();function Cg(t){if(t.meta&&t.meta.rejectedWithValue)throw t.payload;if(t.error)throw t.error;return t.payload}function kg(t){return t!==null&&typeof t=="object"&&typeof t.then=="function"}var Sg=Symbol.for("rtk-slice-createasyncthunk");function Lg(t,e){return`${t}/${e}`}function Ag({creators:t}={}){const e=t?.asyncThunk?.[Sg];return function(i){const{name:r,reducerPath:n=r}=i;if(!r)throw new Error(vt(11));const o=(typeof i.reducers=="function"?i.reducers(Tg()):i.reducers)||{},a=Object.keys(o),l={sliceCaseReducersByName:{},sliceCaseReducersByType:{},actionCreators:{},sliceMatchers:[]},d={addCase(C,k){const L=typeof C=="string"?C:C.type;if(!L)throw new Error(vt(12));if(L in l.sliceCaseReducersByType)throw new Error(vt(13));return l.sliceCaseReducersByType[L]=k,d},addMatcher(C,k){return l.sliceMatchers.push({matcher:C,reducer:k}),d},exposeAction(C,k){return l.actionCreators[C]=k,d},exposeCaseReducer(C,k){return l.sliceCaseReducersByName[C]=k,d}};a.forEach(C=>{const k=o[C],L={reducerName:C,type:Lg(r,C),createNotation:typeof i.reducers=="function"};Rg(k)?Og(L,k,d,e):Pg(L,k,d)});function h(){const[C={},k=[],L=void 0]=typeof i.extraReducers=="function"?ph(i.extraReducers):[i.extraReducers],R={...C,...l.sliceCaseReducersByType};return yg(i.initialState,P=>{for(let O in R)P.addCase(O,R[O]);for(let O of l.sliceMatchers)P.addMatcher(O.matcher,O.reducer);for(let O of k)P.addMatcher(O.matcher,O.reducer);L&&P.addDefaultCase(L)})}const u=C=>C,g=new Map,f=new WeakMap;let w;function y(C,k){return w||(w=h()),w(C,k)}function b(){return w||(w=h()),w.getInitialState()}function _(C,k=!1){function L(P){let O=P[C];return typeof O>"u"&&k&&(O=er(f,L,b)),O}function R(P=u){const O=er(g,k,()=>new WeakMap);return er(O,P,()=>{const it={};for(const[X,pt]of Object.entries(i.selectors??{}))it[X]=Eg(pt,P,()=>er(f,P,b),k);return it})}return{reducerPath:C,getSelectors:R,get selectors(){return R(L)},selectSlice:L}}const S={name:r,reducer:y,actions:l.actionCreators,caseReducers:l.sliceCaseReducersByName,getInitialState:b,..._(n),injectInto(C,{reducerPath:k,...L}={}){const R=k??n;return C.inject({reducerPath:R,reducer:y},L),{...S,..._(R,!0)}}};return S}}function Eg(t,e,s,i){function r(n,...o){let a=e(n);return typeof a>"u"&&i&&(a=s()),t(a,...o)}return r.unwrapped=t,r}var bt=Ag();function Tg(){function t(e,s){return{_reducerDefinitionType:"asyncThunk",payloadCreator:e,...s}}return t.withTypes=()=>t,{reducer(e){return Object.assign({[e.name](...s){return e(...s)}}[e.name],{_reducerDefinitionType:"reducer"})},preparedReducer(e,s){return{_reducerDefinitionType:"reducerWithPrepare",prepare:e,reducer:s}},asyncThunk:t}}function Pg({type:t,reducerName:e,createNotation:s},i,r){let n,o;if("reducer"in i){if(s&&!Mg(i))throw new Error(vt(17));n=i.reducer,o=i.prepare}else n=i;r.addCase(t,n).exposeCaseReducer(e,n).exposeAction(e,o?qt(t,o):qt(t))}function Rg(t){return t._reducerDefinitionType==="asyncThunk"}function Mg(t){return t._reducerDefinitionType==="reducerWithPrepare"}function Og({type:t,reducerName:e},s,i,r){if(!r)throw new Error(vt(18));const{payloadCreator:n,fulfilled:o,pending:a,rejected:l,settled:d,options:h}=s,u=r(t,n,h);i.exposeAction(e,u),o&&i.addCase(u.fulfilled,o),a&&i.addCase(u.pending,a),l&&i.addCase(u.rejected,l),d&&i.addMatcher(u.settled,d),i.exposeCaseReducer(e,{fulfilled:o||sr,pending:a||sr,rejected:l||sr,settled:d||sr})}function sr(){}function Ig(){return{ids:[],entities:{}}}function zg(t){function e(s={},i){const r=Object.assign(Ig(),s);return i?t.setAll(r,i):r}return{getInitialState:e}}function Fg(){function t(e,s={}){const{createSelector:i=ag}=s,r=u=>u.ids,n=u=>u.entities,o=i(r,n,(u,g)=>u.map(f=>g[f])),a=(u,g)=>g,l=(u,g)=>u[g],d=i(r,u=>u.length);if(!e)return{selectIds:r,selectEntities:n,selectAll:o,selectTotal:d,selectById:i(n,a,l)};const h=i(e,n);return{selectIds:i(e,r),selectEntities:h,selectAll:i(e,o),selectTotal:i(e,d),selectById:i(h,a,l)}}return{getSelectors:t}}var Dg=kt;function Bg(t){const e=G((s,i)=>t(i));return function(i){return e(i,void 0)}}function G(t){return function(s,i){function r(o){return dg(o)}const n=o=>{r(i)?t(i.payload,o):t(i,o)};return Dg(s)?(n(s),s):al(s,n)}}function us(t,e){return e(t)}function me(t){return Array.isArray(t)||(t=Object.values(t)),t}function wr(t){return kt(t)?ol(t):t}function fh(t,e,s){t=me(t);const i=wr(s.ids),r=new Set(i),n=[],o=new Set([]),a=[];for(const l of t){const d=us(l,e);r.has(d)||o.has(d)?a.push({id:d,changes:l}):(o.add(d),n.push(l))}return[n,a,i]}function mh(t){function e(w,y){const b=us(w,t);b in y.entities||(y.ids.push(b),y.entities[b]=w)}function s(w,y){w=me(w);for(const b of w)e(b,y)}function i(w,y){const b=us(w,t);b in y.entities||y.ids.push(b),y.entities[b]=w}function r(w,y){w=me(w);for(const b of w)i(b,y)}function n(w,y){w=me(w),y.ids=[],y.entities={},s(w,y)}function o(w,y){return a([w],y)}function a(w,y){let b=!1;w.forEach(_=>{_ in y.entities&&(delete y.entities[_],b=!0)}),b&&(y.ids=y.ids.filter(_=>_ in y.entities))}function l(w){Object.assign(w,{ids:[],entities:{}})}function d(w,y,b){const _=b.entities[y.id];if(_===void 0)return!1;const S=Object.assign({},_,y.changes),C=us(S,t),k=C!==y.id;return k&&(w[y.id]=C,delete b.entities[y.id]),b.entities[C]=S,k}function h(w,y){return u([w],y)}function u(w,y){const b={},_={};w.forEach(C=>{C.id in y.entities&&(_[C.id]={id:C.id,changes:{..._[C.id]?.changes,...C.changes}})}),w=Object.values(_),w.length>0&&w.filter(k=>d(b,k,y)).length>0&&(y.ids=Object.values(y.entities).map(k=>us(k,t)))}function g(w,y){return f([w],y)}function f(w,y){const[b,_]=fh(w,t,y);s(b,y),u(_,y)}return{removeAll:Bg(l),addOne:G(e),addMany:G(s),setOne:G(i),setMany:G(r),setAll:G(n),updateOne:G(h),updateMany:G(u),upsertOne:G(g),upsertMany:G(f),removeOne:G(o),removeMany:G(a)}}function Ng(t,e,s){let i=0,r=t.length;for(;i<r;){let n=i+r>>>1;const o=t[n];s(e,o)>=0?i=n+1:r=n}return i}function Vg(t,e,s){const i=Ng(t,e,s);return t.splice(i,0,e),t}function jg(t,e){const{removeOne:s,removeMany:i,removeAll:r}=mh(t);function n(b,_){return o([b],_)}function o(b,_,S){b=me(b);const C=new Set(S??wr(_.ids)),k=new Set,L=b.filter(R=>{const P=us(R,t),O=!k.has(P);return O&&k.add(P),!C.has(P)&&O});L.length!==0&&y(_,L)}function a(b,_){return l([b],_)}function l(b,_){let S={};if(b=me(b),b.length!==0){for(const C of b){const k=t(C);S[k]=C,delete _.entities[k]}b=me(S),y(_,b)}}function d(b,_){b=me(b),_.entities={},_.ids=[],o(b,_,[])}function h(b,_){return u([b],_)}function u(b,_){let S=!1,C=!1;for(let k of b){const L=_.entities[k.id];if(!L)continue;S=!0,Object.assign(L,k.changes);const R=t(L);if(k.id!==R){C=!0,delete _.entities[k.id];const P=_.ids.indexOf(k.id);_.ids[P]=R,_.entities[R]=L}}S&&y(_,[],S,C)}function g(b,_){return f([b],_)}function f(b,_){const[S,C,k]=fh(b,t,_);S.length&&o(S,_,k),C.length&&u(C,_)}function w(b,_){if(b.length!==_.length)return!1;for(let S=0;S<b.length;S++)if(b[S]!==_[S])return!1;return!0}const y=(b,_,S,C)=>{const k=wr(b.entities),L=wr(b.ids),R=b.entities;let P=L;C&&(P=new Set(L));let O=[];for(const pt of P){const de=k[pt];de&&O.push(de)}const it=O.length===0;for(const pt of _)R[t(pt)]=pt,it||Vg(O,pt,e);it?O=_.slice().sort(e):S&&O.sort(e);const X=O.map(t);w(L,X)||(b.ids=X)};return{removeOne:s,removeMany:i,removeAll:r,addOne:G(n),updateOne:G(h),upsertOne:G(g),setOne:G(a),setMany:G(l),setAll:G(d),addMany:G(o),updateMany:G(u),upsertMany:G(f)}}function Ug(t={}){const{selectId:e,sortComparer:s}={sortComparer:!1,selectId:o=>o.id,...t},i=s?jg(e,s):mh(e),r=zg(i),n=Fg();return{selectId:e,sortComparer:s,...r,...n,...i}}var Hg="task",vh="listener",gh="completed",cl="cancelled",qg=`task-${cl}`,Yg=`task-${gh}`,Qo=`${vh}-${cl}`,Kg=`${vh}-${gh}`,Cn=class{constructor(t){this.code=t,this.message=`${Hg} ${cl} (reason: ${t})`}name="TaskAbortError";message},dl=(t,e)=>{if(typeof t!="function")throw new TypeError(vt(32))},Nr=()=>{},wh=(t,e=Nr)=>(t.catch(e),t),yh=(t,e)=>(t.addEventListener("abort",e,{once:!0}),()=>t.removeEventListener("abort",e)),Ue=t=>{if(t.aborted)throw new Cn(t.reason)};function bh(t,e){let s=Nr;return new Promise((i,r)=>{const n=()=>r(new Cn(t.reason));if(t.aborted){n();return}s=yh(t,n),e.finally(()=>s()).then(i,r)}).finally(()=>{s=Nr})}var Wg=async(t,e)=>{try{return await Promise.resolve(),{status:"ok",value:await t()}}catch(s){return{status:s instanceof Cn?"cancelled":"rejected",error:s}}finally{e?.()}},Vr=t=>e=>wh(bh(t,e).then(s=>(Ue(t),s))),_h=t=>{const e=Vr(t);return s=>e(new Promise(i=>setTimeout(i,s)))},{assign:ms}=Object,Uc={},kn="listenerMiddleware",Xg=(t,e)=>{const s=i=>yh(t,()=>i.abort(t.reason));return(i,r)=>{dl(i);const n=new AbortController;s(n);const o=Wg(async()=>{Ue(t),Ue(n.signal);const a=await i({pause:Vr(n.signal),delay:_h(n.signal),signal:n.signal});return Ue(n.signal),a},()=>n.abort(Yg));return r?.autoJoin&&e.push(o.catch(Nr)),{result:Vr(t)(o),cancel(){n.abort(qg)}}}},Gg=(t,e)=>{const s=async(i,r)=>{Ue(e);let n=()=>{};const a=[new Promise((l,d)=>{let h=t({predicate:i,effect:(u,g)=>{g.unsubscribe(),l([u,g.getState(),g.getOriginalState()])}});n=()=>{h(),d()}})];r!=null&&a.push(new Promise(l=>setTimeout(l,r,null)));try{const l=await bh(e,Promise.race(a));return Ue(e),l}finally{n()}};return(i,r)=>wh(s(i,r))},xh=t=>{let{type:e,actionCreator:s,matcher:i,predicate:r,effect:n}=t;if(e)r=qt(e).match;else if(s)e=s.type,r=s.match;else if(i)r=i;else if(!r)throw new Error(vt(21));return dl(n),{predicate:r,type:e,effect:n}},$h=ms(t=>{const{type:e,predicate:s,effect:i}=xh(t);return{id:Fs(),effect:i,type:e,predicate:s,pending:new Set,unsubscribe:()=>{throw new Error(vt(22))}}},{withTypes:()=>$h}),Hc=(t,e)=>{const{type:s,effect:i,predicate:r}=xh(e);return Array.from(t.values()).find(n=>(typeof s=="string"?n.type===s:n.predicate===r)&&n.effect===i)},ta=t=>{t.pending.forEach(e=>{e.abort(Qo)})},Jg=(t,e)=>()=>{for(const s of e.keys())ta(s);t.clear()},qc=(t,e,s)=>{try{t(e,s)}catch(i){setTimeout(()=>{throw i},0)}},Ch=ms(qt(`${kn}/add`),{withTypes:()=>Ch}),Zg=qt(`${kn}/removeAll`),kh=ms(qt(`${kn}/remove`),{withTypes:()=>kh}),Qg=(...t)=>{console.error(`${kn}/error`,...t)},t1=(t={})=>{const e=new Map,s=new Map,i=f=>{const w=s.get(f)??0;s.set(f,w+1)},r=f=>{const w=s.get(f)??1;w===1?s.delete(f):s.set(f,w-1)},{extra:n,onError:o=Qg}=t;dl(o);const a=f=>(f.unsubscribe=()=>e.delete(f.id),e.set(f.id,f),w=>{f.unsubscribe(),w?.cancelActive&&ta(f)}),l=f=>{const w=Hc(e,f)??$h(f);return a(w)};ms(l,{withTypes:()=>l});const d=f=>{const w=Hc(e,f);return w&&(w.unsubscribe(),f.cancelActive&&ta(w)),!!w};ms(d,{withTypes:()=>d});const h=async(f,w,y,b)=>{const _=new AbortController,S=Gg(l,_.signal),C=[];try{f.pending.add(_),i(f),await Promise.resolve(f.effect(w,ms({},y,{getOriginalState:b,condition:(k,L)=>S(k,L).then(Boolean),take:S,delay:_h(_.signal),pause:Vr(_.signal),extra:n,signal:_.signal,fork:Xg(_.signal,C),unsubscribe:f.unsubscribe,subscribe:()=>{e.set(f.id,f)},cancelActiveListeners:()=>{f.pending.forEach((k,L,R)=>{k!==_&&(k.abort(Qo),R.delete(k))})},cancel:()=>{_.abort(Qo),f.pending.delete(_)},throwIfCancelled:()=>{Ue(_.signal)}})))}catch(k){k instanceof Cn||qc(o,k,{raisedBy:"effect"})}finally{await Promise.all(C),_.abort(Kg),r(f),f.pending.delete(_)}},u=Jg(e,s);return{middleware:f=>w=>y=>{if(!sl(y))return w(y);if(Ch.match(y))return l(y.payload);if(Zg.match(y)){u();return}if(kh.match(y))return d(y.payload);let b=f.getState();const _=()=>{if(b===Uc)throw new Error(vt(23));return b};let S;try{if(S=w(y),e.size>0){const C=f.getState(),k=Array.from(e.values());for(const L of k){let R=!1;try{R=L.predicate(y,C,b)}catch(P){R=!1,qc(o,P,{raisedBy:"predicate"})}R&&h(L,y,f,_)}}}finally{b=Uc}return S},startListening:l,stopListening:d,clearListeners:u}};function vt(t){return`Minified Redux Toolkit error #${t}; visit https://redux-toolkit.js.org/Errors?code=${t} for the full message or use the non-minified dev environment for full errors. `}class V extends Error{constructor(e,s,i){super(s,i),this.name="ProviderError",this.code=e}}function ve(t,e){return t instanceof V&&(e===void 0||t.code===e)}function Yc(t,e,s){console[t](`[musicon] ${e}`,...s?[s]:[])}const J={warn(t,e){Yc("warn",t,e)},error(t,e){Yc("error",t,e)}};async function Sh(t,e,s){const i=s-e;if(i<=0)return await t.body?.cancel(),new Uint8Array;if(t.status===206){const l=new Uint8Array(await t.arrayBuffer());return l.length>i?l.subarray(0,i):l}const r=t.body?.getReader();if(!r)return new Uint8Array(await t.arrayBuffer()).slice(e,s);const n=new Uint8Array(i);let o=e,a=0;for(;a<i;){const{done:l,value:d}=await r.read();if(l)break;let h=d;if(o>0){const g=Math.min(o,h.length);o-=g,h=h.subarray(g)}const u=Math.min(h.length,i-a);n.set(h.subarray(0,u),a),a+=u}return await r.cancel(),a===i?n:n.subarray(0,a)}class ea extends Error{constructor(){super(...arguments),this.name="DataFileConflictError"}}function Lh(t){let e="";for(const s of t)e+=String.fromCharCode(s);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Ah(t){return Lh(crypto.getRandomValues(new Uint8Array(t)))}function e1(){return Ah(48)}async function s1(t){const e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return Lh(new Uint8Array(e))}const i1="https://www.dropbox.com/oauth2/authorize",r1="https://api.dropboxapi.com/oauth2/token",sa="ms.dropbox.pending-authorization";function n1(t){const e=new URLSearchParams({client_id:t.appKey,response_type:"code",code_challenge:t.codeChallenge,code_challenge_method:"S256",token_access_type:"offline",redirect_uri:t.redirectUri,state:t.state});return`${i1}?${e}`}async function o1(t,e){const s={verifier:e1(),state:Ah(16)};return e.setItem(sa,JSON.stringify(s)),n1({...t,codeChallenge:await s1(s.verifier),state:s.state})}async function a1(t,e,s,i,r){const n=c1(s),o=t.searchParams,a=o.get("error");if(a==="access_denied")throw new V("access-denied","The user declined access on the Dropbox consent page.");if(a)throw new V("token-exchange-failed",`Dropbox redirected back with error "${a}".`);if(!n||o.get("state")!==n.state)throw new V("state-mismatch","The callback state does not match an authorization started in this tab.");const l=o.get("code");if(!l)throw new V("missing-code","The Dropbox callback carried no authorization code.");const d=await Eh(i,{code:l,grant_type:"authorization_code",code_verifier:n.verifier,client_id:e.appKey,redirect_uri:e.redirectUri});if(!d.ok)throw new V("token-exchange-failed",`The Dropbox code exchange failed with HTTP ${d.status}.`);const h=Th(await d.json());if(!h.refreshToken)throw new V("token-exchange-failed","Dropbox returned no refresh token; token_access_type=offline was not honoured.");return{accessToken:h.accessToken,accessTokenExpiresAt:r()+h.expiresInSeconds*1e3,refreshToken:h.refreshToken}}async function l1(t,e,s,i){const r=await Eh(s,{grant_type:"refresh_token",refresh_token:t.refreshToken,client_id:e});if(!r.ok){const o=await r.json().catch(()=>{});throw(typeof o=="object"&&o!==null?o.error:void 0)==="invalid_grant"?new V("auth-revoked","Dropbox rejected the refresh token (revoked or expired)."):new V("unexpected",`The Dropbox token refresh failed with HTTP ${r.status}.`)}const n=Th(await r.json());return{accessToken:n.accessToken,accessTokenExpiresAt:i()+n.expiresInSeconds*1e3,refreshToken:n.refreshToken??t.refreshToken}}function c1(t){const e=t.getItem(sa);if(t.removeItem(sa),e!==null)try{const s=JSON.parse(e);if(typeof s=="object"&&s!==null){const{verifier:i,state:r}=s;if(typeof i=="string"&&typeof r=="string")return{verifier:i,state:r}}}catch{}}async function Eh(t,e){try{return await t(r1,{method:"POST",body:new URLSearchParams(e)})}catch(s){throw new V("network","Could not reach the Dropbox token endpoint.",{cause:s})}}function Th(t){if(typeof t=="object"&&t!==null){const{access_token:e,expires_in:s,refresh_token:i}=t;if(typeof e=="string"&&typeof s=="number")return{accessToken:e,expiresInSeconds:s,refreshToken:typeof i=="string"?i:void 0}}throw new V("token-exchange-failed","The Dropbox token response is missing access_token or expires_in.")}const d1="https://api.dropboxapi.com/2/",po="https://content.dropboxapi.com/2/",u1="https://notify.dropboxapi.com/2/",h1=300*1e3,p1=3,f1=1;class Ph extends V{constructor(e,s){super("unexpected",`Dropbox ${e} failed with HTTP 409: ${s}`),this.name="DropboxEndpointError",this.summary=s}}class m1{constructor(e,s){this._appKey=e,this._deps=s}async rpc(e,s){const i=await this._authorized(e,r=>{const n={Authorization:`Bearer ${r}`},o={method:"POST",headers:n};return s!==void 0&&(n["Content-Type"]="application/json",o.body=JSON.stringify(s)),this._send(d1+e,o,e)});return mo(e,await i.text())}async downloadRange(e,s,i){const r=await this._authorized("files/download",n=>this._send(`${po}files/download`,{method:"POST",headers:{Authorization:`Bearer ${n}`,"Dropbox-API-Arg":fo({path:e}),Range:`bytes=${s}-${i-1}`}},"files/download"));return Sh(r,s,i)}async download(e){return(await this._authorized("files/download",i=>this._send(`${po}files/download`,{method:"POST",headers:{Authorization:`Bearer ${i}`,"Dropbox-API-Arg":fo({path:e})}},"files/download"))).text()}async upload(e,s){const i=await this._authorized("files/upload",r=>this._send(`${po}files/upload`,{method:"POST",headers:{Authorization:`Bearer ${r}`,"Content-Type":"application/octet-stream","Dropbox-API-Arg":fo(e)},body:s},"files/upload"));return mo("files/upload",await i.text())}async longpoll(e,s,i){let r;try{r=await this._deps.fetch(`${u1}files/list_folder/longpoll`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({cursor:e,timeout:s}),signal:i})}catch(l){throw i.aborted?i.reason:new V("network","Could not reach Dropbox (files/list_folder/longpoll).",{cause:l})}if(!r.ok){const l=await Kc(r);throw new V("unexpected",`Dropbox files/list_folder/longpoll failed with HTTP ${r.status}: ${l.summary}`)}const n=mo("files/list_folder/longpoll",await r.text()),{changes:o,backoff:a}=typeof n=="object"&&n!==null?n:{};if(typeof o!="boolean")throw new V("unexpected","files/list_folder/longpoll returned no changes flag.");return{changes:o,backoff:typeof a=="number"&&a>0?a:0}}async _authorized(e,s){let i=await this._currentAccessToken(),r=!1,n=0;for(;;){const o=await s(i);if(o.ok)return o;const a=await Kc(o);if(o.status===401&&a.tag==="expired_access_token"&&!r){r=!0,i=(await this._refresh()).accessToken;continue}if(o.status===401&&a.tag==="missing_scope")throw new V("missing-scope",`Dropbox ${e} needs a permission this connection doesn't have (${a.summary}).`);if(o.status===401)throw new V("auth-revoked",`Dropbox rejected the access token on ${e} (${a.summary}).`);if(o.status===429){if(n>=p1)throw new V("rate-limited",`Dropbox kept rate-limiting ${e} after ${n} retries.`);n++,await this._deps.sleep(a.retryAfterSeconds*1e3);continue}throw o.status===409?new Ph(e,a.summary):new V("unexpected",`Dropbox ${e} failed with HTTP ${o.status}: ${a.summary}`)}}async _currentAccessToken(){const e=await this._deps.tokenStore.load();if(!e)throw new V("auth-revoked","There is no stored Dropbox session.");return e.accessTokenExpiresAt-h1>this._deps.now()?e.accessToken:(await this._refresh()).accessToken}_refresh(){return this._refreshing??=this._refreshAndStore().finally(()=>{this._refreshing=void 0}),this._refreshing}async _refreshAndStore(){const e=await this._deps.tokenStore.load();if(!e)throw new V("auth-revoked","There is no stored Dropbox session to refresh.");const s=await l1(e,this._appKey,this._deps.fetch,this._deps.now);return await this._deps.tokenStore.save(s),s}async _send(e,s,i){try{return await this._deps.fetch(e,s)}catch(r){throw new V("network",`Could not reach Dropbox (${i}).`,{cause:r})}}}function fo(t){return JSON.stringify(t).replace(/[\u007f-\uffff]/g,e=>`\\u${e.charCodeAt(0).toString(16).padStart(4,"0")}`)}function mo(t,e){if(e)try{return JSON.parse(e)}catch(s){throw new V("unexpected",`Dropbox ${t} returned a body that isn't JSON.`,{cause:s})}}async function Kc(t){const e=Number(t.headers.get("Retry-After")),s=Number.isFinite(e)&&e>0?e:f1,i=await t.text().catch(()=>"");let r;try{r=JSON.parse(i)}catch{return{summary:i.slice(0,200)||t.statusText,retryAfterSeconds:s}}const n=typeof r=="object"&&r!==null?r:{},o=typeof n.error=="object"&&n.error!==null?n.error:{},a=typeof o[".tag"]=="string"?o[".tag"]:void 0,l=typeof o.retry_after=="number"&&o.retry_after>0?o.retry_after:s;return{tag:a,summary:typeof n.error_summary=="string"?n.error_summary:t.statusText,retryAfterSeconds:l}}const v1={path:"",recursive:!0,limit:2e3,include_non_downloadable_files:!1};function g1(t){return t.toLowerCase().endsWith(".mp3")}function Wc(t){return t.startsWith("/")?t.slice(1):t}function Xc(t){const e=typeof t=="object"&&t!==null?t:void 0;if(!e||!Array.isArray(e.entries)||typeof e.cursor!="string"||typeof e.has_more!="boolean")throw new V("unexpected","files/list_folder returned no entries, cursor or has_more.");const s=[];for(const i of e.entries){if(typeof i!="object"||i===null)continue;const r=i;r[".tag"]==="file"&&(typeof r.name!="string"||!g1(r.name)||typeof r.id!="string"||typeof r.path_display!="string"||typeof r.path_lower!="string"||typeof r.size!="number"||typeof r.rev!="string"||typeof r.server_modified!="string"||s.push({id:r.id,path:Wc(r.path_display),pathKey:Wc(r.path_lower),name:r.name,size:r.size,rev:r.rev,modified:r.server_modified}))}return{files:s,cursor:e.cursor,hasMore:e.has_more}}const ia=(t,e)=>e.some(s=>t instanceof s);let Gc,Jc;function w1(){return Gc||(Gc=[IDBIndex,IDBObjectStore,IDBCursor,IDBDatabase,IDBTransaction])}function y1(){return Jc||(Jc=["advance","continue","continuePrimaryKey"].map(t=>IDBCursor.prototype[t]))}const ra=new WeakMap,vo=new WeakMap,Sn=new WeakMap;function b1(t){const e=new Promise((s,i)=>{const r=()=>{t.removeEventListener("success",n),t.removeEventListener("error",o)},n=()=>{s(ge(t.result)),r()},o=()=>{i(t.error),r()};t.addEventListener("success",n),t.addEventListener("error",o)});return Sn.set(e,t),e}function _1(t){if(ra.has(t))return;const e=new Promise((s,i)=>{const r=()=>{t.removeEventListener("complete",n),t.removeEventListener("error",o),t.removeEventListener("abort",o)},n=()=>{s(),r()},o=()=>{i(t.error||new DOMException("AbortError","AbortError")),r()};t.addEventListener("complete",n),t.addEventListener("error",o),t.addEventListener("abort",o)});ra.set(t,e)}let na={get(t,e,s){if(t instanceof IDBTransaction){if(e==="done")return ra.get(t);if(e==="store")return s.objectStoreNames[1]?void 0:s.objectStore(s.objectStoreNames[0])}return ge(t[e])},set(t,e,s){return t[e]=s,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function Rh(t){na=t(na)}function x1(t){return y1().includes(t)?function(...e){return t.apply(oa(this),e),ge(this.request)}:function(...e){return ge(t.apply(oa(this),e))}}function $1(t){return typeof t=="function"?x1(t):(t instanceof IDBTransaction&&_1(t),ia(t,w1())?new Proxy(t,na):t)}function ge(t){if(t instanceof IDBRequest)return b1(t);if(vo.has(t))return vo.get(t);const e=$1(t);return Object.is(e,t)||(vo.set(t,e),Sn.set(e,t)),e}const oa=t=>Sn.get(t);function Mh(t,e,{blocked:s,upgrade:i,blocking:r,terminated:n}={}){const o=indexedDB.open(t,e),a=ge(o);return i&&o.addEventListener("upgradeneeded",l=>{i(ge(o.result),l.oldVersion,l.newVersion,ge(o.transaction),l)}),s&&o.addEventListener("blocked",l=>s(l.oldVersion,l.newVersion,l)),a.then(l=>{n&&l.addEventListener("close",()=>n()),r&&l.addEventListener("versionchange",d=>r(d.oldVersion,d.newVersion,d))}).catch(()=>{}),a}function C1(t,{blocked:e}={}){const s=indexedDB.deleteDatabase(t);return e&&s.addEventListener("blocked",i=>e(i.oldVersion,i)),ge(s).then(()=>{})}const k1=["get","getKey","getAll","getAllKeys","count"],S1=["put","add","delete","clear"],go={};function Zc(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(go[e])return go[e];const s=e.replace(/FromIndex$/,""),i=e!==s,r=S1.includes(s);if(!(s in(i?IDBIndex:IDBObjectStore).prototype)||!(r||k1.includes(s)))return;const n=async function(o,...a){const l=this.transaction(o,r?"readwrite":"readonly");let d=l.store;return i&&(d=d.index(a.shift())),(await Promise.all([d[s](...a),r&&l.done]))[0]};return go[e]=n}Rh(t=>({...t,get:(e,s,i)=>Zc(e,s)||t.get(e,s,i),has:(e,s)=>!!Zc(e,s)||t.has(e,s)}));const L1=["advance","continue","continuePrimaryKey"],Qc={},aa=new WeakMap,Oh=new WeakMap,A1={get(t,e){if(!L1.includes(e))return t[e];let s=Qc[e];return s||(s=Qc[e]=function(...i){aa.set(this,Oh.get(this)[e](...i))}),s}};async function*E1(...t){let e=this;if(e instanceof IDBCursor||(e=await e.openCursor(...t)),!e)return;e=e;const s=new Proxy(e,A1);for(Oh.set(s,e),Sn.set(s,oa(e));e;)yield s,e=await(aa.get(s)||e.continue()),aa.delete(s)}function td(t,e){return e===Symbol.asyncIterator&&ia(t,[IDBIndex,IDBObjectStore,IDBCursor])||e==="iterate"&&ia(t,[IDBIndex,IDBObjectStore])}Rh(t=>({...t,get(e,s,i){return td(e,s)?E1:t.get(e,s,i)},has(e,s){return td(e,s)||t.has(e,s)}}));const T1="musicon",P1=2;function R1(t,e){return Mh(T1,P1,{terminated:t,upgrade(s,i){i<1&&(e?.(),s.createObjectStore("playlists",{keyPath:"id"}),s.createObjectStore("stations",{keyPath:"id"}),s.createObjectStore("videos",{keyPath:"id"}),s.createObjectStore("plays",{keyPath:"playedAt"}),s.createObjectStore("settings").put(crypto.randomUUID(),"database-id"),s.createObjectStore("sessions")),i<2&&s.createObjectStore("sync")}})}class Ih extends Error{constructor(){super("The site’s data was cleared while the app was open; nothing more is saved until a reload."),this.name="SavedDataClearedError"}}let la,ca;function Ln(){return la??=M1(),la}async function M1(){let t=!1;const e=await R1(()=>{la=void 0},()=>{t=!0}),s=await e.get("settings","database-id");if(ca??={id:s,madeNew:t},s===ca.id)return e;throw e.close(),new Ih}function O1(){return ca?.madeNew===!0}async function An(t,e,s,i,r){const n=new Map(s.map(h=>[r(h),h])),o=new Set(i.map(r)),a=i.filter(h=>n.get(r(h))!==h),l=[...n.keys()].filter(h=>!o.has(h));if(a.length===0&&l.length===0)return;const d=t.transaction(e,"readwrite");await Promise.all([...a.map(h=>d.store.put(h)),...l.map(h=>d.store.delete(h)),d.done])}async function St(t,e){try{await e(await Ln())}catch(s){J.warn(`${t} could not be saved on this device`,{reason:s instanceof Error?s.name:String(s)})}}function I1(t){if(typeof t!="object"||t===null)return!1;const e=t;return typeof e.accessToken=="string"&&typeof e.accessTokenExpiresAt=="number"&&typeof e.refreshToken=="string"}function z1(t){async function e(){try{return await t()}catch(s){if(s instanceof Ih)return;throw s}}return{async load(){const s=await e(),i=await s?.get("sessions","dropbox");if(i!==void 0){if(I1(i))return{accessToken:i.accessToken,accessTokenExpiresAt:i.accessTokenExpiresAt,refreshToken:i.refreshToken};await s?.delete("sessions","dropbox")}},async save(s){const{accessToken:i,accessTokenExpiresAt:r,refreshToken:n}=s;await(await t()).put("sessions",{accessToken:i,accessTokenExpiresAt:r,refreshToken:n},"dropbox")},async clear(){await(await e())?.delete("sessions","dropbox")}}}const F1=14400*1e3,ir="/.musicon",D1=90;function B1(){return{tokens:z1(Ln),pendingStorage:sessionStorage,fetch:(t,e)=>fetch(t,e),now:()=>Date.now(),sleep:t=>new Promise(e=>setTimeout(e,t)),redirect:t=>window.location.assign(t)}}class N1{constructor(e,s=B1()){this.id="dropbox",this.label="Dropbox",this._config=e,this._deps=s,this._tokens=s.tokens,this._client=new m1(e.appKey,{tokenStore:this._tokens,fetch:s.fetch,now:s.now,sleep:s.sleep})}async beginConnect(){this._deps.redirect(await o1(this._config,this._deps.pendingStorage))}async completeConnect(e){const s=await a1(e,this._config,this._deps.pendingStorage,this._deps.fetch,this._deps.now);await this._tokens.save(s);try{return await this._currentAccount()}catch(i){throw await this._tokens.clear(),i}}async restore(){if(await this._tokens.load())try{return await this._currentAccount()}catch(e){if(!ve(e,"auth-revoked"))throw e;await this._tokens.clear();return}}async disconnect(){if(await this._tokens.load())try{await this._client.rpc("auth/token/revoke")}catch(e){J.warn("Dropbox token revoke failed; forgetting the session locally anyway.",{code:ve(e)?e.code:"unknown"})}finally{await this._tokens.clear()}}async listAudioFiles(e){let s=Xc(await this._client.rpc("files/list_folder",v1));for(e(s.files);s.hasMore;)s=Xc(await this._client.rpc("files/list_folder/continue",{cursor:s.cursor})),e(s.files)}async getStreamUrl(e){const s=this._deps.now(),i=await this._client.rpc("files/get_temporary_link",{path:e}),r=typeof i=="object"&&i!==null?i.link:void 0;if(typeof r!="string")throw new V("unexpected","files/get_temporary_link returned no link.");return{url:r,expiresAt:s+F1}}async readRange(e,s,i){if(i<=s)return new Uint8Array;if(this._rangeRoute==="link")return this._readRangeFromLink(e,s,i);try{const n=await this._client.downloadRange(e,s,i);return this._rangeRoute="download",n}catch(n){if(this._rangeRoute==="download"||!ve(n,"network"))throw n;J.warn("A ranged download from Dropbox got no answer; trying a temporary link instead.")}const r=await this._readRangeFromLink(e,s,i);return this._rangeRoute="link",r}async listDataFolder(){let e;try{e=await this._client.rpc("files/list_folder",{path:ir,recursive:!1})}catch(i){if(!wo(i,"path/not_found"))throw i;await this._createDataFolder(),e=await this._client.rpc("files/list_folder",{path:ir,recursive:!1})}const s=new Map;for(;;){const i=V1(e);for(const[r,n]of i.revisions)s.set(r,n);if(!i.hasMore)return{revisions:s,cursor:i.cursor};e=await this._client.rpc("files/list_folder/continue",{cursor:i.cursor})}}readDataFile(e){return this._client.download(`rev:${e}`)}async writeDataFile(e,s,i){let r;try{r=await this._client.upload({path:`${ir}/${e}`,mode:i===void 0?"add":{".tag":"update",update:i},autorename:!1,mute:!0,strict_conflict:!0},s)}catch(o){throw wo(o,"path/conflict")?new ea(`${e} changed in Dropbox since revision ${i??"(none)"}.`,{cause:o}):o}const n=typeof r=="object"&&r!==null?r.rev:void 0;if(typeof n!="string")throw new V("unexpected","files/upload returned no rev.");return n}async waitForDataChange(e,s){const{changes:i,backoff:r}=await this._client.longpoll(e,D1,s);return{changed:i,backoffSeconds:r}}async _createDataFolder(){try{await this._client.rpc("files/create_folder_v2",{path:ir,autorename:!1})}catch(e){if(!wo(e,"path/conflict"))throw e}}async _readRangeFromLink(e,s,i){const{url:r}=await this.getStreamUrl(e);let n;try{n=await this._deps.fetch(r,{headers:{Range:`bytes=${s}-${i-1}`}})}catch(o){throw new V("network","Could not read part of a file from its Dropbox link.",{cause:o})}if(!n.ok)throw new V("unexpected",`A Dropbox link answered HTTP ${n.status} to a range read.`);return Sh(n,s,i)}async _currentAccount(){return j1(await this._client.rpc("users/get_current_account"))}}function wo(t,e){return t instanceof Ph&&t.summary.startsWith(e)}function V1(t){const e=typeof t=="object"&&t!==null?t:void 0;if(!e||!Array.isArray(e.entries)||typeof e.cursor!="string"||typeof e.has_more!="boolean")throw new V("unexpected","files/list_folder returned no entries, cursor or has_more for the data folder.");const s=new Map;for(const i of e.entries){const{".tag":r,name:n,rev:o}=typeof i=="object"&&i!==null?i:{};r==="file"&&typeof n=="string"&&typeof o=="string"&&s.set(n,o)}return{revisions:s,cursor:e.cursor,hasMore:e.has_more}}function j1(t){if(typeof t=="object"&&t!==null){const{account_id:e,name:s,email:i}=t,r=typeof s=="object"&&s!==null?s.display_name:void 0;if(typeof e=="string"&&typeof i=="string")return{providerId:"dropbox",accountId:e,displayName:typeof r=="string"?r:i,email:i}}throw new V("unexpected","users/get_current_account returned no account_id or email.")}let ed;function Ae(t){switch(t){case"dropbox":return ed??=new N1({appKey:Rm,redirectUri:`${window.location.origin}${Gu}`}),ed}}function Ds(t,e){return ve(e)?(J.warn(`${t} failed`,{code:e.code,message:e.message}),e.code):(J.error(`${t} failed unexpectedly`,{error:e}),"unexpected")}const U1={status:"restoring"},vs=U("connection/restore",async(t,{rejectWithValue:e})=>{try{return await Ae("dropbox").restore()}catch(s){return e(Ds("Restoring the Dropbox session",s))}}),jr=U("connection/begin",async(t,{rejectWithValue:e})=>{try{await Ae("dropbox").beginConnect()}catch(s){return e(Ds("Starting the Dropbox connection",s))}}),He=U("connection/complete",async(t,{rejectWithValue:e})=>{try{return await Ae("dropbox").completeConnect(new URL(t))}catch(s){return e(Ds("Completing the Dropbox connection",s))}}),ut=U("connection/disconnect",async(t,{rejectWithValue:e})=>{try{await Ae("dropbox").disconnect()}catch(s){return e(Ds("Disconnecting Dropbox",s))}}),zh=bt({name:"connection",initialState:U1,reducers:{connectionLost(t,e){return{status:"error",error:e.payload}},connectedNoteDismissed(t){delete t.justConnected}},extraReducers:t=>{t.addCase(vs.pending,e=>{e.status="restoring",e.error=void 0}).addCase(vs.fulfilled,(e,s)=>{e.account=s.payload,e.status=s.payload?"connected":"disconnected"}).addCase(vs.rejected,(e,s)=>{e.account=void 0,e.status="error",e.error=s.payload??"unexpected"}).addCase(jr.pending,e=>{e.status="connecting",e.error=void 0}).addCase(jr.rejected,(e,s)=>{e.status="error",e.error=s.payload??"unexpected"}).addCase(He.pending,e=>{e.status="connecting",e.error=void 0}).addCase(He.fulfilled,(e,s)=>{e.status="connected",e.account=s.payload,e.justConnected=!0}).addCase(He.rejected,(e,s)=>{e.status="error",e.account=void 0,e.error=s.payload??"unexpected"}).addCase(ut.fulfilled,()=>({status:"disconnected"})).addCase(ut.rejected,()=>({status:"disconnected"}))}}),{connectionLost:Wt,connectedNoteDismissed:H1}=zh.actions,q1=zh.reducer;function Vt(t){return t.connection.status}function Fh(t){return t.connection.account}function Dh(t){return t.connection.error}function Y1(t){return t.connection.status==="connected"&&t.connection.justConnected===!0}const rt=t1();function K1(){return{runsIn:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches?"installed":"tab",fromDropbox:vn(Is())?.page==="auth-callback",newStorage:O1(),installEvent:Fm()}}function W1(t=Im(),e=K1(),s=zm()){e.fromDropbox||t.pageView({runsIn:e.runsIn}),e.installEvent?Mm(t,s):e.runsIn==="installed"&&e.newStorage&&Om(t,"first-opening");const i=r=>t.track("dropbox_connect",{result:"failed",reason:r??"unexpected"});rt.startListening({actionCreator:He.fulfilled,effect:()=>t.track("dropbox_connect",{result:"connected"})}),rt.startListening({actionCreator:jr.rejected,effect:r=>i(r.payload)}),rt.startListening({actionCreator:He.rejected,effect:r=>i(r.payload)})}var X1={builtAt:"2026-12-13T01:06:41.333Z",commit:"47e874f"};const Bh=X1,G1="version.json";function J1(t){if(typeof t!="object"||t===null)return;const{builtAt:e}=t;return typeof e=="string"&&e!==""?e:void 0}async function Z1(t,e=fetch){try{const s=await e(`/${G1}`,{cache:"no-store"});if(!s.ok)return!1;const i=J1(await s.json());return i!==void 0&&i!==t}catch{return!1}}const gs=U("appUpdate/check",()=>Z1(Bh.builtAt),{condition:(t,{getState:e})=>!e().appUpdate.newBuildReady&&!e().appUpdate.checking}),Q1=bt({name:"appUpdate",initialState:{newBuildReady:!1,checking:!1},reducers:{},extraReducers:t=>{t.addCase(gs.pending,e=>{e.checking=!0}).addCase(gs.fulfilled,(e,s)=>{e.checking=!1,s.payload&&(e.newBuildReady=!0)}).addCase(gs.rejected,e=>{e.checking=!1})}}),tw=Q1.reducer;function Nh(t){return t.appUpdate.newBuildReady}const Vh=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"});function jh(t,e){return(t.trackNo??1/0)-(e.trackNo??1/0)||Vh.compare(t.fileName,e.fileName)}function pe(t){return t.join("/").toLowerCase()}function ew(t){const e={key:"",name:"",path:[],trackCount:0,folders:[],tracks:[]},s=new Map([["",e]]);for(const i of t){if(e.trackCount++,!i.folderKey){e.tracks.push(i);continue}const r=i.folderKey.split("/"),n=i.folder.split("/");let o=e;for(let a=0;a<r.length;a++){const l=r.slice(0,a+1).join("/");let d=s.get(l);if(!d){const h=o.path.concat(n[a]??r[a]);d={key:l,name:h[a],path:h,parentKey:o.key,trackCount:0,folders:[],tracks:[]},s.set(l,d),o.folders.push(d)}d.trackCount++,o=d}o.tracks.push(i)}for(const i of s.values())i.folders.sort((r,n)=>Vh.compare(r.name,n.name)),i.tracks.sort(jh);return{root:e,nodes:s}}function sw(t){const e=[],s=i=>{for(const r of i.tracks)e.push(r);for(const r of i.folders)s(r)};return s(t),e}function iw(t,e){let s=e;for(;s&&!t.nodes.has(s);)s=s.slice(0,Math.max(0,s.lastIndexOf("/")));return t.nodes.get(s)??t.root}const rw=/^(?:(\d{1,3})\s*[-.)]\s*|(0\d)\s+)(?=\S)/;function nw(t){let e=t.replace(/\.[^./]+$/,"").replace(/_/g," ").replace(/\s+/g," ").trim(),s;const i=rw.exec(e);i&&(s=Number(i[1]??i[2]),e=e.slice(i[0].length));const r=e.indexOf(" - ");if(r>0){const n=e.slice(0,r).trim(),o=e.slice(r+3).trim();if(n&&o)return{title:o,artist:n,trackNo:s}}return{title:e||t,trackNo:s}}function be(t){return t.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase()}function ul(t){return be(t.filter(Boolean).join(`
`))}function ow(t,e){const s=be(e).split(/\s+/).filter(Boolean);return t.filter(i=>s.every(r=>i.searchText.includes(r)))}function aw(t){return ul([t.title,t.artist,t.album,t.genre,t.path])}function sd(t){const e=t.lastIndexOf("/");return e===-1?"":t.slice(0,e)}function lw(t){const e=nw(t.name),s=sd(t.path),i=s?s.slice(s.lastIndexOf("/")+1):void 0;return{id:t.id,path:t.path,folder:s,folderKey:sd(t.pathKey),fileName:t.name,size:t.size,rev:t.rev,title:e.title,artist:e.artist,album:i,trackNo:e.trackNo,tagStatus:"pending",searchText:ul([e.title,e.artist,i,t.path])}}function cw(t,e){if(t.tagStatus=e.status,e.status!=="read")return;const{tags:s}=e;t.title=s.title??t.title,t.artist=s.artist??t.artist,t.album=s.album??t.album,t.genre=s.genre??t.genre,t.trackNo=s.trackNo??t.trackNo,t.year=s.year??t.year,t.durationSec??=s.durationSec,t.searchText=aw(t)}const dw=[{src:"/icons/icon-192.png",sizes:"192x192",type:"image/png",purpose:"any"},{src:"/icons/icon-512.png",sizes:"512x512",type:"image/png",purpose:"any"},{src:"/icons/icon-maskable-512.png",sizes:"512x512",type:"image/png",purpose:"maskable"}];function hl(){return typeof navigator<"u"&&"mediaSession"in navigator}function id(t){if(!hl())return;const e=[["play",()=>t.play()],["pause",()=>t.pause()],["seekto",s=>t.seekTo(s.seekTime??0)],["previoustrack",()=>t.previous()],["nexttrack",()=>t.next()],["seekbackward",null],["seekforward",null]];for(const[s,i]of e)try{navigator.mediaSession.setActionHandler(s,i)}catch{}}const uw=dw.filter(t=>t.purpose==="any").map(({src:t,sizes:e,type:s})=>({src:t,sizes:e,type:s}));function pl(t){hl()&&(navigator.mediaSession.metadata=new MediaMetadata({title:t.title,artist:t.artist??"",album:t.album??"",artwork:uw}))}function hw(t){if(!hl())return;const{mediaSession:e}=navigator;e.playbackState=t.status==="idle"?"none":t.status==="playing"||t.status==="loading"?"playing":"paused";try{const{duration:s,position:i}=t;s!==void 0&&s>0&&Number.isFinite(s)?e.setPositionState({duration:s,position:Math.min(Math.max(i,0),s),playbackRate:1}):e.setPositionState()}catch{}}const pw="application/vnd.apple.mpegurl";class fw{constructor(e,s,i,r){this._loadCount=0,this._stopped=!1,this._audio=e,this._events=s,this._attachHls=r,e.volume=yo(i.volume,0,1),e.muted=i.muted;const n=(o,a)=>e.addEventListener(o,()=>{this._stopped||a()});n("playing",()=>s.statusChanged("playing")),n("pause",()=>{e.ended||s.statusChanged("paused")}),n("waiting",()=>s.statusChanged("loading")),n("ended",()=>s.statusChanged("ended")),n("timeupdate",()=>s.positionChanged(e.currentTime)),n("durationchange",()=>{Number.isFinite(e.duration)&&s.durationChanged(e.duration)}),n("error",()=>s.failed()),e.addEventListener("volumechange",()=>s.volumeChanged(e.volume,e.muted))}async load(e,s=0){this._releaseHls(),this._stopped=!1,this._audio.src=e,s>0&&(this._audio.currentTime=s),await this._play()}async loadStream(e,s){if(!s||!this._attachHls||this._audio.canPlayType(pw)!==""){await this.load(e);return}this._releaseHls(),this._stopped=!1,this._audio.removeAttribute("src"),this._audio.load();const i=this._loadCount,r=()=>i!==this._loadCount;let n;try{n=await this._attachHls(e,()=>{r()||this._events.failed()})}catch(o){J.warn("HLS stream could not start",{reason:o instanceof Error?o.message:String(o)}),r()||this._events.failed();return}if(r()){n.destroy();return}this._hls=n,await this._play()}async play(){this._stopped=!1,await this._play()}pause(){this._audio.pause()}async toggle(){this._audio.paused||this._audio.ended?(this._stopped=!1,await this._play()):this._audio.pause()}seek(e){const s=Number.isFinite(this._audio.duration)?this._audio.duration:Number.POSITIVE_INFINITY;this._audio.currentTime=yo(e,0,s),this._events.positionChanged(this._audio.currentTime)}setVolume(e){this._audio.volume=yo(e,0,1),e>0&&this._audio.muted&&(this._audio.muted=!1)}setMuted(e){this._audio.muted=e}stop(){this._releaseHls(),this._stopped=!0,this._audio.pause(),this._audio.removeAttribute("src"),this._audio.load(),this._events.statusChanged("idle")}_releaseHls(){this._loadCount+=1,this._hls?.destroy(),this._hls=void 0}async _play(){try{await this._audio.play()}catch(e){const s=e instanceof DOMException?e.name:void 0;if(s==="AbortError")return;if(s==="NotAllowedError"){this._events.statusChanged("paused");return}if(s==="NotSupportedError")return;J.warn("Audio playback could not start",{name:s??String(e)})}}}function yo(t,e,s){return Math.min(s,Math.max(e,t))}const mw="modulepreload",vw=function(t){return"/"+t},rd={},Uh=function(e,s,i){let r=Promise.resolve();if(s&&s.length>0){let o=function(d){return Promise.all(d.map(h=>Promise.resolve(h).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");r=o(s.map(d=>{if(d=vw(d),d in rd)return;rd[d]=!0;const h=d.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${u}`))return;const g=document.createElement("link");if(g.rel=h?"stylesheet":mw,h||(g.as="script"),g.crossOrigin="",g.href=d,l&&g.setAttribute("nonce",l),document.head.appendChild(g),h)return new Promise((f,w)=>{g.addEventListener("load",f),g.addEventListener("error",()=>w(new Error(`Unable to preload CSS for ${d}`)))})}))}function n(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return r.then(o=>{for(const a of o||[])a.status==="rejected"&&n(a.reason);return e().catch(n)})};class gw extends Error{constructor(){super("This browser can play neither HLS nor Media Source Extensions."),this.name="HlsUnsupportedError"}}class ww extends Error{constructor(e){super(`The HLS stream could not be loaded: ${e}.`),this.details=e,this.name="HlsStreamError"}}async function yw(t,e,s){const{default:i}=await Uh(async()=>{const{default:n}=await import("./hls.light-C7zuJTdl.js");return{default:n}},[]);if(!i.isSupported())throw new gw;const r=new i;return await new Promise((n,o)=>{let a=!1;r.on(i.Events.MANIFEST_PARSED,()=>{a=!0,n()}),r.on(i.Events.ERROR,(l,d)=>{if(d.fatal){if(!a){r.destroy(),o(new ww(d.details));return}J.warn("HLS stream failed",{type:d.type,details:d.details}),s()}}),r.loadSource(e),r.attachMedia(t)}),{destroy:()=>r.destroy()}}const bw=600*1e3;class _w{constructor(e){this._links=new Map,this._deps=e}async resolvePlaybackUrl(e){const s=this._links.get(e.id);if(s&&s.rev===e.rev&&s.expiresAt-bw>this._deps.now())return s.url;const i=await this._deps.getStreamUrl(e.id);return this._links.set(e.id,{...i,rev:e.rev}),i.url}invalidate(e){this._links.delete(e)}clear(){this._links.clear()}}const xw="ms-video-host",$w="ms-video-frame";class Cw{constructor(e,s=window){this._targets=[],this._loaded=!1,this._placedRect="",this._place=()=>{this._targets.some(r=>!r.isConnected)&&(this._targets=this._targets.filter(r=>r.isConnected));const i=this._loaded?this._uncoveredTarget():void 0;i?this._placeOver(i):this._placeNowhere(),this._frame=this._targets.length>0?this._window.requestAnimationFrame(this._place):void 0},this._host=e,this._window=s}show(){this._loaded=!0,this._restart()}hide(){this._loaded=!1,this._restart()}dock(e){this._targets=[...this._targets.filter(s=>s!==e),e],this._restart()}undock(e){this._targets.includes(e)&&(this._targets=this._targets.filter(s=>s!==e),this._restart())}_restart(){this._frame!==void 0&&this._window.cancelAnimationFrame(this._frame),this._frame=void 0,this._placedOn=void 0,this._place()}_placeOver(e){const{top:s,left:i,width:r,height:n}=e.getBoundingClientRect(),o=`${s}|${i}|${r}|${n}`;if(e===this._placedOn&&o===this._placedRect)return;const{style:a}=this._host;e!==this._placedOn&&(a.borderRadius=this._window.getComputedStyle(e).borderRadius),this._placedOn=e,this._placedRect=o,a.top=`${s}px`,a.left=`${i}px`,a.width=`${r}px`,a.height=`${n}px`,this._host.hidden=!1}_uncoveredTarget(){for(let e=this._targets.length-1;e>=0;e-=1){const s=this._targets[e];if(s.closest("[inert]")===null)return s}}_placeNowhere(){this._placedOn=void 0,this._host.hidden=!0}}function kw(t=document){const e=t.createElement("div");e.className=xw,e.hidden=!0;const s=t.createElement("div");s.className=$w,e.append(s),t.body.append(e);const i=new Cw(e);return{surface:{createFrame(n,o){const a=Hh(t,n,{autoplay:"1",start:String(Math.max(0,Math.floor(o)))});return s.replaceChildren(a),a},show:()=>i.show(),hide:()=>i.hide()},dock:i}}function Hh(t,e,s={}){const i=new URLSearchParams({enablejsapi:"1",origin:t.location.origin,playsinline:"1",rel:"0",...s}),r=t.createElement("iframe");return r.src=`https://www.youtube-nocookie.com/embed/${encodeURIComponent(e)}?${i}`,r.title="YouTube video player",r.setAttribute("referrerpolicy","strict-origin-when-cross-origin"),r.allow="autoplay; encrypted-media; picture-in-picture; fullscreen",r}class da extends Error{constructor(){super("YouTube’s player script could not be loaded."),this.name="YouTubeApiLoadError"}}const Sw="https://www.youtube.com/iframe_api";let bo;function qh(){return bo??=new Promise((t,e)=>{if(window.YT?.Player){t(window.YT);return}const s=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{s?.(),window.YT?.Player?t(window.YT):e(new da)};const i=document.createElement("script");i.src=Sw,i.async=!0,i.addEventListener("error",()=>{bo=void 0,i.remove(),e(new da)}),document.head.append(i)}),bo}class fl extends Error{constructor(){super("The YouTube player did not become ready in time."),this.name="YouTubePlayerTimeoutError"}}const Lw=-1,Aw=0,Ew=1,Tw=2,Pw=3,Rw=5,Mw=15e3,Ow=500,Iw=6e3,_o=-2;class zw{constructor(e,s){this._loadCount=0,this._active=!1,this._ended=!1,this._lastState=_o,this._lastDuration=0,this._volume={volume:1,muted:!1},this._deps=e,this._events=s}async load(e,s=0){const i=++this._loadCount;this._active=!0,this._ended=!1,this._lastState=_o,this._lastDuration=0,this._stopPolling(),this._clearStall(),this._deps.surface.show();let r;try{r=await this._ensurePlayer(e,s)}catch(o){if(J.warn("YouTube player could not start",{reason:o instanceof Error?o.name:String(o)}),i!==this._loadCount)return;this._deps.surface.hide(),this._events.failed("playback-failed");return}if(i!==this._loadCount){this._active||r.stopVideo();return}const n=this._initialId;this._initialId=void 0,n!==e&&r.loadVideoById(e,s),this._applyVolume(r),this._stall=setTimeout(()=>this._handleStall(i),Iw)}play(){!this._player||!this._active||(this._ended&&this._player.seekTo(0,!0),this._player.playVideo())}pause(){this._player?.pauseVideo()}seek(e){!this._player||!this._active||(this._player.seekTo(Math.max(0,e),!0),this._events.positionChanged(Math.max(0,e)))}setVolume(e,s){this._volume={volume:e,muted:s},this._player&&this._applyVolume(this._player)}stop(){this._loadCount+=1,this._active=!1,this._stopPolling(),this._clearStall(),this._player?.stopVideo(),this._deps.surface.hide()}_ensurePlayer(e,s){return this._creating||(this._initialId=e,this._creating=this._create(e,s),this._creating.catch(()=>{this._creating=void 0,this._initialId=void 0})),this._creating}async _create(e,s){const i=await this._deps.loadApi(),r=this._deps.surface.createFrame(e,s);return await new Promise((n,o)=>{const a=setTimeout(()=>o(new fl),Mw),l=new i.Player(r,{events:{onReady:()=>{clearTimeout(a),this._player=l,n(l)},onStateChange:d=>this._handleState(d.data),onError:d=>this._handleError(d.data)}})})}_handleState(e){if(this._active)switch(this._lastState=e,e){case Ew:this._clearStall(),this._ended=!1,this._events.statusChanged("playing"),this._startPolling();break;case Pw:this._events.statusChanged("loading");break;case Tw:case Rw:this._clearStall(),this._stopPolling(),this._sample(),this._events.statusChanged("paused");break;case Aw:this._clearStall(),this._stopPolling(),this._ended=!0,this._sample(),this._events.statusChanged("ended");break}}_handleError(e){this._active&&(this._stopPolling(),this._clearStall(),this._events.failed(Fw(e)))}_handleStall(e){e!==this._loadCount||!this._active||(this._lastState===Lw||this._lastState===_o)&&this._events.statusChanged("paused")}_startPolling(){this._poll===void 0&&(this._poll=setInterval(()=>this._sample(),Ow),this._sample())}_stopPolling(){clearInterval(this._poll),this._poll=void 0}_clearStall(){clearTimeout(this._stall),this._stall=void 0}_sample(){const e=this._player;if(!e||!this._active)return;this._events.positionChanged(e.getCurrentTime());const s=e.getDuration();s>0&&s!==this._lastDuration&&(this._lastDuration=s,this._events.durationChanged(s))}_applyVolume(e){e.setVolume(Math.round(Math.min(1,Math.max(0,this._volume.volume))*100)),this._volume.muted?e.mute():e.unMute()}}function Fw(t){switch(t){case 2:case 100:return"unavailable";case 101:case 150:case 153:return"embedding-blocked";default:return"playback-failed"}}class En extends Error{constructor(){super("initPlayer() must run before the player is used."),this.name="PlayerNotInitialisedError"}}let ua,ha,pa,fa;function Dw(t,e,s){const i=new Audio;i.preload="auto",ua=new fw(i,t,e,(n,o)=>yw(i,n,o)),ha=new _w({getStreamUrl:n=>Ae("dropbox").getStreamUrl(n),now:()=>Date.now()});const r=kw();fa=r.dock,pa=new zw({loadApi:qh,surface:r.surface},s)}function st(){if(!ua)throw new En;return ua}function Tn(){if(!ha)throw new En;return ha}function Ct(){if(!pa)throw new En;return pa}function si(){if(!fa)throw new En;return fa}const Yh={volume:.8,muted:!1};async function Kh(t){return Wh(await t.get("settings","volume"))??Yh}function Wh(t){if(typeof t!="object"||t===null)return;const{volume:e,muted:s}=t;return typeof e=="number"&&e>=0&&e<=1&&typeof s=="boolean"?{volume:e,muted:s}:void 0}async function ml(t,e){await t.put("settings",{volume:e.volume,muted:e.muted},"volume")}const yr="dropbox:",br="radio:",_r="youtube:";function ht(t){return`${yr}${t}`}function zi(t){return`${br}${t}`}function Fi(t){return`${_r}${t}`}function Y(t){if(t.startsWith(yr)&&t.length>yr.length)return{kind:"track",source:"dropbox",id:t.slice(yr.length)};if(t.startsWith(br)&&t.length>br.length)return{kind:"station",id:t.slice(br.length)};if(t.startsWith(_r)&&t.length>_r.length)return{kind:"video",id:t.slice(_r.length)}}function ii(t){return Y(t)?.kind==="station"}const Bw=[1e3,3e3,8e3],Nw=2e4;function Vw(t){return Bw[t]}function Xh(t){if(t.album)return t.year===void 0?t.album:`${t.album} (${t.year})`}function Gh(t){return t.artist??(t.folder.slice(t.folder.lastIndexOf("/")+1)||void 0)}function Jh(t){return[t.artist,Xh(t)].filter(Boolean).join(" — ")||t.folder.slice(t.folder.lastIndexOf("/")+1)}function jw(t){let e=2166136261;for(let s=0;s<t.length;s++)e^=t.charCodeAt(s),e=Math.imul(e,16777619);return(e>>>0)%360}let nd;function Di(t){try{return nd??=new Intl.DisplayNames(void 0,{type:"region"}),nd.of(t)??t}catch(e){if(e instanceof RangeError)return t;throw e}}function pi(t){let e;try{e=new URL(t.trim())}catch(s){if(s instanceof TypeError)return;throw s}return e.protocol==="http:"||e.protocol==="https:"?e:void 0}function ma(t){return t.pathname.toLowerCase().endsWith(".m3u8")}function Uw(t){return t.hostname.replace(/^www\./,"")}function Hw(t){const e=pi(t);return e?e.host:t}const qw=2;function Yw(t){return t.source==="link"?Hw(t.streams[0]):[t.country&&Di(t.country),t.tags.slice(0,qw).join(", ")].filter(Boolean).join(" · ")}function Kw({codec:t,bitrate:e}){return[t,e].filter(Boolean).join(" ")||void 0}function vl(t,e){return{ref:zi(t.id),id:t.id,name:t.name,streams:t.streams,isHls:t.isHls,source:t.source,kept:e,favorite:e&&t.favorite===!0,subtitle:Yw(t),format:Kw(t),country:t.country,tags:t.tags}}function gl(t){return`https://www.youtube.com/watch?v=${t}`}function Ww(t){return`https://www.youtube.com/playlist?list=${encodeURIComponent(t)}`}function wl(t){return`https://i.ytimg.com/vi/${t}/mqdefault.jpg`}function Xw(t){return{ref:Fi(t.id),id:t.id,title:t.title,artist:t.artist,channel:t.channel,subtitle:[t.artist??t.channel,"YouTube"].filter(Boolean).join(" · "),thumbnail:wl(t.id),watchUrl:gl(t.id)}}function Zh(t){return be(t).replace(/\s+/g," ").trim()}function Ee(t){return(t.artist?Zh(t.artist):"")||void 0}function Qh(t){return Zh(t.album??t.folder.slice(t.folder.lastIndexOf("/")+1))}const tp=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"});function Gw(t,e,s){const i=new Map;for(const n of t){if(Ee(n)!==e)continue;const o=Qh(n);let a=i.get(o);a||(a={key:o,name:n.album??n.folder.slice(n.folder.lastIndexOf("/")+1),tracks:[]},i.set(o,a)),a.tracks.push(n),n.year!==void 0&&(a.year===void 0||n.year>a.year)&&(a.year=n.year)}const r=[...i.values()];for(const n of r)n.tracks.sort((o,a)=>tp.compare(o.folderKey,a.folderKey)||jh(o,a));return r.sort((n,o)=>{const a=n.key===s,l=o.key===s;return a!==l?a?-1:1:Jw(n,o)})}function Jw(t,e){return t.year!==e.year?t.year===void 0?1:e.year===void 0?-1:e.year-t.year:tp.compare(t.name,e.name)}const ep="Unknown",sp=Ee({artist:ep}),Zw=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"});function Pn(t){const e=t?.trim()??"",s=Ee({artist:e});return s===void 0||s===sp?ep:e}function Qw(t){const e=new Map;for(const i of t){const r=Pn(i.artist),n=Ee({artist:r}),o=e.get(n);o?(o.videos.push(i),o.name=r):e.set(n,{key:n,name:r,videos:[i]})}const s=i=>+(i.key===sp);return[...e.values()].sort((i,r)=>s(i)-s(r)||Zw.compare(i.name,r.name))}function Rn(t,e){const s=Ee({artist:Pn(e)});return t.find(i=>i.key===s)}const Bs=N([t=>t.radio.stations],t=>t.map(e=>vl(e,!0))),ty=(t,e)=>t.length===e.length&&t.every((s,i)=>s===e[i]),ip=N([Bs],t=>t.filter(e=>e.favorite).map(e=>e.ref),{memoizeOptions:{resultEqualityCheck:ty}}),yl=N([Bs],t=>{const e=t.filter(i=>i.favorite),s=t.filter(i=>!i.favorite);return{favorites:e,others:s,context:{kind:"list",refs:[...e,...s].map(i=>i.ref)}}}),rp=N([t=>t.radio.found,Bs],(t,e)=>{const s=new Map;for(const i of Object.values(t)){const r=vl(i,!1);s.set(r.ref,r)}for(const i of e)s.set(i.ref,i);return s}),Xt=N([t=>t.videos.videos],t=>t.map(Xw).reverse()),Mn=N([Xt],Qw),np=N([t=>t.library.tracks.entities,rp,Xt],(t,e,s)=>{const i=new Map(s.map(r=>[r.ref,r]));return r=>{const n=Y(r);switch(n?.kind){case"track":{const o=t[n.id];return o&&{kind:"track",track:o}}case"video":{const o=i.get(r);return o&&{kind:"video",video:o}}case"station":{const o=e.get(r);return o&&{kind:"station",station:o}}default:return}}});function nt(t,e){const s=Y(e);if(!s)return{available:!1,ref:e,reason:"not-in-library"};if(s.kind==="video"){const r=Xt(t).find(n=>n.id===s.id);return r?{available:!0,ref:e,kind:"video",video:r}:{available:!1,ref:e,reason:"video-removed"}}if(s.kind==="track"){const r=t.library.tracks.entities[s.id];if(r)return{available:!0,ref:e,kind:"track",track:r};const{status:n}=t.connection;if(n==="restoring")return{available:!1,ref:e,reason:"loading"};if(n!=="connected")return{available:!1,ref:e,reason:"not-connected"};switch(t.library.scan.status){case"done":return{available:!1,ref:e,reason:"not-in-library"};case"error":return{available:!1,ref:e,reason:"load-failed"};default:return{available:!1,ref:e,reason:"loading"}}}const i=rp(t).get(e);return i?{available:!0,ref:e,kind:"station",station:i}:{available:!1,ref:e,reason:"station-removed"}}function ey(t){switch(t.kind){case"track":return t.track.title;case"station":return t.station.name;case"video":return t.video.title}}function bl(t){if(t.available)return t.kind==="track"?{kind:"track",title:t.track.title,subtitle:Jh(t.track)}:t.kind==="video"?{kind:"video",title:t.video.title,subtitle:t.video.subtitle}:{kind:"station",title:t.station.name,subtitle:t.station.subtitle}}function Ze(t,e){const s=nt(t,e);return s.available&&s.kind==="station"?s.station:void 0}function fi(t,e){const s=nt(t,e);return s.available&&s.kind==="video"?s.video:void 0}const sy={stations:[],found:{},played:[],failed:[],checking:[]};function xo(t,e){return t.filter(s=>s!==e)}function $o(t,e){return t.includes(e)?t:[...t,e]}const op=bt({name:"radio",initialState:sy,reducers:{stationsRestored(t,e){t.stations=e.payload},stationsSynced(t,e){t.stations=e.payload},stationKept(t,e){const s=e.payload;t.stations.some(r=>r.id===s.id||s.directoryId!==void 0&&r.directoryId===s.directoryId)||t.stations.push(s),t.failed=xo(t.failed,s.id)},stationAdded:{reducer(t,e){t.stations.push(e.payload)},prepare:({name:t,streamUrl:e,isHls:s})=>({payload:{id:Fs(),name:t,streams:[e],isHls:s,source:"link",tags:[],addedAt:Date.now()}})},stationRemoved(t,e){t.stations=t.stations.filter(s=>s.id!==e.payload),delete t.found[e.payload]},stationRenamed(t,e){const s=t.stations.find(i=>i.id===e.payload.id);s&&(s.name=e.payload.name)},stationFavoriteSet(t,e){const s=t.stations.find(i=>i.id===e.payload.id);s&&(e.payload.favorite?s.favorite=!0:delete s.favorite)},directoryStationsFound(t,e){for(const s of e.payload)t.found[s.id]=s},stationPlayed(t,e){t.played=$o(t.played,e.payload),t.failed=xo(t.failed,e.payload)},stationFailed(t,e){t.failed=$o(t.failed,e.payload)},stationCheckStarted(t,e){t.checking=$o(t.checking,e.payload)},stationCheckEnded(t,e){t.checking=xo(t.checking,e.payload)}}}),{stationsRestored:ap,stationsSynced:lp,stationKept:od,stationAdded:iy,stationRemoved:_l,stationRenamed:ry,stationFavoriteSet:ny,directoryStationsFound:ad,stationPlayed:oy,stationFailed:cp,stationCheckStarted:ay,stationCheckEnded:ly}=op.actions,cy=op.reducer;function On(t,e){return t.radio.stations.find(s=>s.id===e)}function dy(t,e){const s=Y(e);return s?.kind==="station"&&On(t,s.id)!==void 0}function dp(t,e){return t.radio.checking.includes(e)?"checking":t.radio.failed.includes(e)?"failed":void 0}const uy={videos:[]},up=bt({name:"videos",initialState:uy,reducers:{videosRestored(t,e){t.videos=e.payload},videosSynced(t,e){t.videos=e.payload},videoAdded:{reducer(t,e){t.videos.some(s=>s.id===e.payload.id)||t.videos.push(e.payload)},prepare:t=>({payload:{...t,addedAt:Date.now()}})},videoRemoved(t,e){t.videos=t.videos.filter(s=>s.id!==e.payload)},videoEdited(t,e){const{id:s,title:i,artist:r}=e.payload,n=t.videos.find(o=>o.id===s);n&&(n.title=i,r?n.artist=r:delete n.artist)}}}),{videosRestored:hp,videosSynced:pp,videoAdded:fp,videoRemoved:xl,videoEdited:hy}=up.actions,py=up.reducer;function fy(t){return t.videos.videos}const mp={status:"idle",position:0,volume:.8,muted:!1,retried:!1,stationReconnects:0},Ft=U("player/play",async({trackId:t,startAt:e},{getState:s,dispatch:i,rejectWithValue:r,requestId:n})=>{const o=s().library.tracks.entities[t];if(!o)return r("unexpected");let a;try{a=await Tn().resolvePlaybackUrl(o)}catch(l){const d=Ds("Getting a stream link",l);return d==="auth-revoked"&&i(Wt(d)),r(d)}s().player.currentTrackId!==t||s().player.currentStart!==n||(pl(o),await st().load(a,e))}),Dt=U("player/playStation",async({ref:t,retry:e},{getState:s,rejectWithValue:i})=>{const r=Ze(s(),t);if(!r)return i("unexpected");const n=e?s().player.stationReconnects%r.streams.length:0;pl({title:r.name,artist:"Live radio"}),await st().loadStream(r.streams[n],r.isHls)}),_e=U("player/playVideo",async({ref:t,startAt:e},{getState:s,rejectWithValue:i})=>{const r=fi(s(),t);if(!r)return i("unexpected");s().player.currentVideoRef===t&&(st().stop(),pl({title:r.title,artist:r.artist??r.channel}),await Ct().load(r.id,e))}),mi=U("player/playItem",async({ref:t,context:e,from:s},{dispatch:i})=>{const r=Y(t);r?.kind==="track"?await i(Ft({trackId:r.id,context:e,from:s})):r?.kind==="station"?await i(Dt({ref:t,context:e,from:s})):r?.kind==="video"&&await i(_e({ref:t,context:e,from:s}))});function vp(t){const{status:e,startingFrom:s,currentStationRef:i,stationReconnects:r}=t.player;return e==="loading"&&(s!==void 0||i!==void 0&&r>0)}const In=U("player/giveUpStart",async(t,{getState:e})=>{e().player.currentVideoRef?Ct().stop():st().stop()}),zn=U("player/toggle",async(t,{getState:e,dispatch:s})=>{const{currentTrackId:i,currentStationRef:r,currentVideoRef:n,status:o,position:a}=e().player;if(vp(e())){await s(In());return}if(n){o==="playing"||o==="loading"?Ct().pause():o==="error"||o==="idle"?await s(_e({ref:n,startAt:a})):Ct().play();return}if(r){o==="playing"||o==="loading"?st().pause():await s(Dt({ref:r}));return}i&&(o==="error"||o==="idle"?await s(Ft({trackId:i,startAt:a})):await st().toggle())}),gp=U("player/pause",async(t,{getState:e,dispatch:s})=>{vp(e())?await s(In()):e().player.currentVideoRef?Ct().pause():st().pause()}),wp=U("player/resume",async(t,{getState:e,dispatch:s})=>{const{currentStationRef:i,currentVideoRef:r,status:n}=e().player;n==="idle"?await s(zn()):r?Ct().play():i?await s(Dt({ref:i})):await st().play()}),va=U("player/seek",async(t,{getState:e,dispatch:s})=>{const{currentStationRef:i,currentVideoRef:r,status:n}=e().player;i||(n==="idle"?s(xr(t)):r?Ct().seek(t):st().seek(t))}),yp=U("player/setVolume",async t=>{st().setVolume(t),St("The volume",e=>ml(e,{volume:t,muted:!1}))}),bp=U("player/toggleMute",async(t,{getState:e})=>{const{muted:s}=e().player;st().setMuted(!s),St("The volume",async i=>ml(i,{volume:(await Kh(i)).volume,muted:!s}))}),Co=U("player/recover",async(t,{getState:e,dispatch:s})=>{const{currentTrackId:i,currentStationRef:r,position:n,retried:o}=e().player;if(r){await s(my(r));return}if(i){if(o){s(xp());return}Tn().invalidate(i),await s(Ft({trackId:i,startAt:n,retry:!0}))}}),my=U("player/reconnectStation",async(t,{getState:e,dispatch:s})=>{const i=e().player.stationReconnects,r=Vw(i);if(r===void 0){st().stop(),s(xp());return}s(ya()),await new Promise(o=>setTimeout(o,r));const n=e().player;n.currentStationRef!==t||n.status!=="loading"||n.stationReconnects!==i+1||await s(Dt({ref:t,retry:!0}))});function ko(t,e){e===null?t.context=void 0:e!==void 0&&(t.context=e)}function So(t,e,s){e!==void 0&&(t.playedFrom={id:s,tab:e})}function ga(t){return{...mp,volume:t.volume,muted:t.muted,...t.shuffle?{shuffle:t.shuffle}:{}}}function Lo(t){if(!(t.currentStationRef!==void 0||t.currentVideoRef!==void 0))return ga(t)}const _p=bt({name:"player",initialState:mp,reducers:{playbackStatusChanged(t,e){t.status=e.payload,e.payload==="playing"&&(t.startingFrom=void 0,t.error=void 0,t.retried=!1,t.stationReconnects=0)},positionChanged(t,e){t.position=e.payload},durationChanged(t,e){e.payload.trackId===t.currentTrackId&&(t.duration=e.payload.seconds)},volumeChanged(t,e){t.volume=e.payload.volume,t.muted=e.payload.muted},playbackFailed(t){t.status="error",t.error="playback-failed"},itemDurationChanged(t,e){t.currentVideoRef!==void 0&&(t.duration=e.payload)},videoFailed(t,e){t.status="error",t.error=e.payload},stationReconnecting(t){t.status="loading",t.error=void 0,t.stationReconnects+=1},playerRestored(t,e){const{ref:s,context:i,position:r,duration:n}=e.payload,o=Y(s);o&&(o.kind==="track"?t.currentTrackId=o.id:o.kind==="station"?t.currentStationRef=s:t.currentVideoRef=s,t.context=i?.kind==="shuffle"&&!t.shuffle?void 0:i,t.status="idle",t.position=r,t.duration=n)},shuffleStarted(t,e){t.shuffle=e.payload,t.context={kind:"shuffle"}},shuffleTurnedOff(t){t.shuffle&&(t.context?.kind==="shuffle"&&(t.context=t.shuffle.from),t.shuffle=void 0)},shuffleRestored(t,e){t.shuffle=e.payload}},extraReducers:t=>{t.addCase(Ft.pending,(e,s)=>{const{trackId:i,startAt:r,retry:n,context:o,from:a}=s.meta.arg;e.startingFrom=r??0,e.currentStart=s.meta.requestId,i!==e.currentTrackId&&(e.duration=void 0),e.currentTrackId=i,e.currentStationRef=void 0,e.currentVideoRef=void 0,ko(e,o),So(e,a,s.meta.requestId),e.status="loading",e.position=r??0,e.error=void 0,e.retried=n??!1,e.stationReconnects=0}).addCase(Ft.rejected,(e,s)=>{s.meta.arg.trackId!==e.currentTrackId||s.meta.requestId!==e.currentStart||(e.status="error",e.error=s.payload??"unexpected")}).addCase(Dt.pending,(e,s)=>{const{ref:i,retry:r,context:n,from:o}=s.meta.arg;e.startingFrom=0,e.currentStart=s.meta.requestId,e.currentStationRef=i,e.currentTrackId=void 0,e.currentVideoRef=void 0,ko(e,n),So(e,o,s.meta.requestId),e.status="loading",e.position=0,e.duration=void 0,e.error=void 0,e.retried=!1,r||(e.stationReconnects=0)}).addCase(Dt.rejected,(e,s)=>{s.meta.arg.ref===e.currentStationRef&&(e.status="error",e.error=s.payload??"unexpected")}).addCase(In.pending,e=>{e.status="idle",e.startingFrom!==void 0&&(e.position=e.startingFrom),e.startingFrom=void 0,e.currentStart=void 0}).addCase(_e.pending,(e,s)=>{const{ref:i,startAt:r,context:n,from:o}=s.meta.arg;e.startingFrom=r??0,e.currentStart=s.meta.requestId,e.currentVideoRef=i,e.currentTrackId=void 0,e.currentStationRef=void 0,ko(e,n),So(e,o,s.meta.requestId),e.status="loading",e.position=r??0,e.duration=void 0,e.error=void 0,e.retried=!1,e.stationReconnects=0}).addCase(_e.rejected,(e,s)=>{s.meta.arg.ref===e.currentVideoRef&&(e.status="error",e.error=s.payload??"unexpected")}).addCase(xl,(e,s)=>Fi(s.payload)===e.currentVideoRef?ga(e):void 0).addCase(_l,(e,s)=>zi(s.payload)===e.currentStationRef?ga(e):void 0).addCase(ut.fulfilled,Lo).addCase(ut.rejected,Lo).addCase(Wt,Lo)}}),{playbackStatusChanged:ze,positionChanged:xr,durationChanged:wa,volumeChanged:Ao,playbackFailed:xp,stationReconnecting:ya,itemDurationChanged:vy,videoFailed:gy,playerRestored:wy,shuffleStarted:$p,shuffleTurnedOff:Cp,shuffleRestored:yy}=_p.actions,by=_p.reducer;function Ns(t){return t.player}function Fn(t){return t.player.shuffle}function _y(t){return t.player.playedFrom}function xy(t){return t.player.context}function $l(t){return t.player.currentTrackId}function Vs(t){return t.player.status}function js(t){const e=t.player.currentTrackId;return e===void 0?void 0:t.library.tracks.entities[e]}function $y(t){const{currentTrackId:e}=t.player;if(e===void 0||t.library.tracks.entities[e])return!1;const s=Vt(t),{status:i}=t.library.scan;return s!=="disconnected"&&s!=="error"&&(i==="idle"||i==="scanning")}function kp(t){return t.player.currentStationRef}function Sp(t){const e=t.player.currentStationRef;return e===void 0?void 0:Ze(t,e)}function Cy(t){return t.player.currentVideoRef}function Lp(t){const e=t.player.currentVideoRef;return e===void 0?void 0:fi(t,e)}function Ap(t){const{currentTrackId:e,currentStationRef:s,currentVideoRef:i}=t.player;return e!==void 0||s!==void 0||i!==void 0}const ky=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"}),Ur=Ug({sortComparer:(t,e)=>ky.compare(t.path,e.path)}),rr={tracks:Ur.getInitialState(),scan:{status:"idle",listed:0},tags:{}},ne=U("library/scan",async(t,{dispatch:e,rejectWithValue:s})=>{const i=[];try{await Ae("dropbox").listAudioFiles(r=>{const n=r.map(lw);for(const o of n)i.push(o.id);e(Tp(n))})}catch(r){const n=Ds(`Listing the ${Be} folder`,r);return n==="auth-revoked"&&e(Wt(n)),s(n)}return i},{condition:(t,{getState:e})=>e().library.scan.status!=="scanning"}),vi=U("library/ensureListed",async(t,{dispatch:e})=>{await e(ne())},{condition:(t,{getState:e})=>e().library.scan.status==="idle"}),Ep=bt({name:"library",initialState:rr,reducers:{tracksListed(t,e){const s=e.payload.filter(i=>t.tracks.entities[i.id]?.rev!==i.rev);Ur.setMany(t.tracks,s),t.scan.listed+=e.payload.length},tagsRead(t,e){let s=0,i;for(const{id:r,rev:n,outcome:o}of e.payload){const a=t.tracks.entities[r];a?.rev===n&&(cw(a,o),s++,o.status==="failed"&&(i=o.reason??"unexpected"))}s>0&&(t.tags.error=i)},tagRetryRequested(t){for(const e of Object.values(t.tracks.entities))e.tagStatus==="failed"&&(e.tagStatus="pending");t.tags.error=void 0}},extraReducers:t=>{t.addCase(ne.pending,e=>{e.scan={status:"scanning",listed:0}}).addCase(ne.fulfilled,(e,s)=>{const i=new Set(s.payload);Ur.removeMany(e.tracks,e.tracks.ids.filter(r=>!i.has(r))),e.scan.status="done"}).addCase(ne.rejected,(e,s)=>{e.scan.status="error",e.scan.error=s.payload??"unexpected"}).addCase(wa,(e,s)=>{const i=e.tracks.entities[s.payload.trackId];i&&(i.durationSec=s.payload.seconds)}).addCase(ut.fulfilled,()=>rr).addCase(ut.rejected,()=>rr).addCase(Wt,()=>rr)}}),{tracksListed:Tp,tagsRead:Pp,tagRetryRequested:ba}=Ep.actions,Sy=Ep.reducer,Rp=Ur.getSelectors(t=>t.library.tracks),Cs=Rp.selectAll,Mp=Rp.selectTotal;function Dn(t){return t.library.scan}function Ly(t){return t.library.tags.error}const Op=N([Cs],t=>{let e=0,s=0;for(const i of t)i.tagStatus==="pending"?e++:i.tagStatus==="failed"&&s++;return{total:t.length,pending:e,failed:s}}),Us=N([Cs],t=>ew(t)),ae="favorites";function Bi(){return{id:ae,name:"Favorites",createdAt:0,entries:[]}}function gt(t){return t.id===ae}function ks(t,e){return t.entries.some(s=>s.ref===e)}function Ni(t){return!ii(t)}function Ay(t,e){return!Ni(e.ref)||ks(t,e.ref)?!1:(gt(t)?t.entries.unshift(e):t.entries.push(e),!0)}function Ey(t,e){const s=t.entries.findIndex(i=>i.ref===e);return s===-1?!1:(t.entries.splice(s,1),!0)}function Ty(t){const e={tracks:0,videos:0};for(const s of t.entries)s.snapshot.kind==="video"?e.videos++:e.tracks++;return e}function Cl(t){const{tracks:e,videos:s}=Ty(t),i=[];return e>0&&i.push(`${e.toLocaleString()} ${e===1?"track":"tracks"}`),s>0&&i.push(`${s.toLocaleString()} ${s===1?"video":"videos"}`),i.length>0?i.join(" · "):"Empty"}const Py={playlists:[Bi()]},we=80;function Ry(t){const e=t.trim();if(e.length<=we)return e;const s=e.lastIndexOf(" ",we);return(s>0?e.slice(0,s):e.slice(0,we)).trimEnd()}const Ip=bt({name:"playlists",initialState:Py,reducers:{playlistsRestored(t,e){const s=e.payload.find(i=>i.id===ae)??Bi();t.playlists=[s,...e.payload.filter(i=>i!==s)]},playlistsSynced(t,e){t.playlists=e.payload},playlistCreated(t,e){t.playlists.some(s=>s.id===e.payload.id)||t.playlists.push(e.payload)},playlistRenamed(t,e){const s=t.playlists.find(r=>r.id===e.payload.id),i=e.payload.name.trim().slice(0,we);s&&!gt(s)&&i&&(s.name=i)},playlistDeleted(t,e){t.playlists=t.playlists.filter(s=>s.id!==e.payload||gt(s))},entryAdded(t,e){const s=t.playlists.find(i=>i.id===e.payload.playlistId);s&&Ay(s,e.payload.entry)},entryRemoved(t,e){const s=t.playlists.find(i=>i.id===e.payload.playlistId);s&&Ey(s,e.payload.ref)},snapshotsRefreshed(t,e){const s=new Map(e.payload.map(({ref:i,snapshot:r})=>[i,r]));for(const i of t.playlists)for(const r of i.entries){const n=s.get(r.ref);n&&!Dy(r.snapshot,n)&&(r.snapshot=n)}}}}),{playlistsRestored:zp,playlistsSynced:Fp,playlistCreated:My,playlistRenamed:Oy,playlistDeleted:Iy,entryAdded:zy,entryRemoved:Dp,snapshotsRefreshed:Bp}=Ip.actions,Fy=Ip.reducer;function Dy(t,e){return t.kind===e.kind&&t.title===e.title&&t.subtitle===e.subtitle}function Np({playlistId:t,ref:e}){return(s,i)=>{const r=Bt(i(),t);if(!r)return;if(ks(r,e)){s(Dp({playlistId:t,ref:e}));return}const n=Ni(e)?bl(nt(i(),e)):void 0;n&&s(zy({playlistId:t,entry:{ref:e,addedAt:Date.now(),snapshot:n}}))}}function kl({name:t,refs:e=[]}){return(s,i)=>{const r=t.trim().slice(0,we);if(!r)return;const n=[],o=Date.now();for(const l of new Set(e)){const d=Ni(l)?bl(nt(i(),l)):void 0;d&&n.push({ref:l,addedAt:o,snapshot:d})}const a=Fs();return s(My({id:a,name:r,createdAt:Date.now(),entries:n})),a}}function Te(t){return t.playlists.playlists}function Bt(t,e){return e===void 0?void 0:t.playlists.playlists.find(s=>s.id===e)}function Vp(t){return Bt(t,ae)??t.playlists.playlists[0]}function By(t){const e=new Set,s=[];for(const i of t.playlists.playlists)for(const{ref:r}of i.entries){if(e.has(r))continue;e.add(r);const n=bl(nt(t,r));n&&s.push({ref:r,snapshot:n})}return s}const gi=1e3;function Ny(t,e){const s=t.at(-1),i=s?Math.max(e.playedAt,s.playedAt+1):e.playedAt;return[...t,{ref:e.ref,playedAt:i}].slice(-gi)}async function Vy(t){return(await t.getAll("plays")).flatMap(s=>jp(s)??[]).slice(-gi)}function jp(t){if(typeof t!="object"||t===null)return;const{ref:e,playedAt:s}=t;if(!(typeof e!="string"||Y(e)===void 0||typeof s!="number"||!Number.isFinite(s)))return{ref:e,playedAt:s}}function jy(t,e,s){return An(t,"plays",e,s,i=>i.playedAt)}const Uy={plays:[]},Up=bt({name:"recent",initialState:Uy,reducers:{playsRestored(t,e){t.plays=e.payload},playsSynced(t,e){t.plays=e.payload},listeningStarted(t,e){t.current={...e.payload,counted:!1}},playCounted(t){const{current:e}=t;!e||e.counted||(t.plays=Ny(t.plays,{ref:e.ref,playedAt:e.startedAt}),e.startedAt=t.plays[t.plays.length-1].playedAt,e.counted=!0)},recentCleared(t){t.plays=[]}},extraReducers:t=>{const e=s=>{const i=s.current&&Y(s.current.ref)?.kind;s.current&&i!=="station"&&i!=="video"&&(s.current=void 0)};t.addCase(ut.fulfilled,e).addCase(ut.rejected,e).addCase(Wt,e)}}),{playsRestored:Hp,playsSynced:qp,listeningStarted:Hy,playCounted:qy,recentCleared:Yp}=Up.actions,Yy=Up.reducer;function ld(t){return`${t.playedAt}:${t.ref}`}const Sl=N([t=>t.recent.plays,t=>t.recent.current,np],(t,e,s)=>{const i=e&&!e.counted?e:void 0,r=new Map;for(const a of t)ii(a.ref)&&r.set(a.ref,a.playedAt);i&&ii(i.ref)&&r.set(i.ref,i.startedAt);const n=[];for(const a of t){if(ii(a.ref)&&r.get(a.ref)!==a.playedAt)continue;const l=s(a.ref);if(!l)continue;const d=e?.counted===!0&&e.startedAt===a.playedAt&&e.ref===a.ref;n.push({key:ld(a),ref:a.ref,playedAt:a.playedAt,current:d,...l})}const o=i&&s(i.ref);return i&&o&&n.push({key:ld({ref:i.ref,playedAt:i.startedAt}),ref:i.ref,playedAt:i.startedAt,current:!0,...o}),n});function Kp(t){return t.recent.plays.length>0&&t.connection.status==="connected"&&t.library.scan.status!=="done"}function Wp(t){return t.recent.plays.length}const Qe=[],ce=N([js,Lp,Sp],(t,e,s)=>t?{kind:"track",track:t}:e?{kind:"video",video:e}:s&&{kind:"station",station:s});function Xp(t){switch(t.kind){case"track":return ht(t.track.id);case"video":return t.video.ref;case"station":return t.station.ref}}const Ky=N([js],t=>t&&Ee(t)),Wy=N([js],t=>t&&Qh(t)),Xy=N([Us,t=>js(t)?.folderKey],(t,e)=>e===void 0?Qe:t.nodes.get(e)?.tracks??Qe),Gy=N([Cs,Ky,Wy],(t,e,s)=>e===void 0?Qe:Gw(t,e,s??"")),Jy=N([Mn,ce],(t,e)=>e?.kind==="video"?Rn(t,e.video.artist):void 0),Zy=N([Xt,ce],(t,e)=>e?.kind==="video"?t.filter(s=>s.channel===e.video.channel&&s.ref!==e.video.ref):Qe),Qy=N([Te,ce],(t,e)=>{if(!e)return Qe;const s=Xp(e);return t.filter(i=>!gt(i)&&ks(i,s))}),t3=N([Te,xy],(t,e)=>{if(e?.kind!=="playlist")return;const s=t.find(i=>i.id===e.playlistId);return s&&!gt(s)?s:void 0});function Gp(t,e){switch(t.by){case"artist":return(e.kind==="track"?Ee(e.track):void 0)===t.key;case"channel":return e.kind==="video"&&e.video.channel===t.key;case"country":return e.kind==="station"&&e.station.country===t.key}}function e3(t){const e=Ee({artist:t});return e===void 0||t===void 0?void 0:{by:"artist",key:e,label:t}}function Jp(t){switch(t.kind){case"track":return e3(t.track.artist);case"video":return{by:"channel",key:t.video.channel,label:t.video.channel};case"station":return}}const Zp=N([ce],t=>{if(t?.kind!=="station")return t&&Jp(t);const{country:e}=t.station;return e===void 0?void 0:{by:"country",key:e,label:Di(e)}}),Qp=N([ce],t=>t&&Jp(t)),s3=N([Sl,Zp],(t,e)=>e===void 0?Qe:t.filter(s=>Gp(e,s)));function tf(t){return Vp(t).entries}const i3=N([tf,Qp,np],(t,e,s)=>e===void 0?Qe:t.filter(i=>{const r=s(i.ref);return r!==void 0&&Gp(e,r)})),r3={corner:"bottom",closed:!1},ef=U("playerBox/close",async(t,{getState:e,dispatch:s})=>{const{status:i}=e().player;(i==="playing"||i==="loading")&&await s(gp())}),sf=bt({name:"playerBox",initialState:r3,reducers:{boxCornerRestored(t,e){t.corner=e.payload},boxMoved(t,e){t.corner=e.payload}},extraReducers:t=>{t.addCase(ef.pending,e=>{e.closed=!0}).addCase(ze,(e,s)=>{s.payload==="playing"&&(e.closed=!1)}).addMatcher($t(Ft.pending,Dt.pending,_e.pending,zn.pending,wp.pending),e=>{e.closed=!1})}}),{boxCornerRestored:rf,boxMoved:Ll}=sf.actions,n3=sf.reducer;function o3(t){return t.playerBox.corner}function a3(t){return!t.playerBox.closed&&ce(t)!==void 0}const nf=bt({name:"saved",initialState:{restored:!1},reducers:{savedDataRestored(t){t.restored=!0}}}),{savedDataRestored:l3}=nf.actions,c3=nf.reducer,d3=t=>t.saved.restored,cd={open:!1,query:""},of=bt({name:"search",initialState:cd,reducers:{searchOpened(t){t.open=!0},searchQueryChanged(t,e){t.query=e.payload},searchClosed(){return cd}}}),{searchOpened:u3,searchQueryChanged:h3,searchClosed:af}=of.actions,p3=of.reducer;function lf(t){return t.search.open}function f3(t){return t.search.query}const dd={status:"off"},cf=bt({name:"sync",initialState:dd,reducers:{syncStarted:()=>({status:"syncing"}),syncStopped:()=>dd,syncSucceeded:(t,e)=>{t.status!=="off"&&(t.status="synced",t.lastSyncedAt=e.payload)},syncFailed:t=>{t.status!=="off"&&(t.status="failed")}}}),{syncStarted:m3,syncStopped:v3,syncSucceeded:g3,syncFailed:w3}=cf.actions,y3=cf.reducer,df=qt("sync/requested");function b3(t){return t.sync}function _3(t,e){if(t===void 0||e===void 0)return t===e;switch(t.kind){case"library":return e.kind==="library"&&t.folder.length===e.folder.length&&t.folder.every((s,i)=>s===e.folder[i]);case"youtube":return e.kind==="youtube"&&t.artist===e.artist;case"playlist":return e.kind==="playlist"&&t.playlistId===e.playlistId}}const uf=bt({name:"ui",initialState:{},reducers:{sheetOpened(t,e){t.sheet=e.payload},sheetClosed(t){t.sheet=void 0},pageTitleShown(t,e){const{owner:s,text:i,back:r,menu:n}=e.payload,o=t.pageTitle;o?.owner===s&&o.text===i&&o.back?.label===r?.label&&o.back?.path===r?.path&&_3(o.menu,n)||(t.pageTitle=e.payload)},pageTitleGone(t,e){t.pageTitle?.owner===e.payload&&(t.pageTitle=void 0)}}}),{sheetOpened:xt,sheetClosed:et,pageTitleShown:x3,pageTitleGone:$3}=uf.actions,C3=uf.reducer;function ud(t){return t.ui.sheet}function k3(t){return t.ui.pageTitle}const v=gg({reducer:{appUpdate:tw,connection:q1,library:Sy,player:by,playerBox:n3,playlists:Fy,radio:cy,recent:Yy,saved:c3,search:p3,sync:y3,ui:C3,videos:py},middleware:t=>t().prepend(rt.middleware)}),S3=1800*1e3;function L3(){const t=()=>{document.visibilityState==="visible"&&v.dispatch(gs())};v.dispatch(gs()),document.addEventListener("visibilitychange",t),addEventListener("focus",t),setInterval(t,S3)}const _a=128,A3=new TextDecoder("windows-1252");function nr(t,e,s){const i=t.subarray(e,e+s),r=i.indexOf(0);return A3.decode(r===-1?i:i.subarray(0,r)).replace(/\s+/g," ").trim()||void 0}function E3(t){if(t.length!==_a||t[0]!==84||t[1]!==65||t[2]!==71)return;const e=nr(t,3,30),s=nr(t,33,30),i=nr(t,63,30);if(!e&&!s&&!i)return;const r=Number(nr(t,93,4)),n=t[125]===0&&t[126]!==0?t[126]:void 0;return{title:e,artist:s,album:i,year:Number.isInteger(r)&&r>0?r:void 0,trackNo:n}}const T3=4,hf=4,P3={1:[0,32,64,96,128,160,192,224,256,288,320,352,384,416,448],2:[0,32,48,56,64,80,96,112,128,160,192,224,256,320,384],3:[0,32,40,48,56,64,80,96,112,128,160,192,224,256,320]},hd=[0,8,16,24,32,40,48,56,64,80,96,112,128,144,160],R3={1:[0,32,48,56,64,80,96,112,128,144,160,176,192,224,256],2:hd,3:hd},M3={1:[44100,48e3,32e3],2:[22050,24e3,16e3],2.5:[11025,12e3,8e3]};function O3(t,e){for(let s=Math.max(0,e);s+hf<=t.length;s++)if(I3(t,s))return s}function I3(t,e){const s=pd(t,e);if(!s)return!1;let i=e+s.frameBytes;for(let r=1;r<T3;r++){const n=pd(t,i);if(!n||n.version!==s.version||n.layer!==s.layer||n.sampleRate!==s.sampleRate)return!1;i+=n.frameBytes}return!0}function pd(t,e){if(e+hf>t.length||t[e]!==255||(t[e+1]&224)!==224)return;const s=t[e+1]>>3&3,i=t[e+1]>>1&3,r=t[e+2]>>4,n=t[e+2]>>2&3,o=t[e+2]>>1&1;if(s===1||i===0||r===0||r===15||n===3)return;const a=s===3?1:s===2?2:2.5,l=4-i,d=(a===1?P3:R3)[l][r]*1e3,h=M3[a][n];return{version:a,layer:l,sampleRate:h,frameBytes:z3(a,l,d,h,o)}}function z3(t,e,s,i,r){return e===1?(Math.floor(12*s/i)+r)*4:Math.floor((e===3&&t!==1?72:144)*s/i)+r}const F3=64*1024,D3=4*1024,B3=2*1024*1024,fd=10,N3=10,V3=16;function pf(t){if(t.length<fd||t[0]!==73||t[1]!==68||t[2]!==51||((t[6]|t[7]|t[8]|t[9])&128)!==0)return;const e=t[6]<<21|t[7]<<14|t[8]<<7|t[9],s=(t[5]&V3)===0?0:N3;return fd+e+s}async function j3(t,e){if(e<=0)return{status:"missing"};let s=await t(0,Math.min(F3,e));const i=pf(s);if(i!==void 0){const n=Math.min(i+D3,e);if(n>B3)return{status:"missing"};s.length<n&&(s=mf(s,await t(s.length,n)))}let r=await U3(s,i,e);if(!K3(r)&&e>=_a){const n=E3(await t(e-_a,e));n&&(r={...r,...ff(n)})}return r&&Object.keys(r).length>0?{status:"read",tags:r}:{status:"missing"}}async function U3(t,e,s){const i=e??0,r=e===void 0?0:H3(t,e),n=r-i,o=n>0?mf(t.subarray(0,i),t.subarray(r)):t,a=await md(o,s-n);if(a)return vd(a,q3(a.format,t.length-r,s-r));if(e===void 0)return;const l=await md(t.subarray(0,e),e);return l?vd(l,0):void 0}function H3(t,e){return pf(t.subarray(e))!==void 0?e:O3(t,e)??e}async function md(t,e){try{const{parseBuffer:s}=await Uh(async()=>{const{parseBuffer:i}=await import("./core-CivFGGrM.js").then(r=>r.ax);return{parseBuffer:i}},[]);return await s(t,{mimeType:"audio/mpeg",size:e},{skipCovers:!0,skipPostHeaders:!0})}catch{return}}function vd(t,e){const{common:s}=t,i=Math.floor(e);return ff({title:Qs(s.title),artist:Qs(s.artist)??Qs(s.albumartist),album:Qs(s.album),genre:Qs(s.genre?.[0]),trackNo:Y3(s.track.no),year:gd(s.year)??gd(Number(s.date?.slice(0,4))),durationSec:i>0?i:void 0})}function q3(t,e,s){const{duration:i,bitrate:r,codecProfile:n}=t;if(i===void 0||!Number.isFinite(i))return 0;if(n?.startsWith("V")||!r||r<=0)return i;const o=Math.max(0,e)*8/r;return Math.abs(i-o)<=Math.max(1,o*.05)?Math.max(0,s)*8/r:i}function Qs(t){return t?.replace(/[\u0000-\u001f]+/g," ").replace(/\s+/g," ").trim()||void 0}function Y3(t){return t!=null&&Number.isInteger(t)&&t>0?t:void 0}function gd(t){return t!==void 0&&Number.isInteger(t)&&t>=1e3&&t<=2999?t:void 0}function K3(t){return t!==void 0&&(t.title!==void 0||t.artist!==void 0||t.album!==void 0)}function ff(t){return Object.fromEntries(Object.entries(t).filter(([,e])=>e!==void 0))}function mf(t,e){const s=new Uint8Array(t.length+e.length);return s.set(t),s.set(e,t.length),s}const wd=3,$r="tags",W3=1;function ws(t,e){return`${t}:${e}`}function vf(t){return`musicon-tags:${t}`}async function X3(t){const e=await Mh(vf(t),W3,{upgrade(s){s.createObjectStore($r)}});return new J3(e)}function G3(t){return C1(vf(t))}const yd={get:async()=>new Map,put:async()=>{},retain:async()=>{},close:()=>{}};class J3{constructor(e){this._db=e}async get(e){const s=new Map;if(e.length===0)return s;const i=this._db.transaction($r),r=await Promise.all(e.map(n=>i.store.get(n)));return await i.done,e.forEach((n,o)=>{const a=r[o];a?.parser===wd&&s.set(n,a.outcome)}),s}async put(e){if(e.length===0)return;const s=this._db.transaction($r,"readwrite");for(const[i,r]of e){const n={parser:wd,outcome:r};s.store.put(n,i)}await s.done}async retain(e){const s=this._db.transaction($r,"readwrite");for(let i=await s.store.openKeyCursor();i;i=await i.continue())e.has(String(i.key))||s.store.delete(i.key);await s.done}close(){this._db.close()}}class Z3{constructor(e){this._waiting=[],this._known=new Set,this._running=0,this._results=[],this._generation=0,this._options=e}get size(){return this._waiting.length+this._running}enqueue(e){for(const s of e){const i=ws(s.id,s.rev);this._known.has(i)||(this._known.add(i),this._waiting.push(s))}this._pump()}prioritize(e){const s=this._waiting.findIndex(i=>i.id===e);s>0&&this._waiting.unshift(...this._waiting.splice(s,1))}reset(){this._generation++,this._waiting.length=0,this._known.clear(),this._results=[],this._running=0,clearTimeout(this._timer),this._timer=void 0}_pump(){for(;this._running<this._options.concurrency;){const e=this._waiting.shift();if(!e)return;this._running++,this._run(e,this._generation)}}async _run(e,s){let i;try{i=await this._options.read(e)}catch(r){i={status:"failed",reason:ve(r)?r.code:"unexpected"}}s===this._generation&&(this._running--,this._known.delete(ws(e.id,e.rev)),this._results.push({id:e.id,rev:e.rev,outcome:i}),this._pump(),this._scheduleFlush())}_scheduleFlush(){if(this._running===0&&this._waiting.length===0){this._flush();return}this._timer??=setTimeout(()=>this._flush(),this._options.flushMs)}_flush(){if(clearTimeout(this._timer),this._timer=void 0,this._results.length===0)return;const e=this._results;this._results=[];try{this._options.deliver(e)}catch(s){J.error("Handing over tag results failed.",{message:s instanceof Error?s.message:String(s)})}}}const Q3=4,tb=250;class eb{constructor(e){this._generation=0,this._deps=e,this._queue=new Z3({concurrency:Q3,flushMs:tb,read:e.read,deliver:s=>{e.deliver(s),this._remember(s)}})}setAccount(e){e!==this._accountId&&(this._drop(),this._accountId=e)}async handleListed(e){if(e.length===0)return;const s=this._generation,r=await(await this._openCache()).get(e.map(a=>ws(a.id,a.rev))).catch(()=>new Map);if(s!==this._generation)return;const n=[],o=[];for(const a of e){const l=r.get(ws(a.id,a.rev));l?n.push({id:a.id,rev:a.rev,outcome:l}):o.push(a)}n.length>0&&this._deps.deliver(n),this._queue.enqueue(o)}prioritize(e){this._queue.prioritize(e)}async prune(e){try{await(await this._openCache()).retain(e)}catch(s){J.warn("Pruning the tag cache failed.",{message:or(s)})}}stop(){this._drop()}async forget(){const e=this._accountId;if(this._drop(),this._accountId=void 0,!!e)try{await this._deps.deleteCache(e)}catch(s){J.warn("Deleting the tag cache failed.",{message:or(s)})}}_drop(){this._generation++,this._queue.reset();const e=this._cache;this._cache=void 0,e?.then(s=>s.close())}_openCache(){const e=this._accountId;return e?(this._cache??=this._deps.openCache(e).catch(s=>(J.warn("Tags can't be kept between visits: the browser's storage isn't available.",{message:or(s)}),yd)),this._cache):Promise.resolve(yd)}async _remember(e){const s=[];for(const{id:i,rev:r,outcome:n}of e)n.status!=="failed"&&s.push([ws(i,r),n]);try{await(await this._openCache()).put(s)}catch(i){J.warn("Saving tags to the cache failed.",{message:or(i)})}}}function or(t){return t instanceof Error?t.message:String(t)}const bd=new Set;function sb(t,e){bd.has(t)||(bd.add(t),J.warn("Reading a file's tags failed; the files that fail the same way are not logged again.",{code:t,message:e instanceof Error?e.message:String(e)}))}async function ib(t){try{return await j3((e,s)=>Ae("dropbox").readRange(t.id,e,s),t.size)}catch(e){const s=ve(e)?e.code:"unexpected";return sb(s,e),s==="auth-revoked"&&v.getState().connection.status==="connected"&&v.dispatch(Wt(s)),{status:"failed",reason:s}}}function _d(t){return t.filter(e=>e.tagStatus==="pending").map(e=>({id:e.id,rev:e.rev,size:e.size}))}function rb(){const t=rt.startListening.withTypes(),e=new eb({openCache:X3,deleteCache:G3,read:ib,deliver:s=>v.dispatch(Pp(s))});e.setAccount(v.getState().connection.account?.accountId),t({actionCreator:vs.fulfilled,effect:s=>e.setAccount(s.payload?.accountId)}),t({actionCreator:He.fulfilled,effect:s=>e.setAccount(s.payload.accountId)}),t({actionCreator:Tp,effect:(s,i)=>{const{entities:r}=i.getState().library.tracks,n=s.payload.flatMap(o=>r[o.id]??[]);e.handleListed(_d(n))}}),t({actionCreator:ne.fulfilled,effect:(s,i)=>{const r=i.getState();e.prune(new Set(Cs(r).map(n=>ws(n.id,n.rev)))),Op(r).failed>0&&i.dispatch(ba())}}),t({actionCreator:ba,effect:(s,i)=>void e.handleListed(_d(Cs(i.getState())))}),t({actionCreator:Ft.pending,effect:s=>e.prioritize(s.meta.arg.trackId)}),t({actionCreator:ut.pending,effect:()=>void e.forget()}),t({actionCreator:Wt,effect:()=>e.stop()})}const nb=3,ob=N([Us,js],(t,e)=>{if(!e)return{};const s=t.nodes.get(e.folderKey)?.tracks??[],i=s.findIndex(r=>r.id===e.id);return i===-1?{}:{previous:s[i-1],next:s[i+1]}});function ab(t){const{currentTrackId:e,currentStationRef:s,currentVideoRef:i}=t.player;return e===void 0?s??i:ht(e)}function lb(t){const{context:e,shuffle:s}=t.player;switch(e?.kind){case void 0:return;case"list":return e.refs;case"shuffle":return s?.refs;case"playlist":return Bt(t,e.playlistId)?.entries.map(i=>i.ref)}}function xd(t,e,s,i){for(let r=s;r>=0&&r<e.length;r+=i)if(nt(t,e[r]).available)return e[r]}function gf(t){const e=ab(t);if(e===void 0)return{};const s=lb(t),i=s?.indexOf(e)??-1;if(s&&i!==-1)return{previous:xd(t,s,i-1,-1),next:xd(t,s,i+1,1)};const{previous:r,next:n}=ob(t);return{previous:r&&ht(r.id),next:n&&ht(n.id)}}let ar={};function Hs(t){const e=gf(t);return(e.previous!==ar.previous||e.next!==ar.next)&&(ar=e),ar}async function $d(t){const{next:e}=Hs(t),s=e===void 0?void 0:Y(e),i=s?.kind==="track"?t.library.tracks.entities[s.id]:void 0;if(i)try{await Tn().resolvePlaybackUrl(i)}catch(r){J.warn("The next track’s link could not be fetched ahead",{reason:r instanceof Error?r.name:String(r)})}}function cb(t,e){return t.player.status==="playing"&&Cd(t)!==Cd(e)}function Cd(t){const{next:e}=gf(t),s=e===void 0?void 0:Y(e),i=s?.kind==="track"?t.library.tracks.entities[s.id]?.rev:void 0;return i===void 0?e:`${e}@${i}`}const wi=U("player/next",async(t,{getState:e,dispatch:s})=>{const{next:i}=Hs(e());i&&await s(mi({ref:i}))}),Bn=U("player/previous",async(t,{getState:e,dispatch:s})=>{const i=e(),{previous:r}=Hs(i);if(i.player.currentStationRef){r&&await s(mi({ref:r}));return}const{position:n,status:o,currentVideoRef:a}=i.player;if(r&&n<=nb){await s(mi({ref:r}));return}if(a){const d=Ct();d.seek(0),o==="ended"&&d.play();return}const l=st();l.seek(0),o==="ended"&&await l.play()}),db="input, textarea, select, button, a, [role=button], [contenteditable], wa-input, wa-slider, wa-button, wa-radio-group";function ub(t){document.addEventListener("keydown",e=>{if(e.key!==" "||e.repeat||!t.hasTrack())return;const s=e.composedPath()[0];s instanceof Element&&s.closest(db)||(e.preventDefault(),t.toggle())})}const hb={unavailable:"video-unavailable","embedding-blocked":"video-embedding-blocked","playback-failed":"playback-failed"};function pb(t){const e=rt.startListening.withTypes(),s=()=>v.getState().player.currentVideoRef===void 0;Dw({statusChanged:r=>{s()&&v.dispatch(ze(r))},positionChanged:r=>{s()&&v.dispatch(xr(r))},durationChanged:r=>{const{currentTrackId:n}=v.getState().player;n&&v.dispatch(wa({trackId:n,seconds:r}))},volumeChanged:(r,n)=>v.dispatch(Ao({volume:r,muted:n})),failed:()=>{s()&&v.dispatch(Co())}},t,{statusChanged:r=>v.dispatch(ze(r)),positionChanged:r=>v.dispatch(xr(r)),durationChanged:r=>v.dispatch(vy(r)),failed:r=>v.dispatch(gy(hb[r]))}),v.dispatch(Ao(t)),Ct().setVolume(t.volume,t.muted),e({actionCreator:Ao,effect:r=>Ct().setVolume(r.payload.volume,r.payload.muted)}),e({actionCreator:xl,effect:(r,n)=>{n.getOriginalState().player.currentVideoRef===Fi(r.payload)&&Ct().stop()}}),e({matcher:$t(Ft.pending,Dt.pending),effect:()=>Ct().stop()});const i={play:()=>void v.dispatch(wp()),pause:()=>void v.dispatch(gp()),seekTo:r=>void v.dispatch(va(r)),previous:()=>void v.dispatch(Bn()),next:()=>void v.dispatch(wi())};id(i),e({matcher:$t(ze,wa,va.fulfilled,In.fulfilled),effect:()=>hw(v.getState().player)}),ub({hasTrack:()=>Ap(v.getState()),toggle:()=>void v.dispatch(zn())}),e({actionCreator:ze,effect:(r,n)=>{r.payload==="playing"&&(id(i),$d(n.getState()))}}),e({predicate:(r,n,o)=>!xr.match(r)&&cb(n,o),effect:(r,n)=>void $d(n.getState())}),e({actionCreator:ze,effect:(r,n)=>{r.payload==="ended"&&(n.getState().player.currentStationRef?v.dispatch(Co()):v.dispatch(wi()))}}),e({matcher:$t(Dt.pending,ze,ya),effect:async(r,n)=>{if(n.cancelActiveListeners(),ya.match(r))return;const o=l=>l.player.currentStationRef!==void 0&&l.player.status==="loading";if(!o(n.getState()))return;await n.condition((l,d)=>!o(d),Nw)||v.dispatch(Co())}}),e({matcher:$t(ut.fulfilled,ut.rejected,Wt),effect:(r,n)=>{const{currentStationRef:o,currentVideoRef:a}=n.getState().player;!o&&!a&&st().stop(),Tn().clear()}})}async function fb(t){return await t.get("settings","box-corner")==="top"?"top":"bottom"}async function wf(t,e){await t.put("settings",e,"box-corner")}function mb(t){const e=rt.startListening.withTypes();v.dispatch(rf(t)),e({actionCreator:Ll,effect:s=>void St("The player box’s corner",i=>wf(i,s.payload))})}const vb=5;function gb(t){const{currentTrackId:e,currentStationRef:s,currentVideoRef:i,context:r,status:n,position:o,duration:a}=t,l=e===void 0?s??i:ht(e);if(l===void 0)return;const d=s!==void 0;return{ref:l,...r?{context:r}:{},position:d||n==="ended"?0:o,...!d&&a!==void 0?{duration:a}:{}}}function wb(t,e){return t===void 0||e===void 0?t!==e:t.ref!==e.ref||t.context!==e.context||t.duration!==e.duration||Math.abs(t.position-e.position)>=vb}async function yb(t){const e=await t.get("settings","resume-point");return _b(e)?e:void 0}async function bb(t,e){e===void 0?await t.delete("settings","resume-point"):await t.put("settings",e,"resume-point")}function _b(t){if(typeof t!="object"||t===null)return!1;const{ref:e,context:s,position:i,duration:r}=t;return typeof e=="string"&&Y(e)!==void 0&&typeof i=="number"&&Number.isFinite(i)&&i>=0&&(r===void 0||typeof r=="number"&&Number.isFinite(r)&&r>0)&&(s===void 0||yf(s))}function yf(t){if(typeof t!="object"||t===null)return!1;const e=t;return e.kind==="playlist"?typeof e.playlistId=="string":e.kind==="shuffle"?!0:e.kind==="list"&&Array.isArray(e.refs)&&e.refs.every(s=>typeof s=="string")}function xb(t){const e=rt.startListening.withTypes();let s=t&&bf(v.getState(),t)?t:void 0;s&&v.dispatch(wy(s));const i=n=>{St("Where playback stopped",o=>bb(o,n)),s=n};e({predicate:(n,o,a)=>o.player!==a.player,effect:(n,o)=>{const{player:a}=o.getState(),l=kd(o.getState());(a.status!==o.getOriginalState().player.status||wb(s,l))&&i(l)}});const r=()=>i(kd(v.getState()));addEventListener("pagehide",r),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&r()})}function bf(t,e){return!ii(e.ref)||dy(t,e.ref)}function kd(t){const e=gb(t.player);return e&&bf(t,e)?e:void 0}function _f(t){const e=Y(t)?.kind;return e==="track"||e==="video"}function xf(t,e,s=Math.random){const i=[...new Set(t)].filter(r=>r!==e&&_f(r));for(let r=i.length-1;r>0;r--){const n=Math.floor(s()*(r+1));[i[r],i[n]]=[i[n],i[r]]}return e===void 0?i:[e,...i]}async function $b(t){const e=await t.get("settings","shuffle");return kb(e)?e:void 0}async function Cb(t,e){e===void 0?await t.delete("settings","shuffle"):await t.put("settings",e,"shuffle")}function kb(t){if(typeof t!="object"||t===null)return!1;const{id:e,refs:s,from:i}=t;return typeof e=="string"&&Array.isArray(s)&&s.every(r=>typeof r=="string"&&_f(r))&&(i===void 0||yf(i)&&i.kind!=="shuffle")}function Sb(t){const{currentTrackId:e,currentVideoRef:s,context:i}=t.player,r=e===void 0?s:ht(e);if(r!==void 0)switch(i?.kind){case"shuffle":return;case"list":return{ref:r,refs:i.refs,from:i};case"playlist":return{ref:r,refs:Bt(t,i.playlistId)?.entries.map(n=>n.ref)??[r],from:i};case void 0:{const n=e===void 0?void 0:t.library.tracks.entities[e],o=n&&Us(t).nodes.get(n.folderKey)?.tracks;return{ref:r,refs:o?o.map(a=>ht(a.id)):[r]}}}}function Lb({ref:t,refs:e,from:s}){return{id:Fs(),refs:xf(e,t),...s?{from:s}:{}}}const Ab=U("player/shufflePlay",async({refs:t,from:e},{getState:s,dispatch:i})=>{const r=xf(t),n=r.find(o=>nt(s(),o).available);n!==void 0&&(i($p({id:Fs(),refs:r,...e?{from:e}:{}})),await i(mi({ref:n,context:{kind:"shuffle"}})))}),$f=U("player/turnShuffleOn",async(t,{getState:e,dispatch:s})=>{const i=Sb(e());i&&s($p(Lb(i)))});function Eb(t){const e=rt.startListening.withTypes();t&&v.dispatch(yy(t)),e({predicate:(i,r,n)=>r.player.shuffle!==n.player.shuffle,effect:(i,r)=>{const{shuffle:n}=r.getState().player;St("The shuffle",o=>Cb(o,n))}});const s=(i,r)=>{i===void 0||i?.kind==="shuffle"||!r.getState().player.shuffle||r.dispatch($f())};e({actionCreator:Ft.pending,effect:(i,r)=>s(i.meta.arg.context,r)}),e({actionCreator:_e.pending,effect:(i,r)=>s(i.meta.arg.context,r)})}async function Tb(t){return(await t.getAll("stations")).flatMap(s=>Cf(s)??[]).sort((s,i)=>(s.addedAt??0)-(i.addedAt??0)||s.id.localeCompare(i.id))}function Pb(t,e,s){return An(t,"stations",e,s,i=>i.id)}const he=t=>typeof t=="string"&&t!=="";function Cf(t){if(typeof t!="object"||t===null)return;const{id:e,name:s,streams:i,isHls:r,source:n,directoryId:o,country:a,tags:l,language:d,codec:h,bitrate:u,homepage:g,addedAt:f,favorite:w}=t;if(!(!he(e)||typeof s!="string"||typeof r!="boolean")&&!(!Array.isArray(i)||i.length===0||!i.every(he))&&!(n!=="directory"&&n!=="link")&&!(typeof f!="number"||!Number.isFinite(f)))return{id:e,name:s,streams:i,isHls:r,source:n,...he(o)?{directoryId:o}:{},...he(a)?{country:a}:{},tags:Array.isArray(l)?l.filter(he):[],...he(d)?{language:d}:{},...he(h)?{codec:h}:{},...typeof u=="number"&&u>0?{bitrate:u}:{},...he(g)?{homepage:g}:{},addedAt:f,...w===!0?{favorite:w}:{}}}function Rb(t){const e=rt.startListening.withTypes();v.dispatch(ap(t)),e({predicate:(s,i,r)=>i.radio.stations!==r.radio.stations,effect:(s,i)=>{const r=i.getOriginalState().radio.stations,n=i.getState().radio.stations;St("Stations",o=>Pb(o,r,n))}}),e({actionCreator:_l,effect:(s,i)=>{i.getOriginalState().player.currentStationRef===zi(s.payload)&&st().stop()}}),e({predicate:(s,i,r)=>i.player.status!==r.player.status&&i.player.currentStationRef!==void 0,effect:(s,i)=>{const r=i.getState(),{player:n,radio:o}=r,a=Y(n.currentStationRef??"");a?.kind==="station"&&(n.status==="playing"?i.dispatch(oy(a.id)):n.status==="error"&&!o.played.includes(a.id)&&!On(r,a.id)&&i.dispatch(cp(a.id)))}})}async function Mb(t){const s=(await t.getAll("playlists")).flatMap(n=>kf(n)??[]),i=s.find(n=>n.id===ae)??Bi(),r=s.filter(n=>n!==i).sort((n,o)=>n.createdAt-o.createdAt||n.id.localeCompare(o.id));return[i,...r]}function Ob(t,e,s){return An(t,"playlists",e,s,i=>i.id)}function kf(t){if(typeof t!="object"||t===null)return;const{id:e,name:s,createdAt:i,entries:r}=t;if(typeof e!="string"||e===""||typeof i!="number"||!Number.isFinite(i)||e!==ae&&(typeof s!="string"||s.trim()===""))return;const n=new Set,o=[];for(const a of Array.isArray(r)?r:[]){const l=Ib(a);!l||n.has(l.ref)||(n.add(l.ref),o.push(l))}return{id:e,name:e===ae?"Favorites":s.trim(),createdAt:i,entries:o}}function Ib(t){if(typeof t!="object"||t===null)return;const{ref:e,addedAt:s,snapshot:i}=t;if(typeof e!="string"||Y(e)===void 0||!Ni(e)||typeof s!="number"||!Number.isFinite(s))return;const r=zb(i);return r?{ref:e,addedAt:s,snapshot:r}:void 0}function zb(t){if(typeof t!="object"||t===null)return;const{kind:e,title:s,subtitle:i}=t;if(!(e!=="track"&&e!=="video"||typeof s!="string"||typeof i!="string"))return{kind:e,title:s,subtitle:i}}function Fb(t){const e=rt.startListening.withTypes();v.dispatch(zp(t)),e({predicate:(s,i,r)=>i.playlists.playlists!==r.playlists.playlists,effect:(s,i)=>{const r=i.getOriginalState().playlists.playlists,n=i.getState().playlists.playlists;St("Playlists",o=>Ob(o,r,n))}}),e({matcher:$t(ne.fulfilled,Pp),effect:(s,i)=>{const r=By(i.getState());r.some(({ref:o,snapshot:a})=>i.getState().playlists.playlists.some(l=>l.entries.some(d=>d.ref===o&&(d.snapshot.kind!==a.kind||d.snapshot.title!==a.title||d.snapshot.subtitle!==a.subtitle))))&&i.dispatch(Bp(r))}})}const Db=15,Bb=30;class Nb{constructor(e){this._events=e}load(e,s,i=Db){this._stopClock(),!(s&&this._session?.itemId===e)&&this._begin(e,i*1e3)}setPlaying(e){const s=this._session;if(s){if(!e){this._stopClock();return}s.finished&&this._begin(s.itemId,s.countAfterMs),this._startClock()}}finish(e){const s=this._session;s&&(this._stopClock(),s.finished=!0,!s.counted&&e!==void 0&&e*1e3<s.countAfterMs&&this._count(s))}reset(){this._stopClock(),this._session=void 0}_begin(e,s){this._session={itemId:e,countAfterMs:s,listenedMs:0,counted:!1,finished:!1},this._events.started(e,Date.now())}_startClock(){const e=this._session;if(!e||e.playingSince!==void 0||(e.playingSince=performance.now(),e.counted))return;const s=Math.max(0,e.countAfterMs-e.listenedMs);e.timer=setTimeout(()=>this._count(e),s)}_stopClock(){const e=this._session;e&&(clearTimeout(e.timer),e.timer=void 0,e.playingSince!==void 0&&(e.listenedMs+=Math.max(0,performance.now()-e.playingSince),e.playingSince=void 0))}_count(e){e!==this._session||e.counted||(e.counted=!0,clearTimeout(e.timer),e.timer=void 0,this._events.counted())}}function Vb(t){const e=rt.startListening.withTypes();v.dispatch(Hp(t));const s=new Nb({started:(i,r)=>v.dispatch(Hy({ref:i,startedAt:r})),counted:()=>v.dispatch(qy())});e({actionCreator:Ft.pending,effect:i=>{const{trackId:r,startAt:n,retry:o}=i.meta.arg;s.load(ht(r),o===!0||n!==void 0)}}),e({predicate:(i,r,n)=>r.player.status!==n.player.status,effect:(i,r)=>{const{status:n,duration:o,currentStationRef:a}=r.getState().player;n==="ended"&&!a?s.finish(o):s.setPlaying(n==="playing")}}),e({actionCreator:Dt.pending,effect:i=>{const{ref:r,retry:n}=i.meta.arg;s.load(r,n===!0,Bb)}}),e({actionCreator:_e.pending,effect:i=>{const{ref:r,startAt:n}=i.meta.arg;s.load(r,n!==void 0)}}),e({matcher:$t(ut.fulfilled,ut.rejected,Wt),effect:(i,r)=>{const{currentStationRef:n,currentVideoRef:o}=r.getState().player;!n&&!o&&s.reset()}}),e({predicate:(i,r,n)=>r.recent.plays!==n.recent.plays,effect:(i,r)=>{const n=r.getOriginalState().recent.plays,o=r.getState().recent.plays;St("Recent plays",a=>jy(a,n,o))}})}async function jb(t){return(await t.getAll("videos")).flatMap(s=>Sf(s)??[]).sort((s,i)=>s.addedAt-i.addedAt||s.id.localeCompare(i.id))}function Ub(t,e,s){return An(t,"videos",e,s,i=>i.id)}function Sf(t){if(!Hb(t))return;const{id:e,title:s,artist:i,channel:r,addedAt:n}=t;return{id:e,title:s,...i!==void 0?{artist:i}:{},channel:r,addedAt:n}}function Hb(t){if(typeof t!="object"||t===null)return!1;const{id:e,title:s,artist:i,channel:r,addedAt:n}=t;return typeof e=="string"&&/^[A-Za-z0-9_-]{11}$/.test(e)&&typeof s=="string"&&s!==""&&(i===void 0||typeof i=="string")&&typeof r=="string"&&typeof n=="number"&&Number.isFinite(n)}function qb(t){const e=rt.startListening.withTypes();v.dispatch(hp(t)),e({predicate:(s,i,r)=>i.videos.videos!==r.videos.videos,effect:(s,i)=>{const r=i.getOriginalState().videos.videos,n=i.getState().videos.videos;St("Videos",o=>Ub(o,r,n))}})}const Al=["playlists","stations","videos","plays","settings"],Yb=(t,e)=>{const[s,i]=t.changedAt>e.changedAt?[t,e]:[e,t],r=s.value,n=new Set(r.entries.map(a=>a.ref)),o=[...r.entries,...i.value.entries.filter(a=>!n.has(a.ref))];return gt(r)&&o.sort((a,l)=>l.addedAt-a.addedAt),{value:{...r,entries:o},changedAt:s.changedAt}},lr=(t,e)=>(s,i)=>{const r=t(i);return r!==void 0&&e(r)===s?r:void 0},Sd={theme:t=>t==="system"||t==="dark"||t==="light"?t:void 0,volume:Wh,"box-corner":t=>t==="top"||t==="bottom"?t:void 0},cr={playlists:{kind:"playlists",file:"playlists.json",readValue:lr(kf,t=>t.id),combine:Yb},stations:{kind:"stations",file:"stations.json",readValue:lr(Cf,t=>t.id)},videos:{kind:"videos",file:"videos.json",readValue:lr(Sf,t=>t.id)},plays:{kind:"plays",file:"history.json",readValue:lr(jp,El),trim:Kb},settings:{kind:"settings",file:"settings.json",readValue:(t,e)=>Object.hasOwn(Sd,t)?Sd[t](e):void 0}};function Kb(t){if(t.size<=gi)return t;const e=[...t].sort(([,s],[,i])=>s.value.playedAt-i.value.playedAt).slice(-gi);return new Map(e)}function El(t){return String(t.playedAt)}function dr(t,e){return new Map(t.map(s=>[e(s),s]))}function Wb(t){const e=[...t.values()],s=e.find(r=>r.id===ae)??Bi(),i=e.filter(r=>r!==s).sort((r,n)=>r.createdAt-n.createdAt||r.id.localeCompare(n.id));return[s,...i]}function Xb(t){return[...t.values()].sort((e,s)=>(e.addedAt??0)-(s.addedAt??0)||e.id.localeCompare(s.id))}function Gb(t){return[...t.values()].sort((e,s)=>e.addedAt-s.addedAt||e.id.localeCompare(s.id))}function Jb(t){return[...t.values()].sort((e,s)=>e.playedAt-s.playedAt).slice(-gi)}function Zb(t){return new Map(Object.entries(t))}function Qb(t){return new Map([...t].map(([e,s])=>[e,s.value]))}function Lf(){return{playlists:{},stations:{},videos:{},plays:{},settings:{}}}async function t4(t){const e=new Map;for(const s of Al){const i=await t.loadBase(s);i&&e.set(s,i)}return{bases:e,changes:await t.loadChangeTimes()}}function e4(t,e){const s=new Map(t.bases);return{loadBase:async i=>s.get(i),async saveBase(i,r){s.set(i,r),await e.saveBase(i,r)},loadChangeTimes:()=>e.loadChangeTimes(),saveChangeTimes:i=>e.saveChangeTimes(i)}}const Ld="changed",Ad=t=>`base:${t}`;function Af(t){return{async loadBase(e){return s4(await(await t()).get("sync",Ad(e)))},async saveBase(e,s){const i={accountId:s.accountId,...s.rev!==void 0?{rev:s.rev}:{},records:Object.fromEntries(s.records)};await(await t()).put("sync",i,Ad(e))},async loadChangeTimes(){return i4(await(await t()).get("sync",Ld))},async saveChangeTimes(e){await(await t()).put("sync",e,Ld)}}}function s4(t){if(typeof t!="object"||t===null)return;const{accountId:e,rev:s,records:i}=t;if(typeof e!="string"||s!==void 0&&typeof s!="string"||typeof i!="object"||i===null)return;const r=new Map;for(const[n,o]of Object.entries(i)){const{value:a,changedAt:l}=typeof o=="object"&&o!==null?o:{};a!==void 0&&typeof l=="number"&&r.set(n,{value:a,changedAt:l})}return{accountId:e,...s!==void 0?{rev:s}:{},records:r}}function i4(t){const e=Lf();if(typeof t!="object"||t===null)return e;for(const s of Al){const i=t[s];if(!(typeof i!="object"||i===null))for(const[r,n]of Object.entries(i))typeof n=="number"&&Number.isFinite(n)&&(e[s][r]=n)}return e}async function r4(){try{const t=await Ln(),[e,s,i,r,n,o,a,l,d]=await Promise.all([Mb(t),Tb(t),jb(t),Vy(t),yb(t),$b(t),Kh(t),fb(t),t4(Af(async()=>t))]);return{playlists:e,stations:s,videos:i,plays:r,...n?{resumePoint:n}:{},...o?{shuffle:o}:{},volume:a,boxCorner:l,sync:d}}catch(t){return J.warn("What this device keeps could not be read; starting without it",{reason:t instanceof Error?t.name:String(t)}),{playlists:[Bi()],stations:[],videos:[],plays:[],volume:Yh,boxCorner:"bottom",sync:{bases:new Map,changes:Lf()}}}}class n4{constructor(e,s){this._times=e,this._save=s}note(e,s,i){let r=!1;for(const n of s)this._times[e][n]=i,r=!0;r&&this._save(this._times)}snapshot(e){return{...this._times[e]}}synced(e,s){let i=!1;for(const[r,n]of Object.entries(s))this._times[e][r]===n&&(delete this._times[e][r],i=!0);i&&this._save(this._times)}}function o4(t,e,s,i){const r=new Map;for(const n of new Set([...t.keys(),...e.keys(),...s.keys()])){const o=a4(t.get(n),e.get(n),s.get(n),i);o&&r.set(n,o)}return r}function a4(t,e,s,i){return Eo(e,s)||Eo(e,t)?s:Eo(s,t)?e:e?s?!t&&i?i(e,s):e.changedAt>s.changedAt?e:s:e:s}function Eo(t,e){return!t||!e?t===e:Nn(t.value,e.value)}function To(t,e){if(t.size!==e.size)return!1;for(const[s,i]of t){const r=e.get(s);if(!r||!Nn(i.value,r.value))return!1}return!0}function Nn(t,e){return Ed(t)===Ed(e)}function Ed(t){return JSON.stringify(t,(e,s)=>{if(typeof s!="object"||s===null||Array.isArray(s))return s;const i={};for(const r of Object.keys(s).sort())i[r]=s[r];return i})}const xa=1;class $a extends Error{constructor(){super(...arguments),this.name="SyncFileError"}}function l4(t){const e={};for(const s of[...t.keys()].sort())e[s]=t.get(s);return JSON.stringify({format:xa,records:e})}function c4(t,e){let s;try{s=JSON.parse(t)}catch(o){throw new $a("The file isn’t JSON.",{cause:o})}const{format:i,records:r}=typeof s=="object"&&s!==null?s:{};if(i!==xa)throw new $a(`The file is in format ${String(i)}, not ${xa}.`);const n=new Map;if(typeof r!="object"||r===null)return n;for(const[o,a]of Object.entries(r)){if(typeof a!="object"||a===null)continue;const{value:l,changedAt:d}=a;if(typeof d!="number"||!Number.isFinite(d))continue;const h=e(o,l);h!==void 0&&n.set(o,{value:h,changedAt:d})}return n}const d4=2e3,u4=3,Td=15e3,h4=5*6e4;class p4{constructor(e){this._abort=new AbortController,this._queue=Promise.resolve(),this._pending=new Map,this._merged=new Map,this._left=new Set,this._deps=e}get stopped(){return this._abort.signal.aborted}start(){this._watch()}stop(){this._abort.abort();for(const e of this._pending.values())e();this._pending.clear()}changed(e){this.stopped||(this._pending.get(e)?.(),this._pending.set(e,this._deps.schedule(d4,()=>{this._pending.delete(e),this._push(e)})))}flush(){for(const[e,s]of[...this._pending])s(),this._pending.delete(e),this._push(e)}refresh(){this._enqueue(()=>this._refresh()).catch(e=>this._failed(e))}async idle(){let e;do e=this._queue,await e;while(e!==this._queue)}_push(e){this._enqueue(async()=>{if(this.stopped)return;const s=await this._base(e);await this._syncChanged(e,s?.rev,s),this._report()}).catch(s=>this._failed(s))}async _refresh(){if(this.stopped)return;const e=await this._deps.provider.listDataFolder();for(const s of Al){if(this.stopped)return;try{await this._syncChanged(s,e.revisions.get(cr[s].file),await this._base(s)),this._left.delete(s)}catch(i){if(!(i instanceof $a||i instanceof ea))throw i;J.warn(`Sync left ${cr[s].file} for now`,{reason:i.message}),this._left.add(s)}}if(!this.stopped)return this._report(),e.cursor}async _syncChanged(e,s,i){if(i&&i.rev===s){const r=this._deps.changes.snapshot(e);if(To(this._localRecords(e,r,i),i.records)){this._deps.changes.synced(e,r);return}}await this._sync(e,s)}async _sync(e,s){const i=cr[e];let r=s,n;for(let o=1;;o++){const a=await this._base(e),l=r===void 0?new Map:r===a?.rev?a.records:await this._read(e,r);if(this.stopped)return;const d=r===void 0?void 0:n??a?.records,h=this._deps.changes.snapshot(e),u=this._localRecords(e,h,a),g=[...u].filter(([y,b])=>!d?.has(y)&&l.has(y)&&!Nn(b.value,l.get(y)?.value)).map(([y])=>y);let f=o4(d??new Map,u,l,i.combine);i.trim&&(f=i.trim(f)),this._merged.set(e,f),To(f,u)||this._deps.adapters[e].apply(Qb(f));let w=r;if(r===void 0?f.size>0:!To(f,l))try{w=await this._deps.provider.writeDataFile(i.file,l4(f),r)}catch(y){if(!(y instanceof ea)||o===u4)throw y;n=new Map(l);for(const b of g)n.delete(b);r=(await this._deps.provider.listDataFolder()).revisions.get(i.file);continue}await this._deps.store.saveBase(e,{accountId:this._deps.accountId,...w!==void 0?{rev:w}:{},records:f}),this._deps.changes.synced(e,h);return}}_localRecords(e,s,i){const r=this._merged.get(e)??i?.records,n=new Map;for(const[o,a]of this._deps.adapters[e].values())n.set(o,{value:a,changedAt:s[o]??r?.get(o)?.changedAt??0});return n}async _read(e,s){return c4(await this._deps.provider.readDataFile(s),cr[e].readValue)}async _base(e){const s=await this._deps.store.loadBase(e);return s?.accountId===this._deps.accountId?s:void 0}async _watch(){const e=this._abort.signal;let s=Td,i;for(;!this.stopped;)try{if(i??=await this._enqueue(()=>this._refresh()),i===void 0)return;const r=await this._deps.provider.waitForDataChange(i,e);r.changed&&(i=void 0),s=Td,r.backoffSeconds>0&&await this._deps.sleep(r.backoffSeconds*1e3,e)}catch(r){if(this._failed(r),this.stopped)return;i=void 0,await this._deps.sleep(s,e),s=Math.min(s*2,h4)}}_enqueue(e){const s=this._queue.then(e);return this._queue=s.catch(()=>{}),s}_report(){this.stopped||(this._left.size>0?this._deps.failed():this._deps.synced())}_failed(e){if(!this.stopped){if(ve(e,"auth-revoked")||ve(e,"missing-scope")){this.stop(),this._deps.lost(e.code);return}J.warn("Sync with Dropbox failed; it tries again later",{reason:e instanceof Error?e.message:String(e)}),this._deps.failed()}}}function f4(t,e){const s=rt.startListening.withTypes(),i=Af(Ln),r=e4(t,i),n=new n4(t.changes,u=>void St("What changed since the last sync",()=>i.saveChangeTimes(u)));let o;const a=(u,g)=>{n.note(u,g,Date.now()),o?.changed(u)};ur("playlists",u=>u.playlists.playlists,u=>u.id,$t(zp,Fp,Bp),a),ur("stations",u=>u.radio.stations,u=>u.id,$t(ap,lp),a),ur("videos",u=>u.videos.videos,u=>u.id,$t(hp,pp),a),ur("plays",u=>u.recent.plays,El,$t(Hp,qp),a),km(()=>a("settings",["theme"]));const l={chosen:e};s({actionCreator:yp.pending,effect:u=>{l.chosen={volume:u.meta.arg,muted:!1},a("settings",["volume"])}}),s({actionCreator:bp.pending,effect:(u,g)=>{l.chosen={volume:l.chosen.volume,muted:!g.getState().player.muted},a("settings",["volume"])}}),s({actionCreator:Ll,effect:()=>a("settings",["box-corner"])});const d=()=>{const{connection:u,saved:g}=v.getState();o||u.status!=="connected"||!u.account||!g.restored||(o=new p4({provider:Ae("dropbox"),store:r,changes:n,adapters:m4(l),accountId:u.account.accountId,lost:f=>v.dispatch(Wt(f)),synced:()=>v.dispatch(g3(Date.now())),failed:()=>v.dispatch(w3()),schedule:(f,w)=>{const y=setTimeout(w,f);return()=>clearTimeout(y)},sleep:(f,w)=>new Promise(y=>{const b=setTimeout(y,f);w.addEventListener("abort",()=>{clearTimeout(b),y()},{once:!0})})}),v.dispatch(m3()),o.start())},h=()=>{o&&(o.stop(),o=void 0,v.dispatch(v3()))};s({predicate:(u,g,f)=>g.connection.status!==f.connection.status||g.saved.restored!==f.saved.restored,effect:(u,g)=>{g.getState().connection.status==="connected"?d():h()}}),d(),s({actionCreator:df,effect:()=>o?.refresh()}),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"?o?.refresh():o?.flush()})}function ur(t,e,s,i,r){rt.startListening.withTypes()({predicate:(n,o,a)=>e(o)!==e(a)&&!i(n),effect:(n,o)=>{const a=new Map(e(o.getOriginalState()).map(u=>[s(u),u])),l=e(o.getState()),d=new Set(l.filter(u=>a.get(s(u))!==u).map(s)),h=new Set(l.map(s));for(const u of a.keys())h.has(u)||d.add(u);r(t,d)}})}function m4(t){return{playlists:{values:()=>dr(v.getState().playlists.playlists,e=>e.id),apply:e=>v.dispatch(Fp(Wb(e)))},stations:{values:()=>dr(v.getState().radio.stations,e=>e.id),apply:e=>v.dispatch(lp(Xb(e)))},videos:{values:()=>dr(v.getState().videos.videos,e=>e.id),apply:e=>v.dispatch(pp(Gb(e)))},plays:{values:()=>dr(v.getState().recent.plays,El),apply:e=>v.dispatch(qp(Jb(e)))},settings:{values:()=>Zb(Ef(t)),apply:e=>v4(e,t)}}}function Ef(t){return{theme:pu(),volume:t.chosen,"box-corner":v.getState().playerBox.corner}}function v4(t,e){const s=Ef(e),i=t.get("theme");i!==void 0&&i!==s.theme&&Sm(i);const r=t.get("volume");r!==void 0&&!Nn(r,s.volume)&&(e.chosen=r,st().setVolume(r.volume),st().setMuted(r.muted),St("The volume",o=>ml(o,r)));const n=t.get("box-corner");n!==void 0&&n!==s["box-corner"]&&(v.dispatch(rf(n)),St("The player box’s corner",o=>wf(o,n)))}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function E(t,e,s){return t?e(t):s?.(t)}class M extends hs{createRenderRoot(){return this}}class x{constructor(e,s){this._host=e,this._selector=s,this.value=s(v.getState()),e.addController(this)}hostConnected(){this.value=this._selector(v.getState()),this._unsubscribe=v.subscribe(()=>{const e=this._selector(v.getState());e!==this.value&&(this.value=e,this._host.requestUpdate())})}hostDisconnected(){this._unsubscribe?.(),this._unsubscribe=void 0}}class Ss{constructor(e,s){this._handleChange=i=>{this.matches=i.matches,this._host.requestUpdate()},this._host=e,this._list=matchMedia(s),this.matches=this._list.matches,e.addController(this)}hostConnected(){this.matches=this._list.matches,this._list.addEventListener("change",this._handleChange)}hostDisconnected(){this._list.removeEventListener("change",this._handleChange)}}const Vi="(max-width: 719px)",g4="(orientation: landscape) and (max-height: 500px)";let Pd=0,Hr,Rd=!1;function w4(t){if(!Hr||t.target!==document.documentElement)return;const{clientX:e,clientY:s}=t;Hr.skipTransition(),t.stopPropagation();const i=document.elementFromPoint(e,s);i instanceof HTMLElement&&i!==document.documentElement&&i.click()}async function y4(t,e){if(typeof document.startViewTransition!="function"){await e();return}Rd||(document.addEventListener("click",w4,!0),Rd=!0);const s=document.documentElement,i=++Pd;s.dataset.nav=t;const r=document.startViewTransition(e);Hr=r;try{await r.finished}finally{i===Pd&&(delete s.dataset.nav,Hr=void 0)}}const b4=3;async function _4(t){for(let e=0;e<b4;e++){const s=[...t.querySelectorAll("*")].map(i=>i.updateComplete);await Promise.all(s)}}function ts(t,e=[]){return c`
        <div class="ms-empty-state rl-column rl-align-center rl-justify-center rl-gap-s rl-text-center rl-height-fill">
            <p>${t}</p>
            ${e.length>0?c`
                    <div class="rl-row rl-justify-center rl-gap-l">
                        ${e.map(s=>c`<button class="ms-text-link ms-link-btn" @click=${s.run}>${s.label}</button>`)}
                    </div>
                `:$}
        </div>
    `}var x4=Object.defineProperty,$4=Object.getOwnPropertyDescriptor,Vn=(t,e,s,i)=>{for(var r=i>1?void 0:i?$4(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&x4(e,s,r),r};let C4=0,yi=class extends M{constructor(){super(...arguments),this.heading="",this._owner=`page-title-${C4+=1}`}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this._show()}disconnectedCallback(){super.disconnectedCallback(),v.dispatch($3(this._owner))}updated(){this._show()}_show(){v.dispatch(x3({owner:this._owner,text:this.heading,back:this.back,menu:this.menu}))}render(){return $}};Vn([p({attribute:!1})],yi.prototype,"heading",2);Vn([p({attribute:!1})],yi.prototype,"back",2);Vn([p({attribute:!1})],yi.prototype,"menu",2);yi=Vn([T("ms-page-title")],yi);function k4(t){return t!==void 0&&t!==$}function Ot({title:t,keepTitle:e=!1,back:s,menu:i,actions:r}){const n=e||k4(r);return c`
        ${e?$:c`<ms-page-title .heading=${t} .back=${s} .menu=${i}></ms-page-title>`}
        ${E(n,()=>c`
            <header class="ms-page-header rl-column rl-padding-x-l rl-padding-y-s">
                <div class="ms-page-bar rl-row rl-nowrap rl-gap-s">
                    ${e?c`<h1 class="ms-page-title rl-text-xl rl-font-bold rl-text-truncate rl-width-fill">${t}</h1>`:c`<span class="rl-width-fill"></span>`}
                    ${r??$}
                </div>
            </header>
        `)}
    `}function Md(){v.getState().search.open||(Av(),v.dispatch(u3()))}function qr(){v.getState().search.open&&(zs()?history.back():v.dispatch(af()))}function S4(){v.getState().search.open&&!zs()&&v.dispatch(af())}const bi=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>`,L4=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="8 8 224 224" aria-hidden="true"><path d="M166 17.88A112 112 0 1 1 136 9.15V84.62A46 42 0 1 0 166 124Z"></path></svg>`,Ls=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"></path></svg>`,A4=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"></path></svg>`,Tl=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M11.75 18V6l-8.5 6 8.5 6zm.5-6l8.5 6V6l-8.5 6z"></path></svg>`,Pl=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.25 18l8.5-6L3.25 6v12zm9-12v12l8.5-6L12.25 6z"></path></svg>`,Tf=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"></path></svg>`,E4=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"></path></svg>`,T4=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"></path></svg>`,ji=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>`,Rl=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2"></circle><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"></path></svg>`,Pf=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4"></rect><polygon points="10 9 15 12 10 15 10 9"></polygon></svg>`,Rf=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`,P4=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polygon points="10 8 16 12 10 16 10 8"></polygon></svg>`,R4=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>`,Mf=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg>`,Of=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>`,Ui=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>`,jn=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>`,oe=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,xe=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>`,M4=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>`,O4=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>`,I4=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`,_i=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`,z4=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>`,If=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,Hi=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,F4=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>`,D4="https://www.youtube.com/";function B4(t){return[{title:"Library",entries:[t?{label:"Connected to Dropbox",icon:"folder",action:{kind:"none"},disabled:!0}:{label:"Connect Dropbox",icon:"folder",action:{kind:"form",form:"dropbox"}}]},{title:"Radio",entries:[{label:"Add URL…",icon:"link",action:{kind:"form",form:"station"}},{label:"Search…",icon:"search",action:{kind:"directory"}}]},{title:"YouTube",entries:[{label:"Add URL…",icon:"link",action:{kind:"form",form:"video"}},{label:"Search on YouTube",icon:"search",action:{kind:"site",href:D4}}]},{title:"Playlists",entries:[{label:"Create playlist",icon:"plus",action:{kind:"form",form:"playlist"}}]}]}const Rt=8,hr=4;function N4(t,e,s,i){const r={top:Rt,left:Rt,bottom:t.height-Rt,right:t.width-Rt},n=Ca(i?e.left+Rt:e.right+Rt,r.left,r.right-s.width);if(i){const a=Math.min(r.bottom,e.top-Rt),l=Math.max(0,Math.min(s.height,a-r.top));return{top:a-l,left:n,maxHeight:l}}const o=Math.max(0,Math.min(s.height,r.bottom-r.top));return{top:Ca(e.top,r.top,r.bottom-o),left:n,maxHeight:o}}function V4(t,e,s){const i={top:Rt,left:Rt,bottom:t.height-Rt,right:t.width-Rt},r=e.left+s.width<=i.right?e.left:e.right-s.width,n=Ca(r,i.left,i.right-s.width),o=i.bottom-(e.bottom+hr),a=e.top-hr-i.top;if(s.height<=o||o>=a){const d=Math.max(i.top,e.bottom+hr);return{top:d,left:n,maxHeight:Math.max(0,Math.min(s.height,i.bottom-d))}}const l=Math.max(0,Math.min(s.height,a));return{top:e.top-hr-l,left:n,maxHeight:l}}function Ca(t,e,s){return Math.max(e,Math.min(t,s))}function qs(t){v.dispatch(xt({kind:"add",form:t}))}function zf(){Lv(ci(),Ve({view:"find"}))}var j4=Object.defineProperty,U4=Object.getOwnPropertyDescriptor,ns=(t,e,s,i)=>{for(var r=i>1?void 0:i?U4(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&j4(e,s,r),r};const H4={folder:ji,link:O4,search:_i,plus:jn},ka="ms-add-menu";let $e=class extends M{constructor(){super(...arguments),this.compact=!1,this._open=!1,this._connection=new x(this,Vt),this._place=()=>{const t=this._button,e=this._menu;if(!t||!e)return;const{top:s,left:i,bottom:r,right:n}=t.getBoundingClientRect(),o={width:window.innerWidth,height:window.innerHeight};this._placement=N4(o,{top:s,left:i,right:n},{width:e.offsetWidth,height:e.scrollHeight},this.compact)}}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("resize",this._place)}async _handleToggle(t){if(this._open=t.newState==="open",!this._open){window.removeEventListener("resize",this._place),this._placement=void 0;return}window.addEventListener("resize",this._place),this._place(),await this.updateComplete,this._items[0]?.focus()}_handleKeydown(t){const e=[...this._items],s=e.indexOf(document.activeElement),i=t.key==="ArrowDown"?s+1:t.key==="ArrowUp"?s-1:t.key==="Home"?0:t.key==="End"?e.length-1:void 0;i===void 0||e.length===0||(t.preventDefault(),e[(i+e.length)%e.length].focus())}_handleEntry(t){const e=t.currentTarget.entry;switch(this._menu?.hidePopover(),e?.action.kind){case"form":qs(e.action.form);break;case"directory":zf();break}}render(){const t=this._placement;return c`
            <button
                class=${A({"ms-tab":!0,"ms-add-button":!0,"rl-column":!0,"rl-align-center":!0,"rl-gap-xs":!0,"rl-width-fill":this.compact,"ms-tab--open":this._open})}
                popovertarget=${ka}
                aria-haspopup="menu"
            >
                <span class="ms-tab-icon rl-padding-x-l rl-padding-y-xs rl-radius-2xl">${jn}</span>
                <span class="ms-tab-label rl-text-s">Add</span>
            </button>
            <div
                id=${ka}
                class="ms-add-menu"
                popover
                role="menu"
                aria-label="Add"
                style=${K(t?{top:`${t.top}px`,left:`${t.left}px`,maxHeight:`${t.maxHeight}px`}:{visibility:"hidden"})}
                @toggle=${this._handleToggle}
                @keydown=${this._handleKeydown}
            >
                ${B4(this._connection.value==="connected").map((e,s)=>c`
                    ${s>0?c`<div class="ms-add-menu-rule" role="separator"></div>`:$}
                    <div class="rl-column" role="group" aria-labelledby="ms-add-menu-${s}">
                        <div id="ms-add-menu-${s}" class="ms-add-menu-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted">${e.title}</div>
                        ${e.entries.map(i=>this._renderEntry(i))}
                    </div>
                `)}
            </div>
        `}_renderEntry(t){const e=c`<span class="ms-menu-icon">${H4[t.icon]}</span>`;return t.action.kind==="site"?c`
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
                    <span class="ms-menu-icon" role="img" aria-label="Opens in a new tab">${Rf}</span>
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
                ${t.disabled?c`<span class="ms-menu-icon">${I4}</span>`:$}
            </button>
        `}};ns([p({type:Boolean})],$e.prototype,"compact",2);ns([z()],$e.prototype,"_open",2);ns([z()],$e.prototype,"_placement",2);ns([F(".ms-add-button")],$e.prototype,"_button",2);ns([F(`#${ka}`)],$e.prototype,"_menu",2);ns([Cu(".ms-add-menu-item:not([disabled])")],$e.prototype,"_items",2);$e=ns([T("ms-add-menu")],$e);var q4=Object.defineProperty,Y4=Object.getOwnPropertyDescriptor,Un=(t,e,s,i)=>{for(var r=i>1?void 0:i?Y4(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&q4(e,s,r),r};const Od=[{page:"library",label:"Library",icon:ji},{page:"radio",label:"Radio",icon:Rl},{page:"youtube",label:"YouTube",icon:Pf},{page:"playlists",label:"Playlists",icon:Ui},{page:"player",label:"Player",icon:P4}],K4={"ms-tab":!0,"rl-column":!0,"rl-align-center":!0,"rl-gap-xs":!0};let xi=class extends M{constructor(){super(...arguments),this.libraryHref=je("library"),this.compact=!1,this._playback=new x(this,Vs)}_handleClick(t){if(t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0)return;const e=t.target.closest('a[href^="#"]');e&&(t.preventDefault(),Mi(gv(e.getAttribute("href")??Ht(je("library")))))}render(){return this.compact?c`
                <nav class="ms-tabbar rl-row rl-nowrap" aria-label="Main" @click=${this._handleClick}>
                    <ms-add-menu compact></ms-add-menu>
                    ${Od.map(t=>this._renderTab(t))}
                </nav>
            `:c`
                <nav class="ms-rail rl-column rl-align-center rl-gap-m rl-padding-y-m" aria-label="Main" @click=${this._handleClick}>
                    <a class="ms-rail-mark" href=${Ht(this.libraryHref)} aria-label=${ys}>${L4}</a>
                    <ms-add-menu></ms-add-menu>
                    <div class="ms-rail-rule" role="separator"></div>
                    ${Od.map(t=>this._renderTab(t))}
                </nav>
            `}_renderTab(t){const e=t.page===this.active,s=t.page==="player"&&this._playback.value==="playing";return c`
            <a
                class=${A({...K4,"rl-width-fill":this.compact,"ms-tab--selected":e})}
                href=${Ht(je(t.page,this.libraryHref))}
                aria-current=${q(e?"page":void 0)}
            >
                <span class="ms-tab-icon rl-padding-x-l rl-padding-y-xs rl-radius-2xl">
                    ${t.icon}
                    ${E(s,()=>c`<span class="ms-tab-live" role="img" aria-label="Playing"></span>`)}
                </span>
                <span class="ms-tab-label rl-text-s">${t.label}</span>
            </a>
        `}};Un([p({attribute:!1})],xi.prototype,"active",2);Un([p({attribute:"library-href"})],xi.prototype,"libraryHref",2);Un([p({type:Boolean})],xi.prototype,"compact",2);xi=Un([T("ms-tab-bar")],xi);var W4=Object.getOwnPropertyDescriptor,X4=(t,e,s,i)=>{for(var r=i>1?void 0:i?W4(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=o(r)||r);return r};let Id=class extends M{constructor(){super(...arguments),this._started=!1}connectedCallback(){super.connectedCallback(),!this._started&&(this._started=!0,this._complete())}async _complete(){const t=new URL(Gu,window.location.origin);t.search=Zu().toString(),await v.dispatch(He(t.href)),H(Ge([]),{replace:!0})}render(){return c`
            <div class="rl-column rl-align-center rl-gap-m rl-padding-y-2xl" role="status">
                <wa-spinner class="ms-page-spinner"></wa-spinner>
                <span class="ms-text-muted">Finishing the Dropbox connection…</span>
            </div>
        `}};Id=X4([T("ms-auth-callback")],Id);var G4=Object.getOwnPropertyDescriptor,J4=(t,e,s,i)=>{for(var r=i>1?void 0:i?G4(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=o(r)||r);return r};const Z4={"not-configured":"The Dropbox app key is missing from this build.","access-denied":"Dropbox access wasn’t granted. Connect again whenever you’re ready.","state-mismatch":"That Dropbox sign-in didn’t start in this tab, or it was already used. Connect again.","missing-code":"Dropbox sent the browser back without a sign-in code. Connect again.","token-exchange-failed":"Dropbox didn’t accept the sign-in. Connect again.","auth-revoked":`${ys} no longer has access to your Dropbox. Connect again.`,"missing-scope":"The Dropbox app is missing a permission. Enable files.metadata.read, files.content.read and files.content.write in the App Console, then connect again.","rate-limited":"Dropbox is busy right now. Try again in a minute.",network:"Couldn’t reach Dropbox. Check your connection and try again.",unexpected:"Something went wrong talking to Dropbox. Try again."};function Ff(t){return Z4[t]}let zd=class extends M{constructor(){super(...arguments),this._status=new x(this,Vt),this._error=new x(this,Dh)}_handleConnect(){v.dispatch(jr())}render(){const t=this._status.value==="error"?this._error.value:void 0;return c`
            <div class="rl-column rl-gap-l">
                ${E(!1,()=>c`
                    <div class="ms-notice rl-column rl-gap-xs rl-padding-m rl-radius-m" role="status">
                        <strong>Dropbox app key missing</strong>
                        <span class="rl-text-m">
                            Set <code>VITE_DROPBOX_APP_KEY</code> in <code>apps/music/.env.local</code>, then restart <code>pnpm dev</code>.
                        </span>
                    </div>
                `)}

                ${E(t,e=>c`
                    <div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">
                        ${Ff(e)}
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
        `}};zd=J4([T("ms-connect-actions")],zd);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Fd=(t,e,s)=>{const i=new Map;for(let r=e;r<=s;r++)i.set(t[r],r);return i},Lt=Pi(class extends Ri{constructor(t){if(super(t),t.type!==Qt.CHILD)throw Error("repeat() can only be used in text expressions")}dt(t,e,s){let i;s===void 0?s=e:e!==void 0&&(i=e);const r=[],n=[];let o=0;for(const a of t)r[o]=i?i(a,o):o,n[o]=s(a,o),o++;return{values:n,keys:r}}render(t,e,s){return this.dt(t,e,s).values}update(t,[e,s,i]){const r=W2(t),{values:n,keys:o}=this.dt(e,s,i);if(!Array.isArray(r))return this.ut=o,n;const a=this.ut??=[],l=[];let d,h,u=0,g=r.length-1,f=0,w=n.length-1;for(;u<=g&&f<=w;)if(r[u]===null)u++;else if(r[g]===null)g--;else if(a[u]===o[f])l[f]=Oe(r[u],n[f]),u++,f++;else if(a[g]===o[w])l[w]=Oe(r[g],n[w]),g--,w--;else if(a[u]===o[w])l[w]=Oe(r[u],n[w]),Js(t,l[w+1],r[u]),u++,w--;else if(a[g]===o[f])l[f]=Oe(r[g],n[f]),Js(t,r[u],r[g]),g--,f++;else if(d===void 0&&(d=Fd(o,f,w),h=Fd(a,u,g)),d.has(a[u]))if(d.has(a[g])){const y=h.get(o[f]),b=y!==void 0?r[y]:null;if(b===null){const _=Js(t,r[u]);Oe(_,n[f]),l[f]=_}else l[f]=Oe(b,n[f]),Js(t,r[u],b),r[y]=null;f++}else Qn(r[g]),g--;else Qn(r[u]),u++;for(;f<=w;){const y=Js(t,l[w+1]);Oe(y,n[f]),l[f++]=y}for(;u<=g;){const y=r[u++];y!==null&&Qn(y)}return this.ut=o,Wa(t,l),ft}}),Dd=8,Q4=1e3;function t_({count:t,rowHeight:e,scrollTop:s,viewportHeight:i}){const r=i||Q4,n=Math.min(s,Math.max(0,t*e-r));return{first:Math.max(0,Math.floor(n/e)-Dd),end:Math.min(t,Math.ceil((n+r)/e)+Dd)}}class Ml{constructor(e,s){this.scrollTop=0,this.height=0,this._host=e,this._shape=s,e.addController(this)}hostDisconnected(){this._observer?.disconnect(),this._observer=void 0}get range(){return this._rangeAt(this.scrollTop)}attach(e){this._observer&&this._scroller===e||(this._observer?.disconnect(),this._scroller=e,this._observer=new ResizeObserver(()=>this._measure()),this._observer.observe(e),this.height=e.clientHeight)}handleScroll(){const e=this.range;this.scrollTop=this._scroller?.scrollTop??0;const s=this.range;(e.first!==s.first||e.end!==s.end)&&this._host.requestUpdate()}_rangeAt(e){return t_({...this._shape(),scrollTop:e,viewportHeight:this.height})}_measure(){const e=this._scroller?.clientHeight??0;e!==this.height&&(this.height=e,this._host.requestUpdate())}}function qe(t){if(t===void 0||!Number.isFinite(t)||t<0)return"–";const e=Math.floor(t),s=Math.floor(e/3600),i=Math.floor(e%3600/60),r=String(e%60).padStart(2,"0");return s>0?`${s}:${String(i).padStart(2,"0")}:${r}`:`${i}:${r}`}const e_="ms.library.scroll",s_=200;class Df{constructor(e,s=e_){this._storage=e,this._storageKey=s}get(e){return this._load().get(e)}set(e,s){const i=this._load();i.delete(e);const r=Math.round(s*100)/100;for(r>0&&i.set(e,r);i.size>s_;)i.delete(i.keys().next().value);this._save(i)}_load(){if(this._positions)return this._positions;this._positions=new Map;try{const e=JSON.parse(this._storage.getItem(this._storageKey)??"{}");if(e&&typeof e=="object")for(const[s,i]of Object.entries(e))typeof i=="number"&&Number.isFinite(i)&&i>0&&this._positions.set(s,i)}catch(e){if(!(e instanceof SyntaxError)&&!(e instanceof DOMException))throw e;J.warn("Couldn’t read the remembered scroll positions",{error:e})}return this._positions}_save(e){try{this._storage.setItem(this._storageKey,JSON.stringify(Object.fromEntries(e)))}catch(s){if(!(s instanceof DOMException))throw s;J.warn("Couldn’t save the remembered scroll positions",{error:s})}}}function Ol(t,e={}){const{currentTrackId:s,status:i}=v.getState().player;t===s&&i!=="error"||v.dispatch(Ft({trackId:t,context:e.context??null,from:e.from})),e.stay||H("/player")}function i_(t){const e=t.pathname.toLowerCase();return e.endsWith(".pls")||e.endsWith(".m3u")}function r_(t){return t.includes("#EXT-X-")}function n_(t,e){for(const s of t.split(/\r?\n/)){const i=s.trim();if(!i||i.startsWith("#")||i.startsWith("["))continue;const r=/^File\d+\s*=\s*(.+)$/i.exec(i);if(!r&&/^[A-Za-z]+\d*\s*=/.test(i))continue;const n=o_(r?r[1]:i,e);if(n)return n}}function o_(t,e){let s;try{s=new URL(t.trim(),e)}catch(i){if(i instanceof TypeError)return;throw i}return s.protocol==="http:"||s.protocol==="https:"?s:void 0}async function Bf(t,e){const s=pi(t);if(!s)return{ok:!1,reason:"invalid-url"};let i=s,r=ma(s);if(i_(s)){let n;try{n=await e.fetchText(s.href)}catch{return{ok:!1,reason:"playlist-unreadable"}}if(r_(n))r=!0;else{const o=n_(n,s);if(!o)return{ok:!1,reason:"playlist-empty"};i=o,r=ma(o)}}if(e.secureContext&&i.protocol==="http:"){const n=new URL(i.href);return n.protocol="https:",await e.probe(n.href,r)?{ok:!0,streamUrl:n.href,isHls:r}:{ok:!1,reason:"insecure"}}return await e.probe(i.href,r)?{ok:!0,streamUrl:i.href,isHls:r}:{ok:!1,reason:"unplayable",stream:{streamUrl:i.href,isHls:r}}}const Nf=12e3,a_="application/vnd.apple.mpegurl";class l_ extends Error{constructor(e){super(`Fetching the playlist file failed with HTTP ${e}.`),this.status=e,this.name="PlaylistFetchError"}}function Vf(){return{fetchText:c_,probe:d_,secureContext:location.protocol==="https:"}}async function c_(t){const e=await fetch(t);if(!e.ok)throw new l_(e.status);return e.text()}async function d_(t,e){if(e&&new Audio().canPlayType(a_)==="")return u_(t);const s=new Audio;s.muted=!0,s.preload="metadata";try{return await new Promise(i=>{const r=setTimeout(()=>i(!1),Nf),n=o=>()=>{clearTimeout(r),i(o)};s.addEventListener("loadedmetadata",n(!0),{once:!0}),s.addEventListener("error",n(!1),{once:!0}),s.src=t})}finally{s.removeAttribute("src"),s.load()}}async function u_(t){try{return(await fetch(t,{signal:AbortSignal.timeout(Nf)})).ok}catch{return!1}}const Po=new Map,jf=U("radio/keepStation",async(t,{getState:e,dispatch:s})=>{const i=Y(t);if(i?.kind!=="station")return!1;const{id:r}=i;if(On(e(),r))return!0;const n=e().radio.found[r];if(!n)return!1;if(e().radio.played.includes(r))return s(od({...n,addedAt:Date.now()})),!0;const o=Po.get(r);if(o)return o;const a=(async()=>{s(ay(r));try{const l=await Bf(n.streams[0],Vf());return l.ok?(s(od({...n,streams:[l.streamUrl,...n.streams.slice(1)],isHls:l.isHls,addedAt:Date.now()})),!0):(s(cp(r)),!1)}finally{s(ly(r)),Po.delete(r)}})();return Po.set(r,a),a}),Uf=U("favorites/toggle",async(t,{getState:e,dispatch:s})=>{const i=Y(t);if(i?.kind!=="station"){s(Np({playlistId:ae,ref:t}));return}const r=On(e(),i.id)?.favorite!==!0;r&&!await s(jf(t)).unwrap()||s(ny({id:i.id,favorite:r}))}),Hf=N([Vp,ip],(t,e)=>new Set([...t.entries.map(s=>s.ref),...e]));var h_=Object.defineProperty,p_=Object.getOwnPropertyDescriptor,qi=(t,e,s,i)=>{for(var r=i>1?void 0:i?p_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&h_(e,s,r),r};let As=class extends M{constructor(){super(...arguments),this.ref="",this.label="",this.show="both",this._favorites=new x(this,Hf)}_handleHeart(){v.dispatch(Uf(this.ref))}_handleMenu(t){v.dispatch(xt({kind:"item-menu",ref:this.ref,playlistId:this.playlistId,anchor:Xu(t)}))}render(){const t=this._favorites.value.has(this.ref);return c`
            <span class="ms-item-actions rl-row rl-nowrap rl-gap-xs">
                ${E(this.show!=="more",()=>c`
                    <button
                        class=${A({"ms-icon-btn":!0,"ms-row-heart":!0,"ms-row-heart--on":t})}
                        aria-pressed=${t?"true":"false"}
                        aria-label=${t?`Remove ${this.label} from favorites`:`Add ${this.label} to favorites`}
                        @click=${this._handleHeart}
                    >${t?Hi:If}</button>
                `)}
                ${E(this.show!=="heart",()=>c`
                    <button
                        class="ms-icon-btn ms-row-more"
                        aria-label="More actions for ${this.label}"
                        aria-haspopup="menu"
                        @click=${this._handleMenu}
                        @ms-row-menu=${this._handleMenu}
                    >${Mf}</button>
                `)}
            </span>
        `}};qi([p()],As.prototype,"ref",2);qi([p({attribute:"playlist-id"})],As.prototype,"playlistId",2);qi([p()],As.prototype,"label",2);qi([p()],As.prototype,"show",2);As=qi([T("ms-item-actions")],As);var f_=Object.defineProperty,m_=Object.getOwnPropertyDescriptor,Il=(t,e,s,i)=>{for(var r=i>1?void 0:i?m_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&f_(e,s,r),r};let Yr=class extends M{constructor(){super(...arguments),this.label=""}_handleMenu(t){this.list&&v.dispatch(xt({kind:"list-menu",list:this.list,anchor:Xu(t)}))}render(){return this.list?c`
            <span class="ms-item-actions rl-row rl-nowrap">
                <button
                    class="ms-icon-btn ms-row-more"
                    aria-label="More actions for ${this.label}"
                    aria-haspopup="menu"
                    @click=${this._handleMenu}
                    @ms-row-menu=${this._handleMenu}
                >${Mf}</button>
            </span>
        `:$}};Il([p({attribute:!1})],Yr.prototype,"list",2);Il([p()],Yr.prototype,"label",2);Yr=Il([T("ms-list-actions")],Yr);var v_=Object.defineProperty,g_=Object.getOwnPropertyDescriptor,Et=(t,e,s,i)=>{for(var r=i>1?void 0:i?g_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&v_(e,s,r),r};const Ro={"ms-row":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-l":!0},Bd=new Df(sessionStorage),Mo={regular:44,compact:56};function w_(t){switch(t.kind){case"folder":return`folder:${t.folder.key}`;case"track":return`track:${t.track.id}`;case"heading":return`heading:${t.key}`}}function y_(t){return t.trackNo===void 0?"":String(t.trackNo).padStart(2,"0")}function b_(t,e){return e?String(t):`${t.toLocaleString()} ${t===1?"track":"tracks"}`}let wt=class extends M{constructor(){super(...arguments),this.rows=[],this.compact=!1,this.narrow=!1,this.viewKey="",this.remember=!1,this.stay=!1,this.levelsUp=0,this.loading=!1,this._currentId=new x(this,$l),this._status=new x(this,Vs),this._viewport=new Ml(this,()=>({count:this.rows.length,rowHeight:this._rowHeight})),this._shownRowHeight=Mo.regular,this._handScrolled=!1}disconnectedCallback(){super.disconnectedCallback(),this._saveScroll()}willUpdate(t){(t.has("viewKey")||t.has("remember")||t.has("open"))&&(this._handScrolled=!1),t.has("viewKey")||t.has("remember")?(this._saveScroll(),this._shown={key:this.viewKey,remember:this.remember},this._viewport.scrollTop=this.remember?Math.round((Bd.get(this.viewKey)??0)*this._rowHeight):0):t.has("compact")&&(this._viewport.scrollTop=this._top/this._shownRowHeight*this._rowHeight)}updated(t){this._shownRowHeight=this._rowHeight;const e=this._scroller;e&&(this._viewport.attach(e),t.has("viewKey")||t.has("remember")||t.has("compact")?this._scrollTo(e,this._viewport.scrollTop):this._pendingTop!==void 0&&(t.has("rows")||t.has("loading"))&&this._scrollTo(e,this._pendingTop),this.reveal!==void 0&&(t.has("reveal")||t.has("viewKey"))&&this._revealRow(e,this.rows.findIndex(s=>s.kind==="track"&&s.track.id===this.reveal)),this._revealOpen(e))}_revealOpen(t){if(this.open===void 0){this._openShown=void 0;return}const e=`${this.viewKey}
${this.open}`;if(e===this._openShown&&!(this.loading&&!this._handScrolled))return;const s=this.rows.findIndex(i=>i.kind==="folder"&&i.folder.key===this.open);s!==-1&&(this._openShown=e,this._revealRow(t,s))}_scrollTo(t,e){t.scrollTop=e;const s=e>0&&(this.loading||this.rows.length===0&&t.scrollTop<e-1);this._pendingTop=s?e:void 0,this._viewport.handleScroll()}_revealRow(t,e){if(e===-1)return;const s=this._rowHeight,i=e*s,r=t.clientHeight;i>=t.scrollTop&&i+s<=t.scrollTop+r||(this._pendingTop=void 0,t.scrollTop=Math.max(0,i-(r-s)/2),this._viewport.handleScroll())}_saveScroll(){this._shown?.remember&&Bd.set(this._shown.key,this._top/this._shownRowHeight)}get _top(){return this._pendingTop??this._viewport.scrollTop}get _rowHeight(){return this.compact?Mo.compact:Mo.regular}_handleScroll(){this._scroller&&Math.abs(this._scroller.scrollTop-this._viewport.scrollTop)>1&&(this._handScrolled=!0,this._pendingTop=void 0),this._viewport.handleScroll()}_handleClick(t){const e=t.target;if(t.defaultPrevented||e.closest("ms-item-actions, ms-list-actions"))return;const s=e.closest(".ms-row");if(s)if(s.dataset.href){if(t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0)return;t.preventDefault(),tl(s.dataset.href,this.levelsUp)}else s.dataset.track&&Ol(s.dataset.track,this.stay?{stay:!0}:{from:"folder"})}_renderRow(t,e,s,i){switch(t.kind){case"folder":return this._renderFolder(t.folder,e);case"track":return this._renderTrack(t.track,e,t.track.id===s,i);case"heading":return this._renderHeading(t,e)}}_renderHeading(t,e){return c`
            <div class=${A({...Ro,"ms-row--heading":!0})} role="listitem" aria-posinset=${e} aria-setsize=${this.rows.length}>
                <span class="ms-row-heading rl-text-truncate">${t.title}</span>
                ${t.detail?c`<span class="rl-text-m ms-text-muted">${t.detail}</span>`:$}
            </div>
        `}_renderFolder(t,e){const s=Ge(t.path),i=t.key===this.open;return c`
            <div class=${A({...Ro,"ms-row--open":i})} data-href=${s} role="listitem" aria-posinset=${e} aria-setsize=${this.rows.length} aria-current=${i?"true":$}>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class="ms-row-lead ms-row-icon ms-row-icon--folder">${ji}</span>
                    <a class="ms-row-main rl-text-truncate rl-width-fill" href=${Ht(s)}>${t.name}</a>
                </div>
                <span class="ms-row-meta rl-row rl-nowrap rl-gap-xs rl-text-m ms-text-muted">
                    ${b_(t.trackCount,this.compact||this.narrow)}
                    <span class="ms-row-icon">${xe}</span>
                </span>
                <ms-list-actions .list=${{kind:"library",folder:[...t.path]}} label=${t.name}></ms-list-actions>
            </div>
        `}_renderTrack(t,e,s,i){const r=s?c`<span class=${A({"ms-row-icon":!0,"ms-now-icon":!0,"ms-now-icon--playing":i})}>${bi}</span>`:c`<span class="ms-row-icon ms-row-icon--play">${Ls}</span>`,n=c`<ms-item-actions show="more" .ref=${ht(t.id)} label=${t.title}></ms-item-actions>`,o=A({...Ro,"ms-row--current":s}),a={posinset:e,setsize:this.rows.length};return this.narrow?c`
                <div class=${o} data-track=${t.id} title=${t.path} role="listitem" aria-posinset=${a.posinset} aria-setsize=${a.setsize} aria-current=${s?"true":$}>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <span class="ms-row-lead rl-row rl-nowrap">${r}</span>
                        <button class="ms-row-main rl-text-truncate rl-width-fill">${t.title}</button>
                    </div>
                    ${n}
                </div>
            `:this.compact?c`
                <div class=${o} data-track=${t.id} title=${t.path} role="listitem" aria-posinset=${a.posinset} aria-setsize=${a.setsize} aria-current=${s?"true":$}>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <span class="ms-row-lead rl-row rl-nowrap">${r}</span>
                        <div class="rl-column rl-width-fill">
                            <button class="ms-row-main rl-text-truncate">${t.title}</button>
                            <span class="rl-text-s rl-text-truncate ms-text-muted">${[t.artist,qe(t.durationSec)].filter(Boolean).join(" · ")}</span>
                        </div>
                    </div>
                    ${n}
                </div>
            `:c`
            <div class=${o} data-track=${t.id} title=${t.path} role="listitem" aria-posinset=${a.posinset} aria-setsize=${a.setsize} aria-current=${s?"true":$}>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class="ms-row-lead rl-row rl-nowrap rl-gap-s">
                        ${r}
                        <span class="ms-row-number rl-text-m ms-text-muted">${y_(t)}</span>
                    </span>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <button class="ms-row-main rl-text-truncate rl-width-fill">${t.title}</button>
                        <span class="rl-text-truncate rl-width-fill ms-text-muted">${t.artist??"–"}</span>
                    </div>
                </div>
                <div class="rl-row rl-nowrap rl-gap-m">
                    <span class="ms-row-time rl-text-m ms-text-muted">${qe(t.durationSec)}</span>
                    ${n}
                </div>
            </div>
        `}render(){const t=this._currentId.value,e=this._status.value==="playing",s=this._rowHeight,{first:i,end:r}=this._viewport.range,n=this.rows.slice(i,r);return c`
            <div
                class=${A({"ms-folder-view":!0,"ms-rows--compact":this.compact,"ms-rows--narrow":this.narrow,"rl-column":!0})}
                style=${K({"--ms-row-h":`${s}px`})}
            >
                <div class="ms-row-scroller rl-height-fill" @scroll=${this._handleScroll} @click=${this._handleClick}>
                    <div class="ms-row-spacer" style=${K({height:`${this.rows.length*s}px`})}>
                        <div class="ms-row-window" role="list" style=${K({transform:`translateY(${i*s}px)`})}>
                            ${Lt(n,w_,(o,a)=>this._renderRow(o,i+a+1,t,e))}
                        </div>
                    </div>
                </div>
            </div>
        `}};Et([p({attribute:!1})],wt.prototype,"rows",2);Et([p({type:Boolean})],wt.prototype,"compact",2);Et([p({type:Boolean})],wt.prototype,"narrow",2);Et([p({attribute:"view-key"})],wt.prototype,"viewKey",2);Et([p({type:Boolean})],wt.prototype,"remember",2);Et([p({type:Boolean})],wt.prototype,"stay",2);Et([p()],wt.prototype,"reveal",2);Et([p()],wt.prototype,"open",2);Et([p({type:Number,attribute:"levels-up"})],wt.prototype,"levelsUp",2);Et([p({type:Boolean})],wt.prototype,"loading",2);Et([F(".ms-row-scroller")],wt.prototype,"_scroller",2);wt=Et([T("ms-folder-view")],wt);var __=Object.getOwnPropertyDescriptor,x_=(t,e,s,i)=>{for(var r=i>1?void 0:i?__(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=o(r)||r);return r};const $_={network:"Couldn’t reach Dropbox to list your music. Check your connection.","rate-limited":"Dropbox is busy right now. Try again in a minute."},C_={"missing-scope":"Reading tags needs the files.content.read permission. Enable it in the Dropbox App Console, then disconnect and connect again."};let Nd=class extends M{constructor(){super(...arguments),this._scan=new x(this,Dn),this._tags=new x(this,Op),this._tagError=new x(this,Ly)}_handleRefresh(){v.dispatch(ne())}_handleRetryTags(){v.dispatch(ba())}render(){return c`${this._renderScan()}${this._renderTags(this._tags.value)}`}_renderScan(){const t=this._scan.value;return t.status==="scanning"?c`
                <div class="rl-row rl-gap-s rl-padding-x-l rl-padding-y-s rl-text-m ms-text-muted" role="status">
                    <wa-spinner></wa-spinner>
                    Listing your ${Be} folder… ${t.listed.toLocaleString()} MP3s so far
                </div>
            `:t.status==="error"?c`
                <div class="ms-notice ms-notice--danger rl-row rl-justify-between rl-gap-m rl-padding-m rl-radius-m ms-library-alert" role="alert">
                    <span>${(t.error&&$_[t.error])??"Something went wrong listing your music."}</span>
                    <wa-button size="s" @click=${this._handleRefresh}>Try again</wa-button>
                </div>
            `:$}_renderTags(t){if(t.pending>0)return c`
                <div class="rl-row rl-gap-s rl-padding-x-l rl-padding-y-s rl-text-m ms-text-muted" role="status">
                    <wa-spinner></wa-spinner>
                    Reading tags ${(t.total-t.pending).toLocaleString()} / ${t.total.toLocaleString()}
                </div>
            `;if(t.failed>0){const e=this._tagError.value,s=e&&C_[e],i=`${t.failed.toLocaleString()} ${t.failed===1?"file":"files"}`;return c`
                <div class="ms-notice rl-row rl-justify-between rl-gap-m rl-padding-m rl-radius-m ms-library-alert" role="status">
                    <span>${s??`Couldn’t read the tags of ${i}. Their names come from the file names.`}</span>
                    ${s?$:c`<wa-button size="s" @click=${this._handleRetryTags}>Try again</wa-button>`}
                </div>
            `}return $}};Nd=x_([T("ms-scan-status")],Nd);var k_=Object.defineProperty,S_=Object.getOwnPropertyDescriptor,Hn=(t,e,s,i)=>{for(var r=i>1?void 0:i?S_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&k_(e,s,r),r};let $i=class extends M{constructor(){super(...arguments),this.folder=[],this.embedded=!1,this._index=new x(this,Us),this._total=new x(this,Mp),this._scan=new x(this,Dn),this._connection=new x(this,Vt),this._compact=new Ss(this,Vi),this._columnsWidth=0}connectedCallback(){super.connectedCallback(),this._connection.value==="connected"&&v.dispatch(vi()),this.hasUpdated&&this._followColumns(!1)}disconnectedCallback(){super.disconnectedCallback(),this._columnsSize?.disconnect(),this._observedColumns=void 0}updated(t){this._followColumns(t.has("folder")),this._connection.value==="connected"&&v.dispatch(vi());const e=pe(this.folder),s=this._index.value;if(this._scan.value.status!=="done"||!e||s.nodes.has(e))return;const i=vn(Is());if(i?.page!=="library"||i.source!=="dropbox"||pe(i.folder)!==e)return;const r=iw(s,e);Oi(Ge(r.path),this.folder.length-r.path.length)}_followColumns(t){const e=this._columns;if(e!==this._observedColumns){this._columnsSize??=new ResizeObserver(([s])=>this._handleColumnsResize(s)),this._columnsSize.disconnect(),this._columnsWidth=0,e&&this._columnsSize.observe(e),this._observedColumns=e;return}t&&this._showOpenColumn(matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth")}_handleColumnsResize(t){const e=t.contentRect.width;e!==this._columnsWidth&&(this._columnsWidth=e,this._showOpenColumn("instant"))}_showOpenColumn(t){const e=this._columns;e?.scrollTo({left:e.scrollWidth,behavior:t})}_handleRefresh(){v.dispatch(ne())}render(){if(this._scan.value.status==="done"&&this._total.value===0)return this._renderEmpty();const t=pe(this.folder),e=this._index.value.nodes.get(t),s=this._compact.matches,i=this._scan.value.status==="scanning";return c`
            <div class="ms-library rl-column">
                ${E(!this.embedded,()=>this._renderHeader(e))}
                <ms-scan-status></ms-scan-status>
                ${s?c`<ms-folder-view class="rl-height-fill" .rows=${this._rows(e)} compact ?loading=${i} view-key=${t} remember></ms-folder-view>`:this._renderColumns(i)}
            </div>
        `}_renderColumns(t){const e=this._index.value,s=this.folder.length,i=Array.from({length:s+1},(r,n)=>this.folder.slice(0,n));return c`
            <div class="ms-columns rl-row rl-nowrap-scroll rl-height-fill" style=${K({"--ms-parent-columns":String(s)})}>
                ${Lt(i,r=>pe(r),(r,n)=>{const o=pe(r),a=n===s;return c`
                        <ms-folder-view
                            class=${A({"ms-column":!0,"ms-column--last":a,"rl-height-fill":!0})}
                            .rows=${this._rows(e.nodes.get(o))}
                            .open=${a?void 0:pe(this.folder.slice(0,n+1))}
                            .levelsUp=${s-n}
                            ?narrow=${!a}
                            ?loading=${t}
                            view-key=${o}
                            remember
                        ></ms-folder-view>
                    `})}
            </div>
        `}_rows(t){return t?[...t.folders.map(e=>({kind:"folder",folder:e})),...t.tracks.map(e=>({kind:"track",track:e}))]:[]}_renderHeader(t){const e=this.folder.length===0,s=t?.path??this.folder,i=s.at(-1)??"Dropbox",r=s.at(-2)??"Dropbox";return Ot({back:e?void 0:{label:r,path:Ge(this.folder.slice(0,-1))},title:i,menu:t&&t.trackCount>0?{kind:"library",folder:[...t.path]}:void 0})}_renderEmpty(){return c`
            <section class="rl-column rl-gap-l rl-width-m rl-center-self rl-padding-x-l rl-padding-y-2xl">
                <h1 class="rl-text-xl rl-font-bold">Your ${Be} folder is ready</h1>
                <p class="ms-text-muted">
                    Put MP3s in <strong>Dropbox › Apps › ${Be}</strong> (the folder Dropbox created for ${ys}),
                    in whatever folders you like, then refresh.
                </p>
                <ul class="rl-column rl-gap-xs ms-text-muted ms-empty-list">
                    <li>On the Dropbox website: open the folder and drag files in, or use Upload.</li>
                    <li>Already in your Dropbox: select the files, then ⋯ › Copy or Move to Apps › ${Be}.</li>
                    <li>With the Dropbox app on this Mac: drag them into the folder in Finder.</li>
                </ul>
                <div>
                    <wa-button variant="brand" @click=${this._handleRefresh}>Refresh</wa-button>
                </div>
            </section>
        `}};Hn([p({attribute:!1})],$i.prototype,"folder",2);Hn([p({type:Boolean})],$i.prototype,"embedded",2);Hn([F(".ms-columns")],$i.prototype,"_columns",2);$i=Hn([T("ms-dropbox-source")],$i);var L_=Object.defineProperty,A_=Object.getOwnPropertyDescriptor,qf=(t,e,s,i)=>{for(var r=i>1?void 0:i?A_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&L_(e,s,r),r};const E_=[{label:"+ Add music",run:()=>qs("dropbox")}];let Sa=class extends M{constructor(){super(...arguments),this.route={page:"library"},this._connection=new x(this,Vt),this._error=new x(this,Dh),this._justConnected=new x(this,Y1),this._total=new x(this,Mp)}updated(){this.route.source===void 0&&this._connection.value==="connected"&&H(Ge([]),{replace:!0})}_handleDismissNote(){v.dispatch(H1())}render(){const{route:t}=this,e=this._connection.value==="connected",s=!e||t.source===void 0||t.folder.length===0;return c`
            <div class="ms-library rl-column">
                ${E(s,()=>Ot({title:"Library",menu:e&&this._total.value>0?{kind:"library",folder:[]}:void 0}))}
                ${E(this._justConnected.value,()=>this._renderConnectedNote())}
                ${this._renderBody(t,s)}
            </div>
        `}_renderConnectedNote(){return c`
            <div class="ms-notice ms-connected-note rl-row rl-nowrap rl-gap-m rl-padding-m rl-radius-m" role="status">
                <span class="rl-text-m rl-width-fill">Dropbox connected. Your MP3s are in Library, and your playlists and stations now sync.</span>
                <button class="ms-icon-btn" aria-label="Dismiss" @click=${this._handleDismissNote}>${oe}</button>
            </div>
        `}_renderBody(t,e){const s=this._connection.value;return s==="connected"&&t.source==="dropbox"?c`<ms-dropbox-source class="rl-height-fill" .folder=${t.folder} ?embedded=${e}></ms-dropbox-source>`:s==="restoring"||s==="connected"?c`
                <div class="rl-column rl-align-center rl-padding-y-2xl" role="status" aria-label="Loading">
                    <wa-spinner class="ms-page-spinner"></wa-spinner>
                </div>
            `:this._renderNotConnected()}_renderNotConnected(){const t=this._connection.value==="error"?this._error.value:void 0;return c`
            <div class="rl-column rl-gap-l rl-padding-y-m rl-height-fill rl-scroll">
                ${E(t,e=>c`
                    <div class="ms-notice ms-notice--danger ms-radio-notice rl-padding-m rl-radius-m" role="alert">${Ff(e)}</div>
                `)}
                ${ts("No music in your library",E_)}
            </div>
        `}};qf([p({attribute:!1})],Sa.prototype,"route",2);Sa=qf([T("ms-library-page")],Sa);const T_={"invalid-url":"That isn’t a web link. Paste the stream’s address, starting with http:// or https://.","playlist-unreadable":"Couldn’t open this playlist file: its server doesn’t let other sites read it. Open the link yourself and paste the stream address from inside it.","playlist-empty":"This playlist file doesn’t name a stream.",insecure:"This stream only works over plain http://, which browsers block on a secure page like this one, so it can’t be added. Look for an https:// address for the station.",unplayable:"Couldn’t play this stream here. It may be offline, in a format this browser can’t play, or not a stream at all."},P_="Couldn’t connect to this station. It may be offline, or its stream may not play in this browser. Press play to try again.";function Yf(t){switch(t.status){case"error":return"Couldn’t connect to this station";case"loading":return t.stationReconnects>0?"Reconnecting…":"Connecting…";default:return"Live radio"}}function Kf(t){switch(t){case"checking":return"Checking that it plays here…";case"failed":return"Doesn’t play here";default:return}}var R_=Object.defineProperty,M_=Object.getOwnPropertyDescriptor,Wf=(t,e,s,i)=>{for(var r=i>1?void 0:i?M_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&R_(e,s,r),r};let La=class extends M{constructor(){super(...arguments),this.large=!1,this._status=new x(this,Vs)}_handleClick(){v.dispatch(zn())}render(){const t=this._status.value,e=t==="playing";return c`
            <button class="ms-play-btn" @click=${this._handleClick} aria-label=${e?"Pause":"Play"}>
                ${t==="loading"?c`<wa-spinner></wa-spinner>`:e?A4:Ls}
            </button>
        `}};Wf([p({type:Boolean,reflect:!0})],La.prototype,"large",2);La=Wf([T("ms-play-button")],La);var O_=Object.defineProperty,I_=Object.getOwnPropertyDescriptor,zl=(t,e,s,i)=>{for(var r=i>1?void 0:i?I_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&O_(e,s,r),r};let Kr=class extends M{constructor(){super(...arguments),this._player=new x(this,Ns)}_handleInput(t){this._dragPosition=t.target.value}_handleCommit(t){const e=t.target.value;this._dragPosition=void 0,v.dispatch(va(e))}render(){const t=this._player.value,e=t.duration??this.fallbackDuration,s=this._dragPosition??t.position;return c`
            <div class="rl-row rl-nowrap rl-gap-m">
                <span class="ms-player-time rl-text-s ms-text-muted">${qe(s)}</span>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <wa-slider
                        class="ms-progress rl-width-fill"
                        label="Seek"
                        min="0"
                        max=${e??0}
                        step="0.1"
                        .value=${s}
                        .valueFormatter=${qe}
                        ?disabled=${!e}
                        @input=${this._handleInput}
                        @change=${this._handleCommit}
                    ></wa-slider>
                    <span class="ms-player-time rl-text-s ms-text-muted">${qe(e)}</span>
                </div>
            </div>
        `}};zl([p({type:Number})],Kr.prototype,"fallbackDuration",2);zl([z()],Kr.prototype,"_dragPosition",2);Kr=zl([T("ms-seek-bar")],Kr);var z_=Object.defineProperty,F_=Object.getOwnPropertyDescriptor,Ys=(t,e,s,i)=>{for(var r=i>1?void 0:i?F_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&z_(e,s,r),r};let es=class extends M{constructor(){super(...arguments),this.seed="",this.station=!1,this.video=!1,this._failed=!1}willUpdate(t){t.has("icon")&&(this._failed=!1)}_handleError(){this._failed=!0}render(){const t=this.video&&this.icon&&!this._failed?c`<img class="ms-cover-img" src=${this.icon} alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" @error=${this._handleError}>`:void 0;return c`
            <span class="ms-cover-tile rl-frame" style=${K({"--cover-hue":String(jw(this.seed))})} aria-hidden="true">
                ${t??(this.station?Rl:this.video?Pf:bi)}
            </span>
        `}};Ys([p()],es.prototype,"seed",2);Ys([p({type:Boolean})],es.prototype,"station",2);Ys([p({type:Boolean})],es.prototype,"video",2);Ys([p()],es.prototype,"icon",2);Ys([z()],es.prototype,"_failed",2);es=Ys([T("ms-cover-tile")],es);var D_=Object.defineProperty,B_=Object.getOwnPropertyDescriptor,Xf=(t,e,s,i)=>{for(var r=i>1?void 0:i?B_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&D_(e,s,r),r};const N_=4,V_=200;function j_(t){switch(t.kind){case"track":return t.track.title;case"station":return t.station.name;case"video":return t.video.title}}let Aa=class extends M{constructor(){super(...arguments),this._now=new x(this,ce),this._player=new x(this,Ns),this._order=new x(this,Hs)}updated(){if(!this.isConnected)return;const t=this._videoFrame??void 0;t!==this._docked&&(this._docked&&si().undock(this._docked),this._docked=t,t&&si().dock(t))}disconnectedCallback(){super.disconnectedCallback(),this._docked&&si().undock(this._docked),this._docked=void 0}_handleOpen(){H(je("player"))}_handleClose(){v.dispatch(ef())}_handlePrevious(){v.dispatch(Bn())}_handleNext(){v.dispatch(wi())}_handlePointerDown(t){!t.isPrimary||t.button!==0||t.target.closest("button")||(t.currentTarget.setPointerCapture(t.pointerId),this._drag={pointerId:t.pointerId,x:t.clientX,y:t.clientY,from:this.getBoundingClientRect(),moved:!1})}_handlePointerMove(t){const e=this._drag;if(e?.pointerId!==t.pointerId)return;const s=t.clientX-e.x,i=t.clientY-e.y;if(!e.moved&&Math.hypot(s,i)<N_)return;e.moved=!0;const{from:r}=e,n=Math.min(Math.max(s,-r.left),window.innerWidth-r.right),o=Math.min(Math.max(i,-r.top),window.innerHeight-r.bottom);this.style.transform=`translate(${n}px, ${o}px)`}_handlePointerUp(t){const e=this._drag;if(e?.pointerId!==t.pointerId||(this._drag=void 0,!e.moved))return;const s=this.getBoundingClientRect();this.style.removeProperty("transform");const i=(this.parentElement??document.documentElement).getBoundingClientRect(),r=s.top+s.height/2<i.top+i.height/2?"top":"bottom";v.dispatch(Ll(r)),this._settle(s)}_settle(t){window.matchMedia("(prefers-reduced-motion: reduce)").matches||requestAnimationFrame(()=>{const e=this.getBoundingClientRect(),s=`translate(${t.left-e.left}px, ${t.top-e.top}px)`;this.animate([{transform:s},{transform:"none"}],{duration:V_,easing:"cubic-bezier(0.2, 0, 0, 1)"})})}render(){const t=this._now.value;if(!t)return $;const e=j_(t),s=t.kind==="video"&&this._player.value.status==="error";return c`
            <section class="ms-box rl-column" aria-label="Now playing">
                <div
                    class="ms-box-strip rl-row rl-nowrap rl-gap-xs"
                    @pointerdown=${this._handlePointerDown}
                    @pointermove=${this._handlePointerMove}
                    @pointerup=${this._handlePointerUp}
                    @pointercancel=${this._handlePointerUp}
                >
                    ${s?c`<span class="ms-box-title ms-box-error rl-text-s rl-font-bold rl-text-truncate rl-width-fill" role="alert" title=${e}>Couldn’t play this video</span>`:c`<span class="ms-box-title rl-text-s rl-font-bold rl-text-truncate rl-width-fill" title=${e}>${e}</span>`}
                    <button class="ms-icon-btn ms-box-btn" aria-label="Open the Player" title="Open the Player" @click=${this._handleOpen}>${F4}</button>
                    <button class="ms-icon-btn ms-box-btn" aria-label="Pause and close" title="Pause and close" @click=${this._handleClose}>${oe}</button>
                </div>
                <div class="ms-box-frame">${this._renderFrame(t)}</div>
            </section>
        `}_renderFrame(t){switch(t.kind){case"track":{const{track:e}=t,s=this._player.value.status==="error";return this._renderFile(ht(e.id),e.title,e.album??e.folder,[Gh(e),s?void 0:Xh(e)],s?"Couldn’t play this track":void 0,e.durationSec)}case"station":return this._renderStation(t.station.ref,t.station.name,t.station.subtitle);case"video":return this._renderVideo(t.video.thumbnail)}}_renderFile(t,e,s,i,r,n){const{next:o}=this._order.value;return c`
            <div class="ms-box-card rl-column rl-nowrap rl-justify-between">
                <div class="rl-row rl-nowrap rl-gap-s">
                    <ms-cover-tile class="ms-cover" .seed=${s}></ms-cover-tile>
                    <div class="ms-box-text rl-column rl-width-fill">
                        ${i.filter(Boolean).map(a=>c`<span class="rl-text-s rl-text-truncate ms-text-muted">${a}</span>`)}
                        ${E(r,()=>c`<span class="rl-text-s rl-text-truncate ms-box-error" role="alert">${r}</span>`)}
                    </div>
                </div>
                <ms-seek-bar class="ms-box-seek" .fallbackDuration=${n}></ms-seek-bar>
                <div class="rl-row rl-nowrap rl-justify-center rl-gap-s">
                    <button class="ms-icon-btn ms-box-skip" @click=${this._handlePrevious} aria-label="Previous track">${Tl}</button>
                    <ms-play-button></ms-play-button>
                    <button class="ms-icon-btn ms-box-skip" @click=${this._handleNext} ?disabled=${!o} aria-label="Next track">${Pl}</button>
                </div>
                ${this._renderActions(t,e)}
            </div>
        `}_renderStation(t,e,s){const i=this._player.value,r=i.status==="error";return c`
            <div class="ms-box-card rl-column rl-nowrap rl-justify-between">
                <div class="rl-row rl-nowrap rl-gap-s">
                    <ms-cover-tile class="ms-cover" station .seed=${e}></ms-cover-tile>
                    <div class="ms-box-text rl-column rl-width-fill">
                        <span class="rl-row rl-nowrap rl-gap-xs">
                            ${E(i.status==="playing",()=>c`<span class="ms-live-badge rl-text-s rl-font-bold rl-text-uppercase">Live</span>`)}
                            <span class=${r?"rl-text-s rl-text-truncate ms-box-error":"rl-text-s rl-text-truncate ms-text-muted"} role=${r?"alert":"status"}>${Yf(i)}</span>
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
                ${E(e==="idle"||e==="error",()=>c`
                    <img class="ms-box-thumb" src=${t} alt="" decoding="async" referrerpolicy="no-referrer" @error=${this._handleThumbError}>
                    <div class="ms-box-video-play rl-row rl-justify-center"><ms-play-button large></ms-play-button></div>
                `)}
            </div>
        `}_handleThumbError(t){t.target.hidden=!0}_renderActions(t,e){return c`
            <div class="rl-row rl-nowrap rl-justify-between">
                <ms-item-actions show="heart" .ref=${t} label=${e}></ms-item-actions>
                <ms-item-actions show="more" .ref=${t} label=${e}></ms-item-actions>
            </div>
        `}};Xf([F(".ms-box-video")],Aa.prototype,"_videoFrame",2);Aa=Xf([T("ms-player-box")],Aa);function Gf(t,e,s){return c`
        <p role="alert">Clear all your recent plays? This can’t be undone.</p>
        <div class="rl-row rl-gap-m">
            <wa-button size=${s} @click=${t}>Cancel</wa-button>
            <wa-button size=${s} variant="danger" @click=${e}>Clear recent plays</wa-button>
        </div>
    `}const U_={"playback-failed":"Couldn’t play this file. It may be damaged or not really an MP3.","missing-scope":"Playing needs the files.content.read permission. Enable it in the Dropbox App Console, then disconnect and connect again.",network:"Couldn’t reach Dropbox. Check your connection, then press play.","rate-limited":"Dropbox is busy right now. Press play again in a minute."},H_={"video-unavailable":"This video isn’t available any more. It may have been removed or made private.","video-embedding-blocked":"This video’s owner doesn’t allow it to play outside YouTube. You can still open it there.","playback-failed":"Couldn’t play this video. YouTube’s player may be blocked or offline. Press play to try again."},Jf="Something went wrong. Press play to try again.";function Fl(t,e,s,i){return c`
        <div class="ms-now-title-row rl-row rl-nowrap rl-gap-s">
            <h2 class="ms-now-title rl-text-m rl-text-truncate rl-width-fill">
                <span class="rl-font-bold">${t}</span>${e?c`<span class="ms-text-muted"> · ${e}</span>`:$}
            </h2>
            ${i??$}
            <ms-item-actions class="ms-now-actions" .ref=${s} label=${t}></ms-item-actions>
        </div>
    `}function Zf(t){return c`
        <button
            class=${A({"ms-icon-btn":!0,"ms-shuffle-btn":!0,"ms-shuffle-btn--on":t})}
            aria-label="Shuffle"
            aria-pressed=${t?"true":"false"}
            title=${t?"Shuffle is on":"Shuffle"}
            @click=${q_}
        >${Tf}</button>
    `}function q_(){v.getState().player.shuffle?v.dispatch(Cp()):v.dispatch($f())}var Y_=Object.defineProperty,K_=Object.getOwnPropertyDescriptor,Dl=(t,e,s,i)=>{for(var r=i>1?void 0:i?K_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&Y_(e,s,r),r};const Vd="ms-volume-popup";let Wr=class extends M{constructor(){super(...arguments),this._player=new x(this,Ns),this._open=!1,this._handleOutsidePointer=t=>{t.composedPath().includes(this)||this._setOpen(!1)},this._handleKeydown=t=>{if(t.key!=="Escape")return;const e=this.contains(document.activeElement);this._setOpen(!1),e&&this._speaker?.focus()}}disconnectedCallback(){super.disconnectedCallback(),this._setOpen(!1)}_setOpen(t){this._open=t,t?(document.addEventListener("pointerdown",this._handleOutsidePointer,!0),document.addEventListener("keydown",this._handleKeydown)):(document.removeEventListener("pointerdown",this._handleOutsidePointer,!0),document.removeEventListener("keydown",this._handleKeydown))}_handleToggle(){this._setOpen(!this._open)}_handleVolumeInput(t){v.dispatch(yp(t.target.value))}_handleMute(){v.dispatch(bp())}render(){const t=this._player.value,e=t.muted||t.volume===0,s=e?T4:E4;return c`
            <div class="ms-volume-anchor">
                <button
                    class="ms-icon-btn ms-volume-btn"
                    aria-label="Volume"
                    aria-expanded=${this._open?"true":"false"}
                    aria-controls=${Vd}
                    @click=${this._handleToggle}
                >${s}</button>
                ${E(this._open,()=>c`
                    <div id=${Vd} class="ms-volume-popup rl-row rl-nowrap rl-gap-s rl-padding-x-s rl-padding-y-xs">
                        <button class="ms-icon-btn" @click=${this._handleMute} aria-label=${e?"Unmute":"Mute"}>${s}</button>
                        <wa-slider
                            class="ms-volume"
                            label="Volume"
                            min="0"
                            max="1"
                            step="0.01"
                            .value=${t.muted?0:t.volume}
                            .valueFormatter=${W_}
                            @input=${this._handleVolumeInput}
                        ></wa-slider>
                    </div>
                `)}
            </div>
        `}};Dl([z()],Wr.prototype,"_open",2);Dl([F(".ms-volume-btn")],Wr.prototype,"_speaker",2);Wr=Dl([T("ms-volume-control")],Wr);function W_(t){return`${Math.round(t*100)}%`}var X_=Object.defineProperty,G_=Object.getOwnPropertyDescriptor,Qf=(t,e,s,i)=>{for(var r=i>1?void 0:i?G_(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&X_(e,s,r),r};const J_={"ms-now":!0,"rl-column":!0,"rl-gap-s":!0};let Ea=class extends M{constructor(){super(...arguments),this.compact=!1,this._player=new x(this,Ns),this._track=new x(this,js),this._order=new x(this,Hs),this._shuffle=new x(this,Fn)}_handlePrevious(){v.dispatch(Bn())}_handleNext(){v.dispatch(wi())}render(){const t=this._track.value;if(!t)return $;const e=this._player.value,s=e.status==="error"?U_[e.error??"playback-failed"]??Jf:void 0,{next:i}=this._order.value,r=this._shuffle.value!==void 0;return c`
            <section class=${A({...J_,"ms-now--compact":this.compact})} aria-label="Now playing">
                <div class="ms-now-panel ms-now-cover ms-cover rl-column">
                    <ms-cover-tile class="rl-height-fill" .seed=${t.album??t.folder}></ms-cover-tile>
                    <div class="ms-now-controls rl-column rl-gap-xs rl-padding-x-m rl-padding-y-s">
                        <ms-seek-bar class="ms-now-meter" .fallbackDuration=${t.durationSec}></ms-seek-bar>
                        <div class="ms-now-transport rl-grid rl-gap-s">
                            ${Zf(r)}
                            <div class="rl-row rl-nowrap rl-gap-l">
                                <button class="ms-icon-btn ms-skip-btn" @click=${this._handlePrevious} aria-label="Previous track">${Tl}</button>
                                <ms-play-button large></ms-play-button>
                                <button class="ms-icon-btn ms-skip-btn" @click=${this._handleNext} ?disabled=${!i} aria-label="Next track">${Pl}</button>
                            </div>
                            ${E(!this.compact,()=>c`<ms-volume-control></ms-volume-control>`)}
                        </div>
                    </div>
                </div>
                ${Fl(t.title,Gh(t),ht(t.id))}
                ${E(s,()=>c`<div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${s}</div>`)}
            </section>
        `}};Qf([p({type:Boolean})],Ea.prototype,"compact",2);Ea=Qf([T("ms-now-playing")],Ea);const Z_=["shuffle","playlist","folder","stations","videos","artist","channel","similar","playlists","favorites","recent"],Q_={track:["folder","artist","playlists","favorites","recent"],video:["folder","videos","channel","playlists","favorites","recent"],station:["stations","similar","favorites","recent"]},t6={track:"folder",video:"videos",station:"stations"};function Ta(t,{shuffled:e=!1,playlist:s=!1}={}){const i=Q_[t];return t==="station"||!e&&!s?i:[...e?["shuffle"]:[],...s?["playlist"]:[],...i]}function e6(t){return t6[t]}function jd(t,e,s={}){const i=Ta(e,s);return i.includes(t)?t:i[0]}const tm="ms.sense.tab",Ud="ms.sense.shuffle",Hd="folder";function s6(t){return Z_.some(e=>e===t)}function i6(t){try{const e=t.getItem(tm);return s6(e)?e:Hd}catch{return Hd}}function r6(t,e){try{t.setItem(tm,e)}catch{}}const qd=new WeakMap;function n6(t,e){if(qd.get(t)===e)return!1;qd.set(t,e);try{if(t.getItem(Ud)===e)return!1;t.setItem(Ud,e)}catch{}return!0}let Yd;function o6(t){return Yd===t?!1:(Yd=t,!0)}function Ci(t){return{kind:"playlist",playlistId:t.id}}function em(t){return gt(t)?"favorites":"playlist"}function a6(t,e){return t.find(e)}function Kd(t){if(t.available)switch(t.kind){case"track":return Ge(t.track.folder?t.track.folder.split("/"):[]);case"video":return fs(Pn(t.video.artist));case"station":return ci()}switch(Y(t.ref)?.kind){case"video":return fs();case"station":return ci();default:return}}function sm(t){switch(t){case"not-connected":return"Dropbox is not connected";case"loading":return"Loading your library…";case"load-failed":return"Couldn’t load your library";case"not-in-library":return"No longer in your library";case"station-removed":return"Station removed";case"video-removed":return"Video removed"}}function Bl(t,e={}){const{currentStationRef:s,status:i}=v.getState().player;t===s&&(i==="playing"||i==="loading")||v.dispatch(Dt({ref:t,context:e.context??null,from:e.from})),e.stay||H("/player")}function im(t,e={}){const{currentVideoRef:s,status:i}=v.getState().player;t===s&&i!=="error"||v.dispatch(_e({ref:t,context:e.context??null,from:e.from})),e.stay||H("/player")}var l6=Object.defineProperty,c6=Object.getOwnPropertyDescriptor,jt=(t,e,s,i)=>{for(var r=i>1?void 0:i?c6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&l6(e,s,r),r};function d6(t){const e=Y(t)?.kind;return e==="station"||e==="video"?e:"track"}const u6={"ms-row":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-l":!0},ri={regular:52,compact:60},Yi=N([t=>t.library.tracks.entities,t=>t.library.scan.status,t=>t.connection.status,t=>t.radio.stations,t=>t.radio.found,t=>t.radio.failed,t=>t.radio.checking,Xt],(...t)=>t);let At=class extends M{constructor(){super(...arguments),this.items=[],this.compact=!1,this.stay=!1,this.search=!1,this.windowed=!1,this._viewport=new Ml(this,()=>({count:this.items.length,rowHeight:this._rowHeight})),this._inputs=new x(this,Yi),this._currentTrackId=new x(this,$l),this._currentStationRef=new x(this,kp),this._currentVideoRef=new x(this,Cy),this._status=new x(this,Vs)}get _rowHeight(){return this.compact?ri.compact:ri.regular}updated(t){const e=this._scroller;if(!e)return;const s=this._viewport.height===0;this._viewport.attach(e),(s||t.has("reveal"))&&this._revealItem(e)}_revealItem(t){const e=this.reveal===void 0?-1:this.items.findIndex(n=>n.ref===this.reveal);if(e===-1)return;const s=this._rowHeight,i=e*s,r=t.clientHeight;i>=t.scrollTop&&i+s<=t.scrollTop+r||(t.scrollTop=Math.max(0,i-(r-s)/2),this._viewport.handleScroll())}_handleScroll(){this._viewport.handleScroll()}_handleClick(t){const e=t.target;if(e.closest("ms-item-actions"))return;const s=e.closest(".ms-row")?.dataset.ref;if(!s)return;const i=v.getState(),r=nt(i,s);if(e.closest(".ms-row-go")){const l=Kd(r);l&&H(l,{reveal:s});return}if(!r.available)return;const n=this.context===void 0?{kind:"list",refs:this.items.map(l=>l.ref)}:this.context??void 0,o=this.stay||this.search,a=this.stay?void 0:this.from??e6(r.kind);r.kind==="track"?Ol(r.track.id,{stay:o,context:n,from:a}):r.kind==="video"?im(s,{stay:o,context:n,from:a}):Bl(s,{stay:o,context:n,from:a})}render(){this._inputs.value;const t=v.getState(),e=this._rowHeight;if(!this.windowed)return c`
                <div
                    class=${A({"ms-item-list":!0,"ms-rows--compact":this.compact})}
                    style=${K({"--ms-row-h":`${e}px`})}
                    role="list"
                    @click=${this._handleClick}
                >
                    ${Lt(this.items,r=>r.ref,r=>this._renderRow(r,nt(t,r.ref)))}
                </div>
            `;const{first:s,end:i}=this._viewport.range;return c`
            <div
                class=${A({"ms-item-list":!0,"ms-item-list--windowed":!0,"ms-rows--compact":this.compact,"rl-column":!0})}
                style=${K({"--ms-row-h":`${e}px`})}
            >
                <div class="ms-row-scroller rl-height-fill" @scroll=${this._handleScroll} @click=${this._handleClick}>
                    <div class="ms-row-spacer" style=${K({height:`${this.items.length*e}px`})}>
                        <div class="ms-row-window" role="list" style=${K({transform:`translateY(${s*e}px)`})}>
                            ${Lt(this.items.slice(s,i),r=>r.ref,(r,n)=>this._renderRow(r,nt(t,r.ref),s+n+1))}
                        </div>
                    </div>
                </div>
            </div>
        `}_renderRow(t,e,s){const i=e.available?e.kind:t.snapshot?.kind??d6(t.ref),r=e.available&&this._isCurrent(e),n=r&&this._status.value==="playing";let o,a,l;return e.available?e.kind==="track"?(o=e.track.title,a=this.compact?[e.track.artist,qe(e.track.durationSec)].filter(Boolean).join(" · "):e.track.artist??"–",l=this.compact?void 0:qe(e.track.durationSec)):e.kind==="video"?(o=e.video.title,a=e.video.subtitle):(o=e.station.name,a=Kf(dp(v.getState(),e.station.id))??e.station.subtitle):(o=t.snapshot?.title||(i==="station"?"A station":"A track"),a=sm(e.reason)),c`
            <div
                class=${A({...u6,"ms-row--current":r,"ms-row--unavailable":!e.available})}
                data-ref=${t.ref}
                role="listitem"
                aria-posinset=${s??$}
                aria-setsize=${s===void 0?$:this.items.length}
                aria-current=${r?"true":$}
                aria-disabled=${e.available?$:"true"}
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
                            ${E(l,d=>c`<span class="ms-row-time rl-text-m ms-text-muted">${d}</span>`)}
                            <ms-item-actions show="more" .ref=${t.ref} label=${o} playlist-id=${this.playlistId??$}></ms-item-actions>
                        </div>
                    `}
            </div>
        `}_renderSearchActions(t,e){return c`
            <div class="ms-row-actions rl-row rl-nowrap rl-gap-xs">
                <button class="ms-icon-btn ms-row-play" aria-label="Play ${e}" ?disabled=${!t.available}>${Ls}</button>
                <button class="ms-icon-btn ms-row-go" aria-label="Show where ${e} is" ?disabled=${Kd(t)===void 0}>${xe}</button>
            </div>
        `}_isCurrent(t){switch(t.kind){case"track":return t.track.id===this._currentTrackId.value;case"station":return t.ref===this._currentStationRef.value;case"video":return t.ref===this._currentVideoRef.value}}_renderLead(t,e,s,i,r){if(e==="video"){const o=t.available&&t.kind==="video"?t.video:void 0;return c`
                <span class="ms-row-lead">
                    <ms-cover-tile
                        class=${A({"ms-row-cover":!0,"ms-now-icon--playing":i})}
                        video
                        .seed=${r}
                        .icon=${o?.thumbnail}
                    ></ms-cover-tile>
                </span>
            `}if(e==="station")return c`
                <span class="ms-row-lead">
                    <ms-cover-tile class=${A({"ms-row-cover":!0,"ms-now-icon--playing":i})} station .seed=${r}></ms-cover-tile>
                </span>
            `;const n=s?c`<span class=${A({"ms-row-icon":!0,"ms-now-icon":!0,"ms-now-icon--playing":i})}>${bi}</span>`:c`<span class="ms-row-icon ms-row-icon--play">${t.available&&!this.search?Ls:bi}</span>`;return c`<span class="ms-row-lead rl-row rl-nowrap">${n}</span>`}};jt([p({attribute:!1})],At.prototype,"items",2);jt([p({type:Boolean})],At.prototype,"compact",2);jt([p({type:Boolean})],At.prototype,"stay",2);jt([p({type:Boolean})],At.prototype,"search",2);jt([p({attribute:!1})],At.prototype,"context",2);jt([p({attribute:!1})],At.prototype,"from",2);jt([p({attribute:"playlist-id"})],At.prototype,"playlistId",2);jt([p({type:Boolean})],At.prototype,"windowed",2);jt([p({attribute:!1})],At.prototype,"reveal",2);jt([F(".ms-row-scroller")],At.prototype,"_scroller",2);At=jt([T("ms-item-list")],At);const h6=new Intl.Collator(void 0,{sensitivity:"base"});function p6(t,e){const s=new Set(t.tags);return e.filter(i=>i.ref!==t.ref).map(i=>({other:i,shared:i.tags.filter(r=>s.has(r)).length,sameCountry:t.country!==void 0&&i.country===t.country})).filter(({shared:i,sameCountry:r})=>i>0||r).sort((i,r)=>r.shared-i.shared||Number(r.sameCountry)-Number(i.sameCountry)||h6.compare(i.other.name,r.other.name)).map(({other:i})=>i)}function Pa(t){const[e]=t.tags,{country:s}=t;if(!(e===void 0&&s===void 0))return{...e===void 0?{}:{genre:e},...s===void 0?{}:{country:s}}}var f6=Object.defineProperty,m6=Object.getOwnPropertyDescriptor,Ks=(t,e,s,i)=>{for(var r=i>1?void 0:i?m6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&f6(e,s,r),r};const v6={"ms-row":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-l":!0},Wd={regular:52,compact:60},g6=t=>t.radio;let ss=class extends M{constructor(){super(...arguments),this.stations=[],this.compact=!1,this.stay=!1,this.results=!1,this._currentRef=new x(this,kp),this._status=new x(this,Vs),this._notes=new x(this,g6)}_handleClick(t){const e=t.target;if(e.closest("ms-item-actions"))return;const s=e.closest(".ms-row")?.dataset.ref;if(!s)return;const i=this.context??{kind:"list",refs:this.stations.map(r=>r.ref)};Bl(s,this.stay?{stay:!0,context:i}:{context:i,from:"stations"})}render(){const t=this.compact?Wd.compact:Wd.regular;return c`
            <div
                class=${A({"ms-station-list":!0,"ms-rows--compact":this.compact})}
                style=${K({"--ms-row-h":`${t}px`})}
                role="list"
                @click=${this._handleClick}
            >
                ${Lt(this.stations,e=>e.ref,e=>this._renderRow(e))}
            </div>
        `}_detail(t){this._notes.value;const e=Kf(dp(v.getState(),t.id));return e||(this.results?[t.kept?"In your stations":void 0,t.subtitle,t.format].filter(Boolean).join(" · "):t.subtitle)}_renderRow(t){const e=t.ref===this._currentRef.value,s=e&&this._status.value==="playing",i=this._detail(t);return c`
            <div
                class=${A({...v6,"ms-row--current":e})}
                data-ref=${t.ref}
                title=${t.name}
                role="listitem"
                aria-current=${e?"true":$}
            >
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <ms-cover-tile class=${A({"ms-row-cover":!0,"ms-now-icon--playing":s})} station .seed=${t.name}></ms-cover-tile>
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
        `}};Ks([p({attribute:!1})],ss.prototype,"stations",2);Ks([p({type:Boolean})],ss.prototype,"compact",2);Ks([p({type:Boolean})],ss.prototype,"stay",2);Ks([p({attribute:!1})],ss.prototype,"context",2);Ks([p({type:Boolean})],ss.prototype,"results",2);ss=Ks([T("ms-station-list")],ss);var w6=Object.defineProperty,y6=Object.getOwnPropertyDescriptor,qn=(t,e,s,i)=>{for(var r=i>1?void 0:i?y6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&w6(e,s,r),r};let ki=class extends M{constructor(){super(...arguments),this.ref="",this.compact=!1,this.sheet=!1,this._kept=new x(this,Bs)}_handleListClick(t){const e=t.target;this.sheet&&e.closest(".ms-row")&&!e.closest("ms-item-actions")&&v.dispatch(et())}_handleFindMore(){const t=Ze(v.getState(),this.ref),e=t&&Pa(t);e&&(this.sheet&&v.dispatch(et()),H(Ve({view:"stations",filter:e}),{dive:!0}))}render(){this._kept.value;const t=Ze(v.getState(),this.ref);if(!t||!Pa(t))return c`<p class="ms-text-muted rl-padding-x-l">A station added by its link has no genre or country to find others by.</p>`;const e=p6(t,this._kept.value);return c`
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
                        <span class="ms-row-icon">${_i}</span>
                        <span class="ms-row-main rl-text-truncate rl-width-fill">Find more online</span>
                        <span class="ms-row-icon ms-text-muted">${xe}</span>
                    </button>
                </div>
            </div>
        `}};qn([p()],ki.prototype,"ref",2);qn([p({type:Boolean})],ki.prototype,"compact",2);qn([p({type:Boolean})],ki.prototype,"sheet",2);ki=qn([T("ms-more-like-this")],ki);const b6=1440*60*1e3,_6=6;function x6(t,e){const s=Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()),i=Date.UTC(e.getFullYear(),e.getMonth(),e.getDate());return Math.round((i-s)/b6)}function $6(t,e,s){const i=new Date(t),r=new Date(e),n=x6(i,r);if(n<=0)return i.toLocaleTimeString(s,{hour:"2-digit",minute:"2-digit"});if(n===1)return"Yesterday";if(n<=_6)return i.toLocaleDateString(s,{weekday:"short"});const o=i.getFullYear()===r.getFullYear();return i.toLocaleDateString(s,o?{day:"numeric",month:"short"}:{day:"numeric",month:"short",year:"numeric"})}var C6=Object.defineProperty,k6=Object.getOwnPropertyDescriptor,os=(t,e,s,i)=>{for(var r=i>1?void 0:i?k6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&C6(e,s,r),r};const Oo={"ms-row":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-l":!0},Xd={regular:44,compact:56},S6=4;let Ce=class extends M{constructor(){super(),this.rows=[],this.compact=!1,this.viewKey="",this.stay=!1,this._atEnd=!0,this._status=new x(this,Vs),this._viewport=new Ml(this,()=>({count:this.rows.length,rowHeight:this._rowHeight})),this._viewport.scrollTop=Number.POSITIVE_INFINITY}willUpdate(t){t.has("viewKey")&&(this._atEnd=!0,this._viewport.scrollTop=Number.POSITIVE_INFINITY)}updated(){const t=this._scroller;t&&(this._viewport.attach(t),this._atEnd&&(t.scrollTop=t.scrollHeight))}get _rowHeight(){return this.compact?Xd.compact:Xd.regular}_handleScroll(){this._viewport.handleScroll();const t=this._scroller;t&&(this._atEnd=t.scrollHeight-t.scrollTop-t.clientHeight<=S6)}_handleLatest(){this._atEnd=!0,this._scroller&&(this._scroller.scrollTop=this._scroller.scrollHeight)}_handleClick(t){const e=t.target;if(t.defaultPrevented||e.closest("ms-item-actions"))return;const s=e.closest(".ms-row"),{track:i,ref:r}=s?.dataset??{},n={stay:this.stay,from:"recent"};i?Ol(i,n):r&&Y(r)?.kind==="video"?im(r,n):r&&Bl(r,n)}_renderRow(t,e,s,i){const r=$6(t.playedAt,s);if(t.kind==="station")return this._renderStation(t,t.station,e,r,i);if(t.kind==="video")return this._renderVideo(t,t.video,e,r,i);const{track:n}=t,o=t.current?c`<span class=${A({"ms-row-icon":!0,"ms-now-icon":!0,"ms-now-icon--playing":i})}>${bi}</span>`:c`<span class="ms-row-icon ms-row-icon--play">${Ls}</span>`,a=c`<ms-item-actions show="more" .ref=${ht(n.id)} label=${n.title}></ms-item-actions>`,l=A({...Oo,"ms-row--current":t.current});return this.compact?c`
                <div class=${l} data-track=${n.id} title=${n.path} role="listitem" aria-posinset=${e} aria-setsize=${this.rows.length} aria-current=${t.current?"true":$}>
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
            <div class=${l} data-track=${n.id} title=${n.path} role="listitem" aria-posinset=${e} aria-setsize=${this.rows.length} aria-current=${t.current?"true":$}>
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
        `}_renderStation(t,e,s,i,r){const n=A({...Oo,"ms-row--current":t.current}),o=c`
            <span class="ms-row-lead">
                <ms-cover-tile class=${A({"ms-row-cover":!0,"ms-now-icon--playing":t.current&&r})} station .seed=${e.name}></ms-cover-tile>
            </span>
        `,a=c`<ms-item-actions show="more" .ref=${e.ref} label=${e.name}></ms-item-actions>`;return this.compact?c`
                <div class=${n} data-ref=${e.ref} title=${e.name} role="listitem" aria-posinset=${s} aria-setsize=${this.rows.length} aria-current=${t.current?"true":$}>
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
            <div class=${n} data-ref=${e.ref} title=${e.name} role="listitem" aria-posinset=${s} aria-setsize=${this.rows.length} aria-current=${t.current?"true":$}>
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
        `}_renderVideo(t,e,s,i,r){const n=A({...Oo,"ms-row--current":t.current}),o=c`
            <span class="ms-row-lead">
                <ms-cover-tile class=${A({"ms-row-cover":!0,"ms-now-icon--playing":t.current&&r})} video .seed=${e.title} .icon=${e.thumbnail}></ms-cover-tile>
            </span>
        `,a=c`<ms-item-actions show="more" .ref=${e.ref} label=${e.title}></ms-item-actions>`;return this.compact?c`
                <div class=${n} data-ref=${e.ref} title=${e.title} role="listitem" aria-posinset=${s} aria-setsize=${this.rows.length} aria-current=${t.current?"true":$}>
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
            <div class=${n} data-ref=${e.ref} title=${e.title} role="listitem" aria-posinset=${s} aria-setsize=${this.rows.length} aria-current=${t.current?"true":$}>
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
            <div class=${A({"ms-recent-list":!0,"ms-rows--compact":this.compact,"rl-column":!0})} style=${K({"--ms-row-h":`${e}px`})}>
                <div class="ms-row-scroller rl-height-fill" @scroll=${this._handleScroll} @click=${this._handleClick}>
                    <div class="ms-row-spacer" style=${K({height:`${this.rows.length*e}px`})}>
                        <div class="ms-row-window" role="list" style=${K({transform:`translateY(${s*e}px)`})}>
                            ${Lt(this.rows.slice(s,i),n=>n.key,(n,o)=>this._renderRow(n,s+o+1,r,t))}
                        </div>
                    </div>
                </div>
                ${this._atEnd?$:c`
                    <button class="ms-latest-btn rl-row rl-nowrap rl-gap-xs" @click=${this._handleLatest}>
                        ${z4}
                        Latest
                    </button>
                `}
            </div>
        `}};os([p({attribute:!1})],Ce.prototype,"rows",2);os([p({type:Boolean})],Ce.prototype,"compact",2);os([p({attribute:"view-key"})],Ce.prototype,"viewKey",2);os([p({type:Boolean})],Ce.prototype,"stay",2);os([z()],Ce.prototype,"_atEnd",2);os([F(".ms-row-scroller")],Ce.prototype,"_scroller",2);Ce=os([T("ms-recent-list")],Ce);var L6=Object.defineProperty,A6=Object.getOwnPropertyDescriptor,Ws=(t,e,s,i)=>{for(var r=i>1?void 0:i?A6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&L6(e,s,r),r};const E6={shuffle:{label:"Shuffle",short:"Shuffle"},playlist:{label:"Playlist",short:"Playlist"},folder:{label:"This folder",short:"Folder"},stations:{label:"Stations",short:"Stations"},videos:{label:"Videos",short:"Videos"},artist:{label:"Artist",short:"Artist"},channel:{label:"Channel",short:"Channel"},similar:{label:"More like this",short:"More like this"},playlists:{label:"Playlists",short:"Lists"},favorites:{label:"Favorites",short:"Favs"},recent:{label:"Recent",short:"Recent"}},rm=[],T6={kind:"shuffle"},P6=N([Fn],t=>t?t.refs.map(e=>({ref:e})):rm),R6=N([yl],({favorites:t,others:e})=>[...t,...e].map(s=>({ref:s.ref}))),M6=N([yl],({context:t})=>t),O6=N([Xt],t=>t.map(e=>({ref:e.ref}))),I6=N([Jy],t=>t?t.videos.map(e=>({ref:e.ref})):rm),Gd=t=>t.map(e=>({kind:"track",track:e}));function z6(t){return`${t.toLocaleString()} ${t===1?"track":"tracks"}`}function nm(t){return t.by==="artist"?`by ${t.label}`:`from ${t.label}`}function F6(t){return t?`No favorites ${nm(t)} yet`:"No favorites yet"}function D6(t){return t?`Nothing ${nm(t)} played yet`:"Nothing played yet"}let is=class extends M{constructor(){super(...arguments),this.compact=!1,this._tab=i6(sessionStorage),this._favoritesScope="narrowed",this._recentScope="all",this._confirmingClear=!1,this._now=new x(this,ce),this._shuffle=new x(this,Fn),this._shuffleItems=new x(this,P6),this._playedFrom=new x(this,_y),this._playedPlaylist=new x(this,t3),this._stationItems=new x(this,R6),this._stationsContext=new x(this,M6),this._videoItems=new x(this,O6),this._videoFolderItems=new x(this,I6),this._siblings=new x(this,Xy),this._albums=new x(this,Gy),this._channel=new x(this,Zy),this._playlists=new x(this,Qy),this._favorites=new x(this,tf),this._narrowedFavorites=new x(this,i3),this._favoritesNarrowing=new x(this,Qp),this._favoriteStations=new x(this,ip),this._recent=new x(this,Sl),this._narrowedRecent=new x(this,s3),this._recentNarrowing=new x(this,Zp),this._stored=new x(this,Wp),this._awaitsListing=new x(this,Kp)}_select(t){this._tab=t,r6(sessionStorage,t)}get _shuffled(){return this._shuffle.value!==void 0&&this._now.value?.kind!=="station"}get _tabOptions(){return{shuffled:this._shuffle.value!==void 0,playlist:this._playedPlaylist.value!==void 0}}willUpdate(){const t=this._playedFrom.value;t&&o6(t.id)&&(this._select(t.tab),t.tab==="favorites"&&(this._favoritesScope="all"));const e=this._shuffle.value;e&&this._shuffled&&n6(sessionStorage,e.id)&&this._select("shuffle")}_handleKeydown(t){const e=this._now.value;if(!e)return;const s=Ta(e.kind,this._tabOptions),i=s.indexOf(jd(this._tab,e.kind,this._tabOptions)),r=t.key==="ArrowRight"?i+1:t.key==="ArrowLeft"?i-1:t.key==="Home"?0:t.key==="End"?s.length-1:void 0;r!==void 0&&(t.preventDefault(),this._select(s[(r+s.length)%s.length]),this.updateComplete.then(()=>this.querySelector("[role=tab][aria-selected=true]")?.focus()))}_handleAskClear(){this._confirmingClear=!0}_handleCancelClear(){this._confirmingClear=!1}_handleClear(){v.dispatch(Yp()),this._confirmingClear=!1}render(){const t=this._now.value;if(!t)return $;const e=jd(this._tab,t.kind,this._tabOptions);return c`
            <div class="ms-sense rl-column">
                <div class="ms-sense-strip rl-row rl-nowrap rl-gap-xs" role="tablist" aria-label="What to play next" @keydown=${this._handleKeydown}>
                    ${Ta(t.kind,this._tabOptions).map(s=>this._renderTab(s,s===e,t))}
                </div>
                <div class="ms-sense-panel rl-column rl-height-fill" role="tabpanel" id="ms-sense-panel" aria-labelledby="ms-sense-tab-${e}">
                    ${this._renderPanel(e,t)}
                </div>
            </div>
        `}_renderTab(t,e,s){const i=E6[t],r=t==="artist"&&s.kind==="track"?s.track.artist:t==="channel"&&s.kind==="video"?s.video.channel:void 0,o=(t==="playlist"?this._playedPlaylist.value?.name:void 0)??(r&&!this.compact?r:this.compact?i.short:i.label);return c`
            <button
                class=${A({"ms-sense-tab":!0,"ms-sense-tab--selected":e})}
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
                .reveal=${Xp(e)}
                playlist-id=${i??$}
                ?compact=${this.compact}
                windowed
                stay
            ></ms-item-list>
        `}_renderShuffle(t){return this._renderWholeList(this._shuffleItems.value,t,T6)}_renderPlayedPlaylist(t){const e=this._playedPlaylist.value;return e?e.entries.length===0?this._renderEmpty("Nothing in this playlist","Use ⋮ › Add to playlist to put something in it."):this._renderWholeList(e.entries,t,Ci(e),e.id):$}_renderStations(t){const e=this._stationItems.value;return e.length===0?this._renderEmpty("No stations of your own yet","Stations you add show up here, as in Radio."):this._renderWholeList(e,t,this._stationsContext.value)}_renderVideos(t){const e=this._videoItems.value;return e.length===0?this._renderEmpty("No videos yet","Videos you add show up here, as in YouTube."):this._renderWholeList(e,t)}_renderVideoFolder(t){return this._renderWholeList(this._videoFolderItems.value,t)}_renderFolder(t){return this._renderTrackList(Gd(this._siblings.value),`sense/folder/${t.folderKey}`,t)}_renderArtist(t){const e=this._albums.value;if(e.length===0)return this._renderEmpty("No artist known for this track","A file named “Artist - Title” gives its artist. Reading the tags will find more.");const s=e.flatMap(i=>[{kind:"heading",key:i.key,title:[i.year,i.name].filter(r=>r!==void 0).join(" · "),detail:z6(i.tracks.length)},...Gd(i.tracks)]);return this._renderTrackList(s,`sense/artist/${t.artist?.toLowerCase()??""}`,t)}_renderChannel(t){const e=this._channel.value;return e.length===0?this._renderEmpty(`No other videos from ${t}`,"Videos you add from this channel show up here."):this._renderItems(e.map(s=>({ref:s.ref})))}_renderSimilar(t){return t.kind!=="station"?$:c`
            <div class="rl-scroll rl-height-fill">
                <div class="rl-padding-y-s">
                    <ms-more-like-this .ref=${t.station.ref} ?compact=${this.compact}></ms-more-like-this>
                </div>
            </div>
        `}_renderPlaylists(){const t=this._playlists.value;return t.length===0?this._renderEmpty("Not in a playlist yet","Use ⋮ › Add to playlist to put it in one. Each playlist it is in shows up here."):c`
            <div class="rl-scroll rl-height-fill">
                <div class="rl-column rl-gap-l rl-padding-y-s">
                    ${Lt(t,e=>e.id,e=>c`
                        <section class="rl-column rl-gap-xs" aria-labelledby="ms-sense-list-${e.id}">
                            <h3 id="ms-sense-list-${e.id}" class="ms-section-title rl-row rl-nowrap rl-gap-s rl-text-s rl-padding-x-l">
                                <span class="rl-font-bold rl-text-uppercase rl-text-truncate">${e.name}</span>
                                <span class="ms-text-muted">${Cl(e)}</span>
                            </h3>
                            <ms-item-list
                                .items=${e.entries}
                                .context=${Ci(e)}
                                playlist-id=${e.id}
                                ?compact=${this.compact}
                                stay
                            ></ms-item-list>
                        </section>
                    `)}
                </div>
            </div>
        `}_renderFavorites(){const t=this._favoritesNarrowing.value,e=t?this._favoritesScope:"all",s=t?this._renderChips(t,e,["narrowed","all"],"All favorites",n=>{this._favoritesScope=n}):$,i=e==="narrowed"?this._narrowedFavorites.value:this._favorites.value,r=i.length>0?this._renderItems(i):this._renderEmpty(F6(e==="narrowed"?t:void 0),"Tap the heart to add one.");return c`
            ${E(t,()=>c`<div class="ms-chips rl-row rl-gap-s rl-padding-x-l rl-padding-y-s">${s}</div>`)}
            ${r}
        `}_renderFavoriteStations(){const t=this._favoriteStations.value;return t.length===0?this._renderEmpty("No favorite stations yet","Tap the heart to add one."):this._renderItems(t.map(e=>({ref:e})))}_renderRecent(){const t=this._recentNarrowing.value,e=t?this._recentScope:"all",s=e==="narrowed"?this._narrowedRecent.value:this._recent.value,i=this._stored.value>0,r=this._awaitsListing.value,n=s.length>0?c`<ms-recent-list class="rl-height-fill" .rows=${s} ?compact=${this.compact} view-key=${e==="all"?"all":t?.label??""} stay></ms-recent-list>`:r?$:this._renderEmpty(D6(e==="narrowed"?t:void 0),"What you play shows up here once you’ve listened for 15 seconds, or 30 to a station.");let o=$;return this._confirmingClear&&i?o=c`<div class="rl-column rl-gap-s rl-padding-x-l rl-padding-y-s">${Gf(this._handleCancelClear,this._handleClear,"s")}</div>`:(t||i)&&(o=c`
                <div class="ms-chips rl-row rl-nowrap rl-gap-s rl-padding-x-l rl-padding-y-s">
                    <div class="rl-row rl-gap-s rl-width-fill">
                        ${t?this._renderChips(t,e,["all","narrowed"],"All recent",a=>{this._recentScope=a}):$}
                    </div>
                    ${E(i,()=>c`<wa-button size="s" @click=${this._handleAskClear}>Clear</wa-button>`)}
                </div>
            `),c`${o}${E(r,()=>c`<ms-scan-status></ms-scan-status>`)}${n}`}_renderChips(t,e,s,i,r){const n={narrowed:t.label,all:i};return c`
            <div class="rl-row rl-gap-s" role="radiogroup">
                ${s.map(o=>c`
                    <button
                        class=${A({"ms-chip":!0,"ms-chip--on":o===e})}
                        role="radio"
                        aria-checked=${o===e?"true":"false"}
                        @click=${()=>r(o)}
                    ><span class="rl-text-truncate">${n[o]}</span></button>
                `)}
            </div>
        `}};Ws([p({type:Boolean})],is.prototype,"compact",2);Ws([z()],is.prototype,"_tab",2);Ws([z()],is.prototype,"_favoritesScope",2);Ws([z()],is.prototype,"_recentScope",2);Ws([z()],is.prototype,"_confirmingClear",2);is=Ws([T("ms-sense-tabs")],is);var B6=Object.defineProperty,N6=Object.getOwnPropertyDescriptor,om=(t,e,s,i)=>{for(var r=i>1?void 0:i?N6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&B6(e,s,r),r};const V6={"ms-now":!0,"rl-column":!0,"rl-gap-s":!0};let Ra=class extends M{constructor(){super(...arguments),this.compact=!1,this._player=new x(this,Ns),this._station=new x(this,Sp),this._order=new x(this,Hs)}_handlePrevious(){v.dispatch(Bn())}_handleNext(){v.dispatch(wi())}render(){const t=this._station.value;if(!t)return $;const e=this._player.value,{previous:s,next:i}=this._order.value;return c`
            <section class=${A({...V6,"ms-now--compact":this.compact})} aria-label="Now playing">
                <div class="ms-now-panel ms-now-cover ms-cover rl-column">
                    <ms-cover-tile class="rl-height-fill" station .seed=${t.name}></ms-cover-tile>
                    <div class="ms-now-controls rl-column rl-gap-xs rl-padding-x-m rl-padding-y-s">
                        <p class="ms-now-meter rl-row rl-nowrap rl-gap-s rl-justify-center">
                            ${E(e.status==="playing",()=>c`<span class="ms-live-badge rl-text-s rl-font-bold rl-text-uppercase">Live</span>`)}
                            <span class="rl-text-truncate ms-text-muted" role="status">${Yf(e)}</span>
                        </p>
                        <div class="ms-now-transport rl-grid rl-gap-s">
                            <span></span>
                            <div class="rl-row rl-nowrap rl-gap-l">
                                <button class="ms-icon-btn ms-skip-btn" @click=${this._handlePrevious} ?disabled=${!s} aria-label="Previous station">${Tl}</button>
                                <ms-play-button large></ms-play-button>
                                <button class="ms-icon-btn ms-skip-btn" @click=${this._handleNext} ?disabled=${!i} aria-label="Next station">${Pl}</button>
                            </div>
                            ${E(!this.compact,()=>c`<ms-volume-control></ms-volume-control>`)}
                        </div>
                    </div>
                </div>
                ${Fl(t.name,t.subtitle||void 0,t.ref)}
                ${E(e.status==="error",()=>c`<div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${P_}</div>`)}
            </section>
        `}};om([p({type:Boolean})],Ra.prototype,"compact",2);Ra=om([T("ms-station-now-playing")],Ra);var j6=Object.defineProperty,U6=Object.getOwnPropertyDescriptor,Nl=(t,e,s,i)=>{for(var r=i>1?void 0:i?U6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&j6(e,s,r),r};const H6={"ms-now":!0,"rl-column":!0,"rl-gap-s":!0};let Xr=class extends M{constructor(){super(...arguments),this.compact=!1,this._player=new x(this,Ns),this._video=new x(this,Lp),this._shuffle=new x(this,Fn)}updated(){this._stage&&this.isConnected&&si().dock(this._stage)}disconnectedCallback(){super.disconnectedCallback(),this._stage&&si().undock(this._stage)}render(){const t=this._video.value;if(!t)return $;const e=this._player.value,s=e.status==="error"?H_[e.error??"playback-failed"]??Jf:void 0;return c`
            <section class=${A({...H6,"ms-now--compact":this.compact})} aria-label="Now playing">
                <div class="ms-now-panel ms-now-video rl-frame">
                    <div class="ms-video-stage" role="img" aria-label="The video, ${t.title}"></div>
                    ${E(e.status==="idle"||e.status==="error",()=>c`<ms-play-button large></ms-play-button>`)}
                </div>
                ${Fl(t.title,t.artist??t.channel,t.ref,Zf(this._shuffle.value!==void 0))}
                ${E(s,()=>c`<div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${s}</div>`)}
            </section>
        `}};Nl([p({type:Boolean})],Xr.prototype,"compact",2);Nl([F(".ms-video-stage")],Xr.prototype,"_stage",2);Xr=Nl([T("ms-video-now-playing")],Xr);var q6=Object.defineProperty,Y6=Object.getOwnPropertyDescriptor,am=(t,e,s,i)=>{for(var r=i>1?void 0:i?Y6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&q6(e,s,r),r};let Ma=class extends M{constructor(){super(...arguments),this._now=new x(this,ce),this._recent=new x(this,Sl),this._awaitsListing=new x(this,Kp),this._stored=new x(this,Wp),this._awaitingLibrary=new x(this,$y),this._connection=new x(this,Vt),this._compact=new Ss(this,Vi),this._sideBySide=new Ss(this,g4),this._confirmingClear=!1}updated(){this._connection.value==="connected"&&v.dispatch(vi())}_handleAskClear(){this._confirmingClear=!0}_handleCancelClear(){this._confirmingClear=!1}_handleClear(){v.dispatch(Yp()),this._confirmingClear=!1}render(){const t=this._now.value;return c`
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
        `}_renderTop(t,e){switch(t.kind){case"track":return c`<ms-now-playing ?compact=${e}></ms-now-playing>`;case"video":return c`<ms-video-now-playing ?compact=${e}></ms-video-now-playing>`;case"station":return c`<ms-station-now-playing ?compact=${e}></ms-station-now-playing>`}}_renderLoading(){return c`<p class="ms-text-muted rl-text-center rl-padding-y-2xl" role="status">Loading your library…</p>`}_renderNothing(){const t=this._recent.value,e=this._awaitsListing.value,s=this._stored.value>0;return t.length===0&&!e?c`<div class="rl-column rl-height-fill">${ts("Nothing playing")}</div>`:c`
            <div class="ms-player-body rl-column rl-gap-m rl-padding-y-m rl-height-fill">
                <p class="ms-text-muted rl-text-center rl-padding-x-l rl-padding-y-l">Nothing playing</p>
                <section class="ms-player-recent rl-column rl-height-fill" aria-labelledby="ms-player-recent">
                    <div class="rl-row rl-nowrap rl-gap-s rl-padding-x-l rl-padding-y-xs">
                        <h2 id="ms-player-recent" class="ms-section-title rl-width-fill rl-text-s rl-font-bold rl-text-uppercase ms-text-muted">Recent</h2>
                        ${E(s&&!this._confirmingClear,()=>c`<wa-button size="s" @click=${this._handleAskClear}>Clear</wa-button>`)}
                    </div>
                    ${E(s&&this._confirmingClear,()=>c`
                        <div class="rl-column rl-gap-s rl-padding-x-l rl-padding-y-s">${Gf(this._handleCancelClear,this._handleClear,"s")}</div>
                    `)}
                    ${E(e,()=>c`<ms-scan-status></ms-scan-status>`)}
                    ${E(t.length>0,()=>c`<ms-recent-list class="rl-height-fill" .rows=${t} ?compact=${this._compact.matches} stay></ms-recent-list>`)}
                </section>
            </div>
        `}};am([z()],Ma.prototype,"_confirmingClear",2);Ma=am([T("ms-player-page")],Ma);const Jd=new WeakSet;function Vl(t){if(!(t.reveal===void 0||Jd.has(t)))return Jd.add(t),t.reveal}function jl(t,e){if(!t||!e)return;const s=t.getBoundingClientRect(),{top:i,bottom:r}=e.getBoundingClientRect();i>=s.top&&r<=s.bottom||(t.scrollTop+=i-s.top-(s.height-(r-i))/2)}var K6=Object.defineProperty,W6=Object.getOwnPropertyDescriptor,Ul=(t,e,s,i)=>{for(var r=i>1?void 0:i?W6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&K6(e,s,r),r};const X6=[{label:"+ New playlist",run:()=>qs("playlist")}];let Gr=class extends M{constructor(){super(...arguments),this.route={page:"playlists"},this._playlists=new x(this,Te),this._inputs=new x(this,Yi),this._connection=new x(this,Vt),this._compact=new Ss(this,Vi)}get _playlistId(){return this.route.playlistId}updated(t){if(this._connection.value==="connected"&&v.dispatch(vi()),!t.has("route")||this.route.playlistId!==void 0)return;const e=Vl(this.route);e!==void 0&&jl(this._body,this.querySelector(`[data-playlist="${CSS.escape(e)}"]`))}_handleOpen(t){const e=t.target;if(e.closest("ms-list-actions"))return;const s=e.closest(".ms-row")?.dataset.playlist;s&&(t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0||(t.preventDefault(),tl(se(s),this._playlistId===void 0?0:1)))}_handleBack(){Oi(se())}_handleConnect(){qs("dropbox")}render(){const t=this._playlistId;if(this._compact.matches)return t===void 0?this._renderList():this._renderOpen(t);const e=t!==void 0;return c`
            <div class="ms-playlists rl-row rl-nowrap">
                <div class=${A({"ms-column":e,"rl-width-fill":!e,"rl-height-fill":!0})}>${this._renderList()}</div>
                ${e?c`<div class="rl-width-fill rl-height-fill">${this._renderOpen(t)}</div>`:$}
            </div>
        `}_renderOpen(t){const e=this._playlists.value.find(s=>s.id===t);return e?this._renderPlaylist(e):this._renderMissing()}_renderList(){const t=this._playlists.value,e=t.length===1;return c`
            <div class="ms-playlists rl-column">
                ${E(this._playlistId===void 0,()=>Ot({title:"Playlists"}))}
                <div class="ms-playlists-body rl-column rl-gap-0 rl-height-fill rl-scroll">
                    <div class="ms-nav-list" role="list" @click=${this._handleOpen}>
                        ${Lt(t,s=>s.id,s=>this._renderRow(s))}
                    </div>
                    ${E(e,()=>ts("No playlists",X6))}
                </div>
            </div>
        `}_renderRow(t){const e=gt(t),s=t.entries.length,i=t.id===this._playlistId;return c`
            <div
                class=${A({"ms-row":!0,"ms-nav-row":!0,"ms-playlist-row":!0,"ms-row--open":i,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-l":!0})}
                role="listitem"
                aria-current=${i?"true":$}
                data-playlist=${t.id}
            >
                <span class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class=${A({"ms-row-lead":!0,"ms-row-icon":!0,"ms-row-heart--on":e})}>${e?Hi:Ui}</span>
                    <a class="ms-row-main rl-text-truncate rl-width-fill" href=${Ht(se(t.id))}>${t.name}</a>
                </span>
                <span class="ms-row-meta rl-row rl-nowrap rl-gap-xs ms-text-muted">
                    <span class="ms-playlist-count" aria-label="${s.toLocaleString()} ${s===1?"item":"items"}">${s.toLocaleString()}</span>
                    <span class="ms-row-icon">${xe}</span>
                </span>
                <ms-list-actions .list=${{kind:"playlist",playlistId:t.id}} label=${t.name}></ms-list-actions>
            </div>
        `}_renderPlaylist(t){this._inputs.value;const e=gt(t),{entries:s}=t,i=v.getState(),r=s.some(o=>{const a=nt(i,o.ref);return!a.available&&a.reason==="not-connected"}),n=Ot({back:{label:"Playlists",path:se()},title:t.name,menu:{kind:"playlist",playlistId:t.id}});return t.entries.length===0?c`
                <div class="ms-playlists rl-column">
                    ${n}
                    <div class="rl-column rl-height-fill rl-scroll">${ts(e?"No favorites":"Nothing in this playlist")}</div>
                </div>
            `:c`
            <div class="ms-playlists rl-column">
                ${n}
                <div class="rl-height-fill rl-scroll">
                    ${E(r&&this._connection.value!=="restoring",()=>c`
                        <div class="ms-notice rl-row rl-nowrap rl-gap-m rl-padding-m rl-radius-m ms-radio-notice" role="status">
                            <span class="rl-text-m rl-width-fill">Some tracks here are in your Dropbox, which isn’t connected.</span>
                            <wa-button size="s" @click=${this._handleConnect}>Connect</wa-button>
                        </div>
                    `)}
                    <ms-item-list
                        .items=${s}
                        .context=${Ci(t)}
                        .from=${em(t)}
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
        `}};Ul([p({attribute:!1})],Gr.prototype,"route",2);Ul([F(".ms-playlists-body")],Gr.prototype,"_body",2);Gr=Ul([T("ms-playlists-page")],Gr);var G6=Object.defineProperty,J6=Object.getOwnPropertyDescriptor,Yn=(t,e,s,i)=>{for(var r=i>1?void 0:i?J6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&G6(e,s,r),r};const Z6=[{label:"Search stations",run:zf},{label:"Add URL…",run:()=>qs("station")}];let Si=class extends M{constructor(){super(...arguments),this.route={page:"radio"},this.compact=!1,this._stations=new x(this,yl)}updated(t){if(!t.has("route"))return;const e=Vl(this.route);e!==void 0&&this._reveal(e)}async _reveal(t){await Promise.all([...this.querySelectorAll("ms-station-list")].map(e=>e.updateComplete)),jl(this._body,this.querySelector(`.ms-row[data-ref="${CSS.escape(t)}"]`))}render(){const{favorites:t,others:e,context:s}=this._stations.value;return c`
            <div class="ms-radio rl-column">
                ${Ot({title:"Radio"})}
                <div class="ms-radio-body rl-column rl-gap-l rl-padding-y-m rl-height-fill rl-scroll">
                    ${t.length+e.length>0?c`
                            ${this._renderSection("favorites","Favorites",t,s)}
                            ${this._renderSection("yours",t.length>0?"Other stations":"Your stations",e,s)}
                        `:ts("No radio stations",Z6)}
                </div>
            </div>
        `}_renderSection(t,e,s,i){return s.length===0?$:c`
            <section class="rl-column rl-gap-xs" aria-labelledby="ms-radio-${t}">
                <h2 id="ms-radio-${t}" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted rl-padding-x-l">
                    ${e} · ${s.length.toLocaleString()}
                </h2>
                <ms-station-list .stations=${s} .context=${i} ?compact=${this.compact}></ms-station-list>
            </section>
        `}};Yn([p({attribute:!1})],Si.prototype,"route",2);Yn([p({type:Boolean})],Si.prototype,"compact",2);Yn([F(".ms-radio-body")],Si.prototype,"_body",2);Si=Yn([T("ms-radio-source")],Si);const Q6="https://all.api.radio-browser.info/json/servers",t5=100,e5=100,s5=1e4;class Jr extends Error{constructor(){super("No server of the station directory answered."),this.name="DirectoryUnavailableError"}}class i5{constructor(e){this._deps=e}async stations(e){const s=new URLSearchParams({hidebroken:"true",is_https:"true",order:"votes",reverse:"true",limit:String(t5)});e.name&&s.set("name",e.name),e.country&&s.set("countrycode",e.country),e.genre&&(s.set("tag",e.genre),s.set("tagExact","true")),e.language&&(s.set("language",e.language),s.set("languageExact","true"));const i=await this._get("/json/stations/search",s);return o5(i)}async countries(){const e=await this._get("/json/countries",new URLSearchParams({hidebroken:"true",order:"name"}));return Io(e,"iso_3166_1").filter(s=>/^[A-Z]{2}$/.test(s.key))}async genres(){return Io(await this._get("/json/tags",Zd()),"name")}async languages(){return Io(await this._get("/json/languages",Zd()),"name")}async _get(e,s){const i=await this._serverList(),r=this._preferred&&i.includes(this._preferred)?[this._preferred,...i.filter(n=>n!==this._preferred)]:i;for(const n of r){const o=await this._fetchJson(`https://${n}${e}?${s}`);if(o!==void 0)return this._preferred=n,o}throw new Jr}_serverList(){return this._servers??=this._fetchJson(Q6).then(e=>{const s=Array.isArray(e)?[...new Set(e.map(i=>i?.name).filter(r5))]:[];if(s.length===0)throw new Jr;return n5(s,this._deps.random??Math.random)}),this._servers.catch(()=>{this._servers=void 0}),this._servers}async _fetchJson(e){try{const s=await this._deps.fetch(e,{signal:AbortSignal.timeout(s5)});return s.ok?await s.json():void 0}catch{return}}}function Zd(){return new URLSearchParams({hidebroken:"true",order:"stationcount",reverse:"true",limit:String(e5)})}function r5(t){return typeof t=="string"&&/^[a-z0-9-]+\.api\.radio-browser\.info$/.test(t)}function n5(t,e){const s=[...t];for(let i=s.length-1;i>0;i--){const r=Math.floor(e()*(i+1));[s[i],s[r]]=[s[r],s[i]]}return s}function Io(t,e){return Array.isArray(t)?t.flatMap(s=>{const i=s??{},r=typeof i[e]=="string"?i[e].trim():"",n=typeof i.stationcount=="number"?i.stationcount:0;return r&&n>0?[{key:r,count:n}]:[]}):[]}function o5(t){if(!Array.isArray(t))return[];const e=new Set;return t.flatMap(s=>{const i=a5(s);return!i||e.has(i.id)?[]:(e.add(i.id),[i])})}const Fe=t=>typeof t=="string"?t.trim():"";function Qd(t){return[...new Set(Fe(t).toLowerCase().split(",").map(e=>e.trim()).filter(Boolean))]}function a5(t){const e=t??{},s=Fe(e.stationuuid),i=pi(Fe(e.url_resolved));if(!s||e.lastcheckok!==1||i?.protocol!=="https:")return;const r=Fe(e.countrycode).toUpperCase(),n=Fe(e.codec),o=typeof e.bitrate=="number"&&e.bitrate>0?e.bitrate:void 0,a=pi(Fe(e.homepage)),[l]=Qd(e.language);return{id:s,name:Fe(e.name)||i.hostname,streams:[i.href],isHls:e.hls===1||ma(i),source:"directory",directoryId:s,.../^[A-Z]{2}$/.test(r)?{country:r}:{},tags:Qd(e.tags),...l?{language:l}:{},...n&&n.toUpperCase()!=="UNKNOWN"?{codec:n}:{},...o?{bitrate:o}:{},...a?{homepage:a.href}:{}}}let tu;function eu(){return tu??=new i5({fetch:(t,e)=>fetch(t,e)}),tu}var l5=Object.defineProperty,c5=Object.getOwnPropertyDescriptor,as=(t,e,s,i)=>{for(var r=i>1?void 0:i?c5(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&l5(e,s,r),r};const d5=400,zo=new Map;function su(t,e){let s=zo.get(t);return s||(s=e(),zo.set(t,s),s.catch(()=>zo.delete(t))),s}const Cr={countries:"Countries",genres:"Genres",languages:"Languages"};function Oa(t){return t.charAt(0).toUpperCase()+t.slice(1)}function u5(t){return[t.genre&&Oa(t.genre),t.country&&Di(t.country),t.language&&Oa(t.language)].filter(Boolean).join(" · ")}function h5(t){if(t.view==="find")return{label:"Radio",path:ci()};if(t.view==="stations"){const e=Object.keys(t.filter),s=e.length!==1?void 0:e[0]==="country"?"countries":e[0]==="genre"?"genres":"languages";if(s)return{label:Cr[s],path:Ve({view:"list",list:s})}}return{label:"Find stations online",path:Ve({view:"find"})}}function p5(){return Zu().get("q")?.trim()??""}let ke=class extends M{constructor(){super(...arguments),this.view={view:"find"},this.compact=!1,this._typed="",this._query="",this._stations={state:"idle"},this._list={state:"idle"},this._kept=new x(this,Bs),this._repick={handleEvent:t=>this._handleRepick(t),capture:!0},this._request=0}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._searchTimer)}willUpdate(t){t.has("view")&&this._open()}_open(){clearTimeout(this._searchTimer);const{view:t}=this;switch(t.view){case"find":this._query=p5(),this._typed=this._query,this._search(this._query);break;case"list":this._loadList(t.list);break;case"stations":this._loadStations(t.filter);break}}_search(t){t?this._loadStations({name:t}):(this._request+=1,this._stations={state:"idle"})}async _loadStations(t){const e=++this._request;this._stations={state:"loading"};try{const s=await su(`stations:${JSON.stringify(t)}`,()=>eu().stations(t));if(e!==this._request)return;v.dispatch(ad(s)),this._stations={state:"done",value:s}}catch(s){if(!(s instanceof Jr))throw s;e===this._request&&(this._stations={state:"unavailable"})}}async _loadList(t){const e=++this._request;this._list={state:"loading"};try{const s=eu(),i=await su(`list:${t}`,()=>t==="countries"?s.countries():t==="genres"?s.genres():s.languages());e===this._request&&(this._list={state:"done",value:i})}catch(s){if(!(s instanceof Jr))throw s;e===this._request&&(this._list={state:"unavailable"})}}_handleInput(t){this._typed=t.target.value??"";const e=this._typed.trim();e!==this._query&&(this._query=e,clearTimeout(this._searchTimer),this._searchTimer=setTimeout(()=>this._sendSearch(),d5))}_handleKeydown(t){t.key==="Enter"&&(clearTimeout(this._searchTimer),this._sendSearch())}_sendSearch(){const t=this._query,e=Ve({view:"find"})+(t?`?${new URLSearchParams({q:t})}`:"");history.replaceState(history.state,"",Ht(e)),this._search(t)}_handleWay(t){const e=t.currentTarget.dataset.list;H(Ve({view:"list",list:e}),{dive:!0})}_handleEntry(t){const e=t.currentTarget.dataset.key??"";if(this.view.view!=="list"||!e)return;const s=this.view.list==="countries"?{country:e}:this.view.list==="genres"?{genre:e}:{language:e};H(Ve({view:"stations",filter:s}),{dive:!0})}_handleRepick(t){const e=t.target.closest(".ms-row")?.dataset.ref;if(!e||this._stations.state!=="done")return;const s=this._stations.value.find(i=>zi(i.id)===e);s&&v.getState().radio.found[s.id]===void 0&&v.dispatch(ad([s]))}_handleRetry(){this._open()}render(){const{view:t}=this,e=t.view==="find"?"Find stations online":t.view==="list"?Cr[t.list]:u5(t.filter);return c`
            <div class="ms-radio rl-column">
                ${Ot({back:h5(t),title:e})}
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
                    <span slot="start" class="ms-top-search-icon">${_i}</span>
                </wa-input>
                <div class="ms-directory-ways rl-row rl-gap-s" role="list" aria-label="Browse the directory">
                    ${Object.keys(Cr).map(t=>c`
                        <button class="ms-show-all rl-row rl-nowrap rl-gap-xs" role="listitem" data-list=${t} @click=${this._handleWay}>
                            ${Cr[t]} ${xe}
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
        `}_renderList(){return this._renderAnswer(this._list,t=>{if(t.length===0)return c`<p class="ms-text-muted rl-padding-x-l">The directory lists none.</p>`;const e=this.view.view==="list"&&this.view.list==="countries",s=t.map(i=>({...i,name:e?Di(i.key):Oa(i.key)}));return e&&s.sort((i,r)=>i.name.localeCompare(r.name)),c`
                <div class="ms-nav-list" role="list">
                    ${Lt(s,i=>i.key,i=>c`
                        <button class="ms-row ms-nav-row rl-row rl-nowrap rl-gap-m rl-padding-x-l" role="listitem" data-key=${i.key} @click=${this._handleEntry}>
                            <span class="ms-row-main rl-text-truncate rl-width-fill">${i.name}</span>
                            <span class="ms-row-icon ms-text-muted">${xe}</span>
                        </button>
                    `)}
                </div>
            `})}_renderStations(){return this._renderAnswer(this._stations,t=>this._renderResults(t,"The directory has no stations here that play in a browser."))}_renderResults(t,e){if(t.length===0)return c`<p class="ms-text-muted rl-padding-x-l">${e}</p>`;const s=new Map(this._kept.value.map(r=>[r.id,r])),i=t.map(r=>s.get(r.id)??vl(r,!1));return c`<ms-station-list .stations=${i} ?compact=${this.compact} results @click=${this._repick} @ms-row-menu=${this._repick}></ms-station-list>`}_renderAnswer(t,e){switch(t.state){case"idle":return $;case"loading":return c`
                    <div class="rl-column rl-align-center rl-padding-y-xl" role="status" aria-label="Asking the directory">
                        <wa-spinner class="ms-page-spinner"></wa-spinner>
                    </div>
                `;case"unavailable":return c`
                    <div class="ms-notice ms-notice--danger rl-column rl-gap-m rl-padding-m rl-radius-m ms-radio-notice" role="alert">
                        <p>The station directory isn’t answering. Check your connection, or try again later. Your stations still play.</p>
                        <div><wa-button size="s" @click=${this._handleRetry}>Try again</wa-button></div>
                    </div>
                `;case"done":return e(t.value)}}};as([p({attribute:!1})],ke.prototype,"view",2);as([p({type:Boolean})],ke.prototype,"compact",2);as([z()],ke.prototype,"_typed",2);as([z()],ke.prototype,"_query",2);as([z()],ke.prototype,"_stations",2);as([z()],ke.prototype,"_list",2);ke=as([T("ms-station-directory")],ke);function f5(t,e){const s=be(e).split(/\s+/).filter(Boolean);return s.length===0?[]:t.filter(i=>{const r=ul([i.name,i.subtitle,...i.tags,i.country&&Di(i.country)]);return s.every(n=>r.includes(n))})}function m5(t,e){const s=be(e).split(/\s+/).filter(Boolean);return s.length===0?[]:t.filter(i=>{const r=be([i.title,i.artist,i.channel].filter(Boolean).join(`
`));return s.every(n=>r.includes(n))})}const Ia=200;function iu(t){return t.slice(0,Ia)}function v5(t){const e=be(t.query).split(/\s+/).filter(Boolean),s=i=>e.length>0&&e.every(r=>be(i).includes(r));return{dropbox:g5(t.dropbox,t.query,e.length>0),radio:{matches:f5(t.stations,t.query)},youtube:{matches:m5(t.videos,t.query)},playlists:{matches:t.playlists.filter(i=>s(i.name))}}}function g5({connection:t,scan:e,tracks:s},i,r){if(t!=="connected"&&t!=="restoring")return;let n="loading";return t==="connected"&&e==="done"?n="done":t==="connected"&&e==="error"&&(n="failed"),{matches:r?ow(s,i):[],state:n}}function w5(t){return t.map(e=>ht(e.id))}var y5=Object.defineProperty,b5=Object.getOwnPropertyDescriptor,lm=(t,e,s,i)=>{for(var r=i>1?void 0:i?b5(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&y5(e,s,r),r};const _5={loading:"Loading your library…",failed:"Couldn’t list your Dropbox library.",done:void 0};let za=class extends M{constructor(){super(...arguments),this.compact=!1,this._query=new x(this,f3),this._connection=new x(this,Vt),this._tracks=new x(this,Cs),this._scan=new x(this,Dn),this._stations=new x(this,Bs),this._videos=new x(this,Xt),this._playlists=new x(this,Te)}updated(){this._connection.value==="connected"&&v.dispatch(vi())}_search(){return v5({query:this._query.value,dropbox:{connection:this._connection.value,scan:this._scan.value.status,tracks:this._tracks.value},stations:this._stations.value,videos:this._videos.value,playlists:this._playlists.value})}_handleBackdropClick(t){t.target===t.currentTarget&&qr()}_handleKeydown(t){t.key==="Escape"&&qr()}_handleOpenPlaylist(t){const e=t.currentTarget.dataset.playlist;e&&H(se(e))}render(){const t=this._query.value.trim();return c`
            <div class="ms-search-overlay" @click=${this._handleBackdropClick} @keydown=${this._handleKeydown}>
                <div class="ms-search-panel rl-column rl-gap-xl rl-padding-y-m rl-scroll" role="region" aria-label="Search results">
                    ${t?this._renderResults():c`
                        <p class="ms-text-muted rl-padding-x-l">Search your music, stations, videos and playlists.</p>
                    `}
                </div>
            </div>
        `}_renderResults(){const{dropbox:t,radio:e,youtube:s,playlists:i}=this._search(),r=[...t?[{id:"dropbox",title:"Dropbox",refs:w5(t.matches),followsFolder:!0,note:_5[t.state]}]:[],{id:"radio",title:"Radio",refs:e.matches.map(o=>o.ref)},{id:"youtube",title:"YouTube",refs:s.matches.map(o=>o.ref)}];return r.every(o=>o.refs.length===0&&!o.note)&&i.matches.length===0?c`<p class="ms-text-muted rl-padding-x-l" role="status">Nothing matches “${this._query.value.trim()}”.</p>`:c`
            ${r.map(o=>this._renderItemGroup(o))}
            ${E(i.matches.length>0,()=>this._renderPlaylists(i.matches))}
        `}_renderGroup(t,e,s,i){const r=s>Ia;return c`
            <section class="rl-column rl-gap-xs" aria-labelledby="ms-results-${t}">
                <h2 id="ms-results-${t}" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted rl-padding-x-l">
                    ${s>0?`${e} · ${s.toLocaleString()}`:e}
                </h2>
                ${i}
                ${E(r,()=>c`
                    <p class="rl-text-m ms-text-muted rl-padding-x-l" role="status">
                        Showing ${Ia.toLocaleString()} of ${s.toLocaleString()}. Type more to narrow it.
                    </p>
                `)}
            </section>
        `}_renderItemGroup(t){const{id:e,title:s,refs:i,note:r}=t;if(i.length===0&&!r)return $;const n=t.followsFolder?null:{kind:"list",refs:i},o=c`
            ${E(r,a=>c`<p class="rl-text-m ms-text-muted rl-padding-x-l" role="status">${a}</p>`)}
            ${E(i.length>0,()=>c`
                <ms-item-list
                    search
                    .items=${iu(i).map(a=>({ref:a}))}
                    .context=${n}
                    ?compact=${this.compact}
                ></ms-item-list>
            `)}
        `;return this._renderGroup(e,s,i.length,o)}_renderPlaylists(t){const e=c`
            <div class="ms-nav-list" role="list">
                ${Lt(iu(t),s=>s.id,s=>c`
                    <button class="ms-row ms-nav-row ms-playlist-row rl-row rl-nowrap rl-gap-m rl-padding-x-l" role="listitem" data-playlist=${s.id} @click=${this._handleOpenPlaylist}>
                        <span class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                            <span class="ms-row-lead ms-row-icon">${gt(s)?Hi:Ui}</span>
                            <span class="rl-column rl-width-fill">
                                <span class="ms-row-main rl-text-truncate">${s.name}</span>
                                <span class="rl-text-s rl-text-truncate ms-text-muted">${Cl(s)}</span>
                            </span>
                        </span>
                        <span class="ms-row-icon">${xe}</span>
                    </button>
                `)}
            </div>
        `;return this._renderGroup("playlists","Playlists",t.length,e)}};lm([p({type:Boolean})],za.prototype,"compact",2);za=lm([T("ms-search-overlay")],za);var x5=Object.defineProperty,$5=Object.getOwnPropertyDescriptor,Hl=(t,e,s,i)=>{for(var r=i>1?void 0:i?$5(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&x5(e,s,r),r};const C5=150;function k5(t){const e=t.composedPath()[0];return e instanceof HTMLElement&&(e.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(e.tagName))}let Zr=class extends M{constructor(){super(...arguments),this.compact=!1,this._open=new x(this,lf),this._newBuild=new x(this,Nh),this._title=new x(this,k3),this._wasOpen=!1,this._handleShortcut=t=>{t.key!=="/"||t.metaKey||t.ctrlKey||t.altKey||k5(t)||(t.preventDefault(),this._handleOpen())}}connectedCallback(){super.connectedCallback(),document.addEventListener("keydown",this._handleShortcut)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this._handleShortcut),clearTimeout(this._debounce)}updated(t){super.updated(t);const e=this._open.value;this._wasOpen&&!e&&this._field&&(clearTimeout(this._debounce),this._field.blur(),this._field.value=""),this._wasOpen=e}_handleOpen(){const t=this._field;t&&(t.hidden=!1,t.focus())}_handleFocus(){Md()}_handleInput(t){const e=t.target.value??"";Md(),clearTimeout(this._debounce),this._debounce=setTimeout(()=>v.dispatch(h3(e)),C5)}_handleKeydown(t){t.key==="Escape"&&(t.preventDefault(),qr())}_handleClose(){qr()}_handleBack(){const t=this._title.value?.back;t&&Oi(t.path)}_handleSettings(){H(_v(),{dive:!0})}render(){const t=this._open.value,e=this._title.value,s=this._newBuild.value;return c`
            <header class="ms-top-bar rl-row rl-nowrap rl-gap-s rl-padding-x-l rl-padding-y-s">
                ${E(!t&&e?.back,i=>c`
                    <button class="ms-icon-btn ms-back-btn" aria-label="Back to ${i.label}" @click=${this._handleBack}>${M4}</button>
                `)}
                ${E(!t,()=>c`
                    <div class="ms-top-heading rl-row rl-nowrap rl-gap-xs rl-width-fill">
                        <h1 class="ms-top-title rl-text-xl rl-font-bold rl-text-truncate">${e?.text??$}</h1>
                        ${E(e?.menu,i=>c`<ms-list-actions class="ms-top-menu" .list=${i} label=${e?.text??""}></ms-list-actions>`)}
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
                    <span slot="start" class="ms-top-search-icon">${_i}</span>
                </wa-input>
                ${t?c`
                        <button class="ms-icon-btn ms-top-bar-btn" aria-label="Close search" @click=${this._handleClose}>${oe}</button>
                    `:c`
                        <button class="ms-icon-btn ms-top-bar-btn" aria-label="Search everything" aria-keyshortcuts="/" @click=${this._handleOpen}>${_i}</button>
                        <button
                            class="ms-icon-btn ms-top-bar-btn ms-settings-btn"
                            aria-label=${s?"Settings, a new version is available":"Settings"}
                            @click=${this._handleSettings}
                        >
                            ${R4}
                            ${E(s,()=>c`<span class="ms-settings-badge" aria-hidden="true"></span>`)}
                        </button>
                    `}
            </header>
        `}};Hl([p({type:Boolean})],Zr.prototype,"compact",2);Hl([F(".ms-top-search")],Zr.prototype,"_field",2);Zr=Hl([T("ms-top-bar")],Zr);function cm({id:t,connected:e}){return c`
        <section class="ms-card rl-column rl-gap-m rl-padding-l rl-radius-m" aria-labelledby="${t}-title">
            <div class="rl-row rl-justify-between rl-gap-m">
                <strong id="${t}-title">Dropbox</strong>
                ${e?c`<span class="rl-row rl-gap-s rl-nowrap"><span class="ms-status-dot" aria-hidden="true"></span>Connected</span>`:$}
            </div>
            <dl class="ms-dropbox-jobs rl-column rl-gap-s">
                <div class="rl-column">
                    <dt class="rl-font-bold">Library</dt>
                    <dd class="rl-text-m ms-text-muted">Plays the MP3s you put in Apps › ${Be}.</dd>
                </div>
                <div class="rl-column">
                    <dt class="rl-font-bold">Sync</dt>
                    <dd class="rl-text-m ms-text-muted">Keeps your playlists, stations, videos, history and settings the same on your devices.</dd>
                </div>
            </dl>
            <div class="rl-column rl-gap-xs">
                <p class="rl-text-m ms-text-muted">${ys} sees only its own folder, Apps › ${Be}, and nothing else in your Dropbox.</p>
                <p class="rl-text-m ms-text-muted">No ${ys} account: your data stays on your devices and in your Dropbox. Radio and YouTube work without it.</p>
            </div>
            ${e??c`<ms-connect-actions></ms-connect-actions>`}
        </section>
    `}var S5=Object.defineProperty,L5=Object.getOwnPropertyDescriptor,Ki=(t,e,s,i)=>{for(var r=i>1?void 0:i?L5(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&S5(e,s,r),r};let Es=class extends M{constructor(){super(...arguments),this._checking=!1,this._checkCount=0}_handleUrlInput(){this._checkCount+=1,this._checking=!1,this._failure=void 0}async _handleSubmit(t){t.preventDefault();const e=this._urlInput?.value??"";if(!e.trim()||this._checking)return;const s=++this._checkCount;this._checking=!0,this._failure=void 0;const i=await Bf(e,Vf());s===this._checkCount&&(this._checking=!1,i.ok?this._add(i):this._failure={reason:i.reason,stream:i.stream})}_handleAddAnyway(){const t=this._failure?.stream;t&&this._add(t)}_handleDismiss(){this._failure=void 0}_add(t){const e=this._nameInput?.value?.trim()??"",s=pi(t.streamUrl),i=e||(s?Uw(s):t.streamUrl),r=v.dispatch(iy({name:i,streamUrl:t.streamUrl,isHls:t.isHls}));this._failure=void 0,this._urlInput&&(this._urlInput.value=""),this._nameInput&&(this._nameInput.value=""),this.isConnected&&(v.dispatch(et()),Mi(ci(),zi(r.payload.id)))}render(){return c`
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
                <p>${T_[t.reason]}</p>
                <div class="rl-row rl-gap-m">
                    ${t.stream?c`<wa-button size="s" @click=${this._handleAddAnyway}>Add anyway</wa-button>`:$}
                    <wa-button size="s" appearance="plain" @click=${this._handleDismiss}>Dismiss</wa-button>
                </div>
            </div>
        `}};Ki([z()],Es.prototype,"_checking",2);Ki([z()],Es.prototype,"_failure",2);Ki([F(".ms-add-station-url")],Es.prototype,"_urlInput",2);Ki([F(".ms-add-station-name")],Es.prototype,"_nameInput",2);Es=Ki([T("ms-add-station")],Es);const A5="https://www.youtube.com/oembed",E5=8e3;function dm(t,e){return um(gl(t),e)}async function T5(t,e){const s=await um(Ww(t),e);return!s.ok&&s.reason==="not-embeddable"?{ok:!1,reason:"not-found"}:s}async function um(t,e=(s,i)=>fetch(s,i)){const s=`${A5}?format=json&url=${encodeURIComponent(t)}`;let i;try{i=await e(s,{signal:AbortSignal.timeout(E5)})}catch(a){if(a instanceof TypeError||a instanceof DOMException)return{ok:!1,reason:"unreachable"};throw a}if(i.status===401)return{ok:!1,reason:"not-embeddable"};if(i.status===404||i.status===403||i.status===400)return{ok:!1,reason:"not-found"};if(!i.ok)return{ok:!1,reason:"unreachable"};let r;try{r=await i.json()}catch(a){if(a instanceof SyntaxError)return{ok:!1,reason:"unreachable"};throw a}const{title:n,author_name:o}=r??{};return typeof n!="string"||n.trim()===""?{ok:!1,reason:"unreachable"}:{ok:!0,info:{title:n.trim(),channel:typeof o=="string"?o.trim():""}}}class hm extends Error{constructor(){super("YouTube’s player gave no videos for the playlist."),this.name="PlaylistReadError"}}const P5=15e3,R5=4e3,M5=5,ru=100;async function O5(t,e){const s=await e.loadApi(),i=await I5(s,e.createFrame());try{for(let r=0;r<M5;r+=1){i.cuePlaylist({listType:"playlist",list:t,index:r});const n=await z5(i);if(n)return n}throw new hm}finally{i.destroy()}}function I5(t,e){return new Promise((s,i)=>{const r=setTimeout(()=>i(new fl),P5),n=new t.Player(e,{events:{onReady:()=>{clearTimeout(r),s(n)},onStateChange:()=>{},onError:()=>{}}})})}function z5(t){return new Promise(e=>{let s=0;const i=setInterval(()=>{s+=ru;const n=t.getPlaylist();n&&n.length>0?r(n):s>=R5&&r(void 0)},ru);function r(n){clearInterval(i),e(n)}})}const F5=new Set(["official","music","video","videoclip","clip","lyric","lyrics","audio","visualizer","visualiser","hd","hq","uhd","4k","8k","1080p","720p","remaster","remastered","mv","m/v","with","explicit","full","version"]),D5=/\([^()]*\)|\[[^\[\]]*\]|【[^【】]*】/g,pm=[" - "," – "," — "],fm=" | ";function nu(t){const e=t.toLowerCase().split(/[\s,/&+]+/).filter(Boolean);return e.length>0&&e.every(s=>F5.has(s)||/^(?:19|20)\d{2}$/.test(s))}function B5(t){let e=t.replace(D5,s=>nu(s.slice(1,-1))?"":s);for(const s of[fm,...pm]){const i=e.lastIndexOf(s);i>0&&nu(e.slice(i+s.length))&&(e=e.slice(0,i))}return e.replace(/\s+/g," ").trim()}function ou(t){const e=t.replace(/\s+-\s+Topic$/i,"").replace(/(?<=\S)VEVO$/i,"").trim();return e===""?void 0:e}function au(t,e){for(const s of e){const i=t.indexOf(s);if(i<=0)continue;const r=t.slice(0,i).trim(),n=t.slice(i+s.length).trim();if(r&&n)return{left:r,right:n}}}function mm(t,e){const s=B5(t);if(s==="")return{title:t.trim(),artist:ou(e)};const i=au(s,pm)??au(s,[fm]);return i?{title:i.right,artist:i.left}:{title:s,artist:ou(e)}}const N5=/^[A-Za-z0-9_-]{11}$/,vm=/^[A-Za-z0-9_-]{2,64}$/,V5="RD",j5="RDCLAK5uy_",U5=new Set(["youtube.com","www.youtube.com","m.youtube.com","music.youtube.com","youtube-nocookie.com","www.youtube-nocookie.com"]),H5="youtu.be",q5=new Set(["shorts","embed","live","v"]);function Y5(t){const e=W5(t.trim());if(!e)return{kind:"unknown"};const s=e.pathname.split("/").filter(Boolean);if(e.hostname===H5)return Fo(s[0],e);if(!U5.has(e.hostname))return{kind:"unknown"};const[i,r]=s;return i==="watch"?e.searchParams.has("v")?Fo(e.searchParams.get("v")??void 0,e):{kind:"unknown"}:i!==void 0&&q5.has(i)?Fo(r,e):i==="playlist"?K5(e.searchParams.get("list")??void 0):i==="channel"||i==="c"||i==="user"||i?.startsWith("@")?{kind:"channel"}:{kind:"unknown"}}function gm(t){return t.startsWith(V5)}function wm(t){return gm(t)&&!t.startsWith(j5)}function Fo(t,e){if(t===void 0||!N5.test(t))return{kind:"unknown"};const s=e.searchParams.get("list");return s!==null&&wm(s)&&vm.test(s)?{kind:"playlist",listId:s}:{kind:"video",id:t}}function K5(t){return t!==void 0&&vm.test(t)?{kind:"playlist",listId:t}:{kind:"unknown"}}function W5(t){if(t)for(const e of[t,`https://${t}`])try{const s=new URL(e);if(s.protocol==="http:"||s.protocol==="https:")return s}catch(s){if(!(s instanceof TypeError))throw s}}const Qr=50,X5=6,G5="YouTube playlist";async function J5(t,e,s){const i=await T5(t,s.fetchFn);if(!i.ok&&i.reason==="unreachable")return{ok:!1,reason:"unreachable"};if(!i.ok&&!gm(t))return{ok:!1,reason:"playlist-not-found"};const r=wm(t);let n;try{n=await s.readIds(t)}catch(y){if(y instanceof hm)return{ok:!1,reason:"playlist-unreadable"};if(y instanceof da||y instanceof fl)return{ok:!1,reason:"unreachable"};throw y}const o=Q5(n),a=o.slice(0,Qr),l=new Map(e.map(y=>[y.id,y])),d=a.filter(({id:y})=>!l.has(y));let h=0;const u=new Map;await t8(d,X5,async({id:y})=>{u.set(y,await dm(y,s.fetchFn)),h+=1,s.progress?.(h,d.length)});const g=[],f=[];for(const{id:y,place:b}of a){const _=l.get(y);if(_){g.push({kind:"saved",id:y,place:b,video:_});continue}const S=u.get(y);if(S.ok){const{title:C,channel:k}=S.info;g.push({kind:"new",id:y,place:b,videoTitle:C,channel:k,guess:mm(C,k)})}else{if(S.reason==="unreachable")return{ok:!1,reason:"unreachable"};f.push({id:y,place:b,reason:S.reason})}}if(g.length===0)return{ok:!1,reason:"nothing-to-add"};const w=i.ok?i.info.title:r?Z5(g[0]):G5;return{ok:!0,playlist:{listId:t,title:w,mix:r,videos:g,leftOut:f,cut:o.length>Qr}}}function Z5(t){const e=t.kind==="saved"?t.video.artist:t.guess.artist;return e?`Mix – ${e}`:"YouTube Mix"}function Q5(t){const e=new Set,s=[];return t.forEach((i,r)=>{e.has(i)||(e.add(i),s.push({id:i,place:r+1}))}),s}async function t8(t,e,s){let i=0;async function r(){for(;i<t.length;){const n=t[i];i+=1,await s(n)}}await Promise.all(Array.from({length:Math.min(e,t.length)},r))}async function e8(t,e,s){const i=Y5(t);if(i.kind==="unknown")return{ok:!1,reason:"invalid-link"};if(i.kind==="channel")return{ok:!1,reason:"channel"};if(i.kind==="playlist"){const a=await J5(i.listId,e,s);return a.ok?{ok:!0,kind:"playlist",playlist:a.playlist}:a}if(e.some(a=>a.id===i.id))return{ok:!1,reason:"already-added"};const r=await dm(i.id,s.fetchFn);if(!r.ok)return{ok:!1,reason:r.reason};const{title:n,channel:o}=r.info;return{ok:!0,kind:"video",video:{id:i.id,channel:o,videoTitle:n,guess:mm(n,o)}}}const s8={"invalid-link":"That isn’t a YouTube video or playlist link. Paste the address of a video, like youtube.com/watch?v=… or youtu.be/…, or of a playlist, like youtube.com/playlist?list=….",channel:"That link is a channel. Open one of its videos or playlists and paste its link.","already-added":"This video is already in your list.","not-found":"YouTube has no video at that link. It may have been removed or made private.","not-embeddable":"The owner of this video doesn’t allow it to play outside YouTube, so it can’t be added.",unreachable:"Couldn’t reach YouTube to check the link. Check your connection and try again.","playlist-not-found":"YouTube has no playlist at that link. It may have been removed or made private.","playlist-unreadable":"YouTube didn’t give the videos of this playlist. Try again, or add its videos one at a time.","nothing-to-add":"None of the videos in this playlist can play outside YouTube, so there’s nothing to add."},i8={"not-embeddable":"can’t play outside YouTube","not-found":"was removed or made private"};function r8({name:t,videos:e}){return s=>{if(t.trim()){for(const i of e)s(fp(i));return s(kl({name:t,refs:e.map(i=>Fi(i.id))}))}}}var n8=Object.defineProperty,o8=Object.getOwnPropertyDescriptor,ql=(t,e,s,i)=>{for(var r=i>1?void 0:i?o8(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&n8(e,s,r),r};let tn=class extends M{constructor(){super(...arguments),this._name="",this._edits=new Map}willUpdate(){this.hasUpdated||!this.playlist||(this._name=Ry(this.playlist.title))}_handleName(t){this._name=t.target.value??""}_handleEdit(t){const e=t.target,{videoId:s,field:i}=e.dataset;s===void 0||i!=="title"&&i!=="artist"||this._edits.set(s,{...this._edits.get(s),[i]:e.value??""})}_handleAdd(t){t.preventDefault();const{playlist:e}=this;if(!e)return;const s=e.videos.map(r=>this._confirmed(r)),i=v.dispatch(r8({name:this._name,videos:s}));i!==void 0&&(this.dispatchEvent(new CustomEvent("ms-playlist-added",{bubbles:!0})),Mi(se(),i))}_handleBack(){this.dispatchEvent(new CustomEvent("ms-playlist-back",{bubbles:!0}))}_confirmed(t){if(t.kind==="saved"){const{id:r,title:n,artist:o,channel:a}=t.video;return{id:r,title:n,artist:o,channel:a}}const e=this._edits.get(t.id)??{},s=(e.title??t.guess.title).trim()||t.videoTitle,i=(e.artist??t.guess.artist??"").trim();return{id:t.id,title:s,artist:i||void 0,channel:t.channel}}render(){const{playlist:t}=this;if(!t)return $;const e=t.videos.length,s=t.videos.some(i=>i.kind==="saved");return c`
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
                    ${E(s,()=>"A video already in your list keeps what it has.")}
                </p>
                ${E(t.mix,()=>c`
                    <p class="ms-notice rl-padding-m rl-radius-m rl-text-m">
                        This is a YouTube Mix. YouTube makes a Mix for each viewer, so its videos may differ from those you see on YouTube.
                    </p>
                `)}
                ${E(t.cut,()=>c`
                    <p class="ms-notice rl-padding-m rl-radius-m rl-text-m">This playlist has more than ${Qr} videos. Only its first ${Qr} come in.</p>
                `)}
                ${E(t.leftOut.length>0,()=>this._renderLeftOut(t.leftOut))}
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
                            No. ${e.place} in the playlist ${i8[e.reason]} ·
                            <a class="ms-text-link" href=${gl(e.id)} target="_blank" rel="noopener noreferrer">Open on YouTube</a>
                        </li>
                    `)}
                </ul>
            </div>
        `}_renderVideo(t){const e=t.kind==="saved"?t.video.title:t.videoTitle;return c`
            <li class="rl-column rl-gap-m">
                <div class="rl-row rl-nowrap rl-gap-m ms-add-video-found">
                    <ms-cover-tile class="ms-add-video-cover" video .seed=${e} .icon=${wl(t.id)}></ms-cover-tile>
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
                ${E(t.kind==="new"?t:void 0,s=>c`
                    <div class="rl-grid rl-grid-fit-l rl-gap-m">
                        <wa-input label="Title" autocomplete="off" data-video-id=${s.id} data-field="title" .value=${s.guess.title} @input=${this._handleEdit}></wa-input>
                        <wa-input label="Artist" autocomplete="off" placeholder="Optional" data-video-id=${s.id} data-field="artist" .value=${s.guess.artist??""} @input=${this._handleEdit}></wa-input>
                    </div>
                `)}
            </li>
        `}};ql([p({attribute:!1})],tn.prototype,"playlist",2);ql([z()],tn.prototype,"_name",2);tn=ql([T("ms-playlist-review")],tn);var a8=Object.defineProperty,l8=Object.getOwnPropertyDescriptor,Gt=(t,e,s,i)=>{for(var r=i>1?void 0:i?l8(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&a8(e,s,r),r};let Nt=class extends M{constructor(){super(...arguments),this._reading=!1,this._checkCount=0}_handleUrlInput(){this._checkCount+=1,this._step=void 0,this._failure=void 0}async _handleSubmit(t){t.preventDefault();const e=this._urlInput?.value??"";if(!e.trim()||this._step||this._reading)return;const s=++this._checkCount;this._step={kind:"checking"},this._failure=void 0;const i=await e8(e,fy(v.getState()),{readIds:n=>this._readPlaylist(n,s),progress:(n,o)=>{s===this._checkCount&&(this._step={kind:"checking-videos",checked:n,total:o})}});if(s!==this._checkCount)return;if(this._step=void 0,!i.ok){this._failure=i.reason;return}if(i.kind==="playlist"){this._playlist=i.playlist;return}const{video:r}=i;this._found={id:r.id,videoTitle:r.videoTitle,channel:r.channel,title:r.guess.title,artist:r.guess.artist??""}}async _readPlaylist(t,e){if(e!==this._checkCount)return[];this._step={kind:"reading"},this._reading=!0;try{return await this.updateComplete,await O5(t,{loadApi:qh,createFrame:()=>this._createReaderFrame()})}finally{this._reading=!1}}_createReaderFrame(){const t=Hh(document,"");return t.title="YouTube player reading the playlist",this._readerSlot?.replaceChildren(t),t}_handleSave(t){t.preventDefault();const e=this._found;if(!e)return;const s=(this._titleInput?.value??e.title).trim()||e.videoTitle,i=(this._artistInput?.value??e.artist).trim();v.dispatch(fp({id:e.id,title:s,artist:i||void 0,channel:e.channel})),this._found=void 0,this._urlInput&&(this._urlInput.value=""),v.dispatch(et()),Mi(fs(Pn(i)),Fi(e.id))}_handleBack(){this._found=void 0,this._playlist=void 0}_handlePlaylistAdded(){this._playlist=void 0,v.dispatch(et())}render(){return this._playlist?c`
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
                ${E(this._failure,t=>c`
                    <div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${s8[t]}</div>
                `)}
                <div class="rl-row rl-gap-m">
                    <wa-button type="submit" variant="brand" ?loading=${this._step!==void 0||this._reading}>Find</wa-button>
                    ${E(this._step,t=>c`<span class="rl-text-m ms-text-muted" role="status">${c8(t)}</span>`)}
                </div>
                ${E(this._reading,()=>c`<div class="ms-add-video-reader"></div>`)}
                <p class="rl-text-s ms-text-muted">
                    Videos play through YouTube. Adding one means you agree to the
                    <a class="ms-text-link" href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer">YouTube Terms of Service</a>
                    and ${ys}’s <a class="ms-text-link" href="/terms/" target="_blank" rel="noopener">Terms of Use</a>
                    and <a class="ms-text-link" href="/privacy/" target="_blank" rel="noopener">Privacy Policy</a>.
                </p>
            </form>
        `}_renderReview(t){return c`
            <form class="rl-column rl-gap-m" @submit=${this._handleSave} novalidate>
                <div class="rl-row rl-nowrap rl-gap-m ms-add-video-found">
                    <ms-cover-tile class="ms-add-video-cover" video .seed=${t.videoTitle} .icon=${wl(t.id)}></ms-cover-tile>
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
        `}};Gt([z()],Nt.prototype,"_step",2);Gt([z()],Nt.prototype,"_failure",2);Gt([z()],Nt.prototype,"_found",2);Gt([z()],Nt.prototype,"_playlist",2);Gt([z()],Nt.prototype,"_reading",2);Gt([F(".ms-add-video-url")],Nt.prototype,"_urlInput",2);Gt([F(".ms-add-video-title")],Nt.prototype,"_titleInput",2);Gt([F(".ms-add-video-artist")],Nt.prototype,"_artistInput",2);Gt([F(".ms-add-video-reader")],Nt.prototype,"_readerSlot",2);Nt=Gt([T("ms-add-video")],Nt);function c8(t){switch(t.kind){case"checking":return"Checking with YouTube…";case"reading":return"Reading the playlist…";case"checking-videos":return`Checking its videos with YouTube: ${t.checked} of ${t.total}…`}}var d8=Object.defineProperty,u8=Object.getOwnPropertyDescriptor,Yl=(t,e,s,i)=>{for(var r=i>1?void 0:i?u8(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&d8(e,s,r),r};const ym={dropbox:{section:"Library",title:"Connect Dropbox"},station:{section:"Radio",title:"Add a station by its URL"},video:{section:"YouTube",title:"Add a video or a playlist by its URL"},playlist:{section:"Playlists",title:"Create a playlist"}};let en=class extends M{constructor(){super(...arguments),this.form="station",this._playlistName="",this._connection=new x(this,Vt),this._account=new x(this,Fh)}async firstUpdated(){await this.querySelector("ms-add-station, ms-add-video")?.updateComplete;const t=this.querySelector("wa-input");await t?.updateComplete,t?.focus()}_handleClose(){v.dispatch(et())}_handlePlaylistName(t){this._playlistName=t.target.value??""}_handleCreatePlaylist(t){t.preventDefault();const e=v.dispatch(kl({name:this._playlistName}));e!==void 0&&(v.dispatch(et()),Mi(se(),e))}render(){const{section:t,title:e}=ym[this.form];return c`
            <div class="rl-column rl-gap-m">
                <div class="ms-add-drawer-head rl-row rl-nowrap rl-gap-s">
                    <div class="rl-column rl-width-fill">
                        <span class="rl-text-s rl-font-bold rl-text-uppercase ms-text-muted">${t}</span>
                        <h2 class="rl-text-l rl-font-bold">${e}</h2>
                    </div>
                    <button class="ms-icon-btn" aria-label="Close" @click=${this._handleClose}>${oe}</button>
                </div>
                ${this._renderForm()}
            </div>
        `}_renderForm(){switch(this.form){case"dropbox":return this._renderDropbox();case"station":return c`<ms-add-station></ms-add-station>`;case"video":return c`<ms-add-video></ms-add-video>`;case"playlist":return this._renderPlaylist()}}_renderDropbox(){const t=this._account.value,e=this._connection.value==="connected"&&t!==void 0;return cm({id:"ms-add-dropbox",connected:e?c`<p class="rl-text-m">Connected as <strong>${t.displayName}</strong></p>`:void 0})}_renderPlaylist(){return c`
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
        `}};Yl([p()],en.prototype,"form",2);Yl([z()],en.prototype,"_playlistName",2);en=Yl([T("ms-add-drawer")],en);var h8=Object.defineProperty,p8=Object.getOwnPropertyDescriptor,Wi=(t,e,s,i)=>{for(var r=i>1?void 0:i?p8(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&h8(e,s,r),r};let Ts=class extends M{constructor(){super(...arguments),this.ref="",this._name=""}connectedCallback(){super.connectedCallback();const t=v.getState();this._name=fi(t,this.ref)?.title??Ze(t,this.ref)?.name??""}async firstUpdated(){await this._nameInput?.updateComplete,this._nameInput?.focus()}_handleInput(t){this._name=t.target.value??""}_handleSubmit(t){t.preventDefault();const e=this._name.trim(),s=Y(this.ref);if(!(!e||!s)){if(s.kind==="video"){const i=(this._artistInput?.value??"").trim();v.dispatch(hy({id:s.id,title:e,...i?{artist:i}:{}}))}else s.kind==="station"&&v.dispatch(ry({id:s.id,name:e}));v.dispatch(et())}}_handleCancel(){v.dispatch(et())}render(){const t=v.getState(),e=fi(t,this.ref),s=e?void 0:Ze(t,this.ref);return!e&&!s?$:c`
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
        `}};Wi([p()],Ts.prototype,"ref",2);Wi([z()],Ts.prototype,"_name",2);Wi([F(".ms-edit-name")],Ts.prototype,"_nameInput",2);Wi([F(".ms-edit-artist")],Ts.prototype,"_artistInput",2);Ts=Wi([T("ms-edit-item-form")],Ts);var f8=Object.defineProperty,m8=Object.getOwnPropertyDescriptor,Kl=(t,e,s,i)=>{for(var r=i>1?void 0:i?m8(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&f8(e,s,r),r};const v8={"ms-menu-item":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0};let sn=class extends M{constructor(){super(...arguments),this.ref="",this._inputs=new x(this,Yi),this._favorites=new x(this,Hf),this._playlists=new x(this,Te)}_close(){v.dispatch(et())}_handleFavorite(){v.dispatch(Uf(this.ref)),this._close()}_handleAddToPlaylist(){v.dispatch(xt({kind:"add-to-playlist",ref:this.ref}))}_handleShowFolder(t){const e=t.currentTarget.dataset.folder??"";this._close(),H(Ge(e?e.split("/"):[]))}_handleKeepStation(){v.dispatch(jf(this.ref)),this._close()}_handleMoreLikeThis(){v.dispatch(xt({kind:"more-like-station",ref:this.ref}))}_handleRemoveFromPlaylist(){this.playlistId&&v.dispatch(Dp({playlistId:this.playlistId,ref:this.ref})),this._close()}_handleRemoveStation(){v.dispatch(xt({kind:"remove-station",ref:this.ref}))}_handleRemoveVideo(){v.dispatch(xt({kind:"remove-video",ref:this.ref}))}_handleEdit(){v.dispatch(xt({kind:"edit-item",ref:this.ref}))}_handleOpenOnYouTube(t){const e=t.currentTarget.dataset.url;this._close(),e&&window.open(e,"_blank","noopener,noreferrer")}_snapshot(){for(const t of this._playlists.value){const e=t.entries.find(s=>s.ref===this.ref);if(e)return e.snapshot}}render(){this._inputs.value;const t=nt(v.getState(),this.ref),e=this._favorites.value.has(this.ref),s=Bt(v.getState(),this.playlistId);let r=this._snapshot()?.title||"This item",n=t.available?"":sm(t.reason);t.available&&t.kind==="track"?(r=t.track.title,n=Jh(t.track)):t.available&&t.kind==="video"?(r=t.video.title,n=t.video.subtitle):t.available&&(r=t.station.name,n=`${t.station.subtitle} · Live radio`);const o=t.available&&t.kind==="video"?t.video:void 0,a=t.available&&t.kind==="station"?t.station:void 0,l=Y(this.ref),d=a!==void 0&&Pa(a)!==void 0;return c`
            <div class="rl-column rl-gap-xs ms-sheet-head">
                <h2 class="rl-text-l rl-font-bold rl-text-truncate">${r}</h2>
                <p class="rl-text-m rl-text-truncate ms-text-muted">${n}</p>
            </div>
            <div class="ms-menu rl-column" role="menu">
                ${t.available||e?this._renderEntry(e?Hi:If,e?"Remove from favorites":"Add to favorites",this._handleFavorite):$}
                ${t.available&&Ni(this.ref)?this._renderEntry(Ui,"Add to playlist…",this._handleAddToPlaylist):$}
                ${t.available&&t.kind==="track"?c`
                        <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" role="menuitem" data-folder=${t.track.folder} @click=${this._handleShowFolder}>
                            <span class="ms-menu-icon">${ji}</span>
                            <span class="rl-text-truncate rl-width-fill">Show in folder · ${t.track.folder?t.track.folder.split("/").join(" › "):"Dropbox"}</span>
                        </button>
                    `:$}
                ${o?c`
                        <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" role="menuitem" data-url=${o.watchUrl} @click=${this._handleOpenOnYouTube}>
                            <span class="ms-menu-icon">${Rf}</span>
                            <span class="rl-text-truncate rl-width-fill">Open on YouTube</span>
                        </button>
                    `:$}
                ${a&&!a.kept?this._renderEntry(jn,"Add to my stations",this._handleKeepStation):$}
                ${d?this._renderEntry(Rl,"More like this",this._handleMoreLikeThis):$}
                ${o||a?.kept?this._renderEntry(Of,"Edit…",this._handleEdit):$}
                ${s&&!gt(s)?this._renderEntry(oe,`Remove from ${s.name}`,this._handleRemoveFromPlaylist):$}
                ${a?.kept?this._renderEntry(oe,"Remove station…",this._handleRemoveStation,!0):$}
                ${l?.kind==="video"?this._renderEntry(oe,"Remove video…",this._handleRemoveVideo,!0):$}
            </div>
            ${E(o,()=>c`
                <p class="rl-text-m ms-text-muted rl-padding-x-s rl-padding-y-s">Plays while the app is open. YouTube pauses the video when the screen locks.</p>
            `)}
        `}_renderEntry(t,e,s,i=!1){return c`
            <button class=${A({...v8,"ms-menu-item--danger":i})} role="menuitem" @click=${s}>
                <span class="ms-menu-icon">${t}</span>
                <span class="rl-text-truncate rl-width-fill">${e}</span>
            </button>
        `}};Kl([p()],sn.prototype,"ref",2);Kl([p({attribute:"playlist-id"})],sn.prototype,"playlistId",2);sn=Kl([T("ms-item-menu")],sn);function bm(t,e){switch(e.kind){case"library":{const s=Us(t).nodes.get(pe(e.folder));return{refs:s?sw(s).map(i=>ht(i.id)):[]}}case"youtube":{const i=(e.artist===void 0?Xt(t):Rn(Mn(t),e.artist)?.videos??[]).map(r=>r.ref);return{refs:i,from:{kind:"list",refs:i}}}case"playlist":{const s=Bt(t,e.playlistId);return s?{refs:s.entries.map(i=>i.ref),from:Ci(s)}:{refs:[]}}}}function g8(t,e){return bm(t,e).refs.some(s=>nt(t,s).available)}const w8=U("player/shuffleList",async(t,{getState:e,dispatch:s})=>{await s(Ab(bm(e(),t)))}),y8=U("player/playPlaylist",async(t,{getState:e,dispatch:s})=>{const i=Bt(e(),t);if(!i)return;const r=a6(i.entries.map(n=>n.ref),n=>nt(e(),n).available);r&&(s(Cp()),await s(mi({ref:r,context:Ci(i),from:em(i)})))});var b8=Object.defineProperty,_8=Object.getOwnPropertyDescriptor,_m=(t,e,s,i)=>{for(var r=i>1?void 0:i?_8(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&b8(e,s,r),r};const x8={"ms-menu-item":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0};function lu(t,e,s){return`${t.toLocaleString()} ${t===1?e:s}`}let Fa=class extends M{constructor(){super(...arguments),this._inputs=new x(this,Yi),this._playlists=new x(this,Te)}_handleShuffle(){this.list&&(v.dispatch(w8(this.list)),v.dispatch(et()),H(je("player")))}_handlePlay(){this.list?.kind==="playlist"&&(v.dispatch(y8(this.list.playlistId)),v.dispatch(et()),H(je("player")))}_handleRename(){this.list?.kind==="playlist"&&v.dispatch(xt({kind:"rename-playlist",playlistId:this.list.playlistId}))}_handleAskDelete(){this.list?.kind==="playlist"&&v.dispatch(xt({kind:"delete-playlist",playlistId:this.list.playlistId}))}_head(t){const e=v.getState();switch(t.kind){case"library":{const s=Us(e).nodes.get(pe(t.folder));return{title:s?.path.at(-1)??t.folder.at(-1)??"Library",subtitle:lu(s?.trackCount??0,"track","tracks")}}case"youtube":{const s=t.artist===void 0?void 0:Rn(Mn(e),t.artist),i=t.artist===void 0?Xt(e):s?.videos??[];return{title:s?.name??t.artist??"YouTube",subtitle:lu(i.length,"video","videos")}}case"playlist":{const s=Bt(e,t.playlistId);return{title:s?.name??"Playlist",subtitle:s?Cl(s):""}}}}render(){const{list:t}=this;if(!t)return $;this._inputs.value,this._playlists.value;const e=v.getState(),s=this._head(t),i=g8(e,t),r=t.kind==="playlist"?Bt(e,t.playlistId):void 0,n=r!==void 0&&!gt(r);return c`
            <div class="rl-column rl-gap-xs ms-sheet-head">
                <h2 class="rl-text-l rl-font-bold rl-text-truncate">${s.title}</h2>
                <p class="rl-text-m rl-text-truncate ms-text-muted">${s.subtitle}</p>
            </div>
            <div class="ms-menu rl-column" role="menu">
                ${r?this._renderEntry(Ls,"Play",this._handlePlay,{disabled:!i}):$}
                ${this._renderEntry(Tf,"Shuffle",this._handleShuffle,{disabled:!i})}
                ${n?this._renderEntry(Of,"Rename…",this._handleRename):$}
                ${n?this._renderEntry(oe,"Delete…",this._handleAskDelete,{danger:!0}):$}
            </div>
        `}_renderEntry(t,e,s,{disabled:i=!1,danger:r=!1}={}){return c`
            <button class=${A({...x8,"ms-menu-item--danger":r})} role="menuitem" ?disabled=${i} @click=${s}>
                <span class="ms-menu-icon">${t}</span>
                <span class="rl-text-truncate rl-width-fill">${e}</span>
            </button>
        `}};_m([p({attribute:!1})],Fa.prototype,"list",2);Fa=_m([T("ms-list-menu")],Fa);var $8=Object.defineProperty,C8=Object.getOwnPropertyDescriptor,Xs=(t,e,s,i)=>{for(var r=i>1?void 0:i?C8(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&$8(e,s,r),r};let rs=class extends M{constructor(){super(...arguments),this.mode="create",this.ref="",this._name=""}connectedCallback(){super.connectedCallback(),this.mode==="rename"&&(this._name=Bt(v.getState(),this.playlistId)?.name??"")}async firstUpdated(){await this._input?.updateComplete,this._input?.focus()}_handleInput(t){this._name=t.target.value??""}_handleSubmit(t){t.preventDefault();const e=this._name.trim();if(e){if(this.mode==="rename"){this.playlistId&&v.dispatch(Oy({id:this.playlistId,name:e})),v.dispatch(et());return}v.dispatch(kl({name:e,refs:[this.ref]})),v.dispatch(et())}}_handleCancel(){this.mode==="create"?v.dispatch(xt({kind:"add-to-playlist",ref:this.ref})):v.dispatch(et())}render(){const t=this.mode==="rename";return c`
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
        `}};Xs([p()],rs.prototype,"mode",2);Xs([p()],rs.prototype,"ref",2);Xs([p({attribute:"playlist-id"})],rs.prototype,"playlistId",2);Xs([z()],rs.prototype,"_name",2);Xs([F("wa-input")],rs.prototype,"_input",2);rs=Xs([T("ms-playlist-name-form")],rs);var k8=Object.defineProperty,S8=Object.getOwnPropertyDescriptor,xm=(t,e,s,i)=>{for(var r=i>1?void 0:i?S8(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&k8(e,s,r),r};let Da=class extends M{constructor(){super(...arguments),this.ref="",this._playlists=new x(this,Te),this._inputs=new x(this,Yi)}_handleToggle(t){const e=t.target.dataset.playlist;e&&v.dispatch(Np({playlistId:e,ref:this.ref}))}_handleNew(){v.dispatch(xt({kind:"new-playlist",ref:this.ref}))}_handleDone(){v.dispatch(et())}render(){this._inputs.value;const t=nt(v.getState(),this.ref),e=t.available?ey(t):"";return c`
            <div class="rl-column rl-gap-xs ms-sheet-head">
                <h2 class="rl-text-l rl-font-bold">Add to playlist</h2>
                <p class="rl-text-m rl-text-truncate ms-text-muted">${e}</p>
            </div>
            <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" @click=${this._handleNew}>
                <span class="ms-menu-icon">${jn}</span>
                <span class="rl-width-fill">New playlist…</span>
            </button>
            <div class="ms-check-list rl-column" role="group" aria-label="Playlists">
                ${Lt(this._playlists.value,s=>s.id,s=>c`
                    <label class="ms-check-row rl-row rl-nowrap rl-gap-m">
                        <span class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                            <input
                                type="checkbox"
                                data-playlist=${s.id}
                                .checked=${Ou(ks(s,this.ref))}
                                ?disabled=${!t.available&&!ks(s,this.ref)}
                                @change=${this._handleToggle}
                            >
                            <span class="ms-menu-icon">${gt(s)?Hi:Ui}</span>
                            <span class="rl-text-truncate rl-width-fill">${s.name}</span>
                        </span>
                        <span class="rl-text-m ms-text-muted">${s.entries.length.toLocaleString()}</span>
                    </label>
                `)}
            </div>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button variant="brand" @click=${this._handleDone}>Done</wa-button>
            </div>
        `}};xm([p()],Da.prototype,"ref",2);Da=xm([T("ms-playlist-picker")],Da);var L8=Object.defineProperty,A8=Object.getOwnPropertyDescriptor,Wl=(t,e,s,i)=>{for(var r=i>1?void 0:i?A8(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&L8(e,s,r),r};const E8={"item-menu":"Actions","list-menu":"Actions","add-to-playlist":"Add to playlist","new-playlist":"New playlist","rename-playlist":"Rename playlist","delete-playlist":"Delete playlist","more-like-station":"More like this","remove-station":"Remove station","remove-video":"Remove video","edit-item":"Edit"};function T8(t){return t.kind==="add"?ym[t.form].title:E8[t.kind]}let rn=class extends M{constructor(){super(...arguments),this._sheet=new x(this,ud),this._playlists=new x(this,Te),this._compact=new Ss(this,Vi),this._place=()=>{const t=this._dialog;if(!t)return;const e=this._anchor();if(!e){for(const a of["top","left","max-height"])t.style.removeProperty(a);return}const s=t.offsetHeight-t.clientHeight,i={width:window.innerWidth,height:window.innerHeight},{top:r,left:n,maxHeight:o}=V4(i,e,{width:t.offsetWidth,height:t.scrollHeight+s});t.style.top=`${r}px`,t.style.left=`${n}px`,t.style.maxHeight=`${o}px`}}connectedCallback(){super.connectedCallback(),window.addEventListener("resize",this._place)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("resize",this._place),this._bodySize?.disconnect()}firstUpdated(){this._bodySize=new ResizeObserver(this._place),this._body&&this._bodySize.observe(this._body)}_isDrawer(){return this._sheet.value?.kind==="add"&&!this._compact.matches}_anchor(){const t=this._sheet.value;if(!(this._compact.matches||!t||!("anchor"in t)))return t.anchor}updated(){const t=this._dialog;t&&(this._sheet.value&&!t.open?t.showModal():!this._sheet.value&&t.open&&t.close(),this._place())}_close(){v.dispatch(et())}_handleDialogClose(){ud(v.getState())&&this._close()}_handleDialogClick(t){t.target===this._dialog&&this._close()}_handleDelete(){const t=this._sheet.value;t?.kind==="delete-playlist"&&(v.dispatch(Iy(t.playlistId)),this._close(),Is()===se(t.playlistId)&&H(se(),{replace:!0}))}_handleRemoveStation(){const t=this._sheet.value;if(t?.kind!=="remove-station")return;const e=Y(t.ref);e?.kind==="station"&&v.dispatch(_l(e.id)),this._close()}_handleRemoveVideo(){const t=this._sheet.value;if(t?.kind!=="remove-video")return;const e=Y(t.ref);e?.kind==="video"&&v.dispatch(xl(e.id)),this._close()}render(){const t=this._sheet.value,e=this._compact.matches;return c`
            <dialog
                class=${A({"ms-sheet":!0,"ms-sheet--bottom":e,"ms-sheet--drawer":this._isDrawer(),"ms-sheet--anchored":this._anchor()!==void 0})}
                aria-label=${t?T8(t):"Sheet"}
                @close=${this._handleDialogClose}
                @click=${this._handleDialogClick}
            >
                <div class="ms-sheet-body rl-column rl-gap-m">
                    ${t?this._renderContent(t):$}
                </div>
            </dialog>
        `}_renderContent(t){switch(t.kind){case"item-menu":return c`<ms-item-menu .ref=${t.ref} .playlistId=${t.playlistId}></ms-item-menu>`;case"list-menu":return c`<ms-list-menu .list=${t.list}></ms-list-menu>`;case"add-to-playlist":return c`<ms-playlist-picker .ref=${t.ref}></ms-playlist-picker>`;case"new-playlist":return c`<ms-playlist-name-form mode="create" .ref=${t.ref}></ms-playlist-name-form>`;case"rename-playlist":return c`<ms-playlist-name-form mode="rename" .playlistId=${t.playlistId}></ms-playlist-name-form>`;case"delete-playlist":return this._renderDeletePlaylist(t.playlistId);case"more-like-station":return c`<ms-more-like-this .ref=${t.ref} ?compact=${this._compact.matches} sheet></ms-more-like-this>`;case"remove-station":return this._renderRemoveStation(t.ref);case"remove-video":return this._renderRemoveVideo(t.ref);case"edit-item":return c`<ms-edit-item-form .ref=${t.ref}></ms-edit-item-form>`;case"add":return c`<ms-add-drawer .form=${t.form}></ms-add-drawer>`}}_renderDeletePlaylist(t){const e=Bt(v.getState(),t);return c`
            <h2 class="rl-text-l rl-font-bold ms-sheet-head">Delete “${e?.name??"this playlist"}”?</h2>
            <p class="ms-text-muted">The tracks and videos in it stay where they are; only the playlist goes. This can’t be undone.</p>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button appearance="plain" @click=${this._close}>Cancel</wa-button>
                <wa-button variant="danger" @click=${this._handleDelete}>Delete playlist</wa-button>
            </div>
        `}_renderRemoveStation(t){const e=Ze(v.getState(),t);return c`
            <h2 class="rl-text-l rl-font-bold ms-sheet-head">Remove “${e?.name??"this station"}”?</h2>
            <p class="ms-text-muted">${e?.source==="directory"?"You can find it again online.":"You can add it again with its stream link."}</p>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button appearance="plain" @click=${this._close}>Cancel</wa-button>
                <wa-button variant="danger" @click=${this._handleRemoveStation}>Remove station</wa-button>
            </div>
        `}_renderRemoveVideo(t){const e=fi(v.getState(),t),s=this._playlists.value.filter(i=>ks(i,t)).length;return c`
            <h2 class="rl-text-l rl-font-bold ms-sheet-head">Remove “${e?.title??"this video"}”?</h2>
            <p class="ms-text-muted">
                ${s>0?`It is in ${s===1?"a playlist":`${s} playlists`}, which will keep it, shown as removed.`:"You can add it again with its link."}
            </p>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button appearance="plain" @click=${this._close}>Cancel</wa-button>
                <wa-button variant="danger" @click=${this._handleRemoveVideo}>Remove video</wa-button>
            </div>
        `}};Wl([F("dialog")],rn.prototype,"_dialog",2);Wl([F(".ms-sheet-body")],rn.prototype,"_body",2);rn=Wl([T("ms-sheets")],rn);function P8(t,e,s={}){const i=t.lastSyncedAt===void 0?void 0:`Last synced ${R8(t.lastSyncedAt,e,s)}.`;return t.status==="failed"?["Couldn’t sync with Dropbox. It tries again later.",i].filter(Boolean).join(" "):t.status==="synced"&&i?i:"Syncing…"}function R8(t,e,{locale:s,timeZone:i}){const r=new Intl.DateTimeFormat(s,{dateStyle:"short",timeZone:i});return r.format(t)===r.format(e)?`at ${new Intl.DateTimeFormat(s,{timeStyle:"short",timeZone:i}).format(t)}`:`on ${new Intl.DateTimeFormat(s,{dateStyle:"medium",timeStyle:"short",timeZone:i}).format(t)}`}const M8="0.1.0";var O8=Object.defineProperty,I8=Object.getOwnPropertyDescriptor,$m=(t,e,s,i)=>{for(var r=i>1?void 0:i?I8(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&O8(e,s,r),r};const z8={"rl-column":!0,"rl-gap-m":!0,"rl-padding-l":!0,"rl-radius-m":!0},F8=[{value:"system",label:"System"},{value:"dark",label:"Dark"},{value:"light",label:"Light"}];let Ba=class extends M{constructor(){super(...arguments),this._newBuild=new x(this,Nh),this._connection=new x(this,Vt),this._account=new x(this,Fh),this._sync=new x(this,b3),this._scan=new x(this,Dn),this._theme=pu(),this._handleKeydown=t=>{t.key!=="Escape"||t.defaultPrevented||t.target instanceof Element&&t.target.closest("dialog[open], [popover]")||Ho()}}_handleClose(){Ho()}connectedCallback(){super.connectedCallback(),v.dispatch(gs()),v.dispatch(df()),this._stopFollowingTheme=Lm(t=>{this._theme=t}),window.addEventListener("keydown",this._handleKeydown)}disconnectedCallback(){super.disconnectedCallback(),this._stopFollowingTheme?.(),this._stopFollowingTheme=void 0,window.removeEventListener("keydown",this._handleKeydown)}_handleReload(){location.reload()}_handleRefresh(){v.dispatch(ne())}_handleDisconnect(){v.dispatch(ut())}_handleThemeChange(t){const{value:e}=t.target;this._theme=Am(typeof e=="string"?e:void 0),Em(this._theme)}render(){return c`
            <div class="ms-settings rl-column rl-height-fill">
                ${Ot({title:"Settings",keepTitle:!0,actions:c`<button class="ms-icon-btn ms-settings-close" aria-label="Close settings" @click=${this._handleClose}>${oe}</button>`})}
                <div class="rl-column rl-gap-xl rl-padding-x-l rl-padding-y-xl rl-height-fill rl-scroll">
                    ${this._renderSection("about","About",this._renderAbout(),this._newBuild.value)}
                    ${this._renderDropbox()}
                    ${this._renderSection("appearance","Appearance",this._renderAppearance())}
                </div>
            </div>
        `}_renderSection(t,e,s,i=!1){return this._renderHeading(t,e,c`<div class=${A({...z8,"ms-card":!i,"ms-notice":i})}>${s}</div>`)}_renderHeading(t,e,s){return c`
            <section class="rl-column rl-gap-m" aria-labelledby="ms-settings-${t}">
                <h2 id="ms-settings-${t}" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted">${e}</h2>
                ${s}
            </section>
        `}_renderAbout(){return c`
            <div class="rl-row rl-justify-between rl-gap-m">
                <div class="rl-column rl-gap-xs">
                    <strong>${Dm(location.hostname)}</strong>
                    <span class="rl-text-m ms-text-muted">${M8} · ${Bh.commit}</span>
                    <span class="rl-text-m ms-text-muted">
                        <a class="ms-text-link" href="/terms/" target="_blank" rel="noopener">Terms of Use</a>
                        ·
                        <a class="ms-text-link" href="/privacy/" target="_blank" rel="noopener">Privacy Policy</a>
                    </span>
                </div>
                ${E(this._newBuild.value,()=>c`
                    <div class="rl-column rl-align-end rl-gap-xs" role="status">
                        <span>New version available</span>
                        <wa-button size="s" variant="brand" @click=${this._handleReload}>Update</wa-button>
                    </div>
                `)}
            </div>
        `}_renderDropbox(){const t=this._account.value,e=this._connection.value==="connected"&&t!==void 0;return this._renderHeading("dropbox","Dropbox",cm({id:"ms-settings-dropbox-box",connected:e?c`
                    <div class="rl-column rl-gap-xs">
                        <span>${t.displayName}</span>
                        <span class="rl-text-m ms-text-muted">${t.email}</span>
                    </div>
                    <p class="rl-text-m" role="status">${P8(this._sync.value,Date.now())}</p>
                    <div class="rl-row rl-gap-m">
                        <wa-button size="s" ?loading=${this._scan.value.status==="scanning"} @click=${this._handleRefresh}>Refresh library</wa-button>
                        <wa-button size="s" variant="danger" appearance="outlined" @click=${this._handleDisconnect}>Disconnect</wa-button>
                    </div>
                `:void 0}))}_renderAppearance(){return c`
            <wa-radio-group label="Theme" name="theme" orientation="horizontal" .value=${this._theme} @change=${this._handleThemeChange}>
                ${F8.map(t=>c`
                    <wa-radio appearance="button" value=${t.value}>${t.label}</wa-radio>
                `)}
            </wa-radio-group>
            <p class="rl-text-m ms-text-muted">System follows your device’s light or dark setting.</p>
        `}};$m([z()],Ba.prototype,"_theme",2);Ba=$m([T("ms-settings-page")],Ba);/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const cu=Pi(class extends Ri{constructor(){super(...arguments),this.key=$}render(t,e){return this.key=t,e}update(t,[e,s]){return e!==this.key&&(Wa(t),this.key=e),s}});var D8=Object.defineProperty,B8=Object.getOwnPropertyDescriptor,Kn=(t,e,s,i)=>{for(var r=i>1?void 0:i?B8(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&D8(e,s,r),r};const N8=[{label:"+ Add video",run:()=>qs("video")}],V8={"ms-row":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-l":!0},du=new WeakMap;function j8(t){let e=du.get(t);return e||(e=t.videos.map(s=>({ref:s.ref})),du.set(t,e)),e}function U8(t,e){return e?String(t):`${t.toLocaleString()} ${t===1?"video":"videos"}`}const uu=new Df(sessionStorage,"ms.youtube.scroll");let Li=class extends M{constructor(){super(...arguments),this.route={page:"youtube"},this.compact=!1,this._videos=new x(this,Xt),this._folders=new x(this,Mn),this._placing=Promise.resolve(),this._shownRowHeight=ri.regular,this._tops=new Map}get _open(){const{artist:t}=this.route;return t===void 0?void 0:Rn(this._folders.value,t)}get _rowHeight(){return this.compact?ri.compact:ri.regular}disconnectedCallback(){super.disconnectedCallback(),this._saveScroll()}willUpdate(t){(t.has("route")||t.has("compact"))&&this._saveScroll()}updated(t){this._shownRowHeight=this._rowHeight,(t.has("route")||t.has("compact"))&&(this._placing=this._placeLists(Vl(this.route))),this._leaveMissingFolder()}_saveScroll(){for(const[t,e]of this._tops)uu.set(t,e);this._tops.clear()}_handleScroll(t){const e=t.currentTarget;this._tops.set(e.dataset.view??"",e.scrollTop/this._shownRowHeight)}async getUpdateComplete(){const t=await super.getUpdateComplete();return await this._placing,t}async _placeLists(t){await Promise.all([...this.querySelectorAll("ms-item-list")].map(s=>s.updateComplete));const e=this._rowHeight;for(const s of this._lists??[])s.scrollTop=Math.round((uu.get(s.dataset.view??"")??0)*e);this._showRow(this.querySelector(".ms-row--open")),t!==void 0&&this._showRow(this.querySelector(`.ms-row[data-ref="${CSS.escape(t)}"]`))}_showRow(t){jl(t?.closest(".ms-youtube-list"),t)}_leaveMissingFolder(){const{artist:t}=this.route;if(t===void 0||this._open)return;const e=vn(Is());e?.page!=="youtube"||e.artist!==t||Oi(fs())}_handleFolderClick(t){const e=t.target;if(e.closest("ms-list-actions"))return;const s=e.closest(".ms-row[data-href]"),i=s?.dataset.href;!s||!i||t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0||(t.preventDefault(),!s.classList.contains("ms-row--open")&&tl(i,this._open===void 0?0:1))}render(){if(this._videos.value.length===0)return c`
                <div class="ms-youtube rl-column">
                    ${Ot({title:"YouTube"})}
                    <div class="rl-column rl-padding-y-m rl-height-fill rl-scroll">
                        ${ts("No YouTube videos",N8)}
                    </div>
                </div>
            `;const t=this._open;return c`
            <div class="ms-youtube rl-column">
                ${Ot(t?{back:{label:"YouTube",path:fs()},title:t.name,menu:{kind:"youtube",artist:t.name}}:{title:"YouTube",menu:{kind:"youtube"}})}
                ${this.compact?this._renderList(t):this._renderColumns(t)}
            </div>
        `}_renderList(t){const e=t?.key??"";return cu(e,c`
            <div class="ms-youtube-list rl-height-fill rl-scroll" data-view=${e} @scroll=${this._handleScroll}>
                ${t?this._renderFolder(t):this._renderTop(void 0,!1)}
            </div>
        `)}_renderColumns(t){return c`
            <div class="ms-columns rl-row rl-nowrap-scroll rl-height-fill" style=${K({"--ms-parent-columns":t?"1":"0"})}>
                <div
                    class=${A({"ms-youtube-list":!0,"ms-column":!0,"ms-column--last":!t,"rl-height-fill":!0,"rl-scroll":!0})}
                    data-view=""
                    @scroll=${this._handleScroll}
                >
                    ${this._renderTop(t,t!==void 0)}
                </div>
                ${t?cu(t.key,c`
                        <div class="ms-youtube-list ms-column ms-column--last rl-height-fill rl-scroll" data-view=${t.key} @scroll=${this._handleScroll}>
                            ${this._renderFolder(t)}
                        </div>
                    `):$}
            </div>
        `}_renderTop(t,e){return c`
            <div
                class=${A({"ms-video-folders":!0,"ms-rows--compact":this.compact,"ms-rows--narrow":e})}
                style=${K({"--ms-row-h":`${this._rowHeight}px`})}
                role="list"
                @click=${this._handleFolderClick}
            >
                ${Lt(this._folders.value,s=>s.key,s=>this._renderFolderRow(s,s.key===t?.key,e))}
            </div>
        `}_renderFolderRow(t,e,s){const i=fs(t.name);return c`
            <div class=${A({...V8,"ms-row--open":e})} data-href=${i} role="listitem" aria-current=${e?"true":$}>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class="ms-row-lead ms-row-icon ms-row-icon--folder">${ji}</span>
                    <a class="ms-row-main rl-text-truncate rl-width-fill" href=${Ht(i)}>${t.name}</a>
                </div>
                <span class="ms-row-meta rl-row rl-nowrap rl-gap-xs rl-text-m ms-text-muted">
                    ${U8(t.videos.length,this.compact||s)}
                    <span class="ms-row-icon">${xe}</span>
                </span>
                <ms-list-actions .list=${{kind:"youtube",artist:t.name}} label=${t.name}></ms-list-actions>
            </div>
        `}_renderFolder(t){return c`<ms-item-list .items=${j8(t)} .from=${"folder"} ?compact=${this.compact}></ms-item-list>`}};Kn([p({attribute:!1})],Li.prototype,"route",2);Kn([p({type:Boolean})],Li.prototype,"compact",2);Kn([Cu(".ms-youtube-list")],Li.prototype,"_lists",2);Li=Kn([T("ms-youtube-source")],Li);var H8=Object.defineProperty,q8=Object.getOwnPropertyDescriptor,Xl=(t,e,s,i)=>{for(var r=i>1?void 0:i?q8(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(r=(i?o(e,s,r):o(r))||r);return i&&r&&H8(e,s,r),r};function hu(){return c`
        <div class="rl-column rl-align-center rl-padding-y-2xl" role="status" aria-label="Loading">
            <wa-spinner class="ms-page-spinner"></wa-spinner>
        </div>
    `}function Y8(){const[t]=performance.getEntriesByType("navigation");return t===void 0||t.type==="navigate"}let nn=class extends M{constructor(){super(...arguments),this._route={page:"library"},this._libraryHref=je("library"),this._restored=new x(this,d3),this._status=new x(this,Vt),this._currentTrackId=new x(this,$l),this._compact=new Ss(this,Vi),this._searchOpen=new x(this,lf),this._boxShown=new x(this,a3),this._boxCorner=new x(this,o3),this._target=this._route,this._opened=!1,this._started=!1,this._bars=new Map,this._handleRouteChange=()=>{if(!this._opened)return;S4();const t=Is(),e=this._started?void 0:Cv(t,{fresh:Y8(),picksUp:Ap(v.getState())});if(e){H(e,{replace:!0});return}const s=Ev();if(t==="/"){H(xs,{replace:!0});return}const i=(t===this._under?.path&&s===void 0?this._under.route:vn(t))??{page:"not-found"},r=Sv(i,s);r.page==="library"&&(this._libraryHref=t),r.page!=="settings"&&(this._under={path:t,route:r});const n=this._started?this._transitionFor(this._target,r):void 0;this._started=!0,this._target=r,n?y4(n,()=>this._showTarget()):this._route=r},this._handlePageShow=t=>{t.persisted&&this._route.page!=="auth-callback"&&v.dispatch(vs())}}connectedCallback(){super.connectedCallback(),window.addEventListener("popstate",this._handleRouteChange),window.addEventListener("pageshow",this._handlePageShow)}_open(){this._opened=!0,this._handleRouteChange(),this._route.page!=="auth-callback"&&v.dispatch(vs())}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("popstate",this._handleRouteChange),window.removeEventListener("pageshow",this._handlePageShow),this._barSize?.disconnect(),this._bars.clear()}_transitionFor(t,e){if(t.page==="settings"||e.page==="settings")return;const s=this._compact.matches?xv(t,e):void 0;if(s&&t.page==="youtube")return s;if(this._status.value==="connected")return s||($v(t,e)&&this._currentTrackId.value!==void 0?"player":void 0)}async _showTarget(){this._route=this._target,await this.updateComplete,await _4(this)}_handleSettingsBackdrop(t){t.target===t.currentTarget&&Ho()}willUpdate(){!this._opened&&this._restored.value&&this._open(),this.dataset.layout=this._compact.matches?"compact":"regular",this._boxFloats()?this.dataset.box=this._boxCorner.value:delete this.dataset.box}_boxFloats(){if(!this._boxShown.value||this._route.page==="auth-callback")return!1;const t=this._route.page==="settings";return(t?this._under?.route:this._route)?.page!=="player"||t||this._searchOpen.value}updated(){const t=new Map,e=this.querySelector("ms-top-bar");if(e&&t.set(e,"--ms-top-bar-height"),!(t.size===this._bars.size&&[...t.keys()].every(s=>this._bars.has(s)))){this._bars=t,this._barSize??=new ResizeObserver(s=>{for(const{target:i}of s){const r=this._bars.get(i);r&&this.style.setProperty(r,`${i.offsetHeight}px`)}}),this._barSize.disconnect();for(const s of t.keys())this._barSize.observe(s)}}render(){if(!this._opened)return c`<main class="ms-shell ms-main">${hu()}</main>`;if(this._route.page==="auth-callback")return c`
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
            <div class=${A({"ms-shell":!0,"rl-nowrap":!0,"rl-align-stretch":!0,"rl-column":t,"rl-row":!t})}>
                ${t?$:o}
                <div class="ms-content rl-column rl-width-fill rl-height-fill">
                    <ms-top-bar ?compact=${t} ?inert=${s}></ms-top-bar>
                    <div class="ms-stage rl-height-fill">
                        <main class="ms-main" ?inert=${s||i}>
                            <div class="ms-page">${E(r,a=>this._renderPage(a))}</div>
                        </main>
                        ${E(i,()=>c`<ms-search-overlay ?compact=${t}></ms-search-overlay>`)}
                        ${E(this._boxFloats(),()=>c`<ms-player-box></ms-player-box>`)}
                    </div>
                    ${E(s,()=>this._renderSettings(t))}
                </div>
                ${t?o:$}
            </div>
        `}_renderSettings(t){const e=!t;return c`
            <div
                class=${A({"ms-settings-overlay":!0,"ms-settings-overlay--dialog":e,"rl-frame":e})}
                @click=${e?this._handleSettingsBackdrop:$}
            >
                <ms-settings-page
                    class=${A({"ms-settings-dialog":e,"rl-column":e,"rl-width-m":e})}
                    role="dialog"
                    aria-modal=${t?"true":$}
                    aria-label="Settings"
                ></ms-settings-page>
            </div>
        `}_renderPage(t){if(this._status.value==="restoring")return hu();switch(t.page){case"library":return c`<ms-library-page .route=${t}></ms-library-page>`;case"radio":return t.directory===void 0?c`<ms-radio-source .route=${t} ?compact=${this._compact.matches}></ms-radio-source>`:c`<ms-station-directory .view=${t.directory} ?compact=${this._compact.matches}></ms-station-directory>`;case"youtube":return c`<ms-youtube-source .route=${t} ?compact=${this._compact.matches}></ms-youtube-source>`;case"playlists":return c`<ms-playlists-page .route=${t}></ms-playlists-page>`;case"player":return c`<ms-player-page></ms-player-page>`;case"not-found":return c`
                    <div class="rl-column rl-height-fill">
                        ${Ot({title:"Not found",back:{label:"Library",path:xs}})}
                        ${ts("Nothing is at this address")}
                    </div>
                `;case"settings":case"auth-callback":return $}}};Xl([z()],nn.prototype,"_route",2);Xl([z()],nn.prototype,"_libraryHref",2);nn=Xl([T("ms-app")],nn);Tm();Pm();fv();uv();K8();async function K8(){const t=await r4();Vb(t.plays),pb(t.volume),mb(t.boxCorner),Rb(t.stations),Fb(t.playlists),qb(t.videos),rb(),L3(),W1(),f4(t.sync,t.volume),Eb(t.shuffle),xb(t.resumePoint),v.dispatch(l3())}export{Uh as _};
