import{o as Gp,a as Jp,g as yd,b as Zp,p as Qp,s as tf,c as ef,f as sf}from"./theme-5r1ANgOa.js";import{D as rf,s as nf,a as Te,A as or,b as of}from"./analytics-DtqGTi9Z.js";/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var bd=()=>({checkValidity(t){const e=t.input,s={message:"",isValid:!0,invalidKeys:[]};if(!e)return s;let r=!0;if("checkValidity"in e&&(r=e.checkValidity()),r)return s;if(s.isValid=!1,"validationMessage"in e&&(s.message=e.validationMessage),!("validity"in e))return s.invalidKeys.push("customError"),s;for(const i in e.validity){if(i==="valid")continue;const n=i;e.validity[n]&&s.invalidKeys.push(n)}return s}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var _d=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var af=Object.defineProperty,lf=Object.getOwnPropertyDescriptor,xd=t=>{throw TypeError(t)},m=(t,e,s,r)=>{for(var i=r>1?void 0:r?lf(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&af(e,s,i),i},Cd=(t,e,s)=>e.has(t)||xd("Cannot "+s),cf=(t,e,s)=>(Cd(t,e,"read from private field"),e.get(t)),df=(t,e,s)=>e.has(t)?xd("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,s),uf=(t,e,s,r)=>(Cd(t,e,"write to private field"),e.set(t,s),s);/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ir=globalThis,Go=Ir.ShadowRoot&&(Ir.ShadyCSS===void 0||Ir.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Jo=Symbol(),il=new WeakMap;let $d=class{constructor(e,s,r){if(this._$cssResult$=!0,r!==Jo)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=s}get styleSheet(){let e=this.o;const s=this.t;if(Go&&e===void 0){const r=s!==void 0&&s.length===1;r&&(e=il.get(s)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),r&&il.set(s,e))}return e}toString(){return this.cssText}};const hf=t=>new $d(typeof t=="string"?t:t+"",void 0,Jo),ft=(t,...e)=>{const s=t.length===1?t[0]:e.reduce((r,i,n)=>r+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[n+1],t[0]);return new $d(s,t,Jo)},pf=(t,e)=>{if(Go)t.adoptedStyleSheets=e.map(s=>s instanceof CSSStyleSheet?s:s.styleSheet);else for(const s of e){const r=document.createElement("style"),i=Ir.litNonce;i!==void 0&&r.setAttribute("nonce",i),r.textContent=s.cssText,t.appendChild(r)}},nl=Go?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let s="";for(const r of e.cssRules)s+=r.cssText;return hf(s)})(t):t;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:ff,defineProperty:mf,getOwnPropertyDescriptor:gf,getOwnPropertyNames:vf,getOwnPropertySymbols:wf,getPrototypeOf:yf}=Object,Ai=globalThis,ol=Ai.trustedTypes,bf=ol?ol.emptyScript:"",_f=Ai.reactiveElementPolyfillSupport,Ns=(t,e)=>t,Xr={toAttribute(t,e){switch(e){case Boolean:t=t?bf:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=t!==null;break;case Number:s=t===null?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch{s=null}}return s}},Zo=(t,e)=>!ff(t,e),al={attribute:!0,type:String,converter:Xr,reflect:!1,useDefault:!1,hasChanged:Zo};Symbol.metadata??=Symbol("metadata"),Ai.litPropertyMetadata??=new WeakMap;let Qe=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,s=al){if(s.state&&(s.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((s=Object.create(s)).wrapped=!0),this.elementProperties.set(e,s),!s.noAccessor){const r=Symbol(),i=this.getPropertyDescriptor(e,r,s);i!==void 0&&mf(this.prototype,e,i)}}static getPropertyDescriptor(e,s,r){const{get:i,set:n}=gf(this.prototype,e)??{get(){return this[s]},set(o){this[s]=o}};return{get:i,set(o){const a=i?.call(this);n?.call(this,o),this.requestUpdate(e,a,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??al}static _$Ei(){if(this.hasOwnProperty(Ns("elementProperties")))return;const e=yf(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Ns("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Ns("properties"))){const s=this.properties,r=[...vf(s),...wf(s)];for(const i of r)this.createProperty(i,s[i])}const e=this[Symbol.metadata];if(e!==null){const s=litPropertyMetadata.get(e);if(s!==void 0)for(const[r,i]of s)this.elementProperties.set(r,i)}this._$Eh=new Map;for(const[s,r]of this.elementProperties){const i=this._$Eu(s,r);i!==void 0&&this._$Eh.set(i,s)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const s=[];if(Array.isArray(e)){const r=new Set(e.flat(1/0).reverse());for(const i of r)s.unshift(nl(i))}else e!==void 0&&s.push(nl(e));return s}static _$Eu(e,s){const r=s.attribute;return r===!1?void 0:typeof r=="string"?r:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,s=this.constructor.elementProperties;for(const r of s.keys())this.hasOwnProperty(r)&&(e.set(r,this[r]),delete this[r]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return pf(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,s,r){this._$AK(e,r)}_$ET(e,s){const r=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,r);if(i!==void 0&&r.reflect===!0){const n=(r.converter?.toAttribute!==void 0?r.converter:Xr).toAttribute(s,r.type);this._$Em=e,n==null?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(e,s){const r=this.constructor,i=r._$Eh.get(e);if(i!==void 0&&this._$Em!==i){const n=r.getPropertyOptions(i),o=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:Xr;this._$Em=i;const a=o.fromAttribute(s,n.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(e,s,r,i=!1,n){if(e!==void 0){const o=this.constructor;if(i===!1&&(n=this[e]),r??=o.getPropertyOptions(e),!((r.hasChanged??Zo)(n,s)||r.useDefault&&r.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(o._$Eu(e,r))))return;this.C(e,s,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,s,{useDefault:r,reflect:i,wrapped:n},o){r&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,o??s??this[e]),n!==!0||o!==void 0)||(this._$AL.has(e)||(this.hasUpdated||r||(s=void 0),this._$AL.set(e,s)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(s){Promise.reject(s)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[i,n]of this._$Ep)this[i]=n;this._$Ep=void 0}const r=this.constructor.elementProperties;if(r.size>0)for(const[i,n]of r){const{wrapped:o}=n,a=this[i];o!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,n,a)}}let e=!1;const s=this._$AL;try{e=this.shouldUpdate(s),e?(this.willUpdate(s),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(s)):this._$EM()}catch(r){throw e=!1,this._$EM(),r}e&&this._$AE(s)}willUpdate(e){}_$AE(e){this._$EO?.forEach(s=>s.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(s=>this._$ET(s,this[s])),this._$EM()}updated(e){}firstUpdated(e){}};Qe.elementStyles=[],Qe.shadowRootOptions={mode:"open"},Qe[Ns("elementProperties")]=new Map,Qe[Ns("finalized")]=new Map,_f?.({ReactiveElement:Qe}),(Ai.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Qo=globalThis,ll=t=>t,Gr=Qo.trustedTypes,cl=Gr?Gr.createPolicy("lit-html",{createHTML:t=>t}):void 0,kd="$lit$",re=`lit$${Math.random().toFixed(9).slice(2)}$`,Sd="?"+re,xf=`<${Sd}>`,Fe=document,Us=()=>Fe.createComment(""),Hs=t=>t===null||typeof t!="object"&&typeof t!="function",ta=Array.isArray,Cf=t=>ta(t)||typeof t?.[Symbol.iterator]=="function",fn=`[ 	
\f\r]`,zs=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,dl=/-->/g,ul=/>/g,$e=RegExp(`>|${fn}(?:([^\\s"'>=/]+)(${fn}*=${fn}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),hl=/'/g,pl=/"/g,Ld=/^(?:script|style|textarea|title)$/i,$f=t=>(e,...s)=>({_$litType$:t,strings:e,values:s}),c=$f(1),dt=Symbol.for("lit-noChange"),$=Symbol.for("lit-nothing"),fl=new WeakMap,Ee=Fe.createTreeWalker(Fe,129);function Ad(t,e){if(!ta(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return cl!==void 0?cl.createHTML(e):e}const kf=(t,e)=>{const s=t.length-1,r=[];let i,n=e===2?"<svg>":e===3?"<math>":"",o=zs;for(let a=0;a<s;a++){const l=t[a];let d,h,u=-1,v=0;for(;v<l.length&&(o.lastIndex=v,h=o.exec(l),h!==null);)v=o.lastIndex,o===zs?h[1]==="!--"?o=dl:h[1]!==void 0?o=ul:h[2]!==void 0?(Ld.test(h[2])&&(i=RegExp("</"+h[2],"g")),o=$e):h[3]!==void 0&&(o=$e):o===$e?h[0]===">"?(o=i??zs,u=-1):h[1]===void 0?u=-2:(u=o.lastIndex-h[2].length,d=h[1],o=h[3]===void 0?$e:h[3]==='"'?pl:hl):o===pl||o===hl?o=$e:o===dl||o===ul?o=zs:(o=$e,i=void 0);const p=o===$e&&t[a+1].startsWith("/>")?" ":"";n+=o===zs?l+xf:u>=0?(r.push(d),l.slice(0,u)+kd+l.slice(u)+re+p):l+re+(u===-2?a:p)}return[Ad(t,n+(t[s]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),r]};class qs{constructor({strings:e,_$litType$:s},r){let i;this.parts=[];let n=0,o=0;const a=e.length-1,l=this.parts,[d,h]=kf(e,s);if(this.el=qs.createElement(d,r),Ee.currentNode=this.el.content,s===2||s===3){const u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(i=Ee.nextNode())!==null&&l.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(const u of i.getAttributeNames())if(u.endsWith(kd)){const v=h[o++],p=i.getAttribute(u).split(re),g=/([.?@])?(.*)/.exec(v);l.push({type:1,index:n,name:g[2],strings:p,ctor:g[1]==="."?Lf:g[1]==="?"?Af:g[1]==="@"?Ef:Ei}),i.removeAttribute(u)}else u.startsWith(re)&&(l.push({type:6,index:n}),i.removeAttribute(u));if(Ld.test(i.tagName)){const u=i.textContent.split(re),v=u.length-1;if(v>0){i.textContent=Gr?Gr.emptyScript:"";for(let p=0;p<v;p++)i.append(u[p],Us()),Ee.nextNode(),l.push({type:2,index:++n});i.append(u[v],Us())}}}else if(i.nodeType===8)if(i.data===Sd)l.push({type:2,index:n});else{let u=-1;for(;(u=i.data.indexOf(re,u+1))!==-1;)l.push({type:7,index:n}),u+=re.length-1}n++}}static createElement(e,s){const r=Fe.createElement("template");return r.innerHTML=e,r}}function ds(t,e,s=t,r){if(e===dt)return e;let i=r!==void 0?s._$Co?.[r]:s._$Cl;const n=Hs(e)?void 0:e._$litDirective$;return i?.constructor!==n&&(i?._$AO?.(!1),n===void 0?i=void 0:(i=new n(t),i._$AT(t,s,r)),r!==void 0?(s._$Co??=[])[r]=i:s._$Cl=i),i!==void 0&&(e=ds(t,i._$AS(t,e.values),i,r)),e}class Sf{constructor(e,s){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=s}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:s},parts:r}=this._$AD,i=(e?.creationScope??Fe).importNode(s,!0);Ee.currentNode=i;let n=Ee.nextNode(),o=0,a=0,l=r[0];for(;l!==void 0;){if(o===l.index){let d;l.type===2?d=new ys(n,n.nextSibling,this,e):l.type===1?d=new l.ctor(n,l.name,l.strings,this,e):l.type===6&&(d=new Tf(n,this,e)),this._$AV.push(d),l=r[++a]}o!==l?.index&&(n=Ee.nextNode(),o++)}return Ee.currentNode=Fe,i}p(e){let s=0;for(const r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(e,r,s),s+=r.strings.length-2):r._$AI(e[s])),s++}}class ys{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,s,r,i){this.type=2,this._$AH=$,this._$AN=void 0,this._$AA=e,this._$AB=s,this._$AM=r,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const s=this._$AM;return s!==void 0&&e?.nodeType===11&&(e=s.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,s=this){e=ds(this,e,s),Hs(e)?e===$||e==null||e===""?(this._$AH!==$&&this._$AR(),this._$AH=$):e!==this._$AH&&e!==dt&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Cf(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==$&&Hs(this._$AH)?this._$AA.nextSibling.data=e:this.T(Fe.createTextNode(e)),this._$AH=e}$(e){const{values:s,_$litType$:r}=e,i=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=qs.createElement(Ad(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===i)this._$AH.p(s);else{const n=new Sf(i,this),o=n.u(this.options);n.p(s),this.T(o),this._$AH=n}}_$AC(e){let s=fl.get(e.strings);return s===void 0&&fl.set(e.strings,s=new qs(e)),s}k(e){ta(this._$AH)||(this._$AH=[],this._$AR());const s=this._$AH;let r,i=0;for(const n of e)i===s.length?s.push(r=new ys(this.O(Us()),this.O(Us()),this,this.options)):r=s[i],r._$AI(n),i++;i<s.length&&(this._$AR(r&&r._$AB.nextSibling,i),s.length=i)}_$AR(e=this._$AA.nextSibling,s){for(this._$AP?.(!1,!0,s);e!==this._$AB;){const r=ll(e).nextSibling;ll(e).remove(),e=r}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}}class Ei{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,s,r,i,n){this.type=1,this._$AH=$,this._$AN=void 0,this.element=e,this.name=s,this._$AM=i,this.options=n,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=$}_$AI(e,s=this,r,i){const n=this.strings;let o=!1;if(n===void 0)e=ds(this,e,s,0),o=!Hs(e)||e!==this._$AH&&e!==dt,o&&(this._$AH=e);else{const a=e;let l,d;for(e=n[0],l=0;l<n.length-1;l++)d=ds(this,a[r+l],s,l),d===dt&&(d=this._$AH[l]),o||=!Hs(d)||d!==this._$AH[l],d===$?e=$:e!==$&&(e+=(d??"")+n[l+1]),this._$AH[l]=d}o&&!i&&this.j(e)}j(e){e===$?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class Lf extends Ei{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===$?void 0:e}}class Af extends Ei{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==$)}}class Ef extends Ei{constructor(e,s,r,i,n){super(e,s,r,i,n),this.type=5}_$AI(e,s=this){if((e=ds(this,e,s,0)??$)===dt)return;const r=this._$AH,i=e===$&&r!==$||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,n=e!==$&&(r===$||i);i&&this.element.removeEventListener(this.name,this,r),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class Tf{constructor(e,s,r){this.element=e,this.type=6,this._$AN=void 0,this._$AM=s,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(e){ds(this,e)}}const Rf={I:ys},Pf=Qo.litHtmlPolyfillSupport;Pf?.(qs,ys),(Qo.litHtmlVersions??=[]).push("3.3.2");const Mf=(t,e,s)=>{const r=s?.renderBefore??e;let i=r._$litPart$;if(i===void 0){const n=s?.renderBefore??null;r._$litPart$=i=new ys(e.insertBefore(Us(),n),n,void 0,s??{})}return i._$AI(t),i};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ea=globalThis;let rs=class extends Qe{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const s=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Mf(s,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return dt}};rs._$litElement$=!0,rs.finalized=!0,ea.litElementHydrateSupport?.({LitElement:rs});const Of=ea.litElementPolyfillSupport;Of?.({LitElement:rs});(ea.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const T=t=>(e,s)=>{s!==void 0?s.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const zf={attribute:!0,type:String,converter:Xr,reflect:!1,hasChanged:Zo},If=(t=zf,e,s)=>{const{kind:r,metadata:i}=s;let n=globalThis.litPropertyMetadata.get(i);if(n===void 0&&globalThis.litPropertyMetadata.set(i,n=new Map),r==="setter"&&((t=Object.create(t)).wrapped=!0),n.set(s.name,t),r==="accessor"){const{name:o}=s;return{set(a){const l=e.get.call(this);e.set.call(this,a),this.requestUpdate(o,l,t,!0,a)},init(a){return a!==void 0&&this.C(o,void 0,t,a),a}}}if(r==="setter"){const{name:o}=s;return function(a){const l=this[o];e.call(this,a),this.requestUpdate(o,l,t,!0,a)}}throw Error("Unsupported decorator location: "+r)};function f(t){return(e,s)=>typeof s=="object"?If(t,e,s):((r,i,n)=>{const o=i.hasOwnProperty(n);return i.constructor.createProperty(n,r),o?Object.getOwnPropertyDescriptor(i,n):void 0})(t,e,s)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function D(t){return f({...t,state:!0,attribute:!1})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ff=(t,e,s)=>(s.configurable=!0,s.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,s),s);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function V(t,e){return(s,r,i)=>{const n=o=>o.renderRoot?.querySelector(t)??null;return Ff(s,r,{get(){return n(this)}})}}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Df=ft`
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
`,Bf=/;\s+$/;function Nf(t){return t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}function ml(t){const{property:e,value:s,element:r}=t;if(s){let i=r.getAttribute("style")||"";i&&(i.match(Bf)||(i+=";"),i+=" ");const n=`${e}: ${s}`;return i.includes(n)?void 0:`${i}${n};`}return null}var Fr,ve=class extends rs{constructor(){super(),df(this,Fr,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(e,s)=>{if(this.internals?.states)try{s?this.internals.states.add(e):this.internals.states.delete(e)}catch(r){if(String(r).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw r}},has:e=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(e)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let t=this.constructor;for(let[e,s]of t.elementProperties)s.default==="inherit"&&s.initial!==void 0&&typeof e=="string"&&this.customStates.set(`initial-${e}-${s.initial}`,!0)}static get styles(){const t=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[Df,...t]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(t,e,s){cf(this,Fr)||(this.constructor.elementProperties.forEach((r,i)=>{r.reflect&&this[i]!=null&&this.initialReflectedProperties.set(i,this[i])}),uf(this,Fr,!0)),super.attributeChangedCallback(t,e,s)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,s)=>{t.has(s)&&this[s]==null&&(this[s]=e)})}firstUpdated(t){super.firstUpdated(t),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(e=>{e.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(t){try{super.update(t)}catch(e){if(this.didSSR&&!this.hasUpdated){const s=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});s.error=e,this.dispatchEvent(s)}throw e}}setStyle(t,e){if(!this.style){const s=ml({property:Nf(t),value:e,element:this});s&&this.setAttribute("style",s);return}this.style[t]=e}setStyleProperty(t,e){if(!this.style){const s=ml({property:t,value:e,element:this});s&&this.setAttribute("style",s);return}this.style.setProperty(t,e)}relayNativeEvent(t,e){t.stopImmediatePropagation(),this.dispatchEvent(new t.constructor(t.type,{...t,...e}))}};Fr=new WeakMap;m([f()],ve.prototype,"dir",2);m([f()],ve.prototype,"lang",2);m([f({type:Boolean,reflect:!0,attribute:"did-ssr"})],ve.prototype,"didSSR",2);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Vf=()=>({observedAttributes:["custom-error"],checkValidity(t){const e={message:"",isValid:!0,invalidKeys:[]};return t.customError&&(e.message=t.customError,e.isValid=!1,e.invalidKeys=["customError"]),e}}),it=class extends ve{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=t=>{t.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new _d))},this.handleInteraction=t=>{const e=this.emittedEvents;e.includes(t.type)||e.push(t.type),e.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[Vf()]}static get observedAttributes(){const t=new Set(super.observedAttributes||[]);for(const e of this.validators)if(e.observedAttributes)for(const s of e.observedAttributes)t.add(s);return[...t]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(t=>{this.addEventListener?.(t,this.handleInteraction)})}firstUpdated(...t){super.firstUpdated(...t),this.updateValidity()}willUpdate(t){if(t.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),t.has("value")||t.has("disabled")||t.has("defaultValue")){const e=this.value;this.updateFormValue(e)}t.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(t),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(t){if(Array.isArray(t)){if(this.name){const e=new FormData;for(const s of t)e.append(this.name,s);this.setValue(e,e)}}else this.setValue(t,t)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(t){t?this.setAttribute("form",t):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...t){const e=t[0],s=t[1];let r=t[2];r||(r=this.validationTarget),this.internals.setValidity(e,s,r||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){const t=!!this.required,e=this.internals.validity.valid,s=this.hasInteracted;this.customStates.set("required",t),this.customStates.set("optional",!t),this.customStates.set("invalid",!e),this.customStates.set("valid",e),this.customStates.set("user-invalid",!e&&s),this.customStates.set("user-valid",e&&s)}setCustomValidity(t){if(!t){this.customError=null,this.setValidity({});return}this.customError=t,this.setValidity({customError:!0},t,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(t){this.disabled=t,this.updateValidity()}formStateRestoreCallback(t,e){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...t){const[e,s]=t;this.internals.setFormValue(e,s)}get allValidators(){const t=this.constructor.validators||[],e=this.validators||[];return[...t,...e]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}const t=this.allValidators;if(!t?.length)return;const e={customError:!!this.customError},s=this.validationTarget||this.input||void 0;let r="";for(const i of t){const{isValid:n,message:o,invalidKeys:a}=i.checkValidity(this);n||(r||(r=o),a?.length>=0&&a.forEach(l=>e[l]=!0))}r||(r=this.validationMessage),this.setValidity(e,r,s)}};it.formAssociated=!0;m([f({reflect:!0})],it.prototype,"name",2);m([f({type:Boolean})],it.prototype,"disabled",2);m([f({state:!0,attribute:!1})],it.prototype,"valueHasChanged",2);m([f({state:!0,attribute:!1})],it.prototype,"hasInteracted",2);m([f({attribute:"custom-error",reflect:!0})],it.prototype,"customError",2);m([f({attribute:!1,state:!0,type:Object})],it.prototype,"validity",1);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gl={small:"s",medium:"m",large:"l"},vl=new Set;function ar(t,e){e in gl&&!vl.has(`${t}:${e}`)&&(vl.add(`${t}:${e}`),console.warn(`[${t}] size="${e}" is deprecated. Use size="${gl[e]}" instead. The long-form value will be removed in the next major version.`))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Ti=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=s=>{const r=s.target;(this.slotNames.includes("[default]")&&!r.name||r.name&&this.slotNames.includes(r.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(t=>{if(t.nodeType===Node.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===Node.ELEMENT_NODE){const e=t;if(e.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(t){return this.host.querySelector?.(`:scope > [slot="${t}"]`)!==null}test(t,e){return e&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[e]:t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){const t=this.host.shadowRoot;t&&"addEventListener"in t&&t.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){const t=this.host.shadowRoot;t&&"removeEventListener"in t&&t.removeEventListener("slotchange",this.handleSlotChange)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var lr=ft`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var jf=ft`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Uf=ft`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function nt(t,e){const s={waitUntilFirstUpdate:!1,...e};return(r,i)=>{const{update:n}=r,o=Array.isArray(t)?t:[t];r.update=function(a){o.forEach(l=>{const d=l;if(a.has(d)){const h=a.get(d),u=this[d];h!==u&&(!s.waitUntilFirstUpdate||this.hasUpdated)&&this[i](h,u)}}),n.call(this,a)}}}const to=new Set,es=new Map;let Nt,sa="ltr",ra="en";const Ed=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(Ed){const t=new MutationObserver(Rd);sa=document.documentElement.dir||"ltr",ra=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Td(...t){t.map(e=>{const s=e.$code.toLowerCase();es.has(s)?es.set(s,Object.assign(Object.assign({},es.get(s)),e)):es.set(s,e),Nt||(Nt=e)}),Rd()}function Rd(){Ed&&(sa=document.documentElement.dir||"ltr",ra=document.documentElement.lang||navigator.language),[...to.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}let Hf=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){to.add(this.host)}hostDisconnected(){to.delete(this.host)}dir(){return`${this.host.dir||sa}`.toLowerCase()}lang(){const e=`${this.host.lang||ra}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return Nt?Nt.$code.toLowerCase():"en"}}getTranslationData(e){var s,r;let i;try{i=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}const n=i.language.toLowerCase(),o=(r=(s=i.region)===null||s===void 0?void 0:s.toLowerCase())!==null&&r!==void 0?r:"",a=es.get(`${n}-${o}`),l=es.get(n);return{locale:i,language:n,region:o,primary:a,secondary:l}}exists(e,s){var r;const{primary:i,secondary:n}=this.getTranslationData((r=s.lang)!==null&&r!==void 0?r:this.lang());return s=Object.assign({includeFallback:!1},s),!!(i&&i[e]||n&&n[e]||s.includeFallback&&Nt&&Nt[e])}term(e,...s){const{primary:r,secondary:i}=this.getTranslationData(this.lang());let n;if(r&&r[e])n=r[e];else if(i&&i[e])n=i[e];else if(Nt&&Nt[e])n=Nt[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof n=="function"?n(...s):n}date(e,s){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),s).format(e)}number(e,s){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),s).format(e)}relativeTime(e,s,r){return new Intl.RelativeTimeFormat(this.lang(),r).format(e,s)}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Pd={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(t,e,s)=>`${t} moved to position ${e} of ${s}`,columns:"Columns",compactPageXOfY:(t,e)=>`${t} of ${e}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:t=>`Create "${t}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:t=>`Enter at least ${t} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:t=>`Enter up to ${t} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:t=>`Filter by ${t}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,heading:"Heading",headingLevel:t=>`Heading ${t}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(t,e)=>`Insert ${t} by ${e} table`,italic:"Italic",jumpBackwardX:t=>`Jump back ${t} pages`,jumpForwardX:t=>`Jump forward ${t} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:t=>t===1?"1 character":`${t} characters`,numCharactersRemaining:t=>t===1?"1 character remaining":`${t} characters remaining`,numOptionsAvailable:t=>t===0?"No options available":t===1?"1 option available":`${t} options available`,numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,numRowsCopied:t=>t===1?"1 row copied":`${t} rows copied`,numRowsSelected:t=>t===1?"1 row selected":`${t} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(t,e,s)=>`${t}, ${e} of ${s}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(t,e)=>`Page ${t} of ${e}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:t=>t===1?"Select a range no longer than 1 day":`Select a range no longer than ${t} days`,rangeTooShort:t=>t===1?"Select a range at least 1 day long":`Select a range at least ${t} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(t,e)=>`${t} rows, ${e} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(t,e)=>`${t} of ${e}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:t=>`Selected: ${t}`,selectedRangeLabel:t=>`Selected range: ${t}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(t,e)=>`Showing ${t} of ${e} rows`,showingXtoYofZ:(t,e,s)=>`${t}–${e} of ${s}`,showPassword:"Show password",slideNum:t=>`Slide ${t}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(t,e)=>`Step ${t} of ${e}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:t=>t===1?"1 suggestion available":`${t} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:t=>`${t} added`,tagAlreadyAdded:t=>`${t} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:t=>`${t} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:t=>t===1?"Add at least 1 tag":`Add at least ${t} tags`,tooManyTags:t=>t===1?"Add no more than 1 tag":`Add no more than ${t} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};Td(Pd);var qf=Pd;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var cr=class extends Hf{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};Td(qf);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Vt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4},Ri=t=>(...e)=>({_$litDirective$:t,values:e});let Pi=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,s,r){this._$Ct=e,this._$AM=s,this._$Ci=r}_$AS(e,s){return this.update(e,s)}update(e,s){return this.render(...s)}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const P=Ri(class extends Pi{constructor(t){if(super(t),t.type!==Vt.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(r=>r!=="")));for(const r in e)e[r]&&!this.nt?.has(r)&&this.st.add(r);return this.render(e)}const s=t.element.classList;for(const r of this.st)r in e||(s.remove(r),this.st.delete(r));for(const r in e){const i=!!e[r];i===this.st.has(r)||this.nt?.has(r)||(i?(s.add(r),this.st.add(r)):(s.remove(r),this.st.delete(r)))}return dt}});/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const H=t=>t??$;/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Md=Symbol.for(""),Wf=t=>{if(t?.r===Md)return t?._$litStatic$},wl=(t,...e)=>({_$litStatic$:e.reduce((s,r,i)=>s+(n=>{if(n._$litStatic$!==void 0)return n._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${n}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(r)+t[i+1],t[0]),r:Md}),yl=new Map,Yf=t=>(e,...s)=>{const r=s.length;let i,n;const o=[],a=[];let l,d=0,h=!1;for(;d<r;){for(l=e[d];d<r&&(n=s[d],(i=Wf(n))!==void 0);)l+=i+e[++d],h=!0;d!==r&&a.push(n),o.push(l),d++}if(d===r&&o.push(e[r]),h){const u=o.join("$$lit$$");(e=yl.get(u))===void 0&&(o.raw=o,yl.set(u,e=o)),s=a}return t(e,...s)},mn=Yf(c);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var F=class extends it{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new Ti(this,"[default]","start","end"),this.localize=new cr(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,bd()]}handleSizeChange(){ar(this.localName,this.size)}constructLightDOMButton(){const t=document.createElement("button");for(const e of this.attributes)e.name!=="style"&&t.setAttribute(e.name,e.value);return t.type=this.type,t.style.position="absolute !important",t.style.width="0 !important",t.style.height="0 !important",t.style.clipPath="inset(50%) !important",t.style.overflow="hidden !important",t.style.whiteSpace="nowrap !important",this.name&&(t.name=this.name),t.value=this.value||"",t}handleClick(t){if(this.disabled||this.loading){t.preventDefault(),t.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let s=!1;const r=()=>{if(s||(s=!0,window.removeEventListener("click",i),t.defaultPrevented))return;const n=this.constructLightDOMButton();this.parentElement?.append(n),n.click(),n.remove()},i=n=>{n===t&&r()};window.addEventListener("click",i),setTimeout(r)}handleInvalid(){this.dispatchEvent(new _d)}handleLabelSlotChange(){const t=this.labelSlot.assignedNodes({flatten:!0});let e=!1,s=!1,r=!1,i=!1;[...t].forEach(n=>{if(n.nodeType===Node.ELEMENT_NODE){const o=n;o.localName==="wa-icon"?(s=!0,e||(e=o.label!==void 0)):i=!0}else n.nodeType===Node.TEXT_NODE&&(n.textContent?.trim()||"").length>0&&(r=!0)}),this.isIconButton=s&&!r&&!i,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!e&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...t){}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}render(){const t=this.isLink(),e=t?wl`a`:wl`button`;return mn`
      <${e}
        part="base button"
        class=${P({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${H(t?void 0:this.disabled)}
        type=${H(t?void 0:this.type)}
        title=${this.title}
        name=${H(t?void 0:this.name)}
        value=${H(t?void 0:this.value)}
        href=${H(t?this.href:void 0)}
        target=${H(t?this.target:void 0)}
        download=${H(t?this.download:void 0)}
        rel=${H(t&&this.rel?this.rel:void 0)}
        role=${H(t?void 0:"button")}
        aria-disabled=${H(t&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?mn`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?mn`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${e}>
    `}};F.shadowRootOptions={...it.shadowRootOptions,delegatesFocus:!0};F.css=[jf,Uf,lr];m([V(".button")],F.prototype,"button",2);m([V("slot:not([name])")],F.prototype,"labelSlot",2);m([D()],F.prototype,"invalid",2);m([D()],F.prototype,"isIconButton",2);m([f()],F.prototype,"title",2);m([f({reflect:!0})],F.prototype,"variant",2);m([f({reflect:!0})],F.prototype,"appearance",2);m([f({reflect:!0})],F.prototype,"size",2);m([nt("size")],F.prototype,"handleSizeChange",1);m([f({attribute:"with-caret",type:Boolean,reflect:!0})],F.prototype,"withCaret",2);m([f({attribute:"with-start",type:Boolean})],F.prototype,"withStart",2);m([f({attribute:"with-end",type:Boolean})],F.prototype,"withEnd",2);m([f({type:Boolean})],F.prototype,"disabled",2);m([f({type:Boolean,reflect:!0})],F.prototype,"loading",2);m([f({type:Boolean,reflect:!0})],F.prototype,"pill",2);m([f()],F.prototype,"type",2);m([f({reflect:!0})],F.prototype,"name",2);m([f({reflect:!0})],F.prototype,"value",2);m([f({reflect:!0})],F.prototype,"href",2);m([f()],F.prototype,"target",2);m([f()],F.prototype,"rel",2);m([f()],F.prototype,"download",2);m([f({attribute:"formaction"})],F.prototype,"formAction",2);m([f({attribute:"formenctype"})],F.prototype,"formEnctype",2);m([f({attribute:"formmethod"})],F.prototype,"formMethod",2);m([f({attribute:"formnovalidate",type:Boolean})],F.prototype,"formNoValidate",2);m([f({attribute:"formtarget"})],F.prototype,"formTarget",2);m([nt("disabled",{waitUntilFirstUpdate:!0})],F.prototype,"handleDisabledChange",1);m([nt("href")],F.prototype,"handleHrefChange",1);m([nt("loading",{waitUntilFirstUpdate:!0})],F.prototype,"handleLoadingChange",1);F=m([T("wa-button")],F);F.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Kf=ft`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var eo=class extends ve{constructor(){super(...arguments),this.localize=new cr(this)}render(){return c`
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
    `}};eo.css=Kf;eo=m([T("wa-spinner")],eo);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Xf=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Gf=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Jf=ft`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var gn="",vn="";function Jr(){return gn||(gn=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),gn}function Od(){return vn||(vn=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),vn}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Zf="",so="";function Qf(){return Zf.replace(/\/$/,"")}function tm(t){so=t}function em(){if(!so){const t=document.querySelector("[data-fa-kit-code]");t&&tm(t.getAttribute("data-fa-kit-code")||"")}return so}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var bl="7.3.0";function zd(t,e,s){let r="solid";return e==="chisel"&&(r="chisel-regular"),e==="etch"&&(r="etch-solid"),e==="graphite"&&(r="graphite-thin"),e==="jelly"&&(r="jelly-regular",s==="duo-regular"&&(r="jelly-duo-regular"),s==="fill-regular"&&(r="jelly-fill-regular")),e==="jelly-duo"&&(r="jelly-duo-regular"),e==="jelly-fill"&&(r="jelly-fill-regular"),e==="notdog"&&(s==="solid"&&(r="notdog-solid"),s==="duo-solid"&&(r="notdog-duo-solid")),e==="notdog-duo"&&(r="notdog-duo-solid"),e==="slab"&&((s==="solid"||s==="regular")&&(r="slab-regular"),s==="press-regular"&&(r="slab-press-regular")),e==="slab-press"&&(r="slab-press-regular"),e==="slab-duo"&&(r="slab-duo-regular"),e==="slab-press-duo"&&(r="slab-press-duo-regular"),e==="thumbprint"&&(r="thumbprint-light"),e==="utility"&&(r="utility-semibold"),e==="utility-duo"&&(r="utility-duo-semibold"),e==="utility-fill"&&(r="utility-fill-semibold"),e==="whiteboard"&&(r="whiteboard-semibold"),e==="mosaic"&&(r="mosaic-solid"),e==="pixel"&&(r="pixel-regular"),e==="vellum"&&(r="vellum-solid"),e==="classic"&&(s==="thin"&&(r="thin"),s==="light"&&(r="light"),s==="regular"&&(r="regular"),s==="solid"&&(r="solid")),e==="duotone"&&(s==="thin"&&(r="duotone-thin"),s==="light"&&(r="duotone-light"),s==="regular"&&(r="duotone-regular"),s==="solid"&&(r="duotone")),e==="sharp"&&(s==="thin"&&(r="sharp-thin"),s==="light"&&(r="sharp-light"),s==="regular"&&(r="sharp-regular"),s==="solid"&&(r="sharp-solid")),e==="sharp-duotone"&&(s==="thin"&&(r="sharp-duotone-thin"),s==="light"&&(r="sharp-duotone-light"),s==="regular"&&(r="sharp-duotone-regular"),s==="solid"&&(r="sharp-duotone-solid")),e==="brands"&&(r="brands"),r}function sm(t,e,s){const r=zd(t,e,s),i=Qf();if(i)return`${i}/${r}/${t}.svg`;const n=em();return n.length>0?`https://ka-p.fontawesome.com/releases/v${bl}/svgs/${r}/${t}.svg?token=${encodeURIComponent(n)}`:`https://ka-f.fontawesome.com/releases/v${bl}/svgs/${r}/${t}.svg`}var rm={name:"default",resolver:(t,e,s)=>sm(t,e||Jr(),s||Od()),mutator:(t,e)=>{if(t.hasAttribute("fill")||t.setAttribute("fill","currentColor"),e&&!t.hasAttribute("data-duotone-initialized")){const s=e.family||Jr(),{variant:r}=e;if(s==="duotone"||s==="sharp-duotone"||s==="notdog-duo"||s==="notdog"&&r==="duo-solid"||s==="jelly-duo"||s==="jelly"&&r==="duo-regular"||s==="utility-duo"||s==="slab-duo"||s==="slab-press-duo"||s==="thumbprint"){const i=[...t.querySelectorAll("path")],n=i.find(a=>!a.hasAttribute("opacity")),o=i.find(a=>a.hasAttribute("opacity"));if(!n||!o)return;if(n.setAttribute("data-duotone-primary",""),o.setAttribute("data-duotone-secondary",""),e.swapOpacity&&n&&o){const a=o.getAttribute("opacity")||"0.4";n.style.setProperty("--path-opacity",a),o.style.setProperty("--path-opacity","1")}t.setAttribute("data-duotone-initialized","")}}}},im=rm;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var nm={};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function om(t){return`data:image/svg+xml,${encodeURIComponent(t)}`}var yr={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},_l=new Map,am={name:"system",resolver:(t,e="classic",s="solid")=>{const r=a=>{const l=a?.[s]?.[t]??(yr[s]??yr.solid)[t]??yr.regular[t]??yr.regular["circle-question"];return l?om(l):""},i=zd(t,Jr(),Od()),n=nm[i];if(!n)return r();let o=_l.get(i);return o||(o=n().then(a=>a.default,()=>{}),_l.set(i,o)),o.then(r)},mutator:t=>{t.hasAttribute("fill")||t.setAttribute("fill","currentColor")}},lm=am;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var cm=[im,lm],Id=new Set;function dm(t){Id.add(t)}function um(t){Id.delete(t)}function wn(t){return cm.find(e=>e.name===t)}/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{I:hm}=Rf,xl=t=>t,pm=(t,e)=>t?._$litType$!==void 0,fm=t=>t.strings===void 0,Cl=()=>document.createComment(""),Is=(t,e,s)=>{const r=t._$AA.parentNode,i=e===void 0?t._$AB:e._$AA;if(s===void 0){const n=r.insertBefore(Cl(),i),o=r.insertBefore(Cl(),i);s=new hm(n,o,t,t.options)}else{const n=s._$AB.nextSibling,o=s._$AM,a=o!==t;if(a){let l;s._$AQ?.(t),s._$AM=t,s._$AP!==void 0&&(l=t._$AU)!==o._$AU&&s._$AP(l)}if(n!==i||a){let l=s._$AA;for(;l!==n;){const d=xl(l).nextSibling;xl(r).insertBefore(l,i),l=d}}}return s},ke=(t,e,s=t)=>(t._$AI(e,s),t),mm={},Fd=(t,e=mm)=>t._$AH=e,gm=t=>t._$AH,yn=t=>{t._$AR(),t._$AA.remove()};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Fs=Symbol(),br=Symbol(),bn,_n=new Map,J=class extends ve{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(t,e)=>{let s;if(e?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=c`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,await this.updateComplete;const r=this.shadowRoot.querySelector("[part='svg']");return typeof e.mutator=="function"&&e.mutator(r,this),this.svg}try{if(s=await fetch(t,{mode:"cors"}),!s.ok)return s.status===410?Fs:br}catch{return br}try{const r=document.createElement("div");r.innerHTML=await s.text();const i=r.firstElementChild;if(i?.tagName?.toLowerCase()!=="svg")return Fs;bn||(bn=new DOMParser);const o=bn.parseFromString(i.outerHTML,"text/html").body.querySelector("svg");return o?(o.part.add("svg"),document.adoptNode(o)):Fs}catch{return Fs}}}connectedCallback(){super.connectedCallback(),dm(this)}firstUpdated(t){super.firstUpdated(t),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),um(this)}async getIconSource(){const t=wn(this.library),e=this.family||Jr();if(this.name&&t){const s=this.canvas==="auto"||this.autoWidth;let r;try{r=await t.resolver(this.name,e,this.variant,s)}catch{r=void 0}return{url:r,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){const{url:t,fromLibrary:e}=await this.getIconSource(),s=e?wn(this.library):void 0;if(!t){this.svg=null;return}let r=_n.get(t);r||(r=this.resolveIcon(t,s),_n.set(t,r));const i=await r;i===br&&_n.delete(t);const n=await this.getIconSource();if(t===n.url){if(pm(i)){this.svg=i;return}switch(i){case br:case Fs:this.svg=null,this.dispatchEvent(new Xf);break;default:this.svg=i.cloneNode(!0),s?.mutator?.(this.svg,this),this.dispatchEvent(new Gf)}}}willUpdate(t){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(t)}updated(t){super.updated(t);const e=wn(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);const s=this.shadowRoot?.querySelector("svg");s&&e?.mutator?.(s,this)}render(){return this.hasUpdated?this.svg:c`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};J.css=Jf;m([D()],J.prototype,"svg",2);m([f({reflect:!0})],J.prototype,"name",2);m([f({reflect:!0})],J.prototype,"family",2);m([f({reflect:!0})],J.prototype,"variant",2);m([f({reflect:!0})],J.prototype,"canvas",2);m([f({attribute:"auto-width",type:Boolean,reflect:!0})],J.prototype,"autoWidth",2);m([f({attribute:"swap-opacity",type:Boolean,reflect:!0})],J.prototype,"swapOpacity",2);m([f()],J.prototype,"src",2);m([f()],J.prototype,"label",2);m([f({reflect:!0})],J.prototype,"library",2);m([f({type:Number,reflect:!0})],J.prototype,"rotate",2);m([f({type:String,reflect:!0})],J.prototype,"flip",2);m([f({type:String,reflect:!0})],J.prototype,"animation",2);m([nt("label")],J.prototype,"handleLabelChange",1);m([nt(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],J.prototype,"setIcon",1);J=m([T("wa-icon")],J);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var vm=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Dd(t,e){const s=t.metaKey||t.ctrlKey||t.shiftKey||t.altKey;t.key==="Enter"&&!s&&setTimeout(()=>{!t.defaultPrevented&&!t.isComposing&&_m(e)})}var wm=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),ym=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),bm=t=>{const e=t?.localName;if(!e||!!!wm.get(e))return!1;if(e!=="input"&&e!=="wa-input")return!0;const r=t.type;return!!ym.get(r)};function _m(t){let e=null;if("form"in t&&(e=t.form),!e&&"getForm"in t&&(e=t.getForm()),!e)return;const s=Array.from(e.elements),r=s.find(i=>i.type==="submit");if(r){if(r.matches(":disabled"))return;["input","button"].includes(r.localName)?e.requestSubmit(r):r.click();return}s.filter(bm).length===1&&e.requestSubmit(null)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var xm=ft`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Mi=ft`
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
 */const Bd=Ri(class extends Pi{constructor(t){if(super(t),t.type!==Vt.PROPERTY&&t.type!==Vt.ATTRIBUTE&&t.type!==Vt.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!fm(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===dt||e===$)return e;const s=t.element,r=t.name;if(t.type===Vt.PROPERTY){if(e===s[r])return dt}else if(t.type===Vt.BOOLEAN_ATTRIBUTE){if(!!e===s.hasAttribute(r))return dt}else if(t.type===Vt.ATTRIBUTE&&s.getAttribute(r)===e+"")return dt;return Fd(t),e}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var O=class extends it{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.hasSlotController=new Ti(this,"hint","label"),this.localize=new cr(this),this.title="",this.type="text",this._value=null,this.defaultValue=this.getAttribute("value")||null,this.size="m",this.appearance="outlined",this.pill=!1,this.label="",this.hint="",this.withClear=!1,this.placeholder="",this.readonly=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.withoutSpinButtons=!1,this.required=!1,this.spellcheck=!0,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,bd()]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(t){this._value!==t&&(this.valueHasChanged=!0,this._value=t)}updateFormValue(t){if(t==null){this.setValue("",null);return}super.updateFormValue(t)}handleSizeChange(){ar(this.localName,this.size)}handleChange(t){this.value=this.input.value,this.relayNativeEvent(t,{bubbles:!0,composed:!0})}handleClearClick(t){t.preventDefault(),this.value!==""&&(this.value="",this.updateComplete.then(()=>{this.dispatchEvent(new vm),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})),this.input.focus()}handleInput(){this.value=this.input.value}handleKeyDown(t){Dd(t,this)}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}updated(t){if(super.updated(t),t.has("value")||t.has("defaultValue")||t.has("type")){const s=["number","date","time","datetime-local"];this.input&&s.includes(this.type)&&this.value&&this.input.value!==this.value&&(this._value=this.input.value),this.customStates.set("blank",!this.value),this.updateValidity()}t.size===1&&t.has("validity")||this.updateValidity()}handleStepChange(){this.input.step=String(this.step),this.updateValidity()}focus(t){this.input.focus(t)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(t,e,s="none"){this.input.setSelectionRange(t,e,s)}setRangeText(t,e,s,r="preserve"){const i=e??this.input.selectionStart,n=s??this.input.selectionEnd;this.input.setRangeText(t,i,n,r),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){"showPicker"in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}formResetCallback(){this.value=null,this.input&&(this.input.value=this.value),super.formResetCallback()}render(){const t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),s=this.label?!0:!!t,r=this.hint?!0:!!e,i=this.withClear&&!this.disabled&&!this.readonly,n=(!this.didSSR||this.hasUpdated)&&i&&(typeof this.value=="number"||this.value&&this.value.length>0);return c`
      <label
        part="form-control-label label"
        class=${P({label:!0,"has-label":s})}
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
          name=${H(this.name)}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          placeholder=${H(this.placeholder)}
          minlength=${H(this.minlength)}
          maxlength=${H(this.maxlength)}
          min=${H(this.min)}
          max=${H(this.max)}
          step=${H(this.step)}
          .value=${Bd(this.value??"")}
          autocapitalize=${H(this.autocapitalize)}
          autocomplete=${H(this.autocomplete)}
          autocorrect=${this.autocorrect?"on":"off"}
          ?autofocus=${this.autofocus}
          spellcheck=${this.spellcheck}
          pattern=${H(this.pattern)}
          enterkeyhint=${H(this.enterkeyhint)}
          inputmode=${H(this.inputmode)}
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
        class=${P({"has-slotted":r})}
        aria-hidden=${r?"false":"true"}
        >${this.hint}</slot
      >
    `}};O.css=[lr,Mi,xm];O.shadowRootOptions={...it.shadowRootOptions,delegatesFocus:!0};m([V("input")],O.prototype,"input",2);m([f()],O.prototype,"title",2);m([f({reflect:!0})],O.prototype,"type",2);m([D()],O.prototype,"value",1);m([f({attribute:"value",reflect:!0})],O.prototype,"defaultValue",2);m([f({reflect:!0})],O.prototype,"size",2);m([nt("size")],O.prototype,"handleSizeChange",1);m([f({reflect:!0})],O.prototype,"appearance",2);m([f({type:Boolean,reflect:!0})],O.prototype,"pill",2);m([f()],O.prototype,"label",2);m([f({attribute:"hint"})],O.prototype,"hint",2);m([f({attribute:"with-clear",type:Boolean})],O.prototype,"withClear",2);m([f()],O.prototype,"placeholder",2);m([f({type:Boolean,reflect:!0})],O.prototype,"readonly",2);m([f({attribute:"password-toggle",type:Boolean})],O.prototype,"passwordToggle",2);m([f({attribute:"password-visible",type:Boolean})],O.prototype,"passwordVisible",2);m([f({attribute:"without-spin-buttons",type:Boolean,reflect:!0})],O.prototype,"withoutSpinButtons",2);m([f({type:Boolean,reflect:!0})],O.prototype,"required",2);m([f()],O.prototype,"pattern",2);m([f({type:Number})],O.prototype,"minlength",2);m([f({type:Number})],O.prototype,"maxlength",2);m([f()],O.prototype,"min",2);m([f()],O.prototype,"max",2);m([f()],O.prototype,"step",2);m([f()],O.prototype,"autocapitalize",2);m([f({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="off"),toAttribute:t=>t?"on":"off"}})],O.prototype,"autocorrect",2);m([f()],O.prototype,"autocomplete",2);m([f({type:Boolean})],O.prototype,"autofocus",2);m([f()],O.prototype,"enterkeyhint",2);m([f({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="false"),toAttribute:t=>t?"true":"false"}})],O.prototype,"spellcheck",2);m([f()],O.prototype,"inputmode",2);m([f({attribute:"with-label",type:Boolean})],O.prototype,"withLabel",2);m([f({attribute:"with-hint",type:Boolean})],O.prototype,"withHint",2);m([nt("step",{waitUntilFirstUpdate:!0})],O.prototype,"handleStepChange",1);O=m([T("wa-input")],O);O.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Cm=ft`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var St=class extends it{constructor(){super(),this.checked=!1,this.forceDisabled=!1,this.appearance="default",this.disabled=!1,this.handleClick=()=>{!this.disabled&&!this.forceDisabled&&(this.checked=!0)},this.addEventListener("click",this.handleClick)}handleSizeChange(){ar(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.setInitialAttributes()}setInitialAttributes(){this.setAttribute("role","radio"),this.tabIndex=0,this.setAttribute("aria-disabled",this.disabled||this.forceDisabled?"true":"false")}updated(t){if(super.updated(t),t.has("checked")&&(this.customStates.set("checked",this.checked),this.setAttribute("aria-checked",this.checked?"true":"false"),!this.disabled&&!this.forceDisabled&&(this.tabIndex=this.checked?0:-1)),t.has("disabled")||t.has("forceDisabled")){const e=this.disabled||this.forceDisabled;this.customStates.set("disabled",e),this.setAttribute("aria-disabled",e?"true":"false"),e?this.tabIndex=-1:this.tabIndex=this.checked?0:-1}}setValue(){}render(){return c`
      <span part="control" class="control">
        ${this.checked?c`
              <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" part="checked-icon" class="checked-icon">
                <circle cx="8" cy="8" r="8" />
              </svg>
            `:""}
      </span>

      <slot part="label" class="label"></slot>
    `}};St.css=[Mi,lr,Cm];m([D()],St.prototype,"checked",2);m([D()],St.prototype,"forceDisabled",2);m([f({reflect:!0})],St.prototype,"value",2);m([f({reflect:!0})],St.prototype,"appearance",2);m([f({reflect:!0})],St.prototype,"size",2);m([nt("size")],St.prototype,"handleSizeChange",1);m([f({type:Boolean})],St.prototype,"disabled",2);St=m([T("wa-radio")],St);St.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var $m=ft`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var km=(t={})=>{let{validationElement:e,validationProperty:s}=t;e||typeof document<"u"&&"createElement"in document&&(e=Object.assign(document.createElement("input"),{required:!0})),s||(s="value");const r={observedAttributes:["required"],message:e?.validationMessage,checkValidity(i){const n={message:"",isValid:!0,invalidKeys:[]};return(i.required??i.hasAttribute("required"))&&!i[s]&&(n.message=typeof r.message=="function"?r.message(i):r.message||"",n.isValid=!1,n.invalidKeys.push("valueMissing")),n}};return r};let Sm="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict",Lm=(t=21)=>{let e="",s=crypto.getRandomValues(new Uint8Array(t|=0));for(;t--;)e+=Sm[s[t]&63];return e};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function gt(t,e,s){const r=i=>Object.is(i,-0)?0:i;return t<e?r(e):t>s?r(s):r(t)}function Nd(t=""){return`${t}${Lm()}`}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Z=class extends it{constructor(){super(),this.hasSlotController=new Ti(this,"hint","label"),this.label="",this.hint="",this.name=null,this.disabled=!1,this.orientation="vertical",this._value=null,this.defaultValue=this.getAttribute("value")||null,this.required=!1,this.withLabel=!1,this.withHint=!1,this.handleRadioClick=t=>{const e=t.target.closest("wa-radio");if(!e||e.disabled||e.forceDisabled||this.disabled)return;const s=this.value;this.value=e.value,e.checked=!0;const r=this.getAllRadios();for(const i of r)e!==i&&(i.checked=!1,i.setAttribute("tabindex","-1"));this.value!==s&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})},this.addEventListener("keydown",this.handleKeyDown),this.addEventListener("click",this.handleRadioClick)}static get validators(){const t=[km({validationElement:Object.assign(document.createElement("input"),{required:!0,type:"radio",name:Nd("__wa-radio")})})];return[...super.validators,...t]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(t){typeof t=="number"&&(t=String(t)),this.valueHasChanged=!0,this._value=t}handleSizeChange(){ar(this.localName,this.size)}get validationTarget(){const t=this.querySelector(":is(wa-radio):not([disabled])");if(t)return t}updated(t){(t.has("disabled")||t.has("size")||t.has("value")||t.has("defaultValue"))&&this.syncRadioElements()}formResetCallback(...t){this._value=null,super.formResetCallback(...t),this.syncRadioElements()}getAllRadios(){return[...this.querySelectorAll("wa-radio")]}handleLabelClick(){this.focus()}async syncRadioElements(){const t=this.getAllRadios();if(t.forEach((e,s)=>{this.size&&e.setAttribute("size",this.size),e.toggleAttribute("data-wa-radio-horizontal",this.orientation!=="vertical"),e.toggleAttribute("data-wa-radio-vertical",this.orientation==="vertical"),e.toggleAttribute("data-wa-radio-first",s===0),e.toggleAttribute("data-wa-radio-inner",s!==0&&s!==t.length-1),e.toggleAttribute("data-wa-radio-last",s===t.length-1),e.forceDisabled=this.disabled}),await Promise.all(t.map(async e=>{await e.updateComplete,e.value===this.value?e.checked=!0:e.checked=!1})),this.disabled)t.forEach(e=>{e.tabIndex=-1});else{const e=t.filter(r=>!r.disabled),s=e.find(r=>r.checked);e.length>0&&(s?e.forEach(r=>{r.tabIndex=r.checked?0:-1}):e.forEach((r,i)=>{r.tabIndex=i===0?0:-1})),t.filter(r=>r.disabled).forEach(r=>{r.tabIndex=-1})}}handleKeyDown(t){if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(t.key)||this.disabled)return;const e=this.getAllRadios().filter(a=>!a.disabled);if(e.length<=0)return;t.preventDefault();const s=this.value,r=e.find(a=>a.checked)??e[0],i=t.key===" "?0:["ArrowUp","ArrowLeft"].includes(t.key)?-1:1;let n=e.indexOf(r)+i;n||(n=0),n<0&&(n=e.length-1),n>e.length-1&&(n=0);const o=e.some(a=>a.tagName.toLowerCase()==="wa-radio-button");this.getAllRadios().forEach(a=>{a.checked=!1,o||a.setAttribute("tabindex","-1")}),this.value=e[n].value,e[n].checked=!0,o?e[n].shadowRoot.querySelector("button").focus():(e[n].setAttribute("tabindex","0"),e[n].focus()),this.value!==s&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),t.preventDefault()}focus(t){if(this.disabled)return;const e=this.getAllRadios(),s=e.find(n=>n.checked&&!n.disabled),r=e.find(n=>!n.disabled),i=s||r;i&&i.focus(t)}render(){const t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),s=this.label?!0:!!t,r=this.hint?!0:!!e;return c`
      <fieldset
        part="form-control"
        class=${P({"form-control":!0,"form-control-radio-group":!0,"form-control-has-label":s})}
        role="radiogroup"
        aria-labelledby="label"
        aria-describedby="hint"
        aria-errormessage="error-message"
        aria-orientation=${this.orientation}
      >
        <label
          part="form-control-label"
          id="label"
          class=${P({label:!0,"has-label":s})}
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
          class=${P({"has-slotted":r})}
          aria-hidden=${r?"false":"true"}
          >${this.hint}</slot
        >
      </fieldset>
    `}};Z.css=[lr,Mi,$m];Z.shadowRootOptions={...it.shadowRootOptions,delegatesFocus:!0};m([V("slot:not([name])")],Z.prototype,"defaultSlot",2);m([f()],Z.prototype,"label",2);m([f({attribute:"hint"})],Z.prototype,"hint",2);m([f({reflect:!0})],Z.prototype,"name",2);m([f({type:Boolean})],Z.prototype,"disabled",2);m([f({reflect:!0})],Z.prototype,"orientation",2);m([D()],Z.prototype,"value",1);m([f({attribute:"value",reflect:!0})],Z.prototype,"defaultValue",2);m([f({reflect:!0})],Z.prototype,"size",2);m([nt("size")],Z.prototype,"handleSizeChange",1);m([f({type:Boolean,reflect:!0})],Z.prototype,"required",2);m([f({type:Boolean,attribute:"with-label"})],Z.prototype,"withLabel",2);m([f({type:Boolean,attribute:"with-hint"})],Z.prototype,"withHint",2);Z=m([T("wa-radio-group")],Z);Z.disableWarning?.("change-in-update");/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Am=ft`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function*Vd(t=document.activeElement){t!=null&&(yield t,"shadowRoot"in t&&t.shadowRoot&&t.shadowRoot.mode!=="closed"&&(yield*Vd(t.shadowRoot.activeElement)))}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Em(t,e){try{t.setPointerCapture(e.pointerId)}catch{}}var xn=typeof window<"u"&&"ontouchstart"in window,_r=class{constructor(t,e){this.isActive=!1,this.isDragging=!1,this.handleDragStart=s=>{const r="touches"in s?s.touches[0].clientX:s.clientX,i="touches"in s?s.touches[0].clientY:s.clientY;this.isDragging||!xn&&s.buttons>1||(this.isDragging=!0,s instanceof PointerEvent&&Em(this.element,s),document.addEventListener("pointerup",this.handleDragStop),document.addEventListener("pointermove",this.handleDragMove),document.addEventListener("pointercancel",this.handleDragStop),document.addEventListener("touchend",this.handleDragStop),document.addEventListener("touchmove",this.handleDragMove),document.addEventListener("touchcancel",this.handleDragStop),this.options.start(r,i))},this.handleDragStop=s=>{const r="changedTouches"in s?s.changedTouches[0].clientX:s.clientX,i="changedTouches"in s?s.changedTouches[0].clientY:s.clientY;this.isDragging=!1,document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.options.stop(r,i)},this.handleDragMove=s=>{const r="touches"in s?s.touches[0].clientX:s.clientX,i="touches"in s?s.touches[0].clientY:s.clientY;window.getSelection()?.removeAllRanges(),this.options.move(r,i)},this.element=t,this.options={start:()=>{},stop:()=>{},move:()=>{},...e},this.start()}start(){this.isActive||(this.element.addEventListener("pointerdown",this.handleDragStart),xn&&this.element.addEventListener("touchstart",this.handleDragStart),this.isActive=!0)}stop(){document.removeEventListener("pointerup",this.handleDragStop),document.removeEventListener("pointermove",this.handleDragMove),document.removeEventListener("pointercancel",this.handleDragStop),document.removeEventListener("touchend",this.handleDragStop),document.removeEventListener("touchmove",this.handleDragMove),document.removeEventListener("touchcancel",this.handleDragStop),this.element.removeEventListener("pointerdown",this.handleDragStart),xn&&this.element.removeEventListener("touchstart",this.handleDragStart),this.isActive=!1,this.isDragging=!1}toggle(t){(t!==void 0?t:!this.isActive)?this.start():this.stop()}};/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const jd="important",Tm=" !"+jd,st=Ri(class extends Pi{constructor(t){if(super(t),t.type!==Vt.ATTRIBUTE||t.name!=="style"||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,s)=>{const r=t[s];return r==null?e:e+`${s=s.includes("-")?s:s.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${r};`},"")}update(t,[e]){const{style:s}=t.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(const r of this.ft)e[r]==null&&(this.ft.delete(r),r.includes("-")?s.removeProperty(r):s[r]=null);for(const r in e){const i=e[r];if(i!=null){this.ft.add(r);const n=typeof i=="string"&&i.endsWith(Tm);r.includes("-")||n?s.setProperty(r,n?i.slice(0,-11):i,n?jd:""):s[r]=i}}return dt}});/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Cn(t,e,s){const r=(t-e)/s;return Math.abs(r-Math.round(r))>1e-9}var Rm=()=>({observedAttributes:["min","max","step"],checkValidity(t){const e={message:"",isValid:!0,invalidKeys:[]},s=(r,i,n,o)=>{if(typeof document>"u")return"";const a=document.createElement("input");return a.type="range",a.min=String(i),a.max=String(n),a.step=String(o),a.value=String(r),a.checkValidity(),a.validationMessage};if(t.isRange){const r=t.minValue,i=t.maxValue;if(r<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=s(r,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(i>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=s(i,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1){const n=Cn(r,t.min,t.step),o=Cn(i,t.min,t.step);if(n||o){e.isValid=!1,e.invalidKeys.push("stepMismatch");const a=n?r:i;return e.message=s(a,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}}}else{const r=t.value;if(r<t.min)return e.isValid=!1,e.invalidKeys.push("rangeUnderflow"),e.message=s(r,t.min,t.max,t.step)||`Value must be greater than or equal to ${t.min}.`,e;if(r>t.max)return e.isValid=!1,e.invalidKeys.push("rangeOverflow"),e.message=s(r,t.min,t.max,t.step)||`Value must be less than or equal to ${t.max}.`,e;if(t.step&&t.step!==1&&Cn(r,t.min,t.step))return e.isValid=!1,e.invalidKeys.push("stepMismatch"),e.message=s(r,t.min,t.max,t.step)||`Value must be a multiple of ${t.step}.`,e}return e}}),I=class extends it{constructor(){super(...arguments),this.draggableThumbMin=null,this.draggableThumbMax=null,this.hasSlotController=new Ti(this,"hint","label"),this.localize=new cr(this),this.activeThumb=null,this.lastTrackPosition=null,this.label="",this.hint="",this.minValue=0,this.maxValue=50,this.defaultValue=this.getAttribute("value")==null?this.minValue:Number(this.getAttribute("value")),this._value=null,this.range=!1,this.disabled=!1,this.readonly=!1,this.orientation="horizontal",this.size="m",this.min=0,this.max=100,this.step=1,this.tooltipDistance=8,this.tooltipPlacement="top",this.withMarkers=!1,this.withTooltip=!1,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,Rm()]}get focusableAnchor(){return this.isRange?this.thumbMin||this.slider:this.slider}get validationTarget(){return this.focusableAnchor}get value(){if(this.valueHasChanged){const e=this._value??this.minValue??0;return gt(e,this.min,this.max)}const t=this._value??this.defaultValue;return gt(t,this.min,this.max)}set value(t){t=Number(t)??this.minValue,this._value!==t&&(this.valueHasChanged=!0,this._value=t)}get isRange(){return this.range}handleSizeChange(){ar(this.localName,this.size)}firstUpdated(t){super.firstUpdated(t),this.isRange?(this.draggableThumbMin=new _r(this.thumbMin,{start:()=>{this.activeThumb="min",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.minValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,s)=>{this.setThumbValueFromCoordinates(e,s,"min")},stop:()=>{this.minValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableThumbMax=new _r(this.thumbMax,{start:()=>{this.activeThumb="max",this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.maxValue,this.customStates.set("dragging",!0),this.showRangeTooltips()},move:(e,s)=>{this.setThumbValueFromCoordinates(e,s,"max")},stop:()=>{this.maxValue!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}}),this.draggableTrack=new _r(this.track,{start:(e,s)=>{if(this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.activeThumb)this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue;else{const r=this.getValueFromCoordinates(e,s),i=Math.abs(r-this.minValue),n=Math.abs(r-this.maxValue);if(i===n)if(r>this.maxValue)this.activeThumb="max";else if(r<this.minValue)this.activeThumb="min";else{const o=this.localize.dir()==="rtl",a=this.orientation==="vertical",l=a?s:e,d=this.lastTrackPosition||l;this.lastTrackPosition=l;const h=l>d!==o&&!a||l<d&&a;this.activeThumb=h?"max":"min"}else this.activeThumb=i<=n?"min":"max";this.valueWhenDraggingStarted=this.activeThumb==="min"?this.minValue:this.maxValue}this.customStates.set("dragging",!0),this.setThumbValueFromCoordinates(e,s,this.activeThumb),this.showRangeTooltips()},move:(e,s)=>{this.activeThumb&&this.setThumbValueFromCoordinates(e,s,this.activeThumb)},stop:()=>{this.activeThumb&&(this.activeThumb==="min"?this.minValue:this.maxValue)!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideRangeTooltips(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0,this.activeThumb=null}})):this.draggableTrack=new _r(this.slider,{start:(e,s)=>{this.trackBoundingClientRect=this.track.getBoundingClientRect(),this.valueWhenDraggingStarted=this.value,this.customStates.set("dragging",!0),this.setValueFromCoordinates(e,s),this.showTooltip()},move:(e,s)=>{this.setValueFromCoordinates(e,s)},stop:()=>{this.value!==this.valueWhenDraggingStarted&&(this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0),this.hideTooltip(),this.customStates.set("dragging",!1),this.valueWhenDraggingStarted=void 0}})}willUpdate(t){this.isRange&&(t.has("minValue")||t.has("maxValue")||t.has("min")||t.has("max"))&&(this.minValue=gt(this.minValue,this.min,this.maxValue),this.maxValue=gt(this.maxValue,this.minValue,this.max)),super.willUpdate(t)}updated(t){if(this.isRange&&(t.has("minValue")||t.has("maxValue"))&&this.updateFormValue(),t.has("disabled")||t.has("readonly")){const e=!(this.disabled||this.readonly);this.isRange&&(this.draggableThumbMin&&this.draggableThumbMin.toggle(e),this.draggableThumbMax&&this.draggableThumbMax.toggle(e)),this.draggableTrack&&this.draggableTrack.toggle(e)}super.updated(t)}formDisabledCallback(t){this.disabled=t}formResetCallback(){this.isRange?(this.minValue=parseFloat(this.getAttribute("min-value")??String(this.min)),this.maxValue=parseFloat(this.getAttribute("max-value")??String(this.max))):(this._value=null,this.defaultValue=this.defaultValue??parseFloat(this.getAttribute("value")??String(this.min))),this.valueHasChanged=!1,this.hasInteracted=!1,super.formResetCallback()}clampAndRoundToStep(t){const e=Number(this.step),s=Number(this.min),r=Number(this.max);t=Math.round((t-s)/e)*e+s,t=gt(t,s,r);const i=n=>(String(n).split(".")[1]||"").replace(/0+$/g,"").length;return parseFloat(t.toFixed(Math.max(i(e),i(s))))}getPercentageFromValue(t){return(t-this.min)/(this.max-this.min)*100}getValueFromCoordinates(t,e){const s=this.localize.dir()==="rtl",r=this.orientation==="vertical",{top:i,right:n,bottom:o,left:a,height:l,width:d}=this.trackBoundingClientRect,h=r?e:t,u=r?{start:i,end:o,size:l}:{start:a,end:n,size:d},p=(r||s?u.end-h:h-u.start)/u.size;return this.clampAndRoundToStep(this.min+(this.max-this.min)*p)}handleBlur(){this.isRange?requestAnimationFrame(()=>{const t=this.shadowRoot?.activeElement;t===this.thumbMin||t===this.thumbMax||this.hideRangeTooltips()}):this.hideTooltip(),this.customStates.set("focused",!1),this.dispatchEvent(new FocusEvent("blur",{bubbles:!0,composed:!0}))}handleFocus(t){const e=t.target;this.isRange?(e===this.thumbMin?this.activeThumb="min":e===this.thumbMax&&(this.activeThumb="max"),this.showRangeTooltips()):this.showTooltip(),this.customStates.set("focused",!0),this.dispatchEvent(new FocusEvent("focus",{bubbles:!0,composed:!0}))}handleKeyDown(t){const e=this.localize.dir()==="rtl",s=t.target;if(this.disabled||this.readonly||this.isRange&&(s===this.thumbMin?this.activeThumb="min":s===this.thumbMax&&(this.activeThumb="max"),!this.activeThumb))return;const r=this.isRange?this.activeThumb==="min"?this.minValue:this.maxValue:this.value;let i=r;switch(t.key){case"ArrowUp":case(e?"ArrowLeft":"ArrowRight"):t.preventDefault(),i=this.clampAndRoundToStep(r+this.step);break;case"ArrowDown":case(e?"ArrowRight":"ArrowLeft"):t.preventDefault(),i=this.clampAndRoundToStep(r-this.step);break;case"Home":t.preventDefault(),i=this.isRange&&this.activeThumb==="min"?this.min:this.isRange?this.minValue:this.min;break;case"End":t.preventDefault(),i=this.isRange&&this.activeThumb==="max"?this.max:this.isRange?this.maxValue:this.max;break;case"PageUp":t.preventDefault();const n=Math.max(r+(this.max-this.min)/10,r+this.step);i=this.clampAndRoundToStep(n);break;case"PageDown":t.preventDefault();const o=Math.min(r-(this.max-this.min)/10,r-this.step);i=this.clampAndRoundToStep(o);break;case"Enter":Dd(t,this);return}i!==r&&(this.isRange?(this.activeThumb==="min"?i>this.maxValue?(this.maxValue=i,this.minValue=i):this.minValue=Math.max(this.min,i):i<this.minValue?(this.minValue=i,this.maxValue=i):this.maxValue=Math.min(this.max,i),this.updateFormValue()):this.value=gt(i,this.min,this.max),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.hasInteracted=!0)}handleLabelPointerDown(t){t.preventDefault(),this.disabled||(this.isRange?this.thumbMin?.focus():this.slider.focus())}setValueFromCoordinates(t,e){const s=this.value;this.value=this.getValueFromCoordinates(t,e),this.value!==s&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}setThumbValueFromCoordinates(t,e,s){const r=this.getValueFromCoordinates(t,e),i=s==="min"?this.minValue:this.maxValue;s==="min"?r>this.maxValue?(this.maxValue=r,this.minValue=r):this.minValue=Math.max(this.min,r):r<this.minValue?(this.minValue=r,this.maxValue=r):this.maxValue=Math.min(this.max,r),i!==(s==="min"?this.minValue:this.maxValue)&&(this.updateFormValue(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))}))}showTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!0)}hideTooltip(){this.withTooltip&&this.tooltip&&(this.tooltip.open=!1)}showRangeTooltips(){if(!this.withTooltip)return;const t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");this.activeThumb==="min"?(t&&(t.open=!0),e&&(e.open=!1)):this.activeThumb==="max"&&(e&&(e.open=!0),t&&(t.open=!1))}hideRangeTooltips(){if(!this.withTooltip)return;const t=this.shadowRoot?.getElementById("tooltip-thumb-min"),e=this.shadowRoot?.getElementById("tooltip-thumb-max");t&&(t.open=!1),e&&(e.open=!1)}updateFormValue(t){if(this.isRange){const e=new FormData;e.append(this.name||"",String(this.minValue)),e.append(this.name||"",String(this.maxValue)),this.setValue(e,e);return}super.updateFormValue(t)}focus(){this.isRange?this.thumbMin?.focus():this.slider.focus()}blur(){if(this.isRange){for(const t of Vd())if(t===this.thumbMin){this.thumbMin.blur();break}else if(t===this.thumbMax){this.thumbMax.blur();break}}else this.slider.blur()}stepDown(){if(this.isRange){const t=this.clampAndRoundToStep(this.minValue-this.step);this.minValue=gt(t,this.min,this.maxValue),this.updateFormValue()}else{const t=this.clampAndRoundToStep(this.value-this.step);this.value=t}}stepUp(){if(this.isRange){const t=this.clampAndRoundToStep(this.maxValue+this.step);this.maxValue=gt(t,this.minValue,this.max),this.updateFormValue()}else{const t=this.clampAndRoundToStep(this.value+this.step);this.value=t}}render(){const t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),s=this.label?!0:!!t,r=this.hint?!0:!!e,i=this.hasSlotController.test("reference"),n=P({xs:this.size==="xs",s:this.size==="s"||this.size==="small",m:this.size==="m"||this.size==="medium",l:this.size==="l"||this.size==="large",xl:this.size==="xl",small:this.size==="small"||this.size==="s",medium:this.size==="medium"||this.size==="m",large:this.size==="large"||this.size==="l",horizontal:this.orientation==="horizontal",vertical:this.orientation==="vertical",disabled:this.disabled}),o=[];if(this.withMarkers)for(let v=this.min;v<=this.max;v+=this.step)o.push(this.getPercentageFromValue(v));const a=c`
      <label
        id="label"
        part="label"
        for=${this.isRange?"thumb-min":"text-box"}
        class=${P({vh:!s,"has-label":s})}
        @pointerdown=${this.handleLabelPointerDown}
      >
        <slot name="label">${this.label}</slot>
      </label>
    `,l=c`
      <div
        id="hint"
        part="hint"
        class=${P({"has-slotted":r})}
      >
        <slot name="hint">${this.hint}</slot>
      </div>
    `,d=this.withMarkers?c`
          <div id="markers" part="markers">
            ${o.map(v=>c`<span part="marker" class="marker" style=${st({"--position":`${v}%`})}></span>`)}
          </div>
        `:"",h=i?c`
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
          `:"";if(this.isRange){const v=gt(this.getPercentageFromValue(this.minValue),0,100),p=gt(this.getPercentageFromValue(this.maxValue),0,100);return c`
        ${a}

        <div id="slider" part="slider" class=${n}>
          <div id="track" part="track">
            <div
              id="indicator"
              part="indicator"
              style=${st({"--start":`${Math.min(v,p)}%`,"--end":`${Math.max(v,p)}%`})}
            ></div>

            ${d}

            <span
              id="thumb-min"
              part="thumb thumb-min"
              style=${st({"--position":`${v}%`})}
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
              style=${st({"--position":`${p}%`})}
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
      `}else{const v=gt(this.getPercentageFromValue(this.value),0,100),p=gt(this.getPercentageFromValue(typeof this.indicatorOffset=="number"?this.indicatorOffset:this.min),0,100);return c`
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
              style=${st({"--start":`${p}%`,"--end":`${v}%`})}
            ></div>

            ${d}
            <span id="thumb" part="thumb" style=${st({"--position":`${v}%`})}></span>
          </div>

          ${h} ${l}
        </div>

        ${u("thumb",this.value)}
      `}}};I.formAssociated=!0;I.observeSlots=!0;I.css=[lr,Mi,Am];m([V("#slider")],I.prototype,"slider",2);m([V("#thumb")],I.prototype,"thumb",2);m([V("#thumb-min")],I.prototype,"thumbMin",2);m([V("#thumb-max")],I.prototype,"thumbMax",2);m([V("#track")],I.prototype,"track",2);m([V("#tooltip")],I.prototype,"tooltip",2);m([f()],I.prototype,"label",2);m([f({attribute:"hint"})],I.prototype,"hint",2);m([f({reflect:!0})],I.prototype,"name",2);m([f({type:Number,attribute:"min-value"})],I.prototype,"minValue",2);m([f({type:Number,attribute:"max-value"})],I.prototype,"maxValue",2);m([f({attribute:"value",reflect:!0,type:Number})],I.prototype,"defaultValue",2);m([D()],I.prototype,"value",1);m([f({type:Boolean,reflect:!0})],I.prototype,"range",2);m([f({type:Boolean})],I.prototype,"disabled",2);m([f({type:Boolean,reflect:!0})],I.prototype,"readonly",2);m([f({reflect:!0})],I.prototype,"orientation",2);m([f({reflect:!0})],I.prototype,"size",2);m([nt("size")],I.prototype,"handleSizeChange",1);m([f({attribute:"indicator-offset",type:Number})],I.prototype,"indicatorOffset",2);m([f({type:Number})],I.prototype,"min",2);m([f({type:Number})],I.prototype,"max",2);m([f({type:Number})],I.prototype,"step",2);m([f({type:Boolean})],I.prototype,"autofocus",2);m([f({attribute:"tooltip-distance",type:Number})],I.prototype,"tooltipDistance",2);m([f({attribute:"tooltip-placement",reflect:!0})],I.prototype,"tooltipPlacement",2);m([f({attribute:"with-markers",type:Boolean})],I.prototype,"withMarkers",2);m([f({attribute:"with-tooltip",type:Boolean})],I.prototype,"withTooltip",2);m([f({attribute:"with-label",type:Boolean})],I.prototype,"withLabel",2);m([f({attribute:"with-hint",type:Boolean})],I.prototype,"withHint",2);m([f({attribute:!1})],I.prototype,"valueFormatter",2);I=m([T("wa-slider")],I);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Pm=ft`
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
`;/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Mm=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Om=class extends Event{constructor(t){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=t}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var zm=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Im=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Fm=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Dm=ft`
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
`;const ce=Math.min,Ht=Math.max,Zr=Math.round,xr=Math.floor,qt=t=>({x:t,y:t}),Bm={left:"right",right:"left",bottom:"top",top:"bottom"};function Ud(t,e,s){return Ht(t,ce(e,s))}function bs(t,e){return typeof t=="function"?t(e):t}function De(t){return t.split("-")[0]}function _s(t){return t.split("-")[1]}function Hd(t){return t==="x"?"y":"x"}function ia(t){return t==="y"?"height":"width"}function Ut(t){const e=t[0];return e==="t"||e==="b"?"y":"x"}function na(t){return Hd(Ut(t))}function Nm(t,e,s){s===void 0&&(s=!1);const r=_s(t),i=na(t),n=ia(i);let o=i==="x"?r===(s?"end":"start")?"right":"left":r==="start"?"bottom":"top";return e.reference[n]>e.floating[n]&&(o=Qr(o)),[o,Qr(o)]}function Vm(t){const e=Qr(t);return[ro(t),e,ro(e)]}function ro(t){return t.includes("start")?t.replace("start","end"):t.replace("end","start")}const $l=["left","right"],kl=["right","left"],jm=["top","bottom"],Um=["bottom","top"];function Hm(t,e,s){switch(t){case"top":case"bottom":return s?e?kl:$l:e?$l:kl;case"left":case"right":return e?jm:Um;default:return[]}}function qm(t,e,s,r){const i=_s(t);let n=Hm(De(t),s==="start",r);return i&&(n=n.map(o=>o+"-"+i),e&&(n=n.concat(n.map(ro)))),n}function Qr(t){const e=De(t);return Bm[e]+t.slice(e.length)}function Wm(t){var e,s,r,i;return{top:(e=t.top)!=null?e:0,right:(s=t.right)!=null?s:0,bottom:(r=t.bottom)!=null?r:0,left:(i=t.left)!=null?i:0}}function qd(t){return typeof t!="number"?Wm(t):{top:t,right:t,bottom:t,left:t}}function ti(t){const{x:e,y:s,width:r,height:i}=t;return{width:r,height:i,top:s,left:e,right:e+r,bottom:s+i,x:e,y:s}}function Sl(t,e,s){let{reference:r,floating:i}=t;const n=Ut(e),o=na(e),a=ia(o),l=De(e),d=n==="y",h=r.x+r.width/2-i.width/2,u=r.y+r.height/2-i.height/2,v=r[a]/2-i[a]/2;let p;switch(l){case"top":p={x:h,y:r.y-i.height};break;case"bottom":p={x:h,y:r.y+r.height};break;case"right":p={x:r.x+r.width,y:u};break;case"left":p={x:r.x-i.width,y:u};break;default:p={x:r.x,y:r.y}}const g=_s(e);return g&&(p[o]+=v*(g==="end"?1:-1)*(s&&d?-1:1)),p}async function Ym(t,e){var s;e===void 0&&(e={});const{x:r,y:i,platform:n,rects:o,elements:a,strategy:l}=t,{boundary:d="clippingAncestors",rootBoundary:h="viewport",elementContext:u="floating",altBoundary:v=!1,padding:p=0}=bs(e,t),g=qd(p),b=a[v?u==="floating"?"reference":"floating":u],_=ti(await n.getClippingRect({element:(s=await(n.isElement==null?void 0:n.isElement(b)))==null||s?b:b.contextElement||await(n.getDocumentElement==null?void 0:n.getDocumentElement(a.floating)),boundary:d,rootBoundary:h,strategy:l})),S=u==="floating"?{x:r,y:i,width:o.floating.width,height:o.floating.height}:o.reference,C=await(n.getOffsetParent==null?void 0:n.getOffsetParent(a.floating)),k=await(n.isElement==null?void 0:n.isElement(C))&&await(n.getScale==null?void 0:n.getScale(C))||{x:1,y:1},L=ti(n.convertOffsetParentRelativeRectToViewportRelativeRect?await n.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:S,offsetParent:C,strategy:l}):S);return{top:(_.top-L.top+g.top)/k.y,bottom:(L.bottom-_.bottom+g.bottom)/k.y,left:(_.left-L.left+g.left)/k.x,right:(L.right-_.right+g.right)/k.x}}const Km=50,Xm=async(t,e,s)=>{const{placement:r="bottom",strategy:i="absolute",middleware:n=[],platform:o}=s,a=o.detectOverflow?o:{...o,detectOverflow:Ym},l=await(o.isRTL==null?void 0:o.isRTL(e));let d=await o.getElementRects({reference:t,floating:e,strategy:i}),{x:h,y:u}=Sl(d,r,l),v=r,p=0;const g={};for(let y=0;y<n.length;y++){const b=n[y];if(!b)continue;const{name:_,fn:S}=b,{x:C,y:k,data:L,reset:R}=await S({x:h,y:u,initialPlacement:r,placement:v,strategy:i,middlewareData:g,rects:d,platform:a,elements:{reference:t,floating:e}});h=C??h,u=k??u,g[_]={...g[_],...L},R&&p<Km&&(p++,typeof R=="object"&&(R.placement&&(v=R.placement),R.rects&&(d=R.rects===!0?await o.getElementRects({reference:t,floating:e,strategy:i}):R.rects),{x:h,y:u}=Sl(d,v,l)),y=-1)}return{x:h,y:u,placement:v,strategy:i,middlewareData:g}},Gm=t=>({name:"arrow",options:t,async fn(e){const{x:s,y:r,placement:i,rects:n,platform:o,elements:a,middlewareData:l}=e,{element:d,padding:h=0}=bs(t,e)||{};if(d==null)return{};const u=qd(h),v={x:s,y:r},p=na(i),g=ia(p),y=await o.getDimensions(d),b=p==="y",_=b?"top":"left",S=b?"bottom":"right",C=b?"clientHeight":"clientWidth",k=n.reference[g]+n.reference[p]-v[p]-n.floating[g],L=v[p]-n.reference[p],R=await(o.getOffsetParent==null?void 0:o.getOffsetParent(d));let A=R?R[C]:0;(!A||!await(o.isElement==null?void 0:o.isElement(R)))&&(A=a.floating[C]||n.floating[g]);const M=k/2-L/2,et=A/2-y[g]/2-1,Y=ce(u[_],et),ct=ce(u[S],et),te=A-y[g]-ct,Tt=A/2-y[g]/2+M,xt=Ud(Y,Tt,te),xe=!l.arrow&&_s(i)!=null&&Tt!==xt&&n.reference[g]/2-(Tt<Y?Y:ct)-y[g]/2<0,Bt=xe?Tt<Y?Tt-Y:Tt-te:0;return{[p]:v[p]+Bt,data:{[p]:xt,centerOffset:Tt-xt-Bt,...xe&&{alignmentOffset:Bt}},reset:xe}}}),Jm=function(t){return t===void 0&&(t={}),{name:"flip",options:t,async fn(e){var s,r;const{placement:i,middlewareData:n,rects:o,initialPlacement:a,platform:l,elements:d}=e,{mainAxis:h=!0,crossAxis:u=!0,fallbackPlacements:v,fallbackStrategy:p="bestFit",fallbackAxisSideDirection:g="none",flipAlignment:y=!0,...b}=bs(t,e);if((s=n.arrow)!=null&&s.alignmentOffset)return{};const _=De(i),S=Ut(a),C=De(a)===a,k=await(l.isRTL==null?void 0:l.isRTL(d.floating)),L=v||(C||!y?[Qr(a)]:Vm(a)),R=g!=="none";!v&&R&&L.push(...qm(a,y,g,k));const A=[a,...L],M=await l.detectOverflow(e,b),et=[];let Y=((r=n.flip)==null?void 0:r.overflows)||[];if(h&&et.push(M[_]),u){const xt=Nm(i,o,k);et.push(M[xt[0]],M[xt[1]])}if(Y=[...Y,{placement:i,overflows:et}],!et.every(xt=>xt<=0)){var ct,te;const xt=(((ct=n.flip)==null?void 0:ct.index)||0)+1,xe=A[xt];if(xe&&(!(u==="alignment"?S!==Ut(xe):!1)||Y.every(Ct=>Ut(Ct.placement)===S?Ct.overflows[0]>0:!0)))return{data:{index:xt,overflows:Y},reset:{placement:xe}};let Bt=(te=Y.filter(Ce=>Ce.overflows[0]<=0).sort((Ce,Ct)=>Ce.overflows[1]-Ct.overflows[1])[0])==null?void 0:te.placement;if(!Bt)switch(p){case"bestFit":{var Tt;const Ce=(Tt=Y.filter(Ct=>{if(R){const ee=Ut(Ct.placement);return ee===S||ee==="y"}return!0}).map(Ct=>[Ct.placement,Ct.overflows.filter(ee=>ee>0).reduce((ee,Xp)=>ee+Xp,0)]).sort((Ct,ee)=>Ct[1]-ee[1])[0])==null?void 0:Tt[0];Ce&&(Bt=Ce);break}case"initialPlacement":Bt=a;break}if(i!==Bt)return{reset:{placement:Bt}}}return{}}}},Zm=new Set(["left","top"]);async function Qm(t,e){const{placement:s,platform:r,elements:i}=t,n=await(r.isRTL==null?void 0:r.isRTL(i.floating)),o=De(s),a=_s(s),l=Ut(s)==="y",d=Zm.has(o)?-1:1,h=n&&l?-1:1,u=bs(e,t);let{mainAxis:v,crossAxis:p,alignmentAxis:g}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return a&&typeof g=="number"&&(p=a==="end"?g*-1:g),l?{x:p*h,y:v*d}:{x:v*d,y:p*h}}const t2=function(t){return t===void 0&&(t=0),{name:"offset",options:t,async fn(e){var s,r;const{x:i,y:n,placement:o,middlewareData:a}=e,l=await Qm(e,t);return o===((s=a.offset)==null?void 0:s.placement)&&(r=a.arrow)!=null&&r.alignmentOffset?{}:{x:i+l.x,y:n+l.y,data:{...l,placement:o}}}}},e2=function(t){return t===void 0&&(t={}),{name:"shift",options:t,async fn(e){const{x:s,y:r,placement:i,platform:n}=e,{mainAxis:o=!0,crossAxis:a=!1,limiter:l={fn:S=>{let{x:C,y:k}=S;return{x:C,y:k}}},...d}=bs(t,e),h={x:s,y:r},u=await n.detectOverflow(e,d),v=Ut(i),p=Hd(v);let g=h[p],y=h[v];const b=(S,C)=>Ud(C+u[S==="y"?"top":"left"],C,C-u[S==="y"?"bottom":"right"]);o&&(g=b(p,g)),a&&(y=b(v,y));const _=l.fn({...e,[p]:g,[v]:y});return{..._,data:{x:_.x-s,y:_.y-r,enabled:{[p]:o,[v]:a}}}}}},s2=function(t){return t===void 0&&(t={}),{name:"size",options:t,async fn(e){const{placement:s,rects:r,platform:i,elements:n}=e,{apply:o=()=>{},...a}=bs(t,e),l=await i.detectOverflow(e,a),d=De(s),h=_s(s),u=Ut(s)==="y",{width:v,height:p}=r.floating;let g,y;d==="top"||d==="bottom"?(g=d,y=h===(await(i.isRTL==null?void 0:i.isRTL(n.floating))?"start":"end")?"left":"right"):(y=d,g=h==="end"?"top":"bottom");const b=p-l.top-l.bottom,_=v-l.left-l.right,S=ce(p-l[g],b),C=ce(v-l[y],_),k=e.middlewareData.shift,L=!k;let R=S,A=C;k!=null&&k.enabled.x&&(A=_),k!=null&&k.enabled.y&&(R=b),L&&!h&&(u?A=v-2*Ht(l.left,l.right):R=p-2*Ht(l.top,l.bottom)),await o({...e,availableWidth:A,availableHeight:R});const M=await i.getDimensions(n.floating);return v!==M.width||p!==M.height?{reset:{rects:!0}}:{}}}};function Oi(){return typeof window<"u"}function xs(t){return Wd(t)?(t.nodeName||"").toLowerCase():"#document"}function ot(t){var e;return(t==null||(e=t.ownerDocument)==null?void 0:e.defaultView)||window}function Zt(t){var e;return(e=(Wd(t)?t.ownerDocument:t.document)||window.document)==null?void 0:e.documentElement}function Wd(t){return Oi()?t instanceof Node||t instanceof ot(t).Node:!1}function Mt(t){return Oi()?t instanceof Element||t instanceof ot(t).Element:!1}function we(t){return Oi()?t instanceof HTMLElement||t instanceof ot(t).HTMLElement:!1}function Ll(t){return!Oi()||typeof ShadowRoot>"u"?!1:t instanceof ShadowRoot||t instanceof ot(t).ShadowRoot}function zi(t){const{overflow:e,overflowX:s,overflowY:r,display:i}=Ot(t);return/auto|scroll|overlay|hidden|clip/.test(e+r+s)&&i!=="inline"&&i!=="contents"}function r2(t){return/^(table|td|th)$/.test(xs(t))}function Ii(t){try{if(t.matches(":popover-open"))return!0}catch{}try{return t.matches(":modal")}catch{return!1}}const i2=/transform|translate|scale|rotate|perspective|filter/,n2=/paint|layout|strict|content/,Se=t=>!!t&&t!=="none";let $n;function Fi(t){const e=Mt(t)?Ot(t):t;return Se(e.transform)||Se(e.translate)||Se(e.scale)||Se(e.rotate)||Se(e.perspective)||!oa()&&(Se(e.backdropFilter)||Se(e.filter))||i2.test(e.willChange||"")||n2.test(e.contain||"")}function o2(t){let e=Be(t);for(;we(e)&&!Ws(e);){if(Fi(e))return e;if(Ii(e))return null;e=Be(e)}return null}function oa(){return $n==null&&($n=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),$n}function Ws(t){return/^(html|body|#document)$/.test(xs(t))}function Ot(t){return ot(t).getComputedStyle(t)}function Di(t){return Mt(t)?{scrollLeft:t.scrollLeft,scrollTop:t.scrollTop}:{scrollLeft:t.scrollX,scrollTop:t.scrollY}}function Be(t){if(xs(t)==="html")return t;const e=t.assignedSlot||t.parentNode||Ll(t)&&t.host||Zt(t);return Ll(e)?e.host:e}function Yd(t){const e=Be(t);return Ws(e)?(t.ownerDocument||t).body:we(e)&&zi(e)?e:Yd(e)}function us(t,e,s){var r;e===void 0&&(e=[]),s===void 0&&(s=!0);const i=Yd(t),n=i===((r=t.ownerDocument)==null?void 0:r.body),o=ot(i);if(n){const a=io(o);return e.concat(o,o.visualViewport||[],zi(i)?i:[],a&&s?us(a):[])}else return e.concat(i,us(i,[],s))}function io(t){return t.parent&&Object.getPrototypeOf(t.parent)?t.frameElement:null}function Kd(t){const e=Ot(t);let s=parseFloat(e.width)||0,r=parseFloat(e.height)||0;const i=we(t),n=i?t.offsetWidth:s,o=i?t.offsetHeight:r,a=Zr(s)!==n||Zr(r)!==o;return a&&(s=n,r=o),{width:s,height:r,$:a}}function aa(t){return Mt(t)?t:t.contextElement}function is(t){const e=aa(t);if(!we(e))return qt(1);const s=e.getBoundingClientRect(),{width:r,height:i,$:n}=Kd(e);let o=(n?Zr(s.width):s.width)/r,a=(n?Zr(s.height):s.height)/i;return(!o||!Number.isFinite(o))&&(o=1),(!a||!Number.isFinite(a))&&(a=1),{x:o,y:a}}const a2=qt(0);function Xd(t){const e=ot(t);return!oa()||!e.visualViewport?a2:{x:e.visualViewport.offsetLeft,y:e.visualViewport.offsetTop}}function l2(t,e,s){return e===void 0&&(e=!1),!!s&&e&&s===ot(t)}function Ne(t,e,s,r){e===void 0&&(e=!1),s===void 0&&(s=!1);const i=t.getBoundingClientRect(),n=aa(t);let o=qt(1);e&&(r?Mt(r)&&(o=is(r)):o=is(t));const a=l2(n,s,r)?Xd(n):qt(0);let l=(i.left+a.x)/o.x,d=(i.top+a.y)/o.y,h=i.width/o.x,u=i.height/o.y;if(n&&r){const v=ot(n),p=Mt(r)?ot(r):r;let g=v,y=io(g);for(;y&&p!==g;){const b=is(y),_=y.getBoundingClientRect(),S=Ot(y),C=_.left+(y.clientLeft+parseFloat(S.paddingLeft))*b.x,k=_.top+(y.clientTop+parseFloat(S.paddingTop))*b.y;l*=b.x,d*=b.y,h*=b.x,u*=b.y,l+=C,d+=k,g=ot(y),y=io(g)}}return ti({width:h,height:u,x:l,y:d})}function Bi(t,e){const s=Di(t).scrollLeft;return e?e.left+s:Ne(Zt(t)).left+s}function Gd(t,e){const s=t.getBoundingClientRect(),r=s.left+e.scrollLeft-Bi(t,s),i=s.top+e.scrollTop;return{x:r,y:i}}function c2(t){let{elements:e,rect:s,offsetParent:r,strategy:i}=t;const n=i==="fixed",o=Zt(r),a=e?Ii(e.floating):!1;if(r===o||a&&n)return s;let l={scrollLeft:0,scrollTop:0},d=qt(1);const h=qt(0),u=we(r);if((u||!n)&&((xs(r)!=="body"||zi(o))&&(l=Di(r)),u)){const p=Ne(r);d=is(r),h.x=p.x+r.clientLeft,h.y=p.y+r.clientTop}const v=o&&!u&&!n?Gd(o,l):qt(0);return{width:s.width*d.x,height:s.height*d.y,x:s.x*d.x-l.scrollLeft*d.x+h.x+v.x,y:s.y*d.y-l.scrollTop*d.y+h.y+v.y}}function d2(t){return t.getClientRects?Array.from(t.getClientRects()):[]}function u2(t){const e=Di(t),s=t.ownerDocument.body,r=Ht(t.scrollWidth,t.clientWidth,s.scrollWidth,s.clientWidth),i=Ht(t.scrollHeight,t.clientHeight,s.scrollHeight,s.clientHeight);let n=-e.scrollLeft+Bi(t);const o=-e.scrollTop;return Ot(s).direction==="rtl"&&(n+=Ht(t.clientWidth,s.clientWidth)-r),{width:r,height:i,x:n,y:o}}const h2=25;function p2(t,e,s){s===void 0&&(s="viewport");const r=s==="layoutViewport",i=ot(t),n=Zt(t),o=i.visualViewport;let a=n.clientWidth,l=n.clientHeight,d=0,h=0;if(o){const v=!oa()||e==="fixed";r?v||(d=-o.offsetLeft,h=-o.offsetTop):(a=o.width,l=o.height,v&&(d=o.offsetLeft,h=o.offsetTop))}if(Bi(n)<=0){const v=n.ownerDocument,p=v.body,g=getComputedStyle(p),y=v.compatMode==="CSS1Compat"&&parseFloat(g.marginLeft)+parseFloat(g.marginRight)||0,b=Math.abs(n.clientWidth-p.clientWidth-y),_=getComputedStyle(n).scrollbarGutter==="stable both-edges"?b/2:b;_<=h2&&(a-=_)}return{width:a,height:l,x:d,y:h}}function f2(t,e){const s=Ne(t,!0,e==="fixed"),r=s.top+t.clientTop,i=s.left+t.clientLeft,n=is(t),o=t.clientWidth*n.x,a=t.clientHeight*n.y,l=i*n.x,d=r*n.y;return{width:o,height:a,x:l,y:d}}function Al(t,e,s){let r;if(e==="viewport"||e==="layoutViewport")r=p2(t,s,e);else if(e==="document")r=u2(Zt(t));else if(Mt(e))r=f2(e,s);else{const i=Xd(t);r={x:e.x-i.x,y:e.y-i.y,width:e.width,height:e.height}}return ti(r)}function m2(t,e){const s=e.get(t);if(s)return s;let r=us(t,[],!1).filter(a=>Mt(a)&&xs(a)!=="body"),i=null;const n=Ot(t).position==="fixed";let o=n?Be(t):t;for(;Mt(o)&&!Ws(o);){const a=Ot(o),l=Fi(o),d=i?i.position:n?"fixed":"";!l&&(d==="fixed"||d==="absolute"&&a.position==="static")?r=r.filter(u=>u!==o):i=a,o=Be(o)}return e.set(t,r),r}function g2(t){let{element:e,boundary:s,rootBoundary:r,strategy:i}=t;const o=[...s==="clippingAncestors"?Ii(e)?[]:m2(e,this._c):[].concat(s),r],a=Al(e,o[0],i);let l=a.top,d=a.right,h=a.bottom,u=a.left;for(let v=1;v<o.length;v++){const p=Al(e,o[v],i);l=Ht(p.top,l),d=ce(p.right,d),h=ce(p.bottom,h),u=Ht(p.left,u)}return{width:d-u,height:h-l,x:u,y:l}}function v2(t){const{width:e,height:s}=Kd(t);return{width:e,height:s}}function w2(t,e,s){const r=we(e),i=Zt(e),n=s==="fixed",o=Ne(t,!0,n,e);let a={scrollLeft:0,scrollTop:0};const l=qt(0);if((r||!n)&&((xs(e)!=="body"||zi(i))&&(a=Di(e)),r)){const v=Ne(e,!0,n,e);l.x=v.x+e.clientLeft,l.y=v.y+e.clientTop}!r&&i&&(l.x=Bi(i));const d=i&&!r&&!n?Gd(i,a):qt(0),h=o.left+a.scrollLeft-l.x-d.x,u=o.top+a.scrollTop-l.y-d.y;return{x:h,y:u,width:o.width,height:o.height}}function kn(t){return Ot(t).position==="static"}function El(t,e){if(!we(t)||Ot(t).position==="fixed")return null;if(e)return e(t);let s=t.offsetParent;return Zt(t)===s&&(s=s.ownerDocument.body),s}function Jd(t,e){const s=ot(t);if(Ii(t))return s;if(!we(t)){let i=Be(t);for(;i&&!Ws(i);){if(Mt(i)&&!kn(i))return i;i=Be(i)}return s}let r=El(t,e);for(;r&&r2(r)&&kn(r);)r=El(r,e);return r&&Ws(r)&&kn(r)&&!Fi(r)?s:r||o2(t)||s}const y2=async function(t){const e=this.getOffsetParent||Jd,s=this.getDimensions,r=await s(t.floating);return{reference:w2(t.reference,await e(t.floating),t.strategy),floating:{x:0,y:0,width:r.width,height:r.height}}};function b2(t){return Ot(t).direction==="rtl"}const Dr={convertOffsetParentRelativeRectToViewportRelativeRect:c2,getDocumentElement:Zt,getClippingRect:g2,getOffsetParent:Jd,getElementRects:y2,getClientRects:d2,getDimensions:v2,getScale:is,isElement:Mt,isRTL:b2};function Zd(t,e){return t.x===e.x&&t.y===e.y&&t.width===e.width&&t.height===e.height}function _2(t,e,s){let r=null,i;const n=Zt(t);function o(){var h;clearTimeout(i),(h=r)==null||h.disconnect(),r=null}function a(h,u){h===void 0&&(h=!1),u===void 0&&(u=1),o();const v=t.getBoundingClientRect(),{left:p,top:g,width:y,height:b}=v;if(h||e(),!y||!b)return;const _=xr(g),S=xr(n.clientWidth-(p+y)),C=xr(n.clientHeight-(g+b)),k=xr(p),R={rootMargin:-_+"px "+-S+"px "+-C+"px "+-k+"px",threshold:Ht(0,ce(1,u))||1};let A=!0;function M(et){const Y=et[0].intersectionRatio;if(!Zd(v,t.getBoundingClientRect()))return a();if(Y!==u){if(!A)return a();Y?a(!1,Y):i=setTimeout(()=>{a(!1,1e-7)},1e3)}A=!1}try{r=new IntersectionObserver(M,{...R,root:n.ownerDocument})}catch{r=new IntersectionObserver(M,R)}r.observe(t)}const l=ot(t),d=()=>a(s);return l.addEventListener("resize",d),a(!0),()=>{l.removeEventListener("resize",d),o()}}function x2(t,e,s,r){r===void 0&&(r={});const{ancestorScroll:i=!0,ancestorResize:n=!0,elementResize:o=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=r,d=aa(t),h=i||n?[...d?us(d):[],...e?us(e):[]]:[];h.forEach(_=>{i&&_.addEventListener("scroll",s),n&&_.addEventListener("resize",s)});const u=d&&a?_2(d,s,n):null;let v=-1,p=null;o&&(p=new ResizeObserver(_=>{let[S]=_;S&&S.target===d&&p&&e&&(p.unobserve(e),cancelAnimationFrame(v),v=requestAnimationFrame(()=>{var C;(C=p)==null||C.observe(e)})),s()}),d&&!l&&p.observe(d),e&&p.observe(e));let g,y=l?Ne(t):null;l&&b();function b(){const _=Ne(t);y&&!Zd(y,_)&&s(),y=_,g=requestAnimationFrame(b)}return s(),()=>{var _;h.forEach(S=>{i&&S.removeEventListener("scroll",s),n&&S.removeEventListener("resize",s)}),u?.(),(_=p)==null||_.disconnect(),p=null,l&&cancelAnimationFrame(g)}}const C2=t2,$2=e2,k2=Jm,Tl=s2,S2=Gm,L2=(t,e,s)=>{const r=new Map,i=s??{},n={...Dr,...i.platform,_c:r};return Xm(t,e,{...i,platform:n})};function A2(t){return E2(t)}function Sn(t){return t.assignedSlot?t.assignedSlot:t.parentNode instanceof ShadowRoot?t.parentNode.host:t.parentNode}function E2(t){for(let e=t;e;e=Sn(e))if(e instanceof Element&&getComputedStyle(e).display==="none")return null;for(let e=Sn(t);e;e=Sn(e)){if(!(e instanceof Element))continue;const s=getComputedStyle(e);if(s.display!=="contents"&&(s.position!=="static"||Fi(s)||e.tagName==="BODY"))return e}return null}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Rl(t){return t!==null&&typeof t=="object"&&"getBoundingClientRect"in t&&("contextElement"in t?t instanceof Element:!0)}var T2=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),N=class extends ve{constructor(){super(...arguments),this.localize=new cr(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){const t=this.anchorEl.getBoundingClientRect(),e=this.popup.getBoundingClientRect(),s=this.placement.includes("top")||this.placement.includes("bottom");let r=0,i=0,n=0,o=0,a=0,l=0,d=0,h=0;s?t.top<e.top?(r=t.left,i=t.bottom,n=t.right,o=t.bottom,a=e.left,l=e.top,d=e.right,h=e.top):(r=e.left,i=e.bottom,n=e.right,o=e.bottom,a=t.left,l=t.top,d=t.right,h=t.top):t.left<e.left?(r=t.right,i=t.top,n=e.left,o=e.top,a=t.right,l=t.bottom,d=e.left,h=e.bottom):(r=e.right,i=e.top,n=t.left,o=t.top,a=e.right,l=e.bottom,d=t.left,h=t.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${r}px`),this.style.setProperty("--hover-bridge-top-left-y",`${i}px`),this.style.setProperty("--hover-bridge-top-right-x",`${n}px`),this.style.setProperty("--hover-bridge-top-right-y",`${o}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${d}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${h}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=T2,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(t){super.updated(t),t.has("active")&&(this.active?this.start():this.stop()),t.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){const t=this.getRootNode();this.anchorEl=t.getElementById(this.anchor)}else this.anchor instanceof Element||Rl(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();const t=x2(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){t();return}this.cleanup=t}async stop(){return new Promise(t=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>t())):t()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;const t=[C2({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?t.push(Tl({apply:({rects:r})=>{const i=this.sync==="width"||this.sync==="both",n=this.sync==="height"||this.sync==="both";this.popup.style.width=i?`${r.reference.width}px`:"",this.popup.style.height=n?`${r.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let e;this.SUPPORTS_POPOVER&&!Rl(this.anchor)&&this.boundary==="scroll"&&(e=us(this.anchorEl).filter(r=>r instanceof Element)),this.flip&&t.push(k2({boundary:this.flipBoundary||e,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&t.push($2({boundary:this.shiftBoundary||e,padding:this.shiftPadding})),this.autoSize?t.push(Tl({boundary:this.autoSizeBoundary||e,padding:this.autoSizePadding,apply:({availableWidth:r,availableHeight:i})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${i}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${r}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&t.push(S2({element:this.arrowEl,padding:this.arrowPadding}));const s=this.SUPPORTS_POPOVER?r=>Dr.getOffsetParent(r,A2):Dr.getOffsetParent;L2(this.anchorEl,this.popup,{placement:this.placement,middleware:t,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...Dr,getOffsetParent:s}}).then(({x:r,y:i,middlewareData:n,placement:o})=>{const a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[o.split("-")[0]];if(this.setAttribute("data-current-placement",o),Object.assign(this.popup.style,{left:`${r}px`,top:`${i}px`}),this.arrow){const d=n.arrow.x,h=n.arrow.y;let u="",v="",p="",g="";if(this.arrowPlacement==="start"){const y=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=typeof h=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",v=a?y:"",g=a?"":y}else if(this.arrowPlacement==="end"){const y=typeof d=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";v=a?"":y,g=a?y:"",p=typeof h=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(g=typeof d=="number"?"calc(50% - var(--arrow-size-diagonal))":"",u=typeof h=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(g=typeof d=="number"?`${d}px`:"",u=typeof h=="number"?`${h}px`:"");Object.assign(this.arrowEl.style,{top:u,right:v,bottom:p,left:g,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new Fm)}render(){return c`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${P({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${P({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?c`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};N.css=Dm;m([V(".popup")],N.prototype,"popup",2);m([V(".arrow")],N.prototype,"arrowEl",2);m([f({attribute:!1,type:Boolean})],N.prototype,"SUPPORTS_POPOVER",2);m([f()],N.prototype,"anchor",2);m([f({type:Boolean,reflect:!0})],N.prototype,"active",2);m([f({reflect:!0})],N.prototype,"placement",2);m([f()],N.prototype,"boundary",2);m([f({type:Number})],N.prototype,"distance",2);m([f({type:Number})],N.prototype,"skidding",2);m([f({type:Boolean})],N.prototype,"arrow",2);m([f({attribute:"arrow-placement"})],N.prototype,"arrowPlacement",2);m([f({attribute:"arrow-padding",type:Number})],N.prototype,"arrowPadding",2);m([f({type:Boolean})],N.prototype,"flip",2);m([f({attribute:"flip-fallback-placements",converter:{fromAttribute:t=>t.split(" ").map(e=>e.trim()).filter(e=>e!==""),toAttribute:t=>t.join(" ")}})],N.prototype,"flipFallbackPlacements",2);m([f({attribute:"flip-fallback-strategy"})],N.prototype,"flipFallbackStrategy",2);m([f({type:Object})],N.prototype,"flipBoundary",2);m([f({attribute:"flip-padding",type:Number})],N.prototype,"flipPadding",2);m([f({type:Boolean})],N.prototype,"shift",2);m([f({type:Object})],N.prototype,"shiftBoundary",2);m([f({attribute:"shift-padding",type:Number})],N.prototype,"shiftPadding",2);m([f({attribute:"auto-size"})],N.prototype,"autoSize",2);m([f()],N.prototype,"sync",2);m([f({type:Object})],N.prototype,"autoSizeBoundary",2);m([f({attribute:"auto-size-padding",type:Number})],N.prototype,"autoSizePadding",2);m([f({attribute:"hover-bridge",type:Boolean})],N.prototype,"hoverBridge",2);N=m([T("wa-popup")],N);/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */var Re=[];function R2(t){no(t),Re.push(t)}function no(t){for(let e=Re.length-1;e>=0;e--)if(Re[e]===t){Re.splice(e,1);break}}function P2(t){return Re.length>0&&Re[Re.length-1]===t}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Pl(t,e){return new Promise(s=>{function r(i){i.target===t&&(t.removeEventListener(e,r),s())}t.addEventListener(e,r)})}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */async function Ml(t,e){t.getAnimations(),t.classList.add(e),await new Promise(r=>requestAnimationFrame(()=>r()));const s=[];for(const r of t.getAnimations())r instanceof CSSAnimation&&r.effect?.getComputedTiming().endTime!==1/0&&s.push(r.finished);await Promise.allSettled(s),t.classList.remove(e)}/*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license */function Ol(t,e){for(;e;){if(e===t)return!0;e instanceof Element&&e.assignedSlot?e=e.assignedSlot:e.parentNode?e=e.parentNode:e instanceof ShadowRoot?e=e.host:e=null}return!1}var q=class extends ve{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=t=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||t.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=t=>{t.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=t=>{this.hasTrigger("manual")||t.key==="Escape"&&this.open&&P2(this)&&(t.preventDefault(),t.stopPropagation(),this.hide())},this.handleDocumentClick=t=>{this.hasTrigger("manual")||this.anchor&&t.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=t=>{const e=t.relatedTarget,s=!!(e&&this.anchor&&Ol(this.anchor,e)),r=!!(e&&Ol(this,e));s||r||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=Nd("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),no(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(t){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(t)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(t){return this.trigger.split(" ").includes(t)}addToAriaLabelledBy(t,e){const r=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);r.includes(e)||(r.push(e),t.setAttribute("aria-labelledby",r.join(" ")))}removeFromAriaLabelledBy(t,e){const i=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(n=>n!==e);i.length>0?t.setAttribute("aria-labelledby",i.join(" ")):t.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}const t=new Mm;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),R2(this)),this.body.hidden=!1,this.popup.active=!0,await Ml(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new Im)}else{const t=new Om;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),no(this),await Ml(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new zm)}}handleForChange(){const t=this.getRootNode?.();if(!t)return;const e=this.for?t.getElementById?.(this.for):null,s=this.anchor;if(e===s)return;this.dismissedByPress=!1;const{signal:r}=this.eventController;e&&(this.addToAriaLabelledBy(e,this.id),e.addEventListener("blur",this.handleBlur,{capture:!0,signal:r}),e.addEventListener("focus",this.handleFocus,{capture:!0,signal:r}),e.addEventListener("click",this.handleClick,{signal:r}),e.addEventListener("pointerdown",this.handlePointerDown,{signal:r}),e.addEventListener("mouseover",this.handleMouseOver,{signal:r}),e.addEventListener("mouseout",this.handleMouseOut,{signal:r})),s&&(this.removeFromAriaLabelledBy(s,this.id),s.removeEventListener("blur",this.handleBlur,{capture:!0}),s.removeEventListener("focus",this.handleFocus,{capture:!0}),s.removeEventListener("click",this.handleClick),s.removeEventListener("pointerdown",this.handlePointerDown),s.removeEventListener("mouseover",this.handleMouseOver),s.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=e}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,Pl(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,Pl(this,"wa-after-hide")}render(){return c`
      <wa-popup
        part="base tooltip"
        exportparts="
          popup:base__popup,
          arrow:base__arrow,
          popup:tooltip__popup,
          arrow:tooltip__arrow
        "
        class=${P({tooltip:!0,"tooltip-open":this.open})}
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
    `}};q.css=Pm;q.dependencies={"wa-popup":N};m([V("slot:not([name])")],q.prototype,"defaultSlot",2);m([V(".body")],q.prototype,"body",2);m([V("wa-popup")],q.prototype,"popup",2);m([f()],q.prototype,"placement",2);m([f({type:Boolean,reflect:!0})],q.prototype,"disabled",2);m([f({type:Number})],q.prototype,"distance",2);m([f({type:Boolean,reflect:!0})],q.prototype,"open",2);m([f({type:Number})],q.prototype,"skidding",2);m([f({attribute:"show-delay",type:Number})],q.prototype,"showDelay",2);m([f({attribute:"hide-delay",type:Number})],q.prototype,"hideDelay",2);m([f()],q.prototype,"trigger",2);m([f({attribute:"without-arrow",type:Boolean,reflect:!0})],q.prototype,"withoutArrow",2);m([f()],q.prototype,"for",2);m([D()],q.prototype,"anchor",2);m([nt("open",{waitUntilFirstUpdate:!0})],q.prototype,"handleOpenChange",1);m([nt("for")],q.prototype,"handleForChange",1);m([nt(["distance","placement","skidding"])],q.prototype,"handleOptionsChange",1);m([nt("disabled")],q.prototype,"handleDisabledChange",1);q=m([T("wa-tooltip")],q);const M2='input, textarea, wa-input, wa-textarea, [contenteditable="true"]';function O2(){return navigator.standalone===!0&&navigator.maxTouchPoints>0?Math.max(innerHeight,outerHeight):innerHeight}function z2(){const t=document.documentElement,e=()=>{if(visualViewport&&visualViewport.scale!==1)return;t.style.setProperty("--ms-app-height",`${O2()}px`),(scrollX!==0||scrollY!==0)&&!document.activeElement?.closest(M2)&&scrollTo(0,0)};e(),addEventListener("resize",e),addEventListener("scroll",e),addEventListener("focusout",()=>setTimeout(e))}const Qd="/auth/dropbox/",I2="/auth/dropbox",hs="/library",kt={radio:"/radio",youtube:"/youtube",playlists:"/playlists",player:"/player",settings:"/settings"},F2=["countries","genres","languages"],tu=["country","genre","language"];function la(){const[t]=location.hash.slice(1).split("?");return t.startsWith("/")?t:"/"}function eu(){const t=location.hash.slice(1),e=t.indexOf("?");return new URLSearchParams(e===-1?"":t.slice(e+1))}function Pe(t){return`#${t}`}function D2(t){return t.startsWith("#")?t.slice(1):t}function su(t){const e=t.replace(/\/+$/,"");switch(e){case I2:return{page:"auth-callback"};case kt.player:return{page:"player"};case kt.settings:return{page:"settings"};case kt.playlists:return{page:"playlists"};case kt.youtube:return{page:"youtube"}}const s=W2(e.split("/").slice(1));if(!s)return;const[r,...i]=s;switch(r){case"playlists":return i.length===1?{page:"playlists",playlistId:i[0]}:void 0;case"radio":{const n=N2(i);return n&&{page:"radio",radio:n}}case"library":return B2(i);default:return}}function B2([t,...e]){switch(t){case void 0:return{page:"library"};case"dropbox":return{page:"library",source:"dropbox",folder:e};default:return}}function N2([t,...e]){if(t===void 0)return{view:"home"};if(t!=="find")return;if(e.length===0)return{view:"find"};if(e.length===1)return F2.includes(e[0])?{view:"list",list:e[0]}:void 0;const s=V2(e);return s&&{view:"stations",filter:s}}function V2(t){if(t.length%2!==0)return;const e={};for(let s=0;s<t.length;s+=2){const r=tu.find(n=>n===t[s]),i=t[s+1];if(!r||e[r]!==void 0||!i||r==="country"&&!/^[A-Z]{2}$/.test(i))return;e[r]=i}return e}function de(t){return`${hs}/dropbox${t.map(e=>`/${encodeURIComponent(e)}`).join("")}`}function ie(t){const e=kt.radio;switch(t.view){case"home":return e;case"find":return`${e}/find`;case"list":return`${e}/find/${t.list}`;case"stations":{const{filter:s}=t,r=tu.flatMap(i=>{const n=s[i];return n?[`/${i}/${encodeURIComponent(n)}`]:[]});return`${e}/find${r.join("")}`}}}function zl(){return kt.youtube}function j2(){return kt.settings}function Me(t){return t===void 0?kt.playlists:`${kt.playlists}/${encodeURIComponent(t)}`}function U2(t,e){if(!(t.page!=="library"||e.page!=="library"||t.source!=="dropbox"||e.source!=="dropbox")&&e.folder.length!==t.folder.length)return e.folder.length>t.folder.length?"dive":"back"}function H2(t,e){return t.page==="player"!=(e.page==="player")}function Vs(t,e=hs){return t==="library"?e:kt[t]}function q2(t,e){const s=t.replace(/\/+$/,"")||"/";return(s==="/"||s===hs)&&e.fresh&&e.picksUp?kt.player:void 0}function W2(t){try{return t.filter(Boolean).map(decodeURIComponent)}catch(e){if(e instanceof URIError)return;throw e}}function j(t,e={}){const s=dr(),r={};e.dive&&(r.dive=!0),e.reveal!==void 0&&(r.reveal=e.reveal),s&&e.replace&&(r.overlay=!0),e.replace||s?history.replaceState(r,"",Pe(t)):history.pushState(r,"",Pe(t)),window.dispatchEvent(new PopStateEvent("popstate"))}function Y2(t){if(!dr()){j(t,{replace:!0});return}window.addEventListener("popstate",()=>j(t,{replace:!0}),{once:!0}),history.back()}function K2(){if(dr())return;const t={overlay:!0};history.pushState(t,"",location.href)}function dr(){return history.state?.overlay===!0}function X2(){const t=history.state;if(typeof t?.reveal!="string")return;const{reveal:e,...s}=t;return history.replaceState(s,"",location.href),e}function ru(){return history.state?.dive===!0}function ca(t){ru()?history.back():j(t,{replace:!0})}function Q(t){return`Minified Redux error #${t}; visit https://redux.js.org/Errors?code=${t} for the full message or use the non-minified dev environment for full errors. `}var G2=typeof Symbol=="function"&&Symbol.observable||"@@observable",Il=G2,Ln=()=>Math.random().toString(36).substring(7).split("").join("."),J2={INIT:`@@redux/INIT${Ln()}`,REPLACE:`@@redux/REPLACE${Ln()}`,PROBE_UNKNOWN_ACTION:()=>`@@redux/PROBE_UNKNOWN_ACTION${Ln()}`},ei=J2;function da(t){if(typeof t!="object"||t===null)return!1;let e=t;for(;Object.getPrototypeOf(e)!==null;)e=Object.getPrototypeOf(e);return Object.getPrototypeOf(t)===e||Object.getPrototypeOf(t)===null}function iu(t,e,s){if(typeof t!="function")throw new Error(Q(2));if(typeof e=="function"&&typeof s=="function"||typeof s=="function"&&typeof arguments[3]=="function")throw new Error(Q(0));if(typeof e=="function"&&typeof s>"u"&&(s=e,e=void 0),typeof s<"u"){if(typeof s!="function")throw new Error(Q(1));return s(iu)(t,e)}let r=t,i=e,n=new Map,o=n,a=0,l=!1;function d(){o===n&&(o=new Map,n.forEach((b,_)=>{o.set(_,b)}))}function h(){if(l)throw new Error(Q(3));return i}function u(b){if(typeof b!="function")throw new Error(Q(4));if(l)throw new Error(Q(5));let _=!0;d();const S=a++;return o.set(S,b),function(){if(_){if(l)throw new Error(Q(6));_=!1,d(),o.delete(S),n=null}}}function v(b){if(!da(b))throw new Error(Q(7));if(typeof b.type>"u")throw new Error(Q(8));if(typeof b.type!="string")throw new Error(Q(17));if(l)throw new Error(Q(9));try{l=!0,i=r(i,b)}finally{l=!1}return(n=o).forEach(S=>{S()}),b}function p(b){if(typeof b!="function")throw new Error(Q(10));r=b,v({type:ei.REPLACE})}function g(){const b=u;return{subscribe(_){if(typeof _!="object"||_===null)throw new Error(Q(11));function S(){const k=_;k.next&&k.next(h())}return S(),{unsubscribe:b(S)}},[Il](){return this}}}return v({type:ei.INIT}),{dispatch:v,subscribe:u,getState:h,replaceReducer:p,[Il]:g}}function Z2(t){Object.keys(t).forEach(e=>{const s=t[e];if(typeof s(void 0,{type:ei.INIT})>"u")throw new Error(Q(12));if(typeof s(void 0,{type:ei.PROBE_UNKNOWN_ACTION()})>"u")throw new Error(Q(13))})}function Q2(t){const e=Object.keys(t),s={};for(let n=0;n<e.length;n++){const o=e[n];typeof t[o]=="function"&&(s[o]=t[o])}const r=Object.keys(s);let i;try{Z2(s)}catch(n){i=n}return function(o={},a){if(i)throw i;let l=!1;const d={};for(let h=0;h<r.length;h++){const u=r[h],v=s[u],p=o[u],g=v(p,a);if(typeof g>"u")throw a&&a.type,new Error(Q(14));d[u]=g,l=l||g!==p}return l=l||r.length!==Object.keys(o).length,l?d:o}}function si(...t){return t.length===0?e=>e:t.length===1?t[0]:t.reduce((e,s)=>(...r)=>e(s(...r)))}function t0(...t){return e=>(s,r)=>{const i=e(s,r);let n=()=>{throw new Error(Q(15))};const o={getState:i.getState,dispatch:(l,...d)=>n(l,...d)},a=t.map(l=>l(o));return n=si(...a)(i.dispatch),{...i,dispatch:n}}}function ua(t){return da(t)&&"type"in t&&typeof t.type=="string"}var nu=Symbol.for("immer-nothing"),Fl=Symbol.for("immer-draftable"),rt=Symbol.for("immer-state");function $t(t,...e){throw new Error(`[Immer] minified error nr: ${t}. Full error at: https://bit.ly/3cXEKWf`)}var ut=Object,ps=ut.getPrototypeOf,ri="constructor",Ni="prototype",oo="configurable",ii="enumerable",Br="writable",Ys="value",bt=t=>!!t&&!!t[rt];function Lt(t){return t?ou(t)||ji(t)||!!t[Fl]||!!t[ri]?.[Fl]||Ui(t)||Hi(t):!1}var e0=ut[Ni][ri].toString(),Dl=new WeakMap;function ou(t){if(!t||!ha(t))return!1;const e=ps(t);if(e===null||e===ut[Ni])return!0;const s=ut.hasOwnProperty.call(e,ri)&&e[ri];if(s===Object)return!0;if(!ts(s))return!1;let r=Dl.get(s);return r===void 0&&(r=Function.toString.call(s),Dl.set(s,r)),r===e0}function Vi(t,e,s=!0){ur(t)===0?(s?Reflect.ownKeys(t):ut.keys(t)).forEach(i=>{e(i,t[i],t)}):t.forEach((r,i)=>e(i,r,t))}function ur(t){const e=t[rt];return e?e.type_:ji(t)?1:Ui(t)?2:Hi(t)?3:0}var Bl=(t,e,s=ur(t))=>s===2?t.has(e):ut[Ni].hasOwnProperty.call(t,e),ao=(t,e,s=ur(t))=>s===2?t.get(e):t[e],ni=(t,e,s,r=ur(t))=>{r===2?t.set(e,s):r===3?t.add(s):t[e]=s};function s0(t,e){return t===e?t!==0||1/t===1/e:t!==t&&e!==e}var ji=Array.isArray,Ui=t=>t instanceof Map,Hi=t=>t instanceof Set,ha=t=>typeof t=="object",ts=t=>typeof t=="function",An=t=>typeof t=="boolean";function r0(t){const e=+t;return Number.isInteger(e)&&String(e)===t}var jt=t=>t.copy_||t.base_,pa=t=>t.modified_?t.copy_:t.base_;function lo(t,e){if(Ui(t))return new Map(t);if(Hi(t))return new Set(t);if(ji(t))return Array[Ni].slice.call(t);const s=ou(t);if(e===!0||e==="class_only"&&!s){const r=ut.getOwnPropertyDescriptors(t);delete r[rt];let i=Reflect.ownKeys(r);for(let n=0;n<i.length;n++){const o=i[n],a=r[o];a[Br]===!1&&(a[Br]=!0,a[oo]=!0),(a.get||a.set)&&(r[o]={[oo]:!0,[Br]:!0,[ii]:a[ii],[Ys]:t[o]})}return ut.create(ps(t),r)}else{const r=ps(t);if(r!==null&&s)return{...t};const i=ut.create(r);return ut.assign(i,t)}}function fa(t,e=!1){return qi(t)||bt(t)||!Lt(t)||(ur(t)>1&&ut.defineProperties(t,{set:Cr,add:Cr,clear:Cr,delete:Cr}),ut.freeze(t),e&&Vi(t,(s,r)=>{fa(r,!0)},!1)),t}function i0(){$t(2)}var Cr={[Ys]:i0};function qi(t){return t===null||!ha(t)?!0:ut.isFrozen(t)}var oi="MapSet",co="Patches",Nl="ArrayMethods",au={};function Ve(t){const e=au[t];return e||$t(0,t),e}var Vl=t=>!!au[t],Ks,lu=()=>Ks,n0=(t,e)=>({drafts_:[],parent_:t,immer_:e,canAutoFreeze_:!0,unfinalizedDrafts_:0,handledSet_:new Set,processedForPatches_:new Set,mapSetPlugin_:Vl(oi)?Ve(oi):void 0,arrayMethodsPlugin_:Vl(Nl)?Ve(Nl):void 0});function jl(t,e){e&&(t.patchPlugin_=Ve(co),t.patches_=[],t.inversePatches_=[],t.patchListener_=e)}function uo(t){ho(t),t.drafts_.forEach(o0),t.drafts_=null}function ho(t){t===Ks&&(Ks=t.parent_)}var Ul=t=>Ks=n0(Ks,t);function o0(t){const e=t[rt];e.type_===0||e.type_===1?e.revoke_():e.revoked_=!0}function Hl(t,e){e.unfinalizedDrafts_=e.drafts_.length;const s=e.drafts_[0];if(t!==void 0&&t!==s){s[rt].modified_&&(uo(e),$t(4)),Lt(t)&&(t=ql(e,t));const{patchPlugin_:i}=e;i&&i.generateReplacementPatches_(s[rt].base_,t,e)}else t=ql(e,s);return a0(e,t,!0),uo(e),e.patches_&&e.patchListener_(e.patches_,e.inversePatches_),t!==nu?t:void 0}function ql(t,e){if(qi(e))return e;const s=e[rt];if(!s)return ai(e,t.handledSet_,t);if(!Wi(s,t))return e;if(!s.modified_)return s.base_;if(!s.finalized_){const{callbacks_:r}=s;if(r)for(;r.length>0;)r.pop()(t);uu(s,t)}return s.copy_}function a0(t,e,s=!1){!t.parent_&&t.immer_.autoFreeze_&&t.canAutoFreeze_&&fa(e,s)}function cu(t){t.finalized_=!0,t.scope_.unfinalizedDrafts_--}var Wi=(t,e)=>t.scope_===e,l0=[];function du(t,e,s,r){const i=jt(t),n=t.type_;if(r!==void 0&&ao(i,r,n)===e){ni(i,r,s,n);return}if(!t.draftLocations_){const a=t.draftLocations_=new Map;Vi(i,(l,d)=>{if(bt(d)){const h=a.get(d)||[];h.push(l),a.set(d,h)}})}const o=t.draftLocations_.get(e)??l0;for(const a of o)ni(i,a,s,n)}function c0(t,e,s){t.callbacks_.push(function(i){const n=e;if(!n||!Wi(n,i))return;i.mapSetPlugin_?.fixSetContents(n);const o=pa(n);du(t,n.draft_??n,o,s),uu(n,i)})}function uu(t,e){if(t.modified_&&!t.finalized_&&(t.type_===3||t.type_===1&&t.allIndicesReassigned_||(t.assigned_?.size??0)>0)){const{patchPlugin_:r}=e;if(r){const i=r.getPath(t);i&&r.generatePatches_(t,i,e)}cu(t)}}function d0(t,e,s){const{scope_:r}=t;if(bt(s)){const i=s[rt];Wi(i,r)&&i.callbacks_.push(function(){Nr(t);const o=pa(i);du(t,s,o,e)})}else Lt(s)&&t.callbacks_.push(function(){const n=jt(t);t.type_===3?n.has(s)&&ai(s,r.handledSet_,r):ao(n,e,t.type_)===s&&r.drafts_.length>1&&(t.assigned_.get(e)??!1)===!0&&t.copy_&&ai(ao(t.copy_,e,t.type_),r.handledSet_,r)})}function ai(t,e,s){return!s.immer_.autoFreeze_&&s.unfinalizedDrafts_<1||bt(t)||e.has(t)||!Lt(t)||qi(t)||(e.add(t),Vi(t,(r,i)=>{if(bt(i)){const n=i[rt];if(Wi(n,s)){const o=pa(n);ni(t,r,o,t.type_),cu(n)}}else Lt(i)&&ai(i,e,s)})),t}function u0(t,e){const s=ji(t),r={type_:s?1:0,scope_:e?e.scope_:lu(),modified_:!1,finalized_:!1,assigned_:void 0,parent_:e,base_:t,draft_:null,copy_:null,revoke_:null,isManual_:!1,callbacks_:void 0};let i=r,n=li;s&&(i=[r],n=Xs);const{revoke:o,proxy:a}=Proxy.revocable(i,n);return r.draft_=a,r.revoke_=o,[a,r]}var li={get(t,e){if(e===rt)return t;let s=t.scope_.arrayMethodsPlugin_;const r=t.type_===1&&typeof e=="string";if(r&&s?.isArrayOperationMethod(e))return s.createMethodInterceptor(t,e);const i=jt(t);if(!Bl(i,e,t.type_))return h0(t,i,e);const n=i[e];if(t.finalized_||!Lt(n)||r&&t.operationMethod&&s?.isMutatingArrayMethod(t.operationMethod)&&r0(e))return n;if(n===En(t.base_,e)){Nr(t);const o=t.type_===1?+e:e,a=fo(t.scope_,n,t,o);return t.copy_[o]=a}return n},has(t,e){return e in jt(t)},ownKeys(t){return Reflect.ownKeys(jt(t))},set(t,e,s){const r=hu(jt(t),e);if(r?.set)return r.set.call(t.draft_,s),!0;if(!t.modified_){const i=En(jt(t),e),n=i?.[rt];if(n&&n.base_===s)return t.copy_[e]=s,t.assigned_.set(e,!1),!0;if(s0(s,i)&&(s!==void 0||Bl(t.base_,e,t.type_)))return!0;Nr(t),po(t)}return t.copy_[e]===s&&(s!==void 0||e in t.copy_)||Number.isNaN(s)&&Number.isNaN(t.copy_[e])||(t.copy_[e]=s,t.assigned_.set(e,!0),d0(t,e,s)),!0},deleteProperty(t,e){return Nr(t),En(t.base_,e)!==void 0||e in t.base_?(t.assigned_.set(e,!1),po(t)):t.assigned_.delete(e),t.copy_&&delete t.copy_[e],!0},getOwnPropertyDescriptor(t,e){const s=jt(t),r=Reflect.getOwnPropertyDescriptor(s,e);return r&&{[Br]:!0,[oo]:t.type_!==1||e!=="length",[ii]:r[ii],[Ys]:s[e]}},defineProperty(){$t(11)},getPrototypeOf(t){return ps(t.base_)},setPrototypeOf(){$t(12)}},Xs={};for(let t in li){let e=li[t];Xs[t]=function(){const s=arguments;return s[0]=s[0][0],e.apply(this,s)}}Xs.deleteProperty=function(t,e){return Xs.set.call(this,t,e,void 0)};Xs.set=function(t,e,s){return li.set.call(this,t[0],e,s,t[0])};function En(t,e){const s=t[rt];return(s?jt(s):t)[e]}function h0(t,e,s){const r=hu(e,s);return r?Ys in r?r[Ys]:r.get?.call(t.draft_):void 0}function hu(t,e){if(!(e in t))return;let s=ps(t);for(;s;){const r=Object.getOwnPropertyDescriptor(s,e);if(r)return r;s=ps(s)}}function po(t){t.modified_||(t.modified_=!0,t.parent_&&po(t.parent_))}function Nr(t){t.copy_||(t.assigned_=new Map,t.copy_=lo(t.base_,t.scope_.immer_.useStrictShallowCopy_))}var p0=class{constructor(t){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.useStrictIteration_=!1,this.produce=(e,s,r)=>{if(ts(e)&&!ts(s)){const n=s;s=e;const o=this;return function(l=n,...d){return o.produce(l,h=>s.call(this,h,...d))}}ts(s)||$t(6),r!==void 0&&!ts(r)&&$t(7);let i;if(Lt(e)){const n=Ul(this),o=fo(n,e,void 0);let a=!0;try{i=s(o),a=!1}finally{a?uo(n):ho(n)}return jl(n,r),Hl(i,n)}else if(!e||!ha(e)){if(i=s(e),i===void 0&&(i=e),i===nu&&(i=void 0),this.autoFreeze_&&fa(i,!0),r){const n=[],o=[];Ve(co).generateReplacementPatches_(e,i,{patches_:n,inversePatches_:o}),r(n,o)}return i}else $t(1,e)},this.produceWithPatches=(e,s)=>{if(ts(e))return(o,...a)=>this.produceWithPatches(o,l=>e(l,...a));let r,i;return[this.produce(e,s,(o,a)=>{r=o,i=a}),r,i]},An(t?.autoFreeze)&&this.setAutoFreeze(t.autoFreeze),An(t?.useStrictShallowCopy)&&this.setUseStrictShallowCopy(t.useStrictShallowCopy),An(t?.useStrictIteration)&&this.setUseStrictIteration(t.useStrictIteration)}createDraft(t){Lt(t)||$t(8),bt(t)&&(t=ma(t));const e=Ul(this),s=fo(e,t,void 0);return s[rt].isManual_=!0,ho(e),s}finishDraft(t,e){const s=t&&t[rt];(!s||!s.isManual_)&&$t(9);const{scope_:r}=s;return jl(r,e),Hl(void 0,r)}setAutoFreeze(t){this.autoFreeze_=t}setUseStrictShallowCopy(t){this.useStrictShallowCopy_=t}setUseStrictIteration(t){this.useStrictIteration_=t}shouldUseStrictIteration(){return this.useStrictIteration_}applyPatches(t,e){let s;for(s=e.length-1;s>=0;s--){const i=e[s];if(i.path.length===0&&i.op==="replace"){t=i.value;break}}s>-1&&(e=e.slice(s+1));const r=Ve(co).applyPatches_;return bt(t)?r(t,e):this.produce(t,i=>r(i,e))}};function fo(t,e,s,r){const[i,n]=Ui(e)?Ve(oi).proxyMap_(e,s):Hi(e)?Ve(oi).proxySet_(e,s):u0(e,s);return(s?.scope_??lu()).drafts_.push(i),n.callbacks_=s?.callbacks_??[],n.key_=r,s&&r!==void 0?c0(s,n,r):n.callbacks_.push(function(l){l.mapSetPlugin_?.fixSetContents(n);const{patchPlugin_:d}=l;n.modified_&&d&&d.generatePatches_(n,[],l)}),i}function ma(t){return bt(t)||$t(10,t),pu(t)}function pu(t){if(!Lt(t)||qi(t))return t;const e=t[rt];let s,r=!0;if(e){if(!e.modified_)return e.base_;e.finalized_=!0,s=lo(t,e.scope_.immer_.useStrictShallowCopy_),r=e.scope_.immer_.shouldUseStrictIteration()}else s=lo(t,!0);return Vi(s,(i,n)=>{ni(s,i,pu(n))},r),e&&(e.finalized_=!1),s}var f0=new p0,ga=f0.produce;function m0(t,e=`expected a function, instead received ${typeof t}`){if(typeof t!="function")throw new TypeError(e)}function g0(t,e=`expected an object, instead received ${typeof t}`){if(typeof t!="object")throw new TypeError(e)}function v0(t,e="expected all items to be functions, instead received the following types: "){if(!t.every(s=>typeof s=="function")){const s=t.map(r=>typeof r=="function"?`function ${r.name||"unnamed"}()`:typeof r).join(", ");throw new TypeError(`${e}[${s}]`)}}var Wl=t=>Array.isArray(t)?t:[t];function w0(t){const e=Array.isArray(t[0])?t[0]:t;return v0(e,"createSelector expects all input-selectors to be functions, but received the following types: "),e}function y0(t,e){const s=[],{length:r}=t;for(let i=0;i<r;i++)s.push(t[i].apply(null,e));return s}var b0=class{constructor(t){this.value=t}deref(){return this.value}},_0=typeof WeakRef<"u"?WeakRef:b0,x0=0,Yl=1;function $r(){return{s:x0,v:void 0,o:null,p:null}}function va(t,e={}){let s=$r();const{resultEqualityCheck:r}=e;let i,n=0;function o(){let a=s;const{length:l}=arguments;for(let u=0,v=l;u<v;u++){const p=arguments[u];if(typeof p=="function"||typeof p=="object"&&p!==null){let g=a.o;g===null&&(a.o=g=new WeakMap);const y=g.get(p);y===void 0?(a=$r(),g.set(p,a)):a=y}else{let g=a.p;g===null&&(a.p=g=new Map);const y=g.get(p);y===void 0?(a=$r(),g.set(p,a)):a=y}}const d=a;let h;if(a.s===Yl)h=a.v;else if(h=t.apply(null,arguments),n++,r){const u=i?.deref?.()??i;u!=null&&r(u,h)&&(h=u,n!==0&&n--),i=typeof h=="object"&&h!==null||typeof h=="function"?new _0(h):h}return d.s=Yl,d.v=h,h}return o.clearCache=()=>{s=$r(),o.resetResultsCount()},o.resultsCount=()=>n,o.resetResultsCount=()=>{n=0},o}function fu(t,...e){const s=typeof t=="function"?{memoize:t,memoizeOptions:e}:t,r=(...i)=>{let n=0,o=0,a,l={},d=i.pop();typeof d=="object"&&(l=d,d=i.pop()),m0(d,`createSelector expects an output function after the inputs, but received: [${typeof d}]`);const h={...s,...l},{memoize:u,memoizeOptions:v=[],argsMemoize:p=va,argsMemoizeOptions:g=[]}=h,y=Wl(v),b=Wl(g),_=w0(i),S=u(function(){return n++,d.apply(null,arguments)},...y),C=p(function(){o++;const L=y0(_,arguments);return a=S.apply(null,L),a},...b);return Object.assign(C,{resultFunc:d,memoizedResultFunc:S,dependencies:_,dependencyRecomputations:()=>o,resetDependencyRecomputations:()=>{o=0},lastResult:()=>a,recomputations:()=>n,resetRecomputations:()=>{n=0},memoize:u,argsMemoize:p})};return Object.assign(r,{withTypes:()=>r}),r}var W=fu(va),C0=Object.assign((t,e=W)=>{g0(t,`createStructuredSelector expects first argument to be an object where each property is a selector, instead received a ${typeof t}`);const s=Object.keys(t),r=s.map(n=>t[n]);return e(r,(...n)=>n.reduce((o,a,l)=>(o[s[l]]=a,o),{}))},{withTypes:()=>C0});function mu(t){return({dispatch:s,getState:r})=>i=>n=>typeof n=="function"?n(s,r,t):i(n)}var $0=mu(),k0=mu,S0=(...t)=>{const e=fu(...t),s=Object.assign((...r)=>{const i=e(...r),n=(o,...a)=>i(bt(o)?ma(o):o,...a);return Object.assign(n,i),n},{withTypes:()=>s});return s},L0=S0(va),A0=typeof window<"u"&&window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__?window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__:function(){if(arguments.length!==0)return typeof arguments[0]=="object"?si:si.apply(null,arguments)},E0=t=>t&&typeof t.match=="function";function Rt(t,e){function s(...r){if(e){let i=e(...r);if(!i)throw new Error(ht(0));return{type:t,payload:i.payload,..."meta"in i&&{meta:i.meta},..."error"in i&&{error:i.error}}}return{type:t,payload:r[0]}}return s.toString=()=>`${t}`,s.type=t,s.match=r=>ua(r)&&r.type===t,s}function T0(t){return ua(t)&&Object.keys(t).every(R0)}function R0(t){return["type","payload","error","meta"].indexOf(t)>-1}var gu=class Bs extends Array{constructor(...e){super(...e),Object.setPrototypeOf(this,Bs.prototype)}static get[Symbol.species](){return Bs}concat(...e){return super.concat.apply(this,e)}prepend(...e){return e.length===1&&Array.isArray(e[0])?new Bs(...e[0].concat(this)):new Bs(...e.concat(this))}};function Kl(t){return Lt(t)?ga(t,()=>{}):t}function kr(t,e,s){return t.has(e)?t.get(e):t.set(e,s(e)).get(e)}function P0(t){return typeof t=="boolean"}var M0=()=>function(e){const{thunk:s=!0,immutableCheck:r=!0,serializableCheck:i=!0,actionCreatorCheck:n=!0}=e??{};let o=new gu;return s&&(P0(s)?o.push($0):o.push(k0(s.extraArgument))),o},O0="RTK_autoBatch",Xl=t=>e=>{setTimeout(e,t)},z0=(t={type:"raf"})=>e=>(...s)=>{const r=e(...s);let i=!0,n=!1,o=!1;const a=new Set,l=t.type==="tick"?queueMicrotask:t.type==="raf"?typeof window<"u"&&window.requestAnimationFrame?window.requestAnimationFrame:Xl(10):t.type==="callback"?t.queueNotification:Xl(t.timeout),d=()=>{o=!1,n&&(n=!1,a.forEach(h=>h()))};return Object.assign({},r,{subscribe(h){const u=()=>i&&h(),v=r.subscribe(u);return a.add(h),()=>{v(),a.delete(h)}},dispatch(h){try{return i=!h?.meta?.[O0],n=!i,n&&(o||(o=!0,l(d))),r.dispatch(h)}finally{i=!0}}})},I0=t=>function(s){const{autoBatch:r=!0}=s??{};let i=new gu(t);return r&&i.push(z0(typeof r=="object"?r:void 0)),i};function F0(t){const e=M0(),{reducer:s=void 0,middleware:r,devTools:i=!0,preloadedState:n=void 0,enhancers:o=void 0}=t||{};let a;if(typeof s=="function")a=s;else if(da(s))a=Q2(s);else throw new Error(ht(1));let l;typeof r=="function"?l=r(e):l=e();let d=si;i&&(d=A0({trace:!1,...typeof i=="object"&&i}));const h=t0(...l),u=I0(h);let v=typeof o=="function"?o(u):u();const p=d(...v);return iu(a,n,p)}function vu(t){const e={},s=[];let r;const i={addCase(n,o){const a=typeof n=="string"?n:n.type;if(!a)throw new Error(ht(28));if(a in e)throw new Error(ht(29));return e[a]=o,i},addAsyncThunk(n,o){return o.pending&&(e[n.pending.type]=o.pending),o.rejected&&(e[n.rejected.type]=o.rejected),o.fulfilled&&(e[n.fulfilled.type]=o.fulfilled),o.settled&&s.push({matcher:n.settled,reducer:o.settled}),i},addMatcher(n,o){return s.push({matcher:n,reducer:o}),i},addDefaultCase(n){return r=n,i}};return t(i),[e,s,r]}function D0(t){return typeof t=="function"}function B0(t,e){let[s,r,i]=vu(e),n;if(D0(t))n=()=>Kl(t());else{const a=Kl(t);n=()=>a}function o(a=n(),l){let d=[s[l.type],...r.filter(({matcher:h})=>h(l)).map(({reducer:h})=>h)];return d.filter(h=>!!h).length===0&&(d=[i]),d.reduce((h,u)=>{if(u)if(bt(h)){const p=u(h,l);return p===void 0?h:p}else{if(Lt(h))return ga(h,v=>u(v,l));{const v=u(h,l);if(v===void 0){if(h===null)return h;throw Error("A case reducer on a non-draftable value must not return undefined")}return v}}return h},a)}return o.getInitialState=n,o}var N0=(t,e)=>E0(t)?t.match(e):t(e);function vt(...t){return e=>t.some(s=>N0(s,e))}var V0="ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW",Yi=(t=21)=>{let e="",s=t;for(;s--;)e+=V0[Math.random()*64|0];return e},j0=["name","message","stack","code"],Tn=class{constructor(t,e){this.payload=t,this.meta=e}_type},Gl=class{constructor(t,e){this.payload=t,this.meta=e}_type},U0=t=>{if(typeof t=="object"&&t!==null){const e={};for(const s of j0)typeof t[s]=="string"&&(e[s]=t[s]);return e}return{message:String(t)}},Jl="External signal was aborted",U=(()=>{function t(e,s,r){const i=Rt(e+"/fulfilled",(l,d,h,u)=>({payload:l,meta:{...u||{},arg:h,requestId:d,requestStatus:"fulfilled"}})),n=Rt(e+"/pending",(l,d,h)=>({payload:void 0,meta:{...h||{},arg:d,requestId:l,requestStatus:"pending"}})),o=Rt(e+"/rejected",(l,d,h,u,v)=>({payload:u,error:(r&&r.serializeError||U0)(l||"Rejected"),meta:{...v||{},arg:h,requestId:d,rejectedWithValue:!!u,requestStatus:"rejected",aborted:l?.name==="AbortError",condition:l?.name==="ConditionError"}}));function a(l,{signal:d}={}){return(h,u,v)=>{const p=r?.idGenerator?r.idGenerator(l):Yi(),g=new AbortController;let y,b;function _(C){b=C,g.abort()}d&&(d.aborted?_(Jl):d.addEventListener("abort",()=>_(Jl),{once:!0}));const S=(async function(){let C;try{let L=r?.condition?.(l,{getState:u,extra:v});if(q0(L)&&(L=await L),L===!1||g.signal.aborted)throw{name:"ConditionError",message:"Aborted due to condition callback returning false."};const R=new Promise((A,M)=>{y=()=>{M({name:"AbortError",message:b||"Aborted"})},g.signal.addEventListener("abort",y,{once:!0})});h(n(p,l,r?.getPendingMeta?.({requestId:p,arg:l},{getState:u,extra:v}))),C=await Promise.race([R,Promise.resolve(s(l,{dispatch:h,getState:u,extra:v,requestId:p,signal:g.signal,abort:_,rejectWithValue:(A,M)=>new Tn(A,M),fulfillWithValue:(A,M)=>new Gl(A,M)})).then(A=>{if(A instanceof Tn)throw A;return A instanceof Gl?i(A.payload,p,l,A.meta):i(A,p,l)})])}catch(L){C=L instanceof Tn?o(null,p,l,L.payload,L.meta):o(L,p,l)}finally{y&&g.signal.removeEventListener("abort",y)}return r&&!r.dispatchConditionRejection&&o.match(C)&&C.meta.condition||h(C),C})();return Object.assign(S,{abort:_,requestId:p,arg:l,unwrap(){return S.then(H0)}})}}return Object.assign(a,{pending:n,rejected:o,fulfilled:i,settled:vt(o,i),typePrefix:e})}return t.withTypes=()=>t,t})();function H0(t){if(t.meta&&t.meta.rejectedWithValue)throw t.payload;if(t.error)throw t.error;return t.payload}function q0(t){return t!==null&&typeof t=="object"&&typeof t.then=="function"}var W0=Symbol.for("rtk-slice-createasyncthunk");function Y0(t,e){return`${t}/${e}`}function K0({creators:t}={}){const e=t?.asyncThunk?.[W0];return function(r){const{name:i,reducerPath:n=i}=r;if(!i)throw new Error(ht(11));const o=(typeof r.reducers=="function"?r.reducers(G0()):r.reducers)||{},a=Object.keys(o),l={sliceCaseReducersByName:{},sliceCaseReducersByType:{},actionCreators:{},sliceMatchers:[]},d={addCase(C,k){const L=typeof C=="string"?C:C.type;if(!L)throw new Error(ht(12));if(L in l.sliceCaseReducersByType)throw new Error(ht(13));return l.sliceCaseReducersByType[L]=k,d},addMatcher(C,k){return l.sliceMatchers.push({matcher:C,reducer:k}),d},exposeAction(C,k){return l.actionCreators[C]=k,d},exposeCaseReducer(C,k){return l.sliceCaseReducersByName[C]=k,d}};a.forEach(C=>{const k=o[C],L={reducerName:C,type:Y0(i,C),createNotation:typeof r.reducers=="function"};Z0(k)?tg(L,k,d,e):J0(L,k,d)});function h(){const[C={},k=[],L=void 0]=typeof r.extraReducers=="function"?vu(r.extraReducers):[r.extraReducers],R={...C,...l.sliceCaseReducersByType};return B0(r.initialState,A=>{for(let M in R)A.addCase(M,R[M]);for(let M of l.sliceMatchers)A.addMatcher(M.matcher,M.reducer);for(let M of k)A.addMatcher(M.matcher,M.reducer);L&&A.addDefaultCase(L)})}const u=C=>C,v=new Map,p=new WeakMap;let g;function y(C,k){return g||(g=h()),g(C,k)}function b(){return g||(g=h()),g.getInitialState()}function _(C,k=!1){function L(A){let M=A[C];return typeof M>"u"&&k&&(M=kr(p,L,b)),M}function R(A=u){const M=kr(v,k,()=>new WeakMap);return kr(M,A,()=>{const et={};for(const[Y,ct]of Object.entries(r.selectors??{}))et[Y]=X0(ct,A,()=>kr(p,A,b),k);return et})}return{reducerPath:C,getSelectors:R,get selectors(){return R(L)},selectSlice:L}}const S={name:i,reducer:y,actions:l.actionCreators,caseReducers:l.sliceCaseReducersByName,getInitialState:b,..._(n),injectInto(C,{reducerPath:k,...L}={}){const R=k??n;return C.inject({reducerPath:R,reducer:y},L),{...S,..._(R,!0)}}};return S}}function X0(t,e,s,r){function i(n,...o){let a=e(n);return typeof a>"u"&&r&&(a=s()),t(a,...o)}return i.unwrapped=t,i}var mt=K0();function G0(){function t(e,s){return{_reducerDefinitionType:"asyncThunk",payloadCreator:e,...s}}return t.withTypes=()=>t,{reducer(e){return Object.assign({[e.name](...s){return e(...s)}}[e.name],{_reducerDefinitionType:"reducer"})},preparedReducer(e,s){return{_reducerDefinitionType:"reducerWithPrepare",prepare:e,reducer:s}},asyncThunk:t}}function J0({type:t,reducerName:e,createNotation:s},r,i){let n,o;if("reducer"in r){if(s&&!Q0(r))throw new Error(ht(17));n=r.reducer,o=r.prepare}else n=r;i.addCase(t,n).exposeCaseReducer(e,n).exposeAction(e,o?Rt(t,o):Rt(t))}function Z0(t){return t._reducerDefinitionType==="asyncThunk"}function Q0(t){return t._reducerDefinitionType==="reducerWithPrepare"}function tg({type:t,reducerName:e},s,r,i){if(!i)throw new Error(ht(18));const{payloadCreator:n,fulfilled:o,pending:a,rejected:l,settled:d,options:h}=s,u=i(t,n,h);r.exposeAction(e,u),o&&r.addCase(u.fulfilled,o),a&&r.addCase(u.pending,a),l&&r.addCase(u.rejected,l),d&&r.addMatcher(u.settled,d),r.exposeCaseReducer(e,{fulfilled:o||Sr,pending:a||Sr,rejected:l||Sr,settled:d||Sr})}function Sr(){}function eg(){return{ids:[],entities:{}}}function sg(t){function e(s={},r){const i=Object.assign(eg(),s);return r?t.setAll(i,r):i}return{getInitialState:e}}function rg(){function t(e,s={}){const{createSelector:r=L0}=s,i=u=>u.ids,n=u=>u.entities,o=r(i,n,(u,v)=>u.map(p=>v[p])),a=(u,v)=>v,l=(u,v)=>u[v],d=r(i,u=>u.length);if(!e)return{selectIds:i,selectEntities:n,selectAll:o,selectTotal:d,selectById:r(n,a,l)};const h=r(e,n);return{selectIds:r(e,i),selectEntities:h,selectAll:r(e,o),selectTotal:r(e,d),selectById:r(h,a,l)}}return{getSelectors:t}}var ig=bt;function ng(t){const e=K((s,r)=>t(r));return function(r){return e(r,void 0)}}function K(t){return function(s,r){function i(o){return T0(o)}const n=o=>{i(r)?t(r.payload,o):t(r,o)};return ig(s)?(n(s),s):ga(s,n)}}function ss(t,e){return e(t)}function ne(t){return Array.isArray(t)||(t=Object.values(t)),t}function Vr(t){return bt(t)?ma(t):t}function wu(t,e,s){t=ne(t);const r=Vr(s.ids),i=new Set(r),n=[],o=new Set([]),a=[];for(const l of t){const d=ss(l,e);i.has(d)||o.has(d)?a.push({id:d,changes:l}):(o.add(d),n.push(l))}return[n,a,r]}function yu(t){function e(g,y){const b=ss(g,t);b in y.entities||(y.ids.push(b),y.entities[b]=g)}function s(g,y){g=ne(g);for(const b of g)e(b,y)}function r(g,y){const b=ss(g,t);b in y.entities||y.ids.push(b),y.entities[b]=g}function i(g,y){g=ne(g);for(const b of g)r(b,y)}function n(g,y){g=ne(g),y.ids=[],y.entities={},s(g,y)}function o(g,y){return a([g],y)}function a(g,y){let b=!1;g.forEach(_=>{_ in y.entities&&(delete y.entities[_],b=!0)}),b&&(y.ids=y.ids.filter(_=>_ in y.entities))}function l(g){Object.assign(g,{ids:[],entities:{}})}function d(g,y,b){const _=b.entities[y.id];if(_===void 0)return!1;const S=Object.assign({},_,y.changes),C=ss(S,t),k=C!==y.id;return k&&(g[y.id]=C,delete b.entities[y.id]),b.entities[C]=S,k}function h(g,y){return u([g],y)}function u(g,y){const b={},_={};g.forEach(C=>{C.id in y.entities&&(_[C.id]={id:C.id,changes:{..._[C.id]?.changes,...C.changes}})}),g=Object.values(_),g.length>0&&g.filter(k=>d(b,k,y)).length>0&&(y.ids=Object.values(y.entities).map(k=>ss(k,t)))}function v(g,y){return p([g],y)}function p(g,y){const[b,_]=wu(g,t,y);s(b,y),u(_,y)}return{removeAll:ng(l),addOne:K(e),addMany:K(s),setOne:K(r),setMany:K(i),setAll:K(n),updateOne:K(h),updateMany:K(u),upsertOne:K(v),upsertMany:K(p),removeOne:K(o),removeMany:K(a)}}function og(t,e,s){let r=0,i=t.length;for(;r<i;){let n=r+i>>>1;const o=t[n];s(e,o)>=0?r=n+1:i=n}return r}function ag(t,e,s){const r=og(t,e,s);return t.splice(r,0,e),t}function lg(t,e){const{removeOne:s,removeMany:r,removeAll:i}=yu(t);function n(b,_){return o([b],_)}function o(b,_,S){b=ne(b);const C=new Set(S??Vr(_.ids)),k=new Set,L=b.filter(R=>{const A=ss(R,t),M=!k.has(A);return M&&k.add(A),!C.has(A)&&M});L.length!==0&&y(_,L)}function a(b,_){return l([b],_)}function l(b,_){let S={};if(b=ne(b),b.length!==0){for(const C of b){const k=t(C);S[k]=C,delete _.entities[k]}b=ne(S),y(_,b)}}function d(b,_){b=ne(b),_.entities={},_.ids=[],o(b,_,[])}function h(b,_){return u([b],_)}function u(b,_){let S=!1,C=!1;for(let k of b){const L=_.entities[k.id];if(!L)continue;S=!0,Object.assign(L,k.changes);const R=t(L);if(k.id!==R){C=!0,delete _.entities[k.id];const A=_.ids.indexOf(k.id);_.ids[A]=R,_.entities[R]=L}}S&&y(_,[],S,C)}function v(b,_){return p([b],_)}function p(b,_){const[S,C,k]=wu(b,t,_);S.length&&o(S,_,k),C.length&&u(C,_)}function g(b,_){if(b.length!==_.length)return!1;for(let S=0;S<b.length;S++)if(b[S]!==_[S])return!1;return!0}const y=(b,_,S,C)=>{const k=Vr(b.entities),L=Vr(b.ids),R=b.entities;let A=L;C&&(A=new Set(L));let M=[];for(const ct of A){const te=k[ct];te&&M.push(te)}const et=M.length===0;for(const ct of _)R[t(ct)]=ct,et||ag(M,ct,e);et?M=_.slice().sort(e):S&&M.sort(e);const Y=M.map(t);g(L,Y)||(b.ids=Y)};return{removeOne:s,removeMany:r,removeAll:i,addOne:K(n),updateOne:K(h),upsertOne:K(v),setOne:K(a),setMany:K(l),setAll:K(d),addMany:K(o),updateMany:K(u),upsertMany:K(p)}}function cg(t={}){const{selectId:e,sortComparer:s}={sortComparer:!1,selectId:o=>o.id,...t},r=s?lg(e,s):yu(e),i=sg(r),n=rg();return{selectId:e,sortComparer:s,...i,...n,...r}}var dg="task",bu="listener",_u="completed",wa="cancelled",ug=`task-${wa}`,hg=`task-${_u}`,mo=`${bu}-${wa}`,pg=`${bu}-${_u}`,Ki=class{constructor(t){this.code=t,this.message=`${dg} ${wa} (reason: ${t})`}name="TaskAbortError";message},ya=(t,e)=>{if(typeof t!="function")throw new TypeError(ht(32))},ci=()=>{},xu=(t,e=ci)=>(t.catch(e),t),Cu=(t,e)=>(t.addEventListener("abort",e,{once:!0}),()=>t.removeEventListener("abort",e)),Oe=t=>{if(t.aborted)throw new Ki(t.reason)};function $u(t,e){let s=ci;return new Promise((r,i)=>{const n=()=>i(new Ki(t.reason));if(t.aborted){n();return}s=Cu(t,n),e.finally(()=>s()).then(r,i)}).finally(()=>{s=ci})}var fg=async(t,e)=>{try{return await Promise.resolve(),{status:"ok",value:await t()}}catch(s){return{status:s instanceof Ki?"cancelled":"rejected",error:s}}finally{e?.()}},di=t=>e=>xu($u(t,e).then(s=>(Oe(t),s))),ku=t=>{const e=di(t);return s=>e(new Promise(r=>setTimeout(r,s)))},{assign:ns}=Object,Zl={},Xi="listenerMiddleware",mg=(t,e)=>{const s=r=>Cu(t,()=>r.abort(t.reason));return(r,i)=>{ya(r);const n=new AbortController;s(n);const o=fg(async()=>{Oe(t),Oe(n.signal);const a=await r({pause:di(n.signal),delay:ku(n.signal),signal:n.signal});return Oe(n.signal),a},()=>n.abort(hg));return i?.autoJoin&&e.push(o.catch(ci)),{result:di(t)(o),cancel(){n.abort(ug)}}}},gg=(t,e)=>{const s=async(r,i)=>{Oe(e);let n=()=>{};const a=[new Promise((l,d)=>{let h=t({predicate:r,effect:(u,v)=>{v.unsubscribe(),l([u,v.getState(),v.getOriginalState()])}});n=()=>{h(),d()}})];i!=null&&a.push(new Promise(l=>setTimeout(l,i,null)));try{const l=await $u(e,Promise.race(a));return Oe(e),l}finally{n()}};return(r,i)=>xu(s(r,i))},Su=t=>{let{type:e,actionCreator:s,matcher:r,predicate:i,effect:n}=t;if(e)i=Rt(e).match;else if(s)e=s.type,i=s.match;else if(r)i=r;else if(!i)throw new Error(ht(21));return ya(n),{predicate:i,type:e,effect:n}},Lu=ns(t=>{const{type:e,predicate:s,effect:r}=Su(t);return{id:Yi(),effect:r,type:e,predicate:s,pending:new Set,unsubscribe:()=>{throw new Error(ht(22))}}},{withTypes:()=>Lu}),Ql=(t,e)=>{const{type:s,effect:r,predicate:i}=Su(e);return Array.from(t.values()).find(n=>(typeof s=="string"?n.type===s:n.predicate===i)&&n.effect===r)},go=t=>{t.pending.forEach(e=>{e.abort(mo)})},vg=(t,e)=>()=>{for(const s of e.keys())go(s);t.clear()},tc=(t,e,s)=>{try{t(e,s)}catch(r){setTimeout(()=>{throw r},0)}},Au=ns(Rt(`${Xi}/add`),{withTypes:()=>Au}),wg=Rt(`${Xi}/removeAll`),Eu=ns(Rt(`${Xi}/remove`),{withTypes:()=>Eu}),yg=(...t)=>{console.error(`${Xi}/error`,...t)},bg=(t={})=>{const e=new Map,s=new Map,r=p=>{const g=s.get(p)??0;s.set(p,g+1)},i=p=>{const g=s.get(p)??1;g===1?s.delete(p):s.set(p,g-1)},{extra:n,onError:o=yg}=t;ya(o);const a=p=>(p.unsubscribe=()=>e.delete(p.id),e.set(p.id,p),g=>{p.unsubscribe(),g?.cancelActive&&go(p)}),l=p=>{const g=Ql(e,p)??Lu(p);return a(g)};ns(l,{withTypes:()=>l});const d=p=>{const g=Ql(e,p);return g&&(g.unsubscribe(),p.cancelActive&&go(g)),!!g};ns(d,{withTypes:()=>d});const h=async(p,g,y,b)=>{const _=new AbortController,S=gg(l,_.signal),C=[];try{p.pending.add(_),r(p),await Promise.resolve(p.effect(g,ns({},y,{getOriginalState:b,condition:(k,L)=>S(k,L).then(Boolean),take:S,delay:ku(_.signal),pause:di(_.signal),extra:n,signal:_.signal,fork:mg(_.signal,C),unsubscribe:p.unsubscribe,subscribe:()=>{e.set(p.id,p)},cancelActiveListeners:()=>{p.pending.forEach((k,L,R)=>{k!==_&&(k.abort(mo),R.delete(k))})},cancel:()=>{_.abort(mo),p.pending.delete(_)},throwIfCancelled:()=>{Oe(_.signal)}})))}catch(k){k instanceof Ki||tc(o,k,{raisedBy:"effect"})}finally{await Promise.all(C),_.abort(pg),i(p),p.pending.delete(_)}},u=vg(e,s);return{middleware:p=>g=>y=>{if(!ua(y))return g(y);if(Au.match(y))return l(y.payload);if(wg.match(y)){u();return}if(Eu.match(y))return d(y.payload);let b=p.getState();const _=()=>{if(b===Zl)throw new Error(ht(23));return b};let S;try{if(S=g(y),e.size>0){const C=p.getState(),k=Array.from(e.values());for(const L of k){let R=!1;try{R=L.predicate(y,C,b)}catch(A){R=!1,tc(o,A,{raisedBy:"predicate"})}R&&h(L,y,p,_)}}}finally{b=Zl}return S},startListening:l,stopListening:d,clearListeners:u}};function ht(t){return`Minified Redux Toolkit error #${t}; visit https://redux-toolkit.js.org/Errors?code=${t} for the full message or use the non-minified dev environment for full errors. `}class B extends Error{constructor(e,s,r){super(s,r),this.name="ProviderError",this.code=e}}function oe(t,e){return t instanceof B&&(e===void 0||t.code===e)}function ec(t,e,s){console[t](`[musicon] ${e}`,...s?[s]:[])}const X={warn(t,e){ec("warn",t,e)},error(t,e){ec("error",t,e)}};async function Tu(t,e,s){const r=s-e;if(r<=0)return await t.body?.cancel(),new Uint8Array;if(t.status===206){const l=new Uint8Array(await t.arrayBuffer());return l.length>r?l.subarray(0,r):l}const i=t.body?.getReader();if(!i)return new Uint8Array(await t.arrayBuffer()).slice(e,s);const n=new Uint8Array(r);let o=e,a=0;for(;a<r;){const{done:l,value:d}=await i.read();if(l)break;let h=d;if(o>0){const v=Math.min(o,h.length);o-=v,h=h.subarray(v)}const u=Math.min(h.length,r-a);n.set(h.subarray(0,u),a),a+=u}return await i.cancel(),a===r?n:n.subarray(0,a)}class vo extends Error{constructor(){super(...arguments),this.name="DataFileConflictError"}}function Ru(t){let e="";for(const s of t)e+=String.fromCharCode(s);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function Pu(t){return Ru(crypto.getRandomValues(new Uint8Array(t)))}function _g(){return Pu(48)}async function xg(t){const e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return Ru(new Uint8Array(e))}const Cg="https://www.dropbox.com/oauth2/authorize",$g="https://api.dropboxapi.com/oauth2/token",wo="ms.dropbox.pending-authorization";function kg(t){const e=new URLSearchParams({client_id:t.appKey,response_type:"code",code_challenge:t.codeChallenge,code_challenge_method:"S256",token_access_type:"offline",redirect_uri:t.redirectUri,state:t.state});return`${Cg}?${e}`}async function Sg(t,e){const s={verifier:_g(),state:Pu(16)};return e.setItem(wo,JSON.stringify(s)),kg({...t,codeChallenge:await xg(s.verifier),state:s.state})}async function Lg(t,e,s,r,i){const n=Eg(s),o=t.searchParams,a=o.get("error");if(a==="access_denied")throw new B("access-denied","The user declined access on the Dropbox consent page.");if(a)throw new B("token-exchange-failed",`Dropbox redirected back with error "${a}".`);if(!n||o.get("state")!==n.state)throw new B("state-mismatch","The callback state does not match an authorization started in this tab.");const l=o.get("code");if(!l)throw new B("missing-code","The Dropbox callback carried no authorization code.");const d=await Mu(r,{code:l,grant_type:"authorization_code",code_verifier:n.verifier,client_id:e.appKey,redirect_uri:e.redirectUri});if(!d.ok)throw new B("token-exchange-failed",`The Dropbox code exchange failed with HTTP ${d.status}.`);const h=Ou(await d.json());if(!h.refreshToken)throw new B("token-exchange-failed","Dropbox returned no refresh token; token_access_type=offline was not honoured.");return{accessToken:h.accessToken,accessTokenExpiresAt:i()+h.expiresInSeconds*1e3,refreshToken:h.refreshToken}}async function Ag(t,e,s,r){const i=await Mu(s,{grant_type:"refresh_token",refresh_token:t.refreshToken,client_id:e});if(!i.ok){const o=await i.json().catch(()=>{});throw(typeof o=="object"&&o!==null?o.error:void 0)==="invalid_grant"?new B("auth-revoked","Dropbox rejected the refresh token (revoked or expired)."):new B("unexpected",`The Dropbox token refresh failed with HTTP ${i.status}.`)}const n=Ou(await i.json());return{accessToken:n.accessToken,accessTokenExpiresAt:r()+n.expiresInSeconds*1e3,refreshToken:n.refreshToken??t.refreshToken}}function Eg(t){const e=t.getItem(wo);if(t.removeItem(wo),e!==null)try{const s=JSON.parse(e);if(typeof s=="object"&&s!==null){const{verifier:r,state:i}=s;if(typeof r=="string"&&typeof i=="string")return{verifier:r,state:i}}}catch{}}async function Mu(t,e){try{return await t($g,{method:"POST",body:new URLSearchParams(e)})}catch(s){throw new B("network","Could not reach the Dropbox token endpoint.",{cause:s})}}function Ou(t){if(typeof t=="object"&&t!==null){const{access_token:e,expires_in:s,refresh_token:r}=t;if(typeof e=="string"&&typeof s=="number")return{accessToken:e,expiresInSeconds:s,refreshToken:typeof r=="string"?r:void 0}}throw new B("token-exchange-failed","The Dropbox token response is missing access_token or expires_in.")}const Tg="https://api.dropboxapi.com/2/",Rn="https://content.dropboxapi.com/2/",Rg="https://notify.dropboxapi.com/2/",Pg=300*1e3,Mg=3,Og=1;class zu extends B{constructor(e,s){super("unexpected",`Dropbox ${e} failed with HTTP 409: ${s}`),this.name="DropboxEndpointError",this.summary=s}}class zg{constructor(e,s){this._appKey=e,this._deps=s}async rpc(e,s){const r=await this._authorized(e,i=>{const n={Authorization:`Bearer ${i}`},o={method:"POST",headers:n};return s!==void 0&&(n["Content-Type"]="application/json",o.body=JSON.stringify(s)),this._send(Tg+e,o,e)});return Mn(e,await r.text())}async downloadRange(e,s,r){const i=await this._authorized("files/download",n=>this._send(`${Rn}files/download`,{method:"POST",headers:{Authorization:`Bearer ${n}`,"Dropbox-API-Arg":Pn({path:e}),Range:`bytes=${s}-${r-1}`}},"files/download"));return Tu(i,s,r)}async download(e){return(await this._authorized("files/download",r=>this._send(`${Rn}files/download`,{method:"POST",headers:{Authorization:`Bearer ${r}`,"Dropbox-API-Arg":Pn({path:e})}},"files/download"))).text()}async upload(e,s){const r=await this._authorized("files/upload",i=>this._send(`${Rn}files/upload`,{method:"POST",headers:{Authorization:`Bearer ${i}`,"Content-Type":"application/octet-stream","Dropbox-API-Arg":Pn(e)},body:s},"files/upload"));return Mn("files/upload",await r.text())}async longpoll(e,s,r){let i;try{i=await this._deps.fetch(`${Rg}files/list_folder/longpoll`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({cursor:e,timeout:s}),signal:r})}catch(l){throw r.aborted?r.reason:new B("network","Could not reach Dropbox (files/list_folder/longpoll).",{cause:l})}if(!i.ok){const l=await sc(i);throw new B("unexpected",`Dropbox files/list_folder/longpoll failed with HTTP ${i.status}: ${l.summary}`)}const n=Mn("files/list_folder/longpoll",await i.text()),{changes:o,backoff:a}=typeof n=="object"&&n!==null?n:{};if(typeof o!="boolean")throw new B("unexpected","files/list_folder/longpoll returned no changes flag.");return{changes:o,backoff:typeof a=="number"&&a>0?a:0}}async _authorized(e,s){let r=await this._currentAccessToken(),i=!1,n=0;for(;;){const o=await s(r);if(o.ok)return o;const a=await sc(o);if(o.status===401&&a.tag==="expired_access_token"&&!i){i=!0,r=(await this._refresh()).accessToken;continue}if(o.status===401&&a.tag==="missing_scope")throw new B("missing-scope",`Dropbox ${e} needs a permission this connection doesn't have (${a.summary}).`);if(o.status===401)throw new B("auth-revoked",`Dropbox rejected the access token on ${e} (${a.summary}).`);if(o.status===429){if(n>=Mg)throw new B("rate-limited",`Dropbox kept rate-limiting ${e} after ${n} retries.`);n++,await this._deps.sleep(a.retryAfterSeconds*1e3);continue}throw o.status===409?new zu(e,a.summary):new B("unexpected",`Dropbox ${e} failed with HTTP ${o.status}: ${a.summary}`)}}async _currentAccessToken(){const e=await this._deps.tokenStore.load();if(!e)throw new B("auth-revoked","There is no stored Dropbox session.");return e.accessTokenExpiresAt-Pg>this._deps.now()?e.accessToken:(await this._refresh()).accessToken}_refresh(){return this._refreshing??=this._refreshAndStore().finally(()=>{this._refreshing=void 0}),this._refreshing}async _refreshAndStore(){const e=await this._deps.tokenStore.load();if(!e)throw new B("auth-revoked","There is no stored Dropbox session to refresh.");const s=await Ag(e,this._appKey,this._deps.fetch,this._deps.now);return await this._deps.tokenStore.save(s),s}async _send(e,s,r){try{return await this._deps.fetch(e,s)}catch(i){throw new B("network",`Could not reach Dropbox (${r}).`,{cause:i})}}}function Pn(t){return JSON.stringify(t).replace(/[\u007f-\uffff]/g,e=>`\\u${e.charCodeAt(0).toString(16).padStart(4,"0")}`)}function Mn(t,e){if(e)try{return JSON.parse(e)}catch(s){throw new B("unexpected",`Dropbox ${t} returned a body that isn't JSON.`,{cause:s})}}async function sc(t){const e=Number(t.headers.get("Retry-After")),s=Number.isFinite(e)&&e>0?e:Og,r=await t.text().catch(()=>"");let i;try{i=JSON.parse(r)}catch{return{summary:r.slice(0,200)||t.statusText,retryAfterSeconds:s}}const n=typeof i=="object"&&i!==null?i:{},o=typeof n.error=="object"&&n.error!==null?n.error:{},a=typeof o[".tag"]=="string"?o[".tag"]:void 0,l=typeof o.retry_after=="number"&&o.retry_after>0?o.retry_after:s;return{tag:a,summary:typeof n.error_summary=="string"?n.error_summary:t.statusText,retryAfterSeconds:l}}const Ig={path:"",recursive:!0,limit:2e3,include_non_downloadable_files:!1};function Fg(t){return t.toLowerCase().endsWith(".mp3")}function rc(t){return t.startsWith("/")?t.slice(1):t}function ic(t){const e=typeof t=="object"&&t!==null?t:void 0;if(!e||!Array.isArray(e.entries)||typeof e.cursor!="string"||typeof e.has_more!="boolean")throw new B("unexpected","files/list_folder returned no entries, cursor or has_more.");const s=[];for(const r of e.entries){if(typeof r!="object"||r===null)continue;const i=r;i[".tag"]==="file"&&(typeof i.name!="string"||!Fg(i.name)||typeof i.id!="string"||typeof i.path_display!="string"||typeof i.path_lower!="string"||typeof i.size!="number"||typeof i.rev!="string"||typeof i.server_modified!="string"||s.push({id:i.id,path:rc(i.path_display),pathKey:rc(i.path_lower),name:i.name,size:i.size,rev:i.rev,modified:i.server_modified}))}return{files:s,cursor:e.cursor,hasMore:e.has_more}}const yo=(t,e)=>e.some(s=>t instanceof s);let nc,oc;function Dg(){return nc||(nc=[IDBIndex,IDBObjectStore,IDBCursor,IDBDatabase,IDBTransaction])}function Bg(){return oc||(oc=["advance","continue","continuePrimaryKey"].map(t=>IDBCursor.prototype[t]))}const bo=new WeakMap,On=new WeakMap,Gi=new WeakMap;function Ng(t){const e=new Promise((s,r)=>{const i=()=>{t.removeEventListener("success",n),t.removeEventListener("error",o)},n=()=>{s(ae(t.result)),i()},o=()=>{r(t.error),i()};t.addEventListener("success",n),t.addEventListener("error",o)});return Gi.set(e,t),e}function Vg(t){if(bo.has(t))return;const e=new Promise((s,r)=>{const i=()=>{t.removeEventListener("complete",n),t.removeEventListener("error",o),t.removeEventListener("abort",o)},n=()=>{s(),i()},o=()=>{r(t.error||new DOMException("AbortError","AbortError")),i()};t.addEventListener("complete",n),t.addEventListener("error",o),t.addEventListener("abort",o)});bo.set(t,e)}let _o={get(t,e,s){if(t instanceof IDBTransaction){if(e==="done")return bo.get(t);if(e==="store")return s.objectStoreNames[1]?void 0:s.objectStore(s.objectStoreNames[0])}return ae(t[e])},set(t,e,s){return t[e]=s,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function Iu(t){_o=t(_o)}function jg(t){return Bg().includes(t)?function(...e){return t.apply(xo(this),e),ae(this.request)}:function(...e){return ae(t.apply(xo(this),e))}}function Ug(t){return typeof t=="function"?jg(t):(t instanceof IDBTransaction&&Vg(t),yo(t,Dg())?new Proxy(t,_o):t)}function ae(t){if(t instanceof IDBRequest)return Ng(t);if(On.has(t))return On.get(t);const e=Ug(t);return Object.is(e,t)||(On.set(t,e),Gi.set(e,t)),e}const xo=t=>Gi.get(t);function Fu(t,e,{blocked:s,upgrade:r,blocking:i,terminated:n}={}){const o=indexedDB.open(t,e),a=ae(o);return r&&o.addEventListener("upgradeneeded",l=>{r(ae(o.result),l.oldVersion,l.newVersion,ae(o.transaction),l)}),s&&o.addEventListener("blocked",l=>s(l.oldVersion,l.newVersion,l)),a.then(l=>{n&&l.addEventListener("close",()=>n()),i&&l.addEventListener("versionchange",d=>i(d.oldVersion,d.newVersion,d))}).catch(()=>{}),a}function Hg(t,{blocked:e}={}){const s=indexedDB.deleteDatabase(t);return e&&s.addEventListener("blocked",r=>e(r.oldVersion,r)),ae(s).then(()=>{})}const qg=["get","getKey","getAll","getAllKeys","count"],Wg=["put","add","delete","clear"],zn={};function ac(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(zn[e])return zn[e];const s=e.replace(/FromIndex$/,""),r=e!==s,i=Wg.includes(s);if(!(s in(r?IDBIndex:IDBObjectStore).prototype)||!(i||qg.includes(s)))return;const n=async function(o,...a){const l=this.transaction(o,i?"readwrite":"readonly");let d=l.store;return r&&(d=d.index(a.shift())),(await Promise.all([d[s](...a),i&&l.done]))[0]};return zn[e]=n}Iu(t=>({...t,get:(e,s,r)=>ac(e,s)||t.get(e,s,r),has:(e,s)=>!!ac(e,s)||t.has(e,s)}));const Yg=["advance","continue","continuePrimaryKey"],lc={},Co=new WeakMap,Du=new WeakMap,Kg={get(t,e){if(!Yg.includes(e))return t[e];let s=lc[e];return s||(s=lc[e]=function(...r){Co.set(this,Du.get(this)[e](...r))}),s}};async function*Xg(...t){let e=this;if(e instanceof IDBCursor||(e=await e.openCursor(...t)),!e)return;e=e;const s=new Proxy(e,Kg);for(Du.set(s,e),Gi.set(s,xo(e));e;)yield s,e=await(Co.get(s)||e.continue()),Co.delete(s)}function cc(t,e){return e===Symbol.asyncIterator&&yo(t,[IDBIndex,IDBObjectStore,IDBCursor])||e==="iterate"&&yo(t,[IDBIndex,IDBObjectStore])}Iu(t=>({...t,get(e,s,r){return cc(e,s)?Xg:t.get(e,s,r)},has(e,s){return cc(e,s)||t.has(e,s)}}));const Gg="musicon",Jg=2;function Zg(t){return Fu(Gg,Jg,{terminated:t,upgrade(e,s){s<1&&(e.createObjectStore("playlists",{keyPath:"id"}),e.createObjectStore("stations",{keyPath:"id"}),e.createObjectStore("videos",{keyPath:"id"}),e.createObjectStore("plays",{keyPath:"playedAt"}),e.createObjectStore("settings").put(crypto.randomUUID(),"database-id"),e.createObjectStore("sessions")),s<2&&e.createObjectStore("sync")}})}class Bu extends Error{constructor(){super("The site’s data was cleared while the app was open; nothing more is saved until a reload."),this.name="SavedDataClearedError"}}let $o,dc;function Ji(){return $o??=Qg(),$o}async function Qg(){const t=await Zg(()=>{$o=void 0}),e=await t.get("settings","database-id");if(dc??={id:e},e===dc.id)return t;throw t.close(),new Bu}async function Zi(t,e,s,r,i){const n=new Map(s.map(h=>[i(h),h])),o=new Set(r.map(i)),a=r.filter(h=>n.get(i(h))!==h),l=[...n.keys()].filter(h=>!o.has(h));if(a.length===0&&l.length===0)return;const d=t.transaction(e,"readwrite");await Promise.all([...a.map(h=>d.store.put(h)),...l.map(h=>d.store.delete(h)),d.done])}async function At(t,e){try{await e(await Ji())}catch(s){X.warn(`${t} could not be saved on this device`,{reason:s instanceof Error?s.name:String(s)})}}function t1(t){if(typeof t!="object"||t===null)return!1;const e=t;return typeof e.accessToken=="string"&&typeof e.accessTokenExpiresAt=="number"&&typeof e.refreshToken=="string"}function e1(t){async function e(){try{return await t()}catch(s){if(s instanceof Bu)return;throw s}}return{async load(){const s=await e(),r=await s?.get("sessions","dropbox");if(r!==void 0){if(t1(r))return{accessToken:r.accessToken,accessTokenExpiresAt:r.accessTokenExpiresAt,refreshToken:r.refreshToken};await s?.delete("sessions","dropbox")}},async save(s){const{accessToken:r,accessTokenExpiresAt:i,refreshToken:n}=s;await(await t()).put("sessions",{accessToken:r,accessTokenExpiresAt:i,refreshToken:n},"dropbox")},async clear(){await(await e())?.delete("sessions","dropbox")}}}const s1=14400*1e3,Lr="/.musicon",r1=90;function i1(){return{tokens:e1(Ji),pendingStorage:sessionStorage,fetch:(t,e)=>fetch(t,e),now:()=>Date.now(),sleep:t=>new Promise(e=>setTimeout(e,t)),redirect:t=>window.location.assign(t)}}class n1{constructor(e,s=i1()){this.id="dropbox",this.label="Dropbox",this._config=e,this._deps=s,this._tokens=s.tokens,this._client=new zg(e.appKey,{tokenStore:this._tokens,fetch:s.fetch,now:s.now,sleep:s.sleep})}async beginConnect(){this._deps.redirect(await Sg(this._config,this._deps.pendingStorage))}async completeConnect(e){const s=await Lg(e,this._config,this._deps.pendingStorage,this._deps.fetch,this._deps.now);await this._tokens.save(s);try{return await this._currentAccount()}catch(r){throw await this._tokens.clear(),r}}async restore(){if(await this._tokens.load())try{return await this._currentAccount()}catch(e){if(!oe(e,"auth-revoked"))throw e;await this._tokens.clear();return}}async disconnect(){if(await this._tokens.load())try{await this._client.rpc("auth/token/revoke")}catch(e){X.warn("Dropbox token revoke failed; forgetting the session locally anyway.",{code:oe(e)?e.code:"unknown"})}finally{await this._tokens.clear()}}async listAudioFiles(e){let s=ic(await this._client.rpc("files/list_folder",Ig));for(e(s.files);s.hasMore;)s=ic(await this._client.rpc("files/list_folder/continue",{cursor:s.cursor})),e(s.files)}async getStreamUrl(e){const s=this._deps.now(),r=await this._client.rpc("files/get_temporary_link",{path:e}),i=typeof r=="object"&&r!==null?r.link:void 0;if(typeof i!="string")throw new B("unexpected","files/get_temporary_link returned no link.");return{url:i,expiresAt:s+s1}}async readRange(e,s,r){if(r<=s)return new Uint8Array;if(this._rangeRoute==="link")return this._readRangeFromLink(e,s,r);try{const n=await this._client.downloadRange(e,s,r);return this._rangeRoute="download",n}catch(n){if(this._rangeRoute==="download"||!oe(n,"network"))throw n;X.warn("A ranged download from Dropbox got no answer; trying a temporary link instead.")}const i=await this._readRangeFromLink(e,s,r);return this._rangeRoute="link",i}async listDataFolder(){let e;try{e=await this._client.rpc("files/list_folder",{path:Lr,recursive:!1})}catch(r){if(!In(r,"path/not_found"))throw r;await this._createDataFolder(),e=await this._client.rpc("files/list_folder",{path:Lr,recursive:!1})}const s=new Map;for(;;){const r=o1(e);for(const[i,n]of r.revisions)s.set(i,n);if(!r.hasMore)return{revisions:s,cursor:r.cursor};e=await this._client.rpc("files/list_folder/continue",{cursor:r.cursor})}}readDataFile(e){return this._client.download(`rev:${e}`)}async writeDataFile(e,s,r){let i;try{i=await this._client.upload({path:`${Lr}/${e}`,mode:r===void 0?"add":{".tag":"update",update:r},autorename:!1,mute:!0,strict_conflict:!0},s)}catch(o){throw In(o,"path/conflict")?new vo(`${e} changed in Dropbox since revision ${r??"(none)"}.`,{cause:o}):o}const n=typeof i=="object"&&i!==null?i.rev:void 0;if(typeof n!="string")throw new B("unexpected","files/upload returned no rev.");return n}async waitForDataChange(e,s){const{changes:r,backoff:i}=await this._client.longpoll(e,r1,s);return{changed:r,backoffSeconds:i}}async _createDataFolder(){try{await this._client.rpc("files/create_folder_v2",{path:Lr,autorename:!1})}catch(e){if(!In(e,"path/conflict"))throw e}}async _readRangeFromLink(e,s,r){const{url:i}=await this.getStreamUrl(e);let n;try{n=await this._deps.fetch(i,{headers:{Range:`bytes=${s}-${r-1}`}})}catch(o){throw new B("network","Could not read part of a file from its Dropbox link.",{cause:o})}if(!n.ok)throw new B("unexpected",`A Dropbox link answered HTTP ${n.status} to a range read.`);return Tu(n,s,r)}async _currentAccount(){return a1(await this._client.rpc("users/get_current_account"))}}function In(t,e){return t instanceof zu&&t.summary.startsWith(e)}function o1(t){const e=typeof t=="object"&&t!==null?t:void 0;if(!e||!Array.isArray(e.entries)||typeof e.cursor!="string"||typeof e.has_more!="boolean")throw new B("unexpected","files/list_folder returned no entries, cursor or has_more for the data folder.");const s=new Map;for(const r of e.entries){const{".tag":i,name:n,rev:o}=typeof r=="object"&&r!==null?r:{};i==="file"&&typeof n=="string"&&typeof o=="string"&&s.set(n,o)}return{revisions:s,cursor:e.cursor,hasMore:e.has_more}}function a1(t){if(typeof t=="object"&&t!==null){const{account_id:e,name:s,email:r}=t,i=typeof s=="object"&&s!==null?s.display_name:void 0;if(typeof e=="string"&&typeof r=="string")return{providerId:"dropbox",accountId:e,displayName:typeof i=="string"?i:r,email:r}}throw new B("unexpected","users/get_current_account returned no account_id or email.")}let uc;function ye(t){switch(t){case"dropbox":return uc??=new n1({appKey:rf,redirectUri:`${window.location.origin}${Qd}`}),uc}}function Cs(t,e){return oe(e)?(X.warn(`${t} failed`,{code:e.code,message:e.message}),e.code):(X.error(`${t} failed unexpectedly`,{error:e}),"unexpected")}const l1={status:"restoring"},os=U("connection/restore",async(t,{rejectWithValue:e})=>{try{return await ye("dropbox").restore()}catch(s){return e(Cs("Restoring the Dropbox session",s))}}),ui=U("connection/begin",async(t,{rejectWithValue:e})=>{try{await ye("dropbox").beginConnect()}catch(s){return e(Cs("Starting the Dropbox connection",s))}}),ze=U("connection/complete",async(t,{rejectWithValue:e})=>{try{return await ye("dropbox").completeConnect(new URL(t))}catch(s){return e(Cs("Completing the Dropbox connection",s))}}),lt=U("connection/disconnect",async(t,{rejectWithValue:e})=>{try{await ye("dropbox").disconnect()}catch(s){return e(Cs("Disconnecting Dropbox",s))}}),Nu=mt({name:"connection",initialState:l1,reducers:{connectionLost(t,e){return{status:"error",error:e.payload}}},extraReducers:t=>{t.addCase(os.pending,e=>{e.status="restoring",e.error=void 0}).addCase(os.fulfilled,(e,s)=>{e.account=s.payload,e.status=s.payload?"connected":"disconnected"}).addCase(os.rejected,(e,s)=>{e.account=void 0,e.status="error",e.error=s.payload??"unexpected"}).addCase(ui.pending,e=>{e.status="connecting",e.error=void 0}).addCase(ui.rejected,(e,s)=>{e.status="error",e.error=s.payload??"unexpected"}).addCase(ze.pending,e=>{e.status="connecting",e.error=void 0}).addCase(ze.fulfilled,(e,s)=>{e.status="connected",e.account=s.payload}).addCase(ze.rejected,(e,s)=>{e.status="error",e.account=void 0,e.error=s.payload??"unexpected"}).addCase(lt.fulfilled,()=>({status:"disconnected"})).addCase(lt.rejected,()=>({status:"disconnected"}))}}),{connectionLost:Ft}=Nu.actions,c1=Nu.reducer;function Dt(t){return t.connection.status}function Vu(t){return t.connection.account}function ju(t){return t.connection.error}const at=bg();function d1(){return{runsIn:navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches?"installed":"tab",fromDropbox:su(la())?.page==="auth-callback"}}function u1(t=nf(),e=d1()){e.fromDropbox||t.pageView({runsIn:e.runsIn});const s=r=>t.track("dropbox_connect",{result:"failed",reason:r??"unexpected"});at.startListening({actionCreator:ze.fulfilled,effect:()=>t.track("dropbox_connect",{result:"connected"})}),at.startListening({actionCreator:ui.rejected,effect:r=>s(r.payload)}),at.startListening({actionCreator:ze.rejected,effect:r=>s(r.payload)})}var h1={builtAt:"2026-12-10T22:36:29.435Z",commit:"0911cf8"};const Uu=h1,p1="version.json";function f1(t){if(typeof t!="object"||t===null)return;const{builtAt:e}=t;return typeof e=="string"&&e!==""?e:void 0}async function m1(t,e=fetch){try{const s=await e(`/${p1}`,{cache:"no-store"});if(!s.ok)return!1;const r=f1(await s.json());return r!==void 0&&r!==t}catch{return!1}}const as=U("appUpdate/check",()=>m1(Uu.builtAt),{condition:(t,{getState:e})=>!e().appUpdate.newBuildReady&&!e().appUpdate.checking}),g1=mt({name:"appUpdate",initialState:{newBuildReady:!1,checking:!1},reducers:{},extraReducers:t=>{t.addCase(as.pending,e=>{e.checking=!0}).addCase(as.fulfilled,(e,s)=>{e.checking=!1,s.payload&&(e.newBuildReady=!0)}).addCase(as.rejected,e=>{e.checking=!1})}}),v1=g1.reducer;function Hu(t){return t.appUpdate.newBuildReady}const qu=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"});function Wu(t,e){return(t.trackNo??1/0)-(e.trackNo??1/0)||qu.compare(t.fileName,e.fileName)}function hc(t){return t.join("/").toLowerCase()}function w1(t){const e={key:"",name:"",path:[],trackCount:0,folders:[],tracks:[]},s=new Map([["",e]]);for(const r of t){if(e.trackCount++,!r.folderKey){e.tracks.push(r);continue}const i=r.folderKey.split("/"),n=r.folder.split("/");let o=e;for(let a=0;a<i.length;a++){const l=i.slice(0,a+1).join("/");let d=s.get(l);if(!d){const h=o.path.concat(n[a]??i[a]);d={key:l,name:h[a],path:h,parentKey:o.key,trackCount:0,folders:[],tracks:[]},s.set(l,d),o.folders.push(d)}d.trackCount++,o=d}o.tracks.push(r)}for(const r of s.values())r.folders.sort((i,n)=>qu.compare(i.name,n.name)),r.tracks.sort(Wu);return{root:e,nodes:s}}function y1(t,e){let s=e;for(;s&&!t.nodes.has(s);)s=s.slice(0,Math.max(0,s.lastIndexOf("/")));return t.nodes.get(s)??t.root}const b1=/^(?:(\d{1,3})\s*[-.)]\s*|(0\d)\s+)(?=\S)/;function _1(t){let e=t.replace(/\.[^./]+$/,"").replace(/_/g," ").replace(/\s+/g," ").trim(),s;const r=b1.exec(e);r&&(s=Number(r[1]??r[2]),e=e.slice(r[0].length));const i=e.indexOf(" - ");if(i>0){const n=e.slice(0,i).trim(),o=e.slice(i+3).trim();if(n&&o)return{title:o,artist:n,trackNo:s}}return{title:e||t,trackNo:s}}function ue(t){return t.normalize("NFD").replace(/\p{M}/gu,"").toLowerCase()}function ba(t){return ue(t.filter(Boolean).join(`
`))}function x1(t,e){const s=ue(e).split(/\s+/).filter(Boolean);return t.filter(r=>s.every(i=>r.searchText.includes(i)))}function C1(t){return ba([t.title,t.artist,t.album,t.genre,t.path])}function pc(t){const e=t.lastIndexOf("/");return e===-1?"":t.slice(0,e)}function $1(t){const e=_1(t.name),s=pc(t.path),r=s?s.slice(s.lastIndexOf("/")+1):void 0;return{id:t.id,path:t.path,folder:s,folderKey:pc(t.pathKey),fileName:t.name,size:t.size,rev:t.rev,title:e.title,artist:e.artist,album:r,trackNo:e.trackNo,tagStatus:"pending",searchText:ba([e.title,e.artist,r,t.path])}}function k1(t,e){if(t.tagStatus=e.status,e.status!=="read")return;const{tags:s}=e;t.title=s.title??t.title,t.artist=s.artist??t.artist,t.album=s.album??t.album,t.genre=s.genre??t.genre,t.trackNo=s.trackNo??t.trackNo,t.year=s.year??t.year,t.durationSec??=s.durationSec,t.searchText=C1(t)}const S1=[{src:"/icons/icon-192.png",sizes:"192x192",type:"image/png",purpose:"any"},{src:"/icons/icon-512.png",sizes:"512x512",type:"image/png",purpose:"any"},{src:"/icons/icon-maskable-512.png",sizes:"512x512",type:"image/png",purpose:"maskable"}];function _a(){return typeof navigator<"u"&&"mediaSession"in navigator}function fc(t){if(!_a())return;const e=[["play",()=>t.play()],["pause",()=>t.pause()],["seekto",s=>t.seekTo(s.seekTime??0)],["previoustrack",()=>t.previous()],["nexttrack",()=>t.next()],["seekbackward",null],["seekforward",null]];for(const[s,r]of e)try{navigator.mediaSession.setActionHandler(s,r)}catch{}}const L1=S1.filter(t=>t.purpose==="any").map(({src:t,sizes:e,type:s})=>({src:t,sizes:e,type:s}));function xa(t){_a()&&(navigator.mediaSession.metadata=new MediaMetadata({title:t.title,artist:t.artist??"",album:t.album??"",artwork:L1}))}function A1(t){if(!_a())return;const{mediaSession:e}=navigator;e.playbackState=t.status==="idle"?"none":t.status==="playing"||t.status==="loading"?"playing":"paused";try{const{duration:s,position:r}=t;s!==void 0&&s>0&&Number.isFinite(s)?e.setPositionState({duration:s,position:Math.min(Math.max(r,0),s),playbackRate:1}):e.setPositionState()}catch{}}const E1="application/vnd.apple.mpegurl";class T1{constructor(e,s,r,i){this._loadCount=0,this._stopped=!1,this._audio=e,this._events=s,this._attachHls=i,e.volume=Fn(r.volume,0,1),e.muted=r.muted;const n=(o,a)=>e.addEventListener(o,()=>{this._stopped||a()});n("playing",()=>s.statusChanged("playing")),n("pause",()=>{e.ended||s.statusChanged("paused")}),n("waiting",()=>s.statusChanged("loading")),n("ended",()=>s.statusChanged("ended")),n("timeupdate",()=>s.positionChanged(e.currentTime)),n("durationchange",()=>{Number.isFinite(e.duration)&&s.durationChanged(e.duration)}),n("error",()=>s.failed()),e.addEventListener("volumechange",()=>s.volumeChanged(e.volume,e.muted))}async load(e,s=0){this._releaseHls(),this._stopped=!1,this._audio.src=e,s>0&&(this._audio.currentTime=s),await this._play()}async loadStream(e,s){if(!s||!this._attachHls||this._audio.canPlayType(E1)!==""){await this.load(e);return}this._releaseHls(),this._stopped=!1,this._audio.removeAttribute("src"),this._audio.load();const r=this._loadCount,i=()=>r!==this._loadCount;let n;try{n=await this._attachHls(e,()=>{i()||this._events.failed()})}catch(o){X.warn("HLS stream could not start",{reason:o instanceof Error?o.message:String(o)}),i()||this._events.failed();return}if(i()){n.destroy();return}this._hls=n,await this._play()}async play(){this._stopped=!1,await this._play()}pause(){this._audio.pause()}async toggle(){this._audio.paused||this._audio.ended?(this._stopped=!1,await this._play()):this._audio.pause()}seek(e){const s=Number.isFinite(this._audio.duration)?this._audio.duration:Number.POSITIVE_INFINITY;this._audio.currentTime=Fn(e,0,s),this._events.positionChanged(this._audio.currentTime)}setVolume(e){this._audio.volume=Fn(e,0,1),e>0&&this._audio.muted&&(this._audio.muted=!1)}setMuted(e){this._audio.muted=e}stop(){this._releaseHls(),this._stopped=!0,this._audio.pause(),this._audio.removeAttribute("src"),this._audio.load(),this._events.statusChanged("idle")}_releaseHls(){this._loadCount+=1,this._hls?.destroy(),this._hls=void 0}async _play(){try{await this._audio.play()}catch(e){const s=e instanceof DOMException?e.name:void 0;if(s==="AbortError")return;if(s==="NotAllowedError"){this._events.statusChanged("paused");return}if(s==="NotSupportedError")return;X.warn("Audio playback could not start",{name:s??String(e)})}}}function Fn(t,e,s){return Math.min(s,Math.max(e,t))}const R1="modulepreload",P1=function(t){return"/"+t},mc={},Yu=function(e,s,r){let i=Promise.resolve();if(s&&s.length>0){let o=function(d){return Promise.all(d.map(h=>Promise.resolve(h).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),l=a?.nonce||a?.getAttribute("nonce");i=o(s.map(d=>{if(d=P1(d),d in mc)return;mc[d]=!0;const h=d.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${u}`))return;const v=document.createElement("link");if(v.rel=h?"stylesheet":R1,h||(v.as="script"),v.crossOrigin="",v.href=d,l&&v.setAttribute("nonce",l),document.head.appendChild(v),h)return new Promise((p,g)=>{v.addEventListener("load",p),v.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${d}`)))})}))}function n(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return i.then(o=>{for(const a of o||[])a.status==="rejected"&&n(a.reason);return e().catch(n)})};class M1 extends Error{constructor(){super("This browser can play neither HLS nor Media Source Extensions."),this.name="HlsUnsupportedError"}}class O1 extends Error{constructor(e){super(`The HLS stream could not be loaded: ${e}.`),this.details=e,this.name="HlsStreamError"}}async function z1(t,e,s){const{default:r}=await Yu(async()=>{const{default:n}=await import("./hls.light-C7zuJTdl.js");return{default:n}},[]);if(!r.isSupported())throw new M1;const i=new r;return await new Promise((n,o)=>{let a=!1;i.on(r.Events.MANIFEST_PARSED,()=>{a=!0,n()}),i.on(r.Events.ERROR,(l,d)=>{if(d.fatal){if(!a){i.destroy(),o(new O1(d.details));return}X.warn("HLS stream failed",{type:d.type,details:d.details}),s()}}),i.loadSource(e),i.attachMedia(t)}),{destroy:()=>i.destroy()}}const I1=600*1e3;class F1{constructor(e){this._links=new Map,this._deps=e}async resolvePlaybackUrl(e){const s=this._links.get(e.id);if(s&&s.rev===e.rev&&s.expiresAt-I1>this._deps.now())return s.url;const r=await this._deps.getStreamUrl(e.id);return this._links.set(e.id,{...r,rev:e.rev}),r.url}invalidate(e){this._links.delete(e)}clear(){this._links.clear()}}const D1="ms-video-host",B1="ms-video-frame";class N1{constructor(e,s=window){this._targets=[],this._loaded=!1,this._placedRect="",this._place=()=>{this._targets.some(i=>!i.isConnected)&&(this._targets=this._targets.filter(i=>i.isConnected));const r=this._loaded?this._uncoveredTarget():void 0;r?this._placeOver(r):this._placeNowhere(),this._frame=this._targets.length>0?this._window.requestAnimationFrame(this._place):void 0},this._host=e,this._window=s}show(){this._loaded=!0,this._restart()}hide(){this._loaded=!1,this._restart()}dock(e){this._targets=[...this._targets.filter(s=>s!==e),e],this._restart()}undock(e){this._targets.includes(e)&&(this._targets=this._targets.filter(s=>s!==e),this._restart())}shownOver(){return this._host.hidden?void 0:this._placedOn}_restart(){this._frame!==void 0&&this._window.cancelAnimationFrame(this._frame),this._frame=void 0,this._placedOn=void 0,this._place()}_placeOver(e){const{top:s,left:r,width:i,height:n}=e.getBoundingClientRect(),o=`${s}|${r}|${i}|${n}`;if(e===this._placedOn&&o===this._placedRect)return;const{style:a}=this._host;e!==this._placedOn&&(a.borderRadius=this._window.getComputedStyle(e).borderRadius),this._placedOn=e,this._placedRect=o,a.top=`${s}px`,a.left=`${r}px`,a.width=`${i}px`,a.height=`${n}px`,this._host.hidden=!1}_uncoveredTarget(){for(let e=this._targets.length-1;e>=0;e-=1){const s=this._targets[e];if(s.closest("[inert]")===null)return s}}_placeNowhere(){this._placedOn=void 0,this._host.hidden=!0}}function V1(t=document){const e=t.createElement("div");e.className=D1,e.hidden=!0;const s=t.createElement("div");s.className=B1,e.append(s),t.body.append(e);const r=new N1(e);return{surface:{createFrame(n,o){const a=new URLSearchParams({enablejsapi:"1",origin:t.location.origin,autoplay:"1",playsinline:"1",rel:"0",start:String(Math.max(0,Math.floor(o)))}),l=t.createElement("iframe");return l.src=`https://www.youtube-nocookie.com/embed/${encodeURIComponent(n)}?${a}`,l.title="YouTube video player",l.setAttribute("referrerpolicy","strict-origin-when-cross-origin"),l.allow="autoplay; encrypted-media; picture-in-picture; fullscreen",s.replaceChildren(l),l},show:()=>r.show(),hide:()=>r.hide()},dock:r}}class gc extends Error{constructor(){super("YouTube’s player script could not be loaded."),this.name="YouTubeApiLoadError"}}const j1="https://www.youtube.com/iframe_api";let Dn;function U1(){return Dn??=new Promise((t,e)=>{if(window.YT?.Player){t(window.YT);return}const s=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=()=>{s?.(),window.YT?.Player?t(window.YT):e(new gc)};const r=document.createElement("script");r.src=j1,r.async=!0,r.addEventListener("error",()=>{Dn=void 0,r.remove(),e(new gc)}),document.head.append(r)}),Dn}class H1 extends Error{constructor(){super("The YouTube player did not become ready in time."),this.name="YouTubePlayerTimeoutError"}}const q1=-1,W1=0,Y1=1,K1=2,X1=3,G1=5,J1=15e3,Z1=500,Q1=6e3,Bn=-2;class tv{constructor(e,s){this._loadCount=0,this._active=!1,this._ended=!1,this._lastState=Bn,this._lastDuration=0,this._volume={volume:1,muted:!1},this._deps=e,this._events=s}async load(e,s=0){const r=++this._loadCount;this._active=!0,this._ended=!1,this._lastState=Bn,this._lastDuration=0,this._stopPolling(),this._clearStall(),this._deps.surface.show();let i;try{i=await this._ensurePlayer(e,s)}catch(o){X.warn("YouTube player could not start",{reason:o instanceof Error?o.name:String(o)}),r===this._loadCount&&this._events.failed("playback-failed");return}if(r!==this._loadCount){this._active||i.stopVideo();return}const n=this._initialId;this._initialId=void 0,n!==e&&i.loadVideoById(e,s),this._applyVolume(i),this._stall=setTimeout(()=>this._handleStall(r),Q1)}play(){!this._player||!this._active||(this._ended&&this._player.seekTo(0,!0),this._player.playVideo())}pause(){this._player?.pauseVideo()}seek(e){!this._player||!this._active||(this._player.seekTo(Math.max(0,e),!0),this._events.positionChanged(Math.max(0,e)))}setVolume(e,s){this._volume={volume:e,muted:s},this._player&&this._applyVolume(this._player)}stop(){this._loadCount+=1,this._active=!1,this._stopPolling(),this._clearStall(),this._player?.stopVideo(),this._deps.surface.hide()}_ensurePlayer(e,s){return this._creating||(this._initialId=e,this._creating=this._create(e,s),this._creating.catch(()=>{this._creating=void 0,this._initialId=void 0})),this._creating}async _create(e,s){const r=await this._deps.loadApi(),i=this._deps.surface.createFrame(e,s);return await new Promise((n,o)=>{const a=setTimeout(()=>o(new H1),J1),l=new r.Player(i,{events:{onReady:()=>{clearTimeout(a),this._player=l,n(l)},onStateChange:d=>this._handleState(d.data),onError:d=>this._handleError(d.data)}})})}_handleState(e){if(this._active)switch(this._lastState=e,e){case Y1:this._clearStall(),this._ended=!1,this._events.statusChanged("playing"),this._startPolling();break;case X1:this._events.statusChanged("loading");break;case K1:case G1:this._clearStall(),this._stopPolling(),this._sample(),this._events.statusChanged("paused");break;case W1:this._clearStall(),this._stopPolling(),this._ended=!0,this._sample(),this._events.statusChanged("ended");break}}_handleError(e){this._active&&(this._stopPolling(),this._clearStall(),this._events.failed(ev(e)))}_handleStall(e){e!==this._loadCount||!this._active||(this._lastState===q1||this._lastState===Bn)&&this._events.statusChanged("paused")}_startPolling(){this._poll===void 0&&(this._poll=setInterval(()=>this._sample(),Z1),this._sample())}_stopPolling(){clearInterval(this._poll),this._poll=void 0}_clearStall(){clearTimeout(this._stall),this._stall=void 0}_sample(){const e=this._player;if(!e||!this._active)return;this._events.positionChanged(e.getCurrentTime());const s=e.getDuration();s>0&&s!==this._lastDuration&&(this._lastDuration=s,this._events.durationChanged(s))}_applyVolume(e){e.setVolume(Math.round(Math.min(1,Math.max(0,this._volume.volume))*100)),this._volume.muted?e.mute():e.unMute()}}function ev(t){switch(t){case 2:case 100:return"unavailable";case 101:case 150:case 153:return"embedding-blocked";default:return"playback-failed"}}class Qi extends Error{constructor(){super("initPlayer() must run before the player is used."),this.name="PlayerNotInitialisedError"}}let ko,So,Lo,Ao;function sv(t,e,s){const r=new Audio;r.preload="auto",ko=new T1(r,t,e,(n,o)=>z1(r,n,o)),So=new F1({getStreamUrl:n=>ye("dropbox").getStreamUrl(n),now:()=>Date.now()});const i=V1();Ao=i.dock,Lo=new tv({loadApi:U1,surface:i.surface},s)}function tt(){if(!ko)throw new Qi;return ko}function tn(){if(!So)throw new Qi;return So}function wt(){if(!Lo)throw new Qi;return Lo}function ls(){if(!Ao)throw new Qi;return Ao}const Ku={volume:.8,muted:!1};async function Xu(t){return Gu(await t.get("settings","volume"))??Ku}function Gu(t){if(typeof t!="object"||t===null)return;const{volume:e,muted:s}=t;return typeof e=="number"&&e>=0&&e<=1&&typeof s=="boolean"?{volume:e,muted:s}:void 0}async function Ca(t,e){await t.put("settings",{volume:e.volume,muted:e.muted},"volume")}const jr="dropbox:",Ur="radio:",Hr="youtube:";function _t(t){return`${jr}${t}`}function en(t){return`${Ur}${t}`}function $a(t){return`${Hr}${t}`}function G(t){if(t.startsWith(jr)&&t.length>jr.length)return{kind:"track",source:"dropbox",id:t.slice(jr.length)};if(t.startsWith(Ur)&&t.length>Ur.length)return{kind:"station",id:t.slice(Ur.length)};if(t.startsWith(Hr)&&t.length>Hr.length)return{kind:"video",id:t.slice(Hr.length)}}function js(t){return G(t)?.kind==="station"}const rv=[1e3,3e3,8e3],iv=2e4;function nv(t){return rv[t]}function ka(t){if(t.album)return t.year===void 0?t.album:`${t.album} (${t.year})`}function Sa(t){return[t.artist,ka(t)].filter(Boolean).join(" — ")||t.folder.slice(t.folder.lastIndexOf("/")+1)}function ov(t){let e=2166136261;for(let s=0;s<t.length;s++)e^=t.charCodeAt(s),e=Math.imul(e,16777619);return(e>>>0)%360}let vc;function hr(t){try{return vc??=new Intl.DisplayNames(void 0,{type:"region"}),vc.of(t)??t}catch(e){if(e instanceof RangeError)return t;throw e}}function Gs(t){let e;try{e=new URL(t.trim())}catch(s){if(s instanceof TypeError)return;throw s}return e.protocol==="http:"||e.protocol==="https:"?e:void 0}function Eo(t){return t.pathname.toLowerCase().endsWith(".m3u8")}function av(t){return t.hostname.replace(/^www\./,"")}function lv(t){const e=Gs(t);return e?e.host:t}const cv=2;function dv(t){return t.source==="link"?lv(t.streams[0]):[t.country&&hr(t.country),t.tags.slice(0,cv).join(", ")].filter(Boolean).join(" · ")}function uv({codec:t,bitrate:e}){return[t,e].filter(Boolean).join(" ")||void 0}function La(t,e){return{ref:en(t.id),id:t.id,name:t.name,streams:t.streams,isHls:t.isHls,source:t.source,kept:e,subtitle:dv(t),format:uv(t),country:t.country,tags:t.tags}}function Ju(t){return`https://www.youtube.com/watch?v=${t}`}function Zu(t){return`https://i.ytimg.com/vi/${t}/mqdefault.jpg`}function hv(t){return{ref:$a(t.id),id:t.id,title:t.title,artist:t.artist,channel:t.channel,subtitle:[t.artist??t.channel,"YouTube"].filter(Boolean).join(" · "),thumbnail:Zu(t.id),watchUrl:Ju(t.id)}}const pr=W([t=>t.radio.stations],t=>t.map(e=>La(e,!0))),Qu=W([t=>t.radio.found,pr],(t,e)=>{const s=new Map;for(const r of Object.values(t)){const i=La(r,!1);s.set(i.ref,i)}for(const r of e)s.set(r.ref,r);return s}),$s=W([t=>t.videos.videos],t=>t.map(hv).reverse()),th=W([t=>t.library.tracks.entities,Qu,$s],(t,e,s)=>{const r=new Map(s.map(i=>[i.ref,i]));return i=>{const n=G(i);switch(n?.kind){case"track":{const o=t[n.id];return o&&{kind:"track",track:o}}case"video":{const o=r.get(i);return o&&{kind:"video",video:o}}case"station":{const o=e.get(i);return o&&{kind:"station",station:o}}default:return}}});function pt(t,e){const s=G(e);if(!s)return{available:!1,ref:e,reason:"not-in-library"};if(s.kind==="video"){const i=$s(t).find(n=>n.id===s.id);return i?{available:!0,ref:e,kind:"video",video:i}:{available:!1,ref:e,reason:"video-removed"}}if(s.kind==="track"){const i=t.library.tracks.entities[s.id];if(i)return{available:!0,ref:e,kind:"track",track:i};const{status:n}=t.connection;if(n==="restoring")return{available:!1,ref:e,reason:"loading"};if(n!=="connected")return{available:!1,ref:e,reason:"not-connected"};switch(t.library.scan.status){case"done":return{available:!1,ref:e,reason:"not-in-library"};case"error":return{available:!1,ref:e,reason:"load-failed"};default:return{available:!1,ref:e,reason:"loading"}}}const r=Qu(t).get(e);return r?{available:!0,ref:e,kind:"station",station:r}:{available:!1,ref:e,reason:"station-removed"}}function pv(t){switch(t.kind){case"track":return t.track.title;case"station":return t.station.name;case"video":return t.video.title}}function Aa(t){if(t.available)return t.kind==="track"?{kind:"track",title:t.track.title,subtitle:Sa(t.track)}:t.kind==="video"?{kind:"video",title:t.video.title,subtitle:t.video.subtitle}:{kind:"station",title:t.station.name,subtitle:t.station.subtitle}}function Js(t,e){const s=pt(t,e);return s.available&&s.kind==="station"?s.station:void 0}function Ea(t,e){const s=pt(t,e);return s.available&&s.kind==="video"?s.video:void 0}const fv={stations:[],found:{},played:[],failed:[],checking:[]};function Nn(t,e){return t.filter(s=>s!==e)}function Vn(t,e){return t.includes(e)?t:[...t,e]}const eh=mt({name:"radio",initialState:fv,reducers:{stationsRestored(t,e){t.stations=e.payload},stationsSynced(t,e){t.stations=e.payload},stationKept(t,e){const s=e.payload;t.stations.some(i=>i.id===s.id||s.directoryId!==void 0&&i.directoryId===s.directoryId)||t.stations.push(s),t.failed=Nn(t.failed,s.id)},stationAdded:{reducer(t,e){t.stations.push(e.payload)},prepare:({name:t,streamUrl:e,isHls:s})=>({payload:{id:Yi(),name:t,streams:[e],isHls:s,source:"link",tags:[],addedAt:Date.now()}})},stationRemoved(t,e){t.stations=t.stations.filter(s=>s.id!==e.payload),delete t.found[e.payload]},directoryStationsFound(t,e){for(const s of e.payload)t.found[s.id]=s},stationPlayed(t,e){t.played=Vn(t.played,e.payload),t.failed=Nn(t.failed,e.payload)},stationFailed(t,e){t.failed=Vn(t.failed,e.payload)},stationCheckStarted(t,e){t.checking=Vn(t.checking,e.payload)},stationCheckEnded(t,e){t.checking=Nn(t.checking,e.payload)}}}),{stationsRestored:sh,stationsSynced:rh,stationKept:wc,stationAdded:ih,stationRemoved:Ta,directoryStationsFound:yc,stationPlayed:mv,stationFailed:nh,stationCheckStarted:gv,stationCheckEnded:vv}=eh.actions,wv=eh.reducer;function Ra(t,e){return t.radio.stations.find(s=>s.id===e)}function yv(t,e){const s=G(e);return s?.kind==="station"&&Ra(t,s.id)!==void 0}function Pa(t,e){return t.radio.checking.includes(e)?"checking":t.radio.failed.includes(e)?"failed":void 0}const bv={videos:[]},oh=mt({name:"videos",initialState:bv,reducers:{videosRestored(t,e){t.videos=e.payload},videosSynced(t,e){t.videos=e.payload},videoAdded:{reducer(t,e){t.videos.some(s=>s.id===e.payload.id)||t.videos.push(e.payload)},prepare:t=>({payload:{...t,addedAt:Date.now()}})},videoRemoved(t,e){t.videos=t.videos.filter(s=>s.id!==e.payload)}}}),{videosRestored:ah,videosSynced:lh,videoAdded:ch,videoRemoved:Ma}=oh.actions,_v=oh.reducer,qr={status:"idle",position:0,volume:.8,muted:!1,retried:!1,stationReconnects:0},zt=U("player/play",async({trackId:t,startAt:e},{getState:s,dispatch:r,rejectWithValue:i,requestId:n})=>{const o=s().library.tracks.entities[t];if(!o)return i("unexpected");let a;try{a=await tn().resolvePlaybackUrl(o)}catch(l){const d=Cs("Getting a stream link",l);return d==="auth-revoked"&&r(Ft(d)),i(d)}s().player.currentTrackId!==t||s().player.currentStart!==n||(xa(o),await tt().load(a,e))}),Et=U("player/playStation",async({ref:t,retry:e},{getState:s,rejectWithValue:r})=>{const i=Js(s(),t);if(!i)return r("unexpected");const n=e?s().player.stationReconnects%i.streams.length:0;xa({title:i.name,artist:"Live radio"}),await tt().loadStream(i.streams[n],i.isHls)}),je=U("player/playVideo",async({ref:t,startAt:e},{getState:s,rejectWithValue:r})=>{const i=Ea(s(),t);if(!i)return r("unexpected");s().player.currentVideoRef===t&&(tt().stop(),xa({title:i.title,artist:i.artist??i.channel}),await wt().load(i.id,e))}),hi=U("player/playItem",async({ref:t,context:e},{dispatch:s})=>{const r=G(t);r?.kind==="track"?await s(zt({trackId:r.id,context:e})):r?.kind==="station"?await s(Et({ref:t,context:e})):r?.kind==="video"&&await s(je({ref:t,context:e}))});function dh(t){const{status:e,startingFrom:s,currentStationRef:r,stationReconnects:i}=t.player;return e==="loading"&&(s!==void 0||r!==void 0&&i>0)}const sn=U("player/giveUpStart",async(t,{getState:e})=>{e().player.currentVideoRef?wt().stop():tt().stop()}),rn=U("player/toggle",async(t,{getState:e,dispatch:s})=>{const{currentTrackId:r,currentStationRef:i,currentVideoRef:n,status:o,position:a}=e().player;if(dh(e())){await s(sn());return}if(n){o==="playing"||o==="loading"?wt().pause():o==="error"||o==="idle"?await s(je({ref:n,startAt:a})):wt().play();return}if(i){o==="playing"||o==="loading"?tt().pause():await s(Et({ref:i}));return}r&&(o==="error"||o==="idle"?await s(zt({trackId:r,startAt:a})):await tt().toggle())}),uh=U("player/pause",async(t,{getState:e,dispatch:s})=>{dh(e())?await s(sn()):e().player.currentVideoRef?wt().pause():tt().pause()}),hh=U("player/resume",async(t,{getState:e,dispatch:s})=>{const{currentStationRef:r,currentVideoRef:i,status:n}=e().player;n==="idle"?await s(rn()):i?wt().play():r?await s(Et({ref:r})):await tt().play()}),pi=U("player/seek",async(t,{getState:e,dispatch:s})=>{const{currentStationRef:r,currentVideoRef:i,status:n}=e().player;r||(n==="idle"?s(Wr(t)):i?wt().seek(t):tt().seek(t))}),ph=U("player/setVolume",async t=>{tt().setVolume(t),At("The volume",e=>Ca(e,{volume:t,muted:!1}))}),fh=U("player/toggleMute",async(t,{getState:e})=>{const{muted:s}=e().player;tt().setMuted(!s),At("The volume",async r=>Ca(r,{volume:(await Xu(r)).volume,muted:!s}))}),jn=U("player/recover",async(t,{getState:e,dispatch:s})=>{const{currentTrackId:r,currentStationRef:i,position:n,retried:o}=e().player;if(i){await s(xv(i));return}if(r){if(o){s(gh());return}tn().invalidate(r),await s(zt({trackId:r,startAt:n,retry:!0}))}}),xv=U("player/reconnectStation",async(t,{getState:e,dispatch:s})=>{const r=e().player.stationReconnects,i=nv(r);if(i===void 0){tt().stop(),s(gh());return}s(Ro()),await new Promise(o=>setTimeout(o,i));const n=e().player;n.currentStationRef!==t||n.status!=="loading"||n.stationReconnects!==r+1||await s(Et({ref:t,retry:!0}))});function Un(t,e){e===null?t.context=void 0:e!==void 0&&(t.context=e)}function Hn(t){if(!(t.currentStationRef!==void 0||t.currentVideoRef!==void 0))return{...qr,volume:t.volume,muted:t.muted}}const mh=mt({name:"player",initialState:qr,reducers:{playbackStatusChanged(t,e){t.status=e.payload,e.payload==="playing"&&(t.startingFrom=void 0,t.error=void 0,t.retried=!1,t.stationReconnects=0)},positionChanged(t,e){t.position=e.payload},durationChanged(t,e){e.payload.trackId===t.currentTrackId&&(t.duration=e.payload.seconds)},volumeChanged(t,e){t.volume=e.payload.volume,t.muted=e.payload.muted},playbackFailed(t){t.status="error",t.error="playback-failed"},itemDurationChanged(t,e){t.currentVideoRef!==void 0&&(t.duration=e.payload)},videoFailed(t,e){t.status="error",t.error=e.payload},stationReconnecting(t){t.status="loading",t.error=void 0,t.stationReconnects+=1},playerRestored(t,e){const{ref:s,context:r,position:i,duration:n}=e.payload,o=G(s);o&&(o.kind==="track"?t.currentTrackId=o.id:o.kind==="station"?t.currentStationRef=s:t.currentVideoRef=s,t.context=r,t.status="idle",t.position=i,t.duration=n)}},extraReducers:t=>{t.addCase(zt.pending,(e,s)=>{const{trackId:r,startAt:i,retry:n,context:o}=s.meta.arg;e.startingFrom=i??0,e.currentStart=s.meta.requestId,r!==e.currentTrackId&&(e.duration=void 0),e.currentTrackId=r,e.currentStationRef=void 0,e.currentVideoRef=void 0,Un(e,o),e.status="loading",e.position=i??0,e.error=void 0,e.retried=n??!1,e.stationReconnects=0}).addCase(zt.rejected,(e,s)=>{s.meta.arg.trackId!==e.currentTrackId||s.meta.requestId!==e.currentStart||(e.status="error",e.error=s.payload??"unexpected")}).addCase(Et.pending,(e,s)=>{const{ref:r,retry:i,context:n}=s.meta.arg;e.startingFrom=0,e.currentStart=s.meta.requestId,e.currentStationRef=r,e.currentTrackId=void 0,e.currentVideoRef=void 0,Un(e,n),e.status="loading",e.position=0,e.duration=void 0,e.error=void 0,e.retried=!1,i||(e.stationReconnects=0)}).addCase(Et.rejected,(e,s)=>{s.meta.arg.ref===e.currentStationRef&&(e.status="error",e.error=s.payload??"unexpected")}).addCase(sn.pending,e=>{e.status="idle",e.startingFrom!==void 0&&(e.position=e.startingFrom),e.startingFrom=void 0,e.currentStart=void 0}).addCase(je.pending,(e,s)=>{const{ref:r,startAt:i,context:n}=s.meta.arg;e.startingFrom=i??0,e.currentStart=s.meta.requestId,e.currentVideoRef=r,e.currentTrackId=void 0,e.currentStationRef=void 0,Un(e,n),e.status="loading",e.position=i??0,e.duration=void 0,e.error=void 0,e.retried=!1,e.stationReconnects=0}).addCase(je.rejected,(e,s)=>{s.meta.arg.ref===e.currentVideoRef&&(e.status="error",e.error=s.payload??"unexpected")}).addCase(Ma,(e,s)=>$a(s.payload)===e.currentVideoRef?{...qr,volume:e.volume,muted:e.muted}:void 0).addCase(Ta,(e,s)=>en(s.payload)===e.currentStationRef?{...qr,volume:e.volume,muted:e.muted}:void 0).addCase(lt.fulfilled,Hn).addCase(lt.rejected,Hn).addCase(Ft,Hn)}}),{playbackStatusChanged:Le,positionChanged:Wr,durationChanged:To,volumeChanged:qn,playbackFailed:gh,stationReconnecting:Ro,itemDurationChanged:Cv,videoFailed:$v,playerRestored:kv}=mh.actions,Sv=mh.reducer;function ks(t){return t.player}function Oa(t){return t.player.currentTrackId}function Ss(t){return t.player.status}function Ls(t){const e=t.player.currentTrackId;return e===void 0?void 0:t.library.tracks.entities[e]}function Lv(t){const{currentTrackId:e}=t.player;if(e===void 0||t.library.tracks.entities[e])return!1;const s=Dt(t),{status:r}=t.library.scan;return s!=="disconnected"&&s!=="error"&&(r==="idle"||r==="scanning")}function vh(t){return t.player.currentStationRef}function wh(t){const e=t.player.currentStationRef;return e===void 0?void 0:Js(t,e)}function Av(t){return t.player.currentVideoRef}function yh(t){const e=t.player.currentVideoRef;return e===void 0?void 0:Ea(t,e)}function bh(t){const{currentTrackId:e,currentStationRef:s,currentVideoRef:r}=t.player;return e!==void 0||s!==void 0||r!==void 0}const Ev=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"}),fi=cg({sortComparer:(t,e)=>Ev.compare(t.path,e.path)}),Ar={tracks:fi.getInitialState(),scan:{status:"idle",listed:0},tags:{}},Wt=U("library/scan",async(t,{dispatch:e,rejectWithValue:s})=>{const r=[];try{await ye("dropbox").listAudioFiles(i=>{const n=i.map($1);for(const o of n)r.push(o.id);e(xh(n))})}catch(i){const n=Cs(`Listing the ${Te} folder`,i);return n==="auth-revoked"&&e(Ft(n)),s(n)}return r},{condition:(t,{getState:e})=>e().library.scan.status!=="scanning"}),Zs=U("library/ensureListed",async(t,{dispatch:e})=>{await e(Wt())},{condition:(t,{getState:e})=>e().library.scan.status==="idle"}),_h=mt({name:"library",initialState:Ar,reducers:{tracksListed(t,e){const s=e.payload.filter(r=>t.tracks.entities[r.id]?.rev!==r.rev);fi.setMany(t.tracks,s),t.scan.listed+=e.payload.length},tagsRead(t,e){let s=0,r;for(const{id:i,rev:n,outcome:o}of e.payload){const a=t.tracks.entities[i];a?.rev===n&&(k1(a,o),s++,o.status==="failed"&&(r=o.reason??"unexpected"))}s>0&&(t.tags.error=r)},tagRetryRequested(t){for(const e of Object.values(t.tracks.entities))e.tagStatus==="failed"&&(e.tagStatus="pending");t.tags.error=void 0}},extraReducers:t=>{t.addCase(Wt.pending,e=>{e.scan={status:"scanning",listed:0}}).addCase(Wt.fulfilled,(e,s)=>{const r=new Set(s.payload);fi.removeMany(e.tracks,e.tracks.ids.filter(i=>!r.has(i))),e.scan.status="done"}).addCase(Wt.rejected,(e,s)=>{e.scan.status="error",e.scan.error=s.payload??"unexpected"}).addCase(To,(e,s)=>{const r=e.tracks.entities[s.payload.trackId];r&&(r.durationSec=s.payload.seconds)}).addCase(lt.fulfilled,()=>Ar).addCase(lt.rejected,()=>Ar).addCase(Ft,()=>Ar)}}),{tracksListed:xh,tagsRead:Ch,tagRetryRequested:Po}=_h.actions,Tv=_h.reducer,$h=fi.getSelectors(t=>t.library.tracks),fs=$h.selectAll,Rv=$h.selectTotal;function nn(t){return t.library.scan}function Pv(t){return t.library.tags.error}const kh=W([fs],t=>{let e=0,s=0;for(const r of t)r.tagStatus==="pending"?e++:r.tagStatus==="failed"&&s++;return{total:t.length,pending:e,failed:s}}),za=W([fs],t=>w1(t)),Kt="favorites";function fr(){return{id:Kt,name:"Favorites",createdAt:0,entries:[]}}function It(t){return t.id===Kt}function Yt(t,e){return t.entries.some(s=>s.ref===e)}function Mv(t,e){return Yt(t,e.ref)?!1:(It(t)?t.entries.unshift(e):t.entries.push(e),!0)}function Ov(t,e){const s=t.entries.findIndex(r=>r.ref===e);return s===-1?!1:(t.entries.splice(s,1),!0)}function Sh(t){const e={tracks:0,videos:0,stations:0};for(const s of t.entries){const{kind:r}=s.snapshot;r==="station"?e.stations++:r==="video"?e.videos++:e.tracks++}return e}function Ia(t){const{tracks:e,videos:s,stations:r}=Sh(t),i=[];return e>0&&i.push(`${e.toLocaleString()} ${e===1?"track":"tracks"}`),s>0&&i.push(`${s.toLocaleString()} ${s===1?"video":"videos"}`),r>0&&i.push(`${r.toLocaleString()} ${r===1?"station":"stations"}`),i.length>0?i.join(" · "):"Empty"}function Lh(t){return ue(t).replace(/\s+/g," ").trim()}function on(t){return(t.artist?Lh(t.artist):"")||void 0}function Ah(t){return Lh(t.album??t.folder.slice(t.folder.lastIndexOf("/")+1))}const Eh=new Intl.Collator(void 0,{numeric:!0,sensitivity:"base"});function zv(t,e,s){const r=new Map;for(const n of t){if(on(n)!==e)continue;const o=Ah(n);let a=r.get(o);a||(a={key:o,name:n.album??n.folder.slice(n.folder.lastIndexOf("/")+1),tracks:[]},r.set(o,a)),a.tracks.push(n),n.year!==void 0&&(a.year===void 0||n.year>a.year)&&(a.year=n.year)}const i=[...r.values()];for(const n of i)n.tracks.sort((o,a)=>Eh.compare(o.folderKey,a.folderKey)||Wu(o,a));return i.sort((n,o)=>{const a=n.key===s,l=o.key===s;return a!==l?a?-1:1:Iv(n,o)})}function Iv(t,e){return t.year!==e.year?t.year===void 0?1:e.year===void 0?-1:e.year-t.year:Eh.compare(t.name,e.name)}function Fv(t){const e=t.pathname.toLowerCase();return e.endsWith(".pls")||e.endsWith(".m3u")}function Dv(t){return t.includes("#EXT-X-")}function Bv(t,e){for(const s of t.split(/\r?\n/)){const r=s.trim();if(!r||r.startsWith("#")||r.startsWith("["))continue;const i=/^File\d+\s*=\s*(.+)$/i.exec(r);if(!i&&/^[A-Za-z]+\d*\s*=/.test(r))continue;const n=Nv(i?i[1]:r,e);if(n)return n}}function Nv(t,e){let s;try{s=new URL(t.trim(),e)}catch(r){if(r instanceof TypeError)return;throw r}return s.protocol==="http:"||s.protocol==="https:"?s:void 0}async function Th(t,e){const s=Gs(t);if(!s)return{ok:!1,reason:"invalid-url"};let r=s,i=Eo(s);if(Fv(s)){let n;try{n=await e.fetchText(s.href)}catch{return{ok:!1,reason:"playlist-unreadable"}}if(Dv(n))i=!0;else{const o=Bv(n,s);if(!o)return{ok:!1,reason:"playlist-empty"};r=o,i=Eo(o)}}if(e.secureContext&&r.protocol==="http:"){const n=new URL(r.href);return n.protocol="https:",await e.probe(n.href,i)?{ok:!0,streamUrl:n.href,isHls:i}:{ok:!1,reason:"insecure"}}return await e.probe(r.href,i)?{ok:!0,streamUrl:r.href,isHls:i}:{ok:!1,reason:"unplayable",stream:{streamUrl:r.href,isHls:i}}}const Rh=12e3,Vv="application/vnd.apple.mpegurl";class jv extends Error{constructor(e){super(`Fetching the playlist file failed with HTTP ${e}.`),this.status=e,this.name="PlaylistFetchError"}}function Ph(){return{fetchText:Uv,probe:Hv,secureContext:location.protocol==="https:"}}async function Uv(t){const e=await fetch(t);if(!e.ok)throw new jv(e.status);return e.text()}async function Hv(t,e){if(e&&new Audio().canPlayType(Vv)==="")return qv(t);const s=new Audio;s.muted=!0,s.preload="metadata";try{return await new Promise(r=>{const i=setTimeout(()=>r(!1),Rh),n=o=>()=>{clearTimeout(i),r(o)};s.addEventListener("loadedmetadata",n(!0),{once:!0}),s.addEventListener("error",n(!1),{once:!0}),s.src=t})}finally{s.removeAttribute("src"),s.load()}}async function qv(t){try{return(await fetch(t,{signal:AbortSignal.timeout(Rh)})).ok}catch{return!1}}const Wn=new Map,Mh=U("radio/keepStation",async(t,{getState:e,dispatch:s})=>{const r=G(t);if(r?.kind!=="station")return!1;const{id:i}=r;if(Ra(e(),i))return!0;const n=e().radio.found[i];if(!n)return!1;if(e().radio.played.includes(i))return s(wc({...n,addedAt:Date.now()})),!0;const o=Wn.get(i);if(o)return o;const a=(async()=>{s(gv(i));try{const l=await Th(n.streams[0],Ph());return l.ok?(s(wc({...n,streams:[l.streamUrl,...n.streams.slice(1)],isHls:l.isHls,addedAt:Date.now()})),!0):(s(nh(i)),!1)}finally{s(vv(i)),Wn.delete(i)}})();return Wn.set(i,a),a}),Wv={playlists:[fr()]},Fa=80,Oh=mt({name:"playlists",initialState:Wv,reducers:{playlistsRestored(t,e){const s=e.payload.find(r=>r.id===Kt)??fr();t.playlists=[s,...e.payload.filter(r=>r!==s)]},playlistsSynced(t,e){t.playlists=e.payload},playlistCreated(t,e){t.playlists.some(s=>s.id===e.payload.id)||t.playlists.push(e.payload)},playlistRenamed(t,e){const s=t.playlists.find(i=>i.id===e.payload.id),r=e.payload.name.trim().slice(0,Fa);s&&!It(s)&&r&&(s.name=r)},playlistDeleted(t,e){t.playlists=t.playlists.filter(s=>s.id!==e.payload||It(s))},entryAdded(t,e){const s=t.playlists.find(r=>r.id===e.payload.playlistId);s&&Mv(s,e.payload.entry)},entryRemoved(t,e){const s=t.playlists.find(r=>r.id===e.payload.playlistId);s&&Ov(s,e.payload.ref)},snapshotsRefreshed(t,e){const s=new Map(e.payload.map(({ref:r,snapshot:i})=>[r,i]));for(const r of t.playlists)for(const i of r.entries){const n=s.get(i.ref);n&&!Zv(i.snapshot,n)&&(i.snapshot=n)}}}}),{playlistsRestored:zh,playlistsSynced:Ih,playlistCreated:Yv,playlistRenamed:Kv,playlistDeleted:Xv,entryAdded:Gv,entryRemoved:Fh,snapshotsRefreshed:Dh}=Oh.actions,Jv=Oh.reducer;function Zv(t,e){return t.kind===e.kind&&t.title===e.title&&t.subtitle===e.subtitle}async function Bh(t,e){return!js(t)||e(Mh(t)).unwrap()}const Nh=U("playlists/toggleItem",async({playlistId:t,ref:e},{getState:s,dispatch:r})=>{const i=Xt(s(),t);if(!i)return;if(Yt(i,e)){r(Fh({playlistId:t,ref:e}));return}if(!await Bh(e,r))return;const n=Xt(s(),t);if(!n||Yt(n,e))return;const o=Aa(pt(s(),e));o&&r(Gv({playlistId:t,entry:{ref:e,addedAt:Date.now(),snapshot:o}}))});function Vh(t){return Nh({playlistId:Kt,ref:t})}const Qv=U("playlists/create",async({name:t,ref:e},{getState:s,dispatch:r})=>{const i=t.trim().slice(0,Fa);if(!i)return;const n=[],a=e!==void 0&&await Bh(e,r)?Aa(pt(s(),e)):void 0;e!==void 0&&a&&n.push({ref:e,addedAt:Date.now(),snapshot:a});const l=Yi();return r(Yv({id:l,name:i,createdAt:Date.now(),entries:n})),l});function As(t){return t.playlists.playlists}function Xt(t,e){return e===void 0?void 0:t.playlists.playlists.find(s=>s.id===e)}function jh(t){return Xt(t,Kt)??t.playlists.playlists[0]}const Uh=W([jh],t=>new Set(t.entries.map(e=>e.ref)));function tw(t){const e=new Set,s=[];for(const r of t.playlists.playlists)for(const{ref:i}of r.entries){if(e.has(i))continue;e.add(i);const n=Aa(pt(t,i));n&&s.push({ref:i,snapshot:n})}return s}const Qs=1e3;function ew(t,e){const s=t.at(-1),r=s?Math.max(e.playedAt,s.playedAt+1):e.playedAt;return[...t,{ref:e.ref,playedAt:r}].slice(-Qs)}async function sw(t){return(await t.getAll("plays")).flatMap(s=>Hh(s)??[]).slice(-Qs)}function Hh(t){if(typeof t!="object"||t===null)return;const{ref:e,playedAt:s}=t;if(!(typeof e!="string"||G(e)===void 0||typeof s!="number"||!Number.isFinite(s)))return{ref:e,playedAt:s}}function rw(t,e,s){return Zi(t,"plays",e,s,r=>r.playedAt)}const iw={plays:[]},qh=mt({name:"recent",initialState:iw,reducers:{playsRestored(t,e){t.plays=e.payload},playsSynced(t,e){t.plays=e.payload},listeningStarted(t,e){t.current={...e.payload,counted:!1}},playCounted(t){const{current:e}=t;!e||e.counted||(t.plays=ew(t.plays,{ref:e.ref,playedAt:e.startedAt}),e.startedAt=t.plays[t.plays.length-1].playedAt,e.counted=!0)},recentCleared(t){t.plays=[]}},extraReducers:t=>{const e=s=>{const r=s.current&&G(s.current.ref)?.kind;s.current&&r!=="station"&&r!=="video"&&(s.current=void 0)};t.addCase(lt.fulfilled,e).addCase(lt.rejected,e).addCase(Ft,e)}}),{playsRestored:Wh,playsSynced:Yh,listeningStarted:nw,playCounted:ow,recentCleared:Kh}=qh.actions,aw=qh.reducer;function bc(t){return`${t.playedAt}:${t.ref}`}const Da=W([t=>t.recent.plays,t=>t.recent.current,th],(t,e,s)=>{const r=e&&!e.counted?e:void 0,i=new Map;for(const a of t)js(a.ref)&&i.set(a.ref,a.playedAt);r&&js(r.ref)&&i.set(r.ref,r.startedAt);const n=[];for(const a of t){if(js(a.ref)&&i.get(a.ref)!==a.playedAt)continue;const l=s(a.ref);if(!l)continue;const d=e?.counted===!0&&e.startedAt===a.playedAt&&e.ref===a.ref;n.push({key:bc(a),ref:a.ref,playedAt:a.playedAt,current:d,...l})}const o=r&&s(r.ref);return r&&o&&n.push({key:bc({ref:r.ref,playedAt:r.startedAt}),ref:r.ref,playedAt:r.startedAt,current:!0,...o}),n});function Xh(t){return t.recent.plays.length>0&&t.connection.status==="connected"&&t.library.scan.status!=="done"}function Gh(t){return t.recent.plays.length}const Ue=[],be=W([Ls,yh,wh],(t,e,s)=>t?{kind:"track",track:t}:e?{kind:"video",video:e}:s&&{kind:"station",station:s});function lw(t){switch(t.kind){case"track":return _t(t.track.id);case"video":return t.video.ref;case"station":return t.station.ref}}const cw=W([Ls],t=>t&&on(t)),dw=W([Ls],t=>t&&Ah(t)),uw=W([za,t=>Ls(t)?.folderKey],(t,e)=>e===void 0?Ue:t.nodes.get(e)?.tracks??Ue),hw=W([fs,cw,dw],(t,e,s)=>e===void 0?Ue:zv(t,e,s??"")),pw=W([$s,be],(t,e)=>e?.kind==="video"?t.filter(s=>s.channel===e.video.channel&&s.ref!==e.video.ref):Ue),fw=W([As,be],(t,e)=>{if(!e)return Ue;const s=lw(e);return t.filter(r=>!It(r)&&Yt(r,s))});function Jh(t,e){switch(t.by){case"artist":return(e.kind==="track"?on(e.track):void 0)===t.key;case"channel":return e.kind==="video"&&e.video.channel===t.key;case"country":return e.kind==="station"&&e.station.country===t.key;case"stations":return e.kind==="station"}}function mw(t){const e=on({artist:t});return e===void 0||t===void 0?void 0:{by:"artist",key:e,label:t}}function Zh(t){switch(t.kind){case"track":return mw(t.track.artist);case"video":return{by:"channel",key:t.video.channel,label:t.video.channel};case"station":return}}const Qh=W([be],t=>{if(t?.kind!=="station")return t&&Zh(t);const{country:e}=t.station;return e===void 0?void 0:{by:"country",key:e,label:hr(e)}}),tp=W([be],t=>t?.kind==="station"?{by:"stations",label:"Stations"}:t&&Zh(t)),gw=W([Da,Qh],(t,e)=>e===void 0?Ue:t.filter(s=>Jh(e,s)));function ep(t){return jh(t).entries}const vw=W([ep,tp,th],(t,e,s)=>e===void 0?Ue:t.filter(r=>{const i=s(r.ref);return i!==void 0&&Jh(e,i)})),ww={corner:"bottom",closed:!1},sp=U("playerBox/close",async(t,{getState:e,dispatch:s})=>{const{status:r}=e().player;(r==="playing"||r==="loading")&&await s(uh())}),rp=mt({name:"playerBox",initialState:ww,reducers:{boxCornerRestored(t,e){t.corner=e.payload},boxMoved(t,e){t.corner=e.payload}},extraReducers:t=>{t.addCase(sp.pending,e=>{e.closed=!0}).addCase(Le,(e,s)=>{s.payload==="playing"&&(e.closed=!1)}).addMatcher(vt(zt.pending,Et.pending,je.pending,rn.pending,hh.pending),e=>{e.closed=!1})}}),{boxCornerRestored:ip,boxMoved:Ba}=rp.actions,yw=rp.reducer;function bw(t){return t.playerBox.corner}function _w(t){return!t.playerBox.closed&&be(t)!==void 0}const np=mt({name:"saved",initialState:{restored:!1},reducers:{savedDataRestored(t){t.restored=!0}}}),{savedDataRestored:xw}=np.actions,Cw=np.reducer,$w=t=>t.saved.restored,_c={open:!1,query:""},op=mt({name:"search",initialState:_c,reducers:{searchOpened(t){t.open=!0},searchQueryChanged(t,e){t.query=e.payload},searchClosed(){return _c}}}),{searchOpened:kw,searchQueryChanged:Sw,searchClosed:ap}=op.actions,Lw=op.reducer;function lp(t){return t.search.open}function Aw(t){return t.search.query}const xc={status:"off"},cp=mt({name:"sync",initialState:xc,reducers:{syncStarted:()=>({status:"syncing"}),syncStopped:()=>xc,syncSucceeded:(t,e)=>{t.status!=="off"&&(t.status="synced",t.lastSyncedAt=e.payload)},syncFailed:t=>{t.status!=="off"&&(t.status="failed")}}}),{syncStarted:Ew,syncStopped:Tw,syncSucceeded:Rw,syncFailed:Pw}=cp.actions,Mw=cp.reducer,dp=Rt("sync/requested");function Ow(t){return t.sync}const up=mt({name:"ui",initialState:{},reducers:{sheetOpened(t,e){t.sheet=e.payload},sheetClosed(t){t.sheet=void 0},pageTitleShown(t,e){const{owner:s,text:r,back:i,add:n}=e.payload,o=t.pageTitle;o?.owner===s&&o.text===r&&o.back?.label===i?.label&&o.back?.path===i?.path&&o.add?.label===n?.label&&o.add?.sheet===n?.sheet||(t.pageTitle=e.payload)},pageTitleGone(t,e){t.pageTitle?.owner===e.payload&&(t.pageTitle=void 0)}},extraReducers:t=>{t.addCase(ih,e=>{e.sheet?.kind==="add-station"&&(e.sheet=void 0)}).addCase(ch,e=>{e.sheet?.kind==="add-video"&&(e.sheet=void 0)})}}),{sheetOpened:yt,sheetClosed:le,pageTitleShown:zw,pageTitleGone:Iw}=up.actions,Fw=up.reducer;function Cc(t){return t.ui.sheet}function Dw(t){return t.ui.pageTitle}const w=F0({reducer:{appUpdate:v1,connection:c1,library:Tv,player:Sv,playerBox:yw,playlists:Jv,radio:wv,recent:aw,saved:Cw,search:Lw,sync:Mw,ui:Fw,videos:_v},middleware:t=>t().prepend(at.middleware)}),Bw=1800*1e3;function Nw(){const t=()=>{document.visibilityState==="visible"&&w.dispatch(as())};w.dispatch(as()),document.addEventListener("visibilitychange",t),addEventListener("focus",t),setInterval(t,Bw)}const Mo=128,Vw=new TextDecoder("windows-1252");function Er(t,e,s){const r=t.subarray(e,e+s),i=r.indexOf(0);return Vw.decode(i===-1?r:r.subarray(0,i)).replace(/\s+/g," ").trim()||void 0}function jw(t){if(t.length!==Mo||t[0]!==84||t[1]!==65||t[2]!==71)return;const e=Er(t,3,30),s=Er(t,33,30),r=Er(t,63,30);if(!e&&!s&&!r)return;const i=Number(Er(t,93,4)),n=t[125]===0&&t[126]!==0?t[126]:void 0;return{title:e,artist:s,album:r,year:Number.isInteger(i)&&i>0?i:void 0,trackNo:n}}const Uw=64*1024,Hw=4*1024,qw=2*1024*1024,$c=10,Ww=10,Yw=16;function Kw(t){if(t.length<$c||t[0]!==73||t[1]!==68||t[2]!==51||((t[6]|t[7]|t[8]|t[9])&128)!==0)return;const e=t[6]<<21|t[7]<<14|t[8]<<7|t[9],s=(t[5]&Yw)===0?0:Ww;return $c+e+s}async function Xw(t,e){if(e<=0)return{status:"missing"};let s=await t(0,Math.min(Uw,e));const r=Kw(s);if(r!==void 0){const n=Math.min(r+Hw,e);if(n>qw)return{status:"missing"};s.length<n&&(s=e3(s,await t(s.length,n)))}let i=await Gw(s,r??0,e);if(!t3(i)&&e>=Mo){const n=jw(await t(e-Mo,e));n&&(i={...i,...hp(n)})}return i&&Object.keys(i).length>0?{status:"read",tags:i}:{status:"missing"}}async function Gw(t,e,s){try{const{parseBuffer:r}=await Yu(async()=>{const{parseBuffer:n}=await import("./core-C3I0YdYU.js").then(o=>o.ax);return{parseBuffer:n}},[]),i=await r(t,{mimeType:"audio/mpeg",size:s},{skipCovers:!0,skipPostHeaders:!0});return Jw(i,t.length-e,s-e)}catch{return}}function Jw(t,e,s){const{common:r,format:i}=t,n=Math.floor(Zw(i,e,s));return hp({title:Ds(r.title),artist:Ds(r.artist)??Ds(r.albumartist),album:Ds(r.album),genre:Ds(r.genre?.[0]),trackNo:Qw(r.track.no),year:kc(r.year)??kc(Number(r.date?.slice(0,4))),durationSec:n>0?n:void 0})}function Zw(t,e,s){const{duration:r,bitrate:i,codecProfile:n}=t;if(r===void 0||!Number.isFinite(r))return 0;if(n?.startsWith("V")||!i||i<=0)return r;const o=Math.max(0,e)*8/i;return Math.abs(r-o)<=Math.max(1,o*.05)?Math.max(0,s)*8/i:r}function Ds(t){return t?.replace(/[\u0000-\u001f]+/g," ").replace(/\s+/g," ").trim()||void 0}function Qw(t){return t!=null&&Number.isInteger(t)&&t>0?t:void 0}function kc(t){return t!==void 0&&Number.isInteger(t)&&t>=1e3&&t<=2999?t:void 0}function t3(t){return t!==void 0&&(t.title!==void 0||t.artist!==void 0||t.album!==void 0)}function hp(t){return Object.fromEntries(Object.entries(t).filter(([,e])=>e!==void 0))}function e3(t,e){const s=new Uint8Array(t.length+e.length);return s.set(t),s.set(e,t.length),s}const Sc=2,Yr="tags",s3=1;function cs(t,e){return`${t}:${e}`}function pp(t){return`musicon-tags:${t}`}async function r3(t){const e=await Fu(pp(t),s3,{upgrade(s){s.createObjectStore(Yr)}});return new n3(e)}function i3(t){return Hg(pp(t))}const Lc={get:async()=>new Map,put:async()=>{},retain:async()=>{},close:()=>{}};class n3{constructor(e){this._db=e}async get(e){const s=new Map;if(e.length===0)return s;const r=this._db.transaction(Yr),i=await Promise.all(e.map(n=>r.store.get(n)));return await r.done,e.forEach((n,o)=>{const a=i[o];a?.parser===Sc&&s.set(n,a.outcome)}),s}async put(e){if(e.length===0)return;const s=this._db.transaction(Yr,"readwrite");for(const[r,i]of e){const n={parser:Sc,outcome:i};s.store.put(n,r)}await s.done}async retain(e){const s=this._db.transaction(Yr,"readwrite");for(let r=await s.store.openKeyCursor();r;r=await r.continue())e.has(String(r.key))||s.store.delete(r.key);await s.done}close(){this._db.close()}}class o3{constructor(e){this._waiting=[],this._known=new Set,this._running=0,this._results=[],this._generation=0,this._options=e}get size(){return this._waiting.length+this._running}enqueue(e){for(const s of e){const r=cs(s.id,s.rev);this._known.has(r)||(this._known.add(r),this._waiting.push(s))}this._pump()}prioritize(e){const s=this._waiting.findIndex(r=>r.id===e);s>0&&this._waiting.unshift(...this._waiting.splice(s,1))}reset(){this._generation++,this._waiting.length=0,this._known.clear(),this._results=[],this._running=0,clearTimeout(this._timer),this._timer=void 0}_pump(){for(;this._running<this._options.concurrency;){const e=this._waiting.shift();if(!e)return;this._running++,this._run(e,this._generation)}}async _run(e,s){let r;try{r=await this._options.read(e)}catch(i){r={status:"failed",reason:oe(i)?i.code:"unexpected"}}s===this._generation&&(this._running--,this._known.delete(cs(e.id,e.rev)),this._results.push({id:e.id,rev:e.rev,outcome:r}),this._pump(),this._scheduleFlush())}_scheduleFlush(){if(this._running===0&&this._waiting.length===0){this._flush();return}this._timer??=setTimeout(()=>this._flush(),this._options.flushMs)}_flush(){if(clearTimeout(this._timer),this._timer=void 0,this._results.length===0)return;const e=this._results;this._results=[];try{this._options.deliver(e)}catch(s){X.error("Handing over tag results failed.",{message:s instanceof Error?s.message:String(s)})}}}const a3=4,l3=250;class c3{constructor(e){this._generation=0,this._deps=e,this._queue=new o3({concurrency:a3,flushMs:l3,read:e.read,deliver:s=>{e.deliver(s),this._remember(s)}})}setAccount(e){e!==this._accountId&&(this._drop(),this._accountId=e)}async handleListed(e){if(e.length===0)return;const s=this._generation,i=await(await this._openCache()).get(e.map(a=>cs(a.id,a.rev))).catch(()=>new Map);if(s!==this._generation)return;const n=[],o=[];for(const a of e){const l=i.get(cs(a.id,a.rev));l?n.push({id:a.id,rev:a.rev,outcome:l}):o.push(a)}n.length>0&&this._deps.deliver(n),this._queue.enqueue(o)}prioritize(e){this._queue.prioritize(e)}async prune(e){try{await(await this._openCache()).retain(e)}catch(s){X.warn("Pruning the tag cache failed.",{message:Tr(s)})}}stop(){this._drop()}async forget(){const e=this._accountId;if(this._drop(),this._accountId=void 0,!!e)try{await this._deps.deleteCache(e)}catch(s){X.warn("Deleting the tag cache failed.",{message:Tr(s)})}}_drop(){this._generation++,this._queue.reset();const e=this._cache;this._cache=void 0,e?.then(s=>s.close())}_openCache(){const e=this._accountId;return e?(this._cache??=this._deps.openCache(e).catch(s=>(X.warn("Tags can't be kept between visits: the browser's storage isn't available.",{message:Tr(s)}),Lc)),this._cache):Promise.resolve(Lc)}async _remember(e){const s=[];for(const{id:r,rev:i,outcome:n}of e)n.status!=="failed"&&s.push([cs(r,i),n]);try{await(await this._openCache()).put(s)}catch(r){X.warn("Saving tags to the cache failed.",{message:Tr(r)})}}}function Tr(t){return t instanceof Error?t.message:String(t)}const Ac=new Set;function d3(t,e){Ac.has(t)||(Ac.add(t),X.warn("Reading a file's tags failed; the files that fail the same way are not logged again.",{code:t,message:e instanceof Error?e.message:String(e)}))}async function u3(t){try{return await Xw((e,s)=>ye("dropbox").readRange(t.id,e,s),t.size)}catch(e){const s=oe(e)?e.code:"unexpected";return d3(s,e),s==="auth-revoked"&&w.getState().connection.status==="connected"&&w.dispatch(Ft(s)),{status:"failed",reason:s}}}function Ec(t){return t.filter(e=>e.tagStatus==="pending").map(e=>({id:e.id,rev:e.rev,size:e.size}))}function h3(){const t=at.startListening.withTypes(),e=new c3({openCache:r3,deleteCache:i3,read:u3,deliver:s=>w.dispatch(Ch(s))});e.setAccount(w.getState().connection.account?.accountId),t({actionCreator:os.fulfilled,effect:s=>e.setAccount(s.payload?.accountId)}),t({actionCreator:ze.fulfilled,effect:s=>e.setAccount(s.payload.accountId)}),t({actionCreator:xh,effect:(s,r)=>{const{entities:i}=r.getState().library.tracks,n=s.payload.flatMap(o=>i[o.id]??[]);e.handleListed(Ec(n))}}),t({actionCreator:Wt.fulfilled,effect:(s,r)=>{const i=r.getState();e.prune(new Set(fs(i).map(n=>cs(n.id,n.rev)))),kh(i).failed>0&&r.dispatch(Po())}}),t({actionCreator:Po,effect:(s,r)=>void e.handleListed(Ec(fs(r.getState())))}),t({actionCreator:zt.pending,effect:s=>e.prioritize(s.meta.arg.trackId)}),t({actionCreator:lt.pending,effect:()=>void e.forget()}),t({actionCreator:Ft,effect:()=>e.stop()})}const p3=3,f3=W([za,Ls],(t,e)=>{if(!e)return{};const s=t.nodes.get(e.folderKey)?.tracks??[],r=s.findIndex(i=>i.id===e.id);return r===-1?{}:{previous:s[r-1],next:s[r+1]}});function m3(t){const{currentTrackId:e,currentStationRef:s,currentVideoRef:r}=t.player;return e===void 0?s??r:_t(e)}function g3(t){const{context:e}=t.player;if(e)return e.kind==="list"?e.refs:Xt(t,e.playlistId)?.entries.map(s=>s.ref)}function fp(t){const e=m3(t);if(e===void 0)return{};const s=g3(t),r=s?.indexOf(e)??-1;if(s&&r!==-1){const o=a=>pt(t,a).available;return{previous:s.slice(0,r).reverse().find(o),next:s.slice(r+1).find(o)}}const{previous:i,next:n}=f3(t);return{previous:i&&_t(i.id),next:n&&_t(n.id)}}let Rr={};function Es(t){const e=fp(t);return(e.previous!==Rr.previous||e.next!==Rr.next)&&(Rr=e),Rr}async function Tc(t){const{next:e}=Es(t),s=e===void 0?void 0:G(e),r=s?.kind==="track"?t.library.tracks.entities[s.id]:void 0;if(r)try{await tn().resolvePlaybackUrl(r)}catch(i){X.warn("The next track’s link could not be fetched ahead",{reason:i instanceof Error?i.name:String(i)})}}function v3(t,e){return t.player.status==="playing"&&Rc(t)!==Rc(e)}function Rc(t){const{next:e}=fp(t),s=e===void 0?void 0:G(e),r=s?.kind==="track"?t.library.tracks.entities[s.id]?.rev:void 0;return r===void 0?e:`${e}@${r}`}const tr=U("player/next",async(t,{getState:e,dispatch:s})=>{const{next:r}=Es(e());r&&await s(hi({ref:r}))}),an=U("player/previous",async(t,{getState:e,dispatch:s})=>{const r=e(),{previous:i}=Es(r);if(r.player.currentStationRef){i&&await s(hi({ref:i}));return}const{position:n,status:o,currentVideoRef:a}=r.player;if(i&&n<=p3){await s(hi({ref:i}));return}if(a){const d=wt();d.seek(0),o==="ended"&&d.play();return}const l=tt();l.seek(0),o==="ended"&&await l.play()}),w3="input, textarea, select, button, a, [role=button], [contenteditable], wa-input, wa-slider, wa-button, wa-radio-group";function y3(t){document.addEventListener("keydown",e=>{if(e.key!==" "||e.repeat||!t.hasTrack())return;const s=e.composedPath()[0];s instanceof Element&&s.closest(w3)||(e.preventDefault(),t.toggle())})}const b3={unavailable:"video-unavailable","embedding-blocked":"video-embedding-blocked","playback-failed":"playback-failed"};function _3(t){const e=at.startListening.withTypes(),s=()=>w.getState().player.currentVideoRef===void 0;sv({statusChanged:i=>{s()&&w.dispatch(Le(i))},positionChanged:i=>{s()&&w.dispatch(Wr(i))},durationChanged:i=>{const{currentTrackId:n}=w.getState().player;n&&w.dispatch(To({trackId:n,seconds:i}))},volumeChanged:(i,n)=>w.dispatch(qn({volume:i,muted:n})),failed:()=>{s()&&w.dispatch(jn())}},t,{statusChanged:i=>w.dispatch(Le(i)),positionChanged:i=>w.dispatch(Wr(i)),durationChanged:i=>w.dispatch(Cv(i)),failed:i=>w.dispatch($v(b3[i]))}),w.dispatch(qn(t)),wt().setVolume(t.volume,t.muted),e({actionCreator:qn,effect:i=>wt().setVolume(i.payload.volume,i.payload.muted)}),e({actionCreator:Ma,effect:(i,n)=>{n.getOriginalState().player.currentVideoRef===$a(i.payload)&&wt().stop()}}),e({matcher:vt(zt.pending,Et.pending),effect:()=>wt().stop()});const r={play:()=>void w.dispatch(hh()),pause:()=>void w.dispatch(uh()),seekTo:i=>void w.dispatch(pi(i)),previous:()=>void w.dispatch(an()),next:()=>void w.dispatch(tr())};fc(r),e({matcher:vt(Le,To,pi.fulfilled,sn.fulfilled),effect:()=>A1(w.getState().player)}),y3({hasTrack:()=>bh(w.getState()),toggle:()=>void w.dispatch(rn())}),e({actionCreator:Le,effect:(i,n)=>{i.payload==="playing"&&(fc(r),Tc(n.getState()))}}),e({predicate:(i,n,o)=>!Wr.match(i)&&v3(n,o),effect:(i,n)=>void Tc(n.getState())}),e({actionCreator:Le,effect:(i,n)=>{i.payload==="ended"&&(n.getState().player.currentStationRef?w.dispatch(jn()):w.dispatch(tr()))}}),e({matcher:vt(Et.pending,Le,Ro),effect:async(i,n)=>{if(n.cancelActiveListeners(),Ro.match(i))return;const o=l=>l.player.currentStationRef!==void 0&&l.player.status==="loading";if(!o(n.getState()))return;await n.condition((l,d)=>!o(d),iv)||w.dispatch(jn())}}),e({matcher:vt(lt.fulfilled,lt.rejected,Ft),effect:(i,n)=>{const{currentStationRef:o,currentVideoRef:a}=n.getState().player;!o&&!a&&tt().stop(),tn().clear()}})}async function x3(t){return await t.get("settings","box-corner")==="top"?"top":"bottom"}async function mp(t,e){await t.put("settings",e,"box-corner")}function C3(t){const e=at.startListening.withTypes();w.dispatch(ip(t)),e({actionCreator:Ba,effect:s=>void At("The player box’s corner",r=>mp(r,s.payload))})}const $3=5;function k3(t){const{currentTrackId:e,currentStationRef:s,currentVideoRef:r,context:i,status:n,position:o,duration:a}=t,l=e===void 0?s??r:_t(e);if(l===void 0)return;const d=s!==void 0;return{ref:l,...i?{context:i}:{},position:d||n==="ended"?0:o,...!d&&a!==void 0?{duration:a}:{}}}function S3(t,e){return t===void 0||e===void 0?t!==e:t.ref!==e.ref||t.context!==e.context||t.duration!==e.duration||Math.abs(t.position-e.position)>=$3}async function L3(t){const e=await t.get("settings","resume-point");return E3(e)?e:void 0}async function A3(t,e){e===void 0?await t.delete("settings","resume-point"):await t.put("settings",e,"resume-point")}function E3(t){if(typeof t!="object"||t===null)return!1;const{ref:e,context:s,position:r,duration:i}=t;return typeof e=="string"&&G(e)!==void 0&&typeof r=="number"&&Number.isFinite(r)&&r>=0&&(i===void 0||typeof i=="number"&&Number.isFinite(i)&&i>0)&&(s===void 0||T3(s))}function T3(t){if(typeof t!="object"||t===null)return!1;const e=t;return e.kind==="playlist"?typeof e.playlistId=="string":e.kind==="list"&&Array.isArray(e.refs)&&e.refs.every(s=>typeof s=="string")}function R3(t){const e=at.startListening.withTypes();let s=t&&gp(w.getState(),t)?t:void 0;s&&w.dispatch(kv(s));const r=n=>{At("Where playback stopped",o=>A3(o,n)),s=n};e({predicate:(n,o,a)=>o.player!==a.player,effect:(n,o)=>{const{player:a}=o.getState(),l=Pc(o.getState());(a.status!==o.getOriginalState().player.status||S3(s,l))&&r(l)}});const i=()=>r(Pc(w.getState()));addEventListener("pagehide",i),document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&i()})}function gp(t,e){return!js(e.ref)||yv(t,e.ref)}function Pc(t){const e=k3(t.player);return e&&gp(t,e)?e:void 0}async function P3(t){return(await t.getAll("stations")).flatMap(s=>vp(s)??[]).sort((s,r)=>(s.addedAt??0)-(r.addedAt??0)||s.id.localeCompare(r.id))}function M3(t,e,s){return Zi(t,"stations",e,s,r=>r.id)}const se=t=>typeof t=="string"&&t!=="";function vp(t){if(typeof t!="object"||t===null)return;const{id:e,name:s,streams:r,isHls:i,source:n,directoryId:o,country:a,tags:l,language:d,codec:h,bitrate:u,homepage:v,addedAt:p}=t;if(!(!se(e)||typeof s!="string"||typeof i!="boolean")&&!(!Array.isArray(r)||r.length===0||!r.every(se))&&!(n!=="directory"&&n!=="link")&&!(typeof p!="number"||!Number.isFinite(p)))return{id:e,name:s,streams:r,isHls:i,source:n,...se(o)?{directoryId:o}:{},...se(a)?{country:a}:{},tags:Array.isArray(l)?l.filter(se):[],...se(d)?{language:d}:{},...se(h)?{codec:h}:{},...typeof u=="number"&&u>0?{bitrate:u}:{},...se(v)?{homepage:v}:{},addedAt:p}}function O3(t){const e=at.startListening.withTypes();w.dispatch(sh(t)),e({predicate:(s,r,i)=>r.radio.stations!==i.radio.stations,effect:(s,r)=>{const i=r.getOriginalState().radio.stations,n=r.getState().radio.stations;At("Stations",o=>M3(o,i,n))}}),e({actionCreator:Ta,effect:(s,r)=>{r.getOriginalState().player.currentStationRef===en(s.payload)&&tt().stop()}}),e({predicate:(s,r,i)=>r.player.status!==i.player.status&&r.player.currentStationRef!==void 0,effect:(s,r)=>{const i=r.getState(),{player:n,radio:o}=i,a=G(n.currentStationRef??"");a?.kind==="station"&&(n.status==="playing"?r.dispatch(mv(a.id)):n.status==="error"&&!o.played.includes(a.id)&&!Ra(i,a.id)&&r.dispatch(nh(a.id)))}})}async function z3(t){const s=(await t.getAll("playlists")).flatMap(n=>wp(n)??[]),r=s.find(n=>n.id===Kt)??fr(),i=s.filter(n=>n!==r).sort((n,o)=>n.createdAt-o.createdAt||n.id.localeCompare(o.id));return[r,...i]}function I3(t,e,s){return Zi(t,"playlists",e,s,r=>r.id)}function wp(t){if(typeof t!="object"||t===null)return;const{id:e,name:s,createdAt:r,entries:i}=t;if(typeof e!="string"||e===""||typeof r!="number"||!Number.isFinite(r)||e!==Kt&&(typeof s!="string"||s.trim()===""))return;const n=new Set,o=[];for(const a of Array.isArray(i)?i:[]){const l=F3(a);!l||n.has(l.ref)||(n.add(l.ref),o.push(l))}return{id:e,name:e===Kt?"Favorites":s.trim(),createdAt:r,entries:o}}function F3(t){if(typeof t!="object"||t===null)return;const{ref:e,addedAt:s,snapshot:r}=t;if(typeof e!="string"||G(e)===void 0||typeof s!="number"||!Number.isFinite(s))return;const i=D3(r);return i?{ref:e,addedAt:s,snapshot:i}:void 0}function D3(t){if(typeof t!="object"||t===null)return;const{kind:e,title:s,subtitle:r}=t;if(!(e!=="track"&&e!=="station"&&e!=="video"||typeof s!="string"||typeof r!="string"))return{kind:e,title:s,subtitle:r}}function B3(t){const e=at.startListening.withTypes();w.dispatch(zh(t)),e({predicate:(s,r,i)=>r.playlists.playlists!==i.playlists.playlists,effect:(s,r)=>{const i=r.getOriginalState().playlists.playlists,n=r.getState().playlists.playlists;At("Playlists",o=>I3(o,i,n))}}),e({matcher:vt(Wt.fulfilled,Ch),effect:(s,r)=>{const i=tw(r.getState());i.some(({ref:o,snapshot:a})=>r.getState().playlists.playlists.some(l=>l.entries.some(d=>d.ref===o&&(d.snapshot.kind!==a.kind||d.snapshot.title!==a.title||d.snapshot.subtitle!==a.subtitle))))&&r.dispatch(Dh(i))}})}const N3=15,V3=30;class j3{constructor(e){this._events=e}load(e,s,r=N3){this._stopClock(),!(s&&this._session?.itemId===e)&&this._begin(e,r*1e3)}setPlaying(e){const s=this._session;if(s){if(!e){this._stopClock();return}s.finished&&this._begin(s.itemId,s.countAfterMs),this._startClock()}}finish(e){const s=this._session;s&&(this._stopClock(),s.finished=!0,!s.counted&&e!==void 0&&e*1e3<s.countAfterMs&&this._count(s))}reset(){this._stopClock(),this._session=void 0}_begin(e,s){this._session={itemId:e,countAfterMs:s,listenedMs:0,counted:!1,finished:!1},this._events.started(e,Date.now())}_startClock(){const e=this._session;if(!e||e.playingSince!==void 0||(e.playingSince=performance.now(),e.counted))return;const s=Math.max(0,e.countAfterMs-e.listenedMs);e.timer=setTimeout(()=>this._count(e),s)}_stopClock(){const e=this._session;e&&(clearTimeout(e.timer),e.timer=void 0,e.playingSince!==void 0&&(e.listenedMs+=Math.max(0,performance.now()-e.playingSince),e.playingSince=void 0))}_count(e){e!==this._session||e.counted||(e.counted=!0,clearTimeout(e.timer),e.timer=void 0,this._events.counted())}}function U3(t){const e=at.startListening.withTypes();w.dispatch(Wh(t));const s=new j3({started:(r,i)=>w.dispatch(nw({ref:r,startedAt:i})),counted:()=>w.dispatch(ow())});e({actionCreator:zt.pending,effect:r=>{const{trackId:i,startAt:n,retry:o}=r.meta.arg;s.load(_t(i),o===!0||n!==void 0)}}),e({predicate:(r,i,n)=>i.player.status!==n.player.status,effect:(r,i)=>{const{status:n,duration:o,currentStationRef:a}=i.getState().player;n==="ended"&&!a?s.finish(o):s.setPlaying(n==="playing")}}),e({actionCreator:Et.pending,effect:r=>{const{ref:i,retry:n}=r.meta.arg;s.load(i,n===!0,V3)}}),e({actionCreator:je.pending,effect:r=>{const{ref:i,startAt:n}=r.meta.arg;s.load(i,n!==void 0)}}),e({matcher:vt(lt.fulfilled,lt.rejected,Ft),effect:(r,i)=>{const{currentStationRef:n,currentVideoRef:o}=i.getState().player;!n&&!o&&s.reset()}}),e({predicate:(r,i,n)=>i.recent.plays!==n.recent.plays,effect:(r,i)=>{const n=i.getOriginalState().recent.plays,o=i.getState().recent.plays;At("Recent plays",a=>rw(a,n,o))}})}async function H3(t){return(await t.getAll("videos")).flatMap(s=>yp(s)??[]).sort((s,r)=>s.addedAt-r.addedAt||s.id.localeCompare(r.id))}function q3(t,e,s){return Zi(t,"videos",e,s,r=>r.id)}function yp(t){if(!W3(t))return;const{id:e,title:s,artist:r,channel:i,addedAt:n}=t;return{id:e,title:s,...r!==void 0?{artist:r}:{},channel:i,addedAt:n}}function W3(t){if(typeof t!="object"||t===null)return!1;const{id:e,title:s,artist:r,channel:i,addedAt:n}=t;return typeof e=="string"&&/^[A-Za-z0-9_-]{11}$/.test(e)&&typeof s=="string"&&s!==""&&(r===void 0||typeof r=="string")&&typeof i=="string"&&typeof n=="number"&&Number.isFinite(n)}function Y3(t){const e=at.startListening.withTypes();w.dispatch(ah(t)),e({predicate:(s,r,i)=>r.videos.videos!==i.videos.videos,effect:(s,r)=>{const i=r.getOriginalState().videos.videos,n=r.getState().videos.videos;At("Videos",o=>q3(o,i,n))}})}const Na=["playlists","stations","videos","plays","settings"],K3=(t,e)=>{const[s,r]=t.changedAt>e.changedAt?[t,e]:[e,t],i=s.value,n=new Set(i.entries.map(a=>a.ref)),o=[...i.entries,...r.value.entries.filter(a=>!n.has(a.ref))];return It(i)&&o.sort((a,l)=>l.addedAt-a.addedAt),{value:{...i,entries:o},changedAt:s.changedAt}},Pr=(t,e)=>(s,r)=>{const i=t(r);return i!==void 0&&e(i)===s?i:void 0},Mc={theme:t=>t==="system"||t==="dark"||t==="light"?t:void 0,volume:Gu,"box-corner":t=>t==="top"||t==="bottom"?t:void 0},Mr={playlists:{kind:"playlists",file:"playlists.json",readValue:Pr(wp,t=>t.id),combine:K3},stations:{kind:"stations",file:"stations.json",readValue:Pr(vp,t=>t.id)},videos:{kind:"videos",file:"videos.json",readValue:Pr(yp,t=>t.id)},plays:{kind:"plays",file:"history.json",readValue:Pr(Hh,Va),trim:X3},settings:{kind:"settings",file:"settings.json",readValue:(t,e)=>Object.hasOwn(Mc,t)?Mc[t](e):void 0}};function X3(t){if(t.size<=Qs)return t;const e=[...t].sort(([,s],[,r])=>s.value.playedAt-r.value.playedAt).slice(-Qs);return new Map(e)}function Va(t){return String(t.playedAt)}function Or(t,e){return new Map(t.map(s=>[e(s),s]))}function G3(t){const e=[...t.values()],s=e.find(i=>i.id===Kt)??fr(),r=e.filter(i=>i!==s).sort((i,n)=>i.createdAt-n.createdAt||i.id.localeCompare(n.id));return[s,...r]}function J3(t){return[...t.values()].sort((e,s)=>(e.addedAt??0)-(s.addedAt??0)||e.id.localeCompare(s.id))}function Z3(t){return[...t.values()].sort((e,s)=>e.addedAt-s.addedAt||e.id.localeCompare(s.id))}function Q3(t){return[...t.values()].sort((e,s)=>e.playedAt-s.playedAt).slice(-Qs)}function ty(t){return new Map(Object.entries(t))}function ey(t){return new Map([...t].map(([e,s])=>[e,s.value]))}function bp(){return{playlists:{},stations:{},videos:{},plays:{},settings:{}}}async function sy(t){const e=new Map;for(const s of Na){const r=await t.loadBase(s);r&&e.set(s,r)}return{bases:e,changes:await t.loadChangeTimes()}}function ry(t,e){const s=new Map(t.bases);return{loadBase:async r=>s.get(r),async saveBase(r,i){s.set(r,i),await e.saveBase(r,i)},loadChangeTimes:()=>e.loadChangeTimes(),saveChangeTimes:r=>e.saveChangeTimes(r)}}const Oc="changed",zc=t=>`base:${t}`;function _p(t){return{async loadBase(e){return iy(await(await t()).get("sync",zc(e)))},async saveBase(e,s){const r={accountId:s.accountId,...s.rev!==void 0?{rev:s.rev}:{},records:Object.fromEntries(s.records)};await(await t()).put("sync",r,zc(e))},async loadChangeTimes(){return ny(await(await t()).get("sync",Oc))},async saveChangeTimes(e){await(await t()).put("sync",e,Oc)}}}function iy(t){if(typeof t!="object"||t===null)return;const{accountId:e,rev:s,records:r}=t;if(typeof e!="string"||s!==void 0&&typeof s!="string"||typeof r!="object"||r===null)return;const i=new Map;for(const[n,o]of Object.entries(r)){const{value:a,changedAt:l}=typeof o=="object"&&o!==null?o:{};a!==void 0&&typeof l=="number"&&i.set(n,{value:a,changedAt:l})}return{accountId:e,...s!==void 0?{rev:s}:{},records:i}}function ny(t){const e=bp();if(typeof t!="object"||t===null)return e;for(const s of Na){const r=t[s];if(!(typeof r!="object"||r===null))for(const[i,n]of Object.entries(r))typeof n=="number"&&Number.isFinite(n)&&(e[s][i]=n)}return e}async function oy(){try{const t=await Ji(),[e,s,r,i,n,o,a,l]=await Promise.all([z3(t),P3(t),H3(t),sw(t),L3(t),Xu(t),x3(t),sy(_p(async()=>t))]);return{playlists:e,stations:s,videos:r,plays:i,...n?{resumePoint:n}:{},volume:o,boxCorner:a,sync:l}}catch(t){return X.warn("What this device keeps could not be read; starting without it",{reason:t instanceof Error?t.name:String(t)}),{playlists:[fr()],stations:[],videos:[],plays:[],volume:Ku,boxCorner:"bottom",sync:{bases:new Map,changes:bp()}}}}class ay{constructor(e,s){this._times=e,this._save=s}note(e,s,r){let i=!1;for(const n of s)this._times[e][n]=r,i=!0;i&&this._save(this._times)}snapshot(e){return{...this._times[e]}}synced(e,s){let r=!1;for(const[i,n]of Object.entries(s))this._times[e][i]===n&&(delete this._times[e][i],r=!0);r&&this._save(this._times)}}function ly(t,e,s,r){const i=new Map;for(const n of new Set([...t.keys(),...e.keys(),...s.keys()])){const o=cy(t.get(n),e.get(n),s.get(n),r);o&&i.set(n,o)}return i}function cy(t,e,s,r){return Yn(e,s)||Yn(e,t)?s:Yn(s,t)?e:e?s?!t&&r?r(e,s):e.changedAt>s.changedAt?e:s:e:s}function Yn(t,e){return!t||!e?t===e:ln(t.value,e.value)}function Kn(t,e){if(t.size!==e.size)return!1;for(const[s,r]of t){const i=e.get(s);if(!i||!ln(r.value,i.value))return!1}return!0}function ln(t,e){return Ic(t)===Ic(e)}function Ic(t){return JSON.stringify(t,(e,s)=>{if(typeof s!="object"||s===null||Array.isArray(s))return s;const r={};for(const i of Object.keys(s).sort())r[i]=s[i];return r})}const Oo=1;class zo extends Error{constructor(){super(...arguments),this.name="SyncFileError"}}function dy(t){const e={};for(const s of[...t.keys()].sort())e[s]=t.get(s);return JSON.stringify({format:Oo,records:e})}function uy(t,e){let s;try{s=JSON.parse(t)}catch(o){throw new zo("The file isn’t JSON.",{cause:o})}const{format:r,records:i}=typeof s=="object"&&s!==null?s:{};if(r!==Oo)throw new zo(`The file is in format ${String(r)}, not ${Oo}.`);const n=new Map;if(typeof i!="object"||i===null)return n;for(const[o,a]of Object.entries(i)){if(typeof a!="object"||a===null)continue;const{value:l,changedAt:d}=a;if(typeof d!="number"||!Number.isFinite(d))continue;const h=e(o,l);h!==void 0&&n.set(o,{value:h,changedAt:d})}return n}const hy=2e3,py=3,Fc=15e3,fy=5*6e4;class my{constructor(e){this._abort=new AbortController,this._queue=Promise.resolve(),this._pending=new Map,this._merged=new Map,this._left=new Set,this._deps=e}get stopped(){return this._abort.signal.aborted}start(){this._watch()}stop(){this._abort.abort();for(const e of this._pending.values())e();this._pending.clear()}changed(e){this.stopped||(this._pending.get(e)?.(),this._pending.set(e,this._deps.schedule(hy,()=>{this._pending.delete(e),this._push(e)})))}flush(){for(const[e,s]of[...this._pending])s(),this._pending.delete(e),this._push(e)}refresh(){this._enqueue(()=>this._refresh()).catch(e=>this._failed(e))}async idle(){let e;do e=this._queue,await e;while(e!==this._queue)}_push(e){this._enqueue(async()=>{if(this.stopped)return;const s=await this._base(e);await this._syncChanged(e,s?.rev,s),this._report()}).catch(s=>this._failed(s))}async _refresh(){if(this.stopped)return;const e=await this._deps.provider.listDataFolder();for(const s of Na){if(this.stopped)return;try{await this._syncChanged(s,e.revisions.get(Mr[s].file),await this._base(s)),this._left.delete(s)}catch(r){if(!(r instanceof zo||r instanceof vo))throw r;X.warn(`Sync left ${Mr[s].file} for now`,{reason:r.message}),this._left.add(s)}}if(!this.stopped)return this._report(),e.cursor}async _syncChanged(e,s,r){if(r&&r.rev===s){const i=this._deps.changes.snapshot(e);if(Kn(this._localRecords(e,i,r),r.records)){this._deps.changes.synced(e,i);return}}await this._sync(e,s)}async _sync(e,s){const r=Mr[e];let i=s,n;for(let o=1;;o++){const a=await this._base(e),l=i===void 0?new Map:i===a?.rev?a.records:await this._read(e,i);if(this.stopped)return;const d=i===void 0?void 0:n??a?.records,h=this._deps.changes.snapshot(e),u=this._localRecords(e,h,a),v=[...u].filter(([y,b])=>!d?.has(y)&&l.has(y)&&!ln(b.value,l.get(y)?.value)).map(([y])=>y);let p=ly(d??new Map,u,l,r.combine);r.trim&&(p=r.trim(p)),this._merged.set(e,p),Kn(p,u)||this._deps.adapters[e].apply(ey(p));let g=i;if(i===void 0?p.size>0:!Kn(p,l))try{g=await this._deps.provider.writeDataFile(r.file,dy(p),i)}catch(y){if(!(y instanceof vo)||o===py)throw y;n=new Map(l);for(const b of v)n.delete(b);i=(await this._deps.provider.listDataFolder()).revisions.get(r.file);continue}await this._deps.store.saveBase(e,{accountId:this._deps.accountId,...g!==void 0?{rev:g}:{},records:p}),this._deps.changes.synced(e,h);return}}_localRecords(e,s,r){const i=this._merged.get(e)??r?.records,n=new Map;for(const[o,a]of this._deps.adapters[e].values())n.set(o,{value:a,changedAt:s[o]??i?.get(o)?.changedAt??0});return n}async _read(e,s){return uy(await this._deps.provider.readDataFile(s),Mr[e].readValue)}async _base(e){const s=await this._deps.store.loadBase(e);return s?.accountId===this._deps.accountId?s:void 0}async _watch(){const e=this._abort.signal;let s=Fc,r;for(;!this.stopped;)try{if(r??=await this._enqueue(()=>this._refresh()),r===void 0)return;const i=await this._deps.provider.waitForDataChange(r,e);i.changed&&(r=void 0),s=Fc,i.backoffSeconds>0&&await this._deps.sleep(i.backoffSeconds*1e3,e)}catch(i){if(this._failed(i),this.stopped)return;r=void 0,await this._deps.sleep(s,e),s=Math.min(s*2,fy)}}_enqueue(e){const s=this._queue.then(e);return this._queue=s.catch(()=>{}),s}_report(){this.stopped||(this._left.size>0?this._deps.failed():this._deps.synced())}_failed(e){if(!this.stopped){if(oe(e,"auth-revoked")||oe(e,"missing-scope")){this.stop(),this._deps.lost(e.code);return}X.warn("Sync with Dropbox failed; it tries again later",{reason:e instanceof Error?e.message:String(e)}),this._deps.failed()}}}function gy(t,e){const s=at.startListening.withTypes(),r=_p(Ji),i=ry(t,r),n=new ay(t.changes,u=>void At("What changed since the last sync",()=>r.saveChangeTimes(u)));let o;const a=(u,v)=>{n.note(u,v,Date.now()),o?.changed(u)};zr("playlists",u=>u.playlists.playlists,u=>u.id,vt(zh,Ih,Dh),a),zr("stations",u=>u.radio.stations,u=>u.id,vt(sh,rh),a),zr("videos",u=>u.videos.videos,u=>u.id,vt(ah,lh),a),zr("plays",u=>u.recent.plays,Va,vt(Wh,Yh),a),Gp(()=>a("settings",["theme"]));const l={chosen:e};s({actionCreator:ph.pending,effect:u=>{l.chosen={volume:u.meta.arg,muted:!1},a("settings",["volume"])}}),s({actionCreator:fh.pending,effect:(u,v)=>{l.chosen={volume:l.chosen.volume,muted:!v.getState().player.muted},a("settings",["volume"])}}),s({actionCreator:Ba,effect:()=>a("settings",["box-corner"])});const d=()=>{const{connection:u,saved:v}=w.getState();o||u.status!=="connected"||!u.account||!v.restored||(o=new my({provider:ye("dropbox"),store:i,changes:n,adapters:vy(l),accountId:u.account.accountId,lost:p=>w.dispatch(Ft(p)),synced:()=>w.dispatch(Rw(Date.now())),failed:()=>w.dispatch(Pw()),schedule:(p,g)=>{const y=setTimeout(g,p);return()=>clearTimeout(y)},sleep:(p,g)=>new Promise(y=>{const b=setTimeout(y,p);g.addEventListener("abort",()=>{clearTimeout(b),y()},{once:!0})})}),w.dispatch(Ew()),o.start())},h=()=>{o&&(o.stop(),o=void 0,w.dispatch(Tw()))};s({predicate:(u,v,p)=>v.connection.status!==p.connection.status||v.saved.restored!==p.saved.restored,effect:(u,v)=>{v.getState().connection.status==="connected"?d():h()}}),d(),s({actionCreator:dp,effect:()=>o?.refresh()}),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"?o?.refresh():o?.flush()})}function zr(t,e,s,r,i){at.startListening.withTypes()({predicate:(n,o,a)=>e(o)!==e(a)&&!r(n),effect:(n,o)=>{const a=new Map(e(o.getOriginalState()).map(u=>[s(u),u])),l=e(o.getState()),d=new Set(l.filter(u=>a.get(s(u))!==u).map(s)),h=new Set(l.map(s));for(const u of a.keys())h.has(u)||d.add(u);i(t,d)}})}function vy(t){return{playlists:{values:()=>Or(w.getState().playlists.playlists,e=>e.id),apply:e=>w.dispatch(Ih(G3(e)))},stations:{values:()=>Or(w.getState().radio.stations,e=>e.id),apply:e=>w.dispatch(rh(J3(e)))},videos:{values:()=>Or(w.getState().videos.videos,e=>e.id),apply:e=>w.dispatch(lh(Z3(e)))},plays:{values:()=>Or(w.getState().recent.plays,Va),apply:e=>w.dispatch(Yh(Q3(e)))},settings:{values:()=>ty(xp(t)),apply:e=>wy(e,t)}}}function xp(t){return{theme:yd(),volume:t.chosen,"box-corner":w.getState().playerBox.corner}}function wy(t,e){const s=xp(e),r=t.get("theme");r!==void 0&&r!==s.theme&&Jp(r);const i=t.get("volume");i!==void 0&&!ln(i,s.volume)&&(e.chosen=i,tt().setVolume(i.volume),tt().setMuted(i.muted),At("The volume",o=>Ca(o,i)));const n=t.get("box-corner");n!==void 0&&n!==s["box-corner"]&&(w.dispatch(ip(n)),At("The player box’s corner",o=>mp(o,n)))}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function E(t,e,s){return t?e(t):s?.(t)}class z extends rs{createRenderRoot(){return this}}class x{constructor(e,s){this._host=e,this._selector=s,this.value=s(w.getState()),e.addController(this)}hostConnected(){this.value=this._selector(w.getState()),this._unsubscribe=w.subscribe(()=>{const e=this._selector(w.getState());e!==this.value&&(this.value=e,this._host.requestUpdate())})}hostDisconnected(){this._unsubscribe?.(),this._unsubscribe=void 0}}class ms{constructor(e,s){this._handleChange=r=>{this.matches=r.matches,this._host.requestUpdate()},this._host=e,this._list=matchMedia(s),this.matches=this._list.matches,e.addController(this)}hostConnected(){this.matches=this._list.matches,this._list.addEventListener("change",this._handleChange)}hostDisconnected(){this._list.removeEventListener("change",this._handleChange)}}const mr="(max-width: 719px)",yy="(orientation: landscape) and (max-height: 500px)";let Dc=0,mi,Bc=!1;function by(t){if(!mi||t.target!==document.documentElement)return;const{clientX:e,clientY:s}=t;mi.skipTransition(),t.stopPropagation();const r=document.elementFromPoint(e,s);r instanceof HTMLElement&&r!==document.documentElement&&r.click()}async function _y(t,e){if(typeof document.startViewTransition!="function"){await e();return}Bc||(document.addEventListener("click",by,!0),Bc=!0);const s=document.documentElement,r=++Dc;s.dataset.nav=t;const i=document.startViewTransition(e);mi=i;try{await i.finished}finally{r===Dc&&(delete s.dataset.nav,mi=void 0)}}const xy=3;async function Cy(t){for(let e=0;e<xy;e++){const s=[...t.querySelectorAll("*")].map(r=>r.updateComplete);await Promise.all(s)}}function He(t){return c`<p class="ms-empty-state rl-height-fill">${t}</p>`}var $y=Object.defineProperty,ky=Object.getOwnPropertyDescriptor,cn=(t,e,s,r)=>{for(var i=r>1?void 0:r?ky(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&$y(e,s,i),i};let Sy=0,er=class extends z{constructor(){super(...arguments),this.heading="",this._owner=`page-title-${Sy+=1}`}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this._show()}disconnectedCallback(){super.disconnectedCallback(),w.dispatch(Iw(this._owner))}updated(){this._show()}_show(){w.dispatch(zw({owner:this._owner,text:this.heading,back:this.back,add:this.add}))}render(){return $}};cn([f({attribute:!1})],er.prototype,"heading",2);cn([f({attribute:!1})],er.prototype,"back",2);cn([f({attribute:!1})],er.prototype,"add",2);er=cn([T("ms-page-title")],er);function Nc(t){return t!==void 0&&t!==$}function Gt({title:t,keepTitle:e=!1,back:s,add:r,actions:i,below:n}){const o=e||Nc(i);return c`
        ${e?$:c`<ms-page-title .heading=${t} .back=${s} .add=${r}></ms-page-title>`}
        ${E(o||Nc(n),()=>c`
            <header class="ms-page-header rl-column rl-gap-s rl-padding-x-m rl-padding-y-s">
                ${E(o,()=>c`
                    <div class="ms-page-bar rl-row rl-nowrap rl-gap-s">
                        ${e?c`<h1 class="ms-page-title rl-text-xl rl-font-bold rl-text-truncate rl-width-fill">${t}</h1>`:c`<span class="rl-width-fill"></span>`}
                        ${i??$}
                    </div>
                `)}
                ${n??$}
            </header>
        `)}
    `}function Vc(){w.getState().search.open||(K2(),w.dispatch(kw()))}function gi(){w.getState().search.open&&(dr()?history.back():w.dispatch(ap()))}function Ly(){w.getState().search.open&&!dr()&&w.dispatch(ap())}const sr=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>`,Ay=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="8 8 224 224" aria-hidden="true"><path d="M166 17.88A112 112 0 1 1 136 9.15V84.62A46 42 0 1 0 166 124Z"></path></svg>`,gs=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"></path></svg>`,Ey=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"></path></svg>`,ja=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"></path></svg>`,Ua=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"></path></svg>`,Ty=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"></path></svg>`,Ry=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"></path></svg>`,dn=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>`,Ha=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2"></circle><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"></path></svg>`,Cp=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4"></rect><polygon points="10 9 15 12 10 15 10 9"></polygon></svg>`,Py=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`,My=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polygon points="10 8 16 12 10 16 10 8"></polygon></svg>`,Oy=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>`,$p=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>`,Ts=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>`,kp=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>`,Ie=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,he=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>`,zy=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>`,rr=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`,Iy=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>`,Sp=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,gr=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,Fy=c`<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>`;var Dy=Object.defineProperty,By=Object.getOwnPropertyDescriptor,un=(t,e,s,r)=>{for(var i=r>1?void 0:r?By(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&Dy(e,s,i),i};const jc=[{page:"library",label:"Library",icon:dn},{page:"radio",label:"Radio",icon:Ha},{page:"youtube",label:"YouTube",icon:Cp},{page:"playlists",label:"Playlists",icon:Ts},{page:"player",label:"Player",icon:My}],Ny={"ms-tab":!0,"rl-column":!0,"rl-align-center":!0,"rl-gap-xs":!0};let ir=class extends z{constructor(){super(...arguments),this.libraryHref=Vs("library"),this.compact=!1,this._playback=new x(this,Ss)}_handleClick(t){if(t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0)return;const e=t.target.closest("a[href]");e&&(t.preventDefault(),Y2(D2(e.getAttribute("href")??Pe(Vs("library")))))}render(){return this.compact?c`
                <nav class="ms-tabbar rl-row rl-nowrap" aria-label="Main" @click=${this._handleClick}>
                    ${jc.map(t=>this._renderTab(t))}
                </nav>
            `:c`
                <nav class="ms-rail rl-column rl-align-center rl-gap-m rl-padding-y-m" aria-label="Main" @click=${this._handleClick}>
                    <a class="ms-rail-mark" href=${Pe(this.libraryHref)} aria-label=${or}>${Ay}</a>
                    ${jc.map(t=>this._renderTab(t))}
                </nav>
            `}_renderTab(t){const e=t.page===this.active,s=t.page==="player"&&this._playback.value==="playing";return c`
            <a
                class=${P({...Ny,"rl-width-fill":this.compact,"ms-tab--selected":e})}
                href=${Pe(Vs(t.page,this.libraryHref))}
                aria-current=${H(e?"page":void 0)}
            >
                <span class="ms-tab-icon rl-padding-x-l rl-padding-y-xs rl-radius-2xl">
                    ${t.icon}
                    ${E(s,()=>c`<span class="ms-tab-live" role="img" aria-label="Playing"></span>`)}
                </span>
                <span class="ms-tab-label rl-text-s">${t.label}</span>
            </a>
        `}};un([f({attribute:!1})],ir.prototype,"active",2);un([f({attribute:"library-href"})],ir.prototype,"libraryHref",2);un([f({type:Boolean})],ir.prototype,"compact",2);ir=un([T("ms-tab-bar")],ir);var Vy=Object.getOwnPropertyDescriptor,jy=(t,e,s,r)=>{for(var i=r>1?void 0:r?Vy(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=o(i)||i);return i};let Uc=class extends z{constructor(){super(...arguments),this._started=!1}connectedCallback(){super.connectedCallback(),!this._started&&(this._started=!0,this._complete())}async _complete(){const t=new URL(Qd,window.location.origin);t.search=eu().toString(),await w.dispatch(ze(t.href)),j(de([]),{replace:!0})}render(){return c`
            <div class="rl-column rl-align-center rl-gap-m rl-padding-y-2xl" role="status">
                <wa-spinner class="ms-page-spinner"></wa-spinner>
                <span class="ms-text-muted">Finishing the Dropbox connection…</span>
            </div>
        `}};Uc=jy([T("ms-auth-callback")],Uc);var Uy=Object.getOwnPropertyDescriptor,Hy=(t,e,s,r)=>{for(var i=r>1?void 0:r?Uy(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=o(i)||i);return i};const qy={"not-configured":"The Dropbox app key is missing from this build.","access-denied":"Dropbox access wasn’t granted. Connect again whenever you’re ready.","state-mismatch":"That Dropbox sign-in didn’t start in this tab, or it was already used. Connect again.","missing-code":"Dropbox sent the browser back without a sign-in code. Connect again.","token-exchange-failed":"Dropbox didn’t accept the sign-in. Connect again.","auth-revoked":`${or} no longer has access to your Dropbox. Connect again.`,"missing-scope":"The Dropbox app is missing a permission. Enable files.metadata.read, files.content.read and files.content.write in the App Console, then connect again.","rate-limited":"Dropbox is busy right now. Try again in a minute.",network:"Couldn’t reach Dropbox. Check your connection and try again.",unexpected:"Something went wrong talking to Dropbox. Try again."};function Lp(t){return qy[t]}let Hc=class extends z{constructor(){super(...arguments),this._status=new x(this,Dt),this._error=new x(this,ju)}_handleConnect(){w.dispatch(ui())}render(){const t=this._status.value==="error"?this._error.value:void 0;return c`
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
                        ${Lp(e)}
                    </div>
                `)}

                <div class="rl-column rl-gap-m rl-align-start">
                    <wa-button
                        variant="brand"
                        size="l"
                        ?disabled=${!1}
                        ?loading=${this._status.value==="connecting"}
                        @click=${this._handleConnect}
                    >Connect Dropbox</wa-button>
                    <p class="rl-text-m ms-text-muted">
                        ${or} can only see its own folder in your Dropbox (Apps › ${Te}).
                    </p>
                </div>
            </div>
        `}};Hc=Hy([T("ms-connect-actions")],Hc);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const qc=(t,e,s)=>{const r=new Map;for(let i=e;i<=s;i++)r.set(t[i],i);return r},Qt=Ri(class extends Pi{constructor(t){if(super(t),t.type!==Vt.CHILD)throw Error("repeat() can only be used in text expressions")}dt(t,e,s){let r;s===void 0?s=e:e!==void 0&&(r=e);const i=[],n=[];let o=0;for(const a of t)i[o]=r?r(a,o):o,n[o]=s(a,o),o++;return{values:n,keys:i}}render(t,e,s){return this.dt(t,e,s).values}update(t,[e,s,r]){const i=gm(t),{values:n,keys:o}=this.dt(e,s,r);if(!Array.isArray(i))return this.ut=o,n;const a=this.ut??=[],l=[];let d,h,u=0,v=i.length-1,p=0,g=n.length-1;for(;u<=v&&p<=g;)if(i[u]===null)u++;else if(i[v]===null)v--;else if(a[u]===o[p])l[p]=ke(i[u],n[p]),u++,p++;else if(a[v]===o[g])l[g]=ke(i[v],n[g]),v--,g--;else if(a[u]===o[g])l[g]=ke(i[u],n[g]),Is(t,l[g+1],i[u]),u++,g--;else if(a[v]===o[p])l[p]=ke(i[v],n[p]),Is(t,i[u],i[v]),v--,p++;else if(d===void 0&&(d=qc(o,p,g),h=qc(a,u,v)),d.has(a[u]))if(d.has(a[v])){const y=h.get(o[p]),b=y!==void 0?i[y]:null;if(b===null){const _=Is(t,i[u]);ke(_,n[p]),l[p]=_}else l[p]=ke(b,n[p]),Is(t,i[u],b),i[y]=null;p++}else yn(i[v]),v--;else yn(i[u]),u++;for(;p<=g;){const y=Is(t,l[g+1]);ke(y,n[p]),l[p++]=y}for(;u<=v;){const y=i[u++];y!==null&&yn(y)}return this.ut=o,Fd(t,l),dt}}),Wc=8,Wy=1e3;function Yy({count:t,rowHeight:e,scrollTop:s,viewportHeight:r}){const i=r||Wy,n=Math.min(s,Math.max(0,t*e-i));return{first:Math.max(0,Math.floor(n/e)-Wc),end:Math.min(t,Math.ceil((n+i)/e)+Wc)}}class Ap{constructor(e,s){this.scrollTop=0,this.height=0,this._host=e,this._shape=s,e.addController(this)}hostDisconnected(){this._observer?.disconnect(),this._observer=void 0}get range(){return this._rangeAt(this.scrollTop)}attach(e){this._observer&&this._scroller===e||(this._observer?.disconnect(),this._scroller=e,this._observer=new ResizeObserver(()=>this._measure()),this._observer.observe(e),this.height=e.clientHeight)}handleScroll(){const e=this.range;this.scrollTop=this._scroller?.scrollTop??0;const s=this.range;(e.first!==s.first||e.end!==s.end)&&this._host.requestUpdate()}_rangeAt(e){return Yy({...this._shape(),scrollTop:e,viewportHeight:this.height})}_measure(){const e=this._scroller?.clientHeight??0;e!==this.height&&(this.height=e,this._host.requestUpdate())}}function Pt(t){if(t===void 0||!Number.isFinite(t)||t<0)return"–";const e=Math.floor(t),s=Math.floor(e/3600),r=Math.floor(e%3600/60),i=String(e%60).padStart(2,"0");return s>0?`${s}:${String(r).padStart(2,"0")}:${i}`:`${r}:${i}`}const Yc="ms.library.scroll",Ky=200;class Xy{constructor(e){this._storage=e}get(e){return this._load().get(e)}set(e,s){const r=this._load();for(r.delete(e),s>0&&r.set(e,Math.round(s));r.size>Ky;)r.delete(r.keys().next().value);this._save(r)}_load(){if(this._positions)return this._positions;this._positions=new Map;try{const e=JSON.parse(this._storage.getItem(Yc)??"{}");if(e&&typeof e=="object")for(const[s,r]of Object.entries(e))typeof r=="number"&&Number.isFinite(r)&&r>0&&this._positions.set(s,r)}catch(e){if(!(e instanceof SyntaxError)&&!(e instanceof DOMException))throw e;X.warn("Couldn’t read the remembered scroll positions",{error:e})}return this._positions}_save(e){try{this._storage.setItem(Yc,JSON.stringify(Object.fromEntries(e)))}catch(s){if(!(s instanceof DOMException))throw s;X.warn("Couldn’t save the remembered scroll positions",{error:s})}}}function qa(t,e={}){const{currentTrackId:s,status:r}=w.getState().player;t===s&&r!=="error"||w.dispatch(zt({trackId:t,context:e.context??null})),e.stay||j("/player")}var Gy=Object.defineProperty,Jy=Object.getOwnPropertyDescriptor,vr=(t,e,s,r)=>{for(var i=r>1?void 0:r?Jy(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&Gy(e,s,i),i};let vs=class extends z{constructor(){super(...arguments),this.ref="",this.label="",this.show="both",this._favorites=new x(this,Uh)}_handleHeart(){w.dispatch(Vh(this.ref))}_handleMenu(){w.dispatch(yt({kind:"item-menu",ref:this.ref,playlistId:this.playlistId}))}render(){const t=this._favorites.value.has(this.ref);return c`
            <span class="ms-item-actions rl-row rl-nowrap rl-gap-xs">
                ${E(this.show!=="more",()=>c`
                    <button
                        class=${P({"ms-icon-btn":!0,"ms-row-heart":!0,"ms-row-heart--on":t})}
                        aria-pressed=${t?"true":"false"}
                        aria-label=${t?`Remove ${this.label} from favorites`:`Add ${this.label} to favorites`}
                        @click=${this._handleHeart}
                    >${t?gr:Sp}</button>
                `)}
                ${E(this.show!=="heart",()=>c`
                    <button class="ms-icon-btn ms-row-more" aria-label="More actions for ${this.label}" @click=${this._handleMenu}>${$p}</button>
                `)}
            </span>
        `}};vr([f()],vs.prototype,"ref",2);vr([f({attribute:"playlist-id"})],vs.prototype,"playlistId",2);vr([f()],vs.prototype,"label",2);vr([f()],vs.prototype,"show",2);vs=vr([T("ms-item-actions")],vs);var Zy=Object.defineProperty,Qy=Object.getOwnPropertyDescriptor,_e=(t,e,s,r)=>{for(var i=r>1?void 0:r?Qy(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&Zy(e,s,i),i};const Xn={"ms-row":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-m":!0},Kc=new Xy(sessionStorage),Xc={regular:44,compact:56};function t4(t){switch(t.kind){case"folder":return`folder:${t.folder.key}`;case"track":return`track:${t.track.id}`;case"heading":return`heading:${t.key}`}}function e4(t){return t.trackNo===void 0?"":String(t.trackNo).padStart(2,"0")}function s4(t,e){return e?String(t):`${t.toLocaleString()} ${t===1?"track":"tracks"}`}let Jt=class extends z{constructor(){super(...arguments),this.rows=[],this.compact=!1,this.viewKey="",this.remember=!1,this.stay=!1,this._currentId=new x(this,Oa),this._status=new x(this,Ss),this._viewport=new Ap(this,()=>({count:this.rows.length,rowHeight:this._rowHeight}))}disconnectedCallback(){super.disconnectedCallback(),this._saveScroll()}willUpdate(t){!t.has("viewKey")&&!t.has("remember")||(this._saveScroll(),this._shown={key:this.viewKey,remember:this.remember},this._viewport.scrollTop=this.remember?Kc.get(this.viewKey)??0:0)}updated(t){const e=this._scroller;e&&(this._viewport.attach(e),(t.has("viewKey")||t.has("remember"))&&(e.scrollTop=this._viewport.scrollTop),this.reveal!==void 0&&(t.has("reveal")||t.has("viewKey"))&&this._revealCurrent(e))}_revealCurrent(t){const e=this.rows.findIndex(n=>n.kind==="track"&&n.track.id===this.reveal);if(e===-1)return;const s=this._rowHeight,r=e*s,i=t.clientHeight;r>=t.scrollTop&&r+s<=t.scrollTop+i||(t.scrollTop=Math.max(0,r-(i-s)/2),this._viewport.handleScroll())}_saveScroll(){this._shown?.remember&&this._scroller&&Kc.set(this._shown.key,this._scroller.scrollTop)}get _rowHeight(){return this.compact?Xc.compact:Xc.regular}_handleScroll(){this._viewport.handleScroll()}_handleClick(t){const e=t.target;if(t.defaultPrevented||e.closest("ms-item-actions"))return;const s=e.closest(".ms-row");if(s)if(s.dataset.href){if(t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.button!==0)return;t.preventDefault(),j(s.dataset.href,{dive:!0})}else s.dataset.track&&qa(s.dataset.track,{stay:this.stay})}_renderRow(t,e,s,r){switch(t.kind){case"folder":return this._renderFolder(t.folder,e);case"track":return this._renderTrack(t.track,e,t.track.id===s,r);case"heading":return this._renderHeading(t,e)}}_renderHeading(t,e){return c`
            <div class=${P({...Xn,"ms-row--heading":!0})} role="listitem" aria-posinset=${e} aria-setsize=${this.rows.length}>
                <span class="ms-row-heading rl-text-truncate">${t.title}</span>
                ${t.detail?c`<span class="rl-text-m ms-text-muted">${t.detail}</span>`:$}
            </div>
        `}_renderFolder(t,e){const s=de(t.path);return c`
            <div class=${P(Xn)} data-href=${s} role="listitem" aria-posinset=${e} aria-setsize=${this.rows.length}>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class="ms-row-lead ms-row-icon">${dn}</span>
                    <a class="ms-row-main rl-text-truncate rl-width-fill" href=${Pe(s)}>${t.name}</a>
                </div>
                <span class="ms-row-meta rl-row rl-nowrap rl-gap-xs rl-text-m ms-text-muted">
                    ${s4(t.trackCount,this.compact)}
                    <span class="ms-row-icon">${he}</span>
                </span>
            </div>
        `}_renderTrack(t,e,s,r){const i=s?c`<span class=${P({"ms-row-icon":!0,"ms-now-icon":!0,"ms-now-icon--playing":r})}>${sr}</span>`:c`<span class="ms-row-icon ms-row-icon--play">${gs}</span>`,n=c`<ms-item-actions show="more" .ref=${_t(t.id)} label=${t.title}></ms-item-actions>`,o=P({...Xn,"ms-row--current":s}),a={posinset:e,setsize:this.rows.length};return this.compact?c`
                <div class=${o} data-track=${t.id} title=${t.path} role="listitem" aria-posinset=${a.posinset} aria-setsize=${a.setsize} aria-current=${s?"true":$}>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <span class="ms-row-lead">${i}</span>
                        <div class="rl-column rl-width-fill">
                            <button class="ms-row-main rl-text-truncate">${t.title}</button>
                            <span class="rl-text-s rl-text-truncate ms-text-muted">${[t.artist,Pt(t.durationSec)].filter(Boolean).join(" · ")}</span>
                        </div>
                    </div>
                    ${n}
                </div>
            `:c`
            <div class=${o} data-track=${t.id} title=${t.path} role="listitem" aria-posinset=${a.posinset} aria-setsize=${a.setsize} aria-current=${s?"true":$}>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class="ms-row-lead rl-row rl-nowrap rl-gap-s">
                        ${i}
                        <span class="ms-row-number rl-text-m ms-text-muted">${e4(t)}</span>
                    </span>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <button class="ms-row-main rl-text-truncate rl-width-fill">${t.title}</button>
                        <span class="rl-text-truncate rl-width-fill ms-text-muted">${t.artist??"–"}</span>
                    </div>
                </div>
                <div class="rl-row rl-nowrap rl-gap-m">
                    <span class="ms-row-time rl-text-m ms-text-muted">${Pt(t.durationSec)}</span>
                    ${n}
                </div>
            </div>
        `}render(){const t=this._currentId.value,e=this._status.value==="playing",s=this._rowHeight,{first:r,end:i}=this._viewport.range,n=this.rows.slice(r,i);return c`
            <div
                class=${P({"ms-folder-view":!0,"ms-rows--compact":this.compact,"rl-column":!0})}
                style=${st({"--ms-row-h":`${s}px`})}
            >
                <div class="ms-row-scroller rl-height-fill" @scroll=${this._handleScroll} @click=${this._handleClick}>
                    <div class="ms-row-spacer" style=${st({height:`${this.rows.length*s}px`})}>
                        <div class="ms-row-window" role="list" style=${st({transform:`translateY(${r*s}px)`})}>
                            ${Qt(n,t4,(o,a)=>this._renderRow(o,r+a+1,t,e))}
                        </div>
                    </div>
                </div>
            </div>
        `}};_e([f({attribute:!1})],Jt.prototype,"rows",2);_e([f({type:Boolean})],Jt.prototype,"compact",2);_e([f({attribute:"view-key"})],Jt.prototype,"viewKey",2);_e([f({type:Boolean})],Jt.prototype,"remember",2);_e([f({type:Boolean})],Jt.prototype,"stay",2);_e([f()],Jt.prototype,"reveal",2);_e([V(".ms-row-scroller")],Jt.prototype,"_scroller",2);Jt=_e([T("ms-folder-view")],Jt);var r4=Object.getOwnPropertyDescriptor,i4=(t,e,s,r)=>{for(var i=r>1?void 0:r?r4(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=o(i)||i);return i};const n4={network:"Couldn’t reach Dropbox to list your music. Check your connection.","rate-limited":"Dropbox is busy right now. Try again in a minute."},o4={"missing-scope":"Reading tags needs the files.content.read permission. Enable it in the Dropbox App Console, then disconnect and connect again."};let Gc=class extends z{constructor(){super(...arguments),this._scan=new x(this,nn),this._tags=new x(this,kh),this._tagError=new x(this,Pv)}_handleRefresh(){w.dispatch(Wt())}_handleRetryTags(){w.dispatch(Po())}render(){return c`${this._renderScan()}${this._renderTags(this._tags.value)}`}_renderScan(){const t=this._scan.value;return t.status==="scanning"?c`
                <div class="rl-row rl-gap-s rl-padding-x-m rl-padding-y-s rl-text-m ms-text-muted" role="status">
                    <wa-spinner></wa-spinner>
                    Listing your ${Te} folder… ${t.listed.toLocaleString()} MP3s so far
                </div>
            `:t.status==="error"?c`
                <div class="ms-notice ms-notice--danger rl-row rl-justify-between rl-gap-m rl-padding-m rl-radius-m ms-library-alert" role="alert">
                    <span>${(t.error&&n4[t.error])??"Something went wrong listing your music."}</span>
                    <wa-button size="s" @click=${this._handleRefresh}>Try again</wa-button>
                </div>
            `:$}_renderTags(t){if(t.pending>0)return c`
                <div class="rl-row rl-gap-s rl-padding-x-m rl-padding-y-s rl-text-m ms-text-muted" role="status">
                    <wa-spinner></wa-spinner>
                    Reading tags ${(t.total-t.pending).toLocaleString()} / ${t.total.toLocaleString()}
                </div>
            `;if(t.failed>0){const e=this._tagError.value,s=e&&o4[e],r=`${t.failed.toLocaleString()} ${t.failed===1?"file":"files"}`;return c`
                <div class="ms-notice rl-row rl-justify-between rl-gap-m rl-padding-m rl-radius-m ms-library-alert" role="status">
                    <span>${s??`Couldn’t read the tags of ${r}. Their names come from the file names.`}</span>
                    ${s?$:c`<wa-button size="s" @click=${this._handleRetryTags}>Try again</wa-button>`}
                </div>
            `}return $}};Gc=i4([T("ms-scan-status")],Gc);var a4=Object.defineProperty,l4=Object.getOwnPropertyDescriptor,Wa=(t,e,s,r)=>{for(var i=r>1?void 0:r?l4(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&a4(e,s,i),i};let vi=class extends z{constructor(){super(...arguments),this.folder=[],this.embedded=!1,this._index=new x(this,za),this._total=new x(this,Rv),this._scan=new x(this,nn),this._connection=new x(this,Dt),this._compact=new ms(this,mr)}connectedCallback(){super.connectedCallback(),this._connection.value==="connected"&&w.dispatch(Zs())}updated(){this._connection.value==="connected"&&w.dispatch(Zs());const t=hc(this.folder),e=this._index.value;this._scan.value.status!=="done"||!t||e.nodes.has(t)||j(de(y1(e,t).path),{replace:!0,dive:ru()})}_handleRefresh(){w.dispatch(Wt())}render(){if(this._scan.value.status==="done"&&this._total.value===0)return this._renderEmpty();const t=hc(this.folder),e=this._index.value.nodes.get(t),s=this._compact.matches;return c`
            <div class="ms-library rl-column">
                ${E(!this.embedded,()=>this._renderHeader(e,s))}
                <ms-scan-status></ms-scan-status>
                <ms-folder-view class="rl-height-fill" .rows=${this._rows(e)} ?compact=${s} view-key=${t} remember></ms-folder-view>
            </div>
        `}_rows(t){return t?[...t.folders.map(e=>({kind:"folder",folder:e})),...t.tracks.map(e=>({kind:"track",track:e}))]:[]}_renderHeader(t,e){const s=this.folder.length===0,r=t?.path??this.folder,i=r.at(-1)??"Dropbox",n=r.at(-2)??"Dropbox";return Gt({back:s?void 0:{label:n,path:de(this.folder.slice(0,-1))},title:i,below:E(!e&&r.length>1,()=>c`<p class="rl-text-m rl-text-truncate ms-text-muted">${r.join(" › ")}</p>`)})}_renderEmpty(){return c`
            <section class="rl-column rl-gap-l rl-width-m rl-center-self rl-padding-x-l rl-padding-y-2xl">
                <h1 class="rl-text-xl rl-font-bold">Your ${Te} folder is ready</h1>
                <p class="ms-text-muted">
                    Put MP3s in <strong>Dropbox › Apps › ${Te}</strong> (the folder Dropbox created for ${or}),
                    in whatever folders you like, then refresh.
                </p>
                <ul class="rl-column rl-gap-xs ms-text-muted ms-empty-list">
                    <li>On the Dropbox website: open the folder and drag files in, or use Upload.</li>
                    <li>Already in your Dropbox: select the files, then ⋯ › Copy or Move to Apps › ${Te}.</li>
                    <li>With the Dropbox app on this Mac: drag them into the folder in Finder.</li>
                </ul>
                <div>
                    <wa-button variant="brand" @click=${this._handleRefresh}>Refresh</wa-button>
                </div>
            </section>
        `}};Wa([f({attribute:!1})],vi.prototype,"folder",2);Wa([f({type:Boolean})],vi.prototype,"embedded",2);vi=Wa([T("ms-dropbox-source")],vi);var c4=Object.defineProperty,d4=Object.getOwnPropertyDescriptor,Ep=(t,e,s,r)=>{for(var i=r>1?void 0:r?d4(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&c4(e,s,i),i};let Io=class extends z{constructor(){super(...arguments),this.route={page:"library"},this._connection=new x(this,Dt),this._error=new x(this,ju)}updated(){this.route.source===void 0&&this._connection.value==="connected"&&j(de([]),{replace:!0})}render(){const{route:t}=this,s=!(this._connection.value==="connected")||t.source===void 0||t.folder.length===0;return c`
            <div class="ms-library rl-column">
                ${E(s,()=>Gt({title:"Library",add:{label:"+ Add music",sheet:"add-source"}}))}
                ${this._renderBody(t,s)}
            </div>
        `}_renderBody(t,e){const s=this._connection.value;return s==="connected"&&t.source==="dropbox"?c`<ms-dropbox-source class="rl-height-fill" .folder=${t.folder} ?embedded=${e}></ms-dropbox-source>`:s==="restoring"||s==="connected"?c`
                <div class="rl-column rl-align-center rl-padding-y-2xl" role="status" aria-label="Loading">
                    <wa-spinner class="ms-page-spinner"></wa-spinner>
                </div>
            `:this._renderNotConnected()}_renderNotConnected(){const t=this._connection.value==="error"?this._error.value:void 0;return c`
            <div class="rl-column rl-gap-l rl-padding-y-m rl-height-fill rl-scroll">
                ${E(t,e=>c`
                    <div class="ms-notice ms-notice--danger ms-radio-notice rl-padding-m rl-radius-m" role="alert">${Lp(e)}</div>
                `)}
                ${He("No music in your library")}
            </div>
        `}};Ep([f({attribute:!1})],Io.prototype,"route",2);Io=Ep([T("ms-library-page")],Io);const u4={"invalid-url":"That isn’t a web link. Paste the stream’s address, starting with http:// or https://.","playlist-unreadable":"Couldn’t open this playlist file: its server doesn’t let other sites read it. Open the link yourself and paste the stream address from inside it.","playlist-empty":"This playlist file doesn’t name a stream.",insecure:"This stream only works over plain http://, which browsers block on a secure page like this one, so it can’t be added. Look for an https:// address for the station.",unplayable:"Couldn’t play this stream here. It may be offline, in a format this browser can’t play, or not a stream at all."},h4="Couldn’t connect to this station. It may be offline, or its stream may not play in this browser. Press play to try again.";function Tp(t){switch(t.status){case"error":return"Couldn’t connect to this station";case"loading":return t.stationReconnects>0?"Reconnecting…":"Connecting…";default:return"Live radio"}}function Ya(t){switch(t){case"checking":return"Checking that it plays here…";case"failed":return"Doesn’t play here";default:return}}var p4=Object.defineProperty,f4=Object.getOwnPropertyDescriptor,Rp=(t,e,s,r)=>{for(var i=r>1?void 0:r?f4(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&p4(e,s,i),i};let Fo=class extends z{constructor(){super(...arguments),this.large=!1,this._status=new x(this,Ss)}_handleClick(){w.dispatch(rn())}render(){const t=this._status.value,e=t==="playing";return c`
            <button class="ms-play-btn" @click=${this._handleClick} aria-label=${e?"Pause":"Play"}>
                ${t==="loading"?c`<wa-spinner></wa-spinner>`:e?Ey:gs}
            </button>
        `}};Rp([f({type:Boolean,reflect:!0})],Fo.prototype,"large",2);Fo=Rp([T("ms-play-button")],Fo);var m4=Object.defineProperty,g4=Object.getOwnPropertyDescriptor,Ka=(t,e,s,r)=>{for(var i=r>1?void 0:r?g4(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&m4(e,s,i),i};let wi=class extends z{constructor(){super(...arguments),this._player=new x(this,ks)}_handleInput(t){this._dragPosition=t.target.value}_handleCommit(t){const e=t.target.value;this._dragPosition=void 0,w.dispatch(pi(e))}render(){const t=this._player.value,e=t.duration??this.fallbackDuration,s=this._dragPosition??t.position;return c`
            <div class="rl-row rl-nowrap rl-gap-m">
                <span class="ms-player-time rl-text-s ms-text-muted">${Pt(s)}</span>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <wa-slider
                        class="ms-progress rl-width-fill"
                        label="Seek"
                        min="0"
                        max=${e??0}
                        step="0.1"
                        .value=${s}
                        .valueFormatter=${Pt}
                        ?disabled=${!e}
                        @input=${this._handleInput}
                        @change=${this._handleCommit}
                    ></wa-slider>
                    <span class="ms-player-time rl-text-s ms-text-muted">${Pt(e)}</span>
                </div>
            </div>
        `}};Ka([f({type:Number})],wi.prototype,"fallbackDuration",2);Ka([D()],wi.prototype,"_dragPosition",2);wi=Ka([T("ms-seek-bar")],wi);var v4=Object.defineProperty,w4=Object.getOwnPropertyDescriptor,Rs=(t,e,s,r)=>{for(var i=r>1?void 0:r?w4(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&v4(e,s,i),i};let qe=class extends z{constructor(){super(...arguments),this.seed="",this.station=!1,this.video=!1,this._failed=!1}willUpdate(t){t.has("icon")&&(this._failed=!1)}_handleError(){this._failed=!0}render(){const t=this.video&&this.icon&&!this._failed?c`<img class="ms-cover-img" src=${this.icon} alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" @error=${this._handleError}>`:void 0;return c`
            <span class="ms-cover-tile rl-frame" style=${st({"--cover-hue":String(ov(this.seed))})} aria-hidden="true">
                ${t??(this.station?Ha:this.video?Cp:sr)}
            </span>
        `}};Rs([f()],qe.prototype,"seed",2);Rs([f({type:Boolean})],qe.prototype,"station",2);Rs([f({type:Boolean})],qe.prototype,"video",2);Rs([f()],qe.prototype,"icon",2);Rs([D()],qe.prototype,"_failed",2);qe=Rs([T("ms-cover-tile")],qe);var y4=Object.defineProperty,b4=Object.getOwnPropertyDescriptor,Pp=(t,e,s,r)=>{for(var i=r>1?void 0:r?b4(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&y4(e,s,i),i};const _4=4,x4=200;function C4(t){switch(t.kind){case"track":return t.track.title;case"station":return t.station.name;case"video":return t.video.title}}let Do=class extends z{constructor(){super(...arguments),this._now=new x(this,be),this._player=new x(this,ks),this._order=new x(this,Es)}updated(){if(!this.isConnected)return;const t=this._videoFrame??void 0;t!==this._docked&&(this._docked&&ls().undock(this._docked),this._docked=t,t&&ls().dock(t))}disconnectedCallback(){super.disconnectedCallback(),this._docked&&ls().undock(this._docked),this._docked=void 0}_handleOpen(){j(Vs("player"))}_handleClose(){w.dispatch(sp())}_handlePrevious(){w.dispatch(an())}_handleNext(){w.dispatch(tr())}_handlePointerDown(t){!t.isPrimary||t.button!==0||t.target.closest("button")||(t.currentTarget.setPointerCapture(t.pointerId),this._drag={pointerId:t.pointerId,x:t.clientX,y:t.clientY,from:this.getBoundingClientRect(),moved:!1})}_handlePointerMove(t){const e=this._drag;if(e?.pointerId!==t.pointerId)return;const s=t.clientX-e.x,r=t.clientY-e.y;if(!e.moved&&Math.hypot(s,r)<_4)return;e.moved=!0;const{from:i}=e,n=Math.min(Math.max(s,-i.left),window.innerWidth-i.right),o=Math.min(Math.max(r,-i.top),window.innerHeight-i.bottom);this.style.transform=`translate(${n}px, ${o}px)`}_handlePointerUp(t){const e=this._drag;if(e?.pointerId!==t.pointerId||(this._drag=void 0,!e.moved))return;const s=this.getBoundingClientRect();this.style.removeProperty("transform");const r=(this.parentElement??document.documentElement).getBoundingClientRect(),i=s.top+s.height/2<r.top+r.height/2?"top":"bottom";w.dispatch(Ba(i)),this._settle(s)}_settle(t){window.matchMedia("(prefers-reduced-motion: reduce)").matches||requestAnimationFrame(()=>{const e=this.getBoundingClientRect(),s=`translate(${t.left-e.left}px, ${t.top-e.top}px)`;this.animate([{transform:s},{transform:"none"}],{duration:x4,easing:"cubic-bezier(0.2, 0, 0, 1)"})})}render(){const t=this._now.value;if(!t)return $;const e=C4(t),s=t.kind==="video"&&this._player.value.status==="error";return c`
            <section class="ms-box rl-column" aria-label="Now playing">
                <div
                    class="ms-box-strip rl-row rl-nowrap rl-gap-xs"
                    @pointerdown=${this._handlePointerDown}
                    @pointermove=${this._handlePointerMove}
                    @pointerup=${this._handlePointerUp}
                    @pointercancel=${this._handlePointerUp}
                >
                    ${s?c`<span class="ms-box-title ms-box-error rl-text-s rl-font-bold rl-text-truncate rl-width-fill" role="alert" title=${e}>Couldn’t play this video</span>`:c`<span class="ms-box-title rl-text-s rl-font-bold rl-text-truncate rl-width-fill" title=${e}>${e}</span>`}
                    <button class="ms-icon-btn ms-box-btn" aria-label="Open the Player" title="Open the Player" @click=${this._handleOpen}>${Fy}</button>
                    <button class="ms-icon-btn ms-box-btn" aria-label="Pause and close" title="Pause and close" @click=${this._handleClose}>${Ie}</button>
                </div>
                <div class="ms-box-frame">${this._renderFrame(t)}</div>
            </section>
        `}_renderFrame(t){switch(t.kind){case"track":{const{track:e}=t,s=this._player.value.status==="error";return this._renderFile(_t(e.id),e.title,e.album??e.folder,[e.artist??e.folder.slice(e.folder.lastIndexOf("/")+1),s?void 0:ka(e)],s?"Couldn’t play this track":void 0,e.durationSec)}case"station":return this._renderStation(t.station.ref,t.station.name,t.station.subtitle);case"video":return this._renderVideo(t.video.thumbnail)}}_renderFile(t,e,s,r,i,n){const{next:o}=this._order.value;return c`
            <div class="ms-box-card rl-column rl-nowrap rl-justify-between">
                <div class="rl-row rl-nowrap rl-gap-s">
                    <ms-cover-tile class="ms-cover" .seed=${s}></ms-cover-tile>
                    <div class="ms-box-text rl-column rl-width-fill">
                        ${r.filter(Boolean).map(a=>c`<span class="rl-text-s rl-text-truncate ms-text-muted">${a}</span>`)}
                        ${E(i,()=>c`<span class="rl-text-s rl-text-truncate ms-box-error" role="alert">${i}</span>`)}
                    </div>
                </div>
                <ms-seek-bar class="ms-box-seek" .fallbackDuration=${n}></ms-seek-bar>
                <div class="rl-row rl-nowrap rl-justify-center rl-gap-s">
                    <button class="ms-icon-btn ms-box-skip" @click=${this._handlePrevious} aria-label="Previous track">${ja}</button>
                    <ms-play-button></ms-play-button>
                    <button class="ms-icon-btn ms-box-skip" @click=${this._handleNext} ?disabled=${!o} aria-label="Next track">${Ua}</button>
                </div>
                ${this._renderActions(t,e)}
            </div>
        `}_renderStation(t,e,s){const r=this._player.value,i=r.status==="error";return c`
            <div class="ms-box-card rl-column rl-nowrap rl-justify-between">
                <div class="rl-row rl-nowrap rl-gap-s">
                    <ms-cover-tile class="ms-cover" station .seed=${e}></ms-cover-tile>
                    <div class="ms-box-text rl-column rl-width-fill">
                        <span class="rl-row rl-nowrap rl-gap-xs">
                            ${E(r.status==="playing",()=>c`<span class="ms-live-badge rl-text-s rl-font-bold rl-text-uppercase">Live</span>`)}
                            <span class=${i?"rl-text-s rl-text-truncate ms-box-error":"rl-text-s rl-text-truncate ms-text-muted"} role=${i?"alert":"status"}>${Tp(r)}</span>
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
        `}};Pp([V(".ms-box-video")],Do.prototype,"_videoFrame",2);Do=Pp([T("ms-player-box")],Do);function Mp(t,e,s){return c`
        <p role="alert">Clear all your recent plays? This can’t be undone.</p>
        <div class="rl-row rl-gap-m">
            <wa-button size=${s} @click=${t}>Cancel</wa-button>
            <wa-button size=${s} variant="danger" @click=${e}>Clear recent plays</wa-button>
        </div>
    `}const $4={"playback-failed":"Couldn’t play this file. It may be damaged or not really an MP3.","missing-scope":"Playing needs the files.content.read permission. Enable it in the Dropbox App Console, then disconnect and connect again.",network:"Couldn’t reach Dropbox. Check your connection, then press play.","rate-limited":"Dropbox is busy right now. Press play again in a minute."},k4={"video-unavailable":"This video isn’t available any more. It may have been removed or made private.","video-embedding-blocked":"This video’s owner doesn’t allow it to play outside YouTube. You can still open it there.","playback-failed":"Couldn’t play this video. YouTube’s player may be blocked or offline. Press play to try again."},Op="Something went wrong. Press play to try again.";function zp(t,e,s){return c`
        <div class="rl-row rl-nowrap rl-justify-between">
            <ms-item-actions class="ms-now-actions" show="heart" .ref=${e} label=${s}></ms-item-actions>
            ${t}
            <ms-item-actions class="ms-now-actions" show="more" .ref=${e} label=${s}></ms-item-actions>
        </div>
    `}var S4=Object.getOwnPropertyDescriptor,L4=(t,e,s,r)=>{for(var i=r>1?void 0:r?S4(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=o(i)||i);return i};let Jc=class extends z{constructor(){super(...arguments),this._player=new x(this,ks)}_handleVolumeInput(t){w.dispatch(ph(t.target.value))}_handleMute(){w.dispatch(fh())}render(){const t=this._player.value,e=t.muted||t.volume===0;return c`
            <div class="ms-player-volume rl-row rl-nowrap rl-gap-s">
                <button class="ms-icon-btn" @click=${this._handleMute} aria-label=${e?"Unmute":"Mute"}>
                    ${e?Ry:Ty}
                </button>
                <wa-slider
                    class="ms-volume rl-width-fill"
                    label="Volume"
                    min="0"
                    max="1"
                    step="0.01"
                    .value=${t.muted?0:t.volume}
                    .valueFormatter=${A4}
                    @input=${this._handleVolumeInput}
                ></wa-slider>
            </div>
        `}};Jc=L4([T("ms-volume-control")],Jc);function A4(t){return`${Math.round(t*100)}%`}var E4=Object.defineProperty,T4=Object.getOwnPropertyDescriptor,Xa=(t,e,s,r)=>{for(var i=r>1?void 0:r?T4(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&E4(e,s,i),i};const R4={"ms-now":!0,"rl-column":!0,"rl-gap-l":!0},P4={"rl-row":!0,"rl-nowrap":!0,"rl-gap-xl":!0};let yi=class extends z{constructor(){super(...arguments),this.compact=!1,this._player=new x(this,ks),this._track=new x(this,Ls),this._order=new x(this,Es)}_handleSeekInput(t){this._dragPosition=t.target.value}_handleSeekCommit(t){const e=t.target.value;this._dragPosition=void 0,w.dispatch(pi(e))}_handlePrevious(){w.dispatch(an())}_handleNext(){w.dispatch(tr())}_handleOpenFolder(){const t=this._track.value?.folder;j(de(t?t.split("/"):[]))}render(){const t=this._track.value;if(!t)return $;const e=this._player.value,s=e.status==="error"?$4[e.error??"playback-failed"]??Op:void 0;return c`
            <section class=${P({...R4,"ms-now--compact":this.compact})} aria-label="Now playing">
                <div class="rl-row rl-nowrap rl-gap-l">
                    <ms-cover-tile class="ms-cover" .seed=${t.album??t.folder}></ms-cover-tile>
                    <div class="ms-now-text rl-column rl-width-fill rl-gap-xs">
                        <div class="rl-row rl-nowrap rl-gap-s">
                            <h2 class="ms-now-title rl-text-l rl-font-bold rl-width-fill">${t.title}</h2>
                            ${E(!this.compact,()=>c`<ms-item-actions class="ms-now-actions" .ref=${_t(t.id)} label=${t.title}></ms-item-actions>`)}
                        </div>
                        ${this.compact?[t.artist,ka(t)].filter(Boolean).map(r=>c`<p class="rl-text-truncate ms-text-muted">${r}</p>`):c`<p class="rl-text-truncate ms-text-muted">${Sa(t)}</p>`}
                        ${this.compact?$:this._renderFolderLink(t.folder)}
                        ${this.compact?$:this._renderTransport()}
                    </div>
                </div>
                ${s?c`<div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${s}</div>`:$}
                ${this._renderSeek(t.durationSec)}
                ${E(this.compact,()=>zp(this._renderTransport(),_t(t.id),t.title))}
            </section>
        `}_renderFolderLink(t){return c`
            <button class="ms-now-folder rl-row rl-nowrap rl-gap-xs rl-text-m" @click=${this._handleOpenFolder}>
                ${dn}
                <span class="rl-text-truncate rl-width-fill">${t?t.split("/").join(" › "):"Library"}</span>
            </button>
        `}_renderTransport(){const{next:t}=this._order.value;return c`
            <div class="ms-transport rl-row rl-nowrap rl-gap-l">
                <button class="ms-icon-btn ms-skip-btn" @click=${this._handlePrevious} aria-label="Previous track">${ja}</button>
                <ms-play-button large></ms-play-button>
                <button class="ms-icon-btn ms-skip-btn" @click=${this._handleNext} ?disabled=${!t} aria-label="Next track">${Ua}</button>
            </div>
        `}_renderSeek(t){const e=this._player.value,s=e.duration??t,r=this._dragPosition??e.position;return c`
            <div class=${P(this.compact?{"rl-column":!0}:P4)}>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class="ms-player-time rl-text-s ms-text-muted">${Pt(r)}</span>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <wa-slider
                            class="ms-progress rl-width-fill"
                            label="Seek"
                            min="0"
                            max=${s??0}
                            step="0.1"
                            .value=${r}
                            .valueFormatter=${Pt}
                            ?disabled=${!s}
                            @input=${this._handleSeekInput}
                            @change=${this._handleSeekCommit}
                        ></wa-slider>
                        <span class="ms-player-time rl-text-s ms-text-muted">${Pt(s)}</span>
                    </div>
                </div>
                ${this.compact?$:c`<ms-volume-control></ms-volume-control>`}
            </div>
        `}};Xa([f({type:Boolean})],yi.prototype,"compact",2);Xa([D()],yi.prototype,"_dragPosition",2);yi=Xa([T("ms-now-playing")],yi);const M4=["folder","artist","channel","similar","playlists","favorites","recent"],Ip={track:["folder","artist","playlists","favorites","recent"],video:["channel","playlists","favorites","recent"],station:["similar","playlists","favorites","recent"]};function Zc(t){return Ip[t]}function Qc(t,e){const s=Ip[e];return s.includes(t)?t:s[0]}const Fp="ms.sense.tab",td="folder";function O4(t){return M4.some(e=>e===t)}function z4(t){try{const e=t.getItem(Fp);return O4(e)?e:td}catch{return td}}function I4(t,e){try{t.setItem(Fp,e)}catch{}}function F4(t){const{tracks:e,videos:s,stations:r}=Sh(t);return e+s>0&&r>0}function Bo(t,e){return e==="all"?t.entries:t.entries.filter(s=>s.snapshot.kind==="station"==(e==="station"))}function No(t,e){return e==="all"?{kind:"playlist",playlistId:t.id}:{kind:"list",refs:Bo(t,e).map(s=>s.ref)}}function D4(t,e){return t.find(e)}function ed(t){if(t.available)switch(t.kind){case"track":return de(t.track.folder?t.track.folder.split("/"):[]);case"video":return zl();case"station":return ie({view:"home"})}switch(G(t.ref)?.kind){case"video":return zl();case"station":return ie({view:"home"});default:return}}function Dp(t){switch(t){case"not-connected":return"Dropbox is not connected";case"loading":return"Loading your library…";case"load-failed":return"Couldn’t load your library";case"not-in-library":return"No longer in your library";case"station-removed":return"Station removed";case"video-removed":return"Video removed"}}function Ga(t,e={}){const{currentStationRef:s,status:r}=w.getState().player;t===s&&(r==="playing"||r==="loading")?e.stay||j("/player"):w.dispatch(Et({ref:t,context:e.context??null}))}function Bp(t,e={}){const{currentVideoRef:s,status:r}=w.getState().player;t===s&&r!=="error"||w.dispatch(je({ref:t,context:e.context??null})),e.stay||j("/player")}var B4=Object.defineProperty,N4=Object.getOwnPropertyDescriptor,Xe=(t,e,s,r)=>{for(var i=r>1?void 0:r?N4(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&B4(e,s,i),i};function V4(t){const e=G(t)?.kind;return e==="station"||e==="video"?e:"track"}const j4={"ms-row":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-m":!0},sd={regular:52,compact:60},hn=W([t=>t.library.tracks.entities,t=>t.library.scan.status,t=>t.connection.status,t=>t.radio.stations,t=>t.radio.found,t=>t.radio.failed,t=>t.radio.checking,$s],(...t)=>t);let pe=class extends z{constructor(){super(...arguments),this.items=[],this.compact=!1,this.stay=!1,this.search=!1,this._inputs=new x(this,hn),this._currentTrackId=new x(this,Oa),this._currentStationRef=new x(this,vh),this._currentVideoRef=new x(this,Av),this._status=new x(this,Ss)}_handleClick(t){const e=t.target;if(e.closest("ms-item-actions"))return;const s=e.closest(".ms-row")?.dataset.ref;if(!s)return;const r=w.getState(),i=pt(r,s);if(e.closest(".ms-row-go")){const a=ed(i);a&&j(a,{reveal:s});return}if(!i.available)return;const n=this.context===void 0?{kind:"list",refs:this.items.map(a=>a.ref)}:this.context??void 0,o=this.stay||this.search;i.kind==="track"?qa(i.track.id,{stay:o,context:n}):i.kind==="video"?Bp(s,{stay:o,context:n}):Ga(s,{stay:o,context:n})}render(){this._inputs.value;const t=w.getState(),e=this.compact?sd.compact:sd.regular;return c`
            <div
                class=${P({"ms-item-list":!0,"ms-rows--compact":this.compact})}
                style=${st({"--ms-row-h":`${e}px`})}
                role="list"
                @click=${this._handleClick}
            >
                ${Qt(this.items,s=>s.ref,s=>this._renderRow(s,pt(t,s.ref)))}
            </div>
        `}_renderRow(t,e){const s=e.available?e.kind:t.snapshot?.kind??V4(t.ref),r=e.available&&this._isCurrent(e),i=r&&this._status.value==="playing";let n,o,a;return e.available?e.kind==="track"?(n=e.track.title,o=this.compact?[e.track.artist,Pt(e.track.durationSec)].filter(Boolean).join(" · "):e.track.artist??"–",a=this.compact?void 0:Pt(e.track.durationSec)):e.kind==="video"?(n=e.video.title,o=e.video.subtitle):(n=e.station.name,o=Ya(Pa(w.getState(),e.station.id))??e.station.subtitle):(n=t.snapshot?.title||(s==="station"?"A station":"A track"),o=Dp(e.reason)),c`
            <div
                class=${P({...j4,"ms-row--current":r,"ms-row--unavailable":!e.available})}
                data-ref=${t.ref}
                role="listitem"
                aria-current=${r?"true":$}
                aria-disabled=${e.available?$:"true"}
            >
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    ${this._renderLead(e,s,r,i,n)}
                    ${this.compact?c`
                            <div class="rl-column rl-width-fill">
                                <button class="ms-row-main rl-text-truncate" ?disabled=${!e.available}>${n}</button>
                                <span class="rl-text-s rl-text-truncate ms-text-muted">${o}</span>
                            </div>
                        `:c`
                            <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                                <button class="ms-row-main rl-text-truncate rl-width-fill" ?disabled=${!e.available}>${n}</button>
                                <span class="rl-text-truncate rl-width-fill ms-text-muted">${o}</span>
                            </div>
                        `}
                </div>
                ${this.search?this._renderSearchActions(e,n):c`
                        <div class="rl-row rl-nowrap rl-gap-m">
                            ${E(a,l=>c`<span class="ms-row-time rl-text-m ms-text-muted">${l}</span>`)}
                            <ms-item-actions show="more" .ref=${t.ref} label=${n} playlist-id=${this.playlistId??$}></ms-item-actions>
                        </div>
                    `}
            </div>
        `}_renderSearchActions(t,e){return c`
            <div class="ms-row-actions rl-row rl-nowrap rl-gap-xs">
                <button class="ms-icon-btn ms-row-play" aria-label="Play ${e}" ?disabled=${!t.available}>${gs}</button>
                <button class="ms-icon-btn ms-row-go" aria-label="Show where ${e} is" ?disabled=${ed(t)===void 0}>${he}</button>
            </div>
        `}_isCurrent(t){switch(t.kind){case"track":return t.track.id===this._currentTrackId.value;case"station":return t.ref===this._currentStationRef.value;case"video":return t.ref===this._currentVideoRef.value}}_renderLead(t,e,s,r,i){if(e==="video"){const o=t.available&&t.kind==="video"?t.video:void 0;return c`
                <span class="ms-row-lead">
                    <ms-cover-tile
                        class=${P({"ms-row-cover":!0,"ms-now-icon--playing":r})}
                        video
                        .seed=${i}
                        .icon=${o?.thumbnail}
                    ></ms-cover-tile>
                </span>
            `}if(e==="station")return c`
                <span class="ms-row-lead">
                    <ms-cover-tile class=${P({"ms-row-cover":!0,"ms-now-icon--playing":r})} station .seed=${i}></ms-cover-tile>
                </span>
            `;const n=s?c`<span class=${P({"ms-row-icon":!0,"ms-now-icon":!0,"ms-now-icon--playing":r})}>${sr}</span>`:c`<span class="ms-row-icon ms-row-icon--play">${t.available&&!this.search?gs:sr}</span>`;return c`<span class="ms-row-lead">${n}</span>`}};Xe([f({attribute:!1})],pe.prototype,"items",2);Xe([f({type:Boolean})],pe.prototype,"compact",2);Xe([f({type:Boolean})],pe.prototype,"stay",2);Xe([f({type:Boolean})],pe.prototype,"search",2);Xe([f({attribute:!1})],pe.prototype,"context",2);Xe([f({attribute:"playlist-id"})],pe.prototype,"playlistId",2);pe=Xe([T("ms-item-list")],pe);const U4=new Intl.Collator(void 0,{sensitivity:"base"});function H4(t,e){const s=new Set(t.tags);return e.filter(r=>r.ref!==t.ref).map(r=>({other:r,shared:r.tags.filter(i=>s.has(i)).length,sameCountry:t.country!==void 0&&r.country===t.country})).filter(({shared:r,sameCountry:i})=>r>0||i).sort((r,i)=>i.shared-r.shared||Number(i.sameCountry)-Number(r.sameCountry)||U4.compare(r.other.name,i.other.name)).map(({other:r})=>r)}function Vo(t){const[e]=t.tags,{country:s}=t;if(!(e===void 0&&s===void 0))return{...e===void 0?{}:{genre:e},...s===void 0?{}:{country:s}}}var q4=Object.defineProperty,W4=Object.getOwnPropertyDescriptor,Ps=(t,e,s,r)=>{for(var i=r>1?void 0:r?W4(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&q4(e,s,i),i};const Y4={"ms-row":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-m":!0},rd={regular:52,compact:60},K4=t=>t.radio;let We=class extends z{constructor(){super(...arguments),this.stations=[],this.compact=!1,this.stay=!1,this.results=!1,this._currentRef=new x(this,vh),this._status=new x(this,Ss),this._notes=new x(this,K4)}_handleClick(t){const e=t.target;if(e.closest("ms-item-actions"))return;const s=e.closest(".ms-row")?.dataset.ref;s&&Ga(s,{stay:this.stay,context:this.context??{kind:"list",refs:this.stations.map(r=>r.ref)}})}render(){const t=this.compact?rd.compact:rd.regular;return c`
            <div
                class=${P({"ms-station-list":!0,"ms-rows--compact":this.compact})}
                style=${st({"--ms-row-h":`${t}px`})}
                role="list"
                @click=${this._handleClick}
            >
                ${Qt(this.stations,e=>e.ref,e=>this._renderRow(e))}
            </div>
        `}_detail(t){this._notes.value;const e=Ya(Pa(w.getState(),t.id));return e||(this.results?[t.kept?"In your stations":void 0,t.subtitle,t.format].filter(Boolean).join(" · "):t.subtitle)}_renderRow(t){const e=t.ref===this._currentRef.value,s=e&&this._status.value==="playing",r=this._detail(t);return c`
            <div
                class=${P({...Y4,"ms-row--current":e})}
                data-ref=${t.ref}
                title=${t.name}
                role="listitem"
                aria-current=${e?"true":$}
            >
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <ms-cover-tile class=${P({"ms-row-cover":!0,"ms-now-icon--playing":s})} station .seed=${t.name}></ms-cover-tile>
                    ${this.compact?c`
                            <div class="rl-column rl-width-fill">
                                <button class="ms-row-main rl-text-truncate">${t.name}</button>
                                <span class="rl-text-s rl-text-truncate ms-text-muted">${r}</span>
                            </div>
                        `:c`
                            <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                                <button class="ms-row-main rl-text-truncate rl-width-fill">${t.name}</button>
                                <span class="rl-text-truncate rl-width-fill ms-text-muted">${r}</span>
                            </div>
                        `}
                </div>
                <ms-item-actions show="more" .ref=${t.ref} label=${t.name}></ms-item-actions>
            </div>
        `}};Ps([f({attribute:!1})],We.prototype,"stations",2);Ps([f({type:Boolean})],We.prototype,"compact",2);Ps([f({type:Boolean})],We.prototype,"stay",2);Ps([f({attribute:!1})],We.prototype,"context",2);Ps([f({type:Boolean})],We.prototype,"results",2);We=Ps([T("ms-station-list")],We);var X4=Object.defineProperty,G4=Object.getOwnPropertyDescriptor,pn=(t,e,s,r)=>{for(var i=r>1?void 0:r?G4(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&X4(e,s,i),i};let nr=class extends z{constructor(){super(...arguments),this.ref="",this.compact=!1,this.sheet=!1,this._kept=new x(this,pr)}_handleListClick(t){const e=t.target;this.sheet&&e.closest(".ms-row")&&!e.closest("ms-item-actions")&&w.dispatch(le())}_handleFindMore(){const t=Js(w.getState(),this.ref),e=t&&Vo(t);e&&(this.sheet&&w.dispatch(le()),j(ie({view:"stations",filter:e}),{dive:!0}))}render(){this._kept.value;const t=Js(w.getState(),this.ref);if(!t||!Vo(t))return c`<p class="ms-text-muted rl-padding-x-m">A station added by its link has no genre or country to find others by.</p>`;const e=H4(t,this._kept.value);return c`
            ${this.sheet?c`
                    <div class="rl-column rl-gap-xs ms-sheet-head">
                        <h2 class="rl-text-l rl-font-bold rl-text-truncate">More like ${t.name}</h2>
                        <p class="rl-text-m rl-text-truncate ms-text-muted">Your stations that share a genre or the country</p>
                    </div>
                `:$}
            <div class="rl-column rl-gap-s">
                ${e.length>0?c`<ms-station-list .stations=${e} ?compact=${this.compact} ?stay=${!this.sheet} @click=${this._handleListClick}></ms-station-list>`:c`<p class="ms-text-muted rl-padding-x-m">None of your stations share a genre or the country with this one yet.</p>`}
                <div class="ms-nav-list" role="list">
                    <button class="ms-row ms-nav-row rl-row rl-nowrap rl-gap-m rl-padding-x-m" role="listitem" @click=${this._handleFindMore}>
                        <span class="ms-row-icon">${rr}</span>
                        <span class="ms-row-main rl-text-truncate rl-width-fill">Find more online</span>
                        <span class="ms-row-icon ms-text-muted">${he}</span>
                    </button>
                </div>
            </div>
        `}};pn([f()],nr.prototype,"ref",2);pn([f({type:Boolean})],nr.prototype,"compact",2);pn([f({type:Boolean})],nr.prototype,"sheet",2);nr=pn([T("ms-more-like-this")],nr);const J4=1440*60*1e3,Z4=6;function Q4(t,e){const s=Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()),r=Date.UTC(e.getFullYear(),e.getMonth(),e.getDate());return Math.round((r-s)/J4)}function tb(t,e,s){const r=new Date(t),i=new Date(e),n=Q4(r,i);if(n<=0)return r.toLocaleTimeString(s,{hour:"2-digit",minute:"2-digit"});if(n===1)return"Yesterday";if(n<=Z4)return r.toLocaleDateString(s,{weekday:"short"});const o=r.getFullYear()===i.getFullYear();return r.toLocaleDateString(s,o?{day:"numeric",month:"short"}:{day:"numeric",month:"short",year:"numeric"})}var eb=Object.defineProperty,sb=Object.getOwnPropertyDescriptor,Ge=(t,e,s,r)=>{for(var i=r>1?void 0:r?sb(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&eb(e,s,i),i};const Gn={"ms-row":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0,"rl-padding-x-m":!0},id={regular:44,compact:56},rb=4;let fe=class extends z{constructor(){super(),this.rows=[],this.compact=!1,this.viewKey="",this.stay=!1,this._atEnd=!0,this._status=new x(this,Ss),this._viewport=new Ap(this,()=>({count:this.rows.length,rowHeight:this._rowHeight})),this._viewport.scrollTop=Number.POSITIVE_INFINITY}willUpdate(t){t.has("viewKey")&&(this._atEnd=!0,this._viewport.scrollTop=Number.POSITIVE_INFINITY)}updated(){const t=this._scroller;t&&(this._viewport.attach(t),this._atEnd&&(t.scrollTop=t.scrollHeight))}get _rowHeight(){return this.compact?id.compact:id.regular}_handleScroll(){this._viewport.handleScroll();const t=this._scroller;t&&(this._atEnd=t.scrollHeight-t.scrollTop-t.clientHeight<=rb)}_handleLatest(){this._atEnd=!0,this._scroller&&(this._scroller.scrollTop=this._scroller.scrollHeight)}_handleClick(t){const e=t.target;if(t.defaultPrevented||e.closest("ms-item-actions"))return;const s=e.closest(".ms-row"),{track:r,ref:i}=s?.dataset??{};r?qa(r,{stay:this.stay}):i&&G(i)?.kind==="video"?Bp(i,{stay:this.stay}):i&&Ga(i,{stay:this.stay})}_renderRow(t,e,s,r){const i=tb(t.playedAt,s);if(t.kind==="station")return this._renderStation(t,t.station,e,i,r);if(t.kind==="video")return this._renderVideo(t,t.video,e,i,r);const{track:n}=t,o=t.current?c`<span class=${P({"ms-row-icon":!0,"ms-now-icon":!0,"ms-now-icon--playing":r})}>${sr}</span>`:c`<span class="ms-row-icon ms-row-icon--play">${gs}</span>`,a=c`<ms-item-actions show="more" .ref=${_t(n.id)} label=${n.title}></ms-item-actions>`,l=P({...Gn,"ms-row--current":t.current});return this.compact?c`
                <div class=${l} data-track=${n.id} title=${n.path} role="listitem" aria-posinset=${e} aria-setsize=${this.rows.length} aria-current=${t.current?"true":$}>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <span class="ms-row-lead">${o}</span>
                        <div class="rl-column rl-width-fill">
                            <button class="ms-row-main rl-text-truncate">${n.title}</button>
                            <span class="rl-text-s rl-text-truncate ms-text-muted">${[n.artist,i].filter(Boolean).join(" · ")}</span>
                        </div>
                    </div>
                    ${a}
                </div>
            `:c`
            <div class=${l} data-track=${n.id} title=${n.path} role="listitem" aria-posinset=${e} aria-setsize=${this.rows.length} aria-current=${t.current?"true":$}>
                <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class="ms-row-lead">${o}</span>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        <button class="ms-row-main rl-text-truncate rl-width-fill">${n.title}</button>
                        <span class="rl-text-truncate rl-width-fill ms-text-muted">${n.artist??"–"}</span>
                        <span class="rl-text-truncate rl-width-fill ms-text-muted">${n.album??"–"}</span>
                    </div>
                </div>
                <div class="rl-row rl-nowrap rl-gap-m">
                    <span class="ms-row-when rl-text-m ms-text-muted">${i}</span>
                    ${a}
                </div>
            </div>
        `}_renderStation(t,e,s,r,i){const n=P({...Gn,"ms-row--current":t.current}),o=c`
            <span class="ms-row-lead">
                <ms-cover-tile class=${P({"ms-row-cover":!0,"ms-now-icon--playing":t.current&&i})} station .seed=${e.name}></ms-cover-tile>
            </span>
        `,a=c`<ms-item-actions show="more" .ref=${e.ref} label=${e.name}></ms-item-actions>`;return this.compact?c`
                <div class=${n} data-ref=${e.ref} title=${e.name} role="listitem" aria-posinset=${s} aria-setsize=${this.rows.length} aria-current=${t.current?"true":$}>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        ${o}
                        <div class="rl-column rl-width-fill">
                            <button class="ms-row-main rl-text-truncate">${e.name}</button>
                            <span class="rl-text-s rl-text-truncate ms-text-muted">${["Live radio",r].join(" · ")}</span>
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
                    <span class="ms-row-when rl-text-m ms-text-muted">${r}</span>
                    ${a}
                </div>
            </div>
        `}_renderVideo(t,e,s,r,i){const n=P({...Gn,"ms-row--current":t.current}),o=c`
            <span class="ms-row-lead">
                <ms-cover-tile class=${P({"ms-row-cover":!0,"ms-now-icon--playing":t.current&&i})} video .seed=${e.title} .icon=${e.thumbnail}></ms-cover-tile>
            </span>
        `,a=c`<ms-item-actions show="more" .ref=${e.ref} label=${e.title}></ms-item-actions>`;return this.compact?c`
                <div class=${n} data-ref=${e.ref} title=${e.title} role="listitem" aria-posinset=${s} aria-setsize=${this.rows.length} aria-current=${t.current?"true":$}>
                    <div class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                        ${o}
                        <div class="rl-column rl-width-fill">
                            <button class="ms-row-main rl-text-truncate">${e.title}</button>
                            <span class="rl-text-s rl-text-truncate ms-text-muted">${[e.artist??e.channel,r].filter(Boolean).join(" · ")}</span>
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
                    <span class="ms-row-when rl-text-m ms-text-muted">${r}</span>
                    ${a}
                </div>
            </div>
        `}render(){const t=this._status.value==="playing",e=this._rowHeight,{first:s,end:r}=this._viewport.range,i=Date.now();return c`
            <div class=${P({"ms-recent-list":!0,"ms-rows--compact":this.compact,"rl-column":!0})} style=${st({"--ms-row-h":`${e}px`})}>
                <div class="ms-row-scroller rl-height-fill" @scroll=${this._handleScroll} @click=${this._handleClick}>
                    <div class="ms-row-spacer" style=${st({height:`${this.rows.length*e}px`})}>
                        <div class="ms-row-window" role="list" style=${st({transform:`translateY(${s*e}px)`})}>
                            ${Qt(this.rows.slice(s,r),n=>n.key,(n,o)=>this._renderRow(n,s+o+1,i,t))}
                        </div>
                    </div>
                </div>
                ${this._atEnd?$:c`
                    <button class="ms-latest-btn rl-row rl-nowrap rl-gap-xs" @click=${this._handleLatest}>
                        ${Iy}
                        Latest
                    </button>
                `}
            </div>
        `}};Ge([f({attribute:!1})],fe.prototype,"rows",2);Ge([f({type:Boolean})],fe.prototype,"compact",2);Ge([f({attribute:"view-key"})],fe.prototype,"viewKey",2);Ge([f({type:Boolean})],fe.prototype,"stay",2);Ge([D()],fe.prototype,"_atEnd",2);Ge([V(".ms-row-scroller")],fe.prototype,"_scroller",2);fe=Ge([T("ms-recent-list")],fe);var ib=Object.defineProperty,nb=Object.getOwnPropertyDescriptor,Ms=(t,e,s,r)=>{for(var i=r>1?void 0:r?nb(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&ib(e,s,i),i};const ob={folder:{label:"This folder",short:"Folder"},artist:{label:"Artist",short:"Artist"},channel:{label:"Channel",short:"Channel"},similar:{label:"More like this",short:"More like this"},playlists:{label:"Playlists",short:"Lists"},favorites:{label:"Favorites",short:"Favs"},recent:{label:"Recent",short:"Recent"}},nd=t=>t.map(e=>({kind:"track",track:e}));function ab(t){return`${t.toLocaleString()} ${t===1?"track":"tracks"}`}function Np(t){return t.by==="artist"?`by ${t.label}`:`from ${t.label}`}function lb(t){return t?t.by==="stations"?"No favorite stations yet":`No favorites ${Np(t)} yet`:"No favorites yet"}function cb(t){return!t||t.by==="stations"?"Nothing played yet":`Nothing ${Np(t)} played yet`}let Ye=class extends z{constructor(){super(...arguments),this.compact=!1,this._tab=z4(sessionStorage),this._favoritesScope="narrowed",this._recentScope="all",this._confirmingClear=!1,this._now=new x(this,be),this._siblings=new x(this,uw),this._albums=new x(this,hw),this._channel=new x(this,pw),this._playlists=new x(this,fw),this._favorites=new x(this,ep),this._narrowedFavorites=new x(this,vw),this._favoritesNarrowing=new x(this,tp),this._recent=new x(this,Da),this._narrowedRecent=new x(this,gw),this._recentNarrowing=new x(this,Qh),this._stored=new x(this,Gh),this._awaitsListing=new x(this,Xh)}_select(t){this._tab=t,I4(sessionStorage,t)}_handleKeydown(t){const e=this._now.value;if(!e)return;const s=Zc(e.kind),r=s.indexOf(Qc(this._tab,e.kind)),i=t.key==="ArrowRight"?r+1:t.key==="ArrowLeft"?r-1:t.key==="Home"?0:t.key==="End"?s.length-1:void 0;i!==void 0&&(t.preventDefault(),this._select(s[(i+s.length)%s.length]),this.updateComplete.then(()=>this.querySelector("[role=tab][aria-selected=true]")?.focus()))}_handleAskClear(){this._confirmingClear=!0}_handleCancelClear(){this._confirmingClear=!1}_handleClear(){w.dispatch(Kh()),this._confirmingClear=!1}render(){const t=this._now.value;if(!t)return $;const e=Qc(this._tab,t.kind);return c`
            <div class="ms-sense rl-column">
                <div class="ms-sense-strip rl-row rl-nowrap rl-gap-xs" role="tablist" aria-label="What to play next" @keydown=${this._handleKeydown}>
                    ${Zc(t.kind).map(s=>this._renderTab(s,s===e,t))}
                </div>
                <div class="ms-sense-panel rl-column rl-height-fill" role="tabpanel" id="ms-sense-panel" aria-labelledby="ms-sense-tab-${e}">
                    ${this._renderPanel(e,t)}
                </div>
            </div>
        `}_renderTab(t,e,s){const r=ob[t],i=t==="artist"&&s.kind==="track"?s.track.artist:t==="channel"&&s.kind==="video"?s.video.channel:void 0,n=i&&!this.compact?i:this.compact?r.short:r.label;return c`
            <button
                class=${P({"ms-sense-tab":!0,"ms-sense-tab--selected":e})}
                role="tab"
                id="ms-sense-tab-${t}"
                aria-selected=${e?"true":"false"}
                aria-controls="ms-sense-panel"
                tabindex=${e?"0":"-1"}
                @click=${()=>this._select(t)}
            ><span class="rl-text-truncate">${n}</span></button>
        `}_renderPanel(t,e){switch(t){case"folder":return e.kind==="track"?this._renderFolder(e.track):$;case"artist":return e.kind==="track"?this._renderArtist(e.track):$;case"channel":return e.kind==="video"?this._renderChannel(e.video.channel):$;case"similar":return this._renderSimilar(e);case"playlists":return this._renderPlaylists();case"favorites":return this._renderFavorites();case"recent":return this._renderRecent()}}_renderTrackList(t,e,s){return c`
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
        `}_renderFolder(t){return this._renderTrackList(nd(this._siblings.value),`sense/folder/${t.folderKey}`,t)}_renderArtist(t){const e=this._albums.value;if(e.length===0)return this._renderEmpty("No artist known for this track","A file named “Artist - Title” gives its artist. Reading the tags will find more.");const s=e.flatMap(r=>[{kind:"heading",key:r.key,title:[r.year,r.name].filter(i=>i!==void 0).join(" · "),detail:ab(r.tracks.length)},...nd(r.tracks)]);return this._renderTrackList(s,`sense/artist/${t.artist?.toLowerCase()??""}`,t)}_renderChannel(t){const e=this._channel.value;return e.length===0?this._renderEmpty(`No other videos from ${t}`,"Videos you add from this channel show up here."):this._renderItems(e.map(s=>({ref:s.ref})))}_renderSimilar(t){return t.kind!=="station"?$:c`
            <div class="rl-scroll rl-height-fill">
                <div class="rl-padding-y-s">
                    <ms-more-like-this .ref=${t.station.ref} ?compact=${this.compact}></ms-more-like-this>
                </div>
            </div>
        `}_renderPlaylists(){const t=this._playlists.value;return t.length===0?this._renderEmpty("Not in a playlist yet","Use ⋯ › Add to playlist to put it in one. Each playlist it is in shows up here."):c`
            <div class="rl-scroll rl-height-fill">
                <div class="rl-column rl-gap-l rl-padding-y-s">
                    ${Qt(t,e=>e.id,e=>c`
                        <section class="rl-column rl-gap-xs" aria-labelledby="ms-sense-list-${e.id}">
                            <h3 id="ms-sense-list-${e.id}" class="ms-section-title rl-row rl-nowrap rl-gap-s rl-text-s rl-padding-x-m">
                                <span class="rl-font-bold rl-text-uppercase rl-text-truncate">${e.name}</span>
                                <span class="ms-text-muted">${Ia(e)}</span>
                            </h3>
                            <ms-item-list
                                .items=${e.entries}
                                .context=${No(e,"all")}
                                playlist-id=${e.id}
                                ?compact=${this.compact}
                                stay
                            ></ms-item-list>
                        </section>
                    `)}
                </div>
            </div>
        `}_renderFavorites(){const t=this._favoritesNarrowing.value,e=t?this._favoritesScope:"all",s=t?this._renderChips(t,e,["narrowed","all"],"All favorites",n=>{this._favoritesScope=n}):$,r=e==="narrowed"?this._narrowedFavorites.value:this._favorites.value,i=r.length>0?this._renderItems(r):this._renderEmpty(lb(e==="narrowed"?t:void 0),"Tap the heart to add one.");return c`
            ${E(t,()=>c`<div class="ms-chips rl-row rl-gap-s rl-padding-x-m rl-padding-y-s">${s}</div>`)}
            ${i}
        `}_renderRecent(){const t=this._recentNarrowing.value,e=t?this._recentScope:"all",s=e==="narrowed"?this._narrowedRecent.value:this._recent.value,r=this._stored.value>0,i=this._awaitsListing.value,n=s.length>0?c`<ms-recent-list class="rl-height-fill" .rows=${s} ?compact=${this.compact} view-key=${e==="all"?"all":t?.label??""} stay></ms-recent-list>`:i?$:this._renderEmpty(cb(e==="narrowed"?t:void 0),"What you play shows up here once you’ve listened for 15 seconds, or 30 to a station.");let o=$;return this._confirmingClear&&r?o=c`<div class="rl-column rl-gap-s rl-padding-x-m rl-padding-y-s">${Mp(this._handleCancelClear,this._handleClear,"s")}</div>`:(t||r)&&(o=c`
                <div class="ms-chips rl-row rl-nowrap rl-gap-s rl-padding-x-m rl-padding-y-s">
                    <div class="rl-row rl-gap-s rl-width-fill">
                        ${t?this._renderChips(t,e,["all","narrowed"],"All recent",a=>{this._recentScope=a}):$}
                    </div>
                    ${E(r,()=>c`<wa-button size="s" @click=${this._handleAskClear}>Clear</wa-button>`)}
                </div>
            `),c`${o}${E(i,()=>c`<ms-scan-status></ms-scan-status>`)}${n}`}_renderChips(t,e,s,r,i){const n={narrowed:t.label,all:r};return c`
            <div class="rl-row rl-gap-s" role="radiogroup">
                ${s.map(o=>c`
                    <button
                        class=${P({"ms-chip":!0,"ms-chip--on":o===e})}
                        role="radio"
                        aria-checked=${o===e?"true":"false"}
                        @click=${()=>i(o)}
                    ><span class="rl-text-truncate">${n[o]}</span></button>
                `)}
            </div>
        `}};Ms([f({type:Boolean})],Ye.prototype,"compact",2);Ms([D()],Ye.prototype,"_tab",2);Ms([D()],Ye.prototype,"_favoritesScope",2);Ms([D()],Ye.prototype,"_recentScope",2);Ms([D()],Ye.prototype,"_confirmingClear",2);Ye=Ms([T("ms-sense-tabs")],Ye);var db=Object.defineProperty,ub=Object.getOwnPropertyDescriptor,Vp=(t,e,s,r)=>{for(var i=r>1?void 0:r?ub(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&db(e,s,i),i};const hb={"ms-now":!0,"rl-column":!0,"rl-gap-l":!0};let jo=class extends z{constructor(){super(...arguments),this.compact=!1,this._player=new x(this,ks),this._station=new x(this,wh),this._order=new x(this,Es)}_handlePrevious(){w.dispatch(an())}_handleNext(){w.dispatch(tr())}render(){const t=this._station.value;if(!t)return $;const e=this._player.value,s=e.status==="playing";return c`
            <section class=${P({...hb,"ms-now--compact":this.compact})} aria-label="Now playing">
                <div class="rl-row rl-nowrap rl-gap-l">
                    <ms-cover-tile class="ms-cover" station .seed=${t.name}></ms-cover-tile>
                    <div class="ms-now-text rl-column rl-width-fill rl-gap-xs">
                        <div class="rl-row rl-nowrap rl-gap-s">
                            <h2 class="ms-now-title rl-text-l rl-font-bold rl-width-fill">${t.name}</h2>
                            ${E(!this.compact,()=>c`<ms-item-actions class="ms-now-actions" .ref=${t.ref} label=${t.name}></ms-item-actions>`)}
                        </div>
                        <p class="rl-row rl-nowrap rl-gap-s">
                            ${s?c`<span class="ms-live-badge rl-text-s rl-font-bold rl-text-uppercase">Live</span>`:$}
                            <span class="rl-text-truncate ms-text-muted" role="status">${Tp(e)}</span>
                        </p>
                        <p class="rl-text-m rl-text-truncate ms-text-muted">${t.subtitle}</p>
                        ${this.compact?$:this._renderControls()}
                    </div>
                </div>
                ${e.status==="error"?c`<div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${h4}</div>`:$}
                ${E(this.compact,()=>zp(this._renderTransport(),t.ref,t.name))}
            </section>
        `}_renderControls(){return c`
            <div class="rl-row rl-nowrap rl-gap-xl">
                ${this._renderTransport()}
                <ms-volume-control></ms-volume-control>
            </div>
        `}_renderTransport(){const{previous:t,next:e}=this._order.value;return c`
            <div class="ms-transport rl-row rl-nowrap rl-gap-l">
                <button class="ms-icon-btn ms-skip-btn" @click=${this._handlePrevious} ?disabled=${!t} aria-label="Previous station">${ja}</button>
                <ms-play-button large></ms-play-button>
                <button class="ms-icon-btn ms-skip-btn" @click=${this._handleNext} ?disabled=${!e} aria-label="Next station">${Ua}</button>
            </div>
        `}};Vp([f({type:Boolean})],jo.prototype,"compact",2);jo=Vp([T("ms-station-now-playing")],jo);var pb=Object.defineProperty,fb=Object.getOwnPropertyDescriptor,jp=(t,e,s,r)=>{for(var i=r>1?void 0:r?fb(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&pb(e,s,i),i};let Uo=class extends z{constructor(){super(...arguments),this._player=new x(this,ks),this._video=new x(this,yh)}updated(){this._stage&&this.isConnected&&ls().dock(this._stage)}disconnectedCallback(){super.disconnectedCallback(),this._stage&&ls().undock(this._stage)}render(){const t=this._video.value;if(!t)return $;const e=this._player.value,s=e.status==="error"?k4[e.error??"playback-failed"]??Op:void 0;return c`
            <section class="ms-now ms-now-video rl-column rl-gap-s" aria-label="Now playing">
                <div class="ms-video-stage rl-frame" role="img" aria-label="The video, ${t.title}"></div>
                <div class="rl-row rl-nowrap rl-gap-s">
                    ${E(e.status==="idle"||e.status==="error",()=>c`<ms-play-button></ms-play-button>`)}
                    <h2 class="ms-now-video-title rl-text-m rl-text-truncate rl-width-fill">
                        <span class="rl-font-bold">${t.title}</span>
                        <span class="ms-text-muted"> · ${t.artist??t.channel}</span>
                    </h2>
                    <ms-item-actions class="ms-now-actions" .ref=${t.ref} label=${t.title}></ms-item-actions>
                </div>
                ${s?c`<div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${s}</div>`:$}
            </section>
        `}};jp([V(".ms-video-stage")],Uo.prototype,"_stage",2);Uo=jp([T("ms-video-now-playing")],Uo);var mb=Object.defineProperty,gb=Object.getOwnPropertyDescriptor,Up=(t,e,s,r)=>{for(var i=r>1?void 0:r?gb(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&mb(e,s,i),i};let Ho=class extends z{constructor(){super(...arguments),this._now=new x(this,be),this._recent=new x(this,Da),this._awaitsListing=new x(this,Xh),this._stored=new x(this,Gh),this._awaitingLibrary=new x(this,Lv),this._connection=new x(this,Dt),this._compact=new ms(this,mr),this._sideBySide=new ms(this,yy),this._confirmingClear=!1}updated(){this._connection.value==="connected"&&w.dispatch(Zs())}_handleAskClear(){this._confirmingClear=!0}_handleCancelClear(){this._confirmingClear=!1}_handleClear(){w.dispatch(Kh()),this._confirmingClear=!1}render(){const t=this._now.value;return c`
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
            <div class="ms-player-body ms-player-side rl-row rl-nowrap rl-align-stretch rl-gap-l rl-padding-x-m rl-padding-y-m rl-height-fill">
                <div class="ms-player-now rl-scroll">${this._renderTop(t,!0)}</div>
                <ms-sense-tabs class="ms-sense-host rl-width-fill" compact></ms-sense-tabs>
            </div>
        `}_renderTop(t,e){switch(t.kind){case"track":return c`<ms-now-playing ?compact=${e}></ms-now-playing>`;case"video":return c`<ms-video-now-playing></ms-video-now-playing>`;case"station":return c`<ms-station-now-playing ?compact=${e}></ms-station-now-playing>`}}_renderLoading(){return c`<p class="ms-text-muted rl-text-center rl-padding-y-2xl" role="status">Loading your library…</p>`}_renderNothing(){const t=this._recent.value,e=this._awaitsListing.value,s=this._stored.value>0;return t.length===0&&!e?c`<div class="rl-column rl-height-fill">${He("Nothing playing")}</div>`:c`
            <div class="ms-player-body rl-column rl-gap-m rl-padding-y-m rl-height-fill">
                <p class="ms-text-muted rl-text-center rl-padding-x-m rl-padding-y-l">Nothing playing</p>
                <section class="ms-player-recent rl-column rl-height-fill" aria-labelledby="ms-player-recent">
                    <div class="rl-row rl-nowrap rl-gap-s rl-padding-x-m rl-padding-y-xs">
                        <h2 id="ms-player-recent" class="ms-section-title rl-width-fill rl-text-s rl-font-bold rl-text-uppercase ms-text-muted">Recent</h2>
                        ${E(s&&!this._confirmingClear,()=>c`<wa-button size="s" @click=${this._handleAskClear}>Clear</wa-button>`)}
                    </div>
                    ${E(s&&this._confirmingClear,()=>c`
                        <div class="rl-column rl-gap-s rl-padding-x-m rl-padding-y-s">${Mp(this._handleCancelClear,this._handleClear,"s")}</div>
                    `)}
                    ${E(e,()=>c`<ms-scan-status></ms-scan-status>`)}
                    ${E(t.length>0,()=>c`<ms-recent-list class="rl-height-fill" .rows=${t} ?compact=${this._compact.matches} stay></ms-recent-list>`)}
                </section>
            </div>
        `}};Up([D()],Ho.prototype,"_confirmingClear",2);Ho=Up([T("ms-player-page")],Ho);var vb=Object.defineProperty,wb=Object.getOwnPropertyDescriptor,Ja=(t,e,s,r)=>{for(var i=r>1?void 0:r?wb(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&vb(e,s,i),i};const yb=[{value:"all",label:"All"},{value:"music",label:"Music"},{value:"station",label:"Radio"}];let bi=class extends z{constructor(){super(...arguments),this._filter="all",this._playlists=new x(this,As),this._inputs=new x(this,hn),this._connection=new x(this,Dt),this._compact=new ms(this,mr)}willUpdate(t){t.has("playlistId")&&(this._filter="all")}updated(){this._connection.value==="connected"&&w.dispatch(Zs())}_handleOpen(t){const e=t.currentTarget.dataset.playlist;e&&j(Me(e),{dive:!0})}_handleBack(){ca(Me())}_handleMenu(){this.playlistId&&w.dispatch(yt({kind:"playlist-menu",playlistId:this.playlistId}))}_handleConnect(){w.dispatch(yt({kind:"add-source"}))}_handleFilter(t){const e=t.currentTarget.dataset.filter;(e==="all"||e==="music"||e==="station")&&(this._filter=e)}_handlePlay(){const t=Xt(w.getState(),this.playlistId);if(!t)return;const e=Bo(t,this._filter).map(r=>r.ref),s=D4(e,r=>pt(w.getState(),r).available);s&&(w.dispatch(hi({ref:s,context:No(t,this._filter)})),j("/player"))}render(){if(this.playlistId===void 0)return this._renderList();const t=this._playlists.value.find(e=>e.id===this.playlistId);return t?this._renderPlaylist(t):this._renderMissing()}_renderList(){const t=this._playlists.value,e=t.length===1;return c`
            <div class="ms-playlists rl-column">
                ${Gt({title:"Playlists",add:{label:"+ New playlist",sheet:"new-playlist"}})}
                <div class="rl-column rl-gap-0 rl-height-fill rl-scroll">
                    <div class="ms-nav-list" role="list">
                        ${Qt(t,s=>s.id,s=>this._renderRow(s))}
                    </div>
                    ${E(e,()=>He("No playlists"))}
                </div>
            </div>
        `}_renderRow(t){const e=It(t),s=t.entries.length;return c`
            <button class="ms-row ms-nav-row ms-playlist-row rl-row rl-nowrap rl-gap-m rl-padding-x-m" role="listitem" data-playlist=${t.id} @click=${this._handleOpen}>
                <span class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                    <span class=${P({"ms-row-lead":!0,"ms-row-icon":!0,"ms-row-heart--on":e})}>${e?gr:Ts}</span>
                    <span class="ms-row-main rl-text-truncate rl-width-fill">${t.name}</span>
                </span>
                <span class="ms-playlist-count ms-text-muted" aria-label="${s.toLocaleString()} ${s===1?"item":"items"}">${s.toLocaleString()}</span>
                <span class="ms-row-icon">${he}</span>
            </button>
        `}_renderPlaylist(t){this._inputs.value;const e=It(t),s=F4(t),r=s?this._filter:"all",i=Bo(t,r),n=w.getState(),o=i.some(d=>pt(n,d.ref).available),a=i.some(d=>{const h=pt(n,d.ref);return!h.available&&h.reason==="not-connected"}),l=Gt({back:{label:"Playlists",path:Me()},title:t.name,actions:E(!e,()=>c`<button class="ms-icon-btn" aria-label="Actions for ${t.name}" @click=${this._handleMenu}>${$p}</button>`)});return t.entries.length===0?c`
                <div class="ms-playlists rl-column">
                    ${l}
                    <div class="rl-column rl-height-fill rl-scroll">${He(e?"No favorites":"Nothing in this playlist")}</div>
                </div>
            `:c`
            <div class="ms-playlists rl-column">
                ${l}
                <div class="rl-height-fill rl-scroll">
                    <div class="rl-column rl-gap-s rl-padding-x-m rl-padding-y-s">
                        <p class="rl-text-m ms-text-muted">${Ia(t)}</p>
                        ${E(s,()=>c`
                            <div class="ms-chips rl-row rl-nowrap rl-gap-s" role="group" aria-label="Show">
                                ${yb.map(({value:d,label:h})=>c`
                                    <button class=${P({"ms-chip":!0,"ms-chip--on":d===r})} data-filter=${d} aria-pressed=${d===r?"true":"false"} @click=${this._handleFilter}>${h}</button>
                                `)}
                            </div>
                        `)}
                        ${E(i.length>0,()=>c`
                            <div><wa-button variant="brand" size="s" ?disabled=${!o} @click=${this._handlePlay}><span slot="start">${gs}</span>Play</wa-button></div>
                        `)}
                    </div>
                    ${E(a&&this._connection.value!=="restoring",()=>c`
                        <div class="ms-notice rl-row rl-nowrap rl-gap-m rl-padding-m rl-radius-m ms-radio-notice" role="status">
                            <span class="rl-text-m rl-width-fill">Some tracks here are in your Dropbox, which isn’t connected.</span>
                            <wa-button size="s" @click=${this._handleConnect}>Connect</wa-button>
                        </div>
                    `)}
                    <ms-item-list
                        .items=${i}
                        .context=${No(t,r)}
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
        `}};Ja([f({attribute:!1})],bi.prototype,"playlistId",2);Ja([D()],bi.prototype,"_filter",2);bi=Ja([T("ms-playlists-page")],bi);const bb="https://all.api.radio-browser.info/json/servers",_b=100,xb=100,Cb=1e4;class _i extends Error{constructor(){super("No server of the station directory answered."),this.name="DirectoryUnavailableError"}}class $b{constructor(e){this._deps=e}async stations(e){const s=new URLSearchParams({hidebroken:"true",is_https:"true",order:"votes",reverse:"true",limit:String(_b)});e.name&&s.set("name",e.name),e.country&&s.set("countrycode",e.country),e.genre&&(s.set("tag",e.genre),s.set("tagExact","true")),e.language&&(s.set("language",e.language),s.set("languageExact","true"));const r=await this._get("/json/stations/search",s);return Lb(r)}async countries(){const e=await this._get("/json/countries",new URLSearchParams({hidebroken:"true",order:"name"}));return Jn(e,"iso_3166_1").filter(s=>/^[A-Z]{2}$/.test(s.key))}async genres(){return Jn(await this._get("/json/tags",od()),"name")}async languages(){return Jn(await this._get("/json/languages",od()),"name")}async _get(e,s){const r=await this._serverList(),i=this._preferred&&r.includes(this._preferred)?[this._preferred,...r.filter(n=>n!==this._preferred)]:r;for(const n of i){const o=await this._fetchJson(`https://${n}${e}?${s}`);if(o!==void 0)return this._preferred=n,o}throw new _i}_serverList(){return this._servers??=this._fetchJson(bb).then(e=>{const s=Array.isArray(e)?[...new Set(e.map(r=>r?.name).filter(kb))]:[];if(s.length===0)throw new _i;return Sb(s,this._deps.random??Math.random)}),this._servers.catch(()=>{this._servers=void 0}),this._servers}async _fetchJson(e){try{const s=await this._deps.fetch(e,{signal:AbortSignal.timeout(Cb)});return s.ok?await s.json():void 0}catch{return}}}function od(){return new URLSearchParams({hidebroken:"true",order:"stationcount",reverse:"true",limit:String(xb)})}function kb(t){return typeof t=="string"&&/^[a-z0-9-]+\.api\.radio-browser\.info$/.test(t)}function Sb(t,e){const s=[...t];for(let r=s.length-1;r>0;r--){const i=Math.floor(e()*(r+1));[s[r],s[i]]=[s[i],s[r]]}return s}function Jn(t,e){return Array.isArray(t)?t.flatMap(s=>{const r=s??{},i=typeof r[e]=="string"?r[e].trim():"",n=typeof r.stationcount=="number"?r.stationcount:0;return i&&n>0?[{key:i,count:n}]:[]}):[]}function Lb(t){if(!Array.isArray(t))return[];const e=new Set;return t.flatMap(s=>{const r=Ab(s);return!r||e.has(r.id)?[]:(e.add(r.id),[r])})}const Ae=t=>typeof t=="string"?t.trim():"";function ad(t){return[...new Set(Ae(t).toLowerCase().split(",").map(e=>e.trim()).filter(Boolean))]}function Ab(t){const e=t??{},s=Ae(e.stationuuid),r=Gs(Ae(e.url_resolved));if(!s||e.lastcheckok!==1||r?.protocol!=="https:")return;const i=Ae(e.countrycode).toUpperCase(),n=Ae(e.codec),o=typeof e.bitrate=="number"&&e.bitrate>0?e.bitrate:void 0,a=Gs(Ae(e.homepage)),[l]=ad(e.language);return{id:s,name:Ae(e.name)||r.hostname,streams:[r.href],isHls:e.hls===1||Eo(r),source:"directory",directoryId:s,.../^[A-Z]{2}$/.test(i)?{country:i}:{},tags:ad(e.tags),...l?{language:l}:{},...n&&n.toUpperCase()!=="UNKNOWN"?{codec:n}:{},...o?{bitrate:o}:{},...a?{homepage:a.href}:{}}}let ld;function cd(){return ld??=new $b({fetch:(t,e)=>fetch(t,e)}),ld}var Eb=Object.defineProperty,Tb=Object.getOwnPropertyDescriptor,Je=(t,e,s,r)=>{for(var i=r>1?void 0:r?Tb(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&Eb(e,s,i),i};const Rb=400,Zn=new Map;function dd(t,e){let s=Zn.get(t);return s||(s=e(),Zn.set(t,s),s.catch(()=>Zn.delete(t))),s}const Kr={countries:"Countries",genres:"Genres",languages:"Languages"};function qo(t){return t.charAt(0).toUpperCase()+t.slice(1)}function Pb(t){return[t.genre&&qo(t.genre),t.country&&hr(t.country),t.language&&qo(t.language)].filter(Boolean).join(" · ")}function Mb(t){if(t.view==="find")return{label:"Radio",view:{view:"home"}};if(t.view==="stations"){const e=Object.keys(t.filter),s=e.length!==1?void 0:e[0]==="country"?"countries":e[0]==="genre"?"genres":"languages";if(s)return{label:Kr[s],view:{view:"list",list:s}}}return{label:"Find stations online",view:{view:"find"}}}function Ob(){return eu().get("q")?.trim()??""}let me=class extends z{constructor(){super(...arguments),this.radio={view:"find"},this.compact=!1,this._typed="",this._query="",this._stations={state:"idle"},this._list={state:"idle"},this._kept=new x(this,pr),this._repick={handleEvent:t=>this._handleRepick(t),capture:!0},this._request=0}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._searchTimer)}willUpdate(t){t.has("radio")&&this._open()}_open(){clearTimeout(this._searchTimer);const{radio:t}=this;switch(t.view){case"find":this._query=Ob(),this._typed=this._query,this._search(this._query);break;case"list":this._loadList(t.list);break;case"stations":this._loadStations(t.filter);break}}_search(t){t?this._loadStations({name:t}):(this._request+=1,this._stations={state:"idle"})}async _loadStations(t){const e=++this._request;this._stations={state:"loading"};try{const s=await dd(`stations:${JSON.stringify(t)}`,()=>cd().stations(t));if(e!==this._request)return;w.dispatch(yc(s)),this._stations={state:"done",value:s}}catch(s){if(!(s instanceof _i))throw s;e===this._request&&(this._stations={state:"unavailable"})}}async _loadList(t){const e=++this._request;this._list={state:"loading"};try{const s=cd(),r=await dd(`list:${t}`,()=>t==="countries"?s.countries():t==="genres"?s.genres():s.languages());e===this._request&&(this._list={state:"done",value:r})}catch(s){if(!(s instanceof _i))throw s;e===this._request&&(this._list={state:"unavailable"})}}_handleInput(t){this._typed=t.target.value??"";const e=this._typed.trim();e!==this._query&&(this._query=e,clearTimeout(this._searchTimer),this._searchTimer=setTimeout(()=>this._sendSearch(),Rb))}_handleKeydown(t){t.key==="Enter"&&(clearTimeout(this._searchTimer),this._sendSearch())}_sendSearch(){const t=this._query,e=ie({view:"find"})+(t?`?${new URLSearchParams({q:t})}`:"");history.replaceState(history.state,"",Pe(e)),this._search(t)}_handleWay(t){const e=t.currentTarget.dataset.list;j(ie({view:"list",list:e}),{dive:!0})}_handleEntry(t){const e=t.currentTarget.dataset.key??"";if(this.radio.view!=="list"||!e)return;const s=this.radio.list==="countries"?{country:e}:this.radio.list==="genres"?{genre:e}:{language:e};j(ie({view:"stations",filter:s}),{dive:!0})}_handleRepick(t){const e=t.target.closest(".ms-row")?.dataset.ref;if(!e||this._stations.state!=="done")return;const s=this._stations.value.find(r=>en(r.id)===e);s&&w.getState().radio.found[s.id]===void 0&&w.dispatch(yc([s]))}_handleRetry(){this._open()}render(){const{radio:t}=this,e=Mb(t),s=t.view==="find"?"Find stations online":t.view==="list"?Kr[t.list]:Pb(t.filter);return c`
            <div class="ms-radio rl-column">
                ${Gt({back:{label:e.label,path:ie(e.view)},title:s})}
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
                    <span slot="start" class="ms-top-search-icon">${rr}</span>
                </wa-input>
                <div class="ms-directory-ways rl-row rl-gap-s" role="list" aria-label="Browse the directory">
                    ${Object.keys(Kr).map(t=>c`
                        <button class="ms-show-all rl-row rl-nowrap rl-gap-xs" role="listitem" data-list=${t} @click=${this._handleWay}>
                            ${Kr[t]} ${he}
                        </button>
                    `)}
                </div>
            </div>
            ${this._query?c`
                    <section class="rl-column rl-gap-xs" aria-labelledby="ms-directory-results">
                        <h2 id="ms-directory-results" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted rl-padding-x-m">Results</h2>
                        ${this._renderAnswer(this._stations,t=>this._renderResults(t,`No stations called “${this._query}”.`))}
                    </section>
                `:$}
        `}_renderList(){return this._renderAnswer(this._list,t=>{if(t.length===0)return c`<p class="ms-text-muted rl-padding-x-m">The directory lists none.</p>`;const e=this.radio.view==="list"&&this.radio.list==="countries",s=t.map(r=>({...r,name:e?hr(r.key):qo(r.key)}));return e&&s.sort((r,i)=>r.name.localeCompare(i.name)),c`
                <div class="ms-nav-list" role="list">
                    ${Qt(s,r=>r.key,r=>c`
                        <button class="ms-row ms-nav-row rl-row rl-nowrap rl-gap-m rl-padding-x-m" role="listitem" data-key=${r.key} @click=${this._handleEntry}>
                            <span class="ms-row-main rl-text-truncate rl-width-fill">${r.name}</span>
                            <span class="ms-row-icon ms-text-muted">${he}</span>
                        </button>
                    `)}
                </div>
            `})}_renderStations(){return this._renderAnswer(this._stations,t=>this._renderResults(t,"The directory has no stations here that play in a browser."))}_renderResults(t,e){if(t.length===0)return c`<p class="ms-text-muted rl-padding-x-m">${e}</p>`;const s=new Map(this._kept.value.map(i=>[i.id,i])),r=t.map(i=>s.get(i.id)??La(i,!1));return c`<ms-station-list .stations=${r} ?compact=${this.compact} results @click=${this._repick}></ms-station-list>`}_renderAnswer(t,e){switch(t.state){case"idle":return $;case"loading":return c`
                    <div class="rl-column rl-align-center rl-padding-y-xl" role="status" aria-label="Asking the directory">
                        <wa-spinner class="ms-page-spinner"></wa-spinner>
                    </div>
                `;case"unavailable":return c`
                    <div class="ms-notice ms-notice--danger rl-column rl-gap-m rl-padding-m rl-radius-m ms-radio-notice" role="alert">
                        <p>The station directory isn’t answering. Check your connection, or try again later. Your stations still play.</p>
                        <div><wa-button size="s" @click=${this._handleRetry}>Try again</wa-button></div>
                    </div>
                `;case"done":return e(t.value)}}};Je([f({attribute:!1})],me.prototype,"radio",2);Je([f({type:Boolean})],me.prototype,"compact",2);Je([D()],me.prototype,"_typed",2);Je([D()],me.prototype,"_query",2);Je([D()],me.prototype,"_stations",2);Je([D()],me.prototype,"_list",2);me=Je([T("ms-station-directory")],me);var zb=Object.defineProperty,Ib=Object.getOwnPropertyDescriptor,Za=(t,e,s,r)=>{for(var i=r>1?void 0:r?Ib(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&zb(e,s,i),i};let xi=class extends z{constructor(){super(...arguments),this.radio={view:"home"},this.compact=!1,this._stations=new x(this,pr)}render(){if(this.radio.view!=="home")return c`<ms-station-directory .radio=${this.radio} ?compact=${this.compact}></ms-station-directory>`;const t=this._stations.value;return c`
            <div class="ms-radio rl-column">
                ${Gt({title:"Radio",add:{label:"+ Add station",sheet:"add-station"}})}
                <div class="ms-radio-body rl-column rl-gap-l rl-padding-y-m rl-height-fill rl-scroll">
                    ${t.length>0?c`
                            <section class="rl-column rl-gap-xs" aria-labelledby="ms-radio-yours">
                                <h2 id="ms-radio-yours" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted rl-padding-x-m">
                                    Your stations · ${t.length.toLocaleString()}
                                </h2>
                                <ms-station-list .stations=${t} ?compact=${this.compact}></ms-station-list>
                            </section>
                        `:He("No radio stations")}
                </div>
            </div>
        `}};Za([f({attribute:!1})],xi.prototype,"radio",2);Za([f({type:Boolean})],xi.prototype,"compact",2);xi=Za([T("ms-radio-source")],xi);function Fb(t,e){const s=ue(e).split(/\s+/).filter(Boolean);return s.length===0?[]:t.filter(r=>{const i=ba([r.name,r.subtitle,...r.tags,r.country&&hr(r.country)]);return s.every(n=>i.includes(n))})}function Db(t,e){const s=ue(e).split(/\s+/).filter(Boolean);return s.length===0?[]:t.filter(r=>{const i=ue([r.title,r.artist,r.channel].filter(Boolean).join(`
`));return s.every(n=>i.includes(n))})}const Wo=200;function ud(t){return t.slice(0,Wo)}function Bb(t){const e=ue(t.query).split(/\s+/).filter(Boolean),s=r=>e.length>0&&e.every(i=>ue(r).includes(i));return{dropbox:Nb(t.dropbox,t.query,e.length>0),radio:{matches:Fb(t.stations,t.query)},youtube:{matches:Db(t.videos,t.query)},playlists:{matches:t.playlists.filter(r=>s(r.name))}}}function Nb({connection:t,scan:e,tracks:s},r,i){if(t!=="connected"&&t!=="restoring")return;let n="loading";return t==="connected"&&e==="done"?n="done":t==="connected"&&e==="error"&&(n="failed"),{matches:i?x1(s,r):[],state:n}}function Vb(t){return t.map(e=>_t(e.id))}var jb=Object.defineProperty,Ub=Object.getOwnPropertyDescriptor,Hp=(t,e,s,r)=>{for(var i=r>1?void 0:r?Ub(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&jb(e,s,i),i};const Hb={loading:"Loading your library…",failed:"Couldn’t list your Dropbox library.",done:void 0};let Yo=class extends z{constructor(){super(...arguments),this.compact=!1,this._query=new x(this,Aw),this._connection=new x(this,Dt),this._tracks=new x(this,fs),this._scan=new x(this,nn),this._stations=new x(this,pr),this._videos=new x(this,$s),this._playlists=new x(this,As)}updated(){this._connection.value==="connected"&&w.dispatch(Zs())}_search(){return Bb({query:this._query.value,dropbox:{connection:this._connection.value,scan:this._scan.value.status,tracks:this._tracks.value},stations:this._stations.value,videos:this._videos.value,playlists:this._playlists.value})}_handleBackdropClick(t){t.target===t.currentTarget&&gi()}_handleKeydown(t){t.key==="Escape"&&gi()}_handleOpenPlaylist(t){const e=t.currentTarget.dataset.playlist;e&&j(Me(e))}render(){const t=this._query.value.trim();return c`
            <div class="ms-search-overlay" @click=${this._handleBackdropClick} @keydown=${this._handleKeydown}>
                <div class="ms-search-panel rl-column rl-gap-xl rl-padding-y-m rl-scroll" role="region" aria-label="Search results">
                    ${t?this._renderResults():c`
                        <p class="ms-text-muted rl-padding-x-m">Search your music, stations, videos and playlists.</p>
                    `}
                </div>
            </div>
        `}_renderResults(){const{dropbox:t,radio:e,youtube:s,playlists:r}=this._search(),i=[...t?[{id:"dropbox",title:"Dropbox",refs:Vb(t.matches),followsFolder:!0,note:Hb[t.state]}]:[],{id:"radio",title:"Radio",refs:e.matches.map(o=>o.ref)},{id:"youtube",title:"YouTube",refs:s.matches.map(o=>o.ref)}];return i.every(o=>o.refs.length===0&&!o.note)&&r.matches.length===0?c`<p class="ms-text-muted rl-padding-x-m" role="status">Nothing matches “${this._query.value.trim()}”.</p>`:c`
            ${i.map(o=>this._renderItemGroup(o))}
            ${E(r.matches.length>0,()=>this._renderPlaylists(r.matches))}
        `}_renderGroup(t,e,s,r){const i=s>Wo;return c`
            <section class="rl-column rl-gap-xs" aria-labelledby="ms-results-${t}">
                <h2 id="ms-results-${t}" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted rl-padding-x-m">
                    ${s>0?`${e} · ${s.toLocaleString()}`:e}
                </h2>
                ${r}
                ${E(i,()=>c`
                    <p class="rl-text-m ms-text-muted rl-padding-x-m" role="status">
                        Showing ${Wo.toLocaleString()} of ${s.toLocaleString()}. Type more to narrow it.
                    </p>
                `)}
            </section>
        `}_renderItemGroup(t){const{id:e,title:s,refs:r,note:i}=t;if(r.length===0&&!i)return $;const n=t.followsFolder?null:{kind:"list",refs:r},o=c`
            ${E(i,a=>c`<p class="rl-text-m ms-text-muted rl-padding-x-m" role="status">${a}</p>`)}
            ${E(r.length>0,()=>c`
                <ms-item-list
                    search
                    .items=${ud(r).map(a=>({ref:a}))}
                    .context=${n}
                    ?compact=${this.compact}
                ></ms-item-list>
            `)}
        `;return this._renderGroup(e,s,r.length,o)}_renderPlaylists(t){const e=c`
            <div class="ms-nav-list" role="list">
                ${Qt(ud(t),s=>s.id,s=>c`
                    <button class="ms-row ms-nav-row ms-playlist-row rl-row rl-nowrap rl-gap-m rl-padding-x-m" role="listitem" data-playlist=${s.id} @click=${this._handleOpenPlaylist}>
                        <span class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                            <span class="ms-row-lead ms-row-icon">${It(s)?gr:Ts}</span>
                            <span class="rl-column rl-width-fill">
                                <span class="ms-row-main rl-text-truncate">${s.name}</span>
                                <span class="rl-text-s rl-text-truncate ms-text-muted">${Ia(s)}</span>
                            </span>
                        </span>
                        <span class="ms-row-icon">${he}</span>
                    </button>
                `)}
            </div>
        `;return this._renderGroup("playlists","Playlists",t.length,e)}};Hp([f({type:Boolean})],Yo.prototype,"compact",2);Yo=Hp([T("ms-search-overlay")],Yo);var qb=Object.defineProperty,Wb=Object.getOwnPropertyDescriptor,Qa=(t,e,s,r)=>{for(var i=r>1?void 0:r?Wb(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&qb(e,s,i),i};const Yb=150;function Kb(t){const e=t.composedPath()[0];return e instanceof HTMLElement&&(e.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(e.tagName))}let Ci=class extends z{constructor(){super(...arguments),this.compact=!1,this._open=new x(this,lp),this._newBuild=new x(this,Hu),this._title=new x(this,Dw),this._wasOpen=!1,this._handleShortcut=t=>{t.key!=="/"||t.metaKey||t.ctrlKey||t.altKey||Kb(t)||(t.preventDefault(),this._handleOpen())}}connectedCallback(){super.connectedCallback(),document.addEventListener("keydown",this._handleShortcut)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this._handleShortcut),clearTimeout(this._debounce)}updated(t){super.updated(t);const e=this._open.value;this._wasOpen&&!e&&this._field&&(clearTimeout(this._debounce),this._field.blur(),this._field.value=""),this._wasOpen=e}_handleOpen(){const t=this._field;t&&(t.hidden=!1,t.focus())}_handleFocus(){Vc()}_handleInput(t){const e=t.target.value??"";Vc(),clearTimeout(this._debounce),this._debounce=setTimeout(()=>w.dispatch(Sw(e)),Yb)}_handleKeydown(t){t.key==="Escape"&&(t.preventDefault(),gi())}_handleClose(){gi()}_handleBack(){const t=this._title.value?.back;t&&ca(t.path)}_handleAdd(){const t=this._title.value?.add;t&&w.dispatch(yt({kind:t.sheet}))}_handleSettings(){j(j2(),{dive:!0})}render(){const t=this._open.value,e=this._title.value,s=this._newBuild.value;return c`
            <header class="ms-top-bar rl-row rl-nowrap rl-gap-s rl-padding-x-m rl-padding-y-s">
                ${E(!t&&e?.back,r=>c`
                    <button class="ms-icon-btn ms-back-btn" aria-label="Back to ${r.label}" @click=${this._handleBack}>${zy}</button>
                `)}
                ${E(!t,()=>c`
                    <h1 class="ms-top-title rl-text-xl rl-font-bold rl-text-truncate rl-width-fill">${e?.text??$}</h1>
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
                    <span slot="start" class="ms-top-search-icon">${rr}</span>
                </wa-input>
                ${t?c`
                        <button class="ms-icon-btn ms-top-bar-btn" aria-label="Close search" @click=${this._handleClose}>${Ie}</button>
                    `:c`
                        ${E(e?.add,r=>c`
                            <wa-button class="ms-top-add" appearance="outlined" size="s" pill @click=${this._handleAdd}>${r.label}</wa-button>
                        `)}
                        <button class="ms-icon-btn ms-top-bar-btn" aria-label="Search everything" aria-keyshortcuts="/" @click=${this._handleOpen}>${rr}</button>
                        <button
                            class="ms-icon-btn ms-top-bar-btn ms-settings-btn"
                            aria-label=${s?"Settings, a new version is available":"Settings"}
                            @click=${this._handleSettings}
                        >
                            ${Oy}
                            ${E(s,()=>c`<span class="ms-settings-badge" aria-hidden="true"></span>`)}
                        </button>
                    `}
            </header>
        `}};Qa([f({type:Boolean})],Ci.prototype,"compact",2);Qa([V(".ms-top-search")],Ci.prototype,"_field",2);Ci=Qa([T("ms-top-bar")],Ci);const Xb=320,Gb=240;function hd(t,e){return{width:Math.max(0,t.width-e.left-e.right),height:Math.max(0,t.height-e.top-e.bottom)}}function Jb(t,e,s){const r=[{top:0,right:0,bottom:t.height-e.top+s,left:0},{top:e.bottom+s,right:0,bottom:0,left:0},{top:0,right:t.width-e.left+s,bottom:0,left:0},{top:0,right:0,bottom:0,left:e.right+s}],i=o=>{const{width:a,height:l}=hd(t,o);return a*l},n=r.filter(o=>{const{width:a,height:l}=hd(t,o);return a>=Xb&&l>=Gb});return(n.length>0?n:r).reduce((o,a)=>i(a)>i(o)?a:o)}function Zb(t,e,s){const{top:r,left:i,bottom:n,right:o}=e,a=Math.max(0,Math.min(s,(o-i)/2,(n-r)/2)),l=`A${a} ${a} 0 0 1`,d=`M${i+a} ${r}H${o-a}${l} ${o} ${r+a}V${n-a}${l} ${o-a} ${n}H${i+a}${l} ${i} ${n-a}V${r+a}${l} ${i+a} ${r}Z`;return`path(evenodd, "M0 0H${t.width}V${t.height}H0Z${d}")`}class Qb{constructor(e,s,r=window){this._key="",this._check=()=>{this._measure()&&this._host.requestUpdate(),this._frame=this._window.requestAnimationFrame(this._check)},this._host=e,this._findArea=s,this._window=r,e.addController(this)}start(){this._frame===void 0&&(this._measure(),this._frame=this._window.requestAnimationFrame(this._check))}stop(){this._frame!==void 0&&this._window.cancelAnimationFrame(this._frame),this._frame=void 0,this.placement=void 0,this._key=""}hostDisconnected(){this.stop()}_measure(){const e=this._findArea(),s=e?this._placementFor(e):void 0,r=s?JSON.stringify(s):"";return r===this._key?!1:(this._key=r,this.placement=s,!0)}_placementFor(e){const{top:s,left:r,bottom:i,right:n}=e.getBoundingClientRect(),o={top:s,left:r,bottom:i,right:n},a={width:this._window.innerWidth,height:this._window.innerHeight};return{inset:Jb(a,o,this._gapFor(a)),dimming:Zb(a,o,this._radiusOf(e))}}_gapFor(e){const s=`${e.width}x${e.height}`;if(this._gap?.view!==s){const r=Number.parseFloat(this._window.getComputedStyle(this._host).getPropertyValue("--ms-box-gap"));this._gap={view:s,value:Number.isNaN(r)?0:r}}return this._gap.value}_radiusOf(e){if(this._radius?.element!==e){const s=Number.parseFloat(this._window.getComputedStyle(e).borderTopLeftRadius);this._radius={element:e,value:Number.isNaN(s)?0:s}}return this._radius.value}}var t6=Object.defineProperty,e6=Object.getOwnPropertyDescriptor,wr=(t,e,s,r)=>{for(var i=r>1?void 0:r?e6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&t6(e,s,i),i};let ws=class extends z{constructor(){super(...arguments),this._checking=!1,this._checkCount=0}_handleUrlInput(){this._checkCount+=1,this._checking=!1,this._failure=void 0}async _handleSubmit(t){t.preventDefault();const e=this._urlInput?.value??"";if(!e.trim()||this._checking)return;const s=++this._checkCount;this._checking=!0,this._failure=void 0;const r=await Th(e,Ph());s===this._checkCount&&(this._checking=!1,r.ok?this._add(r):this._failure={reason:r.reason,stream:r.stream})}_handleAddAnyway(){const t=this._failure?.stream;t&&this._add(t)}_handleDismiss(){this._failure=void 0}_add(t){const e=this._nameInput?.value?.trim()??"",s=Gs(t.streamUrl),r=e||(s?av(s):t.streamUrl);w.dispatch(ih({name:r,streamUrl:t.streamUrl,isHls:t.isHls})),this._failure=void 0,this._urlInput&&(this._urlInput.value=""),this._nameInput&&(this._nameInput.value="")}render(){return c`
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
                <p>${u4[t.reason]}</p>
                <div class="rl-row rl-gap-m">
                    ${t.stream?c`<wa-button size="s" @click=${this._handleAddAnyway}>Add anyway</wa-button>`:$}
                    <wa-button size="s" appearance="plain" @click=${this._handleDismiss}>Dismiss</wa-button>
                </div>
            </div>
        `}};wr([D()],ws.prototype,"_checking",2);wr([D()],ws.prototype,"_failure",2);wr([V(".ms-add-station-url")],ws.prototype,"_urlInput",2);wr([V(".ms-add-station-name")],ws.prototype,"_nameInput",2);ws=wr([T("ms-add-station")],ws);const s6="https://www.youtube.com/oembed",r6=8e3;async function i6(t,e=(s,r)=>fetch(s,r)){const s=`${s6}?format=json&url=${encodeURIComponent(Ju(t))}`;let r;try{r=await e(s,{signal:AbortSignal.timeout(r6)})}catch(a){if(a instanceof TypeError||a instanceof DOMException)return{ok:!1,reason:"unreachable"};throw a}if(r.status===401)return{ok:!1,reason:"not-embeddable"};if(r.status===404||r.status===403)return{ok:!1,reason:"not-found"};if(!r.ok)return{ok:!1,reason:"unreachable"};let i;try{i=await r.json()}catch(a){if(a instanceof SyntaxError)return{ok:!1,reason:"unreachable"};throw a}const{title:n,author_name:o}=i??{};return typeof n!="string"||n.trim()===""?{ok:!1,reason:"unreachable"}:{ok:!0,info:{title:n.trim(),channel:typeof o=="string"?o.trim():""}}}const n6=new Set(["official","music","video","videoclip","clip","lyric","lyrics","audio","visualizer","visualiser","hd","hq","uhd","4k","8k","1080p","720p","remaster","remastered","mv","m/v","with","explicit","full","version"]),o6=/\([^()]*\)|\[[^\[\]]*\]|【[^【】]*】/g,qp=[" - "," – "," — "],Wp=" | ";function pd(t){const e=t.toLowerCase().split(/[\s,/&+]+/).filter(Boolean);return e.length>0&&e.every(s=>n6.has(s)||/^(?:19|20)\d{2}$/.test(s))}function a6(t){let e=t.replace(o6,s=>pd(s.slice(1,-1))?"":s);for(const s of[Wp,...qp]){const r=e.lastIndexOf(s);r>0&&pd(e.slice(r+s.length))&&(e=e.slice(0,r))}return e.replace(/\s+/g," ").trim()}function fd(t){const e=t.replace(/\s+-\s+Topic$/i,"").replace(/(?<=\S)VEVO$/i,"").trim();return e===""?void 0:e}function md(t,e){for(const s of e){const r=t.indexOf(s);if(r<=0)continue;const i=t.slice(0,r).trim(),n=t.slice(r+s.length).trim();if(i&&n)return{left:i,right:n}}}function l6(t,e){const s=a6(t);if(s==="")return{title:t.trim(),artist:fd(e)};const r=md(s,qp)??md(s,[Wp]);return r?{title:r.right,artist:r.left}:{title:s,artist:fd(e)}}const c6=/^[A-Za-z0-9_-]{11}$/,d6=new Set(["youtube.com","www.youtube.com","m.youtube.com","music.youtube.com","youtube-nocookie.com","www.youtube-nocookie.com"]),u6="youtu.be",h6=new Set(["shorts","embed","live","v"]);function p6(t){const e=f6(t.trim());if(!e)return{kind:"unknown"};const s=e.pathname.split("/").filter(Boolean);if(e.hostname===u6)return Qn(s[0]);if(!d6.has(e.hostname))return{kind:"unknown"};const[r,i]=s;return r==="watch"?e.searchParams.has("v")?Qn(e.searchParams.get("v")??void 0):{kind:"unknown"}:r!==void 0&&h6.has(r)?Qn(i):r==="playlist"||r==="channel"||r==="c"||r==="user"||r?.startsWith("@")?{kind:"collection"}:{kind:"unknown"}}function Qn(t){return t!==void 0&&c6.test(t)?{kind:"video",id:t}:{kind:"unknown"}}function f6(t){if(t)for(const e of[t,`https://${t}`])try{const s=new URL(e);if(s.protocol==="http:"||s.protocol==="https:")return s}catch(s){if(!(s instanceof TypeError))throw s}}async function m6(t,e,s){const r=p6(t);if(r.kind==="unknown")return{ok:!1,reason:"invalid-link"};if(r.kind==="collection")return{ok:!1,reason:"collection"};if(e.has(r.id))return{ok:!1,reason:"already-added",existingId:r.id};const i=await i6(r.id,s);if(!i.ok)return{ok:!1,reason:i.reason};const{title:n,channel:o}=i.info;return{ok:!0,id:r.id,channel:o,videoTitle:n,guess:l6(n,o)}}const g6={"invalid-link":"That isn’t a YouTube video link. Paste the address of a video, like youtube.com/watch?v=… or youtu.be/….",collection:"That link is a playlist or a channel. Open one video and paste its link.","already-added":"This video is already in your list.","not-found":"YouTube has no video at that link. It may have been removed or made private.","not-embeddable":"The owner of this video doesn’t allow it to play outside YouTube, so it can’t be added.",unreachable:"Couldn’t reach YouTube to check the link. Check your connection and try again."};var v6=Object.defineProperty,w6=Object.getOwnPropertyDescriptor,Ze=(t,e,s,r)=>{for(var i=r>1?void 0:r?w6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&v6(e,s,i),i};let ge=class extends z{constructor(){super(...arguments),this._checking=!1,this._checkCount=0}_handleUrlInput(){this._checkCount+=1,this._checking=!1,this._failure=void 0}async _handleSubmit(t){t.preventDefault();const e=this._urlInput?.value??"";if(!e.trim()||this._checking)return;const s=++this._checkCount;this._checking=!0,this._failure=void 0;const r=new Set(w.getState().videos.videos.map(n=>n.id)),i=await m6(e,r);if(s===this._checkCount){if(this._checking=!1,!i.ok){this._failure=i.reason;return}this._found={id:i.id,videoTitle:i.videoTitle,channel:i.channel,title:i.guess.title,artist:i.guess.artist??""}}}_handleSave(t){t.preventDefault();const e=this._found;if(!e)return;const s=(this._titleInput?.value??e.title).trim()||e.videoTitle,r=(this._artistInput?.value??e.artist).trim();w.dispatch(ch({id:e.id,title:s,artist:r||void 0,channel:e.channel})),this._found=void 0,this._urlInput&&(this._urlInput.value="")}_handleBack(){this._found=void 0}render(){return this._found?this._renderReview(this._found):this._renderLink()}_renderLink(){return c`
            <form class="rl-column rl-gap-m" @submit=${this._handleSubmit} novalidate>
                <wa-input
                    class="ms-add-video-url"
                    label="YouTube link"
                    type="url"
                    inputmode="url"
                    autocomplete="off"
                    spellcheck="false"
                    placeholder="https://youtu.be/…"
                    hint="The address of one video. Share it from YouTube, or copy it from the address bar."
                    @input=${this._handleUrlInput}
                ></wa-input>
                ${this._failure?c`<div class="ms-notice ms-notice--danger rl-padding-m rl-radius-m" role="alert">${g6[this._failure]}</div>`:$}
                <div class="rl-row rl-gap-m">
                    <wa-button type="submit" variant="brand" ?loading=${this._checking}>Find video</wa-button>
                    ${this._checking?c`<span class="rl-text-m ms-text-muted" role="status">Checking with YouTube…</span>`:$}
                </div>
                <p class="rl-text-s ms-text-muted">
                    Videos play through YouTube. Adding one means you agree to the
                    <a class="ms-text-link" href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer">YouTube Terms of Service</a>
                    and ${or}’s <a class="ms-text-link" href="/terms/" target="_blank" rel="noopener">Terms of Use</a>
                    and <a class="ms-text-link" href="/privacy/" target="_blank" rel="noopener">Privacy Policy</a>.
                </p>
            </form>
        `}_renderReview(t){return c`
            <form class="rl-column rl-gap-m" @submit=${this._handleSave} novalidate>
                <div class="rl-row rl-nowrap rl-gap-m ms-add-video-found">
                    <ms-cover-tile class="ms-add-video-cover" video .seed=${t.videoTitle} .icon=${Zu(t.id)}></ms-cover-tile>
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
        `}};Ze([D()],ge.prototype,"_checking",2);Ze([D()],ge.prototype,"_failure",2);Ze([D()],ge.prototype,"_found",2);Ze([V(".ms-add-video-url")],ge.prototype,"_urlInput",2);Ze([V(".ms-add-video-title")],ge.prototype,"_titleInput",2);Ze([V(".ms-add-video-artist")],ge.prototype,"_artistInput",2);ge=Ze([T("ms-add-video")],ge);var y6=Object.getOwnPropertyDescriptor,b6=(t,e,s,r)=>{for(var i=r>1?void 0:r?y6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=o(i)||i);return i};const _6=["Google Drive","OneDrive","S3 / WebDAV"];let gd=class extends z{constructor(){super(...arguments),this._connection=new x(this,Dt),this._account=new x(this,Vu),this._scan=new x(this,nn)}_handleRefresh(){w.dispatch(Wt())}_handleDisconnect(){w.dispatch(lt())}render(){const t=this._account.value,e=this._connection.value==="connected"&&t!==void 0;return c`
            <div class="rl-column rl-gap-xs ms-sheet-head">
                <h2 class="rl-text-l rl-font-bold">Add a source</h2>
                <p class="rl-text-m ms-text-muted">Where is your music?</p>
            </div>
            <section class="ms-card rl-column rl-gap-m rl-padding-l rl-radius-m" aria-labelledby="ms-add-source-dropbox">
                <div class="rl-row rl-justify-between rl-gap-m">
                    <strong id="ms-add-source-dropbox">Dropbox</strong>
                    ${e?c`<span class="rl-row rl-gap-s rl-nowrap"><span class="ms-status-dot" aria-hidden="true"></span>Connected</span>`:$}
                </div>
                <p class="rl-text-m ms-text-muted">Plays the MP3s in your Apps › ${Te} folder, and syncs your data between your devices.</p>
                ${e?c`
                        <div class="rl-column rl-gap-xs">
                            <span>${t.displayName}</span>
                            <span class="rl-text-m ms-text-muted">${t.email}</span>
                        </div>
                        <div class="rl-row rl-gap-m">
                            <wa-button size="s" ?loading=${this._scan.value.status==="scanning"} @click=${this._handleRefresh}>Refresh library</wa-button>
                            <wa-button size="s" variant="danger" appearance="outlined" @click=${this._handleDisconnect}>Disconnect</wa-button>
                        </div>
                    `:c`<ms-connect-actions></ms-connect-actions>`}
            </section>
            <ul class="ms-coming rl-column rl-gap-s" aria-label="Coming later">
                ${_6.map(s=>c`
                    <li class="rl-row rl-justify-between rl-gap-m"><span>${s}</span><span class="rl-text-m ms-text-muted">coming soon</span></li>
                `)}
            </ul>
        `}};gd=b6([T("ms-add-source")],gd);var x6=Object.defineProperty,C6=Object.getOwnPropertyDescriptor,tl=(t,e,s,r)=>{for(var i=r>1?void 0:r?C6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&x6(e,s,i),i};const $6={"ms-menu-item":!0,"rl-row":!0,"rl-nowrap":!0,"rl-gap-m":!0};let $i=class extends z{constructor(){super(...arguments),this.ref="",this._inputs=new x(this,hn),this._favorites=new x(this,Uh),this._playlists=new x(this,As)}_close(){w.dispatch(le())}_handleFavorite(){w.dispatch(Vh(this.ref)),this._close()}_handleAddToPlaylist(){w.dispatch(yt({kind:"add-to-playlist",ref:this.ref}))}_handleShowFolder(t){const e=t.currentTarget.dataset.folder??"";this._close(),j(de(e?e.split("/"):[]))}_handleKeepStation(){w.dispatch(Mh(this.ref)),this._close()}_handleMoreLikeThis(){w.dispatch(yt({kind:"more-like-station",ref:this.ref}))}_handleRemoveFromPlaylist(){this.playlistId&&w.dispatch(Fh({playlistId:this.playlistId,ref:this.ref})),this._close()}_handleRemoveStation(){w.dispatch(yt({kind:"remove-station",ref:this.ref}))}_handleRemoveVideo(){w.dispatch(yt({kind:"remove-video",ref:this.ref}))}_handleOpenOnYouTube(t){const e=t.currentTarget.dataset.url;this._close(),e&&window.open(e,"_blank","noopener,noreferrer")}_snapshot(){for(const t of this._playlists.value){const e=t.entries.find(s=>s.ref===this.ref);if(e)return e.snapshot}}render(){this._inputs.value;const t=pt(w.getState(),this.ref),e=this._favorites.value.has(this.ref),s=Xt(w.getState(),this.playlistId);let i=this._snapshot()?.title||"This item",n=t.available?"":Dp(t.reason);t.available&&t.kind==="track"?(i=t.track.title,n=Sa(t.track)):t.available&&t.kind==="video"?(i=t.video.title,n=t.video.subtitle):t.available&&(i=t.station.name,n=`${t.station.subtitle} · Live radio`);const o=t.available&&t.kind==="video"?t.video:void 0,a=t.available&&t.kind==="station"?t.station:void 0,l=G(this.ref),d=a!==void 0&&Vo(a)!==void 0;return c`
            <div class="rl-column rl-gap-xs ms-sheet-head">
                <h2 class="rl-text-l rl-font-bold rl-text-truncate">${i}</h2>
                <p class="rl-text-m rl-text-truncate ms-text-muted">${n}</p>
            </div>
            <div class="ms-menu rl-column" role="menu">
                ${t.available||e?this._renderEntry(e?gr:Sp,e?"Remove from favorites":"Add to favorites",this._handleFavorite):$}
                ${t.available?this._renderEntry(Ts,"Add to playlist…",this._handleAddToPlaylist):$}
                ${t.available&&t.kind==="track"?c`
                        <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" role="menuitem" data-folder=${t.track.folder} @click=${this._handleShowFolder}>
                            <span class="ms-menu-icon">${dn}</span>
                            <span class="rl-text-truncate rl-width-fill">Show in folder · ${t.track.folder?t.track.folder.split("/").join(" › "):"Dropbox"}</span>
                        </button>
                    `:$}
                ${o?c`
                        <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" role="menuitem" data-url=${o.watchUrl} @click=${this._handleOpenOnYouTube}>
                            <span class="ms-menu-icon">${Py}</span>
                            <span class="rl-text-truncate rl-width-fill">Open on YouTube</span>
                        </button>
                    `:$}
                ${a&&!a.kept?this._renderEntry(kp,"Add to my stations",this._handleKeepStation):$}
                ${d?this._renderEntry(Ha,"More like this",this._handleMoreLikeThis):$}
                ${s&&!It(s)?this._renderEntry(Ie,`Remove from ${s.name}`,this._handleRemoveFromPlaylist):$}
                ${a?.kept?this._renderEntry(Ie,"Remove station…",this._handleRemoveStation,!0):$}
                ${l?.kind==="video"?this._renderEntry(Ie,"Remove video…",this._handleRemoveVideo,!0):$}
            </div>
            ${E(o,()=>c`
                <p class="rl-text-m ms-text-muted rl-padding-x-s rl-padding-y-s">Plays while the app is open. YouTube pauses the video when the screen locks.</p>
            `)}
        `}_renderEntry(t,e,s,r=!1){return c`
            <button class=${P({...$6,"ms-menu-item--danger":r})} role="menuitem" @click=${s}>
                <span class="ms-menu-icon">${t}</span>
                <span class="rl-text-truncate rl-width-fill">${e}</span>
            </button>
        `}};tl([f()],$i.prototype,"ref",2);tl([f({attribute:"playlist-id"})],$i.prototype,"playlistId",2);$i=tl([T("ms-item-menu")],$i);var k6=Object.defineProperty,S6=Object.getOwnPropertyDescriptor,Os=(t,e,s,r)=>{for(var i=r>1?void 0:r?S6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&k6(e,s,i),i};let Ke=class extends z{constructor(){super(...arguments),this.mode="create",this._name=""}connectedCallback(){super.connectedCallback(),this.mode==="rename"&&(this._name=Xt(w.getState(),this.playlistId)?.name??"")}async firstUpdated(){await this._input?.updateComplete,this._input?.focus()}_handleInput(t){this._name=t.target.value??""}async _handleSubmit(t){t.preventDefault();const e=this._name.trim();if(!e)return;if(this.mode==="rename"){this.playlistId&&w.dispatch(Kv({id:this.playlistId,name:e})),w.dispatch(le());return}const s=await w.dispatch(Qv({name:e,ref:this.ref})).unwrap();w.dispatch(le()),s&&this.ref===void 0&&j(Me(s))}_handleCancel(){this.mode==="create"&&this.ref!==void 0?w.dispatch(yt({kind:"add-to-playlist",ref:this.ref})):w.dispatch(le())}render(){const t=this.mode==="rename";return c`
            <form class="rl-column rl-gap-m" @submit=${this._handleSubmit}>
                <div class="rl-column rl-gap-xs ms-sheet-head">
                    <h2 class="rl-text-l rl-font-bold">${t?"Rename playlist":"New playlist"}</h2>
                    ${!t&&this.ref!==void 0?c`<p class="rl-text-m ms-text-muted">What you were adding goes in it.</p>`:$}
                </div>
                <wa-input
                    label="Name"
                    autocomplete="off"
                    maxlength=${Fa}
                    .value=${this._name}
                    @input=${this._handleInput}
                ></wa-input>
                <div class="rl-row rl-gap-m ms-sheet-actions">
                    <wa-button appearance="plain" @click=${this._handleCancel}>Cancel</wa-button>
                    <wa-button type="submit" variant="brand" ?disabled=${!this._name.trim()}>${t?"Save":"Create"}</wa-button>
                </div>
            </form>
        `}};Os([f()],Ke.prototype,"mode",2);Os([f()],Ke.prototype,"ref",2);Os([f({attribute:"playlist-id"})],Ke.prototype,"playlistId",2);Os([D()],Ke.prototype,"_name",2);Os([V("wa-input")],Ke.prototype,"_input",2);Ke=Os([T("ms-playlist-name-form")],Ke);var L6=Object.defineProperty,A6=Object.getOwnPropertyDescriptor,el=(t,e,s,r)=>{for(var i=r>1?void 0:r?A6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&L6(e,s,i),i};let ki=class extends z{constructor(){super(...arguments),this.ref="",this._pending=new Set,this._playlists=new x(this,As),this._inputs=new x(this,hn)}async _handleToggle(t){const e=t.target.dataset.playlist,s=this._playlists.value.find(i=>i.id===e);if(!e||!s)return;const r=!Yt(s,this.ref);r&&(this._pending=new Set([...this._pending,e]));try{await w.dispatch(Nh({playlistId:e,ref:this.ref}))}finally{r&&(this._pending=new Set([...this._pending].filter(i=>i!==e)))}}_handleNew(){w.dispatch(yt({kind:"new-playlist",ref:this.ref}))}_handleDone(){w.dispatch(le())}render(){this._inputs.value;const t=pt(w.getState(),this.ref),e=t.available?pv(t):"",s=t.available&&t.kind==="station"?Pa(w.getState(),t.station.id):void 0;return c`
            <div class="rl-column rl-gap-xs ms-sheet-head">
                <h2 class="rl-text-l rl-font-bold">Add to playlist</h2>
                <p class="rl-text-m rl-text-truncate ms-text-muted">${s?`${e} · ${Ya(s)}`:e}</p>
            </div>
            <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" @click=${this._handleNew}>
                <span class="ms-menu-icon">${kp}</span>
                <span class="rl-width-fill">New playlist…</span>
            </button>
            <div class="ms-check-list rl-column" role="group" aria-label="Playlists">
                ${Qt(this._playlists.value,r=>r.id,r=>c`
                    <label class="ms-check-row rl-row rl-nowrap rl-gap-m">
                        <span class="rl-row rl-width-fill rl-nowrap rl-gap-m">
                            <input
                                type="checkbox"
                                data-playlist=${r.id}
                                .checked=${Bd(Yt(r,this.ref)||this._pending.has(r.id))}
                                ?disabled=${!t.available&&!Yt(r,this.ref)||s==="checking"}
                                @change=${this._handleToggle}
                            >
                            <span class="ms-menu-icon">${It(r)?gr:Ts}</span>
                            <span class="rl-text-truncate rl-width-fill">${r.name}</span>
                        </span>
                        <span class="rl-text-m ms-text-muted">${r.entries.length.toLocaleString()}</span>
                    </label>
                `)}
            </div>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button variant="brand" @click=${this._handleDone}>Done</wa-button>
            </div>
        `}};el([f()],ki.prototype,"ref",2);el([D()],ki.prototype,"_pending",2);ki=el([T("ms-playlist-picker")],ki);var E6=Object.defineProperty,T6=Object.getOwnPropertyDescriptor,Yp=(t,e,s,r)=>{for(var i=r>1?void 0:r?T6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&E6(e,s,i),i};const R6={"item-menu":"Actions","add-to-playlist":"Add to playlist","new-playlist":"New playlist","playlist-menu":"Playlist actions","rename-playlist":"Rename playlist","delete-playlist":"Delete playlist","add-source":"Add a source","add-station":"Add a station","add-video":"Add a video","more-like-station":"More like this","remove-station":"Remove station","remove-video":"Remove video"};function P6(){const t=ls().shownOver();return t?.closest(".ms-box")??t}let Ko=class extends z{constructor(){super(...arguments),this._sheet=new x(this,Cc),this._playlists=new x(this,As),this._compact=new ms(this,mr),this._clear=new Qb(this,P6)}willUpdate(){this._sheet.value?this._clear.start():this._clear.stop()}updated(){const t=this._dialog;t&&(this._sheet.value&&!t.open?t.showModal():!this._sheet.value&&t.open&&t.close())}_close(){w.dispatch(le())}_handleDialogClose(){Cc(w.getState())&&this._close()}_handleDialogClick(t){t.target===this._dialog&&this._close()}_handleRename(){const t=this._sheet.value;t?.kind==="playlist-menu"&&w.dispatch(yt({kind:"rename-playlist",playlistId:t.playlistId}))}_handleAskDelete(){const t=this._sheet.value;t?.kind==="playlist-menu"&&w.dispatch(yt({kind:"delete-playlist",playlistId:t.playlistId}))}_handleDelete(){const t=this._sheet.value;t?.kind==="delete-playlist"&&(w.dispatch(Xv(t.playlistId)),this._close(),la()===Me(t.playlistId)&&j(Me(),{replace:!0}))}_handleFindStations(){this._close(),j(ie({view:"find"}),{dive:!0})}_handleRemoveStation(){const t=this._sheet.value;if(t?.kind!=="remove-station")return;const e=G(t.ref);e?.kind==="station"&&w.dispatch(Ta(e.id)),this._close()}_handleRemoveVideo(){const t=this._sheet.value;if(t?.kind!=="remove-video")return;const e=G(t.ref);e?.kind==="video"&&w.dispatch(Ma(e.id)),this._close()}render(){const t=this._sheet.value,e=this._compact.matches,s=this._clear.placement;return c`
            <dialog
                class=${P({"ms-sheet":!0,"ms-sheet--bottom":e,"ms-sheet--clear":s!==void 0,"ms-sheet--lifted":e&&s!==void 0&&s.inset.bottom>0})}
                style=${st(s?{"--ms-sheet-top":`${s.inset.top}px`,"--ms-sheet-right":`${s.inset.right}px`,"--ms-sheet-bottom":`${s.inset.bottom}px`,"--ms-sheet-left":`${s.inset.left}px`,"--ms-sheet-dimming":s.dimming}:{})}
                aria-label=${t?R6[t.kind]:"Sheet"}
                @close=${this._handleDialogClose}
                @click=${this._handleDialogClick}
            >
                <div class="ms-sheet-body rl-column rl-gap-m">
                    ${t?this._renderContent(t):$}
                </div>
            </dialog>
        `}_renderContent(t){switch(t.kind){case"item-menu":return c`<ms-item-menu .ref=${t.ref} .playlistId=${t.playlistId}></ms-item-menu>`;case"add-to-playlist":return c`<ms-playlist-picker .ref=${t.ref}></ms-playlist-picker>`;case"new-playlist":return c`<ms-playlist-name-form mode="create" .ref=${t.ref}></ms-playlist-name-form>`;case"rename-playlist":return c`<ms-playlist-name-form mode="rename" .playlistId=${t.playlistId}></ms-playlist-name-form>`;case"playlist-menu":return this._renderPlaylistMenu(t.playlistId);case"delete-playlist":return this._renderDeletePlaylist(t.playlistId);case"more-like-station":return c`<ms-more-like-this .ref=${t.ref} ?compact=${this._compact.matches} sheet></ms-more-like-this>`;case"remove-station":return this._renderRemoveStation(t.ref);case"remove-video":return this._renderRemoveVideo(t.ref);case"add-source":return c`<ms-add-source></ms-add-source>`;case"add-station":return this._renderAddStation();case"add-video":return c`
                    <h2 class="rl-text-l rl-font-bold ms-sheet-head">Add a video</h2>
                    <ms-add-video></ms-add-video>
                `}}_renderAddStation(){return c`
            <h2 class="rl-text-l rl-font-bold ms-sheet-head">Add a station</h2>
            <div class="ms-menu rl-column" role="menu">
                <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" role="menuitem" @click=${this._handleFindStations}>
                    <span class="ms-menu-icon">${rr}</span>
                    <span class="rl-width-fill">Find stations online</span>
                    <span class="ms-menu-icon">${he}</span>
                </button>
            </div>
            <h3 class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted">Or add one by its link</h3>
            <ms-add-station></ms-add-station>
        `}_renderPlaylistMenu(t){const e=Xt(w.getState(),t);return c`
            <h2 class="rl-text-l rl-font-bold rl-text-truncate ms-sheet-head">${e?.name??"Playlist"}</h2>
            <div class="ms-menu rl-column" role="menu">
                <button class="ms-menu-item rl-row rl-nowrap rl-gap-m" role="menuitem" @click=${this._handleRename}>
                    <span class="ms-menu-icon">${Ts}</span><span class="rl-width-fill">Rename…</span>
                </button>
                <button class="ms-menu-item ms-menu-item--danger rl-row rl-nowrap rl-gap-m" role="menuitem" @click=${this._handleAskDelete}>
                    <span class="ms-menu-icon">${Ie}</span><span class="rl-width-fill">Delete…</span>
                </button>
            </div>
        `}_renderDeletePlaylist(t){const e=Xt(w.getState(),t);return c`
            <h2 class="rl-text-l rl-font-bold ms-sheet-head">Delete “${e?.name??"this playlist"}”?</h2>
            <p class="ms-text-muted">The tracks and stations in it stay where they are; only the playlist goes. This can’t be undone.</p>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button appearance="plain" @click=${this._close}>Cancel</wa-button>
                <wa-button variant="danger" @click=${this._handleDelete}>Delete playlist</wa-button>
            </div>
        `}_renderRemoveStation(t){const e=Js(w.getState(),t),s=this._playlists.value.filter(r=>Yt(r,t)).length;return c`
            <h2 class="rl-text-l rl-font-bold ms-sheet-head">Remove “${e?.name??"this station"}”?</h2>
            <p class="ms-text-muted">
                ${s>0?`It is in ${s===1?"a playlist":`${s} playlists`}, which will keep it, shown as removed.`:e?.source==="directory"?"You can find it again online.":"You can add it again with its stream link."}
            </p>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button appearance="plain" @click=${this._close}>Cancel</wa-button>
                <wa-button variant="danger" @click=${this._handleRemoveStation}>Remove station</wa-button>
            </div>
        `}_renderRemoveVideo(t){const e=Ea(w.getState(),t),s=this._playlists.value.filter(r=>Yt(r,t)).length;return c`
            <h2 class="rl-text-l rl-font-bold ms-sheet-head">Remove “${e?.title??"this video"}”?</h2>
            <p class="ms-text-muted">
                ${s>0?`It is in ${s===1?"a playlist":`${s} playlists`}, which will keep it, shown as removed.`:"You can add it again with its link."}
            </p>
            <div class="rl-row rl-gap-m ms-sheet-actions">
                <wa-button appearance="plain" @click=${this._close}>Cancel</wa-button>
                <wa-button variant="danger" @click=${this._handleRemoveVideo}>Remove video</wa-button>
            </div>
        `}};Yp([V("dialog")],Ko.prototype,"_dialog",2);Ko=Yp([T("ms-sheets")],Ko);function M6(t,e,s={}){const r=t.lastSyncedAt===void 0?void 0:`Last synced ${O6(t.lastSyncedAt,e,s)}.`;return t.status==="failed"?["Couldn’t sync with Dropbox. It tries again later.",r].filter(Boolean).join(" "):t.status==="synced"&&r?r:"Syncing…"}function O6(t,e,{locale:s,timeZone:r}){const i=new Intl.DateTimeFormat(s,{dateStyle:"short",timeZone:r});return i.format(t)===i.format(e)?`at ${new Intl.DateTimeFormat(s,{timeStyle:"short",timeZone:r}).format(t)}`:`on ${new Intl.DateTimeFormat(s,{dateStyle:"medium",timeStyle:"short",timeZone:r}).format(t)}`}const z6="0.1.0";var I6=Object.defineProperty,F6=Object.getOwnPropertyDescriptor,Kp=(t,e,s,r)=>{for(var i=r>1?void 0:r?F6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&I6(e,s,i),i};const D6={"rl-column":!0,"rl-gap-m":!0,"rl-padding-l":!0,"rl-radius-m":!0},B6=[{value:"system",label:"System"},{value:"dark",label:"Dark"},{value:"light",label:"Light"}];let Xo=class extends z{constructor(){super(...arguments),this._newBuild=new x(this,Hu),this._connection=new x(this,Dt),this._account=new x(this,Vu),this._sync=new x(this,Ow),this._theme=yd()}_handleClose(){ca(hs)}connectedCallback(){super.connectedCallback(),w.dispatch(as()),w.dispatch(dp()),this._stopFollowingTheme=Zp(t=>{this._theme=t})}disconnectedCallback(){super.disconnectedCallback(),this._stopFollowingTheme?.(),this._stopFollowingTheme=void 0}_handleReload(){location.reload()}_handleThemeChange(t){const{value:e}=t.target;this._theme=Qp(typeof e=="string"?e:void 0),tf(this._theme)}render(){return c`
            <div class="ms-settings rl-column">
                ${Gt({title:"Settings",keepTitle:!0,actions:c`<button class="ms-icon-btn ms-settings-close" aria-label="Close settings" @click=${this._handleClose}>${Ie}</button>`})}
                <div class="rl-column rl-gap-xl rl-padding-x-m rl-padding-y-xl rl-height-fill rl-scroll">
                    ${this._renderSection("about","About",this._renderAbout(),this._newBuild.value)}
                    ${this._renderSection("sync","Sync",this._renderSync())}
                    ${this._renderSection("appearance","Appearance",this._renderAppearance())}
                </div>
            </div>
        `}_renderSection(t,e,s,r=!1){return c`
            <section class="rl-column rl-gap-m" aria-labelledby="ms-settings-${t}">
                <h2 id="ms-settings-${t}" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted">${e}</h2>
                <div class=${P({...D6,"ms-card":!r,"ms-notice":r})}>${s}</div>
            </section>
        `}_renderAbout(){return c`
            <div class="rl-row rl-justify-between rl-gap-m">
                <div class="rl-column rl-gap-xs">
                    <strong>${of(location.hostname)}</strong>
                    <span class="rl-text-m ms-text-muted">${z6} · ${Uu.commit}</span>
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
        `}_renderSync(){const t=this._connection.value==="connected"&&this._account.value!==void 0;return c`
            <div class="rl-row rl-justify-between rl-gap-m">
                <strong>Dropbox</strong>
                ${E(t,()=>c`<span class="rl-row rl-gap-s rl-nowrap"><span class="ms-status-dot" aria-hidden="true"></span>On</span>`)}
            </div>
            ${t?c`
                    <p class="rl-text-m ms-text-muted">Your playlists, stations, videos, history and settings are the same on each device where you connect this Dropbox.</p>
                    <p class="rl-text-m" role="status">${M6(this._sync.value,Date.now())}</p>
                `:c`
                    <p class="rl-text-m ms-text-muted">Connect Dropbox to keep your playlists, stations, videos, history and settings the same on each of your devices.</p>
                    <ms-connect-actions></ms-connect-actions>
                `}
        `}_renderAppearance(){return c`
            <wa-radio-group label="Theme" name="theme" orientation="horizontal" .value=${this._theme} @change=${this._handleThemeChange}>
                ${B6.map(t=>c`
                    <wa-radio appearance="button" value=${t.value}>${t.label}</wa-radio>
                `)}
            </wa-radio-group>
            <p class="rl-text-m ms-text-muted">System follows your device’s light or dark setting.</p>
        `}};Kp([D()],Xo.prototype,"_theme",2);Xo=Kp([T("ms-settings-page")],Xo);var N6=Object.defineProperty,V6=Object.getOwnPropertyDescriptor,sl=(t,e,s,r)=>{for(var i=r>1?void 0:r?V6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&N6(e,s,i),i};const vd=new WeakSet;let Si=class extends z{constructor(){super(...arguments),this.route={page:"youtube"},this.compact=!1,this._videos=new x(this,$s)}updated(t){const{route:e}=this;!t.has("route")||e.reveal===void 0||vd.has(e)||(vd.add(e),this._reveal(e.reveal))}async _reveal(t){await this.querySelector("ms-item-list")?.updateComplete;const e=this.querySelector(".ms-youtube-body"),s=this.querySelector(`.ms-row[data-ref="${CSS.escape(t)}"]`);if(!e||!s)return;const r=e.getBoundingClientRect(),{top:i,bottom:n}=s.getBoundingClientRect();i>=r.top&&n<=r.bottom||(e.scrollTop+=i-r.top-(r.height-(n-i))/2)}render(){const t=this._videos.value;return c`
            <div class="ms-youtube rl-column">
                ${Gt({title:"YouTube",add:{label:"+ Add video",sheet:"add-video"}})}
                <div class="ms-youtube-body ms-radio-body rl-column rl-gap-l rl-padding-y-m rl-height-fill rl-scroll">
                    ${t.length>0?c`
                            <section class="rl-column rl-gap-xs" aria-labelledby="ms-youtube-added">
                                <h2 id="ms-youtube-added" class="ms-section-title rl-text-s rl-font-bold rl-text-uppercase ms-text-muted rl-padding-x-m">
                                    Your videos · ${t.length.toLocaleString()}
                                </h2>
                                <ms-item-list .items=${t.map(e=>({ref:e.ref}))} ?compact=${this.compact}></ms-item-list>
                            </section>
                        `:He("No YouTube videos")}
                </div>
            </div>
        `}};sl([f({attribute:!1})],Si.prototype,"route",2);sl([f({type:Boolean})],Si.prototype,"compact",2);Si=sl([T("ms-youtube-source")],Si);var j6=Object.defineProperty,U6=Object.getOwnPropertyDescriptor,rl=(t,e,s,r)=>{for(var i=r>1?void 0:r?U6(e,s):e,n=t.length-1,o;n>=0;n--)(o=t[n])&&(i=(r?o(e,s,i):o(i))||i);return r&&i&&j6(e,s,i),i};function wd(){return c`
        <div class="rl-column rl-align-center rl-padding-y-2xl" role="status" aria-label="Loading">
            <wa-spinner class="ms-page-spinner"></wa-spinner>
        </div>
    `}function H6(){const[t]=performance.getEntriesByType("navigation");return t===void 0||t.type==="navigate"}let Li=class extends z{constructor(){super(...arguments),this._route={page:"library"},this._libraryHref=Vs("library"),this._restored=new x(this,$w),this._status=new x(this,Dt),this._currentTrackId=new x(this,Oa),this._compact=new ms(this,mr),this._searchOpen=new x(this,lp),this._boxShown=new x(this,_w),this._boxCorner=new x(this,bw),this._target=this._route,this._opened=!1,this._started=!1,this._bars=new Map,this._handleRouteChange=()=>{if(!this._opened)return;Ly();const t=la(),e=this._started?void 0:q2(t,{fresh:H6(),picksUp:bh(w.getState())});if(e){j(e,{replace:!0});return}const s=X2();if(t==="/"){j(hs,{replace:!0});return}const r=(t===this._under?.path&&s===void 0?this._under.route:su(t))??{page:"not-found"},i=r.page==="youtube"&&s!==void 0?{...r,reveal:s}:r;i.page==="library"&&(this._libraryHref=t),i.page!=="settings"&&(this._under={path:t,route:i});const n=this._started?this._transitionFor(this._target,i):void 0;this._started=!0,this._target=i,n?_y(n,()=>this._showTarget()):this._route=i},this._handlePageShow=t=>{t.persisted&&this._route.page!=="auth-callback"&&w.dispatch(os())}}connectedCallback(){super.connectedCallback(),window.addEventListener("popstate",this._handleRouteChange),window.addEventListener("pageshow",this._handlePageShow)}_open(){this._opened=!0,this._handleRouteChange(),this._route.page!=="auth-callback"&&w.dispatch(os())}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("popstate",this._handleRouteChange),window.removeEventListener("pageshow",this._handlePageShow),this._barSize?.disconnect(),this._bars.clear()}_transitionFor(t,e){if(this._status.value!=="connected"||t.page==="settings"||e.page==="settings")return;const s=U2(t,e);return s||(H2(t,e)&&this._currentTrackId.value!==void 0?"player":void 0)}async _showTarget(){this._route=this._target,await this.updateComplete,await Cy(this)}willUpdate(){!this._opened&&this._restored.value&&this._open(),this.dataset.layout=this._compact.matches?"compact":"regular",this._boxFloats()?this.dataset.box=this._boxCorner.value:delete this.dataset.box}_boxFloats(){if(!this._boxShown.value||this._route.page==="auth-callback")return!1;const t=this._route.page==="settings";return(t?this._under?.route:this._route)?.page!=="player"||t||this._searchOpen.value}updated(){const t=new Map,e=this.querySelector("ms-top-bar");if(e&&t.set(e,"--ms-top-bar-height"),!(t.size===this._bars.size&&[...t.keys()].every(s=>this._bars.has(s)))){this._bars=t,this._barSize??=new ResizeObserver(s=>{for(const{target:r}of s){const i=this._bars.get(r);i&&this.style.setProperty(i,`${r.offsetHeight}px`)}}),this._barSize.disconnect();for(const s of t.keys())this._barSize.observe(s)}}render(){if(!this._opened)return c`<main class="ms-shell ms-main">${wd()}</main>`;if(this._route.page==="auth-callback")return c`
                <main class="ms-shell ms-main">
                    <ms-auth-callback></ms-auth-callback>
                </main>
            `;const t=this._compact.matches,{page:e}=this._route,s=e==="settings",r=this._searchOpen.value,i=s?this._under?.route:this._route,n=t&&(s||r),o=c`
            <ms-tab-bar
                .active=${s||e==="not-found"?void 0:e}
                .libraryHref=${this._libraryHref}
                ?compact=${t}
                ?inert=${n}
            ></ms-tab-bar>
        `;return c`
            <ms-sheets></ms-sheets>
            <div class=${P({"ms-shell":!0,"rl-nowrap":!0,"rl-align-stretch":!0,"rl-column":t,"rl-row":!t})}>
                ${t?$:o}
                <div class="ms-content rl-column rl-width-fill rl-height-fill">
                    <ms-top-bar ?compact=${t} ?inert=${s}></ms-top-bar>
                    <div class="ms-stage rl-height-fill">
                        <main class="ms-main" ?inert=${s||r}>
                            <div class="ms-page">${E(i,a=>this._renderPage(a))}</div>
                        </main>
                        ${E(r,()=>c`<ms-search-overlay ?compact=${t}></ms-search-overlay>`)}
                        ${E(this._boxFloats(),()=>c`<ms-player-box></ms-player-box>`)}
                    </div>
                    ${E(s,()=>c`
                        <div class="ms-settings-overlay"><div class="ms-page"><ms-settings-page></ms-settings-page></div></div>
                    `)}
                </div>
                ${t?o:$}
            </div>
        `}_renderPage(t){if(this._status.value==="restoring")return wd();switch(t.page){case"library":return c`<ms-library-page .route=${t}></ms-library-page>`;case"radio":return c`<ms-radio-source .radio=${t.radio} ?compact=${this._compact.matches}></ms-radio-source>`;case"youtube":return c`<ms-youtube-source .route=${t} ?compact=${this._compact.matches}></ms-youtube-source>`;case"playlists":return c`<ms-playlists-page .playlistId=${t.playlistId}></ms-playlists-page>`;case"player":return c`<ms-player-page></ms-player-page>`;case"not-found":return c`
                    <div class="rl-column rl-height-fill">
                        ${Gt({title:"Not found",back:{label:"Library",path:hs}})}
                        ${He("Nothing is at this address")}
                    </div>
                `;case"settings":case"auth-callback":return $}}};rl([D()],Li.prototype,"_route",2);rl([D()],Li.prototype,"_libraryHref",2);Li=rl([T("ms-app")],Li);ef();sf();z2();q6();async function q6(){const t=await oy();U3(t.plays),_3(t.volume),C3(t.boxCorner),O3(t.stations),B3(t.playlists),Y3(t.videos),h3(),Nw(),u1(),gy(t.sync,t.volume),R3(t.resumePoint),w.dispatch(xw())}export{Yu as _};
